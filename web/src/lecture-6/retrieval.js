import {
 E, C, lessonScene, tiles, explain, showTable, go, rangeExt, chooseExt, buttonExt,
 checkboxExt, stepsExt, formulaExt, svgExt, txtExt, lineExt, rectExt, circleExt, bars
} from "../lecture-2/scene.js";
import {mathExt as M} from "../full-lecture/core.js";
import {retrievalPages} from "./retrieval-plan.js";
import {
 viewers,films,ratings,mean,dot,userMeans,userNeighbors,filmSimilarity,itemNeighbors,
 itemPrediction,filmFeatures,contentInterest,hybridRanking,exposureRounds,exampleUser,
 exampleItem,biasParts,biasScore,updateUser,towers,queries,vectorSearch
} from "./retrieval-model.js";

const fixed=(n,d=2)=>n===null?"—":n.toFixed(d);
const vector=v=>"("+v.map(x=>fixed(x)).join(", ")+")";
const fmtCount=n=>n.toLocaleString("zh-CN");
const knownCount=100000,totalCount=943*1682;
const symbol=(value,sub)=>M.sub(M.i(value),M.i(sub));
const call=(f,...args)=>M.r(M.i(f),M.par(args.join(M.o(","))));
const nary=(sign,index,term)=>M.r("<munder>"+M.o(sign)+index+"</munder>",term);
const square=term=>M.sup(M.par(term),M.n("2"));
const del=(u,i)=>M.r(symbol("x",u+i),M.o("−"),symbol("x̄",u));
const abs=term=>M.r(M.o("|"),term,M.o("|"));
const product=(a,b)=>M.r(M.sup(a,M.i("⊤")),b);
const mu=M.i("μ"),hat=symbol("r̂","ui");
const stageText=(x,y,value,fill=C.ink,size=16)=>txtExt(x,y,value,'font-size="'+size+'" font-weight="650" fill="'+fill+'"');

function title(s,content){s.side.replaceChildren(E("p","lecture-one-legend",content))}
function linkSource(s,label,href){
 const source=E("a","lecture-one-legend",label);
 source.href=href;source.target="_blank";source.rel="noopener noreferrer";
 s.side.append(source);
}
function drawFormula(s,label,markup){
 s.formula.replaceChildren();
 formulaExt(s.formula,label,markup);
}
function manual(s,steps,draw){
 stepsExt(s.steps,steps,draw,1000,{autoplay:false});
 draw(0);
}
function darkCell(cell){
 if(cell)Object.assign(cell.style,{background:"#194e77",color:"#fff",fontWeight:"700"});
}

function opening(s){
 const topics=[
  ["01 · 找到候选","内容向量、协同过滤和双塔召回",3],
  ["02 · 排出顺序","FM 特征交叉、排序损失和质量指标",22],
  ["03 · 检查列表","多样性、冷启动探索和长期治理",39]
 ];
 tiles(s.graphic,topics.map(([name,description,page])=>[name,description,"跳到第 "+page+" 页"]),{select:index=>go(topics[index][2])});
 explain(s,"从一次下拉刷新出发，先定位系统在哪一步处理你看到的内容。");
}

function signals(s){
 const behaviors=[
  ["快速划走","曝光了但未停留","没有给星级，也可能没有时间看","确认曾展示、停留时长、网络加载"],
  ["停留 30 秒","打开帖子并停留","可能感兴趣，也可能还在找答案","滚动、收藏、是否读完"],
  ["完整看完","看到了内容结尾","可能喜欢短片，也可能只是顺播","视频长度、是否主动点击或复看"]
 ];
 function draw(index){
  const [name,logged,uncertain,next]=behaviors[index];
  tiles(s.graphic,[[name,"课堂模拟的一次行为"],["日志能确认",logged],["解释仍不确定",uncertain]]);
  explain(s,"下一次检查时可一起看："+next);
 }
 chooseExt(s.controls,"观察行为",behaviors.map(([name],i)=>[i,name]),1,draw);
 draw(1);
}

