import {
  bars,buttonExt,circleExt,checkboxExt,chooseExt,explain,formulaExt,
  lessonScene,lineExt,note,rangeExt,rectExt,seededExt,showTable,svgExt,tiles,txtExt
} from "../lecture-2/scene.js";
import {curveExt,mathExt as M,plotFrameExt} from "../full-lecture/core.js";
import {
  aucScore,discount,dot,errorMetrics,fastPairSum,fmFeatures,fmScore,
  pairGradient,pairLoss,rankingGain,sigmoid
} from "./ranking-model.js";
import {rankingPages} from "./ranking-plan.js";

const blue="#246fa7",orange="#b16621",green="#087f74",red="#b95152",muted="#5b6d7d";
const fmt=(value,places=3)=>value.toFixed(places);
const percent=(value,places=1)=>fmt(value*100,places)+"%";
const integer=new Intl.NumberFormat("en-US");
const sub=(symbol,index)=>M.sub(M.i(symbol),M.i(index));
const summation=(index,terms)=>M.r("<munder><mo>∑</mo>"+index+"</munder>",terms);
const vector=(first,second)=>"("+first+", "+second+")";
const colors=[blue,orange];

function context(s) {
  const cases=[["工作日上午",.12],["周五晚上",.35],["通勤途中",-.24]];
  const base=.72;
  let useContext=false,selected=0;
  function draw() {
    const [label,adjustment]=cases[selected];
    const score=base+(useContext?adjustment:0);
    showTable(s,["场景","用户 ID","电影 ID","标准 MF","当前展示分"],cases.map(([name,value])=>
      [name,"10086","2038",fmt(base,2),fmt(base+(useContext?value:0),2)]),selected);
    explain(s,useContext?
      "加分项是教学设定，用来对照「上下文进入模型」之后可以表达的差异。":
      "相同用户和电影会取出相同参数。打开上下文分，再比较三个场景。",
      [["当前场景",label],["基线分",fmt(base,2)],["当前得分",fmt(score,2)]]);
  }
  chooseExt(s.controls,"当前场景",cases.map(([name],index)=>[index,name]),selected,value=>{selected=value;draw();});
  checkboxExt(s.controls,"加入教学设定的上下文分",useContext,value=>{useContext=value;draw();});
  formulaExt(s.formula,"原算例 · 带偏差的 MF",M.r(M.i("r̂"),M.o("="),M.i("μ"),M.o("+"),sub("b","u"),M.o("+"),sub("b","i"),M.o("+"),M.sup(sub("p","u"),M.i("⊤")),sub("q","i")));
  draw();
}

function encode(s) {
  const fields=[
    ["用户 ID",["用户 U24","用户 U36"]],
    ["商品 ID",["商品 I17","商品 I22"]],
    ["时段",["晚间","白天"]]
  ];
  const selected=[0,0,0];
  function draw() {
    const encoded=fields.flatMap(([,values],index)=>values.map((_,choice)=>Number(choice===selected[index])));
    showTable(s,["字段","第一列","第二列","局部编码"],fields.map(([name,values],index)=>
      [name,...values,"["+encoded.slice(2*index,2*index+2).join(", ")+"]"]));
    explain(s,"每个字段有一个激活位置。修改一个字段时，其他字段的编码照旧。",
      [["拼接向量","["+encoded.join(", ")+"]"]]);
  }
  fields.forEach(([name,values],index)=>chooseExt(s.controls,name,values.map((value,choice)=>[choice,value]),0,value=>{selected[index]=value;draw();}));
  draw();
}

