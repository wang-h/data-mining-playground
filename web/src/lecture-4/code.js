import {sixMatrix} from "./model.js";

export const clusterCode={
 21:{file:"lloyd_steps.py",challenge:"改初始中心，观察每轮分配与更新对 SSE 的影响。",code:`from math import dist
from statistics import mean

points = [(0, 0), (1, 1), (2, 1), (8, 7), (8, 9), (10, 8)]
centers = [(0, 0), (2, 1)]
previous = None

for iteration in range(1, 20):
    labels = [min(range(len(centers)), key=lambda j: dist(x, centers[j]))
              for x in points]
    updated = []
    for j, center in enumerate(centers):
        members = [p for p, label in zip(points, labels) if label == j]
        updated.append(tuple(map(mean, zip(*members))) if members else center)
    sse = sum(dist(x, updated[j]) ** 2 for x, j in zip(points, labels))
    print(f"round {iteration}: labels={labels}, SSE={sse:.3f}")
    if previous == labels:
        break
    previous, centers = labels, updated
`},
 30:{file:"seed_coverage.py",challenge:"试试 K=10，改变每簇样本量，比较精确概率和近似值。",code:`from math import comb, factorial

k, n = 10, 30
approx = factorial(k) / k ** k
exact = n ** k / comb(k * n, k)
print(f"approx = {approx:.7f}")
print(f"without replacement = {exact:.7f}")
`},
 35:{file:"kmeans_plus_plus.py",challenge:"改变随机种子，检查三个中心的抽样概率。",code:`from math import dist
from random import Random

points = [(0, 0), (0, 1), (2, 0), (6, 5), (7, 6), (10, 0), (11, 1)]
rng = Random(18)
centers = [rng.choice(points)]
while len(centers) < 3:
    available = [p for p in points if p not in centers]
    weights = [min(dist(p, c) ** 2 for c in centers) for p in available]
    total = sum(weights)
    next_center = rng.choices(available, weights=weights if total else None)[0]
    probability = weights[available.index(next_center)] / total if total else 1 / len(available)
    print(f"{next_center}: {probability:.2%}")
    centers.append(next_center)
print("centers:", centers)
`},
 68:{file:"six_point_linkage.py",challenge:"把 mode 改成 min、max 或 avg，对照网页上的合并高度。",code:`from itertools import combinations
from statistics import mean

matrix = ${JSON.stringify(sixMatrix)}
mode = "min"
linkage = {"min": min, "max": max, "avg": mean}[mode]
groups = [(i,) for i in range(len(matrix))]

def score(pair):
    a, b = pair
    return linkage([matrix[i][j] for i in a for j in b])

while len(groups) > 1:
    a, b = min(combinations(groups, 2),
               key=lambda pair: (round(score(pair), 10), -sum(map(len, pair))))
    merged = tuple(sorted(a + b))
    print(f"{tuple(i + 1 for i in merged)} at {score((a, b)):.3f}")
    groups = [g for g in groups if g not in (a, b)] + [merged]
`},
 94:{file:"dbscan_neighbors.py",challenge:"调整 eps 和 min_pts，检查边界点能否独立扩张一簇。",code:`from math import dist

points = [(55, 35), (46, 35), (19, 34), (58, 32), (59, 38),
          (54, 40), (60, 35), (55, 30), (61, 36)]
eps, min_pts = 10, 7
neighbors = [[j for j, q in enumerate(points) if dist(p, q) <= eps]
             for p in points]
core = {i for i, row in enumerate(neighbors) if len(row) >= min_pts}
labels = [-1] * len(points)
cluster = 0

for i in sorted(core):
    if labels[i] >= 0:
        continue
    labels[i] = cluster
    queue = [i]
    for j in queue:
        for k in neighbors[j]:
            if k in core and labels[k] < 0:
                labels[k] = cluster
                queue.append(k)
    cluster += 1

for i, row in enumerate(neighbors):
    if i not in core:
        first_core = next((j for j in row if j in core), None)
        if first_core is not None:
            labels[i] = labels[first_core]

for i, label in enumerate(labels):
    kind = "core" if i in core else "border" if label >= 0 else "noise"
    print(f"{i + 1}: {kind}, neighbors={len(neighbors[i])}, cluster={label}")
`},
 101:{file:"cluster_label_entropy.py",challenge:"保留分簇，改动参考标签后重新运行。",code:`from collections import Counter
from math import log2

groups = [[0, 1, 2, 3], [4, 5, 6, 7]]
truth = ["A", "A", "A", "B", "B", "B", "B", "B"]
n = sum(map(len, groups))
h = 0
for members in groups:
    counts = Counter(truth[i] for i in members)
    local = -sum((v / len(members)) * log2(v / len(members))
                 for v in counts.values())
    h += len(members) / n * local
print(f"weighted label entropy = {h:.4f} bit")
`}
};