function funnel(s){
 const data=[
  ["召回","千万级物品 → 几千条","ItemCF、MF、双塔检索",8],
  ["精排","几千条 → 几十条","FM、深度排序模型",22],
  ["重排","几十条 → 首屏 5–10 条","去重、多样性及约束",39]
 ];
 function draw(index){
  const parts=data.map(([name,counts],i)=>{
   const x=100+i*270,accent=i===index?"#205d91":"#e8f2fa",ink=i===index?"#fff":"#224f6a";
   return rectExt(x-92,15,184,83,accent,'rx="5" stroke="#b7d4e7"')+
    stageText(x,44,name,ink,19)+stageText(x,76,counts,ink,13)+
    (i<2?lineExt(x+99,56,x+168,56,C.blue,'marker-end="url(#rec-funnel-arrow)"'):"");
  }).join("");
  s.graphic.innerHTML=svgExt('<defs><marker id="rec-funnel-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M 0 0 L 10 5 L 0 10 Z" fill="'+C.blue+'"/></marker></defs>'+parts,"0 0 742 116","推荐漏斗从召回流向精排与重排");
  explain(s,["先从大库保住可能相关的物品。已漏掉的候选通常进不了后面的排序。","逐条预测当前用户的点击、完播或其他目标，再据此排候选。","从列表整体看重复、约束和多样性，确定最终展示。"][index],[["常见方法",data[index][2]]]);
  link.textContent="进入"+data[index][0]+"相关页 ↗";
  link.onclick=()=>go(data[index][3]);
 }
 chooseExt(s.controls,"查看漏斗阶段",data.map(([name],i)=>[i,name]),0,draw);
 const link=E("button","ext-button");link.type="button";s.side.append(link);
 draw(0);
}

function budget(s){
 const sizes=[10000000,3000,500,50];
 let micros=25;
 const points=["全量物品","召回之后","粗排之后","精排之后"];
 function draw(){
  // Single-core serial arithmetic makes the cost of scoring all candidates comparable.
  const maximum=Math.log10(sizes[0]);
  bars(s.graphic,points.map((name,i)=>[
   name,Math.log10(sizes[i]),fmtCount(sizes[i])+" 条",i===2?C.orange:C.blue
  ]),maximum);
  explain(s,"条形长度取候选数的对数。用同一精排模型逐条串行计算，忽略并行、批处理和 I/O。规模与成本是教学假设。",[
   ["全量精排",fixed(sizes[0]*micros/1e6,1)+" 秒"],["仅精排 500 条",fixed(sizes[2]*micros/1000,2)+" 毫秒"]
  ]);
 }
 rangeExt(s.controls,"单条精排成本（微秒）",5,100,5,micros,v=>{micros=v;draw()});
 draw();
}

function feedbackLoop(s){
 let mode=1,round=0;
 function draw(){
  steps.hidden=mode===0;
  if(mode===0){
   showTable(s,["观测","例子"],[["已观测","用户给看过的电影打了 4 星"],["未观测","一部还没打星的电影"]]);
   explain(s,"星级是用户主动量化的反馈。缺失的电影仍缺乏显式评分。");
   return;
  }
  const trace=exposureRounds(round);
  bars(s.graphic,trace.map(([a,b],i)=>["第 "+i+" 轮",a/(a+b),fixed(100*a/(a+b),1)+"%",C.blue]),1);
  explain(s,"图中只统计 A 类累计曝光占比。初始两类曝光各 50 次。模拟从首轮 65∶35 开始，此后依赖累计份额放大差距，未模拟真实用户偏好。");
 }
 const steps=E("div");
 s.steps.append(steps);
 chooseExt(s.controls,"反馈来源",[[0,"显式反馈"],[1,"隐式反馈"]],1,v=>{mode=v;draw()});
 const stages=["曝光 50∶50","首轮倾斜","第二轮分配","第三轮分配","第四轮分配","第五轮分配"];
 stepsExt(steps,stages,i=>{round=i;draw()},1000,{autoplay:false});
 draw();
}

function content(s){
 const chosen=new Set([0]);
 function draw(){
  const data=contentInterest([...chosen]);
  showTable(s,["候选电影","科幻","动作","爱情","喜剧","与兴趣的余弦"],filmFeatures.map(([name,v],i)=>[
   name,...v,chosen.has(i)?"已喜欢":fixed(data?.candidates.find(row=>row.name===name)?.score??null,3)
  ]),-1);
  title(s,"电影属性是教学用二元标签。");
  explain(s,data?"兴趣向量是已选电影向量的均值。已喜欢的电影不再作为待推荐候选。":"至少选一部已喜欢的电影，再构建兴趣向量。",data?[["用户兴趣向量",vector(data.vector)]]:[]);
 }
 filmFeatures.slice(0,2).forEach(([name],i)=>checkboxExt(s.controls,"喜欢《"+name+"》",chosen.has(i),value=>{if(value)chosen.add(i);else chosen.delete(i);draw()}));
 const p=symbol("p","u"),x=symbol("x","i");
 drawFormula(s,"内容相似度",M.r(call("s",M.i("u"),M.i("i")),M.o("="),M.frac(product(p,x),M.r(M.norm(p),M.norm(x)))));
 draw();
}

