import {examPoints,gradeCounts} from "./data.js";

const samples={
  11:["jaccard.py",`a = {"面包", "牛奶"}
b = {"牛奶", "苹果"}
def jaccard(a, b):
    return len(a & b) / len(a | b) if a | b else None
print("交集:", sorted(a & b))
print("并集:", sorted(a | b))
print("Jaccard:", jaccard(a, b))
`],
  20:["euclidean.py",`from math import sqrt
x, y = (0, 0), (3, 4)
differences = [b - a for a, b in zip(x, y)]
print("坐标差:", differences)
print("距离:", sqrt(sum(v*v for v in differences)))
`],
  25:["cosine.py",`from math import hypot
a = (2, 1)
for b in [(4, 2), (1, 3)]:
    dot = sum(x*y for x, y in zip(a, b))
    print(b, "欧氏距离", round(hypot(*(x-y for x,y in zip(a,b))), 3),
          "余弦", round(dot/(hypot(*a)*hypot(*b)), 3))
`],
  34:["mutual_information.py",`from math import log2
rows = ${JSON.stringify(gradeCounts)}
def entropy(counts):
    total = sum(counts)
    return -sum((n/total)*log2(n/total) for n in counts if n)
hx = entropy([sum(row) for row in rows])
hy = entropy([sum(column) for column in zip(*rows)])
hxy = entropy([n for row in rows for n in row])
print(f"I(X; Y) = {hx + hy - hxy:.4f} bit")
`],
  50:["min_max.py",`train = [10, 20, 30]
low, high = min(train), max(train)
def scale(x):
    return (x - low) / (high - low)
print([scale(x) for x in train])
print("测试值 40:", scale(40))
`],
  54:["z_score.py",`from math import sqrt
train = [10, 10, 30, 30]
mean = sum(train)/len(train)
sd = sqrt(sum((x-mean)**2 for x in train)/len(train))
print("均值", mean, "总体标准差", sd)
print("转换 10、20、30:", [(x-mean)/sd for x in [10, 20, 30]])
`],
  69:["orthogonal_projection.py",`from math import sqrt
points = ${JSON.stringify(examPoints)}
mu = [sum(column)/len(points) for column in zip(*points)]
axis = (1/sqrt(2), 1/sqrt(2))
for point in points:
    z = sum((x-m)*w for x,m,w in zip(point,mu,axis))
    projected = [round(m + z*w, 2) for m,w in zip(mu,axis)]
    print(point, round(z,3), projected)
`],
  79:["leakage.py",`from statistics import mean
train = [10, 30]
test = [1000]
print("训练集均值:", mean(train))
print("错误混入测试集:", round(mean(train + test), 1))
`],
  102:["pca_variance.py",`from math import sqrt
from statistics import variance
points = ${JSON.stringify(examPoints)}
mu = [sum(column)/len(points) for column in zip(*points)]
vectors = [(1/sqrt(2), 1/sqrt(2)), (1/sqrt(2), -1/sqrt(2))]
variances = [variance(sum((x-m)*w for x,m,w in zip(point,mu,direction))
                      for point in points) for direction in vectors]
print("方差:", [round(v,4) for v in variances])
print(f"第一主轴保留: {variances[0]/sum(variances):.2%}")
`]
};

export function secondSample(page){
  const item=samples[page];
  return item?{file:item[0],code:item[1],challenge:"沿用本页算例。修改参数后运行，并与图表的结果比较。"}:null;
}
