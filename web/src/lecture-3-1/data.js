import {loanData} from "../loan-data.js";
export const loanRows=loanData.map(([id,estate,state,income,label])=>[
  id,estate==="Yes",state,income,label==="Yes"?1:0
]);
export const newLoans=[
  [11,true,"Single",135],[12,false,"Married",80],[13,false,"Single",110],[14,true,"Married",150]
];
export const states={Married:"已婚",Single:"未婚",Divorced:"离异"};
export const classes=["未违约","违约"];
export const loanTableHead=["ID","房产","婚姻","年收入（千）","类别"];
export const loanTableRow=([id,house,state,income,label])=>[id,house?"有":"无",states[state],income,label===undefined?"待预测":classes[label]];
export const counts=rows=>rows.reduce((result,row)=>{result[row[4]]++;return result},[0,0]);
export const majority=rows=>{const c=counts(rows);return c[0]>=c[1]?0:1};

const leaf=rows=>({rows,label:classes[majority(rows)],prediction:majority(rows)});
function split(rows,label,test,yes,no,edge=["是","否"]){
  const left=rows.filter(test),right=rows.filter(row=>!test(row));
  return {label,test,rows,children:[yes(left),no(right)],edge};
}
const house=row=>row[1],married=row=>row[2]==="Married",low=row=>row[3]<80;
function income(rows){return split(rows,"收入 < 80 千？",low,leaf,leaf,["< 80","≥ 80"])}
export function loanTree(depth=3,reverse=false){
  if(depth===0)return leaf(loanRows);
  if(reverse)return split(loanRows,"已婚？",married,leaf,rows=>split(rows,"有房产？",house,leaf,income),["已婚","未婚／离异"]);
  return split(loanRows,"有房产？",house,leaf,depth===1?leaf:rows=>split(rows,"已婚？",married,leaf,depth===2?leaf:income,["已婚","未婚／离异"]),["有","无"]);
}
export function traceLoan(tree,record){
  const path=[tree];
  while(tree.children){
    tree=tree.children[tree.test(record)?0:1];
    path.push(tree);
  }
  return path;
}

export const customers=[
 ["男","家用","小",1],["男","运动","中",1],["男","运动","中",1],["男","运动","大",1],["男","运动","加大",1],
 ["男","运动","加大",1],["女","运动","小",1],["女","运动","小",1],["女","运动","中",1],["女","豪华","大",1],
 ["男","家用","大",2],["男","家用","加大",2],["男","家用","中",2],["男","豪华","加大",2],["女","豪华","小",2],
 ["女","豪华","小",2],["女","豪华","中",2],["女","豪华","中",2],["女","豪华","中",2],["女","豪华","大",2]
].map((row,i)=>[i+1,...row]);
export const pairCounts=rows=>rows.reduce((result,row)=>{result[row[4]-1]++;return result},[0,0]);

export const total=values=>values.reduce((sum,v)=>sum+v,0);
export function impurity(counts,metric="基尼"){
  const n=total(counts);
  if(!n)return 0;
  const p=counts.map(k=>k/n);
  if(metric==="熵")return -p.reduce((sum,v)=>sum+(v?v*Math.log2(v):0),0);
  if(metric==="分类误差")return 1-Math.max(...p);
  return 1-p.reduce((sum,v)=>sum+v*v,0);
}
export function splitScore(groups,metric="基尼"){
  const parent=groups[0].map((_,i)=>total(groups.map(row=>row[i])));
  const n=total(parent);
  const before=impurity(parent,metric);
  const after=groups.reduce((sum,group)=>sum+(total(group)/n)*impurity(group,metric),0);
  const gain=before-after,splitInfo=impurity(groups.map(total),"熵");
  return {parent,before,after,gain,splitInfo,ratio:splitInfo?gain/splitInfo:NaN};
}
export const sortedIncome=[...loanRows].sort((a,b)=>a[3]-b[3]);
export const thresholds=[55,...sortedIncome.slice(1).map((row,i)=>(row[3]+sortedIncome[i][3])/2),230];
export function splitIncome(threshold){
  return [sortedIncome.filter(row=>row[3]<=threshold),sortedIncome.filter(row=>row[3]>threshold)];
}
