def solve(data):
    cap, events = data
    gets = []
    evicted = []
    items = {}
    for time, op, k, *args in events:
        items = {x: v for x, v in items.items() if v[1] > time}
        prev = items.pop(k, None)
        if op == "get":
            gets.append(prev[0] if prev else -1)
            if prev:
                items[k] = prev
        if op == "put":
            size, ttl = args
            if not ttl or size > cap:
                continue
            while size + sum(v[0] for v in items.values()) > cap:
                first = next(iter(items))
                evicted.append(first)
                del items[first]
            items[k] = (size, time + ttl)
    return [gets, evicted, list(items)]
