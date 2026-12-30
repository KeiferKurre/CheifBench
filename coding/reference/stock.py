def solve(data):
    selected = {}
    for i, rec in enumerate(data):
        selected[rec[0]] = max(selected.get(rec[0], (-1,)), (rec[1], i, rec))
    changes = sorted(
        (time, key, item, q)
        for _, _, (key, v, item, time, q) in selected.values()
        if q is not None
    )
    balance = {}
    bad = []
    for _, key, item, q in changes:
        if balance.setdefault(item, 0) + q < 0:
            bad.append(key)
        else:
            balance[item] += q
    return [[[item, balance[item]] for item in sorted(balance)], bad]
