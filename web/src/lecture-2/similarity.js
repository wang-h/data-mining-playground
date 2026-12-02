import {basketPicture} from "../basket-picture.js";
import {E,buttonExt,chooseExt,rangeExt,lessonScene,tiles,explain,showTable,plot,formulaExt,fmtExt,lineExt,txtExt,circleExt,bars,C} from "./scene.js";
import {setMetrics,bankItems,terms,documents,distance,norm,cosine,multiply,pearson,center,variance} from "./data.js";

const setCases={
  11:[["面包","牛奶"],["牛奶","苹果"]],
  12:[["分类","决策树","例题"],["分类","决策树","代码"]],
  13:[["分类","决策树","例题"],["分类","决策树","代码"]],
  14:[["分类","决策树","例题"],["分类","决策树","代码"]],
  15:[["面包"],["牛奶","可乐"],bankItems],
  17:[["面包","牛奶","鸡蛋"],["牛奶","鸡蛋","苹果"]],
  84:[["面包","牛奶"],["牛奶","苹果"],["面包","牛奶","苹果","鸡蛋"]]
};

export function sets(host,page){
  const s=lessonScene(host,page===15||page===84?"勾选购买记录，比较两种匹配方法":"查看两个集合怎样重合");
  const [left,right,items]=setCases[page];
  const universe=items||[...new Set([...left,...right])];
  let a=[...left],b=[...right],reveal=page!==17;
  const grid=E("div","lecture-two-set-grid");
  s.graphic.append(grid);
  if(page===17)buttonExt(s.controls,"核对计算",()=>{reveal=true;draw()});
  buttonExt(s.controls,"恢复原例",()=>{a=[...left];b=[...right];reveal=page!==17;draw()});
  const switches=[],pictures=[];
  function toggle(side,label){
    const values=side==="A"?a:b;
    const index=values.indexOf(label);
    if(index>=0)values.splice(index,1);else values.push(label);
    if(page===17)reveal=false;
    draw();
  }
  for(const side of ["A","B"]){
    const card=E("div","lecture-two-set");
    card.append(E("b","",side+" 的项目"));
    if(page===11||page===17||page===84){
      const picture=E("div");
      pictures.push(picture);
      card.append(picture);
    }
    const group=E("div","lecture-one-chips");
    for(const label of universe)switches.push({side,label,button:buttonExt(group,label,()=>toggle(side,label))});
    card.append(group);grid.append(card);
  }
  const match=E("div","lecture-two-set-match");
  s.graphic.append(match);
  const includingSmc=page===15||page===84;
  function draw(){
    const {union,intersection,bothAbsent,jaccard,smc}=setMetrics(a,b,universe);
    if(pictures.length)[a,b].forEach((items,i)=>{pictures[i].innerHTML=basketPicture(items,{shared:reveal?intersection:[]});});
    switches.forEach(({side,label,button})=>{
      const selected=(side==="A"?a:b).includes(label);
      button.setAttribute("aria-pressed",String(selected));
      button.classList.toggle("lecture-two-overlap",reveal&&intersection.includes(label));
    });
    s.formula.replaceChildren();
    if(!reveal){
      match.textContent="先自己数两个集合的共同项与不同项，再核对。";
      explain(s,"同一个商品同时在两边时，进入并集几次？");
      return;
    }
    const format=items=>items.join("、")||"空集";
    match.textContent=`共同项：${format(intersection)}　｜　并集：${format(union)}`;
    formulaExt(s.formula,"Jaccard = 共同项数 ÷ 至少一方出现的项数",
      union.length?`<mrow><mfrac><mn>${intersection.length}</mn><mn>${union.length}</mn></mfrac><mo>≈</mo><mn>${fmtExt(jaccard,3)}</mn></mrow>`:"<mtext>并集为空，分母为 0</mtext>");
    const facts=[["交集",intersection.length],["并集",union.length],["Jaccard",Number.isFinite(jaccard)?fmtExt(jaccard,3):"无法比较"]];
    if(includingSmc)facts.push(["共同没买",bothAbsent.length],["SMC",fmtExt(smc,3)]);
    explain(s,includingSmc?"SMC 的分母是已定义的全部商品，分子包含共同没买的项。Jaccard 忽略共同没买。":"共同项用金色标出，除以至少在一边出现的不同项数。",facts);
  }
  draw();
}

