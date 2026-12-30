def solve(data):
    gap, jobs = data
    jobs = sorted(jobs, key=lambda j: (j[1], j[0]))
    best = None

    def visit(i, left, right, cost):
        nonlocal best
        if i == len(jobs):
            rank = (
                -cost,
                -len(left) - len(right),
                [jobs[j][0] for j in left],
                [jobs[j][0] for j in right],
            )
            if best is None or rank < best:
                best = rank
            return

        def valid(path):
            if not path:
                return True
            prior = jobs[path[-1]]
            return jobs[i][1] >= prior[2] + (gap if prior[3] != jobs[i][3] else 0)

        visit(i + 1, left, right, cost)
        if valid(left):
            visit(i + 1, left + [i], right, cost + jobs[i][4])
        if valid(right):
            visit(i + 1, left, right + [i], cost + jobs[i][4])

    visit(0, [], [], 0)
    return [-best[0], best[2], best[3]]
