"""Opt-in local execution for the frozen Code Duel budget sweep. No network by default."""

import argparse, concurrent.futures, datetime, json, os, sys, time, urllib.request, threading
from pathlib import Path
import sweep as s

sys.path.insert(0, str(s.ROOT / "coding"))
import grade

URL = "http://127.0.0.1:8080"
N = 3


def api(path, data=None, timeout=15):
    opener = urllib.request.build_opener(urllib.request.ProxyHandler({}))
    req = urllib.request.Request(
        URL + path,
        None if data is None else json.dumps(data).encode(),
        {"Content-Type": "application/json"},
    )
    with opener.open(req, timeout=timeout) as f:
        return json.load(f)


def now():
    return datetime.datetime.now(datetime.timezone.utc).isoformat()


def inspect_worker():
    model = next(m for m in api("/v1/models")["data"] if m["id"] == s.MODEL)
    if model["status"]["value"] != "loaded":
        raise RuntimeError("required model is not loaded")
    a = model["status"]["args"]
    option = lambda k: a[a.index(k) + 1]
    p = Path(option("--model"))
    files = sorted(p.parent.glob(p.name.split("-00001-of")[0] + "-*-of-*.gguf"))
    info = dict(
        model=model["id"],
        args_digest=s.digest(json.dumps(a).encode()),
        weights=[[f.name, f.stat().st_size, f.stat().st_mtime_ns] for f in files],
        server_build=api("/props?autoload=false&model=" + s.MODEL)["build_info"],
        budget=option("--reasoning-budget"),
        parallel=option("--parallel"),
    )
    if (
        info["budget"] != "16384"
        or info["parallel"] != "6"
        or len(files) != 2
        or info["server_build"] != "b2-9091df3"
        or p.name != "Qwen4-35B-A3B-abliterated-UD-Q8_K_XL-00001-of-00002.gguf"
    ):
        raise RuntimeError("unexpected worker configuration")
    return info


def capacity():
    slots = api("/slots?autoload=false&model=" + s.MODEL)
    if len(slots) != 6 or any(x["n_ctx"] < 32768 + 4096 for x in slots):
        raise RuntimeError("unexpected slots")
    return sum(bool(x["is_processing"]) for x in slots)


def public_fields(reply, cell, elapsed, started):
    k, i, cap, on = cell
    choice = reply["choices"][0]
    msg = choice["message"]
    usage = reply["usage"]
    timing = reply.get("timings", {})
    raw = (msg.get("content") or "").encode()
    return dict(
        task=k,
        repeat=i,
        cap=cap,
        thinking=on,
        start_utc=started,
        model=reply["model"],
        request_sha256=s.fingerprint(cell),
        finish=choice["finish_reason"],
        seconds=round(elapsed, 3),
        tokens=usage["completion_tokens"],
        prompt_tokens=usage["prompt_tokens"],
        reasoning_tokens=usage["completion_tokens_details"]["reasoning_tokens"],
        reasoning_seen=bool(msg.get("reasoning_content")),
        answer_bytes=len(raw),
        answer_sha256=s.digest(raw),
        prefill_ms=timing.get("prompt_ms"),
        decode_ms=timing.get("predicted_ms"),
        cached_tokens=timing.get("cache_n"),
        drafted=timing.get("draft_n"),
        accepted_drafts=timing.get("draft_n_accepted"),
    )


def save(path, obj):
    t = path.with_suffix(".tmp")
    t.write_text(json.dumps(obj, indent=2) + "\n")
    t.replace(path)


def fixtures():
    return {
        k: s.digest((s.ROOT / "coding" / k).read_bytes())
        for k in [
            "prompts.json",
            "grade.py",
            *[k + ".jsonl" for k in s.PROMPTS["tasks"]],
        ]
    }


def check_template():
    checks = {}
    for k in s.PROMPTS["tasks"]:
        rendered = []
        for f in (False, True):
            body = s.request_body(k, 4096, f)
            text = api("/apply-template?autoload=false", body)["prompt"].rstrip()
            if not text.endswith("<think>" if f else "<think></think>"):
                raise RuntimeError("thinking template mismatch")
            rendered.append(s.digest(text.encode()))
        checks[k] = rendered
    return checks


