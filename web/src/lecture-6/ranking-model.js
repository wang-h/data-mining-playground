export const dot=(a,b)=>a.reduce((total,value,index)=>total+value*b[index],0);
export const sigmoid=value=>1/(1+Math.exp(-value));
export const pairLoss=margin=>Math.log1p(Math.exp(-margin));
export const pairGradient=margin=>sigmoid(margin)-1;
export const fmFeatures=[
  {name:"用户 ID",weight:.20,vector:[.8,.2]},
  {name:"电影 ID",weight:.30,vector:[.6,.4]},
  {name:"科幻类别",weight:.15,vector:[.5,.9]},
  {name:"夜间",weight:-.05,vector:[.3,-.4]}
];
export function fmScore(values,features=fmFeatures,bias=.10) {
  const contributions=[];
  for(let left=0;left<values.length;left++) {
    if(!values[left])continue;
    for(let right=left+1;right<values.length;right++) {
      if(!values[right])continue;
      const a=features[left],b=features[right];
      contributions.push({
        label:a.name+" × "+b.name,
        value:dot(a.vector,b.vector)*values[left]*values[right]
      });
    }
  }
  const interaction=contributions.reduce((sum,pair)=>sum+pair.value,0);
  const linear=values.reduce((sum,value,index)=>sum+value*features[index].weight,0);
  return {bias,linear,interaction,prediction:bias+linear+interaction,contributions};
}

export function fastPairSum(vectors) {
  let score=0;
  for(let dimension=0;dimension<vectors[0].length;dimension++) {
    let sum=0,squares=0;
    for(const vector of vectors) {
      const value=vector[dimension];
      sum+=value;
      squares+=value*value;
    }
    score+=(sum*sum-squares)/2;
  }
  return score;
}

export function errorMetrics(truth,predictions) {
  const errors=truth.map((value,index)=>predictions[index]-value);
  const mae=errors.reduce((sum,error)=>sum+Math.abs(error),0)/errors.length;
  const rmse=Math.sqrt(errors.reduce((sum,error)=>sum+error**2,0)/errors.length);
  return {errors,mae,rmse};
}

export const discount=position=>1/Math.log2(position+1);
export function rankingGain(labels) {
  const dcg=labels.reduce((sum,relevance,index)=>sum+(2**relevance-1)*discount(index+1),0);
  const ordered=[...labels].sort((a,b)=>b-a);
  const ideal=ordered.reduce((sum,relevance,index)=>sum+(2**relevance-1)*discount(index+1),0);
  return {dcg,ideal,ndcg:ideal?dcg/ideal:0};
}
export function aucScore(positives,negatives) {
  const pairs=positives.map(a=>negatives.map(b=>a===b?.5:Number(a>b)));
  const wins=pairs.reduce((n,row)=>n+row.reduce((sum,value)=>sum+value,0),0);
  return {pairs,wins,auc:wins/(positives.length*negatives.length)};
}