export function unionSize(host){
  const s=lessonScene(host,"共同项相同，并集大小不同");
  let union=4;
  const choice=chooseExt(s.controls,"原课件对照",[[4,"A 和 B"],[10,"A 和 C"]],union,v=>{union=v;draw()});
  const slider=rangeExt(s.controls,"并集大小",2,12,1,union,v=>{union=v;draw()});
  function draw(){
    const marks=Array.from({length:union},(_,i)=>[`第 ${i+1} 项`,i<2?"共同":"只在一边"]);
    const row=E("div","lecture-one-chips lecture-two-item-line");
    marks.forEach(([item,group],i)=>row.append(E("span",i<2?"consequent":"",item+" · "+group)));
    s.graphic.replaceChildren(row);
    choice.set(union,false);
    slider.set(union,false);
    explain(s,"共同项一直是两个。增加只有一边拥有的项，分母变大，相似度下降。",
      [["交集",2],["并集",union],["Jaccard",fmtExt(2/union,3)]]);
  }
  draw();
}

export function numberLine(host){
  const s=lessonScene(host,"从 A 到两个候选位置的距离");
  let b=12;
  rangeExt(s.controls,"B 的时长（分钟）",0,35,1,b,v=>{b=v;draw()});
  function draw(){
    const x=n=>42+n/35*536;
    let art=lineExt(x(0),110,x(35),110,C.gray,'stroke-width="2"');
    for(let t=0;t<=35;t+=5)art+=lineExt(x(t),105,x(t),115,C.gray)+txtExt(x(t),133,t);
    [[10,"A",C.blue,78],[b,"B",C.orange,48],[30,"C",C.green,78]].forEach(([v,name,color,y])=>{
      art+=lineExt(x(v),y+9,x(v),110,color,'stroke-dasharray="3 3"')+circleExt(x(v),110,6,color)+txtExt(x(v),y,name+"="+v,'font-size="15" font-weight="700"');
    });
    s.graphic.innerHTML='<svg class="ext-svg" viewBox="0 0 620 150" role="img" aria-label="资料时长数轴">'+art+"</svg>";
    explain(s,"一维距离是差的绝对值。拖动 B 后，距离与数轴位置同步更新。",
      [["A 到 B",Math.abs(b-10)+" 分钟"],["A 到 C","20 分钟"]]);
  }
  draw();
}

export function euclidean(host,page){
  const s=lessonScene(host,"在坐标图上逐维量出差值");
  let b=[3,4];
  rangeExt(s.controls,"B 的横坐标",0,6,1,3,v=>{b=[v,b[1]];draw()});
  rangeExt(s.controls,"B 的纵坐标",0,6,1,4,v=>{b=[b[0],v];draw()});
  function draw(){
    plot(s.graphic,"两坐标差和欧氏直线距离",[[0,0,6,C.blue],[...b,6,C.orange]],
      {xMax:6,yMax:6,width:182,left:214,xlabel:"特征 1",ylabel:"特征 2",grid:3},m=>
        lineExt(m.px(0),m.py(0),m.px(b[0]),m.py(0),C.gray,'stroke-dasharray="5 3"')+
        lineExt(m.px(b[0]),m.py(0),m.px(b[0]),m.py(b[1]),C.gray,'stroke-dasharray="5 3"')+
        lineExt(m.px(0),m.py(0),m.px(b[0]),m.py(b[1]),C.red,'stroke-width="3"'));
    s.formula.replaceChildren();
    formulaExt(s.formula,"逐维平方差相加，再开根",
      `<mrow><msqrt><mrow><msup><mn>${b[0]}</mn><mn>2</mn></msup><mo>+</mo><msup><mn>${b[1]}</mn><mn>2</mn></msup></mrow></msqrt><mo>=</mo><mn>${fmtExt(norm(b),3)}</mn></mrow>`);
    explain(s,page===19?"横轴和纵轴是两个不同的特征。虚线标出特征差，红线是两点直线距离。":"L2 是平方和的平方根。用不同单位时，应先缩放。");
  }
  draw();
}

