import {seededExt} from "../full-lecture/core.js";

export const colors=["#276eb1","#c76a23","#157a69","#9b4c92","#ad4352","#62822a","#5246aa","#957327","#a14a2d","#25829f","#626c84"];
export const color=i=>i<0?"#8693a0":colors[i%colors.length];
export const square=(a,b)=>(a[0]-b[0])**2+(a[1]-b[1])**2;
export const distance=(a,b)=>Math.sqrt(square(a,b));
export const mean=points=>[
 points.reduce((sum,p)=>sum+p[0],0)/points.length,
 points.reduce((sum,p)=>sum+p[1],0)/points.length
];

export function seededGroups(spec,seed){
 const random=seededExt(seed);
 return spec.flatMap(([x,y,rx,ry,count],group)=>Array.from({length:count},()=>{
  const theta=random()*Math.PI*2;
  const radius=Math.sqrt(random());
  return [x+rx*radius*Math.cos(theta),y+ry*radius*Math.sin(theta),group];
 }));
}

export const threeGroups=seededGroups([[49,64,20,15,48],[23,22,6,6,14],[75,22,6,6,14]],82);
export const tenGroups=seededGroups(Array.from({length:10},(_,i)=>[10+20*(i%5),i<5?60:22,4.5,5.8,12]),42);
const limitSets=[
 seededGroups([[34,40,29,28,70],[72,55,5,6,12],[76,26,6,5,12]],30),
 seededGroups([[34,42,27,27,24],[72,57,6,6,38],[76,25,6,6,38]],13),
 [0,1].flatMap(group=>Array.from({length:40},(_,i)=>{
  const t=Math.PI*i/39;
  return [27+39*group+23*Math.cos(t),30+25*group+(group?-1:1)*20*Math.sin(t)+2*Math.sin(i*7),group];
 }))
 ];
export const geometry=kind=>limitSets[kind];
export const distances=points=>points.map(a=>points.map(b=>distance(a,b)));

export function assignments(points,centers){
 return points.map(point=>{
  let best=0;
  for(let i=1;i<centers.length;i++){
   if(square(point,centers[i])<square(point,centers[best]))best=i;
  }
  return best;
 });
}

const error=(points,centers,labels)=>points.reduce((sum,p,i)=>sum+square(p,centers[labels[i]]),0);

export function lloyd(points,initial,tolerance=0){
 let centers=initial;
 let prior;
 const trace=[];
 for(let iteration=1;iteration<=50;iteration++){
  const labels=assignments(points,centers);
  const next=centers.map((center,i)=>{
   const members=points.filter((_,j)=>labels[j]===i);
   return members.length?mean(members):center;
  });
  const changes=prior?labels.filter((label,i)=>label!==prior[i]).length:points.length;
  trace.push({iteration,centers,updated:next,labels,changes,assignedSse:error(points,centers,labels),sse:error(points,next,labels)});
  if(prior&&changes/points.length<=tolerance)break;
  prior=labels;
  centers=next;
 }
 return trace;
}

export function plusPlus(points,count,seed){
 const random=seededExt(seed);
 const indices=[];
 const trace=[];
 while(indices.length<count){
  const available=points.map((_,i)=>i).filter(i=>!indices.includes(i));
  const weights=points.map((point,i)=>indices.includes(i)?0:indices.length?Math.min(...indices.map(j=>square(point,points[j]))):1);
  const sum=weights.reduce((total,weight)=>total+weight,0);
  const draw=random();
  let remaining=draw*sum;
  const chosen=sum?available.find(i=>(remaining-=weights[i])<0)??available.at(-1):available[Math.floor(draw*available.length)];
  trace.push({indices:[...indices],chosen,probabilities:weights.map((weight,i)=>sum?weight/sum:Number(available.includes(i))/available.length)});
  indices.push(chosen);
 }
 return {trace,centers:indices.map(i=>points[i])};
}

function makeGroup(points,indices,colorIndex){
 const center=mean(indices.map(i=>points[i]));
 return {indices,colorIndex,sse:indices.reduce((sum,i)=>sum+square(points[i],center),0)};
}

