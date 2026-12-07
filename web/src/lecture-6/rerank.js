import {
 E, C, lessonScene, tiles, explain, showTable, rangeExt, chooseExt, buttonExt,
 stepsExt, formulaExt, tableExt, go, plotFrameExt, rectExt, lineExt, svgExt, txtExt
} from "../lecture-2/scene.js";
import {movies, remainingScores, movieList, exposureAllocation, ucbScores, feedbackHistory, cosine, ndcg} from "./rerank-model.js";

import {rerankPages} from "./rerank-plan.js";

const fixed = (value, places = 3) => value.toFixed(places);
const percent = (value, places = 1) => fixed(value*100,places)+"%";
const genreColors = {"科幻":C.blue,"纪录":C.green,"历史":C.orange,"音乐":"#785695"};
const mmrFormula = '<msup><mi>i</mi><mo>*</mo></msup><mo>=</mo><munder><mtext>arg max</mtext><mrow><mi>i</mi><mo>∈</mo><mi>C</mi><mo>∖</mo><mi>S</mi></mrow></munder><mo>[</mo><mi>λ</mi><mi>s</mi><mo>(</mo><mi>u</mi><mo>,</mo><mi>i</mi><mo>)</mo><mo>−</mo><mo>(</mo><mn>1</mn><mo>−</mo><mi>λ</mi><mo>)</mo><munder><mo>max</mo><mrow><mi>j</mi><mo>∈</mo><mi>S</mi></mrow></munder><mtext>sim</mtext><mo>(</mo><mi>i</mi><mo>,</mo><mi>j</mi><mo>)</mo><mo>]</mo>';

function film(svgX,y,item,size=107) {
 const [title,genre,relevance] = item;
 return rectExt(svgX,y,size,54,"#f7fbfe",'stroke="#c7d8e4"')+
  rectExt(svgX,y,size,5,genreColors[genre])+
  txtExt(svgX+size/2,y+25,title,'font-size="14" font-weight="700"')+
  txtExt(svgX+size/2,y+43,genre+" · "+fixed(relevance,2),'font-size="12"');
}

function diversity(s) {
 const before = movieList(1);
 const after = movieList(.55);
 const states = ["纯相关排序", "加入 MMR"];
 function draw(step) {
  const rows = [["纯相关排序",before.selected],["MMR 重排 · λ = 0.55",step ? after.selected : []]];
  const graphic = rows.map(([label,items],i) => {
   const y=i*88;
   return txtExt(18,y+20,label,'text-anchor="start" font-size="14" font-weight="700"')+
    (items.length ? items.map((item,i) => film(18+i*118,y+28,item)).join("")
      : txtExt(18,y+56,"先猜一猜，加入冗余惩罚会换入哪些电影？",'text-anchor="start" font-size="14"'));
  }).join("");
  s.graphic.innerHTML = svgExt(graphic,"0 0 620 176","同一批八部影片的两份前五名");
  explain(s,step ? "课堂设定同类相似度为 1，异类为 0。重排可增加题材覆盖，也可能降低平均相关分。"
   : "教学电影池里有 5 部科幻、1 部纪录片、1 部历史片和 1 部音乐片。",
  step ? [["类别覆盖",before.categories+" → "+after.categories],["平均相关分",fixed(before.mean)+" → "+fixed(after.mean)]] : []);
 }
 stepsExt(s.steps,states,draw,undefined,{autoplay:false});
 formulaExt(s.formula,"贪心 MMR",mmrFormula);
 draw(0);
}

function tuneRerank(s) {
 let lambda=.55,cap=5;
 function draw() {
  const list=movieList(lambda,cap);
  const first=list.selected[0];
  const queue=remainingScores([first],lambda,cap);
  const rows=queue.slice(0,4).map(({item,similarity,score,blocked}) => [
   item[0],fixed(item[2],2),String(similarity),blocked ? "超限" : fixed(score)
  ]);
  const comparison = E("div");
  comparison.append(E("p","lecture-one-legend","第一位选《"+first[0]+"》。下表比较下一位候选。"));
  comparison.append(tableExt(["候选","相关分","最大相似度","MMR / 约束"],rows,{className:"lecture-one-table"}));
  s.graphic.replaceChildren(comparison);
  explain(s,"列表："+list.selected.map(item => item[0]).join(" → ")+"。同类条数上限为硬约束。",
   [["已选条目",list.selected.length+" / 5"],["覆盖类别",list.categories],["平均相关分",fixed(list.mean)]]);
 }
 rangeExt(s.controls,"相关性权重 λ",0,1,.05,lambda,value => {lambda=value;draw();});
 rangeExt(s.controls,"每类上限",1,5,1,cap,value => {cap=value;draw();});
 draw();
}

