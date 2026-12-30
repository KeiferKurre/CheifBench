def solve(data):
    stop, duration, step, need, cal = data
    free = [{m for lo, hi in intervals for m in range(lo, hi)} for intervals in cal]
    result = []
    for start in range(0, stop - duration + 1, step):
        window = set(range(start, start + duration))
        who = [i for i, x in enumerate(free) if window <= x]
        if len(who) >= need:
            result.append([start, who])
    return result
