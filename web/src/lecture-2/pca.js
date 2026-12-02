import {E,buttonExt,chooseExt,rangeExt,checkboxExt,lessonScene,explain,showTable,plot,formulaExt,fmtExt,
  txtExt,lineExt,circleExt,plotFrameExt,svgExt,tableStudy,steps,tiles,writingField,C} from "./scene.js";
import {examNames,examPoints,project,variance,mean} from "./data.js";

const mainScores=project(examPoints,45);
const secondScores=project(examPoints,-45);
const f=(value,precision=3)=>fmtExt(Math.abs(value)<1e-9?0:value,precision);
const pair=points=>"("+points.map(x=>f(x,2)).join(", ")+")";

export function pca(host,page){
  const s=lessonScene(host,"同一组测验数据上的主轴、得分与重建");
  let angle=45,selected=3,collinear=false,centered=page>=98&&page<=104,fullRank=false;
  const vary=[65,66,72,73,99,100,102,103,104].includes(page);
  let slider,preset;
  function setAngle(v){angle=v;slider?.set(v,false);draw()}
  if(vary){
    preset=chooseExt(s.controls,"试两个候选方向",[[45,"沿总体高低"],[-45,"沿两次差异"]],angle,setAngle);
    slider=rangeExt(s.controls,"投影方向（度）",-90,90,1,angle,v=>{angle=v;draw()});
  }
  if(page===65)checkboxExt(s.controls,"把所有点移到主轴",false,v=>{collinear=v;draw()});
  if(page===68||page===98)checkboxExt(s.controls,"显示减去均值后的坐标",centered,v=>{centered=v;draw()});
  if(page===74||page===105)checkboxExt(s.controls,"同时保留第二个成分",false,v=>{fullRank=v;draw()});
  chooseExt(s.controls,"聚焦样本",examNames.map((name,i)=>[i,name]),selected,v=>{selected=v;draw()});

  function draw(){
    preset?.set(angle,false);
    const original=collinear?mainScores.reconstruction:examPoints;
    const state=project(original,angle),fitted=fullRank?original:state.reconstruction;
    const totalVariance=[0,1].reduce((sum,axis)=>sum+variance(original.map(p=>p[axis]),original.length-1),0);
    const shift=p=>centered?p.map((v,i)=>v-state.origin[i]):p;
    const points=original.map(shift),reconstructed=fitted.map(shift),origin=shift(state.origin);
    const lo=centered?-16:54,hi=centered?16:86;
    const beforeAxis=page===63||page===67;
    const afterProjection=![63,67,68,98,99,100].includes(page);
    const marks=points.map(([x,y],i)=>[x,y,i===selected?7:4,i===selected?C.orange:C.blue]);
    const m=plotFrameExt({left:65,top:18,width:182,height:182,xMin:lo,xMax:hi,yMin:lo,yMax:hi,xlabel:"测验一",ylabel:"测验二",grid:4});
    let art=m.s;
    if(!beforeAxis){
      const axisExtent=15/Math.max(...state.direction.map(Math.abs));
      const end=sign=>origin.map((v,i)=>v+sign*axisExtent*state.direction[i]);
      const [a,b]=[end(-1),end(1)];
      art+=lineExt(m.px(a[0]),m.py(a[1]),m.px(b[0]),m.py(b[1]),C.blue,'stroke-width="3"')
        +circleExt(m.px(origin[0]),m.py(origin[1]),4,C.gray);
    }
    for(const [i,[x,y]] of points.entries())if(afterProjection){
      const [u,v]=reconstructed[i];
      art+=lineExt(m.px(x),m.py(y),m.px(u),m.py(v),i===selected?C.orange:C.gray,'stroke-dasharray="4 3"')
        +circleExt(m.px(u),m.py(v),i===selected?6:3,"white",'stroke="#708da8" stroke-width="1.5"');
    }
    art+=marks.map(([x,y,r,color])=>circleExt(m.px(x),m.py(y),r,color)).join("");
    const w=state.direction.map(v=>f(v,3)).join(", "),z=state.scores[selected],current=examNames[selected];
    const summary=[
      ["当前样本",current+" "+pair(original[selected])],
      ["中心化后",pair(points[selected].map((v,i)=>v-origin[i]))],
      beforeAxis?["坐标含义","横纵轴分别是两次测验"]:
        !afterProjection?["均值 / 方向",pair(state.origin)+" · ("+w+")"]:
          ["轴上得分 / 重建",f(z,3)+" → "+pair(fitted[selected])]
    ];
    for(const [i,[key,value]] of summary.entries()){
      art+=txtExt(422,48+61*i,key,'font-size="14" fill="#3d6186"')
        +txtExt(422,73+61*i,value,'font-size="19" font-weight="700"');
    }
    s.graphic.innerHTML=svgExt(art,"0 0 620 245","四组原始测验分数，当前主轴及其正交投影");

    s.formula.replaceChildren();
    const formulas={
      64:["相同均值可能来自不同原坐标","(60+62)/2 = (62+60)/2 = 61"],
      68:["原点为均值","μ = (70,70)；x_c = x − μ"],
      71:["带符号得分", "z = (x−μ)·w = "+f(z,3)],
      98:["中心化矩阵","(60,62)−(70,70)=(−10,−8)"],
      99:["S = XcᵀXc/(n−1)，单位方向的方差等于 wᵀSw","S = [[328/3, 320/3], [320/3, 328/3]]"],
      100:["单位方向之间才可比较方差","w₁=(1,1)/√2；w₂=(1,−1)/√2"],
      101:["4×2 与 2×1 相乘得到 4×1","Z = Xc w；"+current+"的点积 = "+f(z,3)],
      102:["主轴保留比例","216/(216 + 8/3) ≈ 98.78%"],
      103:["单位方向的投影方差","zᵀz/(n−1) = wᵀSw"],
      104:["在 wᵀw = 1 约束下最大化 wᵀSw","L = wᵀSw − λ(wᵀw−1) ⇒ Sw = λw"],
      105:["从得分到重建","x̂ = z w + μ；保留两个方向时可完整恢复"],
      106:["PCA 主方向来自 V 的列","Xc = UΣVᵀ；λᵢ = σᵢ²/(n−1)"]
    };
    if(formulas[page]){
      const [label,expression]=formulas[page];
      formulaExt(s.formula,label,"<mtext>"+expression+"</mtext>");
    }
    const text=page===65?"把原本偏离主轴的点移到线上，再比较残差。":
      page===99?"中心化两列各有平方和 328，逐行交叉乘积和 320。用样本分母 3。":
      page===103||page===104?"转动单位方向来比较二次型数值。两个主方向分别对应较大的与较小的特征值。":
        [74,105].includes(page)?"只保留主轴会丢掉分数的组内差异。划到两维重建后误差消失。":
        beforeAxis?"四个点是四个学生，两列测验作为坐标。选择一个学生可核对原始坐标。":
        "橙色标出当前样本。沿线投影产生带符号的坐标，虚线连接原样本与垂足，表示投影误差。";
    const facts=beforeAxis?[["样本数",4],["原特征数",2]]:
      [["当前方向方差",f(state.variance)],["样本数",4],["总方差保留比例",f(fullRank?100:state.variance/totalVariance*100,2)+"%"],["总平方重建误差",f(fullRank?0:state.loss)]];
    if(page===72||page===102)facts[1]=["第二主成分方差",f(secondScores.variance)];
    explain(s,text,facts);
  }
  draw();
}

