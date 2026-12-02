import {loanRows} from "./data.js";
export const treeCode={
  8:{file:"decision_path.py",challenge:"改动三个输入，观察访问的结点和预测。",code:`has_home = False
married = True
income = 80

def predict(house, spouse, money):
    print("访问: 房产")
    if house:
        return "未违约"
    print("访问: 婚姻")
    if spouse:
        return "未违约"
    print("访问: 收入")
    return "未违约" if money < 80 else "违约"

print("预测:", predict(has_home, married, income))
`},
  33:{file:"gini_split.py",challenge:"修改两侧类别计数，重算增益。",code:`def gini(counts):
    n = sum(counts)
    return 1 - sum((x/n)**2 for x in counts) if n else 0

left, right = (5,1), (2,4)
parent = [a+b for a,b in zip(left,right)]
after = sum(gini(branch)*sum(branch) for branch in (left,right))/sum(parent)
print(f"加权基尼: {after:.4f}")
print(f"下降量: {gini(parent)-after:.4f}")
`},
  41:{file:"income_scan.py",challenge:"重算收入阈值的完整加权基尼表。",code:`rows = ${JSON.stringify(loanRows.map(row=>[row[3],row[4]]))}
levels = sorted(x for x, _ in rows)
candidates = [(a+b)/2 for a,b in zip(levels, levels[1:])]
def weighted(branch):
    if not branch:
        return 0
    n = len(branch)
    p = sum(branch)/n
    return n * 2*p*(1-p)

for v in candidates:
    left = [y for x,y in rows if x <= v]
    right = [y for x,y in rows if x > v]
    print(f"{v:g}: {(weighted(left)+weighted(right))/len(rows):.3f}")
`}
};