function explosion(s) {
  let n=100,k=16;
  function draw() {
    const pairs=n*(n-1)/2,shared=n*k;
    const scale=Math.max(pairs,shared,1);
    bars(s.graphic,[
      ["显式交叉",pairs,integer.format(pairs),orange],
      ["FM 向量",shared,integer.format(shared),blue]
    ],scale);
    explain(s,"条形以当前的最大参数量为基准。这里只比较二阶参数，FM 还需要一阶权重与偏置。",
      [["特征数 n",integer.format(n)],["隐维度 k",k],["显式交叉 / FM",fmt(pairs/shared,2)+" 倍"]]);
  }
  chooseExt(s.controls,"特征数",[[100,"100"],[1000,"1,000"],[10000,"10,000"]],n,value=>{n=value;draw();});
  rangeExt(s.controls,"隐向量长度 k",1,64,1,k,value=>{k=value;draw();});
  formulaExt(s.formula,"可训练的二阶参数数目",M.r(M.t("显式交叉"),M.frac(M.r(M.i("n"),M.par(M.r(M.i("n"),M.o("−"),M.n(1)))),M.n(2)),M.o("，"),M.t("FM"),M.i("n"),M.i("k")));
  draw();
}

function interactions(s) {
  const active=[1,1,0,0];
  function draw() {
    const {bias,linear,interaction,prediction,contributions}=fmScore(active);
    showTable(s,["激活特征对","内积贡献"],contributions.length?
      contributions.map(({label,value})=>[label,fmt(value,2)]):[["至少激活两个特征","0.00"]]);
    explain(s,"原算例的全局偏置为 0.10。所有激活值都是 1。只保留两个 ID 时，模型化为带偏差的 MF。",
      [["全局偏置",fmt(bias,2)],["一阶分",fmt(linear,2)],["交叉分",fmt(interaction,2)],["FM 总分",fmt(prediction,2)]]);
  }
  fmFeatures.forEach(({name},index)=>checkboxExt(s.controls,name,Boolean(active[index]),state=>{active[index]=Number(state);draw();}));
  const parameters=fmFeatures.map(({name,weight,vector:values})=>name+" "+vector(...values)+"，权重 "+fmt(weight,2));
  note(s.side,parameters.join(" · "));
  const pair=summation(M.r(M.i("i"),M.o("<"),M.i("j")),M.r(M.o("⟨"),sub("v","i"),M.o(","),sub("v","j"),M.o("⟩"),sub("x","i"),sub("x","j")));
  formulaExt(s.formula,"三部分预测分",M.r(M.i("ŷ"),M.o("="),sub("w","0"),M.o("+"),summation(M.i("i"),M.r(sub("w","i"),sub("x","i"))),M.o("+"),pair));
  draw();
}

function factorSpeed(s) {
  let size=3,dimension=2;
  function draw() {
    const features=size===3&&dimension===2?fmFeatures.slice(0,3):Array.from({length:size},(_,index)=>({
      name:"特征 "+(index+1),weight:0,
      vector:Array.from({length:dimension},(_,axis)=>((index+axis*3)%11-5)/10)
    }));
    const pair=fmScore(features.map(()=>1),features,0).interaction;
    const linear=fastPairSum(features.map(row=>row.vector));
    showTable(s,["计算方式","交叉和","主项次数"],[
      ["逐对内积",fmt(pair,4),integer.format(size*(size-1)*dimension/2)+" 次坐标乘积"],
      ["按隐维度累加",fmt(linear,4),integer.format(size*dimension)+" 个坐标访问"]
    ]);
    explain(s,"主项用来比较随 m、k 的增长速度，操作单位不同。3 个二维向量沿用原算例，其余向量按固定规则生成。",
      [["非零特征 m",size],["隐维度 k",dimension],["两种交叉和之差",fmt(Math.abs(pair-linear),8)]]);
  }
  chooseExt(s.controls,"非零特征 m",[[3,"3"],[12,"12"],[24,"24"]],size,value=>{size=value;draw();});
  chooseExt(s.controls,"隐向量维度 k",[[2,"2"],[8,"8"],[16,"16"]],dimension,value=>{dimension=value;draw();});
  const vx=M.r(sub("v","if"),sub("x","i")),sum=summation(M.i("i"),vx);
  formulaExt(s.formula,"二阶和的等价计算",M.r(
    M.t("交叉分"),M.o("="),M.frac(M.n(1),M.n(2)),M.sum(M.r(M.i("f"),M.o("="),M.n(1)),M.i("k")),
    M.o("["),M.sup(M.par(sum),M.n(2)),M.o("−"),summation(M.i("i"),M.sup(M.par(vx),M.n(2))),M.o("]")
  ));
  draw();
}