export const selectFeatures=host=>tableStudy(host,"保留测验一，或生成一个综合分数",
  ["做法","甲","乙","丙","丁"],[
    ["仅保留测验 1",60,62,78,80],
    ["第一主成分",...mainScores.scores.map(x=>f(x,2))]
  ],["剔除特征会保留原本的列含义，但把测验二整列去掉。","主成分是两列的正交组合，用于提取主要共同变化。它的数值含义不再是原来的某场测验。"],"比较降维方式");

const size=42,terms=14;
const components=Array.from({length:terms},(_,k)=>{
  const basis=Array.from({length:size},(_,i)=>Math.sqrt(2/size)*Math.cos(Math.PI*(i+.5)*(k+1)/size));
  const phase=k%2===0?1:-1;
  const weight=1610/(k+1)**.8;
  return {basis,phase,weight};
});
const imageAt=k=>Float64Array.from({length:size**2},(_,i)=>{
  const x=i%size,y=Math.floor(i/size);
  return components.slice(0,k).reduce((sum,{basis,phase,weight})=>sum+weight*basis[x]*basis[y]*phase,0);
});
const originalImage=imageAt(terms);

export function imageCompression(host){
  const s=lessonScene(host,"合成灰度图的秩一分量截断");
  let count=2;
  rangeExt(s.controls,"保留的秩一分量数",1,terms,1,count,v=>{count=v;draw()});
  const figure=E("div","lecture-two-compare");
  const canvases=["完整合成图","按当前秩重建"].map(label=>{
    const box=E("div");
    const cv=E("canvas","lecture-two-image");
    Object.assign(cv,{width:size,height:size});
    cv.setAttribute("aria-label",label);
    box.append(cv,E("p","lecture-one-legend",label));figure.append(box);
    return cv;
  });
  s.graphic.append(figure);
  function paint(cv,vector){
    const ctx=cv.getContext("2d"),bitmap=ctx.createImageData(size,size);
    vector.forEach((n,i)=>{
      const value=Math.max(0,Math.min(255,128+n));
      [0,1,2].forEach(j=>bitmap.data[4*i+j]=value);
      bitmap.data[4*i+3]=255;
    });
    ctx.putImageData(bitmap,0,0);
  }
  paint(canvases[0],originalImage);
  function draw(){
    const compressed=imageAt(count),total=components.reduce((sum,t)=>sum+t.weight**2,0);
    const energy=components.slice(0,count).reduce((sum,t)=>sum+t.weight**2,0);
    paint(canvases[1],compressed);
    explain(s,"重绘为 42×42 教学灰度矩阵。14 个互相正交的秩一分量有已知能量；加 128 只用于显示。请留意细纹何时出现。",
      [["保留分量",count+"/"+terms],["中心化能量保留",f(energy/total*100,2)+"%"],["中心化矩阵均方误差",f((total-energy)/size**2,2)]]);
  }
  draw();
}