function blending(s){
 function draw(alpha){
  const ranked=hybridRanking(alpha);
  showTable(s,["当前排名","候选电影","协同分","内容分","混合分"],ranked.map((row,i)=>[
   i+1,row.name,...[row.cf,row.content,row.score].map(value=>fixed(value,3))
  ]),0);
  explain(s,"同一批候选只有融合权重在变。α=0 全看内容，α=1 全看协同过滤。实际分数可能需要不同的校准方法。");
 }
 rangeExt(s.controls,"协同过滤权重 α",0,1,.05,.25,draw);
 const a=M.i("α");
 drawFormula(s,"融合得分",M.r(M.i("s"),M.o("="),a,symbol("s","CF"),M.o("+"),M.par(M.r(M.n("1"),M.o("−"),a)),symbol("s","CB")));
 draw(.25);
}

function matrix(s){
 function draw(mode){
  showTable(s,["用户",...films],ratings.map((row,i)=>[viewers[i],...row.map((v,j)=>i===0&&j===2?"？":v??"—")]),mode===0?0:-1);
  if(mode===1){
   for(const row of s.graphic.querySelectorAll("tr"))darkCell(row.cells[3]);
  }
  explain(s,mode===0?"高亮小林这一行。查谁和他的历史打分相近，再问这些人给《流浪地球》打了几分。":"高亮《流浪地球》这一列。查哪些电影有相近的评分分布，再用小林已经给出的评分。");
 }
 chooseExt(s.controls,"评分表视角",[[0,"沿用户找"],[1,"沿电影找"]],0,draw);
 title(s,"4×5 教学数据。短横线代表未观测，问号是要预测的评分。");
 draw(0);
}

function userCF(s){
 const neighbors=userNeighbors();
 let k=2,revealed=false;
 function draw(){
  const selected=neighbors.slice(0,k);
  showTable(s,["用户","共同评分","对流浪地球","余弦","选入"],neighbors.map(({i,shared,similarity,value},rank)=>[
   viewers[i],shared.map(j=>ratings[i][j]).join("，"),value,revealed?fixed(similarity,3):"待算",
   revealed&&rank<k?"✓":"—"
  ]));
  explain(s,revealed?"用选中邻居对目标电影的已知评分等权取平均。":"小林对共同评分的三部电影分别给了 5、4、1 分。先猜哪些观众最相近。",revealed?[
    ["邻居评分",selected.map(row=>row.value).join("、")],["UserCF 预测",fixed(mean(selected.map(row=>row.value)))+" 分"]
  ]:[]);
 }
 rangeExt(s.controls,"近邻数 k",1,neighbors.length,1,k,v=>{k=v;draw()});
 buttonExt(s.controls,"计算 UserCF",()=>{revealed=true;draw()});
 drawFormula(s,"邻居等权预测",M.r(hat,M.o("="),M.frac(nary("∑",M.i("v∈N"),symbol("r","vi")),M.i("k"))));
 title(s,"共同评分依次为《星际穿越》《三体》《爱在黎明破晓前》。");
 draw();
}

function adjustedCosine(s){
 function draw(adjusted){
  const {users,first,second,similarity}=filmSimilarity(0,2,adjusted);
  showTable(s,["共同用户","个人均分","星际穿越","流浪地球",adjusted?"中心化后分数":"原始分数"],users.map((id,j)=>[
   viewers[id],fixed(userMeans[id],1),ratings[id][0],ratings[id][2],fixed(first[j],1)+"，"+fixed(second[j],1)
  ]));
  explain(s,adjusted?"每行分别用个人均分作基线。小吴给两部电影的分数都低于自己的均分。":"直接比较原始分数。下一步去除各用户自身的打分宽严差。",[["物品余弦",fixed(similarity,3)]]);
 }
 chooseExt(s.controls,"比较方式",[[false,"原始评分"],[true,"扣除个人均分"]],false,draw);
 const common=M.i("u∈Uᵢⱼ"),ai=M.par(del("u","i")),aj=M.par(del("u","j"));
 drawFormula(s,"Adjusted Cosine",M.r(symbol("s","ij"),M.o("="),M.frac(
  nary("∑",common,M.r(ai,aj)),
  M.r(M.sqrt(nary("∑",common,square(del("u","i")))),M.sqrt(nary("∑",common,square(del("u","j")))))
  )));
 draw(false);
}