function deepFM(s) {
  let fm=.8,dnn=.4,target=1,mode="deep";
  function draw() {
    const raw=fm+dnn,probability=sigmoid(raw);
    const entropy=pairLoss(target?raw:-raw);
    tiles(s.graphic,[
      ["输入向量","用户 × 物品 × 上下文"],
      [mode==="deep"?"FM 输出":"Wide 输出",fmt(fm,1),mode==="deep"?"和 DNN 共用特征嵌入":"线性分支使用显式交叉"],
      ["DNN 输出",fmt(dnn,1),"隐层学习非线性关系"],
      ["合并后过 sigmoid",percent(probability), "原始分 "+fmt(raw,1)]
    ]);
    explain(s,mode==="deep"?"FM 表达一阶与二阶关系，DNN 补非线性关系。":"Wide 使用显式交叉。这里仅更换分支解释，分支的数值继续由滑块设置。",
      [["观测标签",target?"点击":"未点击"],["预测点击率",percent(probability)],["单例交叉熵",fmt(entropy)]]);
  }
  chooseExt(s.controls,"模型结构",[["wide","Wide & Deep"],["deep","DeepFM"]],mode,value=>{mode=value;draw();});
  rangeExt(s.controls,"浅分支原始分",-4,4,.1,fm,value=>{fm=value;draw();});
  rangeExt(s.controls,"DNN 原始分",-4,4,.1,dnn,value=>{dnn=value;draw();});
  chooseExt(s.controls,"观测标签",[[1,"点击"],[0,"未点击"]],target,value=>{target=value;draw();});
  formulaExt(s.formula,"点击概率",M.r(M.i("ŷ"),M.o("="),M.i("σ"),M.par(M.r(sub("z","浅分支"),M.o("+"),sub("z","DNN")))));
  draw();
}

function history(s) {
  const records=["昨晚看鼠标","浏览 USB 集线器","上周买洗衣液"];
  const vectors=[[.9,0],[.5,.1],[0,1]],candidates=[[1,0],[0,1]];
  let picked=0,sharpness=2;
  function draw() {
    const affinity=vectors.map(value=>dot(value,candidates[picked]));
    const weights=affinity.map(value=>Math.exp(sharpness*value));
    const total=weights.reduce((sum,value)=>sum+value,0);
    const shares=weights.map(value=>value/total);
    const representation=[0,1].map(dimension=>shares.reduce((sum,share,index)=>sum+share*vectors[index][dimension],0));
    bars(s.graphic,records.map((label,index)=>[
      label,shares[index],percent(shares[index]),index===shares.indexOf(Math.max(...shares))?blue:"#8baac3"
    ]),1);
    explain(s,"教学近似用向量内积和 softmax 生成可重算的权重。DIN 使用可学习的局部激活，SASRec 则依赖有序历史前缀。",
      [["当前候选",picked===0?"机械键盘":"洗衣液"],["加权兴趣向量",vector(...representation.map(value=>fmt(value,2)))]]);
  }
  chooseExt(s.controls,"当前候选",[[0,"机械键盘"],[1,"洗衣液"]],picked,value=>{picked=value;draw();});
  rangeExt(s.controls,"匹配分放大倍数",0,8,.5,sharpness,value=>{sharpness=value;draw();});
  formulaExt(s.formula,"从历史行为合成兴趣",M.r(sub("h","u"),M.par(M.i("i")),M.o("="),
    summation(M.r(M.i("j"),M.o("∈"),sub("H","u")),M.r(M.i("a"),M.par(M.r(M.i("i"),M.o(","),M.i("j"))),sub("e","j")))));
  draw();
}

const originalTruth=[3,4];
const originalPredictions=[[2.4,4.6],[3.6,3.4]];
const rankNames=["物品 A","物品 B"];
const first=(values,names=rankNames)=>Math.abs(values[0]-values[1])<1e-10?"并列":names[values[0]>values[1]?0:1];

