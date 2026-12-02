import {E,buttonExt,chooseExt,rangeExt,svgExt,txtExt,lineExt,rectExt,fmtExt,paletteExt as C} from "../full-lecture/core.js";
import {lessonScene,tiles,explain,go} from "./scene.js";

export function decisionTree(host) {
  const s=lessonScene(host,"跟踪原课件的两层规则");
  let high=false,location=false;
  chooseExt(s.controls,"金额超过阈值？",[[false,"金额未超过"],[true,"金额已超过"]],high,v=>{high=v;draw()});
  chooseExt(s.controls,"交易地点异常？",[[false,"地点未异常"],[true,"地点异常"]],location,v=>{location=v;draw()});
  function draw(){
    const left=!high,right=high&&location,center=high&&!location;
    const edges=[
      [310,65,120,149,left,"否"],[310,65,454,149,high,"是"],
      [454,189,337,252,center,"否"],[454,189,541,252,right,"是"]
    ];
    let art="";
    for(const [x,y,u,v,on,label] of edges){
      art+=lineExt(x,y,u,v,on?C.blue:C.gray,on?'stroke-width="3"':'stroke-dasharray="4 3"')
        +txtExt((x+u)/2,(y+v)/2-12,label,'font-size="14"');
    }
    for(const [x,y,w,label,on] of [[310,42,218,"金额超过阈值？",true],[120,168,163,"常规检查",left],[454,168,175,"地点异常？",high],[337,271,132,"常规检查",center],[541,271,132,"进一步核查",right]]){
      art+=rectExt(x-w/2,y-19,w,38,on?"#e2efff":"#f3f6f9",`rx="5" stroke="${on?C.blue:"#bac9d7"}"`)
        +txtExt(x,y+5,label,'font-size="16" font-weight="700"');
    }
    s.graphic.innerHTML=svgExt(art,"0 0 620 302","交易核查决策树，蓝色为当前走过的路径");
    explain(s,!high?"金额未超过阈值，直接进入常规检查。地点条件在这一路径上没有被使用。"
      :right?"两个条件均成立，进入进一步核查。这个教学规则只安排检查步骤。":"金额超过阈值，但地点条件未触发，进入常规检查。",
      [["当前处理",right?"进一步核查":"常规检查"]]);
  }
  draw();
}

const imageSize=23;
const imageTypes=["近圆形","细长形","不规则"];
function sampleImage(kind,x,y) {
  const u=.9*x+.44*y,v=-.44*x+.9*y;
  if(kind===0)return Math.exp(-(x*x+y*y)*9);
  if(kind===1)return Math.exp(-u*u*3-v*v*29);
  const spots=[[-.30,.12,.9,.21],[.30,-.21,.7,.31],[.39,.36,.48,.16]];
  return Math.min(1,spots.reduce((total,[a,b,weight,width])=>
    total+weight*Math.exp(-((x-a)**2+(y-b)**2)/width**2),0));
}
const maps=imageTypes.map((_,kind)=>Array.from({length:imageSize**2},(_,i)=>{
  const x=i%imageSize,y=Math.floor(i/imageSize);
  return {x,y,value:sampleImage(kind,x/(imageSize-1)*2-1,y/(imageSize-1)*2-1)};
}));
const heatColors=["#152854","#25497c","#256d9f","#2d97b0","#63bdd0","#acd7c5","#edce77","#f68c4a","#e15139"];

export function astronomy(host) {
  const s=lessonScene(host,"合成亮度图 · 从图像提取特征");
  let chosen=0,threshold=.45;
  chooseExt(s.controls,"当前图像",imageTypes,imageTypes[chosen],v=>{chosen=imageTypes.indexOf(v);draw()});
  rangeExt(s.controls,"亮区阈值",.2,.8,.05,threshold,v=>{threshold=v;draw()});
  function draw(){
    const art=maps.map((pixels,j)=>{
      const offset=23+j*213,unit=7;
      let fig=rectExt(offset-4,13,imageSize*unit+8,imageSize*unit+8,j===chosen?"#cde5ff":"#e5ebf1",'rx="5"');
      fig+=pixels.map(({x,y,value})=>rectExt(offset+x*unit,17+y*unit,unit,unit,
        heatColors[Math.min(heatColors.length-1,Math.floor(value*heatColors.length))],
        j===chosen&&value>=threshold?'stroke="white" stroke-width=".35"':"")).join("");
      return fig+txtExt(offset+imageSize*unit/2,imageSize*unit+41,imageTypes[j],'font-size="17" font-weight="700"');
    }).join("");
    s.graphic.innerHTML=svgExt(art,"0 0 635 224","三个合成亮度图，选中的图以白线标出高于阈值的像素");
    const above=maps[chosen].filter(p=>p.value>=threshold);
    const span=axis=>Math.max(...above.map(p=>p[axis]))-Math.min(...above.map(p=>p[axis]))+1;
    explain(s,"颜色表示模拟亮度，白线标出当前图中达到阈值的像素。可把形状和亮区范围变成可比较的数字。",
      [["亮区占比",fmtExt(above.length/imageSize**2*100,1)+"%"],["亮区宽 × 高",span("x")+" × "+span("y")+" 个像素"]]);
  }
  draw();
}

export function foundations(host) {
  const s=lessonScene(host,"同一个分析问题，三类知识共同参与");
  const rows=[
    ["数据管理","存放、检索、核对记录","整理资料及试学记录，检查缺失与重复。"],
    ["统计与机器学习","从记录中找规律","用已有反馈建立候选排序，比较不同方法。"],
    ["领域知识","判断结果能否解决问题","和教师、学生核对难度与真实试学效果。"]
  ];
  let i=0;
  chooseExt(s.controls,"看一个组成部分",rows.map(r=>r[0]),rows[0][0],v=>{i=rows.findIndex(r=>r[0]===v);draw()});
  buttonExt(s.controls,"回到三问框架 ↗",()=>go(24));
  function draw(){
    tiles(s.graphic,rows.map(([title,role])=>[title,role]),{active:i});
    explain(s,"以聚类资料推荐为例，"+rows[i][2]);
  }
  draw();
}
