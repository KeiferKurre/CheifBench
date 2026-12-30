def solve(data):
    source, target, lo, hi, gap, legs = data
    found = []

    def walk(station, t, ids, paid, savings):
        if station == target:
            found.append([paid - savings, t, ids])
            return
        for key, a, b, d, r, c in legs:
            if a == station and d >= t + (gap if ids else 0) and r <= hi:
                walk(b, r, ids + [key], paid + c, max(savings, c - c // 2))

    walk(source, lo, [], 0, 0)
    return min(found, default=[])