function reverseRank(s) {
  let current=-1;
  const lines=[originalTruth,...originalPredictions];
  const x=value=>150+(value-2.2)*160;
  function draw() {
    let picture="";
    for(const [index,values] of lines.entries()) {
      const y=42+55*index;
      const label=["实际评分","模型甲","模型乙"][index];
      const selected=index===current+1;
      if(selected)picture+=rectExt(7,y-20,605,43,"#eaf4fc");
      picture+=txtExt(19,y+5,label,'text-anchor="start" font-size="16"');
      picture+=lineExt(x(2.2),y,x(4.8),y,"#bac9d7");
      for(const [j,value] of values.entries()) {
        const right=x(value);
        picture+=circleExt(right,y,7,colors[j]);
        const close=Math.abs(values[0]-values[1])<.4;
        picture+=txtExt(right+(close?(j===0?9:-9):0),y-13,fmt(value,1),'font-size="15" font-weight="600"');
        if(index&&selected) {
          const truth=x(originalTruth[j]);
          picture+=lineExt(Math.min(right,truth),y+17,Math.max(right,truth),y+17,colors[j],'stroke-width="3"');
        }
      }
    }
    picture+=circleExt(212,208,5,blue)+txtExt(226,212,"物品 A",'text-anchor="start" font-size="15"');
    picture+=circleExt(355,208,5,orange)+txtExt(369,212,"物品 B",'text-anchor="start" font-size="15"');
    s.graphic.innerHTML=svgExt(picture,"0 0 620 224","按原课件评分刻度重绘。三行依次是真值、模型甲与模型乙。");
    if(current===-1) {
      explain(s,"真值与两组预测来自原课件。选择模型，会画出每个预测点到真值的距离。");
      return;
    }
    const predicted=originalPredictions[current];
    const {mae,rmse}=errorMetrics(originalTruth,predicted);
    explain(s,"同色线段表示绝对误差。首位由横向位置最靠右的预测决定。",
      [["预测首位",first(predicted)],["MAE",fmt(mae,1)],["RMSE",fmt(rmse,1)]]);
  }
  chooseExt(s.controls,"观察误差",[[ -1,"同时看三行"],[0,"核对模型甲"],[1,"核对模型乙"]],current,value=>{current=value;draw();});
  draw();
}

function perturbScore(s) {
  const truth=[4.6,4.4],baseline=[5,4],names=["电影 A","电影 B"];
  let error=.4,visible=false;
  function draw() {
    const later=[truth[0]-error,truth[1]+error];
    showTable(s,["电影","实际评分","模型甲","模型乙"],names.map((name,index)=>[
      name,fmt(truth[index],1),fmt(baseline[index],1),fmt(later[index],1)
    ]));
    if(!visible) {
      explain(s,"动一动模型乙的评分偏差，观察两部电影的预测。猜好后点击核对。");
      return;
    }
    explain(s,"两部电影承受同样大小、方向相反的偏差。这里依据预测值排序，误差依据真值逐项计算。",
      [["模型甲 RMSE",fmt(errorMetrics(truth,baseline).rmse,2)],
      ["模型乙 RMSE",fmt(errorMetrics(truth,later).rmse,2)],
      ["甲的首位",first(baseline,names)],["乙的首位",first(later,names)]]);
  }
  rangeExt(s.controls,"模型乙每部电影的绝对偏差",0,.6,.05,error,value=>{error=value;draw();});
  buttonExt(s.controls,"核对误差与首位",()=>{visible=true;draw();});
  formulaExt(s.formula,"均方根误差",M.r(M.t("RMSE"),M.o("="),
    M.sqrt(M.frac(summation(M.i("i"),M.sup(M.par(M.r(sub("r̂","i"),M.o("−"),sub("r","i"))),M.n(2))),M.i("N")))));
  draw();
}