function longTail(s) {
 const base=exposureAllocation(0);
 const frame=plotFrameExt({left:70,top:22,width:510,height:163,xlabel:"热度排名",ylabel:"曝光份额 (%)",xMin:1,xMax:100,yMax:25,grid:4});
 const curve=(amount,color) => {
  const d=amount.shares.map((share,i) => (i===0?"M":"L")+frame.px(i+1).toFixed(2)+" "+frame.py(share*100).toFixed(2)).join(" ");
  return '<path d="'+d+'" fill="none" stroke="'+color+'" stroke-width="2.7"/>';
 };
 function draw(value) {
  const mixed=exposureAllocation(value/100);
  const divider=frame.px(20);
  s.graphic.innerHTML=svgExt(frame.s+lineExt(divider,frame.top,divider,frame.top+frame.height,C.gray,'stroke-dasharray="5 4"')+
   curve(base,C.gray)+curve(mixed,C.blue)+txtExt(404,48,"灰：基线   蓝：分配后",'font-size="15" font-weight="700"')+
   txtExt(330,178,"右侧 80 件：长尾",'font-size="13"'),"0 0 620 229","100 个模拟物品的曝光曲线");
  explain(s,"先缩放原基线分配，再把预留流量平均分给后 80 件。增加曝光能否提升体验，需要观察真实反馈。",
   [["基线长尾占比",percent(base.tail)],["分配后长尾占比",percent(mixed.tail)],["变化",fixed(100*(mixed.tail-base.tail),1)+" 个百分点"]]);
 }
 rangeExt(s.controls,"预留探索流量 (%)",0,40,1,20,draw);
 draw(20);
}

function bandit(s) {
 let arms=[["A",80,12],["B",20,2]],useBonus=false;
 const observe=(click) => {
  const scores=ucbScores(arms);
  const field=useBonus ? "score" : "rate";
  const chosen=scores[0][field]>=scores[1][field] ? 0 : 1;
  arms=arms.map(([name,n,w],i) => i===chosen ? [name,n+1,w+Number(click)] : [name,n,w]);
  draw("本轮展示 "+scores[chosen].name+"，反馈为"+(click ? "点击" : "未点击")+"。");
 };
 function draw(result="") {
  const rows=ucbScores(arms);
  const key=useBonus ? "score" : "rate";
  const winner=rows[0][key]>=rows[1][key] ? 0 : 1;
  showTable(s,["候选","展示 / 点击","已观察点击率","探索加分","UCB"],rows.map(row => [
   row.name,row.impressions+" / "+row.clicks,fixed(row.rate,3),fixed(row.bonus),fixed(row.score)
  ]),winner);
  explain(s,result+" 教学模拟假定两臂条件固定。可为下一次展示填入一次真实计算所用的反馈。",
   [["下次展示候选",rows[winner].name],["采用规则",useBonus ? "UCB" : "只看点击率"]]);
 }
 const activeMode=chooseExt(s.controls,"展示决策",[[false,"只看历史点击率"],[true,"计入 UCB 加分"]],false,value => {useBonus=value;draw();});
 buttonExt(s.controls,"记录点击",()=>observe(true));
 buttonExt(s.controls,"记录未点击",()=>observe(false));
 buttonExt(s.controls,"恢复初始统计",()=>{
  arms=[["A",80,12],["B",20,2]];useBonus=false;activeMode.set(false);
 });
 formulaExt(s.formula,"候选 a 的 UCB 分数",
  '<msub><mi>U</mi><mi>a</mi></msub><mo>=</mo><msub><mi>μ̂</mi><mi>a</mi></msub><mo>+</mo><msqrt><mfrac><mrow><mn>2</mn><mtext>ln</mtext><mo>(</mo><mi>t</mi><mo>)</mo></mrow><msub><mi>n</mi><mi>a</mi></msub></mfrac></msqrt>');
 draw();
}

