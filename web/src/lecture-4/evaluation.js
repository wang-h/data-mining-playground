import {chooseExt,explain,rangeExt,seededExt} from "../lecture-2/scene.js";
import {board,comparison,math,navigation,number,scatter,sections} from "./visuals.js";
import {dbscan,distances,hierarchy,labelEntropy,labelsFor,lloyd,plusPlus,threeGroups} from "./model.js";
import {sseFormula} from "./partition.js";

function randomness(s){
 let seed=72,k=3;
 function draw(){
  const random=seededExt(seed);
  const points=Array.from({length:64},()=>[random()*82+8,random()*64+9]);
  const matrix=distances(points);
  const average=lloyd(points,plusPlus(points,k,seed+8).centers).at(-1);
  const dense=dbscan(matrix,7.5,4);
  const max=hierarchy(matrix,"max",null,k).at(-1);
  const fitLabel=(title,labels,centers=[])=>[title,host=>scatter(host,{points,labels,centers,tight:true,label:title,size:4})];
  comparison(s.graphic,[
   fitLabel("均匀随机点",[]),
   fitLabel("DBSCAN",dense.labels),
   fitLabel("K 均值",average.labels,average.updated),
   fitLabel("MAX 凝聚",labelsFor(max.groups,points.length))
  ]);
  explain(s,"四图使用同一批随机样本。K 均值和 MAX 固定 K。DBSCAN 用 ε=7.5、MinPts=4。可更换种子，比较分组的稳定性与任务依据。",[["点数",points.length],["指定 K",k],["DBSCAN 簇数",dense.clusters],["DBSCAN 噪声",dense.labels.filter(g=>g<0).length]]);
 }
 rangeExt(s.controls,"随机种子",1,100,1,seed,v=>{seed=v;draw();});
 rangeExt(s.controls,"分组数 K",2,7,1,k,v=>{k=v;draw();});
 draw();
}

function external(s){
 let reference=0,k=3;
 const points=threeGroups.map(([x,y,g],i)=>[x,y,i%3===0?(g+1)%3:g]);
 const fit=count=>lloyd(points,plusPlus(points,count,14).centers).at(-1);
 function draw(){
  const value=fit(k);
  const truth=reference?points:threeGroups;
  comparison(s.graphic,[
   ["聚类输出",host=>scatter(host,{points,labels:value.labels,centers:value.updated,tight:true,label:"只用几何特征得到的分组"})],
   ["独立参考标签",host=>scatter(host,{points,labels:truth.map(p=>p[2]),tight:true,label:"用独立的参考类别着色"})]
  ]);
  explain(s,"互换参考标签只改变外部指标。用固定 K 比较 SSE 的同时，也可看分组与独立标签的吻合程度。",[["内部 SSE",number(value.sse,1)],["加权标签熵",number(labelEntropy(truth,value.labels),3)+" bit"]]);
 }
 rangeExt(s.controls,"簇数 K",2,6,1,k,v=>{k=v;draw();});
 chooseExt(s.controls,"参考标签",[[0,"生成类别"],[1,"三分之一标签重编码"]],reference,v=>{reference=v;draw();});
 math(s,"内部平方误差",sseFormula);
 math(s,"按簇大小加权的外部标签熵",'<mrow><mi>H</mi><mo>=</mo><mo>−</mo><munder><mo>∑</mo><mi>k</mi></munder><mfrac><msub><mi>n</mi><mi>k</mi></msub><mi>N</mi></mfrac><munder><mo>∑</mo><mi>c</mi></munder><msub><mi>p</mi><mrow><mi>k</mi><mi>c</mi></mrow></msub><msub><mi>log</mi><mn>2</mn></msub><msub><mi>p</mi><mrow><mi>k</mi><mi>c</mi></mrow></msub></mrow>');
 draw();
}

export function evaluation(host,page){
 const s=board(host,page);
 if(page===98||page===99){
  navigation(s,[["有结构吗","在随机点上比较三种算法",100],["组内紧吗","用内部 SSE 比较",101],["贴合真值吗","用独立标签检验",101]]);
 }else if(page===100)randomness(s);
 else if(page===101)external(s);
 else navigation(s,sections.map(([name],i)=>[name,["改尺度以后，分组还能解释吗？","哪种起点导致较高 SSE？","短边如何产生链式误合？","同一 ε 能覆盖两种密度吗？","随机点为什么也有色块？"][i],i===0?7:i===1?28:i===2?74:i===3?97:100]));
}