function itemCF(s){
 const neighbors=itemNeighbors();
 let k=2,revealed=false;
 function draw(){
  const selected=neighbors.slice(0,k);
  showTable(s,["小林给过分的电影","小林的评分","与流浪地球的相似度","相对均分的偏差"],neighbors.map(row=>[
   films[row.i],row.value,revealed?fixed(row.similarity,3):"待算",revealed?fixed(row.value-userMeans[0]):"—"
  ]));
  explain(s,revealed?"把相似度当作权重。先加权平均小林的评分偏差，再加回小林均分 3.33。":"选入已评分且相似度为正的电影。先预计 4、5 分分别要给多大权重。",revealed?[
   ["加权近邻",selected.map(row=>films[row.i]).join("、")],["ItemCF 预测",fixed(itemPrediction(selected))+" 分"]
  ]:[]);
 }
 rangeExt(s.controls,"近邻数 k",1,neighbors.length,1,k,v=>{k=v;draw()});
 buttonExt(s.controls,"计算 ItemCF",()=>{revealed=true;draw()});
 const condition=M.i("j∈N"),similarity=symbol("s","ij");
 drawFormula(s,"先扣均分再加回",M.r(hat,M.o("="),symbol("r̄","u"),M.o("+"),M.frac(
   nary("∑",condition,M.r(similarity,M.par(M.r(symbol("r","uj"),M.o("−"),symbol("r̄","u"))))),
   nary("∑",condition,abs(similarity))
  )));
 draw();
}

function sparsity(s){
 function draw(extra){
  const observed=knownCount+extra;
  const missing=totalCount-observed,r=observed/totalCount;
  const x=30,w=590;
  s.graphic.innerHTML=svgExt(
   rectExt(x,38,w,54,"#e7eff7",'rx="5"')+
   rectExt(x,38,w*r,54,C.blue,'rx="5"')+
   stageText(x+70,127,"已观测 "+fixed(100*r,2)+"%",C.blue,15)+
   stageText(x+w-63,127,"未观测 "+fixed(100*(1-r),2)+"%",C.ink,15),
   "0 0 660 147","MovieLens 评分矩阵的已观测比例与未观测比例"
  );
  explain(s,extra?"新增评分全部填入原先空着的格子。增加的数据量为课堂假设。":"把每个用户与每部电影都当作一个可能的组合，分母是 943×1682。初始计数来自 MovieLens 100K。",[
   ["可能格子",fmtCount(totalCount)],["已评分",fmtCount(observed)],["空白格",fmtCount(missing)+"（"+fixed(100*(1-r),2)+"%）"]
  ]);
 }
 rangeExt(s.controls,"假设新增的不同评分项",0,200000,10000,0,draw);
 title(s,"原课件写作 93.69%。按 943×1682 格计算得 93.6953…%，四舍五入为 93.70%。");
 linkSource(s,"GroupLens · MovieLens 100K 数据说明 ↗","https://grouplens.org/datasets/movielens/100k/");
 draw(0);
}

const oldExperiment=[
 [10,.741,.735],[20,.733,.7275],[60,.731,.7265],[90,.7323,.7275],[125,.7331,.728],[200,.7338,.7285]
];
function historical(s){
 function draw(point){
  const x=100,y=28,w=491,h=154;
  const px=index=>x+35+index*(w-60)/(oldExperiment.length-1);
  const py=value=>y+h-(value-.725)/.020*h;
  const labels=oldExperiment.map(([k],i)=>txtExt(px(i),204,k)).join("");
  const guides=[.725,.730,.735,.740,.745].map(v=>lineExt(x,py(v),x+w,py(v),"#e3edf5")+txtExt(x-12,py(v)+4,fixed(v,3),'text-anchor="end"')).join("");
  const curve=(j,color)=>oldExperiment.map((row,i)=>
    (i?lineExt(px(i-1),py(oldExperiment[i-1][j]),px(i),py(row[j]),color):"")+
    circleExt(px(i),py(row[j]),i===point?6:3.5,color)
  ).join("");
  s.graphic.innerHTML=svgExt(stageText(38,16,"MAE",C.ink,14)+guides+curve(1,C.blue)+curve(2,C.orange)+labels+
    stageText(170,233,"蓝 · UserCF",C.blue,14)+stageText(309,233,"橙 · ItemCF",C.orange,14)+stageText(470,233,"横轴 · 近邻数 k",C.ink,14),
    "0 0 640 250","原课件比较实验重绘，纵轴为 MAE，邻居数按列举的候选值排列");
  const [k,user,item]=oldExperiment[point];
  explain(s,"训练比例 x=0.8。点值为按原课件实验图读出的近似值，仅用于解读这组历史对比。",[["邻居数",k],["UserCF MAE",fixed(user,4)],["ItemCF MAE",fixed(item,4)]]);
 }
 chooseExt(s.controls,"查看近邻数",oldExperiment.map(([k],i)=>[i,String(k)]),2,draw);
 title(s,"Amazon 早期实践另有工程优势：物品邻居表可离线计算并供多个用户复用。");
 draw(2);
}