const policies = [
 ["现行策略",1000,120,65,25,240],
 ["点击优先",1000,150,104,48,205],
 ["体验约束",1000,136,75,28,260]
];
function governance(s) {
 let candidate=1,guard="safety";
 function draw() {
  const [name,n,c,exit,negative,returning]=policies[candidate];
  const [,baseN,baseClick,baseExit,baseNeg,baseReturn]=policies[0];
  const checks = [
   ["点击率",c/n,baseClick/baseN,"至少持平",c/n>=baseClick/baseN],
   ["快速离开率",exit/n,baseExit/baseN,"至多增加 1 个百分点",exit/n<=baseExit/baseN+.01],
   ["负反馈率",negative/n,baseNeg/baseN,"至多增加 1 个百分点",negative/n<=baseNeg/baseN+.01],
   ["7 日回访率",returning/n,baseReturn/baseN,"至少持平",returning/n>=baseReturn/baseN]
  ];
  const included=guard==="click" ? checks.slice(0,1) : checks;
  const eligible=included.every(row=>row[4]);
  showTable(s,["模拟指标","现行","候选","放行条件","达标"],checks.map(([metric,value,base,rule,ok],i) => [
   metric,percent(base),percent(value),rule,guard==="click"&&i>0 ? "未纳入" : ok ? "是" : "否"
  ]));
  explain(s,"使用 "+name+" 的合成数据。这个粗筛只算预设阈值，真实决策还要检验不确定性、分组与观察周期。",
   [["当前规则",guard==="click" ? "点击率" : "点击率与护栏"],["阈值粗筛",eligible ? "通过" : "待复查"]]);
 }
 chooseExt(s.controls,"比较策略",[[1,"点击优先"],[2,"体验约束"]],candidate,value=>{candidate=value;draw();});
 chooseExt(s.controls,"放行规则",[["click","只看点击率"],["safety","加入体验护栏"]],guard,value=>{guard=value;draw();});
 draw();
}

function exposureBias(s) {
 let amplify=true,round=0;
 function draw() {
  const history=feedbackHistory(round,amplify);
  const latest=history.at(-1);
  const rows=history.map(([a,b],i) => {
   const left=123,y=17+i*30,w=315,share=a/(a+b);
   return txtExt(left-12,y+17,"第 "+i+" 轮",'text-anchor="end" font-size="14"')+
    rectExt(left,y,w*share,22,C.blue)+rectExt(left+w*share,y,w*(1-share),22,"#b9d7ec")+
    txtExt(521,y+17,a+" : "+b+"  ·  "+percent(share),'font-size="14"');
  }).join("");
  s.graphic.innerHTML=svgExt(rows,"0 0 620 "+(24+history.length*30),"每轮累计曝光。深蓝 A，浅蓝 B。");
  explain(s,"首轮都将 65 次曝光给 A，随后每轮新增 100 次。此模拟令两类的真实点击率相同，只改变按历史份额分配曝光的规则。",
   [["深蓝 A 当前占比",percent(latest[0]/(latest[0]+latest[1]))],["新增轮次",round]]);
 }
 chooseExt(s.controls,"后续分配规则",[[true,"放大历史曝光"],[false,"固定各半"]],true,value=>{amplify=value;draw();});
 stepsExt(s.steps,["起点","首轮","第 2 轮","第 3 轮","第 4 轮","第 5 轮"],i=>{round=i;draw();},undefined,{autoplay:false});
 draw();
}

const contentCases={
 movie:{history:"用户已看太空题材影片",vector:[1,.45],items:[
  ["新片 · 天文纪录片","上架","", [.96,.27]],["历史传记","上架",.35,[.12,.96]],["太空剧情片","上架",.46,[.86,.59]]
 ]},
 cross:{history:"源域历史：收听天文播客",vector:[1,.45],items:[
  ["新片 · 夜空指南","上架","",[.96,.27]],["历史传记","上架",.35,[.12,.96]],["深空影像","不在目标库存",.46,[.97,.39]]
 ]}
};
function coldStart(s) {
 let scenario="movie",semantic=false;
 function draw() {
  const {history,vector,items}=contentCases[scenario];
  const match=items.map(([name,availability,historyScore,feature])=>({
   name,availability,value:semantic ? cosine(vector,feature) : historyScore
  })).sort((a,b)=>Number(b.value)-Number(a.value));
  const available=match.find(row=>row.availability==="上架"&&row.value!=="");
  const baseline = scenario==="cross" ? "目标域热度基线" : "互动历史得分";
  showTable(s,["候选影片","可用性",semantic ? "语义余弦" : baseline],match.map(row=>[
   row.name,row.availability,row.value==="" ? "—（无记录）" : fixed(row.value)
  ]),match.indexOf(available));
  explain(s,history+"。课堂向量演示将两域内容对齐到共享主题空间。正式使用需校准跨域得分并单独验证目标域冷启动。",
   [["首位可用候选",available?.name ?? "暂无"]]);
 }
 chooseExt(s.controls,"用户兴趣来源",[["movie","站内看片记录"],["cross","跨域播客记录"]],scenario,value=>{scenario=value;draw();});
 chooseExt(s.controls,"召回依据",[[false,"查看基线"],[true,"使用语义标签补充"]],semantic,value=>{semantic=value;draw();});
 draw();
}

