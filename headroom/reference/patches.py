def solve(data):
    text, edits = data
    claimed = set()
    blocked = set()
    insertions = {}
    outputs = {}
    bad = []
    for name, l, r, repl, _ in sorted(edits, key=lambda e: (-e[4], e[0])):
        interior = set(range(l + 1, r))
        if (l == r and l in blocked) or (
            l < r
            and (claimed.intersection(range(l, r)) or interior.intersection(insertions))
        ):
            bad.append(name)
            continue
        if l == r:
            insertions[l] = insertions.get(l, "") + repl
        else:
            outputs[l] = repl
            claimed.update(range(l, r))
            blocked.update(interior)
    pieces = []
    for p, ch in enumerate(text + " "):
        pieces.append(insertions.get(p, ""))
        pieces.append(outputs.get(p, ch if p not in claimed and p < len(text) else ""))
    return ["".join(pieces), bad]