export function termVectors(host){
  const s=lessonScene(host,"用原课件的十词词表查看三个文档");
  let i=0;
  chooseExt(s.controls,"选择文档",documents.map((_,n)=>[n,"Doc "+(n+1)]),i,n=>{i=n;draw()});
  function draw(){
    const vector=E("div","lecture-two-term-grid");
    terms.forEach((word,j)=>{
      const count=documents[i][j];
      const cell=E("div",count?"nonzero":"");
      cell.append(E("span","",`${j+1} · ${word}`),E("strong","",String(count)));
      vector.append(cell);
    });
    s.graphic.replaceChildren(vector);
    explain(s,"同一词表和列顺序适用于每篇文档。计数为 0 的词仍占一个坐标。",
      [["非零词",""+documents[i].filter(v=>v>0).length],["向量",documents[i].join(", ")]]);
  }
  draw();
}

export function direction(host,page){
  const s=lessonScene(host,"同时观察箭头、绝对距离和夹角");
  const a=[2,1];
  let selected=page===26?"C":"B",factor=2;
  if(page!==24){
    chooseExt(s.controls,"对照哪个文档",["B","C"],selected,v=>{selected=v;draw()});
  }
  const scaling=rangeExt(s.controls,"把 B 缩放到 A 的几倍",1,3,.25,factor,v=>{factor=v;draw()});
  function draw(){
    scaling.input.disabled=selected!=="B";
    const b=selected==="B"?a.map(v=>v*factor):[1,3],angle=Math.acos(cosine(a,b))*180/Math.PI;
    plot(s.graphic,"以分类词和聚类词为轴的两个向量",[[...a,6,C.blue],[...b,6,C.orange]],
      {xMax:6,yMax:4,width:273,left:172,xlabel:"“分类”计数",ylabel:"“聚类”计数",grid:4},m=>[
        [b,C.orange],[a,C.blue]
      ].map(([v,color])=>lineExt(m.px(0),m.py(0),m.px(v[0]),m.py(v[1]),color,'stroke-width="3"')).join(""));
    if(page===25||page===86){
      s.formula.replaceChildren();
      formulaExt(s.formula,"余弦 = 点积 ÷ 模长乘积",`<mrow><mfrac><mn>${fmtExt(multiply(a,b),3)}</mn><mrow><mn>${fmtExt(norm(a),3)}</mn><mo>×</mo><mn>${fmtExt(norm(b),3)}</mn></mrow></mfrac><mo>≈</mo><mn>${fmtExt(cosine(a,b),3)}</mn></mrow>`);
    }
    explain(s,"蓝色 A=(2,1)。橙色为当前对照。B 默认是 (4,2)，C 是 (1,3)。正倍数缩放 B 保持方向，但直线距离会改变。",
      [["对照向量",selected+" = ("+b.join(", ")+")"],["欧氏距离",fmtExt(distance(a,b),3)],["余弦",fmtExt(cosine(a,b),3)],["夹角",fmtExt(angle,1)+"°"]]);
  }
  draw();
}