const inventory = [
 {title:"火星救援",id:["03","07","12"],available:true,genre:"太空",minutes:144,light:false},
 {title:"星际小旅行",id:["03","07","21"],available:true,genre:"太空",minutes:79,light:true},
 {title:"环月之路",id:["03","07","32"],available:false,genre:"太空",minutes:78,light:true},
 {title:"深海一日",id:["09","05","06"],available:true,genre:"海洋",minutes:81,light:true}
];

function generative(s) {
 let mode="ids",step=0,cutoff=120,hideUnavailable=true;
 const control=E("div");
 s.controls.append(control);
 const drawId=() => {
  const prefix=inventory[0].id.slice(0,step);
  const matched=inventory.filter(item => prefix.every((value,i) => item.id[i]===value));
  showTable(s,["当前码位前缀","库存中符合前缀的物品","查询结果"],[
   [prefix.join(" · ") || "等待解码",String(matched.length),step===3 ? matched[0].title : "前缀尚不唯一"]
  ]);
  explain(s,"课堂示意按既定码字逐段解码。匹配完整编码只是得到一个候选，还可进入精排。",
   [["生成进度",step+" / 3"]]);
 };
 const drawChat=() => {
  const matched=inventory.filter(item=>item.genre==="太空"&&item.light&&item.minutes<=cutoff&&(!hideUnavailable||item.available));
  showTable(s,["筛出的太空题材","时长","在库"],matched.map(item=>[
   item.title,item.minutes+" 分钟",item.available ? "是" : "否"
  ]));
  explain(s,"用户说「想看一部轻松的太空片」。补充时长并查库存是明确约束，片单和标签均为教学设定。",
   [["满足已选条件",matched.length]]);
 };
 function draw() {
  control.replaceChildren();
  s.steps.replaceChildren();
  if(mode==="ids"){
   stepsExt(s.steps,["输入科幻观看历史","生成第一段","生成第二段","生成第三段"],value=>{step=value;drawId();},undefined,{autoplay:false});
   step=0;drawId();
  }else{
   rangeExt(control,"最长时长（分钟）",65,160,5,cutoff,value=>{cutoff=value;drawChat();});
   chooseExt(control,"可用性过滤",[[false,"忽略库存"],[true,"检查库存"]],hideUnavailable,value=>{hideUnavailable=value;drawChat();});
   drawChat();
  }
 }
 // Keep the mode switch outside the controls rebuilt for each mode.
 const switches=E("div");s.controls.prepend(switches);
 chooseExt(switches,"交互方式",[["ids","分步生成语义 ID"],["dialog","澄清条件并检索"]],mode,value=>{mode=value;draw();});
 draw();
}

const funnel=[
 ["召回","候选稀疏与检索开销","内容匹配、ItemCF、矩阵分解、双塔向量搜索","候选 Recall@K、延迟",8],
 ["精排","上下文特征交互、前排顺序","FM、DeepFM、DIN、BPR","AUC、NDCG@K",22],
 ["重排","列表同质、长尾少曝光","MMR 多样性、探索及护栏","覆盖与回访、负反馈",39]
];
function synthesis(s) {
 function draw(i) {
  const [stage,wall,method,criterion,page]=funnel[i];
  tiles(s.graphic,funnel.map(([name,question])=>[name,question]),{active:i,select:draw});
  s.side.replaceChildren(E("p","lecture-one-legend","可用方法："+method+"。评价："+criterion+"。"));
  s.steps.replaceChildren();
  buttonExt(s.steps,"回到"+stage+"算例（第 "+page+" 页）",()=>go(page));
  buttonExt(s.steps,"回到工业漏斗全景（第 3 页）",()=>go(3));
 }
 draw(0);
}