function neighborLimit(s){
 let n=100000,k=2;
 function draw(){
  const comparison=[0,1,3,4].map(i=>({i,...filmSimilarity(i,2)}));
  const retained=comparison.filter(row=>row.users.length>=k);
  showTable(s,["待比较物品","与流浪地球的共评人数","满足最低共评"],comparison.map(row=>[
   films[row.i],row.users.length,row.users.length>=k?"可比较":"排除"
  ]));
  explain(s,"这里用最低共评人数控制可靠性。大库通常只保留稀疏 Top-K 邻居，以下物品对数是全量存储的上界规模。",[
   ["仍可比的电影",retained.length],["无序物品对",fmtCount(n*(n-1)/2)]
  ]);
 }
 rangeExt(s.controls,"最低共评人数",1,4,1,k,v=>{k=v;draw()});
 rangeExt(s.controls,"物品库大小",10000,1000000,10000,n,v=>{n=v;draw()});
 draw();
}

function latent(s){
 function draw(weight){
  const p=[exampleUser[0],weight],items=[[films[2],exampleItem],[films[3],[.2,.9]]];
  const x=75,y=184,scale=147;
  const point=(v,color,caption)=>lineExt(x,y,x+scale*v[0],y-scale*v[1],color,'stroke-width="3"')+
   circleExt(x+scale*v[0],y-scale*v[1],5,color)+
   txtExt(x+scale*v[0]+8,y-scale*v[1]+5,caption,'text-anchor="start" font-size="15" fill="'+color+'"');
  s.graphic.innerHTML=svgExt(lineExt(x,y,525,y,"#bccedd")+lineExt(x,y,x,15,"#bccedd")+
   stageText(43,32,"隐维度 2",C.gray,13)+stageText(497,206,"隐维度 1",C.gray,13)+
   point(p,"#154467","用户 p")+point(items[0][1],C.blue,items[0][0])+point(items[1][1],C.orange,items[1][0]),
   "0 0 550 220","用户向量与两个电影向量的同一潜空间");
  explain(s,"二维向量是教学设定。它们的坐标方向和长度都影响内积。",items.map(([name,q])=>[name,fixed(dot(p,q),3)]));
 }
 rangeExt(s.controls,"用户在第二隐维度的权重",.1,.9,.1,.2,draw);
 drawFormula(s,"基本 MF 匹配分",M.r(hat,M.o("="),product(symbol("p","u"),symbol("q","i"))));
 draw(.2);
}

function basicMF(s){
 let penalty=.1,includeObserved=true;
 function draw(){
  const actual=includeObserved?[4,2,null]:[null,2,null],p=exampleUser;
  const vectors=[exampleItem,[.2,.9],[.8,.3]];
  const scores=vectors.map(q=>dot(p,q));
  const penaltyInput=dot(p,p)+vectors.reduce((sum,v)=>sum+dot(v,v),0);
  const residual=actual.reduce((sum,r,i)=>sum+(r===null?0:(r-scores[i])**2),0);
  showTable(s,["示例记录","给出的评分","内积预测","纳入误差？"],actual.map((r,i)=>[
   i+1,r??"未观测",fixed(scores[i]),r===null?"不纳入":"纳入"
  ]));
  explain(s,"用一位用户、三个教学物品演示损失的计账。即使第三条没打分，也能用已经设定的因子求内积。",[
   ["观测集平方误差",fixed(residual,3)],["加入正则后的目标",fixed(residual+penalty*penaltyInput,3)]
  ]);
 }
 checkboxExt(s.controls,"把第 1 条评分作为观测",true,value=>{includeObserved=value;draw()});
 rangeExt(s.controls,"正则化 λ",0,1,.1,penalty,value=>{penalty=value;draw()});
 const p=symbol("p","u"),q=symbol("q","i");
 drawFormula(s,"只在观测集合 Ω 拟合",M.r(M.i("L"),M.o("="),nary("∑",M.i("(u,i)∈Ω"),square(M.r(symbol("r","ui"),M.o("−"),product(p,q)))),
   M.o("+"),M.i("λ"),M.par(M.r(nary("∑",M.i("u"),M.sup(M.norm(p),M.n("2"))),M.o("+"),nary("∑",M.i("i"),M.sup(M.norm(q),M.n("2")))))));
 draw();
}

