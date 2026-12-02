import {sales,forecasts,baskets,temperatures,wishes,initialCenters} from "./data.js";

const samples = {
  13: {
    file:"wish_clusters.py",
    code:`points = ${JSON.stringify(wishes.map(([,x,y])=>[x,y]))}
centers = ${JSON.stringify(initialCenters)}
for step in range(2):
    groups = [[], []]
    for point in points:
        group = min(range(2), key=lambda j: sum(
            (coordinate - center) ** 2
            for coordinate, center in zip(point, centers[j])
        ))
        groups[group].append(point)
    centers = [
        [sum(column) / len(group) for column in zip(*group)] if group else centers[j]
        for j, group in enumerate(groups)
    ]
    print(f"第 {step+1} 轮: {groups}，新中心: {centers}")
`
  },
  15: {
    file:"sales_baseline.py",
    code:`sales = ${JSON.stringify(sales)}
predictions = ${JSON.stringify(forecasts)}

def mae(actual, predicted):
    assert len(actual) == len(predicted) and actual
    return sum(abs(y - yhat) for y, yhat in zip(actual, predicted)) / len(actual)

# Both methods are evaluated only on days 2–6.
print(f"原示例 MAE: {mae(sales[1:], predictions[1:]):.1f} 件")
print(f"昨日基线 MAE: {mae(sales[1:], sales[:-1]):.1f} 件")
`
  },
  16: {
    file:"basket_rules.py",
    code:`baskets = ${JSON.stringify(baskets)}
left, right = "面包", "牛奶"
x = sum(left in row for row in baskets)
y = sum(right in row for row in baskets)
both = sum(left in row and right in row for row in baskets)
confidence = both / x
print(f"共现: {both}/{len(baskets)}")
print(f"置信度: {confidence:.1%}")
print(f"提升度: {confidence / (y / len(baskets)):.2f}")
`
  },
  17: {
    file:"temperature_flags.py",
    code:`temperatures = ${JSON.stringify(temperatures)}
threshold = 30
for index, temperature in enumerate(temperatures, 1):
    if temperature > threshold:
        print(f"观测 {index} 待检查: {temperature}°C")
`
  },
  22: {
    file:"fault_metrics.py",
    code:`normal, fault = 95, 5
caught, false_alarm = 0, 0
accuracy = (normal - false_alarm + caught) / (normal + fault)
recall = caught / fault
print(f"准确率: {accuracy:.0%}")
print(f"故障召回率: {recall:.0%}")
print(f"漏报: {fault - caught}，误报: {false_alarm}")
`
  }
};
export function introSample(page) {
  const sample=samples[page];
  return sample?{...sample,challenge:"沿用本页数据。修改参数后运行，比较输出与图表。"}:null;
}
