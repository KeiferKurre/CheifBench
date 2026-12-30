def solve(data):
    from functools import lru_cache
    from itertools import combinations

    cap, items, ban = data
    w = dict(items)
    avoid = {frozenset(x) for x in ban}

    @lru_cache(None)
    def pack(rest):
        if not rest:
            return (0, 0, [])
        opts = []
        for n in range(3):
            for add in combinations(rest[1:], n):
                crate = [rest[0], *add]
                left = cap - sum(w[x] for x in crate)
                if left < 0 or any(
                    frozenset(pair) in avoid for pair in combinations(crate, 2)
                ):
                    continue
                count, penalty, other = pack(tuple(x for x in rest if x not in crate))
                opts.append((1 + count, left * left + penalty, [crate] + other))
        return min(opts)

    return list(pack(tuple(sorted(w))))