function bias(s){
 const values=[
  ["整体均值 μ",biasParts.global,"所有评分的平均基线"],
  ["用户偏差 bᵤ",biasParts.user,"小林比平均用户多打的分"],
  ["物品偏差 bᵢ",biasParts.item,"这部电影相对全局均值的基线偏移"],
  ["匹配残差 pᵤᵀqᵢ",dot(exampleUser,exampleItem),"小林与《流浪地球》的匹配"]
 ];
 manual(s,["整体基线","用户宽严","物品偏差","个性化匹配"],part=>{
  const shown=values.slice(0,part+1);
  showTable(s,["预测的组成","本例（分）","含义"],shown.map(([name,val,note])=>[name,fixed(val),note]),part);
  explain(s,"把每个组成项逐次加进去。偏差由训练学习，物品偏差不能直接代表质量。",[
   ["当前累计分",fixed(shown.reduce((sum,[,val])=>sum+val,0))]
  ]);
 });
 drawFormula(s,"带偏差的 MF",M.r(hat,M.o("="),mu,M.o("+"),symbol("b","u"),M.o("+"),symbol("b","i"),M.o("+"),product(symbol("p","u"),symbol("q","i"))));
}

function sgd(s){
 let eta=.1,stage=0;
 function draw(){
  const {error,previous,vector:updated,prediction}=updateUser(eta);
  const rows=[
   ["原预测",fixed(previous,3)+" 分",vector(exampleUser)],
   ["观察到 5 分","误差 "+fixed(error,3),vector(exampleUser)],
   ["只移动用户向量","新预测 "+fixed(prediction,3)+" 分",vector(updated)]
  ];
  showTable(s,["计算步骤","可核对的结果","小林的向量"],rows.slice(0,stage+1),stage);
  explain(s,["电影向量固定为 "+vector(exampleItem)+"。","先求 r−r̂，下一步让用户向量沿物品的方向移动。","这是一次样本内更新，未加正则且其他量固定。"][stage]);
 }
 const p=symbol("p","u"),q=symbol("q","i");
 drawFormula(s,"一步 SGD（仅更新用户向量）",M.r(p,M.o("←"),p,M.o("+"),M.i("η"),M.par(M.r(symbol("r","ui"),M.o("−"),hat)),q));
 rangeExt(s.controls,"学习率 η",.01,.5,.01,eta,value=>{eta=value;draw()});
 stepsExt(s.steps,["原预测","观察评分","更新向量"],index=>{stage=index;draw()},1000,{autoplay:false});
 draw();
}

function temporal(s){
 const history=[
  [films[0],[.12,.15]],
  [films[1],[.06,.09]],
  [films[3],[.02,.25]]
 ];
 let mode=0,when=0;
 const seen=[true,true,true];
 const sidebar=()=>title(s,"Netflix Prize 以降评分 RMSE 为目标，最终获胜方案融合了多类模型。这里是对两种建模思路的教学演示。");
 function draw(){
  if(mode===0){
   const context=[
    ["较早",.10,[.56,.20]],
    ["较晚",.25,[.62,.40]]
   ];
   showTable(s,["时间","用户偏差","电影偏差","向量匹配","教学预测"],context.map(([label,b,p])=>[
    label,fixed(b),"0.20",fixed(dot(p,exampleItem)),fixed(biasScore(p,exampleItem,{global:3.5,user:b,item:.2}))
   ]),when);
   const [label,b,p]=context[when];
   explain(s,label+"的电影向量固定，用户打分宽严和兴趣可以改变。",[["用户向量",vector(p)]]);
   drawFormula(s,"带时间的评分模型",M.r(hat,M.par(M.i("t")),M.o("="),mu,M.o("+"),call("bᵤ",M.i("t")),M.o("+"),call("bᵢ",M.i("t")),M.o("+"),product(call("pᵤ",M.i("t")),symbol("q","i"))));
  }else{
   const selected=history.filter((_,i)=>seen[i]);
   const normalized=exampleUser.map((value,j)=>value+(selected.length?selected.reduce((sum,[,v])=>sum+v[j],0)/Math.sqrt(selected.length):0));
   showTable(s,["用户已评历史","反馈向量 yⱼ","计入"],history.map(([label,value],i)=>[label,vector(value),seen[i]?"✓":"—"]));
   explain(s,"课堂假设用是否评过作为隐式线索，向量汇总按历史项数的平方根归一化。",[
    ["合并用户向量",vector(normalized)],["对《流浪地球》的预测",fixed(biasScore(normalized,exampleItem),3)]
   ]);
   const p=symbol("p","u"),historyCount=abs(call("N",M.i("u")));
   drawFormula(s,"SVD++ 用户向量",M.r(symbol("p′","u"),M.o("="),p,M.o("+"),M.frac(M.n("1"),M.sqrt(historyCount)),nary("∑",M.i("j∈N(u)"),symbol("y","j"))));
  }
 }
 chooseExt(s.controls,"模型线索",[[0,"时序动态"],[1,"SVD++ 历史"]],0,value=>{
  mode=value;sections[0].hidden=value!==0;sections[1].hidden=value!==1;draw();
 });
 const sections=[E("div"),E("div")];
 sections[1].hidden=true;s.controls.append(...sections);
 chooseExt(sections[0],"观察时间",[[0,"较早"],[1,"较晚"]],0,value=>{when=value;draw()});
 history.forEach(([label],i)=>checkboxExt(sections[1],label,true,value=>{seen[i]=value;draw()}));
 sidebar();
 draw();
}

