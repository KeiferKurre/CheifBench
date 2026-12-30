"""Rescore a response in a fresh Bubblewrap sandbox. Arch Linux, CPython 3.14."""

import json, tempfile, subprocess, sys, re
from pathlib import Path

ROOT = Path(__file__).resolve().parent
TASKS = tuple(json.loads((ROOT / "prompts.json").read_text())["tasks"])


def reference(k):
    return (ROOT / "reference" / (k + ".py")).read_text()


def data(k):
    if k not in TASKS:
        raise ValueError("unknown task")
    return [json.loads(s) for s in (ROOT / (k + ".jsonl")).read_text().splitlines()]


# Inputs go in, serialized outputs come back. Expected results stay with the parent.
WORKER = """import json,sys,resource
resource.setrlimit(resource.RLIMIT_CPU,(3,3))
resource.setrlimit(resource.RLIMIT_AS,(268435456,268435456))
resource.setrlimit(resource.RLIMIT_FSIZE,(1048576,1048576))
resource.setrlimit(resource.RLIMIT_NPROC,(0,0))
resource.setrlimit(resource.RLIMIT_NOFILE,(24,24))
resource.setrlimit(resource.RLIMIT_CORE,(0,0))
src,inputs=json.load(sys.stdin)
ns={'__name__':'candidate'}
exec(compile(src,'candidate','exec'),ns)
print(json.dumps([ns['solve'](row) for row in inputs],allow_nan=False))
"""
BOX = [
    "bwrap",
    "--unshare-all",
    "--new-session",
    "--die-with-parent",
    "--clearenv",
    "--ro-bind",
    "/usr/lib",
    "/usr/lib",
    "--ro-bind",
    "/usr/bin/python3.14",
    "/usr/bin/python3.14",
    "--symlink",
    "usr/lib",
    "/lib",
    "--symlink",
    "usr/lib",
    "/lib64",
    "--remount-ro",
    "/",
    "--",
    "/usr/bin/python3.14",
    "-I",
    "-S",
    "-B",
    "-c",
    WORKER,
]


def score(task, text):
    cases = data(task)

    def failed(status):
        return dict(status=status, passed=0, total=len(cases), first_miss=None)

    if len(text.encode()) > 8192:
        return failed("size")
    block = re.fullmatch(
        r"```(?:python|py)?[ \t]*\r?\n(.*?)\r?\n```", text.strip(), re.S | re.I
    )
    code = block[1] if block else text
    with tempfile.TemporaryFile() as stream:
        try:
            result = subprocess.run(
                BOX,
                input=json.dumps([code, [x for x, y in cases]]).encode(),
                stdout=stream,
                stderr=subprocess.DEVNULL,
                timeout=6,
            )
        except subprocess.TimeoutExpired:
            return failed("timeout")
        if result.returncode:
            return failed("execution")
        stream.seek(0)
        try:
            out = json.load(stream)
        except (ValueError, RecursionError):
            return failed("format")
    if not isinstance(out, list) or len(out) != len(cases):
        return failed("format")
    bad = [
        i + 1
        for i, ((x, y), z) in enumerate(zip(cases, out))
        if json.dumps(y) != json.dumps(z)
    ]
    return dict(
        status="wrong" if bad else "pass",
        passed=len(cases) - len(bad),
        total=len(cases),
        first_miss=bad[0] if bad else None,
    )


if __name__ == "__main__":
    if len(sys.argv) != 3:
        sys.exit("Usage: python grade.py TASK RESPONSE.txt")
    print(json.dumps(score(sys.argv[1], Path(sys.argv[2]).read_text()), indent=2))
