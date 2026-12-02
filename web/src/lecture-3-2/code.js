export const fitCode={
  15:{file:"multiple_trials.py",challenge:"试着改变门槛 k 或独立尝试人数。",code:`from math import comb
n, k, people = 10, 8, 50
single = sum(comb(n, correct) for correct in range(k,n+1))/2**n
group = 1 - (1-single)**people
print(f"单人至少猜对{k}次: {single:.4%}")
print(f"{people}人至少一人达标: {group:.4%}")
`},
  22:{file:"tree_penalty.py",challenge:"调整叶代价 Ω，看哪棵树的惩罚目标较低。",code:`n, omega = 24, 1
for name, wrong, leaves in [("甲",4,7),("乙",6,4)]:
    target = (wrong + omega*leaves)/n
    print(name, f"{wrong} + {omega}×{leaves}", round(target,4))
`},
  25:{file:"wilson_upper.py",challenge:"改区间水平对应的 z 后，比较两个树形。",code:`from math import sqrt
z = 1.150349
def upper(m, n):
    p = m/n
    return (p+z*z/(2*n)+z*sqrt((p*(1-p)+z*z/(4*n))/n))/(1+z*z/n)
parent, left, right = [round(upper(m,n),3) for m,n in [(2,7),(1,4),(1,3)]]
print("不拆分", round(parent*7,3))
print("拆分", round(left*4+right*3,3))
`},
  28:{file:"prune_error.py",challenge:"比较每叶修正代价改变时的取舍。",code:`penalty = 0.5
leaves = [(8,4),(3,4),(4,1),(5,1)]
old = sum(min(a,b) for a,b in leaves)+len(leaves)*penalty
new = min(20,10)+penalty
print("保留", old, "剪枝", new)
`}
};
