// Interactive lecture scenes: teacher-controlled discovery, truthful computations,
// and visual feedback. Shared by the React and standalone editions.
import {syncRange,pressControl} from "./controls.js";

function stepper(host,labels,render){
  let step=0,timer=null;
  const bar=document.createElement("div");
  bar.className="scene-stepper";bar.setAttribute("role","group");bar.setAttribute("aria-label","教学演示进度");
  bar.innerHTML='<div class="scene-steps"></div><div class="scene-nav"><button type="button" data-scene="prev" title="上一步" aria-label="上一步">‹</button><button type="button" data-scene="next">下一步 →</button><button type="button" data-scene="play">▶ 播放</button><button type="button" data-scene="reset" title="从头演示" aria-label="从头演示">↺</button><span class="scene-counter"></span></div>';
  host.append(bar);
  const q=s=>bar.querySelector(s);
  const chips=labels.map((label,i)=>{
    const b=document.createElement("button");b.type="button";b.className="scene-step";b.textContent=(i+1)+" · "+label;b.addEventListener("click",()=>set(i));q(".scene-steps").append(b);return b;
  });
  function stop(){if(timer)clearInterval(timer);timer=null;q('[data-scene="play"]').textContent="▶ 播放"}
  function update(previous=step){
    bar.dataset.step=step;
    chips.forEach((c,i)=>{c.classList.toggle("done",i<step);c.classList.toggle("current",i===step);c.setAttribute("aria-current",i===step?"step":"false")});
    q('[data-scene="prev"]').disabled=step===0;
    q('[data-scene="next"]').disabled=step===labels.length-1;
    q(".scene-counter").textContent=(step+1)+" / "+labels.length;
    render(step,step===previous+1);
  }
  function set(n,manual=true){if(manual)stop();const previous=step;step=Math.max(0,Math.min(labels.length-1,n));update(previous)}
  q('[data-scene="prev"]').onclick=()=>set(step-1);
  q('[data-scene="next"]').onclick=()=>set(step+1);
  q('[data-scene="reset"]').onclick=()=>set(0);
  q('[data-scene="play"]').onclick=()=>{
    if(timer){stop();return}
    if(step===labels.length-1)set(0);
    q('[data-scene="play"]').textContent="Ⅱ 暂停";
    timer=setInterval(()=>{
      if(!bar.isConnected||step===labels.length-1){stop();return}
      set(step+1,false);if(step===labels.length-1)stop();
    },1450);
  };
  update();
  return {set,stop,get step(){return step}};
}
const drawAnimals={
  duck:'<path d="M63 97Q31 91 22 66Q49 79 70 73Q89 57 130 67L145 57Q143 32 166 28Q185 24 197 41L221 44Q232 49 217 56L191 59Q187 78 171 86Q159 116 118 122Q79 124 63 97Z" fill="#e6edf0" stroke="#38576b" stroke-width="2.8"/><path d="M143 66Q120 66 93 90Q109 108 145 93" fill="#c4d4de" stroke="#7894a5" stroke-width="2"/><path d="M189 41L224 45Q235 49 217 57L190 58Z" fill="#efae38" stroke="#966b21" stroke-width="2"/><circle cx="180" cy="41" r="3.5" fill="#172333"/><path d="M100 120L100 137L84 142L116 142L107 136L107 120M137 120L139 136L127 141L157 141L145 135L144 116" fill="#eaa03b" stroke="#966b21" stroke-width="2"/>',
  platypus:'<path d="M83 85Q45 60 19 75Q8 93 25 114Q50 137 91 113" fill="#ad7850" stroke="#6d4b37" stroke-width="3"/><path d="M27 82Q50 93 73 109M24 99Q47 110 60 118" stroke="#835a43" stroke-width="2" fill="none"/><ellipse cx="124" cy="88" rx="62" ry="35" fill="#946044" stroke="#5e4335" stroke-width="3"/><path d="M98 111Q78 133 91 140Q109 140 121 126L125 118M149 112Q145 133 162 137Q182 135 180 124L168 113" fill="#795342" stroke="#5e4335" stroke-width="2.5"/><ellipse cx="174" cy="76" rx="34" ry="28" fill="#a97754" stroke="#624637" stroke-width="2.5"/><path d="M192 74Q213 68 236 76Q245 88 228 95Q204 99 184 89Z" fill="#526974" stroke="#324852" stroke-width="3"/><circle cx="180" cy="66" r="4" fill="#162b32"/><circle cx="181" cy="65" r="1" fill="white"/><path d="M105 65l10 -5m3 7l13 -6m3 9l11 -5m-50 22l12 -3m-6 11l13 -3m12 -13l10 -4m4 10l9 -4" stroke="#b68664" stroke-width="2.4" stroke-linecap="round"/><path d="M94 138l-9 3m19 -3l-5 5m64 -8l-4 6m15 -6l2 4" stroke="#5e4335" stroke-width="2"/>',
  otter:'<path d="M80 102Q43 96 20 121Q39 134 73 120L104 107" fill="#94745b" stroke="#5c5141" stroke-width="3"/><ellipse cx="125" cy="95" rx="63" ry="31" fill="#987359" stroke="#5c5141" stroke-width="3"/><ellipse cx="180" cy="63" rx="33" ry="29" fill="#a58264" stroke="#5c5141" stroke-width="3"/><circle cx="157" cy="40" r="9" fill="#8e6d55" stroke="#5c5141" stroke-width="2"/><circle cx="198" cy="41" r="9" fill="#8e6d55" stroke="#5c5141" stroke-width="2"/><ellipse cx="185" cy="76" rx="23" ry="14" fill="#e8d4b8"/><circle cx="199" cy="65" r="4" fill="#252b2c"/><circle cx="175" cy="61" r="4" fill="#252b2c"/><ellipse cx="207" cy="76" rx="8" ry="5" fill="#303738"/><path d="M95 114q-7 16 13 17l16 -13M150 115q-4 17 20 13l10 -16" fill="#785b48" stroke="#5c5141" stroke-width="2.5"/><path d="M210 81l21 7m-21 -11l22 -2m-35 9l-18 8" stroke="#5c5141" stroke-width="1.5"/>',
  rubber:'<path d="M49 96Q45 80 36 74Q54 78 77 74Q97 65 124 79Q138 65 135 46Q141 22 165 25Q188 24 198 44L222 47Q237 54 214 62L196 63Q198 94 173 109Q120 145 65 116Z" fill="#f6cc42" stroke="#b38b22" stroke-width="3"/><path d="M181 45L222 47Q237 54 214 62L196 63Z" fill="#e88a34" stroke="#a85d20" stroke-width="2"/><circle cx="176" cy="43" r="5" fill="#263746"/><path d="M81 89Q95 77 124 83Q121 101 101 107" fill="#f1b92c" stroke="#d9a02e" stroke-width="2"/>'
};
function animal(kind,clue=-1){
  let markers="";
  if(kind==="platypus"){
    const zones=[[212,84,27,17],[164,129,30,17],[125,75,30,19],[77,34,25,16]];
    if(clue>=0&&clue<=3){
      const [cx,cy,rx,ry]=zones[clue];
      if(clue===3)markers+='<g class="clue-pulse"><ellipse cx="70" cy="37" rx="8" ry="11" fill="#f6e9d5" stroke="#ad8f66"/><ellipse cx="86" cy="39" rx="8" ry="11" fill="#f6e9d5" stroke="#ad8f66"/></g>';
      markers+='<ellipse class="clue-ring" cx="'+cx+'" cy="'+cy+'" rx="'+rx+'" ry="'+ry+'" fill="none" stroke="var(--ui-accent)" stroke-width="2.5" stroke-dasharray="5 3"/>';
    }
  }
  return '<svg class="animal-illustration" viewBox="0 0 250 156" aria-hidden="true"><path d="M20 148Q65 143 110 148T220 148" fill="none" stroke="#c6e0e5" stroke-width="2"/>'+drawAnimals[kind]+markers+'</svg>';
}
export function mountDuckStory(el){
  const names=["鸭子","水獭","鸭嘴兽","橡皮鸭"],features=["扁鸭嘴","会游泳","有毛发","会产卵"],vectors=[[1,1,0,1],[0,1,1,0],[1,1,1,1],[1,0,0,0]];
  let guess="",phase=0;
  el.innerHTML='<section class="animal-scene" data-phase="0"><div class="animal-stage"><div class="animal-card mystery"><span class="animal-tag">未知对象 · 测试集</span><div id="mysteryArt" role="img" aria-label="未知动物插图"></div><strong id="mysteryName">它到底是什么？</strong><div id="clueText" class="animal-clue"></div></div><div class="animal-known"><div class="animal-card known">'+animal("duck")+'<strong>鸭子</strong><small>已知样本 · 鸟类</small></div><div class="animal-card known">'+animal("otter")+'<strong>水獭</strong><small>已知样本 · 哺乳动物</small></div></div></div><div class="animal-guess"><span>你的直觉：</span><button type="button" data-guess="鸟类">像鸟类</button><button type="button" data-guess="哺乳动物">像哺乳动物</button><button type="button" data-guess="不确定">还不能判断</button><span id="guessFeedback" aria-live="polite"></span></div><div class="animal-comparison" hidden><div class="animal-feature-tools"><span class="ui-select-field"><span class="ui-field-label">未知对象</span><select id="animal" aria-label="未知对象"><option value="1">鸭嘴兽</option><option value="2">橡皮鸭</option></select></span><span class="feature-prompt">选择用于计算的特征：</span>'+features.map((s,i)=>'<label class="ui-check-field"><input type="checkbox" id="f'+i+'" checked> '+s+'</label>').join("")+'</div><div id="res"></div></div><div id="animalSteps"></div></section>';
  const q=s=>el.querySelector(s),scene=q(".animal-scene"),comparison=q(".animal-comparison");
  function compare(){
    if(phase!==3)return;
    const rubber=q("#animal").value==="2",target=rubber?3:2;
    q("#mysteryArt").innerHTML=animal(rubber?"rubber":"platypus");
    q("#mysteryArt").setAttribute("aria-label",names[target]+"插图");
    q("#mysteryName").textContent=names[target]+(rubber?" · 玩具，不是动物":" · 单孔类哺乳动物");
    const active=features.map((_,i)=>i).filter(i=>q("#f"+i).checked);
    const dist=v=>Math.sqrt(active.reduce((s,j)=>s+(vectors[target][j]-v[j])**2,0));
    const ds=[dist(vectors[0]),dist(vectors[1])];
    const nearest=!active.length?"没有有效特征":ds[0]===ds[1]?"两类等距":ds[0]<ds[1]?"鸭子（鸟类样本）":"水獭（哺乳动物样本）";
    const header=features.map((f,i)=>'<th class="'+(active.includes(i)?"feature-on":"feature-off")+'">'+f+'</th>').join("");
    const rows=[0,1,target].map(i=>'<tr class="'+(i===target?"target-row":"")+'"><td>'+names[i]+'</td>'+vectors[i].map((v,j)=>'<td class="'+(active.includes(j)?"feature-on":"feature-off")+'">'+(v?"✓":"·")+'</td>').join("")+'</tr>').join("");
    q("#res").innerHTML='<div class="animal-result-grid"><table class="animal-feature-table"><thead><tr><th>特征</th>'+header+'</tr></thead><tbody>'+rows+'</tbody></table><div class="animal-distance"><div>到鸭子 <strong>'+(!active.length?"—":ds[0].toFixed(2))+'</strong></div><div>到水獭 <strong>'+(!active.length?"—":ds[1].toFixed(2))+'</strong></div><div class="animal-prediction">最近邻：<b>'+nearest+'</b></div><p class="caption">仅选扁嘴或毛发，判断会改变。相似性不是生物学分类；这里是二值教学模型。</p></div></div>';
  }
  function show(n){
    phase=n;scene.dataset.phase=n;
    q("#mysteryArt").innerHTML=animal("platypus",n===0?0:n===1?2:n===2?3:-1);
    q("#mysteryArt").setAttribute("aria-label",n<2?"未知动物插图":"鸭嘴兽插图");
    q("#mysteryName").textContent=n<2?"它到底是什么？":"鸭嘴兽 · 单孔类哺乳动物";
    q("#clueText").textContent=["线索 1：扁扁的嘴，看起来像鸭子。","线索 2：仔细看，它有毛发，不是羽毛。","线索 3：它会产卵，但仍属于哺乳动物！","已知训练样本与未知测试对象：用选定属性计算邻近度。"][n];
    q(".animal-guess").hidden=n>=3;
    q("#guessFeedback").textContent=guess?(n<2?"已记录猜测："+guess:"你猜的是："+guess+"；真实类别：哺乳动物。"):"先猜一猜，再揭示下一条线索。";
    comparison.hidden=n!==3;
    if(n===3)compare();
  }
  let controller=stepper(q("#animalSteps"),["观察与猜测","揭示毛发","公布身份","比较特征"],show);
  q(".animal-guess").querySelectorAll("[data-guess]").forEach(b=>b.onclick=()=>{guess=b.dataset.guess;q(".animal-guess").querySelectorAll("[data-guess]").forEach(x=>pressControl(x,x===b));if(phase===0)controller.set(1);else show(phase)});
  q("#animal").addEventListener("change",compare);features.forEach((_,i)=>q("#f"+i).addEventListener("change",compare));
  q('[data-scene="reset"]').addEventListener("click",()=>{guess="";q("#animal").value="1";q("#animal").dispatchEvent(new Event("change",{bubbles:true}));q(".animal-guess").querySelectorAll("[data-guess]").forEach(b=>pressControl(b,false));features.forEach((_,i)=>q("#f"+i).checked=true);controller.set(0)});
}
const phoneArt='<rect x="30" y="9" width="52" height="91" rx="9" fill="#263746"/><rect x="34" y="18" width="44" height="68" rx="2" fill="#d6e8f3"/><path d="M35 78L77 28V85H35Z" fill="#8fb5d5"/><path d="M43 18L78 54V25L70 18Z" fill="#efd3a2"/><circle cx="56" cy="92" r="3" fill="#94a3b8"/>';
const productArts=[phoneArt,'<rect x="28" y="9" width="56" height="92" rx="10" fill="#9cbdc0" stroke="#507778" stroke-width="2"/><rect x="34" y="16" width="20" height="26" rx="6" fill="#e8f2f1"/><circle cx="42" cy="24" r="4" fill="#526e70"/><circle cx="48" cy="34" r="4" fill="#526e70"/><path d="M41 73q16 -14 30 0" fill="none" stroke="#6b9394" stroke-width="3"/>','<path d="M32 62V45Q32 17 56 17T80 45V62" fill="none" stroke="#334155" stroke-width="8"/><rect x="24" y="49" width="19" height="36" rx="8" fill="#526c86"/><rect x="69" y="49" width="19" height="36" rx="8" fill="#526c86"/>','<rect x="7" y="17" width="98" height="62" rx="4" fill="#34485a"/><rect x="11" y="21" width="90" height="53" rx="2" fill="#cce1e9"/><path d="M11 67L100 32V74H11Z" fill="#97b8d0"/><path d="M56 80V94M36 95H76" stroke="#34485a" stroke-width="5"/>'];
export function mountAmazonStory(el){
  const M=[[1,1,1,0],[1,1,0,0],[1,1,1,0],[0,0,0,1],[0,0,1,1]],names=["手机","手机壳","耳机","显示器"];
  el.innerHTML='<div class="commerce-scene"><div class="commerce-label"><strong>你刚买了一件商品</strong><span>模拟购买记录 · 非 Amazon 真实页面</span></div><div class="commerce-products">'+names.map((n,i)=>'<button type="button" class="product-tile" data-product="'+i+'"><svg viewBox="0 0 112 110" aria-hidden="true">'+productArts[i]+'</svg><strong>'+n+'</strong></button>').join("")+'</div><div class="controls"><span class="ui-select-field"><span class="ui-field-label">已购买</span><select id="item" aria-label="已购买商品">'+names.map((n,i)=>'<option value="'+i+'">'+n+'</option>').join("")+'</select></span></div><div id="res"></div><p class="caption">根据同一批用户的共购次数排序，不是商品外观或真实 Amazon 推荐算法的完整复现。</p><a href="https://doi.org/10.1109/MIC.2003.1167344" target="_blank" rel="noopener">Amazon 2003 论文 ↗</a></div>';
  const q=s=>el.querySelector(s);
  function draw(){
    const k=+q("#item").value,ds=names.map((n,i)=>[n,M.filter(r=>r[k]&&r[i]).length,i]).filter(r=>r[2]!==k).sort((a,b)=>b[1]-a[1]);
    el.querySelectorAll("[data-product]").forEach(b=>{pressControl(b,+b.dataset.product===k);b.classList.toggle("recommended",ds[0][1]>0&&+b.dataset.product===ds[0][2])});
    const matrix='<table class="commerce-matrix"><thead><tr><th>用户</th>'+names.map((n,i)=>'<th class="'+(i===k?"chosen-product":"")+'">'+n+'</th>').join("")+'</tr></thead><tbody>'+M.map((r,i)=>'<tr class="'+(r[k]?"bought-row":"")+'"><td>'+String.fromCharCode(65+i)+'</td>'+r.map((v,j)=>'<td class="'+(j===k?"chosen-product":"")+'">'+(v?"✓":"·")+'</td>').join("")+'</tr>').join("")+'</tbody></table>';
    q("#res").innerHTML='<div class="commerce-result">'+matrix+'<div class="commerce-rank"><strong>共购推荐排序</strong>'+ds.map(([n,v])=>'<div class="co-purchase"><span>'+n+'</span><div class="co-track"><i style="--value:'+v/5*100+'%"></i></div><b>'+v+' 人</b></div>').join("")+'</div></div>';
  }
  q("#item").addEventListener("change",draw);
  el.querySelectorAll("[data-product]").forEach(b=>b.onclick=()=>{q("#item").value=b.dataset.product;q("#item").dispatchEvent(new Event("change",{bubbles:true}))});
  draw();
}
export function mountKnnStory(el,page,points,knn){
  const initial=page===10?6:3;
  let target=[184,125],guess="",phase=0,drag=false;
  el.innerHTML='<div id="plot"></div><div class="knn-story-controls"><div id="knnSteps"></div><div class="knn-guess"><span>你猜五角星属于：</span><button type="button" data-guess="A">A 类</button><button type="button" data-guess="B">B 类</button><span id="knnGuessFeedback"></span></div><div class="sliderrow"><label for="k">邻居数 K</label><input id="k" type="range" min="1" max="10" step="1" value="'+initial+'"><output id="kout">'+initial+'</output></div><div class="controls"><label class="ui-check-field"><input id="weighted" type="checkbox"> 距离平方反比加权</label><button id="reset" type="button">重置样本</button></div><div id="res" aria-live="polite"></div><p class="caption">拖动五角星；改变 K 或加权方式可直接检验猜想。蓝=A，橙=B。</p></div>';
  const q=s=>el.querySelector(s),holder=q("#plot"),C=["#1677bd","#e69a17"];
  const star=(x,y)=>Array.from({length:10},(_,i)=>{const a=(i*36-90)*Math.PI/180,r=i%2?5:11;return (x+r*Math.cos(a))+","+(y+r*Math.sin(a))}).join(" ");
  function draw(n=phase,animate=false){
    phase=n;const k=+q("#k").value,weighted=q("#weighted").checked,t=knn(points,target,k,"l2",weighted),all=knn(points,target,points.length,"l2",false);
    q("#kout").textContent=k;syncRange(q("#k"));
    const [x,y]=target;
    let s='<path d="M18 12V232H385" fill="none" stroke="#94a3b8"/>';
    for(let i=1;i<8;i++)s+='<path d="M'+(18+i*46)+' 12V232" stroke="#eaf0f4"/>';
    for(let i=1;i<5;i++)s+='<path d="M18 '+(232-i*44)+'H385" stroke="#eaf0f4"/>';
    if(n>=2)s+='<circle '+(animate&&n===2?'class="neighborhood-ring" ':'')+'cx="'+x+'" cy="'+y+'" r="'+t.ns.at(-1).d+'" fill="var(--ui-focus-ring)" stroke="var(--ui-accent)" stroke-width="1.6" stroke-dasharray="5 4"/>';
    if(n>=1){
      const edges=n===1?all.ns:t.ns;
      edges.forEach((o,i)=>{s+='<path class="'+(animate&&n===1?"motion-edge ":"")+(n>=2?"neighbor-edge":"distance-edge")+'" pathLength="1" style="--delay:'+Math.min(i*55,440)+'ms" d="M'+x+' '+y+'L'+o.p[0]+' '+o.p[1]+'" stroke="'+(n>=2?C[o.p[2]]:"#9aafbc")+'" stroke-width="'+(n>=2?2:1.1)+'" fill="none"/>'});
    }
    points.forEach((p,i)=>{
      const rank=t.ns.findIndex(v=>v.i===i);
      s+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="'+(n>=2&&rank>=0?9:6)+'" fill="'+C[p[2]]+'" opacity="'+(n>=2&&rank<0?.35:1)+'" stroke="white" stroke-width="1.2"/>';
      if(n>=2&&rank>=0)s+='<circle '+(animate&&n===2?'class="neighbor-halo" ':'')+'style="--delay:'+rank*65+'ms" cx="'+p[0]+'" cy="'+p[1]+'" r="13" fill="none" stroke="'+C[p[2]]+'" stroke-width="1.3"/><text x="'+p[0]+'" y="'+(p[1]+4)+'" fill="white" font-size="9" font-weight="700" text-anchor="middle">'+(rank+1)+'</text>';
    });
    s+='<polygon points="'+star(x,y)+'" fill="'+(n===3&&t.cls>=0?C[t.cls]:"#263746")+'" stroke="#172333" stroke-width="1.5"/>';
    holder.innerHTML='<svg viewBox="0 0 400 250" aria-label="KNN 邻居选择过程" role="img">'+s+'</svg>';
    q(".knn-guess").hidden=n!==0;
    q("#knnGuessFeedback").textContent=guess?"已选 "+guess+" 类":"";
    let result="";
    if(n===0)result='<p class="story-message">先凭直觉选择类别。模型还没有计算距离。</p>';
    if(n===1)result='<div class="rank-strip">'+all.ns.slice(0,5).map((o,i)=>'<span class="rank-chip" style="--class-color:'+C[o.p[2]]+'">'+(i+1)+' · '+(o.p[2]?"B":"A")+' <b>'+o.d.toFixed(1)+'</b></span>').join("")+'</div><p class="caption">按距离从小到大排序，显示前 5 个样本。</p>';
    if(n===2)result='<div class="rank-strip">'+t.ns.map((o,i)=>'<span class="rank-chip" style="--class-color:'+C[o.p[2]]+'">'+(i+1)+' · '+(o.p[2]?"B":"A")+'</span>').join("")+'</div><p class="caption">圆内选出 '+k+' 个最近邻，下一步进行投票。</p>';
    if(n===3)result='<div class="result motion-result"><div class="stat"><small>A 票数</small><strong class="a">'+t.counts[0]+'</strong></div><div class="stat"><small>B 票数</small><strong class="b">'+t.counts[1]+'</strong></div><div class="stat"><small>预测</small><strong class="'+(t.cls===0?"a":"b")+'">'+(t.cls<0?"平票":t.cls?"B":"A")+'</strong></div></div>'+(weighted?'<p class="caption">加权得分 A='+t.scores[0].toFixed(4)+'，B='+t.scores[1].toFixed(4)+'（分母加 ε 防止除零）</p>':'')+(guess?'<p class="caption">最初猜测：'+guess+'；比较猜测与计算结果。</p>':'');
    q("#res").classList.toggle("animate-knn",animate);
    q("#res").innerHTML=result;
  }
  const controller=stepper(q("#knnSteps"),["先猜","算距离","选邻居","投票"],draw);
  q(".knn-guess").querySelectorAll("[data-guess]").forEach(b=>b.onclick=()=>{guess=b.dataset.guess;controller.set(1)});
  function move(e){const svg=holder.querySelector("svg");if(!svg?.getScreenCTM())return;const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());target=[Math.max(12,Math.min(388,p.x)),Math.max(12,Math.min(238,p.y))];draw()}
  holder.addEventListener("pointerdown",e=>{drag=true;controller.stop();holder.setPointerCapture(e.pointerId);move(e)});
  holder.addEventListener("pointermove",e=>{if(drag)move(e)});
  holder.addEventListener("pointerup",()=>drag=false);holder.addEventListener("pointercancel",()=>drag=false);
  q("#k").addEventListener("input",()=>{controller.stop();draw()});q("#weighted").addEventListener("change",()=>{controller.stop();draw()});
  q("#reset").onclick=()=>{target=[184,125];guess="";q("#k").value=initial;q("#weighted").checked=false;controller.set(0)};
  return controller.stop;
}
export function mountMetricStory(el){
  el.innerHTML='<div class="controls">'+['<button id="l2" type="button">欧氏距离 L2</button>','<button id="l1" type="button">曼哈顿距离 L1</button>','<button id="walkAgain" type="button">↺ 再走一次</button>'].join("")+'</div><div id="plot"></div><div id="res"></div>';
  const q=s=>el.querySelector(s);let metric="l2";
  function draw(animate=false){
    const l1=metric==="l1",route=l1?"M40 220H160V100":"M40 220L160 100";
    let s="";
    for(let i=0;i<9;i++)s+='<path d="M'+(40+i*40)+' 20V220" stroke="#dce7ed"/>';
    for(let i=0;i<6;i++)s+='<path d="M40 '+(220-i*40)+'H360" stroke="#dce7ed"/>';
    for(let i=0;i<8;i++)for(let j=0;j<5;j++)s+='<rect x="'+(44+i*40)+'" y="'+(24+j*40)+'" width="32" height="32" rx="3" fill="#edf3f5"/>';
    s+='<path class="'+(animate?"motion-edge metric-route":"metric-route")+'" pathLength="1" d="'+route+'" fill="none" stroke="#1677bd" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path class="metric-route" d="M40 220H240" fill="none" stroke="#e69a17" stroke-width="3.5" stroke-linecap="round"/>';
    s+='<circle cx="40" cy="220" r="6" fill="#263746"/><circle cx="160" cy="100" r="8" fill="#1677bd"/><circle cx="240" cy="220" r="8" fill="#e69a17"/><text x="40" y="239" text-anchor="middle" fill="#475569" font-size="12">O</text><text x="160" y="87" text-anchor="middle" fill="#1677bd" font-weight="700" font-size="13">A (3,3)</text><text x="240" y="207" text-anchor="middle" fill="#a66b10" font-weight="700" font-size="13">B (5,0)</text>';
    s+=l1?'<text x="100" y="209" text-anchor="middle" fill="#1677bd" font-size="13" font-weight="700">3</text><text x="171" y="158" fill="#1677bd" font-size="13" font-weight="700">3</text>':'<text x="88" y="146" fill="#1677bd" font-size="13" font-weight="700">√18</text>';
    q("#plot").innerHTML='<svg viewBox="0 0 400 250" role="img" aria-label="同一网格中直线和街区路径的比较">'+s+'</svg>';
    q("#res").innerHTML='<div class="metric-equation">'+(l1?"d₁(A) = |3| + |3| = 6":"d₂(A) = √(3² + 3²) = 4.24")+'</div><div class="result motion-result"><div class="stat"><small>A 距离</small><strong class="a">'+(l1?"6.00":"4.24")+'</strong></div><div class="stat"><small>B 距离</small><strong class="b">5.00</strong></div><div class="stat"><small>最近邻</small><strong class="good">'+(l1?"B":"A")+'</strong></div></div><p class="caption">'+(l1?"沿横纵街道行走，A 反而更远。":"沿直线行走，A 更近。")+'</p>';
    pressControl(q("#l1"),l1);pressControl(q("#l2"),!l1);
  }
  q("#l2").onclick=()=>{const changed=metric!=="l2";metric="l2";draw(changed)};q("#l1").onclick=()=>{const changed=metric!=="l1";metric="l1";draw(changed)};q("#walkAgain").onclick=()=>draw(true);draw();
}
export function mountTrainingStory(el){
  const X=Array.from({length:8},(_,i)=>[(i>>2)&1,(i>>1)&1,i&1]),Y=X.map(x=>x.reduce((a,b)=>a+b)>=2?1:-1);
  let w,b,i,epoch,errors,hist,done,last,timer=null,sampleCount=0;
  el.innerHTML='<div class="sliderrow"><label for="eta">学习率 η</label><input id="eta" type="range" min=".01" max=".3" step=".01" value=".1"><output id="etaout">0.10</output></div><div class="controls train-actions"><button id="step">单步</button><button id="epoch">一轮</button><button id="trainPlay">▶ 自动训练</button><button id="run">训练至收敛</button><button id="reset">重置</button></div><div id="res"></div><div id="plot"></div><div id="data"></div>';
  const q=s=>el.querySelector(s),play=q("#trainPlay");
  function stop(){if(timer)clearInterval(timer);timer=null;play.textContent="▶ 自动训练"}
  function score(x,weights=w,bias=b){return weights.reduce((s,v,j)=>s+v*x[j],bias)}
  function predict(x){return score(x)>=-1e-10?1:-1}
  function reset(){stop();w=[0,0,0];b=0;i=0;epoch=0;errors=0;hist=[];last=null;sampleCount=0;done=false;draw()}
  function one(){
    if(done||epoch>=100)return;
    const idx=i,x=X[i],y=Y[i],z0=score(x),pred=predict(x),e=y-pred,old=w.slice(),oldB=b;
    if(e){const eta=+q("#eta").value;w=w.map((v,j)=>v+eta*e*x[j]);b+=eta*e;errors++}
    last={idx,x,y,pred,e,z0,z1:score(x),old,oldB};sampleCount++;
    i++;if(i===8){epoch++;hist.push(errors);done=errors===0;i=0;errors=0}
  }
  function draw(){
    q("#etaout").textContent=(+q("#eta").value).toFixed(2);syncRange(q("#eta"));
    const weights=w.map(v=>v.toFixed(2)).join(" / "),complete=done?"；已收敛。":epoch>=100?"；达到最大轮次。":"";
    const row=last?'<div class="train-trace '+(last.e?"has-error":"correct")+'" data-sample="'+sampleCount+'"><div class="train-phase"><span>样本 ('+last.x.join(",")+')</span><b>→</b><span>预测 '+last.pred+' / 真实 '+last.y+'</span><b>→</b><span class="train-error">e = '+last.e+'</span><b>→</b><span>'+(last.e?"更新参数":"保持参数")+'</span></div><div class="train-transition">z: <b>'+last.z0.toFixed(2)+'</b> → <b>'+last.z1.toFixed(2)+'</b>　w: ['+last.old.map(x=>x.toFixed(2)).join(", ")+'] → ['+weights.replaceAll(" / ",", ")+']</div></div>':'<div class="train-trace"><p>选择「单步」或「自动训练」，观察样本如何驱动权重更新。</p></div>';
    q("#res").innerHTML='<div class="result"><div class="stat"><small>已完成轮次</small><strong>'+epoch+'</strong></div><div class="stat"><small>权重</small><strong>'+weights+'</strong></div><div class="stat"><small>偏置</small><strong>'+b.toFixed(2)+'</strong></div></div>'+row+'<p class="caption train-status">已处理 '+sampleCount+' 个样本'+complete+'</p>';
    q("#plot").innerHTML='<div class="train-history">'+hist.slice(-12).map((e,j)=>'<div class="history-row"><span>轮 '+(hist.length-Math.min(hist.length,12)+j+1)+'</span><div class="co-track"><i style="--value:'+e/8*100+'%"></i></div><b>'+e+' 次错分</b></div>').join("")+'</div>';
    q("#data").innerHTML='<table><thead><tr><th>输入</th><th>真实标签</th><th>当前预测</th></tr></thead><tbody>'+X.map((x,j)=>'<tr class="'+(last?.idx===j?"training-row":"")+'"><td>'+x.join(" ")+'</td><td>'+Y[j]+'</td><td>'+predict(x)+'</td></tr>').join("")+'</tbody></table>';
    const end=done||epoch>=100;
    ["step","epoch","run","trainPlay"].forEach(id=>q("#"+id).disabled=end);
    if(end)stop();
  }
  q("#step").onclick=()=>{stop();one();draw()};
  q("#epoch").onclick=()=>{stop();let n=8-i;for(let j=0;j<n;j++)one();draw()};
  q("#run").onclick=()=>{stop();for(let j=0;j<800&&!done&&epoch<100;j++)one();draw()};
  play.onclick=()=>{
    if(timer){stop();return}
    play.textContent="Ⅱ 暂停";one();draw();
    if(!done&&epoch<100)timer=setInterval(()=>{if(!play.isConnected){stop();return}one();draw()},650);
  };
  q("#reset").onclick=reset;q("#eta").addEventListener("input",reset);reset();
  return stop;
}
