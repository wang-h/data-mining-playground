// Reproducible teaching simulation with the original distribution sizes.
// Points are [x, y, class, ID]. Random bits used as nuisance features are a function of ID.
import {seededExt} from "../full-lecture/core.js";

function population(seed,idOffset=0,perClass=5400){
  const random=seededExt(seed);
  const gaussian=()=>Math.sqrt(-2*Math.log(random()||1e-10))*Math.cos(2*Math.PI*random());
  const data=[];
  for(let label=0;label<=1;label++){
    const group=Array.from({length:perClass},(_,i)=>{
      const positiveBody=label&&i<Math.round(perClass*5000/5400);
      const x=positiveBody?10+gaussian()*2.25:random()*20;
      const y=positiveBody?10+gaussian()*2.25:random()*20;
      return [x,y,label,idOffset+label*perClass+i];
    });
    for(let i=group.length-1;i>0;i--){
      const j=Math.floor(random()*(i+1));
      [group[i],group[j]]=[group[j],group[i]];
    }
    data.push(group);
  }
  return data;
}
const base=population(321);
const more=population(611,12000,540).flat();
const studies={
  base:{train:base.flatMap(g=>g.slice(0,540)),test:base.flatMap(g=>g.slice(540)),features:2},
  large:{train:[...base.flatMap(g=>g.slice(0,540)),...more],test:base.flatMap(g=>g.slice(540)),features:2},
  base30:{train:base.flatMap(g=>g.slice(0,1620)),test:base.flatMap(g=>g.slice(1620)),features:2},
  noise:{train:base.flatMap(g=>g.slice(0,1620)),test:base.flatMap(g=>g.slice(1620)),features:102}
};
export function studyData(kind){return studies[kind]}

function feature(row,index){
  if(index<2)return row[index];
  let value=Math.imul(row[3]+73,0x9e3779b1)^Math.imul(index+217,0x85ebca6b);
  value=Math.imul(value^(value>>>16),0x7feb352d);
  value=Math.imul(value^(value>>>15),0x846ca68b);
  return ((value^(value>>>16))>>>0)/4294967296;
}
function weightedGini(n,positive){
  return n?2*positive*(n-positive)/n:0;
}
function bestRule(rows,features,minimum){
  const n=rows.length,p=rows.reduce((sum,row)=>sum+row[2],0),base=weightedGini(n,p);
  let best=null;
  const evaluate=(axis,value,left,lp)=>{
    if(left<minimum||n-left<minimum)return;
    const gain=base-weightedGini(left,lp)-weightedGini(n-left,p-lp);
    if(gain>1e-10&&(!best||gain>best.gain+1e-10))best={axis,value,gain};
  };
  if(n<2*minimum||!p||p===n)return null;
  for(let axis=0;axis<2;axis++){
    const ordered=[...rows].sort((a,b)=>a[axis]-b[axis]);
    let positive=0;
    for(let i=1;i<ordered.length;i++){
      positive+=ordered[i-1][2];
      if(ordered[i-1][axis]<ordered[i][axis])evaluate(axis,(ordered[i-1][axis]+ordered[i][axis])/2,i,positive);
    }
  }
  // The noise dimensions use an explicit quartile grid rather than scanning all midpoints.
  for(let axis=2;axis<features;axis++){
    const nBins=[0,0,0,0],pBins=[0,0,0,0];
    for(const row of rows){
      const bin=Math.floor(feature(row,axis)*4);
      nBins[bin]++;pBins[bin]+=row[2];
    }
    let cumulative=0,positive=0;
    for(let i=0;i<3;i++){
      cumulative+=nBins[i];positive+=pBins[i];
      evaluate(axis,(i+1)/4,cumulative,positive);
    }
  }
  return best;
}

export function train(kind,{depth=30,minimum=3,minGain=0,limit=50}={}){
  const data=studyData(kind);
  const make=(rows,d)=>{
    const positive=rows.reduce((sum,row)=>sum+row[2],0);
    return {prediction:positive>rows.length/2?1:0,positive,count:rows.length,depth:d};
  };
  const root=make(data.train,0);
  function candidate(node,rows){
    return node.depth<depth?bestRule(rows,data.features,minimum):null;
  }
  const leaves=[{node:root,rows:data.train,rule:candidate(root,data.train)}];
  let steps=0;
  while(steps<limit){
    let i=-1;
    for(let j=0;j<leaves.length;j++)if(leaves[j].rule&&
      (i<0||leaves[j].rule.gain>leaves[i].rule.gain))i=j;
    if(i<0||leaves[i].rule.gain/leaves[i].rows.length<minGain)break;
    const [{node,rows,rule}]=leaves.splice(i,1);
    const left=[],right=[];
    for(const row of rows)(feature(row,rule.axis)<=rule.value?left:right).push(row);
    node.rule=rule;node.step=++steps;
    node.children=[make(left,node.depth+1),make(right,node.depth+1)];
    leaves.push({node:node.children[0],rows:left,rule:candidate(node.children[0],left)},
      {node:node.children[1],rows:right,rule:candidate(node.children[1],right)});
  }
  return {root,steps,train:data.train,test:data.test};
}
export function predict(root,row,steps){
  while(root.rule&&root.step<=steps){
    const {axis,value}=root.rule;
    root=root.children[feature(row,axis)<=value?0:1];
  }
  return root.prediction;
}

const cache=new Map();
export function fitted(kind){
  if(!cache.has(kind))cache.set(kind,train(kind));
  return cache.get(kind);
}

export function errorRate(root,data,steps){
  return data.reduce((sum,row)=>sum+Number(row[2]!==predict(root,row,steps)),0)/data.length;
}
export function metrics(model,steps){
  return [errorRate(model.root,model.train,steps),errorRate(model.root,model.test,steps)];
}
export function treeRegions(root,steps,lo=0,hi=20){
  const rectangles=[];
  function collect(node,bounds){
    if(!node.rule||node.step>steps){
      rectangles.push({area:bounds,label:node.prediction});return;
    }
    const {axis,value}=node.rule;
    const index=axis===0?0:1;
    if(value<=bounds[index])return collect(node.children[1],bounds);
    if(value>=bounds[index+2])return collect(node.children[0],bounds);
    const left=[...bounds],right=[...bounds];
    left[index+2]=value;right[index]=value;
    collect(node.children[0],left);collect(node.children[1],right);
  }
  collect(root,[lo,lo,hi,hi]);
  return rectangles;
}