export function bisect(points,count){
 let groups=[makeGroup(points,points.map((_,i)=>i),0)];
 const trace=[{groups,sse:groups[0].sse}];
 for(let round=1;round<count;round++){
  const split=groups.filter(g=>g.indices.length>1).reduce((best,g)=>g.sse>best.sse?g:best);
  const members=split.indices.map(i=>points[i]);
  const trials=Array.from({length:6},(_,j)=>lloyd(members,plusPlus(members,2,31*round+j).centers).at(-1))
   .filter(fit=>new Set(fit.labels).size===2);
  const best=trials.reduce((a,b)=>b.sse<a.sse?b:a);
  const left=makeGroup(points,split.indices.filter((_,i)=>best.labels[i]===0),split.colorIndex);
  const right=makeGroup(points,split.indices.filter((_,i)=>best.labels[i]===1),round);
  groups=groups.flatMap(g=>g===split?[left,right]:[g]);
  trace.push({groups,split,children:[left,right],sse:groups.reduce((sum,g)=>sum+g.sse,0)});
 }
 return trace;
}

export const sixMatrix=[
 [0,.24,.22,.37,.34,.23],
 [.24,0,.15,.20,.14,.25],
 [.22,.15,0,.15,.28,.11],
 [.37,.20,.15,0,.29,.22],
 [.34,.14,.28,.29,0,.39],
 [.23,.25,.11,.22,.39,0]
];

export function linkageDistance(a,b,mode,matrix){
 if(mode==="ward"||mode==="centroid"){
  const d2=square(a.center,b.center);
  return mode==="ward"?d2*a.members.length*b.members.length/(a.members.length+b.members.length):Math.sqrt(d2);
 }
 const values=a.members.flatMap(i=>b.members.map(j=>matrix[i][j]));
 if(mode==="min")return Math.min(...values);
 if(mode==="max")return Math.max(...values);
 return values.reduce((sum,v)=>sum+v,0)/values.length;
}

export function hierarchy(matrix,mode,points=null,minimum=1){
 let groups=matrix.map((_,i)=>({id:i,members:[i],center:points?.[i],height:0}));
 const trace=[{groups}];
 while(groups.length>minimum){
  let best;
  for(let i=0;i<groups.length;i++){
   for(let j=i+1;j<groups.length;j++){
    const a=groups[i],b=groups[j];
    const d=linkageDistance(a,b,mode,matrix);
    // Resolve equal distances towards the larger combined cluster, as in the six-point slides.
    const size=a.members.length+b.members.length;
    if(!best||d<best.d-1e-10||(Math.abs(d-best.d)<1e-10&&size>best.size))best={a,b,d,size};
   }
  }
  const {a,b,d}=best;
  const members=[...a.members,...b.members].sort((x,y)=>x-y);
  const merged={id:matrix.length+trace.length-1,members,center:points?mean(members.map(i=>points[i])):null,height:d,children:[a,b]};
  groups=groups.filter(g=>g!==a&&g!==b).concat(merged);
  trace.push({groups,merged});
 }
 return trace;
}

export function labelsFor(groups,length){
 const labels=Array(length).fill(-1);
 groups.forEach((group,i)=>{
  for(const member of group.members??group.indices)labels[member]=group.colorIndex??i;
 });
 return labels;
}

export function dbscan(matrix,eps,minPts){
 const neighbors=matrix.map(row=>row.flatMap((d,i)=>d<=eps+1e-10?[i]:[]));
 const core=neighbors.map(row=>row.length>=minPts);
 const labels=neighbors.map(()=>-1);
 let clusters=0;
 for(let i=0;i<neighbors.length;i++){
  if(!core[i]||labels[i]>=0)continue;
  const queue=[i];
  labels[i]=clusters;
  for(let j=0;j<queue.length;j++){
   for(const member of neighbors[queue[j]]){
    if(core[member]&&labels[member]<0){
     labels[member]=clusters;
     queue.push(member);
    }
   }
  }
  clusters++;
 }
 for(let i=0;i<neighbors.length;i++){
  if(core[i])continue;
  const first=neighbors[i].find(j=>core[j]);
  if(first!==undefined)labels[i]=labels[first];
 }
 const types=core.map((value,i)=>value?"核心":labels[i]>=0?"边界":"噪声");
 return {neighbors,core,labels,types,clusters};
}

export function labelEntropy(points,labels){
 const labelsByCluster=new Map();
 for(const [i,point] of points.entries()){
  const counts=labelsByCluster.get(labels[i])??new Map();
  counts.set(point[2],(counts.get(point[2])??0)+1);
  labelsByCluster.set(labels[i],counts);
 }
 let total=0;
 for(const counts of labelsByCluster.values()){
  const n=[...counts.values()].reduce((sum,value)=>sum+value,0);
  for(const count of counts.values())total-=count*Math.log2(count/n);
 }
 return total/points.length;
}