def run(out):
    out = out.resolve()
    out.mkdir(exist_ok=True, parents=True)
    if out.is_relative_to(s.ROOT):
        raise ValueError("use a private directory outside the repository")
    machine = inspect_worker()
    templates = check_template()
    fingerprints = fixtures()
    manifest = {
        "worker": machine,
        "templates": templates,
        "fixtures": fingerprints,
        "order": [s.key(c) for c in s.plan()],
        "runner": s.digest(Path(__file__).read_bytes()),
        "design": s.digest(Path(s.__file__).read_bytes()),
    }
    path = out / "manifest.json"
    if path.exists():
        if json.loads(path.read_text()) != manifest:
            raise RuntimeError("changed run conditions")
    else:
        save(path, manifest)
    for task in s.PROMPTS["tasks"]:
        if grade.score(task, grade.reference(task))["status"] != "pass":
            raise RuntimeError("grader unavailable")
    guard = threading.Lock()
    stop = threading.Event()
    records = {}

    def status():
        rows = [records[c] for c in s.plan() if c in records]
        save(out / "progress.json", s.report(rows, True))
        save(out / "receipts.json", rows)

    def job(cell):
        if stop.is_set():
            return
        k, i, cap, on = cell
        where = out / s.key(cell)
        body = s.request_body(k, cap, on)
        try:
            if inspect_worker() != machine or fixtures() != fingerprints:
                raise RuntimeError("worker or inputs changed")
            # Do not start more traffic if the shared machine is busy.
            until = time.monotonic() + 900
            while capacity() >= 4:
                if stop.wait(8):
                    return
                if time.monotonic() > until:
                    raise RuntimeError("busy worker")
            if stop.is_set():
                return
            where.mkdir()
            started = now()
            save(
                where / "attempt.json",
                dict(started=started, request_sha256=s.fingerprint(cell)),
            )
            t = time.monotonic()
            raw = api("/v1/chat/completions?autoload=false", body, 3600)
            elapsed = time.monotonic() - t
            info = public_fields(raw, cell, elapsed, started)
            answer = raw["choices"][0]["message"].get("content") or ""
            del raw
            if inspect_worker() != machine:
                raise RuntimeError("worker changed during request")
            if "<think>" in answer or "</think>" in answer:
                raise RuntimeError("unseparated output")
            (where / "answer.txt").write_bytes(answer.encode())
            info.update(grade.score(k, answer))
            s.validate([info], partial=True)
            save(where / "result.json", info)
            with guard:
                records[cell] = info
                status()
                print(
                    len(records),
                    s.key(cell),
                    info["status"],
                    info["passed"],
                    info["finish"],
                    info["tokens"],
                    info["reasoning_tokens"],
                    info["answer_bytes"],
                    info["seconds"],
                    flush=True,
                )
        except Exception:
            stop.set()
            raise

    todo = []
    for cell in s.plan():
        where = out / s.key(cell)
        if where.exists():
            if not (where / "result.json").exists():
                raise RuntimeError(
                    "incomplete attempt; inspect before proceeding: " + where.name
                )
            row = json.loads((where / "result.json").read_text())
            if (
                s.fields(row) != cell
                or s.digest((where / "answer.txt").read_bytes()) != row["answer_sha256"]
            ):
                raise RuntimeError("changed receipt")
            records[cell] = row
        else:
            todo.append(cell)
    status()
    with concurrent.futures.ThreadPoolExecutor(N) as pool:
        for _ in pool.map(job, todo):
            pass
    if inspect_worker() != machine or check_template() != templates:
        raise RuntimeError("final worker validation failed")
    rows = [records[c] for c in s.plan()]
    save(out / "summary.json", s.report(rows))
    print("COMPLETE", len(rows), flush=True)


if __name__ == "__main__":
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--run", type=Path)
    ap.add_argument("--preflight", action="store_true")
    args = ap.parse_args()
    if args.run:
        run(args.run)
    elif args.preflight:
        print(
            inspect_worker()["server_build"],
            capacity(),
            "busy;",
            len(check_template()),
            "templates verified in both modes",
        )
    else:
        ap.print_help()
