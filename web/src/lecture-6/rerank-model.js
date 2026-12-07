export const movies = [
 ["星际穿越","科幻",.98],["流浪地球","科幻",.95],["三体","科幻",.93],
 ["火星救援","科幻",.90],["沙丘","科幻",.87],["地球脉动","纪录",.76],
 ["奥本海默","历史",.73],["海上钢琴师","音乐",.70]
];

export function remainingScores(selected, lambda, cap = 5) {
 return movies
  .filter(item => !selected.includes(item))
  .map(item => {
   const duplicates = selected.filter(other => other[1] === item[1]).length;
   const similarity = Number(duplicates > 0);
   return {item, similarity, blocked:duplicates >= cap,
    score:selected.length ? lambda * item[2] - (1-lambda) * similarity : item[2]};
  })
  .sort((a,b) => b.score-a.score);
}

export function movieList(lambda, cap = 5) {
 const selected = [];
 while (selected.length < 5) {
  const next = remainingScores(selected, lambda, cap).find(entry => !entry.blocked);
  if (!next) break;
  selected.push(next.item);
 }
 return {selected, categories:new Set(selected.map(item => item[1])).size,
  mean:selected.reduce((sum,item) => sum+item[2],0)/selected.length};
}

const popularity = Array.from({length:100}, (_, i) => 1/(i+1)**1.12);
const mass = popularity.reduce((sum, value) => sum+value, 0);
const baseExposure = popularity.map(value => value/mass);

export function exposureAllocation(explore) {
 const shares = baseExposure.map((value,i) => (1-explore)*value+(i>=20 ? explore/80 : 0));
 const tail = shares.slice(20).reduce((sum,value) => sum+value,0);
 return {shares, tail};
}

export function ucbScores(arms) {
 const rounds = arms.reduce((sum,[,impressions]) => sum+impressions,0);
 return arms.map(([name,impressions,clicks]) => {
  const rate = clicks/impressions;
  const bonus = Math.sqrt(2*Math.log(rounds)/impressions);
  return {name,impressions,clicks,rate,bonus,score:rate+bonus};
 });
}

export function feedbackHistory(rounds, amplify) {
 const history = [[50,50]];
 for (let i=0;i<rounds;i++) {
  const [a,b] = history.at(-1);
  const share = i===0 ? .65 : amplify ? Math.max(.05,Math.min(.95,.5+1.7*(a/(a+b)-.5))) : .5;
  const nextA = Math.round(100*share);
  history.push([a+nextA,b+100-nextA]);
 }
 return history;
}

export function cosine(a,b) {
 const dot = a.reduce((sum,value,i) => sum+value*b[i],0);
 return dot/(Math.hypot(...a)*Math.hypot(...b));
}

export function ndcg(list,relevant,k=10) {
 const dcg = list.slice(0,k).reduce((sum,item,i) => sum+Number(relevant.includes(item))/Math.log2(i+2),0);
 const best = relevant.slice(0,k).reduce((sum,_,i) => sum+1/Math.log2(i+2),0);
 return best ? dcg/best : 0;
}