function miniPlot(label,values,{lo=0,hi=1,maxX=1,frequency=false}){
  const m=plotFrameExt({left:55,top:17,width:520,height:168,xMin:0,xMax:maxX,yMin:lo,yMax:hi,xlabel:frequency?"频率（Hz）":"时间（秒）",ylabel:frequency?"幅度":"信号",grid:4});
  let art=m.s;
  values.forEach(([x,y],i)=>{
    const px=m.px(x),py=m.py(y);
    if(frequency)art+=lineExt(px,m.py(0),px,py,C.blue,'stroke-width="2.6"');
    else if(i)art+=lineExt(m.px(values[i-1][0]),m.py(values[i-1][1]),px,py,C.blue);
  });
  return svgExt(art,"0 0 620 229",label);
}

export function spectrum(host){
  const s=lessonScene(host,"同一信号在时域和频域的两种表示");
  let amplitude=.6,hz=18;
  rangeExt(s.controls,"第二个分量的振幅",0,1,.1,amplitude,v=>{amplitude=v;draw()});
  rangeExt(s.controls,"第二个分量的频率（Hz）",12,28,1,hz,v=>{hz=v;draw()});
  function draw(){
    const n=96,signal=Array.from({length:n},(_,i)=>{
      const t=i/n;
      return Math.sin(2*Math.PI*5*t)+amplitude*Math.sin(2*Math.PI*hz*t);
    });
    const spectrum=Array.from({length:33},(_,k)=>{
      let real=0,imaginary=0;
      signal.forEach((value,i)=>{
        const angle=-2*Math.PI*k*i/n;
        real+=value*Math.cos(angle);imaginary+=value*Math.sin(angle);
      });
      return [k,Math.hypot(real,imaginary)*(k?2:1)/n];
    });
    const box=E("div","lecture-two-compare");
    for(const [title,image] of [["采样波形",miniPlot("时域波形",signal.map((v,i)=>[i/n,v]),{lo:-2,hi:2})],["离散频谱",miniPlot("频域谱峰",spectrum,{hi:1.15,maxX:32,frequency:true})]]){
      const cell=E("div");cell.append(E("b","",title));
      const graph=E("div");graph.innerHTML=image;cell.append(graph);box.append(cell);
    }
    s.graphic.replaceChildren(box);
    explain(s,"教学模拟。信号由两条正弦波叠加，右图由同一组序列实际做离散傅里叶变换。",
      [["第一分量","5 Hz"],["第二分量",amplitude?hz+" Hz":"振幅为 0"]]);
  }
  draw();
}