function hitRates(s) {
  const ranked=["A","F","C","G","B"],relevant=new Set(["A","B","C","D"]);
  let count=1;
  function draw() {
    const prefix=ranked.slice(0,count),hits=prefix.filter(name=>relevant.has(name)).length;
    tiles(s.graphic,ranked.map((name,index)=>[
      "第 "+(index+1)+" 位 · "+name,prefix.includes(name)?(relevant.has(name)?"✓ 命中":"— 未命中"):"未纳入当前列表"
    ]));
    explain(s,"真实相关集合是 A、B、C、D。把推荐列表逐项展开，两个分母的变化不同。",
      [["命中数",hits],["Precision@"+count,percent(hits/count)],["Recall@"+count,percent(hits/relevant.size)]]);
  }
  rangeExt(s.controls,"推荐条目数 K",1,ranked.length,1,count,value=>{count=value;draw();});
  const hits=M.t("前 K 项中的相关项数");
  formulaExt(s.formula,"同一分子与两个分母",M.r(
    M.t("Precision@K"),M.o("="),M.frac(hits,M.i("K")),M.o("，"),
    M.t("Recall@K"),M.o("="),M.frac(hits,M.t("全部相关项数"))));
  draw();
}

function aucDemo(s) {
  let value=.6;
  function draw() {
    const {pairs,wins,auc}=aucScore([.9,value],[.8,.2]);
    const symbols=["低于 · 0","同分 · 0.5","高于 · 1"];
    showTable(s,["正样本","对比负样本 C · 0.80","对比负样本 D · 0.20"],pairs.map((row,index)=>[
      index===0?"A · 0.90":"B · "+fmt(value,2),
      ...row.map(result=>symbols[result*2])
    ]),1);
    explain(s,"每一个正样本都与每一个负样本对比。AUC 不会给首页里的位置额外加权。",
      [["正确对数（含半次）",wins+" / 4"],["AUC",fmt(auc)]]);
  }
  rangeExt(s.controls,"正样本 B 的分数",0,1,.05,value,v=>{value=v;draw();});
  draw();
}

function ndcgDemo(s) {
  const cases=["系统 A","系统 B","理想排序"];
  const orders=[[1,0,1],[0,1,1],[1,1,0]];
  let selected=0;
  function draw() {
    const ranking=orders[selected],result=rankingGain(ranking);
    showTable(s,["列表位置","系统 A","系统 B","理想排序","当前增益"],ranking.map((rel,index)=>[
      "第 "+(index+1)+" 位",
      ...orders.map(values=>values[index]?"✓ 命中":"— 未命中"),
      fmt(rel*discount(index+1))
    ]));
    explain(s,"两个系统的 Precision@3 都是 2/3。换到不同列表时，最后一列显示该列表的逐位置增益。",
      [["当前列表",cases[selected]],["DCG@3",fmt(result.dcg)],["IDCG@3",fmt(result.ideal)],["NDCG@3",fmt(result.ndcg)]]);
  }
  chooseExt(s.controls,"当前排序",cases.map((name,index)=>[index,name]),selected,value=>{selected=value;draw();});
  const gain=M.r(M.sup(M.n(2),sub("rel","i")),M.o("−"),M.n(1));
  const logarithm=M.r(M.sub(M.i("log"),M.n(2)),M.par(M.r(M.i("i"),M.o("+"),M.n(1))));
  const total=M.sum(M.r(M.i("i"),M.o("="),M.n(1)),M.i("K"));
  formulaExt(s.formula,"折扣累计增益",M.r(M.t("DCG@K"),M.o("="),total,M.frac(gain,logarithm)));
  draw();
}

