export const viewers=["小林","小陈","小周","小吴"];
export const films=["星际穿越","三体","流浪地球","爱在黎明破晓前","海上钢琴师"];
export const ratings=[
 [5,4,null,1,null],
 [5,4,4,1,2],
 [4,5,5,2,null],
 [1,2,2,5,4]
];
export const mean=values=>values.reduce((sum,value)=>sum+value,0)/values.length;
export const dot=(a,b)=>a.reduce((sum,value,index)=>sum+value*b[index],0);
export function cosine(a,b){
 if(!a.length)return null;
 const denominator=Math.sqrt(dot(a,a)*dot(b,b));
 return denominator>0?dot(a,b)/denominator:null;
}
export const userMeans=ratings.map(row=>mean(row.filter(value=>value!==null)));
const shares=(a,b)=>a.flatMap((value,i)=>value!==null&&b[i]!==null?[i]:[]);
const select=(row,indexes)=>indexes.map(i=>row[i]);

export function userNeighbors(user=0,item=2){
 const focus=ratings[user];
 return ratings.flatMap((row,i)=>{
  if(i===user||row[item]===null)return [];
  const shared=shares(focus,row);
  const similarity=cosine(select(focus,shared),select(row,shared));
  return similarity===null?[]:[{i,shared,similarity,value:row[item]}];
 }).sort((a,b)=>b.similarity-a.similarity);
}

export function filmSimilarity(a,b,adjusted=true){
 const users=ratings.flatMap((row,i)=>row[a]!==null&&row[b]!==null?[i]:[]);
 const first=users.map(i=>ratings[i][a]-(adjusted?userMeans[i]:0));
 const second=users.map(i=>ratings[i][b]-(adjusted?userMeans[i]:0));
 return {users,first,second,similarity:cosine(first,second)};
}

export function itemNeighbors(user=0,item=2){
 return ratings[user].flatMap((value,i)=>{
  if(i===item||value===null)return [];
  const comparison=filmSimilarity(i,item);
  return comparison.similarity>0?[{i,value,...comparison}]:[];
 }).sort((a,b)=>b.similarity-a.similarity);
}

export function itemPrediction(neighbors,user=0){
 const baseline=userMeans[user];
 const totalWeight=neighbors.reduce((sum,row)=>sum+Math.abs(row.similarity),0);
 return totalWeight>0?baseline+neighbors.reduce((sum,row)=>sum+row.similarity*(row.value-baseline),0)/totalWeight:null;
}

export const filmFeatures=[
 ["星际穿越",[1,0,0,0]],
 ["流浪地球",[1,1,0,0]],
 ["头号玩家",[1,1,0,0]],
 ["泰坦尼克号",[0,0,1,0]],
 ["喜剧之王",[0,0,0,1]]
];
export function contentInterest(selected){
 if(!selected.length)return null;
 const vector=filmFeatures[0][1].map((_,j)=>mean(selected.map(i=>filmFeatures[i][1][j])));
 const candidates=filmFeatures.flatMap(([name,x],i)=>selected.includes(i)?[]:[{name,score:cosine(vector,x)}])
   .sort((a,b)=>b.score-a.score);
 return {vector,candidates};
}

const hybridFilms=[["三体",.55,.93],["火星救援",.81,.82],["海上钢琴师",.96,.16]];
export function hybridRanking(alpha){
 return hybridFilms.map(([name,cf,content])=>({name,cf,content,score:alpha*cf+(1-alpha)*content}))
   .sort((a,b)=>b.score-a.score);
}

export function exposureRounds(rounds){
 const trace=[[50,50]];
 for(let i=0;i<rounds;i++){
  const [a,b]=trace.at(-1);
  const share=i===0?.65:Math.max(.05,Math.min(.95,.5+1.7*(a/(a+b)-.5)));
  const next=Math.round(100*share);
  trace.push([a+next,b+100-next]);
 }
 return trace;
}

export const exampleUser=[.9,.2];
export const exampleItem=[.5,.6];
export const biasParts={global:3.5,user:.4,item:-.2};
export const biasScore=(p,q,bias=biasParts)=>bias.global+bias.user+bias.item+dot(p,q);

export function updateUser(eta,target=5){
 const previous=biasScore(exampleUser,exampleItem);
 const error=target-previous;
 const vector=exampleUser.map((value,i)=>value+eta*error*exampleItem[i]);
 return {error,previous,vector,prediction:biasScore(vector,exampleItem)};
}

export const towers=[
 ["星际穿越",[.98,.18]],["流浪地球",[.91,.38]],["头号玩家",[.83,.49]],
 ["泰坦尼克号",[.18,.98]],["海上钢琴师",[.32,.92]],["火星救援",[.94,.25]]
];
export const queries=[["科幻兴趣",[.95,.30]],["爱情兴趣",[.25,.97]],["混合兴趣",[.71,.71]]];
const bucket=vector=>vector[0]>=vector[1]?0:1;
export function vectorSearch(query,k,buckets=2){
 const scored=towers.map(([name,v],i)=>({name,i,v,score:dot(query,v),bucket:bucket(v)}))
  .sort((a,b)=>b.score-a.score||a.i-b.i);
 const searched=scored.filter(row=>buckets===2||row.bucket===bucket(query));
 const hits=searched.slice(0,k);
 const exact=scored.slice(0,k);
 return {hits,exact,searched:searched.length,recall:exact.filter(row=>hits.some(hit=>hit.i===row.i)).length/k};
}
