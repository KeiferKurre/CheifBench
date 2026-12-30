"""Independent cross-check of the published fixture outputs using alternative algorithms."""

from functools import lru_cache
import grade


def stock(rows):
    chosen = {}
    for rec in reversed(rows):
        if rec[0] not in chosen or rec[1] > chosen[rec[0]][1]:
            chosen[rec[0]] = rec
    replay = sorted(
        (r for r in chosen.values() if r[-1] is not None), key=lambda r: (r[3], r[0])
    )
    out = []
    rejected = set()
    for sku in sorted({r[2] for r in replay}):
        qty = 0
        for key, _, product, _, delta in replay:
            if product != sku:
                continue
            if -delta > qty:
                rejected.add(key)
            else:
                qty += delta
        out.append([sku, qty])
    return [out, [r[0] for r in replay if r[0] in rejected]]


def slots(d):
    end, dur, step, need, cal = d

    def covers(spans, t):
        pos = t
        for a, b in sorted(spans):
            if a <= pos:
                pos = max(pos, b)
        return pos >= t + dur

    ans = []
    for t in range(0, end - dur + 1, step):
        staff = [i for i, spans in enumerate(cal) if covers(spans, t)]
        if len(staff) >= need:
            ans.append([t, staff])
    return ans


def trips(d):
    start, end, left, right, delay, legs = d

    @lru_cache(None)
    def best(at, t, coupon):
        options = []
        if at == end:
            return [0, t - delay, []]
        for key, a, b, dep, arr, fare in legs:
            if a != at or dep < t or arr > right:
                continue
            for use in range(coupon + 1):
                tail = best(b, arr + delay, coupon - use)
                if tail:
                    options.append(
                        [fare // (use + 1) + tail[0], tail[1], [key] + tail[2]]
                    )
        return min(options, default=[])

    return [0, left, []] if start == end else best(start, left, 1)


def rota(d):
    travel, jobs = d
    possible = []
    for mask in range(1 << len(jobs)):
        chosen = sorted(
            (x for i, x in enumerate(jobs) if mask >> i & 1), key=lambda x: x[1]
        )
        if all(
            y[1] - x[2] >= (travel if x[3] != y[3] else 0)
            for x, y in zip(chosen, chosen[1:])
        ):
            possible.append((mask, sum(x[-1] for x in chosen), [x[0] for x in chosen]))
    v, _, a, b = min(
        (-x - y, -len(a) - len(b), a, b)
        for i, x, a in possible
        for j, y, b in possible
        if not i & j
    )
    return [-v, a, b]


if __name__ == "__main__":
    for f in [stock, slots, trips, rota]:
        cases = grade.data(f.__name__)
        for i, (a, b) in enumerate(cases, 1):
            if f(a) != b:
                raise ValueError((f.__name__, i))
        print(f.__name__, len(cases), "verified")