function triple(s) {
  const candidates=[
    ["备用键盘","曝光未点击","可以作为带噪对照"],
    ["收纳架","未曝光","偏好未知，可以采样并标记来源"],
    ["鼠标","已点击","已知正反馈，不能作这个训练对的对照"]
  ];
  let chosen=0,verified=false;
  function draw() {
    showTable(s,["同一用户 U24","日志观测","用途"],[
      ["键盘 I17","已点击","正例 i"],
      ...candidates.map(([item,record],index)=>[item,record,verified&&index===chosen?candidates[index][2]:"候选"])
    ],chosen+1);
    if(!verified) {
      explain(s,"从下面的日志记录挑一件和键盘 I17 组成排序训练对，然后检查你的选择。");
      return;
    }
    if(chosen===2) {
      explain(s,"这个候选也被用户点过。需要排除同一用户的已知正反馈。",
        [["本轮三元组","待选对照"]]);
      return;
    }
    explain(s,"从行为构造相对顺序的训练假设。曝光未点击和未曝光提供的证据强度不同。",
      [["训练三元组","(U24, 键盘 I17, "+candidates[chosen][0]+")"],["假设顺序","键盘 I17 在前"]]);
  }
  chooseExt(s.controls,"采样对照物品 j",candidates.map(([name],index)=>[index,name]),chosen,value=>{chosen=value;verified=false;draw();});
  buttonExt(s.controls,"核对训练对",()=>{verified=true;draw();});
  draw();
}

function bhFormula(s) {
  let positive=.8,negative=1.1;
  function draw() {
    const margin=positive-negative;
    showTable(s,["计算","结果","含义"],[
      ["Δ = sᵤᵢ − sᵤⱼ",fmt(margin,2),"分数差"],
      ["σ(Δ)",fmt(sigmoid(margin)),"模型给出的正例在前的概率"],
      ["原图的代理 σ(−Δ)",fmt(sigmoid(-margin)),"取归一因子 zᵤ = 1"],
      ["BPR 对数损失 −ln σ(Δ)",fmt(pairLoss(margin)),"标准单对训练损失"]
    ]);
    explain(s,"两个损失随 Δ 增大而下降，数值及更新幅度不同。全量 BPR 把各样本对的对数损失相加，再加入参数正则项。");
  }
  rangeExt(s.controls,"正例预测分 sᵤᵢ",-2,2,.1,positive,value=>{positive=value;draw();});
  rangeExt(s.controls,"对照预测分 sᵤⱼ",-2,2,.1,negative,value=>{negative=value;draw();});
  formulaExt(s.formula,"标准 BPR 单样本对",M.r(M.i("ℓ"),M.o("="),M.o("−"),M.t("ln"),M.i("σ"),M.par(M.i("Δ")),
    M.o("="),M.t("ln"),M.par(M.r(M.n(1),M.o("+"),M.sup(M.i("e"),M.r(M.o("−"),M.i("Δ")))))));
  draw();
}

function gradient(s) {
  let margin=0,previous=null,rate=.5;
  function draw() {
    const {px,py,s:frame}=plotFrameExt({
      left:72,top:16,width:493,height:159,xMin:-4,xMax:4,yMin:0,yMax:4.2,grid:4,
      xlabel:"分数差 Δ",ylabel:"单对损失"
    });
    const y=pairLoss(margin);
    const derivative=pairGradient(margin);
    const baseline=previous===null?"":circleExt(px(previous),py(pairLoss(previous)),6,orange);
    const labelX=px(margin)+(margin>2.8?-51:51),labelY=py(y)+(margin< -2.2?18:-12);
    s.graphic.innerHTML=svgExt(frame+curveExt(pairLoss,[-4,4],{px,py},blue)+baseline+
      circleExt(px(margin),py(y),7,blue)+txtExt(labelX,labelY,"ℓ = "+fmt(y),'font-size="15"'),
    "0 0 620 221","BPR 损失曲线。蓝点是当前分数差，橙点是上次更新前的位置。");
    explain(s,previous===null?"拖动分数差，或将 Δ 当成一个可学习变量更新一步。观察曲线随分数差变化。":
      "更新量是 −学习率 × 梯度。按滑块的两位小数精度，Δ 从 "+fmt(previous,2)+" 移到 "+fmt(margin,2)+"。",
    [["BPR 单对损失",fmt(y)],["梯度 ∂ℓ/∂Δ",fmt(derivative).replace("-","−")],["正例排在前的模型概率",percent(sigmoid(margin))]]);
  }
  const input=rangeExt(s.controls,"分数差 Δ",-4,4,.01,margin,value=>{margin=value;previous=null;draw();});
  rangeExt(s.controls,"学习率",.1,1,.1,rate,value=>{rate=value;draw();});
  buttonExt(s.controls,"沿梯度更新",()=>{
    previous=margin;
    const next=margin-rate*pairGradient(margin);
    margin=Math.min(4,Math.round(next*100)/100);
    input.set(margin,false);
    draw();
  });
  formulaExt(s.formula,"对分数差求导",M.r(M.frac(M.r(M.o("∂"),M.i("ℓ")),M.r(M.o("∂"),M.i("Δ"))),M.o("="),M.i("σ"),M.par(M.i("Δ")),M.o("−"),M.n(1)));
  draw();
}

