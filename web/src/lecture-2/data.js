export const resources = [
  ["A","分类","入门",10],["B","分类","入门",12],["C","分类","进阶",10],["D","聚类","入门",11]
];
export const sourceTimes = [
  ["A",10,"分钟"],["B",1200,"秒"],["C",null,null],["D",10000,"分钟"],["A再次导入",10,"分钟"]
];
export const terms=["队伍","教练","比赛","球","得分","游戏","获胜","失利","暂停","赛季"];
export const documents=[
  [3,0,5,0,2,6,0,2,0,2],
  [0,7,0,2,1,0,0,3,0,0],
  [0,1,0,0,1,2,2,0,3,0]
];
export const gradeCounts=[[5,30,10],[30,20,5]];
export const gradeGroups=["本科生","研究生"];
export const examNames=["甲","乙","丙","丁"];
export const examPoints=[[60,62],[62,60],[78,80],[80,78]];
export const distribution=[10,10,20,30,50];
export const hairCounts=[["黑色",75],["棕色",15],["金色",5],["红色",0],["其他",5]];
export const bankItems=["面包","鸡蛋","苹果","米","茶","糖","牛奶","盐","油","可乐"];
export const mean=xs=>xs.reduce((s,x)=>s+x,0)/xs.length;
export const variance=(xs,denominator=xs.length)=>{
  const average=mean(xs);
  return xs.reduce((s,x)=>s+(x-average)**2,0)/denominator;
};
export const multiply=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
export const norm=x=>Math.hypot(...x);
export const distance=(a,b)=>norm(a.map((x,i)=>x-b[i]));
export const center=x=>{const m=mean(x);return x.map(v=>v-m)};
export function cosine(a,b){
  const length=norm(a)*norm(b);
  return length?Math.max(-1,Math.min(1,multiply(a,b)/length)):NaN;
}
export const pearson=(a,b)=>cosine(center(a),center(b));

export function setMetrics(a,b,universe){
  const aset=new Set(a),bset=new Set(b);
  const union=[...new Set([...a,...b])],intersection=union.filter(x=>aset.has(x)&&bset.has(x));
  const bothAbsent=universe.filter(x=>!aset.has(x)&&!bset.has(x));
  return {union,intersection,bothAbsent,jaccard:union.length?intersection.length/union.length:NaN,
    smc:universe.length?(intersection.length+bothAbsent.length)/universe.length:NaN};
}
export function entropy(counts) {
  const total=counts.reduce((s,n)=>s+n,0);
  return total?counts.reduce((h,count)=>{
    const p=count/total;
    return p?h-p*Math.log2(p):h;
  },0):0;
}
export function jointMetrics(rows){
  const x=rows.map(row=>row.reduce((s,int)=>s+int,0));
  const y=rows[0].map((_,i)=>rows.reduce((s,row)=>s+row[i],0));
  const n=x.reduce((s,v)=>s+v,0);
  const hx=entropy(x),hy=entropy(y),hxy=entropy(rows.flat());
  const conditional=rows.reduce((sum,row,i)=>sum+x[i]/n*entropy(row),0);
  return {x,y,n,hx,hy,hxy,conditional,mi:hy-conditional};
}
export function project(points,degrees,origin=[mean(points.map(p=>p[0])),mean(points.map(p=>p[1]))]){
  const radians=degrees*Math.PI/180;
  const direction=[Math.cos(radians),Math.sin(radians)];
  const scores=points.map(p=>multiply(p.map((v,j)=>v-origin[j]),direction));
  const reconstruction=scores.map(z=>direction.map((w,i)=>origin[i]+z*w));
  const loss=points.reduce((sum,p,j)=>sum+distance(p,reconstruction[j])**2,0);
  return {direction,origin,scores,reconstruction,loss,variance:variance(scores,points.length-1)};
}