export function correlation(host,page){
  const s=lessonScene(host,page===28?"二次函数是确定关系，线性相关为 0":"用散点看线性相关方向");
  let goal=page===28?0:.7,parabola=page===28;
  if(page===28)chooseExt(s.controls,"比较关系",[[true,"y = x²"],[false,"y = x"]],true,v=>{parabola=v;draw()});
  else chooseExt(s.controls,"改变相关强度",[[-1,"−1"],[-.7,"−0.7"],[0,"0"],[.7,"+0.7"],[1,"+1"]],goal,v=>{goal=v;draw()});
  function draw(){
    const xs=[-3,-2,-1,0,1,2,3];
    const noise=center(xs.map(x=>x*x));
    const ys=page===28?(parabola?xs.map(x=>x*x):xs):
      xs.map((x,i)=>goal*x+Math.sqrt(1-goal**2)*noise[i]*Math.sqrt(variance(xs)/variance(noise)));
    const r=pearson(xs,ys);
    plot(s.graphic,"七个教学散点及其线性相关",xs.map((x,i)=>[x,ys[i],6]),
      {xMin:-3,xMax:3,yMin:-5,yMax:10,xlabel:"x",ylabel:"y",grid:3});
    explain(s,parabola?"原课件七个点完全在抛物线上。中心化后，左右两侧的乘积互相抵消。":"教学散点。改变方向和非线性残差的比例，观察 Pearson 系数怎样变化。",
      [["实际 Pearson r",fmtExt(Math.abs(r)<1e-10?0:r,3)]]);
  }
  draw();
}

export function shift(host){
  const s=lessonScene(host,"原向量和变换后的向量");
  const x=[1,2,3];
  let factor=2,shift=0,centered=false;
  const scale=rangeExt(s.controls,"乘数",.5,4,.5,factor,v=>{factor=v;draw()});
  const offset=rangeExt(s.controls,"每个分量加",0,8,1,shift,v=>{shift=v;draw()});
  buttonExt(s.controls,"看 2x",()=>{scale.set(2,false);offset.set(0,false);factor=2;shift=0;draw()});
  buttonExt(s.controls,"看 x+5",()=>{scale.set(1,false);offset.set(5,false);factor=1;shift=5;draw()});
  chooseExt(s.controls,"比较方式",[[false,"原向量"],[true,"各减自己的均值"]],centered,v=>{centered=v;draw()});
  function draw(){
    const y=x.map(v=>v*factor+shift),a=centered?center(x):x,b=centered?center(y):y;
    showTable(s,["向量","第 1 维","第 2 维","第 3 维"],[["原序列 x",...x],["变换后 y",...y],["比较用的 x",...a],["比较用的 y",...b]],centered?3:1);
    explain(s,"度量都由这一组数据重算。各减自己的均值后得到的余弦，就是 Pearson 相关系数。",
      [["欧氏距离",fmtExt(distance(x,y),4)],["当前余弦",fmtExt(cosine(a,b),4)],["Pearson",fmtExt(pearson(x,y),4)]]);
  }
  draw();
}

export function semantics(host,page){
  const s=lessonScene(host,"词面比较和实际含义");
  const pairs=[
    ["喜欢这门课","不喜欢这门课",["喜欢","这门课"],["不","喜欢","这门课"],"一个否定词改变了态度"],
    ["整理课堂笔记","提炼课程要点",["整理","课堂笔记"],["提炼","课程要点"],"不同措辞也能表达同一种学习需求"]
  ];
  let choice=0,drop=false;
  if(page!==62)chooseExt(s.controls,"选择例子",[[0,"否定"],[1,"近义表达"]],choice,v=>{choice=v;draw()});
  chooseExt(s.controls,"词表设置",[[false,"保留否定词"],[true,"删掉「不」"]],drop,v=>{drop=v;draw()});
  function draw(){
    const [a,b,x,y,explanation]=pairs[choice];
    const kept=drop?y.filter(w=>w!=="不"):y;
    const {jaccard}=setMetrics(x,kept,[]);
    tiles(s.graphic,[[a,x.join(" · ")],[b,kept.join(" · ")]]);
    explain(s,drop&&choice===0?"删掉「不」后，两份词袋完全一致，但原句态度依然相反。":explanation+"。用词面数值时要保留语义线索。",
      [["词项 Jaccard",fmtExt(jaccard,3)]]);
  }
  draw();
}