const snapshots=[
 {label:"第 1 轮",validationErrors:[.5,.5],validOrder:["B","A","C"],testOrder:["影片乙","影片甲","影片丁","影片丙","影片戊","影片己","影片庚","影片辛","影片壬","影片癸"]},
 {label:"第 5 轮",validationErrors:[.3,.3],validOrder:["B","C","A"],testOrder:["影片丁","影片乙","影片丙","影片甲","影片戊","影片己","影片庚","影片辛","影片壬","影片癸"]},
 {label:"第 9 轮",validationErrors:[.4,.4],validOrder:["A","B","C"],testOrder:["影片甲","影片丙","影片丁","影片乙","影片戊","影片己","影片庚","影片辛","影片壬","影片癸"]}
];
const validationRelevant=["A"],testRelevant=["影片甲","影片丙"];
const validationRmse=row=>Math.sqrt(row.validationErrors.reduce((sum,value)=>sum+value*value,0)/row.validationErrors.length);
const validationRank=row=>ndcg(row.validOrder,validationRelevant);
function experiment(s) {
 let metric="rmse";
 function draw() {
  const score=metric==="rmse" ? row=>-validationRmse(row) : validationRank;
  const chosen=snapshots.reduce((best,row)=>score(row)>score(best) ? row : best);
  showTable(s,["同一次 Bias MF 训练","验证 RMSE","验证 NDCG@10","同一测试用户 NDCG@10"],snapshots.map(row=>[
   row.label,fixed(validationRmse(row)),fixed(validationRank(row)),row===chosen ? fixed(ndcg(row.testOrder,testRelevant)) : "—"
  ]),snapshots.indexOf(chosen));
  s.side.replaceChildren(E("p","lecture-one-legend","模拟测试 Top-10  "+chosen.testOrder.join(" / ")));
  explain(s,"讨论：2 分钟观察一条推荐，2 分钟找问题所在，1 分钟说出还缺哪条证据。MovieLens 100K 实验按时间划分，固定两次评价的候选与相关标准。表中只有选中的检查点展示测试结果。");
 }
 chooseExt(s.controls,"用验证集选择检查点",[["rmse","RMSE 最低"],["ndcg","NDCG@10 最高"]],metric,value=>{metric=value;draw();});
 draw();
}

const renderers = [diversity,tuneRerank,longTail,bandit,governance,exposureBias,coldStart,generative,synthesis,experiment];

export function rerank(host,page) {
 const index=page-39;
 const s=lessonScene(host,rerankPages[index][0]);
 renderers[index](s);
}

export const rerankCode = {
 39:{file:"mmr.py",challenge:"改 λ 或同类条数上限，观察前五名和题材覆盖发生什么变化。",code:`movies = ${JSON.stringify(movies, null, 2)}
weight = 0.55
cap = 5
remaining = movies.copy()
selected = []
while remaining and len(selected) < 5:
    def repeats(item):
        return sum(old[1] == item[1] for old in selected)
    def score(item):
        if not selected:
            return item[2]
        return weight * item[2] - (1 - weight) * (repeats(item) > 0)
    eligible = [item for item in remaining if repeats(item) < cap]
    if not eligible:
        break
    winner = max(eligible, key=score)
    selected.append(winner)
    remaining.remove(winner)
print("前五名", [item[0] for item in selected])
print("类别覆盖", len({item[1] for item in selected}))
print("平均相关分", round(sum(item[2] for item in selected) / len(selected), 3))
`},
 42:{file:"ucb.py",challenge:"给 B 多分几次曝光，比较已观察点击率、探索项与最终决策。",code:`from math import log, sqrt

arms = [("A", 80, 12), ("B", 20, 2)]
rounds = sum(exposures for _, exposures, _ in arms)
for name, exposures, clicks in arms:
    rate = clicks / exposures
    bonus = sqrt(2 * log(rounds) / exposures)
    print(name, f"点击率 {rate:.3f}", f"探索项 {bonus:.3f}", f"UCB {rate + bonus:.3f}")
`},
 48:{file:"select_checkpoint.py",challenge:"添加一个模拟检查点，再看验证 RMSE 与验证 NDCG@10 会怎样选择。",code:`from math import log2, sqrt

checkpoints = ${JSON.stringify(snapshots, null, 2)}
def rmse(errors):
    return sqrt(sum(e ** 2 for e in errors) / len(errors))

def ndcg(order, relevant, depth=10):
    gain = sum((item in relevant) / log2(i + 2) for i, item in enumerate(order[:depth]))
    ideal = sum(1 / log2(i + 2) for i in range(min(depth, len(relevant))))
    return gain / ideal if ideal else 0

best_rmse = min(checkpoints, key=lambda row: rmse(row["validationErrors"]))
best_rank = max(checkpoints, key=lambda row: ndcg(row["validOrder"], {"A"}))
for name, best in [("验证 RMSE", best_rmse), ("验证 NDCG", best_rank)]:
    print(name, best["label"])
    print("测试 Top-10", best["testOrder"])
    print("测试 NDCG@10", round(ndcg(best["testOrder"], {"影片甲", "影片丙"}), 3))
`}
};
