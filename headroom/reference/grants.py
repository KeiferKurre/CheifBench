def solve(data):
    cash, rows = data
    active = {k: (w, c) for k, w, c in rows if c}
    paid = {k: 0 for k, _, _ in rows}
    while active and cash:
        total = sum(w for w, c in active.values())
        sat = [k for k, (w, c) in active.items() if cash * w >= total * c]
        if sat:
            for k in sat:
                paid[k] = active.pop(k)[1]
                cash -= paid[k]
        else:
            order = []
            for k, (w, c) in active.items():
                paid[k], rem = divmod(cash * w, total)
                order.append((-rem, k))
            cash -= sum(paid[k] for k in active)
            for _, k in sorted(order)[:cash]:
                paid[k] += 1
            cash = 0
    return [cash, [[k, paid[k]] for k in sorted(paid)]]
