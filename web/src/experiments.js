import {mountDuckStory,mountAmazonStory,mountKnnStory,mountMetricStory,mountTrainingStory} from "./lesson-motion.js";
import {enhanceTeachingMaterials} from "./teaching-materials.js";
import {closeControlMenu,initExperimentControls,syncRange,pressControl} from "./controls.js";
const $=id=>document.getElementById(id), A="#1677bd",B="#e69a17",G="#087f74",R="#c94747", S=(n,d=2)=>Number(n).toFixed(d), fmt=n=>n.toLocaleString("zh-CN"), star=(x,y)=>Array.from({length:10},(_,i)=>{let a=(i*36-90)*Math.PI/180,r=i%2?5:12;return (x+r*Math.cos(a))+","+(y+r*Math.sin(a))}).join(" ");
const rows=(heads,data)=>"<table><thead><tr>"+heads.map(x=>"<th>"+x+"</th>").join("")+"</tr></thead><tbody>"+data.map(r=>"<tr>"+r.map(x=>"<td>"+x+"</td>").join("")+"</tr>").join("")+"</tbody></table>";
const stat=(t,v,c="")=>'<div class="stat"><small>'+t+'</small><strong class="'+c+'">'+v+'</strong></div>';
const result=(...x)=>'<div class="result">'+x.join("")+'</div>';
const svg=(s,w=400,h=250)=>'<svg viewBox="0 0 '+w+' '+h+'" role="img">'+s+'</svg>';
const circle=(x,y,r,c,extra="")=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" '+extra+'/>';
const txt=(x,y,s,c="#162536",size=13)=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" font-size="'+size+'" text-anchor="middle">'+s+'</text>';
const line=(x,y,u,v,c="#94a3b8",extra="")=>'<line x1="'+x+'" y1="'+y+'" x2="'+u+'" y2="'+v+'" stroke="'+c+'" stroke-width="2" '+extra+'/>';
const range=(id,min,max,step,value,label)=>'<div class="sliderrow"><label for="'+id+'">'+label+'</label><input id="'+id+'" type="range" min="'+min+'" max="'+max+'" step="'+step+'" value="'+value+'"><output id="'+id+'out">'+value+'</output></div>';
const btn=(id,s)=>'<button id="'+id+'">'+s+'</button>';
function bind(id,fn){const el=$(id);el.addEventListener(el.tagName==="SELECT"||el.type==="checkbox"?"change":"input",()=>{syncRange(el);fn()})}function click(id,fn){$(id).addEventListener("click",fn)}
function val(id){return +$(id).value}
function out(id,n){$(id+"out").textContent=n;syncRange($(id))}
function drawFlow(items){return '<div class="flow">'+items.map((x,i)=>(i?"<span>→</span>":"")+"<b>"+x+"</b>").join("")+"</div>"}
function chartBars(data){return data.map(([n,v,t])=>'<div>'+n+' <b style="float:right">'+t+'</b></div><div class="bar"><i style="width:'+Math.min(100,v)+'%"></i></div>').join("")}
function coords(el,e,w=400,h=250){let x,y;if(el instanceof SVGSVGElement&&el.getScreenCTM()){const pt=new DOMPoint(e.clientX,e.clientY).matrixTransform(el.getScreenCTM().inverse());x=pt.x;y=pt.y}else{const r=el.getBoundingClientRect();x=(e.clientX-r.left)*w/r.width;y=(e.clientY-r.top)*h/r.height}return [Math.max(5,Math.min(w-5,x)),Math.max(5,Math.min(h-5,y))]}
function knn(pts,q,k,metric="l2",weighted=false){let ns=pts.map((p,i)=>({p,i,d:metric==="l1"?Math.abs(p[0]-q[0])+Math.abs(p[1]-q[1]):Math.hypot(p[0]-q[0],p[1]-q[1])})).sort((a,b)=>a.d-b.d||a.i-b.i).slice(0,k), counts=[0,0],scores=[0,0];ns.forEach(o=>{counts[o.p[2]]++;scores[o.p[2]]+=weighted?1/(o.d*o.d+0.001):1});return {ns,counts,scores,cls:Math.abs(scores[0]-scores[1])<1e-9?-1:scores[0]>scores[1]?0:1}}
const base=[[60,69,0],[120,65,0],[168,56,0],[150,117,0],[100,143,0],[221,119,1],[196,157,1],[280,180,1],[350,140,1],[350,220,1]];
function knnLab(el,page){return mountKnnStory(el,page,base,knn)}
function metricLab(el){return mountMetricStory(el)}
function cosineLab(el){let bit=x=>'<div class="bits">'+x.map(v=>'<span class="'+(v?"one":"")+'">'+v+'</span>').join("")+'</div>';el.innerHTML='<b>两组词项向量</b>'+bit([1,1,1,1,1,1,1,1,1,1,1,0])+bit([0,1,1,1,1,1,1,1,1,1,1,1])+'<div class="caption">L2=√2；cos=10/11</div>'+bit([0,0,0,0,0,0,0,0,0,0,0,1])+bit([1,0,0,0,0,0,0,0,0,0,0,0])+'<div class="caption">L2=√2；cos=0</div>'+range("scale",1,3,.1,2,"向量 B 长度")+ '<div id="plot"></div><div id="res"></div>';function draw(){let a=val("scale");out("scale",S(a,1));$("plot").innerHTML=svg(line(35,215,360,215)+line(35,215,35,20)+line(35,215,35+a*85,215-a*55,B,'stroke-dasharray="7 4"')+line(35,215,120,160,A)+circle(120,160,5,A)+circle(35+a*85,215-a*55,5,B)+txt(120,180,"A",A)+txt(35+a*85,200-a*55,"B",B));$("res").innerHTML=result(stat("L2（A 为单位向量）",S(a-1)),stat("余弦相似度","1.00","good"))}bind("scale",draw);draw()}
const boundaryBase=[[45,190,0],[80,202,0],[90,158,0],[118,181,0],[140,157,0],[171,198,0],[183,141,0],[212,180,0],[292,77,0],[220,103,1],[265,95,1],[240,63,1],[286,41,1],[320,54,1],[342,90,1],[355,28,1],[190,75,1],[313,112,1]];
function areaLab(el){
 const colors=["#f8d9d5","#d4e5fa"];
 let pts=boundaryBase.map(p=>[...p]);
 el.innerHTML=range("k",1,9,2,1,"邻居数 K")
  +'<div class="controls"><select id="label" aria-label="添加样本类别"><option value="0">添加红点</option><option value="1">添加蓝点</option></select></div>'
  +'<canvas id="canvas" width="400" height="250" aria-label="可交互的决策区域"></canvas>'
  +'<div class="controls">'+btn("reset","重置")+'</div><p class="caption">点击加入所选类别样本。K 改变时重新计算整个分类区域。</p>';
 const canvas=$("canvas"),ctx=canvas.getContext("2d");
 function draw(){
  const k=val("k");out("k",k);
  for(let y=0;y<250;y+=5)for(let x=0;x<400;x+=5){
   const cls=knn(pts,[x,y],k).cls;
   ctx.fillStyle=cls<0?"#eee":colors[cls];
   ctx.fillRect(x,y,5,5);
  }
  pts.forEach(([x,y,c])=>{ctx.beginPath();ctx.arc(x,y,5,0,2*Math.PI);ctx.fillStyle=c?A:R;ctx.fill();ctx.strokeStyle="#fff";ctx.stroke()});
  ctx.beginPath();ctx.arc(292,77,10,0,2*Math.PI);ctx.strokeStyle=R;ctx.stroke();
 }
 canvas.addEventListener("pointerdown",e=>{pts.push([...coords(canvas,e),val("label")]);draw()});
 click("reset",()=>{pts=boundaryBase.map(p=>[...p]);draw()});
 bind("k",draw);
 draw();
}
function voronoiLab(el){
 const initial=[[65,48],[176,45],[290,82],[85,180],[200,150],[335,215]];
 const colors=["#a4d5f5","#ffe0a3","#b4e7d2","#d8c6ef","#f6c3d6","#b5e7ed","#c5d9a3","#c4c5e3"];
 let sites=initial.slice(),query=[145,87],addMode=false;
 el.innerHTML='<div id="plot"></div><div class="controls">'+btn("queryHere","查询位置")+btn("addSite","新增站点")+btn("reset","重置")+'</div>'
  +range("qx",5,395,1,query[0],"位置 x")+range("qy",5,245,1,query[1],"位置 y")
  +'<div id="res" aria-live="polite"></div><p class="caption">模拟地图。选中“查询位置”或“新增站点”后点击画布，按直线距离判断服务范围。</p>';
 const plot=$("plot");
 function cell(site){
  let polygon=[[0,0],[400,0],[400,250],[0,250]];
  for(const other of sites){
   if(other===site)continue;
   const nearer=([x,y])=>((other[0]-site[0])*(2*x-site[0]-other[0])+(other[1]-site[1])*(2*y-site[1]-other[1]));
   const next=[];
   polygon.forEach((p,j)=>{
    const q=polygon[(j+1)%polygon.length],a=nearer(p),b=nearer(q);
    if(a<=0)next.push(p);
    if((a<0&&b>0)||(a>0&&b<0)){
     const t=a/(a-b);
     next.push([p[0]+t*(q[0]-p[0]),p[1]+t*(q[1]-p[1])]);
    }
   });
   polygon=next;
  }
  return polygon.map(p=>p.join(",")).join(" ");
 }
 function draw(){
  const [x,y]=query;
  const neighbors=sites.map(([u,v],i)=>({i,d:Math.hypot(x-u,y-v)})).sort((a,b)=>a.d-b.d);
  const nearest=neighbors.filter(p=>Math.abs(p.d-neighbors[0].d)<1e-7);
  const highlight=new Set(nearest.map(p=>p.i));
  let art=sites.map((site,j)=>'<polygon points="'+cell(site)+'" fill="'+colors[j%colors.length]+'" fill-opacity="'+(highlight.has(j)?1:.57)+'" stroke="#657c91" stroke-width="1"/>').join("");
  sites.forEach(([u,v],j)=>{
   if(highlight.has(j))art+=line(x,y,u,v,"var(--ui-accent)",'stroke-dasharray="4 3"');
   art+=circle(u,v,7,highlight.has(j)?"var(--ui-accent)":"#233b4b",'stroke="white" stroke-width="2"')+txt(u,v<24?v+19:v-11,j+1);
  });
  art+=circle(x,y,6,"white",'stroke="#071f2b" stroke-width="2.5"');
  plot.innerHTML=svg(art).replace('role="img"','role="img" aria-label="站点的泰森多边形及查询位置"');
  out("qx",x);out("qy",y);
  pressControl($("queryHere"),!addMode);pressControl($("addSite"),addMode);
  $("res").innerHTML=result(stat("最近站点",nearest.map(v=>v.i+1).join(" / "),"good"),stat("距离",S(nearest[0].d,1)));
 }
 plot.addEventListener("pointerdown",e=>{
  const point=coords(plot.querySelector("svg"),e).map(Math.round);
  if(addMode&&!sites.some(([x,y])=>x===point[0]&&y===point[1]))sites.push(point);
  if(!addMode){query=point;$("qx").value=query[0];$("qy").value=query[1]}
  draw();
 });
 click("queryHere",()=>{addMode=false;draw()});
 click("addSite",()=>{addMode=true;draw()});
 click("reset",()=>{sites=initial.slice();query=[145,87];$("qx").value=query[0];$("qy").value=query[1];addMode=false;draw()});
 for(const id of ["qx","qy"])bind(id,()=>{query=[val("qx"),val("qy")];draw()});
 draw();
}
function unitLab(el){el.innerHTML='<div class="controls">'+btn("m","米 (m)")+btn("cm","厘米 (cm)")+'</div><div id="res"></div>';let f=1;function draw(){let da=Math.hypot(.01*f,10),db=Math.hypot(.15*f,1);$("res").innerHTML=rows(["对象","身高","体重 kg","距离"],[["X",S(1.7*f,f===1?2:0),65,0],["A",S(1.71*f,f===1?2:0),75,S(da,3)],["B",S(1.85*f,f===1?2:0),66,S(db,3)]])+result(stat("最近邻",da<db?"A":"B","good"))+chartBars([["A",da/Math.max(da,db)*100,S(da)],["B",db/Math.max(da,db)*100,S(db)]]);pressControl($("m"),f===1);pressControl($("cm"),f===100)}click("m",()=>{f=1;draw()});click("cm",()=>{f=100;draw()});draw()}
function duplicateLab(el){el.innerHTML=range("dup",0,10,1,0,"额外复制特征 1")+ '<div id="res"></div><hr style="border:0;border-top:1px solid #dce4e9;margin:20px 0">'+range("dim",1,1000,1,10,"空间维度 d")+'<div id="dimres"></div>';function draw(){let n=val("dup"),d=val("dim"),a=Math.sqrt(10+n),b=Math.sqrt(9+9*n);out("dup",n);out("dim",d);$("res").innerHTML=rows(["对象","原始特征","新距离"],[["A","(1,3)",S(a,3)],["B","(3,0)",S(b,3)]])+result(stat("最近邻",a<b?"A":"B","good"));let p=Math.pow(.1,1/d)*100;$("dimres").innerHTML=chartBars([["取 10% 体积所需的单维边长",p,S(p,2)+"%"]])+'<div class="math">r = 0.1^(1/d)</div><div class="caption">均匀分布、单位超立方体的理想化模型。</div>'}bind("dup",draw);bind("dim",draw);draw()}
function searchLab(el){el.innerHTML=range("exp",3,9,1,8,"样本数 10^n")+'<div class="controls"><span class="ui-select-field"><span class="ui-field-label">向量维度</span><select id="d" aria-label="向量维度">'+[128,768,1024,1536].map(x=>'<option '+(x===1024?"selected":"")+'>'+x+'</option>').join("")+'</select></span></div><div id="res"></div><h2 style="margin-top:20px">搜索策略示意</h2><div class="controls">'+["暴力","KD-Tree","LSH","IVF-PQ","HNSW"].map((s,i)=>btn("s"+i,s)).join("")+'</div><div id="index"></div>';function draw(){let n=10**val("exp"),d=val("d");out("exp",val("exp"));$("res").innerHTML=result(stat("分量比较数",fmt(n*d)),stat("Float32 存储 GB",S(n*d*4/1e9,3)))}bind("exp",draw);bind("d",draw);let captions=["逐个比较所有向量，获得精确邻居。","递归划分空间，低维剪枝通常更有效。","相似对象更可能落入同一哈希桶。","先找近邻簇，再搜索候选；PQ 压缩向量。","在分层图中由粗到细导航。"];function index(i){let ps=[[55,55],[120,37],[180,70],[255,48],[340,68],[75,143],[145,160],[215,133],[295,172],[345,210],[115,220],[245,220]],s="";if(i===0)ps.forEach(p=>s+=line(200,115,...p,"#bcc8ce"));if(i===1)s+=line(200,5,200,245,A)+line(5,115,395,115,A)+line(100,5,100,115,A)+line(300,115,300,245,A);if(i===2||i===3)[[95,80],[295,80],[180,195]].forEach((p,j)=>s+=circle(...p,77,[A,B,G][j],'opacity=".12"'));if(i===4){ps.forEach((p,j)=>{if(j)s+=line(...ps[j-1],...p,"#9baab3");if(j>2)s+=line(...ps[j-3],...p,"#c6d1d7")});[0,2,7,8].forEach((v,j,a)=>{if(j)s+=line(...ps[a[j-1]],...ps[v],"var(--ui-accent)")})}ps.forEach(p=>s+=circle(...p,5,"#617483"));s+=circle(200,115,8,R);$("index").innerHTML=svg(s)+'<p class="caption">'+captions[i]+'（结构示意，并非索引性能实测）</p>';for(let j=0;j<5;j++)pressControl($("s"+j),i===j)}for(let i=0;i<5;i++)click("s"+i,()=>index(i));draw();index(0)}
function neuralLab(el,mode){
const isBlack=mode==="blackbox",mutable=mode==="weights",isUpdate=mode==="update";
const inputNames=["技术","市场","团队"];
const x=mutable?[1,0,0]:[1,0,1],startW=[.1,.1,.1],startB=-.3,truth=1,seen=new Set();
let w=mutable?[.6,.2,.2]:[.3,.3,.3],b=mutable?-.5:-.4,eta=.1,done=false,revealed=false;
const score=(weights,bias)=>weights.reduce((value,weight,j)=>value+weight*x[j],bias);
const predict=value=>value>=-1e-10?1:-1;
const updateError=truth-predict(score(startW,startB));
el.innerHTML=(isUpdate?range("eta",0,.3,.01,.1,"学习率 η")+'<div class="controls">'+btn("learn","执行一次更新")+btn("reset","重置")+'</div>':'<div class="controls">'+inputNames.map((s,i)=>btn("x"+i,s)).join("")+(isBlack?btn("revealTruth","揭示完整真值表"):"")+'</div>')+(mutable?range("w0",0,1,.05,.6,"技术权重")+range("w1",0,1,.05,.2,"市场权重")+range("w2",0,1,.05,.2,"团队权重")+range("t",0,1,.05,.5,"决策阈值"):"")+'<div id="plot"></div><div id="res"></div>';
function draw(animate=false){if(mutable){w=[val("w0"),val("w1"),val("w2")];b=-val("t");["w0","w1","w2","t"].forEach(id=>out(id,S(val(id))))}if(isUpdate){eta=val("eta");out("eta",S(eta));const delta=done?eta*updateError:0;w=startW.map((v,j)=>v+delta*x[j]);b=startB+delta;$("learn").disabled=done}const z=score(w,b),pred=predict(z);let s="";x.forEach((v,i)=>{let y=40+i*82;s+=line(53,y,186,122,v?A:"#bbc8ce",animate&&v?'class="motion-edge" pathLength="1" style="--delay:'+(i*85)+'ms"':"")+circle(34,y,18,v?A:"#a0aeb8")+txt(34,y+5,v,"white",16);if(!isBlack)s+=txt(115,y+(i===0?20:i===2?-12:-10),S(w[i]),"#162536")});s+=isBlack?'<rect x="170" y="85" width="94" height="74" rx="9" fill="#263746"/>'+txt(217,128,"BLACK BOX","white"):circle(205,122,30,"#263746")+txt(205,131,"Σ","white",27)+line(205,220,205,152)+txt(205,240,"b = "+S(b));s+=line(isBlack?264:235,122,326,122,G,animate?'class="motion-edge" pathLength="1" style="--delay:220ms"':"")+circle(350,122,24,pred===1?G:R,animate?'class="neuron-result"':"")+txt(350,128,pred===1?"+1":"−1","white",17);if(!isBlack)s+=txt(280,108,S(z));$("plot").innerHTML=svg(s);$("res").innerHTML=result(...(isBlack?[]:[stat("加权得分 z",S(z))]),stat("预测",pred===1?"+1":"−1",pred===1?"good":"bad"),...(isUpdate?[stat("真实标签","+1"),stat("更新所用误差",updateError)]:[]))+(isUpdate?rows(["参数","更新前","当前"],[["w₁","0.10",S(w[0])],["w₂","0.10",S(w[1])],["w₃","0.10",S(w[2])],["b","−0.30",S(b)]]):"");if(!isUpdate)x.forEach((v,i)=>{$("x"+i).textContent=inputNames[i]+" = "+v;pressControl($("x"+i),!!v)});seen.add(x.join(""));
const plot=$("plot");
requestAnimationFrame(()=>{
 if(!plot?.isConnected)return;
 el.querySelectorAll(".source-table tbody tr").forEach(tr=>{
  const values=Array.from(tr.cells).slice(0,3).map(td=>td.textContent),key=values.join("");
  tr.classList.toggle("current-truth-row",values.length===3&&key===x.join(""));
  const output=tr.querySelector("[data-truth]");
  if(isBlack&&output)output.textContent=revealed||seen.has(key)?output.dataset.truth:"?";
 });
});
}
if(isUpdate){
 bind("eta",()=>{done=false;draw()});
 click("learn",()=>{done=true;draw(true)});
 click("reset",()=>{done=false;draw()});
}else{
 for(let i=0;i<3;i++)click("x"+i,()=>{x[i]=1-x[i];draw(true)});
 if(isBlack)click("revealTruth",()=>{revealed=true;$("revealTruth").disabled=true;draw()});
 if(mutable)["w0","w1","w2","t"].forEach(id=>bind(id,()=>draw()));
}
draw();
}
function trainLab(el){return mountTrainingStory(el)}
function signLab(el){el.innerHTML=range("score",0,100,1,59,"考试成绩")+'<div id="plot"></div><div id="res"></div>';function draw(){let v=val("score"),x=30+v*3.4,y=v>=60?65:180;out("score",v);$("plot").innerHTML=svg(line(30,122,370,122)+line(234,20,234,220)+line(30,180,234,180,B)+line(234,65,370,65,G)+circle(234,180,4,"white",'stroke="'+B+'"')+circle(234,65,4,G)+line(x,122,x,y,"#64748b",'stroke-dasharray="4 3"')+circle(x,y,7,v>=60?G:B)+txt(30,200,"0")+txt(234,239,"60")+txt(370,200,"100")+txt(17,69,"+1")+txt(17,184,"−1"));$("res").innerHTML=result(stat("得分",v),stat("判定",v>=60?"及格":"不及格",v>=60?"good":"bad"))}bind("score",draw);draw()}
function amazonLab(el){return mountAmazonStory(el)}
function duckLab(el){return mountDuckStory(el)}
function missingLab(el){el.innerHTML=rows(["用户","科幻","悬疑","爱情","纪录片"],[["目标",5,4,1,5],["A",5,"—","—","—"],["B",4,4,2,5]])+range("min",1,4,1,1,"最少共同属性")+'<div id="res"></div>';function draw(){let n=val("min");out("min",n);$("res").innerHTML=result(stat("A 距离 / 依据",n===1?"0 / 1项":"不满足"),stat("B 距离 / 依据","1.414 / 4项"),stat("候选最近邻",n===1?"A":"B","good"))+'<p class="caption">最少共同属性是一种工程筛选规则，不是唯一正确的缺失值处理方案。</p>'}bind("min",draw);draw()}
function renderRawExperiment(type,arg,page){let e=$("experiment");if(type==="knn")return knnLab(e,page);if(type==="metric")return metricLab(e);if(type==="cosine")return cosineLab(e);if(type==="boundary")return areaLab(e);if(type==="voronoi")return voronoiLab(e);if(type==="units")return unitLab(e);if(type==="duplicate")return duplicateLab(e);if(type==="search")return searchLab(e);if(["blackbox","neuron","weights","update"].includes(type))return neuralLab(e,type);if(type==="train")return trainLab(e);if(type==="sign")return signLab(e);if(type==="amazon")return amazonLab(e);if(type==="duck")return duckLab(e);if(type==="missing")return missingLab(e);if(type==="flow"){e.innerHTML=drawFlow(arg.split("|"));return}if(type==="memory"){e.innerHTML="<h2>基于实例的记忆</h2>"+drawFlow(["历史样本","等待查询","检索并投票"])+"<h2>参数化知识</h2>"+drawFlow(["历史数据","拟合参数","前向预测"])+'<p class="caption">延伸阅读：<a href="https://arxiv.org/abs/1911.00172" target="_blank" rel="noopener">kNN-LM (ICLR 2020)</a> · <a href="https://arxiv.org/abs/2005.11401" target="_blank" rel="noopener">RAG (NeurIPS 2020)</a></p>';return}if(type==="overview"){e.innerHTML=rows(["方法","判断机制"],[["决策树","规则分支"],["KNN","相似实例"],["ANN","学习特征与映射"],["SVM","最大间隔"],["贝叶斯","证据更新概率"],["集成","组合判断"],["类不平衡与评估","关注错误代价"]]);return}if(type==="bias"){e.innerHTML='<div class="math">w·x + b = [b,w] · [1,x]</div>'+rows(["形式","代入","结果"],[["分开计算","0.3×1+0.3×0+0.3×1−0.4","0.2"],["扩展点积","−0.4×1+0.3×1+0.3×0+0.3×1","0.2"]]);return}if(type==="code"){e.innerHTML='<pre>import numpy as np\nfrom collections import Counter\n\ndef knn(X, y, x, k=3):\n    d = np.linalg.norm(X - x, axis=1)\n    ix = np.argsort(d)[:k]\n    return Counter(y[ix]).most_common(1)[0][0]</pre>'+drawFlow(["距离","排序","投票"]);return}if(type==="torch"){e.innerHTML='<div class="math">z = wᵀx + b</div><pre>import torch\nfrom torch import nn\nlayer = nn.Linear(3, 1)\nz = layer(torch.tensor([1., 0., 1.]))\ny = torch.where(z >= 0, 1, -1)\nprint(layer.weight, layer.bias)</pre><p class="caption">本页代码供教师现场运行，网页不内置 Python 解释器。</p><a href="https://doi.org/10.1037/h0042519" target="_blank" rel="noopener">Rosenblatt 1958 感知机论文 ↗</a>';return}}