function twoTower(s){
 const rows=[
  ["离线物品塔","电影标题、海报与标签","编码目录物品向量，更新索引。"],
  ["在线用户塔","用户近期行为与画像","编码当前用户向量，作为查询。"],
  ["线上向量检索","用户向量 + 物品索引","返回内积较高的候选，交下一环节。"]
 ];
 function draw(stage){
  const node=(i,x,y,w)=>{
   const active=stage===i,fill=active?"#225c8d":"#eaf3fa",ink=active?"#fff":"#244b62";
   return rectExt(x,y,w,43,fill,'rx="4" stroke="#bdd8ea"')+stageText(x+w/2,y+27,rows[i][0],ink,15);
  };
  const diagram=node(0,24,14,190)+node(1,24,71,190)+node(2,465,41,195)+
    lineExt(216,35,454,58,C.blue)+lineExt(216,93,454,68,C.blue)+
    stageText(333,35,"物品向量索引",C.ink,14)+stageText(333,104,"实时查询向量",C.ink,14);
  s.graphic.innerHTML=svgExt(diagram,"0 0 690 125","双塔的离线索引与在线用户查询汇入检索");
  explain(s,rows[stage][2],[["这一段使用",rows[stage][1]]]);
 }
 chooseExt(s.controls,"追踪数据流",rows.map(([name],i)=>[i,name]),0,draw);
 drawFormula(s,"两塔输出内积",M.r(call("s",M.i("u"),M.i("i")),M.o("="),
  product(call("f",symbol("x","u")),call("g",symbol("x","i")))));
 draw(0);
}

function topK(s){
 let selected=2,k=3,buckets=2;
 function draw(){
  const [queryName,query]=queries[selected];
  const model=vectorSearch(query,k,buckets),shown=model.hits;
  showTable(s,["检索名次","候选电影","二维向量","内积"],shown.map((row,i)=>[i+1,row.name,vector(row.v),fixed(row.score,3)]));
  explain(s,"用二维教学向量分桶。单桶只检查查询向量所在的桶，两桶等于全量扫描，代表精确参照。",[
   ["当前用户",queryName+" "+vector(query)],["比较候选",model.searched+" / "+towers.length],
   ["覆盖精确 Top-"+k,Math.round(model.recall*100)+"%"]
  ]);
  const missing=model.exact.filter(row=>!shown.some(match=>match.i===row.i));
  title(s,missing.length?"精确 Top-"+k+" 中被漏掉的电影："+missing.map(row=>row.name).join("、"):"当前覆盖了全部精确 Top-"+k+" 电影。");
 }
 chooseExt(s.controls,"用户兴趣",queries.map(([name],i)=>[i,name]),selected,value=>{selected=value;draw()});
 chooseExt(s.controls,"候选搜索范围",[[2,"搜索两桶"],[1,"只搜索一桶"]],2,value=>{buckets=value;draw()});
 rangeExt(s.controls,"召回条数 K",1,towers.length,1,k,value=>{k=value;draw()});
 draw();
}

const lessons=[
 opening,signals,funnel,budget,feedbackLoop,content,blending,
 matrix,userCF,adjustedCosine,itemCF,sparsity,historical,neighborLimit,
 latent,basicMF,bias,sgd,temporal,twoTower,topK
];

export function retrieval(host,page){
 const index=page-1;
 if(!lessons[index])return;
 const s=lessonScene(host,retrievalPages[index][0]);
 lessons[index](s);
}

