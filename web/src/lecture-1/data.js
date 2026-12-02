export const resources = [
  ["A", "聚类直觉图解", "聚类是什么", "不要求编程", "图解"],
  ["B", "K-means 代码实战", "怎样实现聚类", "Python 基础", "代码＋说明"],
  ["C", "聚类研究综述", "不同方法的比较", "机器学习基础", "论文"]
];

export const evidence = [
  ["学生的学习目标", "想学什么、已有基础", "需要哪种资料"],
  ["资料的内容与难度", "正文、知识点、前置要求", "是否相关、能否看懂"],
  ["学生的学习反馈", "困难点、练习结果", "是否真的有帮助"]
];

export const tasks = [
  [12, "分类", "属于哪一类？", "判断评论是正面还是负面"],
  [15, "回归", "数值是多少？", "预测明天的销量"],
  [13, "聚类", "哪些对象相似？", "把愿望分成若干组"],
  [16, "关联分析", "哪些经常一起出现？", "寻找常一起购买的商品"],
  [17, "异常检测", "哪些不像平时？", "发现异常温度读数"]
];

// Source deck, slides 15–17. Forecast series order matches the plotted legend.
export const sales = [40,46,43,55,50,62];
export const forecasts = [42,44,46,50,54,58];
export const baskets = [["面包","牛奶"],["面包","牛奶","鸡蛋"],["牛奶","苹果"]];
export const temperatures = [20,21,20,22,21,35,22,21];

export const wishes = [
  ["整理课堂笔记",2,8],["提取教材重点",3,7],["汇总错题",4,8],["生成复习提纲",2,6],
  ["模拟日语对话",7,3],["纠正英语发音",8,2],["练习口语面试",7,4],["陪我练习外语",6,2]
];
export const initialCenters = [[1,4],[9,7]];
export const meanAbsoluteError = (actual,predicted) =>
  actual.reduce((sum,value,i)=>sum+Math.abs(value-predicted[i]),0)/actual.length;

export function basketCounts(left,right) {
  const x=baskets.filter(row=>row.includes(left)).length;
  const y=baskets.filter(row=>row.includes(right)).length;
  const both=baskets.filter(row=>row.includes(left)&&row.includes(right)).length;
  return {x,y,both,support:both/baskets.length,confidence:both/x,lift:(both/x)/(y/baskets.length)};
}
export function assignWishes(centers) {
  return wishes.map(([,x,y])=>{
    const [a,b]=centers.map(([cx,cy])=>(x-cx)**2+(y-cy)**2);
    return a<=b?0:1;
  });
}
export function updateCenters(assignments,centers) {
  return centers.map((previous,group)=>{
    const members=wishes.filter((_,i)=>assignments[i]===group);
    return members.length?[1,2].map(axis=>members.reduce((sum,row)=>sum+row[axis],0)/members.length):previous;
  });
}