function arrangeExperiment(type){
  const el=$("experiment");if(!el)return;
  el.dataset.lab=type;
  el.classList.remove("lab-wide");
  const nodes=Array.from(el.childNodes),body=document.createElement("div");
  body.className="lab-body";
  const layout=(left,right,balanced=false)=>{
    const row=document.createElement("div");row.className="lab-layout"+(balanced?" balanced":"");
    const visual=document.createElement("div");visual.className="lab-visual";
    const controls=document.createElement("div");controls.className="lab-controls";
    left.forEach(n=>visual.appendChild(n));right.forEach(n=>controls.appendChild(n));row.append(visual,controls);body.appendChild(row);
  };
  const plot=el.querySelector("#plot")||el.querySelector("canvas");
  if(["knn","metric","boundary","voronoi","blackbox","neuron","weights","update","sign"].includes(type)&&plot){
    layout([plot],nodes.filter(n=>n!==plot));
  }else if(type==="cosine"&&plot){
    const first=nodes.findIndex(n=>n.nodeType===1&&n.classList.contains("sliderrow"));
    layout(nodes.slice(0,first),nodes.slice(first),true);
  }else if(type==="search"){
    const first=nodes.findIndex(n=>n.nodeType===1&&n.tagName==="H2");
    layout(nodes.slice(0,first),nodes.slice(first),true);
  }else if(type==="duplicate"){
    const split=nodes.findIndex(n=>n.nodeType===1&&n.tagName==="HR");
    layout(nodes.slice(0,split),nodes.slice(split+1),true);
    if(split>=0)nodes[split].remove();
  }else if(type==="train"){
    const data=el.querySelector("#data");layout(nodes.filter(n=>n!==data),[data],true);
  }else if(type==="missing"){
    const table=el.querySelector("table");layout([table],nodes.filter(n=>n!==table),true);
  }else{
    nodes.forEach(n=>body.appendChild(n));
  }
  el.appendChild(body);
}
export function renderExperiment(type,arg,page){closeControlMenu(false);const dispose=renderRawExperiment(type,arg,page);arrangeExperiment(type);initExperimentControls($("experiment"));enhanceTeachingMaterials($("experiment"),page);return dispose}