function negativeSamples(s) {
  const candidates=[
    ["屏幕支架",.3,"曝光未点击"],
    ["备用机械键盘",2.3,"没有曝光"],
    ["USB 集线器",1.6,"曝光未点击"],
    ["台灯",.6,"没有曝光"],
    ["无线鼠标",1.8,"曝光未点击"],
    ["杯垫",.2,"没有曝光"]
  ];
  const positive=2;
  let size=2,mode="hard",sequence=candidates;
  const random=seededExt(86);
  function draw() {
    const pool=sequence.slice(0,size);
    const selected=mode==="hard"?pool.reduce((a,b)=>b[1]>a[1]?b:a):pool[0];
    showTable(s,["未交互候选","当前模型给分","日志观测"],pool.map(([name,score,log])=>
      [name,fmt(score,1),log]),pool.indexOf(selected));
    const margin=positive-selected[1];
    explain(s,"正例键盘的打分固定为 2.0。随机选一种时取洗牌后的第一项。难负采样则在同一个随机池中挑最高分。没有曝光的物品可能是假负样本。",
      [["本轮对照",selected[0]],["分数差 Δ",fmt(margin,1)],["单对损失",fmt(pairLoss(margin))]]);
  }
  chooseExt(s.controls,"负采样方式",[["random","随机取一项"],["hard","池中取最高分"]],mode,value=>{mode=value;draw();});
  rangeExt(s.controls,"候选池大小",1,6,1,size,value=>{size=value;draw();});
  buttonExt(s.controls,"重抽候选",()=>{
    sequence=[...candidates];
    for(let index=sequence.length-1;index>0;index--) {
      const other=Math.floor(random()*(index+1));
      [sequence[index],sequence[other]]=[sequence[other],sequence[index]];
    }
    draw();
  });
  draw();
}

function lambdaRank(s) {
  const order=[0,0,1,0,1,1],base=rankingGain(order);
  let item=0;
  function draw() {
    const changed=order.slice();
    if(item>0)[changed[item-1],changed[5]]=[changed[5],changed[item-1]];
    const replacement=rankingGain(changed);
    showTable(s,["位置","原相关度","换位后","位置折扣"],changed.map((value,index)=>[
      String(index+1),String(order[index]),String(value),fmt(discount(index+1))
    ]),item?item-1:-1);
    explain(s,item?"重算两个位置带来的增益变化，再除以相同 IDCG。这个绝对变化可作为训练时的成对权重。":
      "原图中的正例排在第 3、5、6 位。把第 6 位的正例分别换到第 1、4 位，看看差别。",
      [["原 NDCG@6",fmt(base.ndcg)],["换位后 NDCG@6",fmt(replacement.ndcg)],
        ["|ΔNDCG|",fmt(Math.abs(replacement.ndcg-base.ndcg))]]);
  }
  chooseExt(s.controls,"交换第 6 位正例",[[0,"保留原列表"],[1,"与第 1 位互换"],[4,"与第 4 位互换"]],item,value=>{item=value;draw();});
  draw();
}

const renderers=[context,encode,explosion,interactions,factorSpeed,deepFM,history,reverseRank,
  perturbScore,hitRates,aucDemo,ndcgDemo,triple,bhFormula,gradient,negativeSamples,lambdaRank];

export function ranking(host,page) {
  const index=page-22;
  renderers[index](lessonScene(host,rankingPages[index][0]));
}