const pythonMatrix="[\n [5, 4, None, 1, None],\n [5, 4, 4, 1, 2],\n [4, 5, 5, 2, None],\n [1, 2, 2, 5, 4]\n]";
const pythonCF=[
 "from math import sqrt",
 "from statistics import mean",
 "ratings = "+pythonMatrix,
 "def cosine(a, b):",
 "    dot = sum(x*y for x, y in zip(a, b))",
 "    norm = sqrt(sum(x*x for x in a)*sum(y*y for y in b))",
 "    return dot/norm if norm else None"
].join("\n");
function sample(file,challenge,lines){return {file,challenge,code:lines.join("\n")}}

export const retrievalCode={
 9:sample("user_cf.py","把 k 改成 1 或 3，比较同一个空白评分的预测。",[
  pythonCF,"", "target, k = 2, 2","neighbors = []",
  "for name, row in zip(('小陈', '小周', '小吴'), ratings[1:]):",
  "    shared = [i for i, v in enumerate(row)",
  "              if v is not None and ratings[0][i] is not None]",
  "    sim = cosine([ratings[0][i] for i in shared], [row[i] for i in shared])",
  "    if sim is not None and row[target] is not None:",
  "        neighbors.append((sim, name, row[target]))",
  "selected = sorted(neighbors, key=lambda row: -row[0])[:k]",
  "print(selected)",
  "print(f'UserCF 预测 {mean(v for _, _, v in selected):.2f} 分')"
 ]),
 10:sample("adjusted_cosine.py","去掉均分扣除项，和页面上的原始余弦对比。",[
  pythonCF,"","a, b = 0, 2","common = [row for row in ratings if row[a] is not None and row[b] is not None]",
  "base = [mean(v for v in row if v is not None) for row in common]",
  "left = [row[a] - m for row, m in zip(common, base)]",
  "right = [row[b] - m for row, m in zip(common, base)]",
  "print('原始余弦', round(cosine([r[a] for r in common], [r[b] for r in common]), 3))",
  "print('调整后', round(cosine(left, right), 3))"
 ]),
 11:sample("item_cf.py","改变近邻数，比较两部相似电影的加权贡献。",[
  pythonCF,"","means = [mean(v for v in row if v is not None) for row in ratings]",
  "def adjusted(a, b):",
  "    common = [u for u, row in enumerate(ratings) if row[a] is not None and row[b] is not None]",
  "    left = [ratings[u][a]-means[u] for u in common]",
  "    right = [ratings[u][b]-means[u] for u in common]",
  "    return cosine(left, right)","",
  "k, target = 2, 2","options = []",
  "for i, value in enumerate(ratings[0]):",
  "    if value is not None:",
  "        sim = adjusted(i, target)",
  "        if sim is not None and sim > 0:",
  "            options.append((sim, value))",
  "selected = sorted(options, reverse=True)[:k]",
  "prediction = means[0] + sum(s*(v-means[0]) for s, v in selected)/sum(s for s, _ in selected)",
  "print(f'ItemCF 预测 {prediction:.2f} 分')"
 ]),
 15:sample("latent_dot.py","改变用户的两个维度，比较两个电影的内积。",[
  "p = (.9, .2)","films = {'流浪地球': (.5, .6), '爱在黎明破晓前': (.2, .9)}",
  "for name, q in films.items():","    print(name, round(sum(x*y for x, y in zip(p, q)), 3))"
 ]),
 18:sample("mf_sgd.py","调整学习率，观察模型预测和本次误差。",[
  "from operator import mul",
  "p, q = [.9, .2], [.5, .6]",
  "eta, rating, baseline = .10, 5.0, 3.5+.4-.2",
  "predict = lambda p: baseline + sum(map(mul, p, q))",
  "previous = predict(p)",
  "error = rating - previous",
  "new_p = [v+eta*error*w for v, w in zip(p, q)]",
  "print('原预测', round(previous, 3), '新预测', round(predict(new_p), 3))",
  "print('更新向量', new_p)"
 ]),
 21:sample("two_tower_topk.py","改变查询和候选搜索范围，检查一桶会漏掉多少精确候选。",[
  "items = "+JSON.stringify(towers),
  "query, k, buckets = [.71, .71], 3, 1",
  "bucket = lambda vector: int(vector[0] < vector[1])",
  "def score(vector):",
  "    return sum(a*b for a, b in zip(query, vector))",
  "ordered = sorted(items, key=lambda item: -score(item[1]))",
  "exact = ordered[:k]",
  "candidates = [item for item in ordered if buckets == 2 or bucket(item[1]) == bucket(query)][:k]",
  "print('精确 Top-K', [name for name, _ in exact])",
  "print('分桶搜索', [name for name, _ in candidates])",
  "print('覆盖', len([item for item in exact if item in candidates])/k)"
 ])
};