export const pipeline=host=>steps(host,"按可复现顺序处理训练集与测试集",["切分数据","训练集拟合","各自转换","测试与评估"],(s,i)=>{
 const states=[
   ["先切分","固定训练行和留出的测试行"],
   ["在训练集拟合","只看训练行，计算均值、标准差、范围或主方向"],
   ["按已拟合参数变换","训练与测试使用同一个变换"],
   ["在测试集评估","保留测试输出，检查泛化表现"]
 ];
 tiles(s.graphic,states,{active:i});
 explain(s,["切分完成前不从整体数据拟合参数。","拟合参数与训练数据一起记录。","只做转换，不重新看测试集拟合。","测试反馈用于评估。用它调参数需另安排验证。"][i]);
});

export function leakage(host){
  const s=lessonScene(host,"测试值怎样扭曲拟合均值");
  let leak=false,test=1000;
  chooseExt(s.controls,"拟合范围",[[false,"仅训练集"],[true,"混入测试集"]],leak,v=>{leak=v;draw()});
  rangeExt(s.controls,"留出的测试值",0,1000,10,test,v=>{test=v;draw()});
  function draw(){
    const data=leak?[10,30,test]:[10,30],value=mean(data);
    showTable(s,["集合","原始值","用于拟合"],[["训练",10,"是"],["训练",30,"是"],["测试",test,leak?"是 · 泄漏":"否"]],2);
    explain(s,leak?"测试样本被用来估计均值，改变了训练变换。测试效果随后也不能再独立评估。":"训练集始终用 10 和 30 拟合。你可以改变测试值，看看训练均值是不是始终为 20。",
      [["拟合均值",f(value,1)],["训练数据填补值",f(value,1)]]);
  }
  draw();
}

export function practice(host){
  const s=lessonScene(host,"提交之前，用一个可复现的小流程核对");
  const stages=[
    ["原始缺陷","原值、单位、缺失和重复情况分别是什么？"],
    ["处理规则","按什么单位转换，哪些参数在哪个集合拟合？"],
    ["前后对照","保留原始记录，列出变换结果和受影响的记录。"],
    ["下游影响","量化均值、方差、距离或排序变化，说明是否有帮助。"]
  ];
  let stage=0;
  chooseExt(s.controls,"检查哪一步",stages.map(([name],i)=>[i,name]),stage,v=>{stage=v;draw()});
  writingField(s.side,"写下自己的处理规则","针对 10–20 条可用数据，记录处理依据和前后差异。");
  function draw(){tiles(s.graphic,stages,{active:stage});explain(s,stages[stage][1]);}
  draw();
}

export function svd(host){
  const s=lessonScene(host,"原课件的 2×2 对角矩阵");
  let count=1;
  chooseExt(s.controls,"截断到几项",[[1,"保留 5"],[2,"保留 5 和 1"]],count,v=>{count=v;draw()});
  function draw(){
    const kept=count===1?25:26;
    showTable(s,["量","完整表示","截断结果"],[
      ["矩阵","[[5,0],[0,1]]",count===1?"[[5,0],[0,0]]":"[[5,0],[0,1]]"],
      ["奇异值","5、1",count===1?"5":"5、1"],
      ["能量","5²+1² = 26",kept]
    ]);
    explain(s,"正交奇异成分的能量由奇异值的平方给出。对于中心化矩阵，PCA 方差特征值为 σ²/(n−1)。",
      [["保留比",kept+"/26"],["保留能量",f(kept/26*100,2)+"%"],["舍弃平方误差",26-kept]]);
  }
  draw();
}