export const rankingCode={
  25:{file:"fm_terms.py",challenge:"加入夜间特征，比较线性贡献、交叉贡献和总分。",code:`from itertools import combinations

features = [
    ("用户 ID", 0.20, [0.8, 0.2]),
    ("电影 ID", 0.30, [0.6, 0.4]),
    ("科幻类别", 0.15, [0.5, 0.9]),
    ("夜间", -0.05, [0.3, -0.4]),
]

for count in (2, 3, 4):
    active = features[:count]
    linear = sum(weight for _, weight, _ in active)
    interaction = 0.0
    for (a, _, va), (b, _, vb) in combinations(active, 2):
        dot = sum(x * y for x, y in zip(va, vb))
        interaction += dot
        print(f"{a} × {b}: {dot:.2f}")
    print(f"激活特征={count}: {0.10 + linear + interaction:.2f}")
`},
  26:{file:"fm_linear_time.py",challenge:"改动向量和非零特征数，核对两种交叉和。",code:`from itertools import combinations

vectors = [[0.8, 0.2], [0.6, 0.4], [0.5, 0.9]]

pairwise = sum(
    sum(a * b for a, b in zip(left, right))
    for left, right in combinations(vectors, 2)
)
linear = sum(
    (sum(column) ** 2 - sum(value ** 2 for value in column)) / 2
    for column in zip(*vectors)
)

print(f"逐对内积: {pairwise:.4f}")
print(f"按维度累加: {linear:.4f}")
`},
  30:{file:"same_rmse.py",challenge:"改变模型乙的预测，检查 RMSE 相同的模型是否会推荐同一部电影。",code:`from math import sqrt

truth = [4.6, 4.4]
predictions = {"甲": [5.0, 4.0], "乙": [4.2, 4.8]}
movies = ["A", "B"]

for model, predicted in predictions.items():
    rmse = sqrt(sum((actual - estimate) ** 2
                    for actual, estimate in zip(truth, predicted)) / len(truth))
    ranked = sorted(zip(predicted, movies), reverse=True)
    print(model, f"RMSE={rmse:.2f}", f"首位={ranked[0][1]}")
`},
  32:{file:"pairwise_auc.py",challenge:"把正样本 B 修改为 0.80，观察并列怎样影响 AUC。",code:`positive = [0.90, 0.60]
negative = [0.80, 0.20]
pairs = [1 if p > n else 0.5 if p == n else 0
         for p in positive for n in negative]
print("逐对贡献", pairs)
print(f"AUC = {sum(pairs) / len(pairs):.3f}")
`},
  33:{file:"ndcg_at_k.py",challenge:"保持命中数不变，把一条相关结果换到第一位。",code:`from math import log2

def dcg(labels):
    return sum((2 ** value - 1) / log2(rank + 1)
               for rank, value in enumerate(labels, start=1))

for labels in ([1, 0, 1], [0, 1, 1], [1, 1, 0]):
    ideal = dcg(sorted(labels, reverse=True))
    print(labels, f"NDCG@3 = {dcg(labels) / ideal:.3f}")
`},
  36:{file:"bpr_single_pair.py",challenge:"从 Δ = −2 开始更新，记录每步损失和梯度。",code:`from math import exp, log1p

margin = 0.0
rate = 0.5
for step in range(5):
    loss = log1p(exp(-margin))
    derivative = 1 / (1 + exp(-margin)) - 1
    print(f"step={step} Δ={margin:.3f} loss={loss:.3f} gradient={derivative:.3f}")
    margin -= rate * derivative
`},
  37:{file:"hard_negative.py",challenge:"增减候选池中的未交互物品，检查被选中的对照。",code:`from math import exp, log1p

positive = 2.0
candidates = [("屏幕支架", 0.3), ("备用机械键盘", 2.3)]
for item, score in (candidates[0], max(candidates, key=lambda entry: entry[1])):
    margin = positive - score
    print(f"{item}: Δ = {margin:+.1f}; loss = {log1p(exp(-margin)):.3f}")
`},
};
