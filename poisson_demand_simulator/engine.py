import math
import random


def poisson(lam):
    if lam <= 0:
        return 0
    limit = math.exp(-lam)
    k = 0
    p = 1.0
    while p > limit:
        k += 1
        p *= random.random()
    return k - 1


def simulate(lam=8, days=30, runs=500):
    results = []
    for _ in range(runs):
        total = sum(poisson(lam) for _ in range(days))
        results.append(total)
    results.sort()
    if not results:
        return {"mean": 0, "p50": 0, "p90": 0}
    mean = sum(results) / len(results)
    p50 = results[int(0.5 * len(results))]
    p90 = results[int(0.9 * len(results))]
    return {
        "mean": round(mean, 2),
        "p50": p50,
        "p90": p90,
    }
