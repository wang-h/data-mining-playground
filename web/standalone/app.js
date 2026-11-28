document.body.innerHTML="<div class=\"workbench\" id=\"workbench\"><header class=\"topbar\"><div class=\"brand\"><span class=\"brandmark\">H!</span> H!NT Classroom <span class=\"breadcrumb\">/ Data Mining and Knowledge Processing</span></div><div class=\"topactions\"><button id=\"present\">投影模式 ⛶</button><button id=\"prev\">←</button><button id=\"next\">→</button></div></header><div class=\"shell\"><aside class=\"sidebar\"><div class=\"sidehead\"><small>EXPLORER / 课程目录</small><h2>Lecture 3.3 分类器</h2><input class=\"searchbox\" id=\"filter\" placeholder=\"搜索标题或页码…\"></div><nav class=\"navigation\" id=\"nav\"></nav><div class=\"sidefoot\">152 slides · 8 章节 · V0.11</div><div class=\"resize-handle vertical\" data-resize=\"sidebar\" role=\"separator\" aria-label=\"调整左侧目录宽度\" aria-orientation=\"vertical\" tabindex=\"0\" title=\"拖动调整，双击恢复默认\"></div></aside><section class=\"workspace\" id=\"workspace\"><div class=\"editorbar\"><div class=\"filetab\"><span class=\"filepage\">Slide <span id=\"chapter\"></span></span><span id=\"fileTitle\" class=\"file-title\"></span></div><div class=\"lesson-tools\" role=\"toolbar\" aria-label=\"授课工具栏\"><div class=\"toolgroup\"><button type=\"button\" id=\"toolSidebar\" class=\"toolbtn sidebar-toggle\" title=\"显示 / 隐藏课程目录 (S)\" aria-label=\"显示 / 隐藏课程目录 (S)\">▥</button></div><div class=\"toolgroup\"><button type=\"button\" id=\"toolFirst\" class=\"toolbtn \" title=\"首页 (Home)\" aria-label=\"首页 (Home)\">⇤</button><button type=\"button\" id=\"projectPrev\" class=\"toolbtn \" title=\"上一页 (←)\" aria-label=\"上一页 (←)\">‹</button><span class=\"ui-select-host\"><select id=\"jump\" data-wide=\"true\" aria-label=\"跳转页码\"></select></span><span class=\"page-total\">/ 152</span><button type=\"button\" id=\"projectNext\" class=\"toolbtn \" title=\"下一页 (→)\" aria-label=\"下一页 (→)\">›</button><button type=\"button\" id=\"toolLast\" class=\"toolbtn \" title=\"末页 (End)\" aria-label=\"末页 (End)\">⇥</button></div><div class=\"toolgroup\"><button type=\"button\" id=\"toolReset\" class=\"toolbtn \" title=\"重置当前实验 (Shift+R)\" aria-label=\"重置当前实验 (Shift+R)\">↻</button><button type=\"button\" id=\"toolMinus\" class=\"toolbtn \" title=\"缩小 (−)\" aria-label=\"缩小 (−)\">−</button><span class=\"zoom-value\" id=\"zoomValue\">100%</span><button type=\"button\" id=\"toolPlus\" class=\"toolbtn \" title=\"放大 (+)\" aria-label=\"放大 (+)\">+</button><button type=\"button\" id=\"toolFit\" class=\"toolbtn \" title=\"适应画布 (0)\" aria-label=\"适应画布 (0)\">⊡</button></div><div class=\"toolgroup\"><button type=\"button\" id=\"toolDock\" class=\"toolbtn \" title=\"显示 / 隐藏底部面板 (D)\" aria-label=\"显示 / 隐藏底部面板 (D)\">▤</button><button type=\"button\" id=\"toolBlack\" class=\"toolbtn \" title=\"黑屏 / 恢复 (B)\" aria-label=\"黑屏 / 恢复 (B)\">■</button><button type=\"button\" id=\"toolHelp\" class=\"toolbtn \" title=\"快捷键帮助 (?)\" aria-label=\"快捷键帮助 (?)\">?</button><button type=\"button\" id=\"projectExit\" class=\"toolbtn \" title=\"投影模式 (F)\" aria-label=\"投影模式 (F)\">⛶</button></div><span hidden id=\"position\"></span><span hidden id=\"progress\"></span></div></div><div class=\"slidewrap\" id=\"stage\" data-zoom=\"100\"><div class=\"slide-frame\"><article class=\"slide\"><div class=\"slide-meta\"><b>Data Mining and Knowledge Processing / LECTURE 3.3</b><span id=\"slideNo\"></span></div><h1 id=\"title\"></h1><p class=\"lead\" id=\"lead\"></p><div class=\"slide-rule\"></div><div class=\"experiment\" id=\"experiment\"></div><div class=\"slidefoot\"><span>H!NT Lab · Interactive Textbook</span><span id=\"footNo\"></span></div></article></div></div><section class=\"dock\"><div class=\"resize-handle horizontal\" data-resize=\"dock\" role=\"separator\" aria-label=\"调整底部面板高度\" aria-orientation=\"horizontal\" tabindex=\"0\" title=\"拖动调整，双击恢复默认\"></div><div class=\"dockbar\" role=\"tablist\"><button class=\"docktab active\" id=\"tabq\">课堂问题</button><button class=\"docktab\" id=\"taba\">核心结论</button><button class=\"docktab\" id=\"tabn\">教师备注</button><button class=\"docktab code-tab\" id=\"tabc\">Code / 代码</button><button class=\"dockhide\" id=\"toggleDock\">折叠 / 展开</button></div><div class=\"dockbody\" id=\"dockbody\"><p class=\"question\" id=\"question\"></p><p class=\"answer\" id=\"key\" hidden></p><p id=\"notes\" hidden></p><div id=\"codePanel\" class=\"code-panel-host\" hidden></div><button class=\"fallback-reveal\" id=\"reveal\">揭示核心结论</button></div></section><div class=\"lesson-overlay\" id=\"lessonHelp\" hidden><div class=\"help-card\" role=\"dialog\" aria-modal=\"true\" aria-label=\"授课快捷键\"><h2>授课快捷键</h2><p>普通模式和投影模式都可使用；输入框和滑块操作不受影响。</p><div class=\"help-list\"><span>上一页 / 下一页</span><kbd>← / →</kbd><span>首页 / 末页</span><kbd>Home / End</kbd><span>投影 / 退出</span><kbd>F / Esc</kbd><span>显示 / 隐藏目录</span><kbd>S</kbd><span>显示 / 隐藏底部面板</span><kbd>D</kbd><span>揭示 / 隐藏答案</span><kbd>R</kbd><span>重置当前实验</span><kbd>Shift + R</kbd><span>缩小 / 放大</span><kbd>− / +</kbd><span>适应画布</span><kbd>0</kbd><span>黑屏 / 恢复</span><kbd>B</kbd><span>快捷键帮助</span><kbd>?</kbd></div><button id=\"helpClose\" class=\"close-help\">关闭</button></div></div><div class=\"lesson-blackout\" id=\"lessonBlack\" hidden><button id=\"blackClose\">恢复课堂投影 · B / Esc</button></div><div class=\"control-portal\"></div></section></div><footer class=\"statusbar\"><span><b>●</b> Lecture 3.3 · Interactive Textbook</span><span>← → 翻页 · F 投影 · R 揭示结论</span></footer></div>";
const {mountDuckStory,mountAmazonStory,mountKnnStory,mountMetricStory,mountTrainingStory}=(()=>{
// Interactive lecture scenes: teacher-controlled discovery, truthful computations,
// and visual feedback. Shared by the React and standalone editions.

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
  function update(){
    bar.dataset.step=step;
    chips.forEach((c,i)=>{c.classList.toggle("done",i<step);c.classList.toggle("current",i===step);c.setAttribute("aria-current",i===step?"step":"false")});
    q('[data-scene="prev"]').disabled=step===0;
    q('[data-scene="next"]').disabled=step===labels.length-1;
    q(".scene-counter").textContent=(step+1)+" / "+labels.length;
    render(step);
  }
  function set(n,manual=true){if(manual)stop();step=Math.max(0,Math.min(labels.length-1,n));update()}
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
      markers+='<ellipse class="clue-ring" cx="'+cx+'" cy="'+cy+'" rx="'+rx+'" ry="'+ry+'" fill="none" stroke="#087f74" stroke-width="2.5" stroke-dasharray="5 3"/>';
    }
  }
  return '<svg class="animal-illustration" viewBox="0 0 250 156" aria-hidden="true"><path d="M20 148Q65 143 110 148T220 148" fill="none" stroke="#c6e0e5" stroke-width="2"/>'+drawAnimals[kind]+markers+'</svg>';
}
function mountDuckStory(el){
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
function mountAmazonStory(el){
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
function mountKnnStory(el,page,points,knn){
  const initial=page===10?6:3;
  let target=[184,125],guess="",phase=0,drag=false;
  el.innerHTML='<div id="plot"></div><div class="knn-story-controls"><div id="knnSteps"></div><div class="knn-guess"><span>你猜五角星属于：</span><button type="button" data-guess="A">A 类</button><button type="button" data-guess="B">B 类</button><span id="knnGuessFeedback"></span></div><div class="sliderrow"><label for="k">邻居数 K</label><input id="k" type="range" min="1" max="10" step="1" value="'+initial+'"><output id="kout">'+initial+'</output></div><div class="controls"><label class="ui-check-field"><input id="weighted" type="checkbox"> 距离平方反比加权</label><button id="reset" type="button">重置样本</button></div><div id="res" aria-live="polite"></div><p class="caption">拖动五角星；改变 K 或加权方式可直接检验猜想。蓝=A，橙=B。</p></div>';
  const q=s=>el.querySelector(s),holder=q("#plot"),C=["#1677bd","#e69a17"];
  const star=(x,y)=>Array.from({length:10},(_,i)=>{const a=(i*36-90)*Math.PI/180,r=i%2?5:11;return (x+r*Math.cos(a))+","+(y+r*Math.sin(a))}).join(" ");
  function draw(n=phase){
    phase=n;const k=+q("#k").value,weighted=q("#weighted").checked,t=knn(points,target,k,"l2",weighted),all=knn(points,target,points.length,"l2",false);
    q("#kout").textContent=k;syncRange(q("#k"));
    const [x,y]=target;
    let s='<path d="M18 12V232H385" fill="none" stroke="#94a3b8"/>';
    for(let i=1;i<8;i++)s+='<path d="M'+(18+i*46)+' 12V232" stroke="#eaf0f4"/>';
    for(let i=1;i<5;i++)s+='<path d="M18 '+(232-i*44)+'H385" stroke="#eaf0f4"/>';
    if(n>=2)s+='<circle class="neighborhood-ring" cx="'+x+'" cy="'+y+'" r="'+t.ns.at(-1).d+'" fill="#087f740b" stroke="#087f74" stroke-width="1.6" stroke-dasharray="5 4"/>';
    if(n>=1){
      const edges=n===1?all.ns:t.ns;
      edges.forEach((o,i)=>{s+='<path class="motion-edge '+(n>=2?"neighbor-edge":"distance-edge")+'" pathLength="1" style="--delay:'+Math.min(i*55,440)+'ms" d="M'+x+' '+y+'L'+o.p[0]+' '+o.p[1]+'" stroke="'+(n>=2?C[o.p[2]]:"#9aafbc")+'" stroke-width="'+(n>=2?2:1.1)+'" fill="none"/>'});
    }
    points.forEach((p,i)=>{
      const rank=t.ns.findIndex(v=>v.i===i);
      s+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="'+(n>=2&&rank>=0?9:6)+'" fill="'+C[p[2]]+'" opacity="'+(n>=2&&rank<0?.35:1)+'" stroke="white" stroke-width="1.2"/>';
      if(n>=2&&rank>=0)s+='<circle class="neighbor-halo" style="--delay:'+rank*65+'ms" cx="'+p[0]+'" cy="'+p[1]+'" r="13" fill="none" stroke="'+C[p[2]]+'" stroke-width="1.3"/><text x="'+p[0]+'" y="'+(p[1]+4)+'" fill="white" font-size="9" font-weight="700" text-anchor="middle">'+(rank+1)+'</text>';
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
    q("#res").innerHTML=result;
  }
  const controller=stepper(q("#knnSteps"),["先猜","算距离","选邻居","投票"],draw);
  q(".knn-guess").querySelectorAll("[data-guess]").forEach(b=>b.onclick=()=>{guess=b.dataset.guess;controller.set(1)});
  function move(e){const svg=holder.querySelector("svg");if(!svg?.getScreenCTM())return;const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());target=[Math.max(12,Math.min(388,p.x)),Math.max(12,Math.min(238,p.y))];draw()}
  holder.addEventListener("pointerdown",e=>{drag=true;controller.stop();holder.setPointerCapture(e.pointerId);move(e)});
  holder.addEventListener("pointermove",e=>{if(drag)move(e)});
  holder.addEventListener("pointerup",()=>drag=false);holder.addEventListener("pointercancel",()=>drag=false);
  q("#k").addEventListener("input",()=>controller.set(3));q("#weighted").addEventListener("change",()=>controller.set(3));
  q("#reset").onclick=()=>{target=[184,125];guess="";q("#k").value=initial;q("#weighted").checked=false;controller.set(0)};
}
function mountMetricStory(el){
  el.innerHTML='<div class="controls">'+['<button id="l2" type="button">欧氏距离 L2</button>','<button id="l1" type="button">曼哈顿距离 L1</button>','<button id="walkAgain" type="button">↺ 再走一次</button>'].join("")+'</div><div id="plot"></div><div id="res"></div>';
  const q=s=>el.querySelector(s);let metric="l2";
  function draw(){
    const l1=metric==="l1",O=[40,220],A=[160,100],B=[240,220],route=l1?"M40 220H160V100":"M40 220L160 100";
    let s="";
    for(let i=0;i<9;i++)s+='<path d="M'+(40+i*40)+' 20V220" stroke="#dce7ed"/>';
    for(let i=0;i<6;i++)s+='<path d="M40 '+(220-i*40)+'H360" stroke="#dce7ed"/>';
    for(let i=0;i<8;i++)for(let j=0;j<5;j++)s+='<rect x="'+(44+i*40)+'" y="'+(24+j*40)+'" width="32" height="32" rx="3" fill="#edf3f5"/>';
    s+='<path class="motion-edge metric-route" pathLength="1" d="'+route+'" fill="none" stroke="#1677bd" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path class="motion-edge metric-route" pathLength="1" d="M40 220H240" fill="none" stroke="#e69a17" stroke-width="3.5" stroke-linecap="round"/>';
    s+='<circle cx="40" cy="220" r="6" fill="#263746"/><circle cx="160" cy="100" r="8" fill="#1677bd"/><circle cx="240" cy="220" r="8" fill="#e69a17"/><text x="40" y="239" text-anchor="middle" fill="#475569" font-size="12">O</text><text x="160" y="87" text-anchor="middle" fill="#1677bd" font-weight="700" font-size="13">A (3,3)</text><text x="240" y="207" text-anchor="middle" fill="#a66b10" font-weight="700" font-size="13">B (5,0)</text>';
    s+=l1?'<text x="100" y="209" text-anchor="middle" fill="#1677bd" font-size="13" font-weight="700">3</text><text x="171" y="158" fill="#1677bd" font-size="13" font-weight="700">3</text>':'<text x="88" y="146" fill="#1677bd" font-size="13" font-weight="700">√18</text>';
    q("#plot").innerHTML='<svg viewBox="0 0 400 250" role="img" aria-label="同一网格中直线和街区路径的比较">'+s+'</svg>';
    q("#res").innerHTML='<div class="metric-equation">'+(l1?"d₁(A) = |3| + |3| = 6":"d₂(A) = √(3² + 3²) = 4.24")+'</div><div class="result motion-result"><div class="stat"><small>A 距离</small><strong class="a">'+(l1?"6.00":"4.24")+'</strong></div><div class="stat"><small>B 距离</small><strong class="b">5.00</strong></div><div class="stat"><small>最近邻</small><strong class="good">'+(l1?"B":"A")+'</strong></div></div><p class="caption">'+(l1?"沿横纵街道行走，A 反而更远。":"沿直线行走，A 更近。")+'</p>';
    pressControl(q("#l1"),l1);pressControl(q("#l2"),!l1);
  }
  q("#l2").onclick=()=>{metric="l2";draw()};q("#l1").onclick=()=>{metric="l1";draw()};q("#walkAgain").onclick=draw;draw();
}
function mountTrainingStory(el){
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
}

return {mountDuckStory,mountAmazonStory,mountKnnStory,mountMetricStory,mountTrainingStory};})();
const {sourceTitle,sourcePageHTML,sourceCodeVariants,mountCourseSource}=(()=>{
// Original lecture source, transcribed page by page from Lecture3.3-其他分类器.pptx, slides 1–30.
// Source statements and original code form the knowledge baseline; interactive elements are composed into the same slide.
// Diagrams are web redraws, not the original embedded image files.
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const h=s=>'<h2>'+s+'</h2>';
const p=s=>'<p>'+s+'</p>';
const list=(a,ordered=false)=>'<'+(ordered?'ol':'ul')+'>'+a.map(s=>'<li>'+s+'</li>').join('')+'</'+(ordered?'ol':'ul')+'>';
const call=(s,kind="")=>'<div class="source-callout '+kind+'">'+s+'</div>';
const cols=(a,b,kind="")=>'<div class="source-columns '+kind+'"><div>'+a+'</div><div>'+b+'</div></div>';
const table=(head,rows)=>'<table class="source-table"><thead><tr>'+head.map(s=>'<th>'+s+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map(s=>'<td>'+s+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
const math=(s,label="")=>'<div class="source-equation">'+(label?'<span>'+label+'</span>':'')+'<math xmlns="http://www.w3.org/1998/Math/MathML" display="block">'+s+'</math></div>';
const mi=x=>'<mi>'+x+'</mi>',mn=x=>'<mn>'+x+'</mn>',mo=x=>'<mo>'+x+'</mo>',r=(...a)=>'<mrow>'+a.join('')+'</mrow>',sub=(x,y)=>'<msub>'+x+y+'</msub>',sup=(x,y)=>'<msup>'+x+y+'</msup>',frac=(x,y)=>'<mfrac>'+x+y+'</mfrac>',sqrt=x=>'<msqrt>'+x+'</msqrt>',par=x=>r(mo("("),x,mo(")")),sum=(start="1")=>'<munderover><mo>∑</mo><mrow><mi>i</mi><mo>=</mo><mn>'+start+'</mn></mrow><mi>d</mi></munderover>',hat=x=>'<mover accent="true">'+mi(x)+mo("ˆ")+'</mover>';
const X=mi("X"),Y=mi("Y"),w=mi("w"),t=mi("t"),one=mn(1),two=mn(2),zero=mn(0),eq=mo("="),minus=mo("−"),plus=mo("+"),xi=sub(X,mi("i")),wi=sub(w,mi("i"));
const distance=r(mi("d"),par(r(mi("x"),mo(","),mi("y"))),eq,sqrt(r(sum(),sup(par(r(sub(mi("x"),mi("i")),minus,sub(mi("y"),mi("i")))),two))));
const threshold=r(Y,eq,mi("sign"),par(r(sum(),wi,xi,minus,t)));
const augmented=r(Y,eq,mi("sign"),par(r(sum("0"),wi,xi)));
const fixed=r(Y,eq,mi("sign"),par(r(mn("0.3"),sub(X,one),plus,mn("0.3"),sub(X,two),plus,mn("0.3"),sub(X,mn(3)),minus,mn("0.4"))));
const sign=r(mi("sign"),par(mi("x")),eq,mo("{"),'<mtable columnalign="left left"><mtr><mtd><mn>1</mn></mtd><mtd><mrow><mi>x</mi><mo>≥</mo><mn>0</mn></mrow></mtd></mtr><mtr><mtd><mrow><mo>−</mo><mn>1</mn></mrow></mtd><mtd><mrow><mi>x</mi><mo>&lt;</mo><mn>0</mn></mrow></mtd></mtr></mtable>');
const kth=par(mi("k")),nextk=par(r(mi("k"),plus,one)),pred=sup(sub(hat("y"),mi("i")),kth),truth=sub(mi("y"),mi("i")),update=r(sup(w,nextk),eq,sup(w,kth),plus,mi("λ"),par(r(truth,minus,pred)),sub(mi("x"),mi("i")));
const svg=(s,v="0 0 480 280",label="示意图")=>'<svg class="source-figure" xmlns="http://www.w3.org/2000/svg" viewBox="'+v+'" role="img" aria-label="'+label+'">'+s+'</svg>';
const circle=(x,y,c,rad=5)=>'<circle cx="'+x+'" cy="'+y+'" r="'+rad+'" fill="'+c+'"/>';
const line=(x,y,u,v,c="#94a3b8",dash="")=>'<line x1="'+x+'" y1="'+y+'" x2="'+u+'" y2="'+v+'" stroke="'+c+'" stroke-width="1.6" '+(dash?'stroke-dasharray="'+dash+'"':'')+'/>';
const txt=(x,y,s,c="#334155",size=13,anchor="middle")=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" font-size="'+size+'" text-anchor="'+anchor+'">'+esc(s)+'</text>';
const fig=(s,label)=>'<figure class="source-figure-block">'+s+'<figcaption>'+label+'</figcaption></figure>';
const A="#1677bd",B="#e6a12a",G="#087f74",R="#c94747";
const truthTable=()=>table(["X₁","X₂","X₃","Y"],[[1,0,0,-1],[1,0,1,1],[1,1,0,1],[1,1,1,1],[0,0,1,-1],[0,1,0,-1],[0,1,1,1],[0,0,0,-1]]);
function scatter(k){
  const pts=[[57,79,0],[135,73,0],[197,68,0],[172,119,0],[106,145,0],[263,120,1],[232,161,1],[335,195,1],[403,150,1],[407,238,1]],q=[218,121];
  let s=line(28,252,460,252,"#526273")+line(28,252,28,15,"#526273");
  if(k){const ds=pts.map(p=>Math.hypot(p[0]-q[0],p[1]-q[1])).sort((a,b)=>a-b);s+='<circle cx="'+q[0]+'" cy="'+q[1]+'" r="'+(ds[k-1]+6)+'" fill="none" stroke="#475569" stroke-width="1.5"/>'+txt(q[0],q[1]-ds[k-1]-11,"K = "+k)}
  pts.forEach(p=>s+=circle(p[0],p[1],p[2]?B:A,7));
  s+=txt(q[0],q[1]+9,"★","#263746",25)+txt(370,28,"CLASS A",A,13)+txt(370,45,"CLASS B",B,13);
  return svg(s,"0 0 480 280","最近邻分类示意");
}
function neuron(weighted=true,values=["X₁","X₂","X₃"],showBias=true){
  let s='<rect x="166" y="25" width="211" height="218" rx="8" fill="#f8fafc" stroke="#94a3b8"/>'+txt(271,47,"Black box","#263746",17);
  [68,134,200].forEach((y,i)=>{s+=txt(22,y+5,values[i],"#334155",16)+line(47,y,176,y,A)+circle(185,y,"#dbeafe",10)+line(195,y,300,134,R);if(weighted)s+=txt(240,y+(i===2?-10:i===1?-9:16),typeof weighted==="string"?["w₁","w₂","w₃"][i]:"0.3","#334155",15)});
  s+=circle(314,134,"#263746",19)+txt(314,141,"Σ","white",20)+line(333,134,420,134,A)+txt(441,140,"Y","#263746",20);
  if(showBias)s+=line(314,223,314,153,A)+txt(314,235,typeof weighted==="string"?"t":"t = 0.4","#334155",15);
  return svg(s,"0 0 480 260","输入、加权链接、求和与输出");
}
function blackbox(){return svg('<rect x="180" y="35" width="180" height="200" rx="8" fill="#f8fafc" stroke="#94a3b8"/>'+txt(270,62,"Black box","#263746",18)+[83,137,191].map((y,i)=>txt(65,y+5,["X₁","X₂","X₃"][i],"#263746",16)+line(83,y,180,y,A)).join("")+line(360,137,432,137,A)+txt(453,142,"Y","#263746",18),"0 0 480 260","三输入一输出黑箱")}
function signPlot(){let s="";for(let i=0;i<=8;i++)s+=line(45+i*48,25,45+i*48,246,"#e1e7ef");for(let i=0;i<=4;i++)s+=line(45,26+i*55,430,26+i*55,"#e1e7ef");s+=line(45,136,435,136,"#64748b")+line(237,25,237,246,"#64748b")+line(45,221,237,221,A)+line(237,51,430,51,A)+line(237,221,237,51,A)+txt(34,55,"+1")+txt(34,225,"−1")+txt(237,260,"0")+txt(430,151,"x");return svg(s,"0 0 480 280","Sign Function")}
function noisePlot(){let s='<rect x="8" y="8" width="464" height="264" fill="#fff" stroke="#d6dee8"/><circle cx="240" cy="140" r="110" fill="none" stroke="'+R+'" stroke-width="1.5" stroke-dasharray="6 5"/><circle cx="240" cy="140" r="34" fill="none" stroke="'+R+'" stroke-width="1.5" stroke-dasharray="6 5"/>';
 const pts=[[55,35],[110,57],[172,29],[330,31],[420,68],[90,120],[136,102],[154,175],[90,231],[171,244],[230,250],[307,219],[373,230],[425,183],[332,110],[292,145],[229,198],[268,74]];
 pts.forEach((a,i)=>s+=txt(a[0],a[1],i%6===0?"+":"−",i%6===0?R:A,22));
 [[220,129],[245,149],[259,118],[233,163]].forEach(a=>s+=txt(a[0],a[1],"+",R,22));return svg(s,"0 0 480 280","K 过小或过大的邻域示意")}
function boundaryGrid(){const pts=[[19,68,0],[30,80,0],[40,62,0],[49,78,0],[60,61,0],[64,75,0],[72,67,0],[46,90,0],[90,30,0],[74,38,1],[82,25,1],[95,40,1],[110,17,1],[112,34,1],[105,47,1],[121,27,1],[96,15,1],[68,23,1]];
 return '<div class="source-four-plots">'+[1,3,5,9].map(k=>{let s="";for(let yy=0;yy<105;yy+=5)for(let xx=0;xx<140;xx+=5){const near=pts.map(p=>[(p[0]-xx)**2+(p[1]-yy)**2,p[2]]).sort((a,b)=>a[0]-b[0]).slice(0,k),c=near.reduce((v,p)=>v+p[1],0)>k/2;s+='<rect x="'+xx+'" y="'+yy+'" width="5.1" height="5.1" fill="'+(c?"#c3d7f7":"#f8d0c9")+'"/>'}pts.forEach(p=>s+=circle(p[0],p[1],p[2]?A:R,2.3));return '<div><b>k = '+k+'</b>'+svg(s,"0 0 140 105","K="+k+" 决策边界")+'</div>'}).join("")+'</div>'}
function voronoi(){const sites=[[65,43],[190,38],[340,60],[91,160],[247,143],[410,215],[170,235],[390,125],[290,230]];let s="";const colors=["#dcecf9","#f8e2c1","#d8efe7","#e8dff5","#e6efd2","#d8ebef","#efdfeb","#e4e6f8","#f8e8d7"];for(let yy=0;yy<280;yy+=6)for(let xx=0;xx<480;xx+=6){let n=0;sites.forEach((a,i)=>{if((a[0]-xx)**2+(a[1]-yy)**2<(sites[n][0]-xx)**2+(sites[n][1]-yy)**2)n=i});s+='<rect x="'+xx+'" y="'+yy+'" width="6.1" height="6.1" fill="'+colors[n]+'"/>'}sites.forEach(a=>s+=circle(a[0],a[1],A,5));return svg(s,"0 0 480 280","Voronoi 图")}
const diagramNote="原图思想的网页重绘，示意数据不等同于原图精确坐标。";
const overview=table(["章节模块","核心思想","决策边界 / 假设空间","主要防过拟合与工程要点"],[
["3.3.1 最近邻（KNN）","基于实例与距离度量（惰性学习）","局部 Voronoi 非参数边界","增大 k 平滑；特征归一化；高维用 ANN 索引"],
["3.3.2 神经网络（ANN / MLP）","线性感知机 → 多层非线性映射 + 反向传播","高度灵活的复合非线性边界","Dropout、权重衰减、早停、激活函数选择"],
["3.3.3 支持向量机（SVM）","最大几何间隔 + 对偶优化 + 核技巧","最大间隔超平面 / 核空间超平面","Margin 最大化 + 软间隔惩罚系数 C"],
["3.3.4 贝叶斯分类器","生成式概率框架（条件独立 / 图模型）","由后验概率决定的概率边界","拉普拉斯平滑防零概率；天然容忍缺失值"],
["3.3.5 集成方法","组合多个基分类器（Bagging / Boosting）","多模型投票或加权组合边界","Bagging 降方差，Boosting 降偏差"],
["3.3.6 类不平衡与评估","稀有类识别、混淆矩阵与 ROC / AUC","改变决策阈值与代价权重","不唯准确率：看 PR / ROC / 代价敏感 / 采样"]]);
const bits=a=>'<div class="source-bit-row">'+a.map(x=>'<span class="'+(x?"present":"")+'">'+x+'</span>').join("")+'</div>';
const pages={
1:{title:"数据挖掘与知识处理",body:'<div class="source-cover"><strong>Data Mining and Knowledge Processing</strong><p>2026 年秋季学期</p><p>上海大学 · 计算机工程与科学学院</p><p>王昊</p></div>'},
2:{title:"其他分类器",body:'<div class="source-section-cover"><span>Lecture 3.3</span><strong>其他分类器</strong></div>'},
3:{title:"本讲全景：六大模块与统一主线",body:p('承接 Lecture 3.1（决策树）与 Lecture 3.2（过拟合）：从“决策边界 + 泛化控制”视角统一理解分类器')+overview},
4:{title:"最近邻分类器",body:'<div class="source-section-cover"><span>Lecture 3.3.1</span><strong>最近邻分类器</strong></div>'},
5:{title:"最近邻分类器",body:h("工业应用：Amazon 推荐系统")+cols('<div class="source-visual-card"><strong style="font-size:35px">Amazon</strong><p>Recommender System</p><div class="source-phone">iPhone</div></div>',h("Industrial Application of KNN Algorithm")+p("原 PPT 使用 Amazon 商品页面截图，展示 iPhone 及相关商品推荐。")+p("观察商品页面与推荐区域之间的关系。")+call("原始商业截图保留在原PPT图片素材包；此处为页面内容索引，不冒充真实截图。"))},
6:{title:"最近邻分类器",body:h("基本原理")+call('“如果它像鸭子一样走路，像鸭子一样呱呱叫，看起来像只鸭子，那么它很可能是一只鸭子。”')+fig(svg('<rect x="17" y="35" width="265" height="220" rx="12" fill="#f3f8fc" stroke="#a9c5dc"/>'+txt(150,58,"训练集：已知实例")+["鸭子 A","鸭子 B","鸡","鸭子 C"].map((s,i)=>{const x=65+(i%2)*135,y=110+Math.floor(i/2)*97;return circle(x,y,i===2?B:A,20)+txt(x,y+5,i===2?"鸡":"鸭","white",16)+txt(x,y+35,s)+line(x+23,y,360,141,i===2?"#b3bfca":R,"4 3")}).join("")+circle(376,141,G,28)+txt(376,147,"?","white",22)+txt(376,184,"测试集")+txt(344,70,"计算邻近度")+txt(349,223,"选择 k 个最近对象"),"0 0 480 280","基于实例的学习"),"基于实例的学习：按邻近度选择 k 个最近对象。"+diagramNote)},
7:{title:"最近邻分类器",body:cols(h("最近邻分类器基于以下三点进行分类：")+list(["已分类对象","邻近度度量指标","k 值，用来选择与测试实例最接近的 k 个实例"],true)+h("最近邻分类器的算法流程：")+list(["计算测试对象与每个已分类对象之间的邻近度","找到与测试对象最接近的 k 个已分类实例","根据这 k 个已分类实例确定测试对象的类型"],true),'<div class="source-workflow"><div>训练集<br><small>带标签实例</small></div><i>↓</i><div>邻近度计算<br><small>选择距离函数</small></div><i>↓</i><div>选择 k 个最近邻<br><small>排序与检索</small></div><i>↓</i><div>确定类别<br><small>Classify Workflow</small></div></div>')},
8:{title:"最近邻分类器",body:fig(scatter(0),"原 PPT：两类训练样本和未知的黑色五角星。"+diagramNote)},
9:{title:"最近邻分类器",body:fig(scatter(3),"原 PPT：K = 3，选取三个最近邻。"+diagramNote)},
10:{title:"最近邻分类器",body:fig(scatter(6),"原 PPT：K = 6，扩大邻域。网页重绘的圆以测试点为圆心。")},
11:{title:"最近邻分类器",body:cols(h("邻近度度量")+list(["例：欧几里得距离："])+math(distance)+h("确定测试对象的类型：")+list(["根据 k 个最邻近已分类实例，进行多数表决","有时，也根据距离权衡每个最邻近对象的影响，权重为："])+math(r(w,eq,frac(one,sup(mi("d"),two)))),fig(svg([0,1,2,3,4,5].map(i=>line(40+i*58,22,40+i*58,252,"#e1e7ef")+line(40,22+i*46,330,22+i*46,"#e1e7ef")).join("")+line(98,68,330,206,B)+line(98,68,330,68,G)+line(330,68,330,206,G)+circle(98,68,A,7)+circle(330,206,B,7)+txt(98,54,"P₁ (1,1)")+txt(350,225,"P₂ (5,4)")+txt(218,112,"Euclidean = 5")+txt(239,55,"Manhattan = 7"),"0 0 400 270","欧氏距离与曼哈顿距离"),"原图中的网格示例：P₁=(1,1)，P₂=(5,4)。直线距离 5，曼哈顿距离 7。"+diagramNote))},
12:{title:"最近邻分类器",body:h("邻近度的选择")+p("例：对于文档分类，相比于相关性和欧几里得距离，余弦相似度可能是更好的选择。")+cols('<div class="source-vector-box">'+bits([1,1,1,1,1,1,1,1,1,1,1,0])+bits([0,1,1,1,1,1,1,1,1,1,1,1])+'</div>','<div class="source-vector-box">'+bits([0,0,0,0,0,0,0,0,0,0,0,1])+bits([1,0,0,0,0,0,0,0,0,0,0,0])+'</div>',"balanced")+call("上述两种情况，欧几里得距离都为 1.4142。")},
13:{title:"最近邻分类器",body:cols(h("确定 k 值：")+list(["如果 k 太小，则分类易受无关变量（噪声）影响；","如果 k 太大，则易包含多种类型的对象。"]),fig(noisePlot(),diagramNote))},
14:{title:"最近邻分类器",body:fig(boundaryGrid(),"原 PPT 对照 k = 1、3、5、9 四幅决策区域。此图使用统一模拟训练样本重绘。")},
15:{title:"最近邻分类器",body:h("常需要进行数据预处理")+p("否则分类结果将可能由尺度较大的属性所决定，例如考虑以下三个属性：")+list(["人的身高范围 1.5m 到 1.8m","人的体重范围 90 磅到 300 磅","人的年收入范围 10k 到 1M"],true)+h("对时间序列，常需要进行标准化处理：")+math(r(mi("z"),eq,frac(r(mi("x"),minus,mi("μ")),mi("σ"))))},
16:{title:"最近邻分类器",body:cols(h("决策边界")+list(["依赖于局部领域的训练实例的组成","最近邻分类器产生任意形状的决策边界，例如 k=1 (1-NN) 的决策边界为冯洛诺伊图（Voronoi Diagram），也是泰森多边形"])+call("一个泰森多边形内的任一点到构成该多边形的控制点的距离小于到其他多边形控制点的距离。"),fig(voronoi(),diagramNote))},
17:{title:"最近邻分类器",body:h("对缺失值的处理")+list(["邻近度的计算是基于所有属性的","在属性存在缺失值时，可利用两个实例所存在的属性子集计算邻近度。","然而，由于各实例缺失的属性可能不同，所以选择的属性子集也不同，从而使得邻近度的比较失去意义（不具有可比性），影响分类效果。"])+call("最近邻分类器难以处理缺失值","warning")},
18:{title:"最近邻分类器",body:h("对不相关及冗余属性的处理")+list(["不相关属性扭曲邻近度度量，影响分类效果；","若存在冗余属性，邻近度度量结果将偏向于由这些冗余属性所决定，影响分类效果；","处理不相关及冗余属性，需首先执行维归约或特征子集选择。"])},
19:{title:"最近邻分类器",body:h("提高最近邻分类器的分类效率")+p("避免对所有训练集实例计算邻近度，可以利用以下方法：")+list(["K-D 树（每一个节点都是多维 k-dim 的数据点）","快速近似相似度搜索（Fast approximate similarity search）","局部敏感哈希（Locality-Sensitive Hashing, LSH）"],true)+h("训练集压缩")+list(["生成一个实现相近分类效果的小训练集"])+call("<b>CS 工程视角（时间复杂度与高维退化）：</b>KNN 属于惰性学习（Lazy Learner），训练 O(1)、朴素预测 O(N·d)。高维空间中 K-D 树会退化为线性扫描，现代向量检索与大模型 RAG 广泛采用 HNSW、IVF-PQ（如 FAISS / Milvus）等近似最近邻（ANN）索引。")+p('<small>上述为原 PPT 的工程说明；O(1) 指不拟合模型参数的简化表述，不包含读入、存储、预处理或构建索引的成本。</small>')},
20:{title:"人工神经网络",body:'<div class="source-section-cover"><span>Lecture 3.3.2</span><strong>人工神经网络</strong></div>'},
21:{title:"人工神经网络",body:p("人工神经网络（Artificial neural network, ANN），能够从数据中学习高度复杂的非线性的决策边界。")+cols(truthTable(),fig(blackbox(),"Input X₁、X₂、X₃ → Black box → Output Y"),"balanced")+call("仅当有两个以上的输入为 1 时，输出为 1。")},
22:{title:"人工神经网络",body:cols(truthTable(),fig(neuron(),"原 PPT 的 0.3 权重与 0.4 阈值。"),"balanced")+math(fixed)+math(sign)},
23:{title:"人工神经网络",body:h("感知机")+list(["感知机模型仅包含一层神经网络，由输入、输出结点以及加权链接构成；","与每个属性对应的输入结点通过加权链接连接到输出结点；","通过比较输出结点与偏置因子 t 的大小，决定对象的类别。"])+cols(fig(neuron("weights"),"输入、加权链接、求和与阈值"),math(threshold)+math(augmented),"balanced")},
24:{title:"人工神经网络",body:h("公式分解：第一个公式")+cols(math(threshold)+list(["Xᵢ：输入特征向量 X 的第 i 个分量，维度为 d。","wᵢ：权重向量 w 的第 i 个分量，与特征对应。","加权和（点积）：表示输入数据在权重方向上的投影。","t：阈值（threshold），用于调整决策边界。","sign(·)：符号函数，输出 +1 或 −1（有时可能是 0，但在分类问题中通常忽略）。","若加权和减 t &gt; 0，则 Y=+1；若 &lt; 0，则 Y=−1。","Y：分类结果，表示输入 X 属于哪个类别（例如 +1 为正类，−1 为负类）。"]),fig(signPlot(),"Sign Function（按原图重绘）")+p("<small>第22页将 0 明确定义为正类；通用符号函数在 0 处可能返回 0。</small>"))},
25:{title:"人工神经网络",body:h("第二个公式")+math(augmented)+list(["这是第一个公式的简化形式。","注意到这里从 i=0 开始，而不是 i=1，并且没有显式的阈值 t。","这是通过将阈值 t 吸收到权重和特征中实现的："+list(["令 X₀=1（增加一个常数特征），w₀=−t。","这样，加权和减 t 可以改写为从 i=0 开始的求和，其中 w₀X₀=−t·1=−t。"]), "因此，两个公式本质上是等价的，第二个公式通过扩展特征空间（增加一个维度）消除了显式的阈值 t。"])+math(r(sum(),wi,xi,minus,t,eq,sum("0"),wi,xi))},
26:{title:"人工神经网络",body:cols(truthTable(),fig(neuron(),"与第22页相同的参数与结构"),"balanced")+math(fixed)+math(sign)+call("X₁=1, X₂=0, X₃=1 ⇒ y=sign(0.2)=1")},
27:{title:"人工神经网络",body:h("感知机模型定义：三种实现")+p("原 PPT 对照 Pytorch 定义、自定义感知机与 Linear 原版示例。选择实现可查看对应完整代码。")+'<div class="source-code-switch" data-source-code="27"></div>'+call("<b>工程提醒：</b>torch.sign() 梯度几乎处处为 0，不能直接 loss.backward()；本页仅对照前向推理，训练采用下页感知机规则（或换 BCE/CrossEntropy）。","warning")},
28:{title:"人工神经网络",body:h("感知机学习算法")+list(["初始化所有权重 (w₀, w₁, …, w_d)，随机赋值","Repeat："+list(["对每个训练实例，计算预测输出","根据真实标签 yᵢ 与预测输出 ŷᵢ⁽ᵏ⁾ 更新权重："],true)])+math(update)+list(["直到平均误差小于某个阈值，算法停止"])},
29:{title:"人工神经网络",body:h("感知机学习算法：代码与逐步对应")+cols('<div class="source-code-switch" data-source-code="29"></div>',h("与第28页算法的对应关系")+list(["初始化所有权重 (w₀, w₁, …, w_d)，随机赋值。","Repeat：对每个训练实例，计算预测输出。","根据真实标签 yᵢ 与预测输出 ŷᵢ⁽ᵏ⁾ 更新权重。","直到平均误差小于某个阈值，算法停止。"],true)+math(update)+call("注意这里原版是用了 torch.randn；原自定义模型代码使用 torch.zeros。代码训练停止条件为 misclassified == 0。"),"code-heavy")},
30:{title:"人工神经网络",body:h("感知机迭代加权更新：")+math(update)+list(["λ 为学习率（控制单步更新幅度）","误差 e = yᵢ − ŷᵢ⁽ᵏ⁾："+list(["e=0：预测正确，权重不更新","e&gt;0（真值 +1、预测 −1）：沿 +xᵢ 方向更新，使内积 w·xᵢ 增大","e&lt;0（真值 −1、预测 +1）：沿 −xᵢ 方向更新，使内积 w·xᵢ 减小"])])+call("<b>注意符号细节：</b>单个权重分量 wⱼ 是变大还是变小取决于特征 xᵢⱼ 的正负号；无论 xᵢⱼ 正负，更新后新内积 w⁽ᵏ⁺¹⁾·xᵢ = w⁽ᵏ⁾·xᵢ + λe‖xᵢ‖² 必然朝消除误差的方向移动。")}
};
const sourceCodeVariants={
27:[
{id:"torch-perceptron",file:"perceptron_torch.py",label:"感知机 · PyTorch 定义",runtime:"local",code:"# 2. 定义感知机模型\nclass Perceptron(nn.Module):\n    def __init__(self, input_dim):\n        super(Perceptron, self).__init__()\n        self.linear = nn.Linear(input_dim, 1)  # 单层线性层，输出为 1\n\n    def forward(self, x):\n        return torch.sign(self.linear(x))  # 使用 sign 函数进行分类",challenge:"原 PPT 第27页 PyTorch 模型代码；需在本地环境添加 import torch / from torch import nn。"},
{id:"custom-perceptron",file:"perceptron_custom.py",label:"感知机 · 自定义",runtime:"local",code:"# 2. 定义感知机模型\nclass Perceptron(nn.Module):\n    def __init__(self, input_dim):\n        super(Perceptron, self).__init__()\n        self.weights = nn.Parameter(torch.zeros(input_dim))  # 初始化权重为 0\n        self.bias = nn.Parameter(torch.zeros(1))  # 初始化偏置为 0\n\n    def forward(self, x):\n        # 计算线性组合：w^T x + b\n        linear = torch.matmul(x, self.weights) + self.bias\n        return torch.sign(linear).view(-1, 1)  # 应用 sign 函数，输出 {-1, 1}",challenge:"原 PPT 第27页自定义实现。注意与 Linear 的参数命名及初始化区别。"},
{id:"original-linear",file:"linear_original_excerpt.py",label:"线性层 · PPT 所示原版",runtime:"local",code:"class Linear(nn.Module):\n    def __init__(self, in_features, out_features, bias=True):\n        super(Linear, self).__init__()\n        self.in_features = in_features\n        self.out_features = out_features\n        self.weight = nn.Parameter(torch.randn(out_features, in_features))\n        if bias:\n            self.bias = nn.Parameter(torch.randn(out_features))\n        else:\n            self.register_parameter('bias', None)\n\n    def forward(self, input):\n        if self.bias is not None:\n            return torch.nn.functional.linear(input, self.weight, self.bias)\n        else:\n            return torch.nn.functional.linear(input, self.weight)",challenge:"按原课件截图转录的 Linear 示例，不代表当前版本 PyTorch 的实际源码。"}],
29:[
{id:"train-original",file:"train_perceptron.py",label:"训练函数 · 原 PPT",runtime:"local",code:"# 3. 训练函数（实现图像中的感知机算法）\ndef train_perceptron(model, X, y, learning_rate=0.01, max_epochs=100):\n    losses = []\n    for epoch in range(max_epochs):\n        total_loss = 0\n        misclassified = 0\n        for i in range(X.shape[0]):\n            x_i = X[i]  # 单个样本\n            y_i = y[i]  # 真实标签\n            y_hat = model(x_i)  # 预测标签\n\n            # 如果预测错误，更新权重\n            if y_i != y_hat:\n                misclassified += 1\n                # 权重更新：w = w + λ(y_i - ŷ_i)x_i\n                with torch.no_grad():\n                    update = learning_rate * (y_i - y_hat) * x_i\n                    model.weights += update\n                    model.bias += learning_rate * (y_i - y_hat)\n\n        # 计算误分类率作为损失\n        loss = misclassified / X.shape[0]\n        losses.append(loss)\n        if epoch % 10 == 0:\n            print(f'Epoch [{epoch}/{max_epochs}], Misclassification Rate: {loss:.4f}')\n        # 如果没有误分类，提前停止\n        if misclassified == 0:\n            print(f'Converged at epoch {epoch+1}')\n            break\n    return losses",challenge:"从原 PPT 第29页代码截图转录；此为依赖自定义感知机和 Torch Tensor 数据的教学代码。"}]
};
sourceCodeVariants[29].push({...sourceCodeVariants[27][1],id:"init-original",label:"自定义模型 · 零初始化"},{...sourceCodeVariants[27][2],id:"randn-original",label:"Linear · 随机初始化"});
function sourceTitle(page){return pages[page]?.title||""}
function sourcePageHTML(page){return pages[page]?.body||""}
function sourceHighlight(code){
  const keywordSet=new Set("False None True and as assert break class continue def elif else for from if import in is not or pass return try with while".split(" "));
  const builtinSet=new Set("range print sum len abs zip enumerate super".split(" "));
  const token=/(#.*$)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|(\b\d[\d_]*(?:\.\d*)?\b)|([A-Za-z_]\w*)|([^\w\s])/g;
  return code.split("\n").map((line,i)=>{
    let result="",last=0,nameNext=false;
    for(const m of line.matchAll(token)){
      result+=esc(line.slice(last,m.index));const t=m[0];
      let kind=m[1]?"comment":m[2]?"string":m[3]?"number":m[4]?(keywordSet.has(t)?"keyword":nameNext?"function":builtinSet.has(t)?"builtin":"identifier"):"operator";
      if(m[4])nameNext=t==="def"||t==="class";
      result+='<span class="syn-'+kind+'">'+esc(t)+'</span>';last=m.index+t.length;
    }
    return '<div class="code-line"><span class="code-num">'+(i+1)+'</span><code>'+result+esc(line.slice(last))+'</code></div>';
  }).join("");
}

// One lesson artboard: select the relevant teaching components and place them next
// to their corresponding original definitions, equations, tables and code.
// Existing DOM nodes are moved, not cloned: events, values and charts stay live.
function composeCoursePage(node,lab,page){
  node.classList.add("integrated-lesson");
  if(!lab)return;
  const original=Array.from(node.children);
  const formula=lab.querySelector(".formula-panel");
  const link=lab.querySelector(".code-lesson-link");
  const labChildren=Array.from(lab.children).filter(el=>el!==formula&&el!==link);
  const originalColumns=node.querySelector(":scope > .source-columns");
  const left=originalColumns?.children[0],right=originalColumns?.children[1];
  const children=el=>Array.from(el?.children||[]);
  const element=(tag,cls,content)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(content!==undefined)e.textContent=content;return e};
  const add=(target,items)=>items.flat(Infinity).filter(Boolean).forEach(n=>target.append(n));
  const text=(value,cls="inline-note")=>element("p",cls,value);
  const heading=value=>element("h3","inline-lab-heading",value);
  const inline=(items,caption="",narrow=false)=>{
    const box=element("section","inline-lab"+(narrow?" narrow":""));
    if(caption)box.append(heading(caption));
    add(box,items);return box;
  };
  const split=(a,b,cls="")=>{
    const row=element("div","integrated-columns "+cls);
    const l=element("div","integrated-column"),r=element("div","integrated-column");
    add(l,a);add(r,b);row.append(l,r);return row;
  };
  const live=(title="",narrow=false,items=labChildren)=>inline(items,title,narrow);
  const keep=items=>node.replaceChildren(...items.flat(Infinity).filter(Boolean));
  const code=lab.querySelector(".code-preview");
  const sourceMarker=node.querySelector(".source-code-switch");
  const sourceWarning=node.querySelector(".source-callout.warning");
  const foot=label=>text(label,"inline-note");
  switch(page){
    case 1: case 2: case 4: case 20:{
      const cover=original[0];
      keep([cover,live("",false)]);break;
    }
    case 3:
      // The source overview contains all four columns. Do not repeat a shorter table.
      keep(original);break;
    case 5:{
      // The real screenshot is not embedded; the historical context accompanies
      // the functional co-purchase simulation rather than a fabricated screenshot.
      keep([original[0],foot("Industrial Application of KNN Algorithm · 原课件以 Amazon 商品推荐为例。下方为共购思想的原创教学场景，不是真实网站截图。"),live("选择商品，观察其他用户的共购关系"),link]);break;
    }
    case 6:{
      keep([original[1],live(""),foot("基于实例的学习：用已分类实例表示训练集，计算测试对象的邻近度，选取 k 个最近对象。")]);break;
    }
    case 7:{
      // The algorithm is the original three prerequisites and three steps.
      // The code is a supplement directly mapped to those steps, not a second page.
      keep([split([children(left),formula],[heading("算法实现 · Python"),code,foot("计算距离 → 排序取前 k 项 → 多数投票")],"source-code-split")]);break;
    }
    case 8: case 9: case 10:{
      const caption=page===8?"待分类五角星与两类已知样本":page===9?"K = 3：观察最近三个邻居":"K = 6：扩大邻域，观察投票变化";
      keep([foot(caption+"。图中数据为原课件思想的可交互重绘。"),live("",false),formula,link]);break;
    }
    case 11:{
      keep([split([children(left),foot("原图：P₁=(1,1)，P₂=(5,4)，欧氏距离 5，曼哈顿距离 7。")],[live("不同距离函数下的最近邻",true),link])]);break;
    }
    case 12:{
      const vectors=children(originalColumns);
      // The two original sparse-document vectors are preserved in place.
      const leftLab=lab.querySelector(".lab-visual"),rightLab=lab.querySelector(".lab-controls");
      keep([original[0],original[1],split([vectors,original.find(x=>x.matches(".source-callout")),foot("第一组 cos = 10/11；第二组 cos = 0。")],[formula,inline(children(rightLab),"改变向量长度",true),link],"balanced")]);break;
    }
    case 13:{
      keep([split([children(left),formula,foot("调小 k，观察局部异常样本的影响；调大 k，观察不同类邻居被纳入。")],[live("K 的选择与局部性",true),link])]);break;
    }
    case 14:{
      const kInput=lab.querySelector("#k");
      const selector=element("div","boundary-presets");
      selector.append(text("原图对照的四个邻居数","preset-label"));
      const buttons=[1,3,5,9].map(k=>{
        const b=element("button","preset-k","K = "+k);b.type="button";
        b.addEventListener("click",()=>{kInput.value=String(k);kInput.dispatchEvent(new Event("input",{bubbles:true}))});
        selector.append(b);return b;
      });
      const sync=()=>buttons.forEach((b,i)=>b.setAttribute("aria-pressed",String(Number(kInput.value)===[1,3,5,9][i])));
      kInput?.addEventListener("input",sync);sync();
      keep([selector,live("点击画布添加样本；选择 K 即时重算原图对应的决策边界"),foot("比较 k=1、3、5、9 的边界；数据为教学模拟。")]);break;
    }
    case 15:{
      if(formula)formula.querySelector(".formula-cell")?.remove();
      keep([split([original,formula],[live("米 / 厘米：同一对象，不同尺度",true),link])]);break;
    }
    case 16:{
      keep([split([children(left),formula],[live("移动到任意位置，点击增加一个控制点",true)])]);break;
    }
    case 17:{
      keep([split([original,formula],[live("共同评分项与邻近度的可比性",true)])]);break;
    }
    case 18:{
      keep([original[0],split([original.slice(1),formula],[live("复制特征与高维距离",true),link])]);break;
    }
    case 19:{
      keep([split([original,formula],[live("向量规模与索引结构",true),link],"source-heavy")]);break;
    }
    case 21:{
      keep([original[0],split([children(left),original.find(x=>x.matches(".source-callout"))],[live("改变输入，观察黑箱输出",true)],"balanced")]);break;
    }
    case 22: case 26:{
      const equations=original.filter(x=>x.matches(".source-equation"));
      keep([split([children(left),equations,original.find(x=>x.matches(".source-callout"))],[live(page===22?"将黑箱拆开：权重、阈值和输出":"改变输入，执行前向推理",true),link],"truth-and-model")]);break;
    }
    case 23:{
      keep([split([original[0],original[1],children(right)],[live("调整权重、阈值与输入",true),link],"balanced")]);break;
    }
    case 24:{
      keep([original[0],split([children(left)],[live("硬阈值的跳变",true),foot("实验以分数 60 为阈值：令 z = score − 60，再用硬阈值函数分类。零点约定为正类；通用 sign(0) 可为 0。"),link],"source-heavy")]);break;
    }
    case 25:{
      const eqs=original.filter(x=>x.matches(".source-equation"));
      const example=lab.querySelector("table");
      keep([split([original.filter(x=>!x.matches(".source-equation")),eqs],[inline([example],"数值验证：两种点积表达完全等价",true),link],"source-heavy")]);break;
    }
    case 27:{
      // Show all three original variants in the same lesson; the bottom editor
      // also offers the simplified runnable/locally executable example.
      keep([original[0],original[1],split([sourceMarker],[formula,sourceWarning,foot("原课件各实现可在 Code 面板切换；PyTorch 需要本地环境。")],"source-code-split")]);break;
    }
    case 28:{
      keep([split([original],[live("预测 → 比较 → 更新 → 再预测",true)],"source-heavy")]);break;
    }
    case 29:{
      const sourceNotes=children(right);
      // The data table, controls, loss curve and original function are visible
      // together; compact notes above the two columns preserve the learning rule.
      const trainCode=sourceMarker;
      keep([original[0],split([trainCode,sourceNotes],[live("逐样本观察预测、误差与权重变化",true),link],"training-split")]);break;
    }
    case 30:{
      if(formula)formula.querySelector(".formula-cell")?.remove();
      keep([split([original,formula],[live("误分类时实际更新参数",true),link],"source-heavy")]);break;
    }
    default:
      keep([original,live("",false),formula,link]);
  }
  lab.remove();
}

function mountCourseSource(root,page){
  if(!root||!pages[page])return;
  root.querySelector(".course-source")?.remove();
  const lab=root.querySelector(":scope > .lab-body");
  const node=document.createElement("div");node.className="lab-body course-source";node.dataset.sourcePage=String(page);
  node.innerHTML=pages[page].body;
  const marker=node.querySelector(".source-code-switch");
  if(marker){
    const variants=sourceCodeVariants[page]||[];
    const buttons=document.createElement("div");buttons.className="source-code-options";
    const preview=document.createElement("div");preview.className="source-code-container code-preview";
    const code=document.createElement("div");code.className="source-code-raw code-preview-body";code.setAttribute("role","region");code.setAttribute("aria-label","原课件代码");code.tabIndex=0;
    const actions=document.createElement("div");actions.className="source-code-actions";
    const edit=document.createElement("button");edit.type="button";edit.textContent="在 Code 面板中编辑 ↗";
    let selected=0;function show(i){selected=i;code.innerHTML=sourceHighlight(variants[i].code);code.scrollTop=0;code.dataset.originalCode=variants[i].id;code.setAttribute("aria-label",variants[i].label);buttons.querySelectorAll("button").forEach((b,j)=>b.setAttribute("aria-pressed",String(i===j)))}
    variants.forEach((v,i)=>{const b=document.createElement("button");b.type="button";b.textContent=v.label;b.addEventListener("click",()=>show(i));buttons.append(b)});
    edit.addEventListener("click",()=>document.querySelector(".workbench")?.dispatchEvent(new CustomEvent("lesson:open-code",{detail:{variant:variants[selected].id}})));
    actions.append(edit);preview.append(code);marker.append(buttons,preview,actions);show(0);
  }
  composeCoursePage(node,lab,page);root.append(node);
}

return {sourceTitle,sourcePageHTML,sourceCodeVariants,mountCourseSource};})();

const lessonFormulas={
  "7": [
    [
      "距离计算",
      "<mrow><msub><mi>d</mi><mn>2</mn></msub><mrow><mo>(</mo><mrow><mi mathvariant=\"bold\">x</mi><mo>,</mo><mi mathvariant=\"bold\">y</mi></mrow><mo>)</mo></mrow><mo>=</mo><msqrt><mrow><munderover><mo>∑</mo><mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow><mi>d</mi></munderover><msup><mrow><mo>(</mo><mrow><msub><mi>x</mi><mi>i</mi></msub><mo>−</mo><msub><mi>y</mi><mi>i</mi></msub></mrow><mo>)</mo></mrow><mn>2</mn></msup></mrow></msqrt></mrow>"
    ],
    [
      "多数投票",
      "<mrow><mover accent=\"true\"><mi>y</mi><mo>ˆ</mo></mover><mo>=</mo><munder><mi>argmax</mi><mi>c</mi></munder><munder><mo>∑</mo><mrow><mi>i</mi><mo>∈</mo><msub><mi>N</mi><mi>k</mi></msub><mo>(</mo><mi>x</mi><mo>)</mo></mrow></munder><mn>1</mn><mrow><mo>(</mo><mrow><msub><mi>y</mi><mi>i</mi></msub><mo>=</mo><mi>c</mi></mrow><mo>)</mo></mrow></mrow>"
    ]
  ],
  "9": [
    [
      "多数投票",
      "<mrow><mover accent=\"true\"><mi>y</mi><mo>ˆ</mo></mover><mo>=</mo><munder><mi>argmax</mi><mi>c</mi></munder><munder><mo>∑</mo><mrow><mi>i</mi><mo>∈</mo><msub><mi>N</mi><mi>k</mi></msub><mo>(</mo><mi>x</mi><mo>)</mo></mrow></munder><mn>1</mn><mrow><mo>(</mo><mrow><msub><mi>y</mi><mi>i</mi></msub><mo>=</mo><mi>c</mi></mrow><mo>)</mo></mrow></mrow>"
    ]
  ],
  "10": [
    [
      "邻居投票",
      "<mrow><mover accent=\"true\"><mi>y</mi><mo>ˆ</mo></mover><mo>=</mo><munder><mi>argmax</mi><mi>c</mi></munder><munder><mo>∑</mo><mrow><mi>i</mi><mo>∈</mo><msub><mi>N</mi><mi>k</mi></msub><mo>(</mo><mi>x</mi><mo>)</mo></mrow></munder><mn>1</mn><mrow><mo>(</mo><mrow><msub><mi>y</mi><mi>i</mi></msub><mo>=</mo><mi>c</mi></mrow><mo>)</mo></mrow></mrow>"
    ]
  ],
  "11": [
    [
      "欧氏距离 L2",
      "<mrow><msub><mi>d</mi><mn>2</mn></msub><mrow><mo>(</mo><mrow><mi mathvariant=\"bold\">x</mi><mo>,</mo><mi mathvariant=\"bold\">y</mi></mrow><mo>)</mo></mrow><mo>=</mo><msqrt><mrow><munderover><mo>∑</mo><mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow><mi>d</mi></munderover><msup><mrow><mo>(</mo><mrow><msub><mi>x</mi><mi>i</mi></msub><mo>−</mo><msub><mi>y</mi><mi>i</mi></msub></mrow><mo>)</mo></mrow><mn>2</mn></msup></mrow></msqrt></mrow>"
    ],
    [
      "曼哈顿距离 L1",
      "<mrow><msub><mi>d</mi><mn>1</mn></msub><mrow><mo>(</mo><mrow><mi mathvariant=\"bold\">x</mi><mo>,</mo><mi mathvariant=\"bold\">y</mi></mrow><mo>)</mo></mrow><mo>=</mo><munderover><mo>∑</mo><mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow><mi>d</mi></munderover><mo>|</mo><mrow><msub><mi>x</mi><mi>i</mi></msub><mo>−</mo><msub><mi>y</mi><mi>i</mi></msub></mrow><mo>|</mo></mrow>"
    ]
  ],
  "12": [
    [
      "余弦相似度",
      "<mrow><mi>cos</mi><mrow><mo>(</mo><mi>θ</mi><mo>)</mo></mrow><mo>=</mo><mfrac><mrow><mi mathvariant=\"bold\">x</mi><mo>·</mo><mi mathvariant=\"bold\">y</mi></mrow><mrow><mrow><mo>‖</mo><mi mathvariant=\"bold\">x</mi><mo>‖</mo></mrow><mrow><mo>‖</mo><mi mathvariant=\"bold\">y</mi><mo>‖</mo></mrow></mrow></mfrac></mrow>"
    ]
  ],
  "13": [
    [
      "局部邻居投票",
      "<mrow><mover accent=\"true\"><mi>y</mi><mo>ˆ</mo></mover><mo>=</mo><munder><mi>argmax</mi><mi>c</mi></munder><munder><mo>∑</mo><mrow><mi>i</mi><mo>∈</mo><msub><mi>N</mi><mi>k</mi></msub><mo>(</mo><mi>x</mi><mo>)</mo></mrow></munder><mn>1</mn><mrow><mo>(</mo><mrow><msub><mi>y</mi><mi>i</mi></msub><mo>=</mo><mi>c</mi></mrow><mo>)</mo></mrow></mrow>"
    ]
  ],
  "15": [
    [
      "Z-score 标准化",
      "<mrow><mi>z</mi><mo>=</mo><mfrac><mrow><mi>x</mi><mo>−</mo><mi>μ</mi></mrow><mi>σ</mi></mfrac></mrow>"
    ],
    [
      "Min–Max 归一化",
      "<mrow><msup><mi>x</mi><mo>′</mo></msup><mo>=</mo><mfrac><mrow><mi>x</mi><mo>−</mo><msub><mi>x</mi><mi>min</mi></msub></mrow><mrow><msub><mi>x</mi><mi>max</mi></msub><mo>−</mo><msub><mi>x</mi><mi>min</mi></msub></mrow></mfrac></mrow>"
    ]
  ],
  "16": [
    [
      "Voronoi 单元",
      "<mrow><msub><mi>V</mi><mi>i</mi></msub><mo>=</mo><mo>{</mo><mi mathvariant=\"bold\">x</mi><mo>:</mo><mi>d</mi><mrow><mo>(</mo><mrow><mi mathvariant=\"bold\">x</mi><mo>,</mo><msub><mi mathvariant=\"bold\">p</mi><mi>i</mi></msub></mrow><mo>)</mo></mrow><mo>≤</mo><mi>d</mi><mrow><mo>(</mo><mrow><mi mathvariant=\"bold\">x</mi><mo>,</mo><msub><mi mathvariant=\"bold\">p</mi><mi>j</mi></msub></mrow><mo>)</mo></mrow><mo>∀</mo><mi>j</mi><mo>≠</mo><mi>i</mi><mo>}</mo></mrow>"
    ]
  ],
  "17": [
    [
      "共同观测特征集合 I",
      "<mrow><mi>d</mi><mrow><mo>(</mo><mrow><mi mathvariant=\"bold\">x</mi><mo>,</mo><mi mathvariant=\"bold\">y</mi></mrow><mo>)</mo></mrow><mo>=</mo><msqrt><mrow><munder><mo>∑</mo><mrow><mi>i</mi><mo>∈</mo><mi>I</mi></mrow></munder><msup><mrow><mo>(</mo><mrow><msub><mi>x</mi><mi>i</mi></msub><mo>−</mo><msub><mi>y</mi><mi>i</mi></msub></mrow><mo>)</mo></mrow><mn>2</mn></msup></mrow></msqrt></mrow>"
    ]
  ],
  "18": [
    [
      "加权距离",
      "<mrow><mi>d</mi><mo>=</mo><msqrt><mrow><munderover><mo>∑</mo><mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow><mi>d</mi></munderover><msub><mi>w</mi><mi>i</mi></msub><msup><mrow><mo>(</mo><mrow><msub><mi>x</mi><mi>i</mi></msub><mo>−</mo><msub><mi>y</mi><mi>i</mi></msub></mrow><mo>)</mo></mrow><mn>2</mn></msup></mrow></msqrt></mrow>"
    ],
    [
      "高维局部体积",
      "<mrow><msup><mi>r</mi><mi>d</mi></msup><mo>=</mo><mn>0.1</mn><mo>⇒</mo><mi>r</mi><mo>=</mo><msup><mn>0.1</mn><mfrac><mn>1</mn><mi>d</mi></mfrac></msup></mrow>"
    ]
  ],
  "19": [
    [
      "暴力搜索",
      "<mrow><mi>O</mi><mrow><mo>(</mo><mrow><mi>N</mi><mo>·</mo><mi>d</mi></mrow><mo>)</mo></mrow></mrow>"
    ],
    [
      "Float32 原始向量存储",
      "<mrow><mn>4</mn><mi>N</mi><mi>d</mi><mtext> bytes</mtext></mrow>"
    ]
  ],
  "22": [
    [
      "神经元",
      "<mrow><mover accent=\"true\"><mi>y</mi><mo>ˆ</mo></mover><mo>=</mo><mi>sign</mi><mrow><mo>(</mo><mrow><mn>0.3</mn><msub><mi>x</mi><mn>1</mn></msub><mo>+</mo><mn>0.3</mn><msub><mi>x</mi><mn>2</mn></msub><mo>+</mo><mn>0.3</mn><msub><mi>x</mi><mn>3</mn></msub><mo>−</mo><mn>0.4</mn></mrow><mo>)</mo></mrow></mrow>"
    ]
  ],
  "23": [
    [
      "线性得分",
      "<mrow><mi>z</mi><mo>=</mo><msup><mi mathvariant=\"bold\">w</mi><mi>T</mi></msup><mi mathvariant=\"bold\">x</mi><mo>+</mo><mi>b</mi></mrow>"
    ],
    [
      "偏置与阈值",
      "<mrow><mi>b</mi><mo>=</mo><mo>−</mo><mi>τ</mi></mrow>"
    ]
  ],
  "24": [
    [
      "硬阈值分类",
      "<mrow><mover accent=\"true\"><mi>y</mi><mo>ˆ</mo></mover><mo>=</mo><mo>{</mo><mtable columnalign=\"left left\"><mtr><mtd><mrow><mo>+</mo><mn>1</mn></mrow></mtd><mtd><mrow><mi>z</mi><mo>≥</mo><mn>0</mn></mrow></mtd></mtr><mtr><mtd><mrow><mo>−</mo><mn>1</mn></mrow></mtd><mtd><mrow><mi>z</mi><mo>&lt;</mo><mn>0</mn></mrow></mtd></mtr></mtable></mrow>"
    ]
  ],
  "25": [
    [
      "增广向量点积",
      "<mrow><msup><mi mathvariant=\"bold\">w</mi><mi>T</mi></msup><mi mathvariant=\"bold\">x</mi><mo>+</mo><mi>b</mi><mo>=</mo><mo>[</mo><mi>b</mi><mo>,</mo><msup><mi mathvariant=\"bold\">w</mi><mi>T</mi></msup><mo>]</mo><mo>[</mo><mn>1</mn><mo>;</mo><mi mathvariant=\"bold\">x</mi><mo>]</mo></mrow>"
    ]
  ],
  "26": [
    [
      "前向传播",
      "<mrow><mi>z</mi><mo>=</mo><msup><mi mathvariant=\"bold\">w</mi><mi>T</mi></msup><mi mathvariant=\"bold\">x</mi><mo>+</mo><mi>b</mi></mrow>"
    ],
    [
      "代入课件示例",
      "<mrow><mn>0.3</mn><mo>×</mo><mn>1</mn><mo>+</mo><mn>0.3</mn><mo>×</mo><mn>0</mn><mo>+</mo><mn>0.3</mn><mo>×</mo><mn>1</mn><mo>−</mo><mn>0.4</mn><mo>=</mo><mn>0.2</mn></mrow>"
    ]
  ],
  "27": [
    [
      "nn.Linear 的数学意义",
      "<mrow><mi>z</mi><mo>=</mo><msup><mi mathvariant=\"bold\">w</mi><mi>T</mi></msup><mi mathvariant=\"bold\">x</mi><mo>+</mo><mi>b</mi></mrow>"
    ]
  ],
  "28": [
    [
      "预测误差",
      "<mrow><mi>e</mi><mo>=</mo><mrow><mi>y</mi><mo>−</mo><mover accent=\"true\"><mi>y</mi><mo>ˆ</mo></mover></mrow></mrow>"
    ],
    [
      "权重更新",
      "<mrow><msup><mi mathvariant=\"bold\">w</mi><mo>′</mo></msup><mo>=</mo><mi mathvariant=\"bold\">w</mi><mo>+</mo><mi>η</mi><mrow><mo>(</mo><mrow><mi>y</mi><mo>−</mo><mover accent=\"true\"><mi>y</mi><mo>ˆ</mo></mover></mrow><mo>)</mo></mrow><mi mathvariant=\"bold\">x</mi></mrow>"
    ]
  ],
  "29": [
    [
      "线性得分",
      "<mrow><mi>z</mi><mo>=</mo><msup><mi mathvariant=\"bold\">w</mi><mi>T</mi></msup><mi mathvariant=\"bold\">x</mi><mo>+</mo><mi>b</mi></mrow>"
    ],
    [
      "误分类驱动学习",
      "<mrow><msup><mi mathvariant=\"bold\">w</mi><mo>′</mo></msup><mo>=</mo><mi mathvariant=\"bold\">w</mi><mo>+</mo><mi>η</mi><mrow><mo>(</mo><mrow><mi>y</mi><mo>−</mo><mover accent=\"true\"><mi>y</mi><mo>ˆ</mo></mover></mrow><mo>)</mo></mrow><mi mathvariant=\"bold\">x</mi></mrow>"
    ]
  ],
  "30": [
    [
      "权重更新",
      "<mrow><msup><mi mathvariant=\"bold\">w</mi><mo>′</mo></msup><mo>=</mo><mi mathvariant=\"bold\">w</mi><mo>+</mo><mi>η</mi><mrow><mo>(</mo><mrow><mi>y</mi><mo>−</mo><mover accent=\"true\"><mi>y</mi><mo>ˆ</mo></mover></mrow><mo>)</mo></mrow><mi mathvariant=\"bold\">x</mi></mrow>"
    ],
    [
      "偏置更新",
      "<mrow><msup><mi>b</mi><mo>′</mo></msup><mo>=</mo><mi>b</mi><mo>+</mo><mi>η</mi><mrow><mo>(</mo><mrow><mi>y</mi><mo>−</mo><mover accent=\"true\"><mi>y</mi><mo>ˆ</mo></mover></mrow><mo>)</mo></mrow></mrow>"
    ],
    [
      "当前样本得分变化",
      "<mrow><msup><mi>z</mi><mo>′</mo></msup><mo>=</mo><mi>z</mi><mo>+</mo><mi>η</mi><mi>e</mi><mrow><mo>(</mo><mrow><msup><mrow><mo>‖</mo><mi mathvariant=\"bold\">x</mi><mo>‖</mo></mrow><mn>2</mn></msup><mo>+</mo><mn>1</mn></mrow><mo>)</mo></mrow></mrow>"
    ]
  ]
};
const lessonCode={
  "5": {
    "file": "recommendation.py",
    "code": "# 模拟商品共购次数\npurchases = [[1, 1, 1, 0], [1, 1, 0, 0],\n             [1, 1, 1, 0], [0, 0, 0, 1], [0, 0, 1, 1]]\nnames = [\"手机\", \"手机壳\", \"耳机\", \"显示器\"]\nitem = 0\nfor i, name in enumerate(names):\n    if i != item:\n        print(name, sum(r[item] and r[i] for r in purchases))\n",
    "challenge": "把 item 改为 3，观察共购推荐。"
  },
  "7": {
    "file": "knn.py",
    "code": "import numpy as np\nfrom collections import Counter\n\ndef knn(X, y, x, k=3):\n    distances = np.linalg.norm(X - x, axis=1)\n    neighbors = np.argsort(distances)[:k]\n    return Counter(y[neighbors]).most_common(1)[0][0]\n\nX = np.array([[0, 0], [1, 1], [2, 1], [5, 5], [6, 5]])\ny = np.array([\"A\", \"A\", \"A\", \"B\", \"B\"])\nprint(knn(X, y, np.array([4, 4]), k=3))\n",
    "focus": [
      5,
      6,
      7
    ],
    "preview": 7,
    "challenge": "修改 k 或查询点，比较分类结果。运行需加载 NumPy。"
  },
  "11": {
    "file": "distance.py",
    "code": "from math import dist\nx = (0, 0)\na, b = (3, 3), (5, 0)\n\ndef manhattan(x, y):\n    return sum(abs(i - j) for i, j in zip(x, y))\n\nfor name, point in [(\"A\", a), (\"B\", b)]:\n    print(name, dist(x, point), manhattan(x, point))\n",
    "focus": [
      6
    ],
    "challenge": "修改 A、B 的坐标，寻找距离排序逆转。"
  },
  "12": {
    "file": "cosine.py",
    "code": "from math import sqrt\n\ndef cosine(x, y):\n    dot = sum(a * b for a, b in zip(x, y))\n    nx = sqrt(sum(a * a for a in x))\n    ny = sqrt(sum(b * b for b in y))\n    return dot / (nx * ny) if nx and ny else None\n\nprint(cosine([1, 2, 3], [3, 6, 9]))\n",
    "challenge": "改变第二个向量的方向或长度。"
  },
  "15": {
    "file": "feature_scaling.py",
    "code": "from math import hypot\nx = (1.70, 65)\na, b = (1.71, 75), (1.85, 66)\n\nfor factor in (1, 100):\n    da = hypot((a[0] - x[0]) * factor, a[1] - x[1])\n    db = hypot((b[0] - x[0]) * factor, b[1] - x[1])\n    print(factor, round(da, 3), round(db, 3))\n",
    "challenge": "改变特征尺度，观察最近邻。"
  },
  "18": {
    "file": "redundant_features.py",
    "code": "from math import sqrt\nfor copies in range(6):\n    a = sqrt(10 + copies)\n    b = sqrt(9 + 9 * copies)\n    print(copies, \"A\" if a < b else \"B\")\n\nfor d in (1, 2, 10, 100, 1000):\n    print(d, 0.1 ** (1 / d))\n",
    "challenge": "改变重复特征数量，观察分类结果。"
  },
  "19": {
    "file": "vector_cost.py",
    "code": "n = 100_000_000\nd = 1024\ncomparisons = n * d\nstorage_gb = n * d * 4 / 1e9\n\nprint(\"Components:\", comparisons)\nprint(\"Float32 GB:\", storage_gb)\n",
    "challenge": "将向量维度改为1536，重新估算。"
  },
  "22": {
    "file": "neuron.py",
    "code": "def neuron(x, w, b):\n    z = sum(i * j for i, j in zip(x, w)) + b\n    return 1 if z >= 0 else -1\n\nx = [1, 0, 1]\nw = [0.3, 0.3, 0.3]\nb = -0.4\nprint(neuron(x, w, b))\n",
    "focus": [
      2,
      3
    ],
    "challenge": "改变输入和权重，寻找判断逆转。"
  },
  "23": {
    "file": "perceptron_inference.py",
    "code": "def neuron(x, w, b):\n    z = sum(i * j for i, j in zip(x, w)) + b\n    return 1 if z >= 0 else -1\n\nx = [1, 0, 1]\nw = [0.3, 0.3, 0.3]\nb = -0.4\nprint(neuron(x, w, b))\n",
    "focus": [
      2,
      3
    ],
    "challenge": "改变输入和权重，寻找判断逆转。"
  },
  "24": {
    "file": "activation.py",
    "code": "def hard_threshold(score, threshold=60):\n    return 1 if score >= threshold else -1\n\nfor score in [59, 60, 61]:\n    print(score, hard_threshold(score))\n",
    "challenge": "修改阈值，观察硬决策。"
  },
  "25": {
    "file": "bias.py",
    "code": "x = [1, 0, 1]\nw = [0.3, 0.3, 0.3]\nb = -0.4\nz1 = sum(i * j for i, j in zip(x, w)) + b\nz2 = sum(i * j for i, j in zip([1] + x, [b] + w))\nprint(z1, z2)\n",
    "challenge": "修改 w、x、b，验证两种计算形式。"
  },
  "26": {
    "file": "forward.py",
    "code": "x = [1, 0, 1]\nw = [0.3, 0.3, 0.3]\nb = -0.4\ncontributions = [i * j for i, j in zip(x, w)]\nz = sum(contributions) + b\ny = 1 if z >= 0 else -1\nprint(contributions, z, y)\n",
    "challenge": "改变一个输入，观察前向传播。"
  },
  "27": {
    "file": "linear.py",
    "runtime": "local",
    "code": "import torch\nfrom torch import nn\n\nlayer = nn.Linear(3, 1)\nx = torch.tensor([1., 0., 1.])\nz = layer(x)\ny = torch.where(z >= 0, 1, -1)\nprint(layer.weight, layer.bias)\nprint(z, y)\n",
    "focus": [
      4,
      6,
      7
    ],
    "preview": 9,
    "challenge": "PyTorch 示例支持编辑、复制，需要在本地 PyTorch 环境运行。"
  },
  "29": {
    "file": "perceptron.py",
    "code": "from itertools import product\n\nX = list(product([0, 1], repeat=3))\nlabels = [1 if sum(x) >= 2 else -1 for x in X]\nw = [0.0] * 3\nb, eta = 0.0, 0.1\n\nfor epoch in range(100):\n    mistakes = 0\n    for x, y in zip(X, labels):\n        z = sum(a * v for a, v in zip(w, x)) + b\n        pred = 1 if z >= -1e-10 else -1\n        e = y - pred\n        if e:\n            w = [a + eta * e * v for a, v in zip(w, x)]\n            b += eta * e\n            mistakes += 1\n    print(epoch + 1, mistakes, w, round(b, 3))\n    if mistakes == 0:\n        break\n",
    "focus": [
      13,
      15,
      16
    ],
    "challenge": "修改 eta 或样本顺序，观察收敛过程。"
  },
  "30": {
    "file": "weight_update.py",
    "code": "x = [1, 0, 1]\nw = [0.1, 0.1, 0.1]\nb, eta, y = -0.3, 0.1, 1\nz = sum(a * v for a, v in zip(w, x)) + b\npred = 1 if z >= 0 else -1\ne = y - pred\nw = [a + eta * e * v for a, v in zip(w, x)]\nb += eta * e\nnew_z = sum(a * v for a, v in zip(w, x)) + b\nprint(\"Before:\", z, \"After:\", new_z)\nprint(\"Weights:\", w, \"Bias:\", b)\n",
    "focus": [
      7,
      8
    ],
    "challenge": "改动 eta，观察更新前后的得分。"
  }
};

const workerSource="self.onmessage=async({data})=>{\n  try {\n    self.postMessage({kind:\"state\",text:\"正在加载 Python 运行时…\"});\n    importScripts(\"https://cdn.jsdelivr.net/pyodide/v0.27.7/full/pyodide.js\");\n    const py=await loadPyodide({indexURL:\"https://cdn.jsdelivr.net/pyodide/v0.27.7/full/\"});\n    py.setStdout({batched:text=>self.postMessage({kind:\"stdout\",text})});\n    py.setStderr({batched:text=>self.postMessage({kind:\"stderr\",text})});\n    self.postMessage({kind:\"state\",text:\"正在加载示例依赖…\"});\n    await py.loadPackagesFromImports(data.code);\n    self.postMessage({kind:\"state\",text:\"运行中…\"});\n    await py.runPythonAsync(data.code);\n    self.postMessage({kind:\"done\",text:\"运行结束\"});\n  } catch(error) {self.postMessage({kind:\"error\",text:String(error)})}\n};";

// Shared by the React and standalone editions; no editor dependency is required.
const escapeCode=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const keywords=new Set("False None True and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield".split(" "));
const builtins=new Set("abs all any bool dict enumerate float int len list max min print range round set sorted str sum tuple zip".split(" "));
function highlightedLine(line){
  const token=/(#.*$)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|(\b\d[\d_]*(?:\.\d*)?(?:[eE][+-]?\d+)?\b)|([A-Za-z_]\w*)|([^\w\s])/g;
  let output="",last=0,expectName=false;
  for(const m of line.matchAll(token)){
    output+=escapeCode(line.slice(last,m.index));
    const t=m[0];
    const kind=m[1]?"comment":m[2]?"string":m[3]?"number":m[4]?(keywords.has(t)?"keyword":expectName?"function":builtins.has(t)?"builtin":"identifier"):"operator";
    if(m[4])expectName=t==="def"||t==="class";
    output+='<span class="syn-'+kind+'">'+escapeCode(t)+'</span>';
    last=m.index+t.length;
  }
  return output+escapeCode(line.slice(last));
}
function codeLines(code,focus=[]){
  return code.replace(/\n$/,"").split("\n").map((line,i)=>'<div class="code-line'+(focus.includes(i+1)?' line-focus':'')+'"><span class="code-num" aria-hidden="true">'+(i+1)+'</span><code>'+highlightedLine(line)+'</code></div>').join("");
}
function highlightPlain(code){return code.split("\n").map(highlightedLine).join("\n")+"\n"}
function requestEditor(){document.querySelector(".workbench")?.dispatchEvent(new CustomEvent("lesson:open-code"))}
function htmlButton(label,cls,onClick){
  const b=document.createElement("button");b.type="button";b.className=cls;b.textContent=label;b.addEventListener("click",onClick);return b;
}
function enhanceTeachingMaterials(root,page){
  const body=root?.querySelector(".lab-body");if(!body)return;
  const formulas=lessonFormulas[page],sample=lessonCode[page];
  if(formulas?.length){
    const panel=document.createElement("section");panel.className="formula-panel";panel.setAttribute("aria-label","核心公式");
    const title=document.createElement("div");title.className="formula-heading";title.textContent="核心公式 / FORMULA";
    const grid=document.createElement("div");grid.className="formula-grid";
    for(const [label,expression] of formulas){
      const cell=document.createElement("div");cell.className="formula-cell";
      const name=document.createElement("span");name.className="formula-label";name.textContent=label;
      const math=document.createElement("div");math.className="formula-expression";
      math.innerHTML='<math xmlns="http://www.w3.org/1998/Math/MathML" display="block" aria-label="'+escapeCode(label)+'">'+expression+'</math>';
      cell.append(name,math);grid.append(cell);
    }
    panel.append(title,grid);body.prepend(panel);
    if([25,27].includes(page))root.querySelector(".math")?.remove();
  }
  if(sample&&[7,27].includes(page)){
    const old=root.querySelector("pre");
    if(old){
      const box=document.createElement("section");box.className="code-preview";box.setAttribute("aria-label","Python 代码示例");
      const header=document.createElement("div");header.className="code-preview-header";
      const file=document.createElement("span");file.textContent=sample.file+" · Python";
      header.append(file,htmlButton("编辑完整代码 ↗","code-action",requestEditor));
      const code=document.createElement("div");code.className="code-preview-body";
      code.innerHTML=codeLines(sample.code.split("\n").slice(0,sample.preview||9).join("\n"),sample.focus);
      box.append(header,code);old.replaceWith(box);
    }
    if(page===27){const caption=root.querySelector(".caption");if(caption)caption.textContent="可编辑代码；PyTorch 需在本地环境执行。"}
  }else if(sample){
    const link=document.createElement("div");link.className="code-lesson-link";
    link.append(htmlButton("打开 Python 示例 · "+sample.file,"code-open",requestEditor));
    body.append(link);
  }
}
// Python is optional, initialized only on explicit Run; all editing is offline.
function mountCodeEditor(root,page,variant=""){
  if(!root)return ()=>{};
  const originals=sourceCodeVariants[page]||[];
  const choices=[...originals,...(lessonCode[page]?[{...lessonCode[page],id:"supplement",label:"课堂实验 · "+lessonCode[page].file}]:[])];
  let cleanup=()=>{};
  const open=id=>{cleanup();const sample=choices.find(v=>v.id===id)||choices.find(v=>v.id==="supplement")||choices[0];cleanup=mountEditorInstance(root,page,sample,choices,open)};
  open(variant);return ()=>cleanup();
}
function mountEditorInstance(root,page,sample,choices,onChoice){
  if(!root)return ()=>{};
  root.replaceChildren();
  if(!sample){
    const empty=document.createElement("div");empty.className="code-empty";empty.textContent="本页以概念或图解为主，暂未配置独立的 Python 示例。";
    root.append(empty);return ()=>root.replaceChildren();
  }
  const storageKey="hint-code-draft-v1:"+page+(sample.id&&sample.id!=="supplement"?":"+sample.id:"");
  let draft=sample.code;
  try{const value=localStorage.getItem(storageKey);if(value!==null)draft=value}catch{}
  let worker=null,workerUrl=null,timer=0,disposed=false;
  const editor=document.createElement("div");editor.className="code-editor";
  const toolbar=document.createElement("div");toolbar.className="code-editor-toolbar";
  const file=document.createElement("div");file.className="code-editor-file";file.textContent=sample.file+"  ·  Python";
  const status=document.createElement("span");status.className="code-editor-status";status.setAttribute("aria-live","polite");
  const commands=document.createElement("div");commands.className="code-editor-actions";
  const area=document.createElement("div");area.className="code-editor-area";
  const gutter=document.createElement("div");gutter.className="editor-gutter";gutter.setAttribute("aria-hidden","true");
  const nums=document.createElement("div");nums.className="editor-line-numbers";gutter.append(nums);
  const surface=document.createElement("div");surface.className="editor-surface";
  const paint=document.createElement("pre");paint.className="editor-paint";paint.setAttribute("aria-hidden","true");
  const input=document.createElement("textarea");input.className="editor-input";input.setAttribute("aria-label","Python 代码编辑器");input.spellcheck=false;input.autocapitalize="off";input.autocomplete="off";input.wrap="off";input.value=draft;
  surface.append(paint,input);area.append(gutter,surface);
  const output=document.createElement("div");output.className="code-output";output.hidden=true;
  const outputHead=document.createElement("div");outputHead.className="code-output-heading";outputHead.textContent="OUTPUT";
  const outputBody=document.createElement("pre");outputBody.className="code-output-text";outputBody.setAttribute("role","log");
  output.append(outputHead,outputBody);
  const hint=document.createElement("div");hint.className="code-editor-hint";hint.textContent=sample.challenge;
  function syncScroll(){paint.style.transform="translate("+(-input.scrollLeft)+"px,"+(-input.scrollTop)+"px)";nums.style.transform="translateY("+(-input.scrollTop)+"px)"}
  function redraw(){paint.innerHTML=highlightPlain(input.value);nums.textContent=input.value.split("\n").map((_,i)=>i+1).join("\n");syncScroll()}
  function save(){try{localStorage.setItem(storageKey,input.value)}catch{}status.textContent=input.value===sample.code?"原始示例":"草稿已保存";redraw()}
  function insert(str,start=input.selectionStart,end=input.selectionEnd){input.setRangeText(str,start,end,"end");save()}
  input.addEventListener("input",save);input.addEventListener("scroll",syncScroll);
  input.addEventListener("keydown",event=>{
    if(event.key==="Tab"&&!event.shiftKey){event.preventDefault();event.stopPropagation();insert("    ")}
    if(event.key==="Enter"&&!event.ctrlKey&&!event.metaKey){
      const before=input.value.slice(0,input.selectionStart).split("\n").at(-1)||"";
      const leading=before.match(/^\s*/)?.[0]||"";
      event.preventDefault();event.stopPropagation();insert("\n"+leading+(before.trimEnd().endsWith(":")?"    ":""));
    }
    if((event.ctrlKey||event.metaKey)&&event.key==="Enter"&&sample.runtime!=="local"){event.preventDefault();event.stopPropagation();if(!worker)run()}
  });
  function appendOutput(text){
    output.hidden=false;const next=outputBody.textContent+text+"\n";
    outputBody.textContent=next.length>30000?next.slice(-30000):next;outputBody.scrollTop=outputBody.scrollHeight;
  }
  function stop(message){
    if(worker){worker.terminate();worker=null}
    if(workerUrl){URL.revokeObjectURL(workerUrl);workerUrl=null}
    if(timer){clearTimeout(timer);timer=0}
    if(!disposed){runButton.disabled=sample.runtime==="local";stopButton.disabled=true;if(message){status.textContent=message;appendOutput(message)}}
  }
  function run(){
    if(worker||sample.runtime==="local")return;
    output.hidden=false;outputBody.textContent="";status.textContent="正在初始化 Python…";runButton.disabled=true;stopButton.disabled=false;
    try{
      workerUrl=URL.createObjectURL(new Blob([workerSource],{type:"text/javascript"}));worker=new Worker(workerUrl);
      worker.onmessage=event=>{
        if(disposed)return;const {kind,text}=event.data;
        if(kind==="state")status.textContent=text;
        else if(kind==="stdout"||kind==="stderr")appendOutput(text);
        else if(kind==="done"){status.textContent=text;stop()}
        else if(kind==="error")stop("运行错误："+text);
      };
      worker.onerror=event=>stop("无法加载或执行 Python："+event.message);
      timer=setTimeout(()=>stop("运行已超时，可以重新尝试。首次加载需要联网。"),120000);
      worker.postMessage({code:input.value});
    }catch(error){stop("无法启动 Python："+String(error))}
  }
  const runButton=htmlButton(sample.runtime==="local"?"本地 PyTorch":"运行 Python","editor-run",run);
  runButton.disabled=sample.runtime==="local";
  runButton.title=sample.runtime==="local"?"PyTorch 不在浏览器中执行":"首次运行需联网加载 Python；Ctrl/Cmd + Enter";
  const stopButton=htmlButton("停止","editor-button",()=>stop("已停止"));stopButton.disabled=true;
  const copy=htmlButton("复制","editor-button",async()=>{
    try{await navigator.clipboard.writeText(input.value);status.textContent="已复制"}catch{input.focus();input.select();status.textContent="已选中，请使用 Ctrl/Cmd + C 复制"}
  });
  const reset=htmlButton("恢复原始代码","editor-button",()=>{stop();input.value=sample.code;input.scrollTop=0;input.scrollLeft=0;save();output.hidden=true;outputBody.textContent=""});
  let disposeSelect=()=>{};
  if(choices.length>1){const choose=document.createElement("select");choose.setAttribute("aria-label","代码版本");choose.dataset.wide="true";choices.forEach(v=>{const opt=document.createElement("option");opt.value=v.id;opt.textContent=v.label;choose.append(opt)});choose.value=sample.id;file.textContent="";file.append(choose);choose.addEventListener("change",()=>onChoice(choose.value));}
  commands.append(runButton,stopButton,copy,reset);toolbar.append(file,status,commands);editor.append(toolbar,area,hint,output);root.append(editor);
  if(choices.length>1)disposeSelect=mountSelect(file.querySelector("select"));
  status.textContent=draft===sample.code?"原始示例":"已恢复草稿";redraw();
  return ()=>{disposed=true;stop();disposeSelect();root.replaceChildren()};
}

// Shared accessible controls. Popup is outside the scaled/clipped artboard, inside fullscreen.
const controllers=new WeakMap();let activeMenu=null,serial=0;
function closeControlMenu(focus=false){activeMenu?.close(focus)}
function syncSelect(select){controllers.get(select)?.sync()}
function syncRange(input){if(!input||input.type!=="range")return;const min=Number(input.min||0),max=Number(input.max||100);input.style.setProperty("--range-progress",Math.max(0,Math.min(100,100*(Number(input.value)-min)/(max-min||1)))+"%")}
function pressControl(button,pressed){if(!button)return;button.classList.toggle("active",Boolean(pressed));button.setAttribute("aria-pressed",String(Boolean(pressed)))}
function mountSelect(select){
  if(!select)return ()=>{};
  if(controllers.has(select))return controllers.get(select).dispose;
  const label=select.getAttribute("aria-label")||"选择选项";
  let host=select.parentElement;
  if(!host.classList.contains("ui-select-host")){const wrap=document.createElement("span");wrap.className="ui-select-host";select.before(wrap);wrap.append(select);host=wrap}
  const trigger=document.createElement("button");trigger.type="button";trigger.className="ui-select-trigger";trigger.setAttribute("role","combobox");trigger.setAttribute("aria-label",label);trigger.setAttribute("aria-haspopup","listbox");trigger.setAttribute("aria-expanded","false");
  const text=document.createElement("span");text.className="ui-select-value";
  const icon=document.createElement("span");icon.className="ui-select-chevron";icon.setAttribute("aria-hidden","true");
  trigger.append(text,icon);host.append(trigger);
  select.classList.add("ui-select-native");select.hidden=true;select.tabIndex=-1;select.setAttribute("aria-hidden","true");
  function sync(){text.textContent=select.selectedOptions[0]?.textContent?.trim()||"请选择";trigger.disabled=select.disabled;trigger.title=label+"："+text.textContent}
  function show(){
    if(trigger.disabled)return;
    if(activeMenu?.trigger===trigger){closeControlMenu(true);return}
    closeControlMenu(false);
    const portal=document.querySelector(".control-portal");if(!portal)return;
    const menu=document.createElement("div");menu.className="ui-select-menu";menu.id="select-list-"+(++serial);menu.setAttribute("role","listbox");menu.setAttribute("aria-label",label);
    const options=Array.from(select.options);let idx=Math.max(0,select.selectedIndex),typed="",time=0;
    const items=options.map((opt,i)=>{
      const row=document.createElement("div");row.className="ui-select-option";row.id=menu.id+"-"+i;row.dataset.value=opt.value;row.setAttribute("role","option");row.setAttribute("aria-selected",String(i===select.selectedIndex));if(opt.disabled)row.setAttribute("aria-disabled","true");
      const name=document.createElement("span");name.textContent=opt.dataset.menuLabel||opt.textContent;
      const check=document.createElement("span");check.className="ui-option-check";check.textContent=i===select.selectedIndex?"✓":"";check.setAttribute("aria-hidden","true");
      row.append(name,check);row.addEventListener("pointermove",()=>{if(!opt.disabled)highlight(i,false)});row.addEventListener("pointerdown",e=>e.preventDefault());row.addEventListener("click",()=>choose(i));menu.append(row);return row;
    });
    portal.append(menu);trigger.setAttribute("aria-expanded","true");trigger.setAttribute("aria-controls",menu.id);
    function position(){
      if(!trigger.isConnected){closeControlMenu(false);return}
      const a=trigger.getBoundingClientRect(),w=portal.closest(".workspace").getBoundingClientRect();
      const left=Math.max(0,w.left)+8,right=Math.min(innerWidth,w.right)-8,top=Math.max(0,w.top)+8,bottom=Math.min(innerHeight,w.bottom)-8;
      if(a.bottom<top||a.top>bottom||a.right<left||a.left>right){closeControlMenu(false);return}
      const below=bottom-a.bottom-5,above=a.top-top-5;
      const width=Math.max(60,Math.min(right-left,Math.max(a.width,select.dataset.wide==="true"?280:170)));
      const maxHeight=Math.max(32,Math.min(312,Math.max(above,below)));
      menu.style.width=width+"px";menu.style.maxHeight=maxHeight+"px";
      const height=Math.min(menu.scrollHeight+2,maxHeight);
      menu.style.left=Math.max(left,Math.min(a.left,right-width))+"px";
      menu.style.top=Math.max(top,Math.min(bottom-height,below>=height||below>=above?a.bottom+5:a.top-height-5))+"px";
    }
    function highlight(i,scroll=true){
      if(!items.length)return;
      idx=Math.max(0,Math.min(items.length-1,i));items.forEach((r,j)=>r.classList.toggle("highlighted",idx===j));trigger.setAttribute("aria-activedescendant",items[idx].id);
      if(scroll){const r=items[idx];if(r.offsetTop<menu.scrollTop)menu.scrollTop=r.offsetTop;else if(r.offsetTop+r.offsetHeight>menu.scrollTop+menu.clientHeight)menu.scrollTop=r.offsetTop+r.offsetHeight-menu.clientHeight}
    }
    function choose(i){
      if(!options[i]||options[i].disabled)return;
      const next=options[i].value,changed=select.value!==next;
      closeControlMenu(true);select.value=next;sync();
      if(changed){select.dispatchEvent(new Event("input",{bubbles:true}));select.dispatchEvent(new Event("change",{bubbles:true}))}
    }
    function outside(e){if(!menu.contains(e.target)&&!trigger.contains(e.target))closeControlMenu(false)}
    function focusAway(e){if(e.target!==trigger&&!menu.contains(e.target))closeControlMenu(false)}
    function scroll(e){if(!menu.contains(e.target))position()}
    function key(e){
      if(e.key==="Tab"){closeControlMenu(false);return}
      const k=e.key;if(!["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Home","End","PageUp","PageDown","Enter"," ","Escape"].includes(k)&&k.length!==1)return;
      e.preventDefault();e.stopPropagation();
      if(k==="Escape"){closeControlMenu(true);return}
      if(k==="Enter"||k===" "){choose(idx);return}
      let target=idx,step=1;
      if(k==="ArrowDown"||k==="ArrowRight")target++;else if(k==="ArrowUp"||k==="ArrowLeft"){target--;step=-1}
      else if(k==="Home")target=0;else if(k==="End"){target=items.length-1;step=-1}
      else if(k==="PageDown")target+=8;else if(k==="PageUp"){target-=8;step=-1}
      else if(!e.ctrlKey&&!e.metaKey&&!e.altKey){
        const now=Date.now();typed=(now-time<650?typed:"")+k.toLowerCase();time=now;
        const start=options.findIndex(o=>!o.disabled&&(o.dataset.menuLabel||o.textContent).toLowerCase().startsWith(typed));
        if(start>=0)highlight(start);return;
      }else return;
      target=Math.max(0,Math.min(items.length-1,target));while(options[target]?.disabled&&target+step>=0&&target+step<items.length)target+=step;
      highlight(target);
    }
    function close(restore){
      document.removeEventListener("pointerdown",outside,true);document.removeEventListener("focusin",focusAway);document.removeEventListener("scroll",scroll,true);window.removeEventListener("resize",position);document.removeEventListener("fullscreenchange",position);trigger.removeEventListener("keydown",key);
      menu.remove();trigger.setAttribute("aria-expanded","false");trigger.removeAttribute("aria-controls");trigger.removeAttribute("aria-activedescendant");activeMenu=null;
      if(restore&&trigger.isConnected)trigger.focus({preventScroll:true});
    }
    activeMenu={trigger,close};document.addEventListener("pointerdown",outside,true);document.addEventListener("focusin",focusAway);document.addEventListener("scroll",scroll,true);window.addEventListener("resize",position);document.addEventListener("fullscreenchange",position);trigger.addEventListener("keydown",key);
    trigger.focus({preventScroll:true});position();highlight(idx);
  }
  function startKey(e){if(trigger.getAttribute("aria-expanded")==="true")return;if(["Enter"," ","ArrowDown","ArrowUp"].includes(e.key)){e.preventDefault();e.stopPropagation();show()}}
  trigger.addEventListener("click",show);trigger.addEventListener("keydown",startKey);select.addEventListener("change",sync);sync();
  function dispose(){if(activeMenu?.trigger===trigger)closeControlMenu(false);trigger.remove();select.removeEventListener("change",sync);select.classList.remove("ui-select-native");select.hidden=false;select.removeAttribute("aria-hidden");select.removeAttribute("tabindex");controllers.delete(select)}
  controllers.set(select,{sync,dispose});return dispose;
}
function initExperimentControls(root){
  root.querySelectorAll("select").forEach(mountSelect);
  root.querySelectorAll('input[type="range"]').forEach(input=>{syncRange(input);input.addEventListener("input",()=>syncRange(input))});
  root.querySelectorAll(".controls button").forEach(button=>{if(button.hasAttribute("aria-pressed"))button.classList.toggle("active",button.getAttribute("aria-pressed")==="true")});
}
// Accessible IDE splitters. CSS variables persist independently from slide state.
function installPanelResize(root){
  if(!root)return ()=>{};
  const storageKey="hint-classroom-panels-v1";
  const defaults={sidebar:238,dock:116,codeDock:310};
  let mode="normal";const sizeKey=axis=>axis==="dock"&&mode==="code"?"codeDock":axis;
  let saved={...defaults};
  try{const s=JSON.parse(localStorage.getItem(storageKey)||"{}");for(const k of ["sidebar","dock","codeDock"])if(Number.isFinite(s[k]))saved[k]=s[k]}catch{}
  let drag=null;
  const workspace=()=>root.querySelector(".workspace");
  const bounds=axis=>{
    if(axis==="sidebar")return [160,Math.max(160,Math.min(500,root.clientWidth*.48,root.clientWidth-340))];
    const w=workspace(),h=w?.clientHeight||root.clientHeight,bar=w?.querySelector(".editorbar")?.offsetHeight||42;
    return [64,Math.max(64,Math.min(h*.63,h-bar-35-160))];
  };
  function apply(axis,n,persist=false){
    const [min,max]=bounds(axis),v=Math.round(Math.max(min,Math.min(max,n)));
    root.style.setProperty(axis==="sidebar"?"--sidebar-width":"--dock-height",v+"px");
    const handle=root.querySelector('[data-resize="'+axis+'"]');
    if(handle){handle.setAttribute("aria-valuemin",String(Math.round(min)));handle.setAttribute("aria-valuemax",String(Math.round(max)));handle.setAttribute("aria-valuenow",String(v));handle.setAttribute("aria-valuetext",v+" 像素")}
    if(persist){saved[sizeKey(axis)]=v;try{localStorage.setItem(storageKey,JSON.stringify(saved))}catch{}}
    return v;
  }
  function read(axis){return parseFloat(root.style.getPropertyValue(axis==="sidebar"?"--sidebar-width":"--dock-height"))||defaults[axis]}
  function refresh(){for(const k of ["sidebar","dock"])apply(k,saved[sizeKey(k)])}
  function changeDockMode(e){mode=e.detail==="code"?"code":"normal";refresh()}
  root.addEventListener("lesson:dock-mode",changeDockMode);
  function down(e){
    const h=e.target.closest?.("[data-resize]");if(!h||e.button!==0||h.closest(".dock.collapsed"))return;
    const axis=h.dataset.resize;drag={axis,h,id:e.pointerId,start:axis==="sidebar"?e.clientX:e.clientY,size:read(axis)};
    closeControlMenu(false);e.preventDefault();h.focus({preventScroll:true});h.setPointerCapture(e.pointerId);root.classList.add("panel-resizing",axis+"-resizing");
  }
  function move(e){
    if(!drag||e.pointerId!==drag.id)return;
    const delta=(drag.axis==="sidebar"?e.clientX:e.clientY)-drag.start;
    apply(drag.axis,drag.size+(drag.axis==="sidebar"?delta:-delta));
  }
  function end(e){if(!drag||e.pointerId!==drag.id)return;apply(drag.axis,read(drag.axis),true);root.classList.remove("panel-resizing",drag.axis+"-resizing");drag=null}
  function key(e){
    const h=e.target.closest?.("[data-resize]");if(!h)return;
    const axis=h.dataset.resize,step=e.shiftKey?48:12,[min,max]=bounds(axis);let v=read(axis);
    if(e.key==="Home")v=min;else if(e.key==="End")v=max;
    else if(axis==="sidebar"&&["ArrowLeft","ArrowRight"].includes(e.key))v+=e.key==="ArrowRight"?step:-step;
    else if(axis==="dock"&&["ArrowUp","ArrowDown"].includes(e.key))v+=e.key==="ArrowUp"?step:-step;
    else return;
    e.preventDefault();e.stopPropagation();apply(axis,v,true);
  }
  function dbl(e){const h=e.target.closest?.("[data-resize]");if(h){e.preventDefault();apply(h.dataset.resize,defaults[sizeKey(h.dataset.resize)],true)}}
  root.addEventListener("pointerdown",down);root.addEventListener("pointermove",move);root.addEventListener("pointerup",end);root.addEventListener("pointercancel",end);root.addEventListener("keydown",key);root.addEventListener("dblclick",dbl);
  const ro=new ResizeObserver(()=>{if(!drag)refresh()});ro.observe(root);if(workspace())ro.observe(workspace());
  document.addEventListener("fullscreenchange",refresh);window.addEventListener("resize",refresh);refresh();
  return ()=>{root.removeEventListener("lesson:dock-mode",changeDockMode);ro.disconnect();document.removeEventListener("fullscreenchange",refresh);window.removeEventListener("resize",refresh);root.removeEventListener("pointerdown",down);root.removeEventListener("pointermove",move);root.removeEventListener("pointerup",end);root.removeEventListener("pointercancel",end);root.removeEventListener("keydown",key);root.removeEventListener("dblclick",dbl)};
}

"use strict";
const P=[
["课程封面","离开大模型，我们还能创造智能吗？","假如不能调用任何大模型 API，企业给你一百万条历史数据，你还能做出购买意向分类器吗？","AI 的使用方法不等于 AI 的构造方法。","让学生先举手。强调本章研究的是从数据构造判断机制，不是拒绝使用大模型。","flow","历史数据|学习算法|新样本判断"],
["其他分类器","为什么人类发明了这么多分类器？","已经学过决策树，为什么还需要 KNN、神经网络、SVM 和贝叶斯？","不同分类器具有不同假设、表达能力、泛化和计算成本。","承接决策树与过拟合。不要直接报目录；用后面的实验验证每一种方法的边界。","flow","同一个问题|不同归纳假设|不同决策"],
["六大模块与统一主线","六种方法，一条主线：决策边界与泛化","面对未知病例，你会查规则、找相似病例，还是请专家会诊？","分类器代表不同的归纳机制；评估则决定什么样的错误更重要。","医生类比仅帮助理解，不等于临床算法。依次引出决策树、KNN、神经网络、SVM、贝叶斯、集成与不平衡。","overview"],
["最近邻分类器","没有训练，也能分类？","如果不拟合模型，只保存带标签的历史样本，能否作出新判断？","朴素 KNN 属于惰性学习，主要计算发生在查询时。","Eager Learning 是预先建模，不是 Active Learning。预处理及索引仍需成本。","memory"],
["Amazon 推荐系统","相似性如何变成商业价值？","一个用户刚买了手机，接下来推荐手机壳还是显示器？","商品共现可以用于推荐；物品协同过滤与 KNN 共享邻近检索思想，但不是同一算法。","使用虚构的购买矩阵计算共现。追问一亿用户和商品如何检索。Amazon 2003 论文链接供课后阅读。","amazon"],
["基本原理","像鸭子的东西一定是鸭子吗？","先观察画面中的未知动物：它属于哪一类？你依据的是哪一种特征？","相似性依赖特征表示和距离度量。","切换特征，让学生观察最近邻变化。此处属性是教学抽象，不是生物分类学标准。","duck"],
["KNN 算法流程","三步实现一个分类器","没有 loss、梯度、epoch，为什么仍能作出机器学习预测？","计算距离 → 找 K 个邻居 → 多数投票。","现场展示 NumPy 实现。奇数 K 并不保证多类投票无平局；这里示例为二类。","code"],
["未知五角星","你认为它属于 A 还是 B？","先不要计算，凭直觉选边，再说明依据。","把直觉变成算法，需要明确距离和邻居数量。","先投票再揭示结果。画布为原图布局的教学重构；拖动星星可以制造不同结果。","knn"],
["K = 3","谁拥有投票权？","为什么最近的三个样本拥有同等投票权？","多数投票是一种假设，也可以使用距离加权投票。","默认 1 个 A、2 个 B。尝试距离加权并拖动查询点。","knn"],
["K = 6","同一个对象，答案为什么变了？","数据和待分类点不变，仅改变 K，为什么预测可能相反？","K 是超参数，应在验证数据上选择，而不是看测试答案调参。","默认 4 个 A、2 个 B；K=10 平票。圆以查询点为中心，修正原示意图的圆心。","knn"],
["距离度量","谁离我更近？","从原点出发，A=(3,3)，B=(5,0)。直线走与沿网格走，谁更近？","欧氏距离和曼哈顿距离可能改变邻居排序。","联系理想化街区及城市调度。真实路网行驶时间另需考虑路况和约束。","metric"],
["余弦相似度","同样的距离，不同的相似性","两组词项向量的欧氏距离相同，但共同词项数不同，怎么区分？","余弦比较方向，对正比例缩放不敏感；零向量需要特殊处理。","第一组余弦 10/11，第二组为 0。切换向量长度，连接词频表示与语义 Embedding。","cosine"],
["确定 K 值","参考更多经验一定更好吗？","毕业规划应该参考一个相似学长，还是全校毕业生？","K 小通常方差高；K 大通常偏差高。最佳 K 依赖数据。","把 K 取到全部训练样本，局部性消失。可引出自适应 K 与半径邻居。","knn"],
["决策边界","异常点值得被单独照顾吗？","蓝色区域中的一个红点究竟是错误标注，还是新发现？","增大 K 往往平滑边界，但可能忽略真实少数模式。","切换 K、点击加入样本。边界为每个网格点真实计算所得，数据为模拟。","boundary"],
["标准化与归一化","同一个人，只换单位就变了类别？","身高用米或厘米，体重始终用 kg，最近邻会变化吗？","特征尺度隐含距离权重；标准化应在训练集拟合。","米→厘米，B→A。标准化不意味着业务重要性相同，可引出度量学习。","units"],
["Voronoi 图","消防站应该服务哪些区域？","如果城市的每个地点都归最近的消防站，覆盖范围如何划分？","1-NN 的 Voronoi 单元由最近站点决定；同类单元之间不是分类边界。","点击地图增加站点。仅按直线距离划分，不等于真实消防调度范围。","voronoi"],
["缺失值","不知道，不等于不相似","电影用户 A 仅有一项评分且完全相同，B 四项评分接近，你信谁？","共同属性上的距离与比较依据的充分程度是两个问题。","讨论缺失原因：没看过、不愿评分、没有推荐。填补、删除和按共同属性比较都有假设。","missing"],
["无关和冗余属性","没有增加信息，却改变了结果？","如果把一个已有特征复制十次，机器为什么可能改变分类？","冗余特征相当于重复加权；高维无关特征会干扰距离。","复制特征1；高维实验假设单位超立方体均匀分布。真实数据可能具有低维流形结构。","duplicate"],
["提高分类效率","一亿个向量，100ms 如何检索？","不逐个比较全部向量，能不能找到足够好的邻居？","ANN 用一定召回率换取速度；索引也有构建、内存与更新成本。","一亿个 1024 维 Float32 向量约 409.6 GB。介绍 KD-Tree、LSH、IVF、HNSW、PQ；FAISS 是检索库，Milvus 是向量数据库。","search"],
["人工神经网络","记住经验，还是从经验中学习规律？","背下十年试卷与理解数学规律，面对新试卷时各有什么优劣？","神经网络把规律编码进参数；KNN 保留样本。两者都可能泛化或记忆。","连接 RAG 和参数化/非参数化记忆，不要把记忆和抽象描述成互斥。","memory"],
["三输入黑箱","你能反推出黑箱中的规则吗？","核心技术、市场、团队，满足至少两项则通过。只看输入输出，能推测规则吗？","监督学习通过输入和正确标签推断规律。","先逐个切换输入，观察黑箱。学生说出多数规则后再进入第22页。","blackbox"],
["拆开神经元","四个参数的人工智能","三个权重都是 0.3，阈值 0.4，这个模型能实现多数规则吗？","加权求和加偏置，再通过激活函数进行分类。","对照 8 种输入。它是一个阈值单元，不是对真实投资价值的评估。","neuron"],
["感知机","谁决定证据的重要性？","两个投资人看到相同事实，却给出不同结论。为什么？","权重决定特征作用，偏置决定阈值。","切换输入并调整全部权重。强调这些权重最终可以由数据学习。","weights"],
["Sign 激活函数","59 分与 60 分，差别究竟多大？","为什么连续的输入只差一点，离散决策却突然改变？","硬阈值将连续分数转为类别；标准 sign 在 0 点返回 0。","本实验规定 60 分及格即 +1。硬阈值梯度几乎处处为零，在 0 点不可导。","sign"],
["偏置的统一表达","为什么人为增加一个永远等于 1 的输入？","w·x+b 和扩展向量点积有什么区别？","将 x₀=1、w₀=b，可把偏置纳入统一向量形式。","展示两种表达计算结果相同；框架常单独存储偏置。","bias"],
["前向推理","让五个学生成为一个神经网络","三人输入、一人加权求和、一人执行激活；给定 (1,0,1) 会怎样？","前向推理是用已有参数计算输出，不等于训练。","让学生报出各项贡献，再求和 0.2。追问预测错误时该怎么办。","neuron"],
["PyTorch 实现","框架到底帮我们做了什么？","自己写矩阵乘法与 nn.Linear，数学上有何关系？","Linear 实现仿射变换；训练还需要损失、优化或手工更新规则。","torch.sign(0)=0；若约定零为正类，用 torch.where。不能直接通过 sign 取得有效梯度。","torch"],
["学习算法","错误如何产生价值？","机器知道自己预测错了，还需要知道什么？","反馈不仅指出错误，还提供参数修正的方向。","以预测、比较、更新、再预测组成闭环。预告感知机收敛条件。","flow","训练样本|预测|比较标签|修正参数|再预测"],
["现场训练","从零开始，让机器找到规则","我们只给八个训练样本、标签和更新公式，它能自己学会吗？","线性可分时，经典感知机在适当条件下收敛。","使用固定样本顺序、零初始化、正学习率和误差更新。逐样本/逐轮训练，在线错分次数并非固定参数下的整集误差。","train"],
["权重更新","一次错误如何改变整个模型？","输入 (1,0,1)，真实标签 +1，当前预测 -1。学习率改变什么？","更新后当前样本得分朝正确方向移动，但不保证全局所有样本立刻正确。","公式 w'=w+η(y−ŷ)x，b'=b+η(y−ŷ)。推导 z'=z+ηe(||x||²+1)。下一讲问 XOR 为什么无法学会。","update"]
];
const $=id=>document.getElementById(id), A="#1677bd",B="#e69a17",G="#087f74",R="#c94747", S=(n,d=2)=>Number(n).toFixed(d), fmt=n=>n.toLocaleString("zh-CN"), star=(x,y)=>Array.from({length:10},(_,i)=>{let a=(i*36-90)*Math.PI/180,r=i%2?5:12;return (x+r*Math.cos(a))+","+(y+r*Math.sin(a))}).join(" ");
let current=1, cleanup=()=>{};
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
function areaLab(el,vor=false){let pts=vor?[[65,48,0],[176,45,1],[290,82,2],[85,180,3],[200,150,4],[335,215,5]]:boundaryBase.map(p=>[...p]);let colors=vor?["#a4d5f5","#ffe0a3","#b4e7d2","#d8c6ef","#f6c3d6","#b5e7ed","#c5d9a3","#c4c5e3"]:["#f8d9d5","#d4e5fa"];el.innerHTML=(vor?"":range("k",1,9,2,1,"邻居数 K")+'<div class="controls"><select id="label" aria-label="添加样本类别"><option value="0">添加红点</option><option value="1">添加蓝点</option></select></div>')+'<canvas id="canvas" width="400" height="250" aria-label="可交互的决策区域"></canvas><div class="controls">'+btn("reset","重置")+'</div><p class="caption">'+(vor?"点击新增消防站，按直线最近距离重新划分。":"点击加入所选类别样本。K 改变时重新计算整个分类区域。")+'</p>';let canvas=$("canvas"),ctx=canvas.getContext("2d");function draw(){let k=vor?1:val("k");if(!vor)out("k",k);for(let y=0;y<250;y+=5)for(let x=0;x<400;x+=5){let c=vor?pts.map((p,i)=>({i,d:(p[0]-x)**2+(p[1]-y)**2})).sort((a,b)=>a.d-b.d)[0].i:knn(pts,[x,y],k).cls;ctx.fillStyle=c<0?"#eee":colors[c%colors.length];ctx.fillRect(x,y,5,5)}pts.forEach((p,i)=>{ctx.beginPath();ctx.arc(p[0],p[1],vor?8:5,0,2*Math.PI);ctx.fillStyle=vor?"#233b4b":p[2]?A:R;ctx.fill();ctx.strokeStyle="#fff";ctx.stroke();if(vor){ctx.fillStyle="#233b4b";ctx.font="11px sans-serif";ctx.fillText("站"+(i+1),p[0]+10,p[1]+3)}});if(!vor){ctx.beginPath();ctx.arc(292,77,10,0,2*Math.PI);ctx.strokeStyle=R;ctx.stroke()}}canvas.addEventListener("pointerdown",e=>{let [x,y]=coords(canvas,e);pts.push([x,y,vor?pts.length:val("label")]);draw()});click("reset",()=>{pts=vor?[[65,48,0],[176,45,1],[290,82,2],[85,180,3],[200,150,4],[335,215,5]]:boundaryBase.map(p=>[...p]);draw()});if(!vor)bind("k",draw);draw()}
function unitLab(el){el.innerHTML='<div class="controls">'+btn("m","米 (m)")+btn("cm","厘米 (cm)")+'</div><div id="res"></div>';let f=1;function draw(){let da=Math.hypot(.01*f,10),db=Math.hypot(.15*f,1);$("res").innerHTML=rows(["对象","身高","体重 kg","距离"],[["X",S(1.7*f,f===1?2:0),65,0],["A",S(1.71*f,f===1?2:0),75,S(da,3)],["B",S(1.85*f,f===1?2:0),66,S(db,3)]])+result(stat("最近邻",da<db?"A":"B","good"))+chartBars([["A",da/Math.max(da,db)*100,S(da)],["B",db/Math.max(da,db)*100,S(db)]]);pressControl($("m"),f===1);pressControl($("cm"),f===100)}click("m",()=>{f=1;draw()});click("cm",()=>{f=100;draw()});draw()}
function duplicateLab(el){el.innerHTML=range("dup",0,10,1,0,"额外复制特征 1")+ '<div id="res"></div><hr style="border:0;border-top:1px solid #dce4e9;margin:20px 0">'+range("dim",1,1000,1,10,"空间维度 d")+'<div id="dimres"></div>';function draw(){let n=val("dup"),d=val("dim"),a=Math.sqrt(10+n),b=Math.sqrt(9+9*n);out("dup",n);out("dim",d);$("res").innerHTML=rows(["对象","原始特征","新距离"],[["A","(1,3)",S(a,3)],["B","(3,0)",S(b,3)]])+result(stat("最近邻",a<b?"A":"B","good"));let p=Math.pow(.1,1/d)*100;$("dimres").innerHTML=chartBars([["取 10% 体积所需的单维边长",p,S(p,2)+"%"]])+'<div class="math">r = 0.1^(1/d)</div><div class="caption">均匀分布、单位超立方体的理想化模型。</div>'}bind("dup",draw);bind("dim",draw);draw()}
function searchLab(el){el.innerHTML=range("exp",3,9,1,8,"样本数 10^n")+'<div class="controls"><span class="ui-select-field"><span class="ui-field-label">向量维度</span><select id="d" aria-label="向量维度">'+[128,768,1024,1536].map(x=>'<option '+(x===1024?"selected":"")+'>'+x+'</option>').join("")+'</select></span></div><div id="res"></div><h2 style="margin-top:20px">搜索策略示意</h2><div class="controls">'+["暴力","KD-Tree","LSH","IVF-PQ","HNSW"].map((s,i)=>btn("s"+i,s)).join("")+'</div><div id="index"></div>';function draw(){let n=10**val("exp"),d=val("d");out("exp",val("exp"));$("res").innerHTML=result(stat("分量比较数",fmt(n*d)),stat("Float32 存储 GB",S(n*d*4/1e9,3)))}bind("exp",draw);bind("d",draw);let captions=["逐个比较所有向量，获得精确邻居。","递归划分空间，低维剪枝通常更有效。","相似对象更可能落入同一哈希桶。","先找近邻簇，再搜索候选；PQ 压缩向量。","在分层图中由粗到细导航。"];function index(i){let ps=[[55,55],[120,37],[180,70],[255,48],[340,68],[75,143],[145,160],[215,133],[295,172],[345,210],[115,220],[245,220]],s="";if(i===0)ps.forEach(p=>s+=line(200,115,...p,"#bcc8ce"));if(i===1)s+=line(200,5,200,245,A)+line(5,115,395,115,A)+line(100,5,100,115,A)+line(300,115,300,245,A);if(i===2||i===3)[[95,80],[295,80],[180,195]].forEach((p,j)=>s+=circle(...p,77,[A,B,G][j],'opacity=".12"'));if(i===4){ps.forEach((p,j)=>{if(j)s+=line(...ps[j-1],...p,"#9baab3");if(j>2)s+=line(...ps[j-3],...p,"#c6d1d7")});[0,2,7,8].forEach((v,j,a)=>{if(j)s+=line(...ps[a[j-1]],...ps[v],G)})}ps.forEach(p=>s+=circle(...p,5,"#617483"));s+=circle(200,115,8,R);$("index").innerHTML=svg(s)+'<p class="caption">'+captions[i]+'（结构示意，并非索引性能实测）</p>';for(let j=0;j<5;j++)pressControl($("s"+j),i===j)}for(let i=0;i<5;i++)click("s"+i,()=>index(i));draw();index(0)}
function neuralLab(el,mode){let isBlack=mode==="blackbox",mutable=mode==="weights",isUpdate=mode==="update",x=[1,0,1],initial=[.3,.3,.3],w=[...initial],b=-.4,eta=.1,done=false;if(mutable){x=[1,0,0];w=[.6,.2,.2];b=-.5}if(isUpdate){w=[.1,.1,.1];b=-.3}
el.innerHTML=(isUpdate?range("eta",0,.3,.01,.1,"学习率 η")+'<div class="controls">'+btn("learn","执行一次更新")+btn("reset","重置")+'</div>':'<div class="controls">'+["技术","市场","团队"].map((s,i)=>btn("x"+i,s)).join("")+'</div>')+(mutable?range("w0",0,1,.05,.6,"技术权重")+range("w1",0,1,.05,.2,"市场权重")+range("w2",0,1,.05,.2,"团队权重")+range("t",0,1,.05,.5,"决策阈值"):"")+'<div id="plot"></div><div id="res"></div>';
function draw(){if(mutable){w=[val("w0"),val("w1"),val("w2")];b=-val("t");["w0","w1","w2","t"].forEach(id=>out(id,S(val(id))))}if(isUpdate){eta=val("eta");out("eta",S(eta));w=done?[.1+2*eta,.1,.1+2*eta]:[.1,.1,.1];b=done?-.3+2*eta:-.3;$("learn").disabled=done}let z=w.reduce((a,v,i)=>a+v*x[i],b),pred=z>=-1e-10?1:-1,s="";x.forEach((v,i)=>{let y=40+i*82;s+=line(53,y,186,122,v?A:"#bbc8ce",v?'class="motion-edge" pathLength="1" style="--delay:'+(i*85)+'ms"':"")+circle(34,y,18,v?A:"#a0aeb8")+txt(34,y+5,v,"white",16);if(!isBlack)s+=txt(115,y+(i===0?20:i===2?-12:-10),S(w[i]),"#162536")});s+=isBlack?'<rect x="170" y="85" width="94" height="74" rx="9" fill="#263746"/>'+txt(217,128,"BLACK BOX","white"):circle(205,122,30,"#263746")+txt(205,131,"Σ","white",27)+line(205,220,205,152)+txt(205,240,"b = "+S(b));s+=line(isBlack?264:235,122,326,122,G,'class="motion-edge" pathLength="1" style="--delay:220ms"')+circle(350,122,24,pred===1?G:R,'class="neuron-result"')+txt(350,128,pred===1?"+1":"−1","white",17);if(!isBlack)s+=txt(280,108,S(z));$("plot").innerHTML=svg(s);$("res").innerHTML=result(...(isBlack?[]:[stat("加权得分 z",S(z))]),stat("预测",pred===1?"+1":"−1",pred===1?"good":"bad"),...(isUpdate?[stat("真实标签","+1")]:[]))+(isUpdate?rows(["参数","更新前","当前"],[["w₁","0.10",S(w[0])],["w₂","0.10",S(w[1])],["w₃","0.10",S(w[2])],["b","−0.30",S(b)]]):"");if(!isUpdate)x.forEach((v,i)=>{$("x"+i).textContent=["技术","市场","团队"][i]+" = "+v;pressControl($("x"+i),!!v)});const plot=$("plot");requestAnimationFrame(()=>{if(!plot?.isConnected)return;el.querySelectorAll(".source-table tbody tr").forEach(tr=>{const values=Array.from(tr.cells).slice(0,3).map(td=>Number(td.textContent));tr.classList.toggle("current-truth-row",values.length===3&&values.every((v,j)=>v===x[j]))})})}
if(isUpdate){bind("eta",()=>{done=false;draw()});click("learn",()=>{done=true;draw()});click("reset",()=>{done=false;draw()})}else{for(let i=0;i<3;i++)click("x"+i,()=>{x[i]=1-x[i];draw()});if(mutable)["w0","w1","w2","t"].forEach(id=>bind(id,draw))}draw()}
function trainLab(el){return mountTrainingStory(el)}
function signLab(el){el.innerHTML=range("score",0,100,1,59,"考试成绩")+'<div id="plot"></div><div id="res"></div>';function draw(){let v=val("score"),x=30+v*3.4,y=v>=60?65:180;out("score",v);$("plot").innerHTML=svg(line(30,122,370,122)+line(234,20,234,220)+line(30,180,234,180,B)+line(234,65,370,65,G)+circle(234,180,4,"white",'stroke="'+B+'"')+circle(234,65,4,G)+line(x,122,x,y,"#64748b",'stroke-dasharray="4 3"')+circle(x,y,7,v>=60?G:B)+txt(30,200,"0")+txt(234,239,"60")+txt(370,200,"100")+txt(17,69,"+1")+txt(17,184,"−1"));$("res").innerHTML=result(stat("得分",v),stat("判定",v>=60?"及格":"不及格",v>=60?"good":"bad"))}bind("score",draw);draw()}
function amazonLab(el){return mountAmazonStory(el)}
function duckLab(el){return mountDuckStory(el)}
function missingLab(el){el.innerHTML=rows(["用户","科幻","悬疑","爱情","纪录片"],[["目标",5,4,1,5],["A",5,"—","—","—"],["B",4,4,2,5]])+range("min",1,4,1,1,"最少共同属性")+'<div id="res"></div>';function draw(){let n=val("min");out("min",n);$("res").innerHTML=result(stat("A 距离 / 依据",n===1?"0 / 1项":"不满足"),stat("B 距离 / 依据","1.414 / 4项"),stat("候选最近邻",n===1?"A":"B","good"))+'<p class="caption">最少共同属性是一种工程筛选规则，不是唯一正确的缺失值处理方案。</p>'}bind("min",draw);draw()}
function renderRawExperiment(type,arg,page){let e=$("experiment");if(type==="knn")return knnLab(e,page);if(type==="metric")return metricLab(e);if(type==="cosine")return cosineLab(e);if(type==="boundary"||type==="voronoi")return areaLab(e,type==="voronoi");if(type==="units")return unitLab(e);if(type==="duplicate")return duplicateLab(e);if(type==="search")return searchLab(e);if(["blackbox","neuron","weights","update"].includes(type))return neuralLab(e,type);if(type==="train")return trainLab(e);if(type==="sign")return signLab(e);if(type==="amazon")return amazonLab(e);if(type==="duck")return duckLab(e);if(type==="missing")return missingLab(e);if(type==="flow"){e.innerHTML=drawFlow(arg.split("|"));return}if(type==="memory"){e.innerHTML="<h2>基于实例的记忆</h2>"+drawFlow(["历史样本","等待查询","检索并投票"])+"<h2>参数化知识</h2>"+drawFlow(["历史数据","拟合参数","前向预测"])+'<p class="caption">延伸阅读：<a href="https://arxiv.org/abs/1911.00172" target="_blank" rel="noopener">kNN-LM (ICLR 2020)</a> · <a href="https://arxiv.org/abs/2005.11401" target="_blank" rel="noopener">RAG (NeurIPS 2020)</a></p>';return}if(type==="overview"){e.innerHTML=rows(["方法","判断机制"],[["决策树","规则分支"],["KNN","相似实例"],["ANN","学习特征与映射"],["SVM","最大间隔"],["贝叶斯","证据更新概率"],["集成","组合判断"],["类不平衡与评估","关注错误代价"]]);return}if(type==="bias"){e.innerHTML='<div class="math">w·x + b = [b,w] · [1,x]</div>'+rows(["形式","代入","结果"],[["分开计算","0.3×1+0.3×0+0.3×1−0.4","0.2"],["扩展点积","−0.4×1+0.3×1+0.3×0+0.3×1","0.2"]]);return}if(type==="code"){e.innerHTML='<pre>import numpy as np\nfrom collections import Counter\n\ndef knn(X, y, x, k=3):\n    d = np.linalg.norm(X - x, axis=1)\n    ix = np.argsort(d)[:k]\n    return Counter(y[ix]).most_common(1)[0][0]</pre>'+drawFlow(["距离","排序","投票"]);return}if(type==="torch"){e.innerHTML='<div class="math">z = wᵀx + b</div><pre>import torch\nfrom torch import nn\nlayer = nn.Linear(3, 1)\nz = layer(torch.tensor([1., 0., 1.]))\ny = torch.where(z >= 0, 1, -1)\nprint(layer.weight, layer.bias)</pre><p class="caption">本页代码供教师现场运行，网页不内置 Python 解释器。</p><a href="https://doi.org/10.1037/h0042519" target="_blank" rel="noopener">Rosenblatt 1958 感知机论文 ↗</a>';return}}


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
function renderExperiment(type,arg,page){closeControlMenu(false);renderRawExperiment(type,arg,page);arrangeExperiment(type);initExperimentControls($("experiment"));enhanceTeachingMaterials($("experiment"),page)}

const courseRoot=new URL("../../",document.currentScript.src);
const chapterList=[{"slug":"intro","title":"导论","start":1,"end":3},{"slug":"knn","title":"最近邻分类器","start":4,"end":19},{"slug":"ann","title":"人工神经网络","start":20,"end":50},{"slug":"svm","title":"支持向量机","start":51,"end":75},{"slug":"bayes","title":"贝叶斯分类器","start":76,"end":101},{"slug":"ensemble","title":"集成学习","start":102,"end":125},{"slug":"evaluation","title":"类不平衡与评估","start":126,"end":150},{"slug":"summary","title":"全章总结","start":151,"end":152}];
const fullPageCount=152;
const chapterOf=n=>chapterList.find(c=>n>=c.start&&n<=c.end)||chapterList[0];
function pageAddress(n){return new URL("chapters/"+chapterOf(n).slug+"/#p"+n,courseRoot).href}
function locationPage(){const m=location.hash.match(/^#p(\d+)$/);if(m)return Number(m[1]);const slug=location.pathname.match(/\/chapters\/([^/]+)/)?.[1];return chapterList.find(c=>c.slug===slug)?.start||1}
function loadExtended(n){return import(new URL("web/src/chapters/"+chapterOf(n).slug+".js",courseRoot).href)}
let renderSerial=0,slideDispose=()=>{},lastChapter="";
function navigateAddress(n){
 if(location.protocol==="file:"){history.replaceState(null,"","#p"+n);return}
 const href=pageAddress(n),slug=chapterOf(n).slug;
 if(location.href!==href){if(lastChapter&&lastChapter!==slug)history.pushState(null,"",href);else history.replaceState(null,"",href)}
 lastChapter=slug
}
function mountFullCode(root,n,variant){
 if(n<=30)return mountCodeEditor(root,n,variant);
 let dead=false,dispose=()=>{};root.textContent="加载章节代码…";
 loadExtended(n).then(m=>{if(!dead)dispose=m.mountCode(root,n,variant)||(()=>{})}).catch(e=>{if(!dead)root.textContent="加载失败："+String(e)});
 return ()=>{dead=true;dispose()};
}
function renderFullSlide(){
 const n=current,p=P[n-1],el=$("experiment"),id=++renderSerial;
 slideDispose();slideDispose=()=>{};closeControlMenu(false);el.replaceChildren();delete el.dataset.renderedPage;
 if(n<=30){renderExperiment(p[5],p[6],n);mountCourseSource(el,n);el.dataset.renderedPage=String(n);return}
 const status=document.createElement("div");status.className="chapter-loading";status.textContent="正在加载章节…";el.append(status);
 loadExtended(n).then(m=>{if(id!==renderSerial||n!==current)return;el.replaceChildren();slideDispose=m.renderPage(el,n)||(()=>{});el.dataset.renderedPage=String(n)}).catch(e=>{if(id!==renderSerial)return;el.replaceChildren();const msg=document.createElement("div");msg.className="chapter-loading";msg.textContent="章节加载失败："+String(e?.message||e);const retry=document.createElement("button");retry.textContent="重试";retry.onclick=renderFullSlide;msg.append(retry);el.append(msg)})
}
function drawFullDirectory(){
 const nav=$("nav"),query=$("filter").value.trim().toLowerCase(),active=chapterOf(current);
 nav.replaceChildren();
 const directory=document.createElement("div");directory.className="chapter-directory";
 chapterList.forEach((g,i)=>{const a=document.createElement("a"),title=document.createElement("span"),pages=document.createElement("small");a.className="chapter-link"+(g.slug===active.slug?" active":"");a.href=pageAddress(g.start);title.textContent=String(i+1).padStart(2,"0")+" · "+g.title;pages.textContent=g.start+"–"+g.end;a.append(title,pages);if(g.slug===active.slug)a.setAttribute("aria-current","location");a.onclick=e=>{if(e.button!==0||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return;e.preventDefault();render(g.start)};directory.append(a)});nav.append(directory);
 chapterList.filter(g=>query||g.slug===active.slug).forEach(g=>{
  const visible=P.slice(g.start-1,g.end).map((p,j)=>({p,n:g.start+j})).filter(({p,n})=>!query||p.slice(0,2).join(" ").toLowerCase().includes(query)||String(n)===query);
  if(!visible.length)return;
  const heading=document.createElement("div");heading.className="group";heading.textContent=query?g.title:"当前章节 · "+g.title;nav.append(heading);
  visible.forEach(({p,n})=>{const b=document.createElement("button"),num=document.createElement("span"),icon=document.createElement("span"),title=document.createElement("span");b.className="navitem"+(n===current?" active":"");b.title=p[0];num.className="num";num.textContent=String(n).padStart(2,"0");icon.textContent="▤";title.textContent=p[0];b.append(num,icon,title);b.onclick=()=>render(n);if(n===current)b.setAttribute("aria-current","page");nav.append(b)})
 })
}

P.push(...[["感知机示例：权重怎样变化","一次错误，能把参数推向正确方向吗？","用原始八个样本，预测第一个 Epoch 的权重轨迹。","误分类触发权重更新；按样本顺序逐步执行，观察第1轮及第6轮。","原课件第 31 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",31],["感知机的线性边界","能否用一个平面把两类样本分开？","调整权重和阈值时，哪些点会跨过分类平面？","感知机输出是输入属性的线性组合，决策边界是超平面；非线性可分时不保证收敛。","原课件第 32 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",32],["XOR：感知机的极限","四个点，为什么一个直线解决不了？","试着旋转或平移直线，能否把异或的两类完全分开？","XOR 非线性可分；单层感知机无法找到零训练误差的线性边界，训练可能持续震荡。","原课件第 33 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",33],["多层神经网络的结构","将黑箱拆成一层层可计算的节点。","输入层、隐藏层和输出层各负责什么？","每个神经元接收加权输入，经激活函数输出；多层连接形成复合函数。","原课件第 34 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",34],["隐藏层如何解决 XOR","换一个特征空间，问题可能变得简单。","为什么两个隐藏神经元的非线性变换可以解决 XOR？","隐藏层构造非线性特征，输出层在新特征空间中形成可分边界；有足够隐藏单元的 MLP 具备通用逼近能力。","原课件第 35 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",35],["从像素到抽象特征","深度不是层数堆叠，而是特征层次的变化。","从像素、边缘到形状，后一层怎样复用前一层？","隐藏层激活可被理解为特征表示；多层网络可逐级提取更抽象的特征。","原课件第 36 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",36],["激活函数：为什么要非线性","没有激活函数，叠多少层还是线性。","比较 Linear、Sigmoid、Tanh、Sign 和 ReLU 的输出。","非线性激活使复合网络能表示复杂函数；ReLU 在正区间斜率为1，负区间输出0。","原课件第 37 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",37],["激活函数选型与演进","不同任务为什么选择不同激活函数？","ReLU、SiLU、GELU 与 Mish 在负区间和零点有什么不同？","函数形状和梯度影响优化；SwiGLU 是带门控的双输入结构，不是单一标量函数。","原课件第 38 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",38],["多层网络如何学习","隐藏层没有直接标签，误差从哪里来？","输出预测错了，如何知道隐藏层哪个权重应当修改？","根据输出误差，通过链式法则把梯度传回隐藏层，再调整影响损失的参数。","原课件第 39 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",39],["损失与梯度下降","沿着损失地形向谷底走。","学习率过大和过小分别会发生什么？","梯度给出损失增大的局部方向，沿负梯度更新权重和偏置。","原课件第 40 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",40],["多层网络权重更新","把每个权重的贡献算清楚。","总损失如何由各样本的损失构成？","总损失是样本损失的聚合；通过对每个参数求梯度进行优化。","原课件第 41 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",41],["链式法则：计算梯度","把复杂求导拆成一串局部乘法。","为什么损失对某层权重的导数等于路径上的局部导数乘积？","局部导数沿计算图连乘；对于多条路径，要把梯度贡献相加。","原课件第 42 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",42],["隐藏层激活的定义","先求加权和，再过激活函数。","改变权重、输入或偏置，隐藏节点的激活怎样改变？","z 是仿射变换；h=f(z)。层与层之间通过 h 传递表示。","原课件第 43 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",43],["Sigmoid 的导数","一个小于等于 0.25 的导数意味着什么？","当输入绝对值很大时，Sigmoid 的梯度为什么很小？","Sigmoid 导数为 σ(z)(1−σ(z))；饱和区域梯度很小，深层连乘可导致梯度消失。","原课件第 44 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",44],["反向传播完整推导","从预测、损失、梯度走到实际更新。","用数值差分验证反向传播得到的梯度是否正确。","先前向计算，再沿反向链路求导，最后更新参数；数值差分可以检查解析梯度。","原课件第 45 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",45],["神经网络的设计问题","给一个任务，怎么确定网络输入和输出？","数值属性、类别属性、多分类标签怎样决定输入输出维度？","编码方式决定输入维度；二分类与多分类选择相应输出和损失；隐藏层与训练超参数共同决定容量。","原课件第 46 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",46],["人工神经网络的特点","表达能力和泛化能力不是一回事。","让模型更复杂，训练误差和验证误差会同时下降吗？","网络可以逼近复杂函数但会过拟合；训练成本与预测成本不同，缺失值通常需要处理。","原课件第 47 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",47],["深度学习","层层抽象让复杂表示成为可能。","增加表示层，图像中的信息会怎样被重新组织？","深层表示复用低层特征；其有效性还取决于数据、架构和训练。","原课件第 48 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",48],["深度学习挑战与进展","慢收敛、初始值与学习率如何影响训练？","同一个损失函数，从不同起点出发，优化结果会一样吗？","标注数据、计算硬件、架构、激活函数、超参数和正则化共同影响深度模型训练。","原课件第 49 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",49],["预训练与正则化","迁移知识和控制复杂度，是两条不同的路。","Dropout 到底在训练时随机改变了什么？","预训练提供初始化；Dropout 训练时随机屏蔽部分激活并按保留率缩放，推理时关闭。","原课件第 50 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",50],["支持向量机","Lecture 3.3.3：寻找更稳健的分类边界。","如果两类数据可以被很多条直线分开，哪条最值得选择？","SVM 以几何间隔为核心，不只是寻找任意可分边界。","原课件第 51 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",51],["寻找线性超平面","先看样本，不急着给出答案。","拖动或旋转分割线，把两类样本分开。","线性分类器通过符号 sign(wᵀx+b) 确定类别。","原课件第 52 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",52],["一种可能的边界 B1","正确分类只是第一步。","这条边界是否把样本全部分开？","线性可分数据一般存在多条可行边界。","原课件第 53 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",53],["另一种可能的边界 B2","第二条线也能分类，如何比较？","这条线距离最近样本有多远？","边界即便分类结果相同，几何间隔也可能不同。","原课件第 54 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",54],["更多可能的边界","解空间里存在许多可行选择。","在满足分类约束的情况下改变方向，观察间隔。","不同可行超平面的鲁棒性不同，寻找最优需要目标函数。","原课件第 55 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",55],["B1 还是 B2？","让最近的样本来裁决。","先猜哪条边界能承受更大的扰动，再比较最小间隔。","比较两侧最近样本到边界的距离，比单看训练正确率更有意义。","原课件第 56 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",56],["最大间隔与支持向量","只有最靠近边界的样本决定间隔。","移动一个远处样本和一个支持向量，谁影响最优边界？","硬间隔 SVM 最大化间隔；在通常可分非退化情形下最优分离超平面确定。","原课件第 57 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",57],["SVM 分类函数与几何距离","法向量将位置转换为有符号距离。","将样本代入 wᵀx+b 并除以 ‖w‖，图中的距离是多少？","几何距离是归一化的函数间隔；分类由符号确定。","原课件第 58 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",58],["为什么 d = 1/‖w‖？","先固定尺度，再谈间隔。","把 w、b 同时乘以2，为什么分类线没动？","超平面方程可整体缩放；标准化支持向量的函数间隔为±1后，单侧距离为1/‖w‖。","原课件第 59 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",59],["从单侧距离到总间隔","两条支持超平面之间有多宽？","调整法向量尺度，比较函数间隔和几何间隔。","标准化后总间隔为2/‖w‖；最大化它等价于最小化 ‖w‖²/2。","原课件第 60 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",60],["硬间隔 SVM 优化目标","间隔最大化要服从所有分类约束。","选择一条违反约束的线，观察哪个样本的函数间隔小于1。","硬间隔目标 min ½‖w‖²，约束 yᵢ(wᵀxᵢ+b)≥1。","原课件第 61 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",61],["拉格朗日原始问题与 KKT","带不等式约束的优化不能只令偏导为零。","哪些样本的约束紧、哪些可能对应非零乘子？","原始问题求鞍点；乘子非负、原始可行性、驻点与互补松弛共同构成 KKT 条件。","原课件第 62 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",62],["凸优化与在线学习","目标函数和优化方式不是同一个概念。","比较任意分隔线与最大间隔解，为什么两者训练目标不同？","线性 SVM 的标准优化是凸问题；感知机在可分时收敛，但解不一定最大间隔。随机梯度也能优化凸目标。","原课件第 63 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",63],["只有支持向量重要吗？","在远处加一个点，观察最优边界。","增加远离边界的样本后，原支持向量还会决定解吗？","在原支持向量和有效约束不变时，硬间隔决策边界不变。","原课件第 64 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",64],["有噪声时线性不可分","一两个异常点能破坏所有硬间隔约束。","加入错侧样本，硬间隔还能同时满足所有约束吗？","不可分时需允许约束违例，不能继续假设存在完美硬间隔。","原课件第 65 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",65],["松弛变量与惩罚 C","宽间隔与错分代价如何折中？","增大 C 时模型更倾向惩罚哪些错误？","软间隔目标同时惩罚权重范数和松弛变量，C 控制违例代价。","原课件第 66 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",66],["软间隔的边界选择","可分性不完美时仍然可以优化。","比较多个 C 的边界与松弛量，哪种更适合带噪声数据？","最大间隔思想扩展到软间隔；较大 C 通常更重视训练违例。","原课件第 67 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",67],["环形数据的非线性分类","直线无法切开内圈与外圈。","拖动线性边界，看是否能完美分隔两个环。","在原输入空间非线性不可分的数据可能在新特征空间线性可分。","原课件第 68 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",68],["映射到高维空间","同一个点换一种坐标表示。","把 x₁、x₂ 变换为二次特征，原来的环形边界如何变化？","非线性特征映射能够把二次边界变成变换空间里的线性边界。","原课件第 69 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",69],["对偶问题与核技巧入口","为什么不必显式构造所有高维特征？","比较显式二次特征的内积与核函数直接计算的结果。","SVM 对偶只依赖样本内积；核函数可以直接给出特征空间内积。","原课件第 70 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",70],["多项式核、RBF 与 Sigmoid 核","选择核函数就是选择相似性结构。","改变核带宽 γ，会怎样改变远近样本的相似性？","多项式核与 RBF 核满足相应正定条件；Sigmoid 核只有在特定参数下才有效。","原课件第 71 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",71],["二阶多项式核的决策边界","二次边界如何在原空间围出一个区域？","调整二次特征中的截距，内外圈的判定怎样变化？","二阶多项式特征可表示二次边界；图为机制示意，不冒充特定训练结果。","原课件第 72 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",72],["核技巧的优缺点","避免显式高维表示，不等于没有计算成本。","核矩阵的存储量怎样随样本数量增长？","核函数必须满足适当的正定条件；核技巧避免显式映射但训练仍可能昂贵。","原课件第 73 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",73],["SVM 的特点","用工程约束判断 SVM 是否适合任务。","样本规模、维度、缺失值和非线性如何影响选择？","SVM 有凸优化和间隔控制优势，也需要核、C、特征缩放和多分类策略。","原课件第 74 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",74],["感知机与 SVM 工程对照","一个找到边界，一个优化间隔。","在相同数据上比较两类线性分类规则。","感知机误分类驱动更新，SVM 优化间隔及软约束，计算与泛化权衡不同。","原课件第 75 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",75],["贝叶斯分类器","Lecture 3.3.4：让证据改变信念。","观察一个新证据后，类别概率应该如何更新？","贝叶斯分类以先验和似然构造后验概率。","原课件第 76 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",76],["条件概率与贝叶斯定理","从一组样本中理解条件概率。","P(Y∣X) 和 P(X∣Y) 为什么不能互换？","贝叶斯定理将逆向条件概率、先验与证据概率结合起来。","原课件第 77 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",77],["使用贝叶斯定理进行分类","给出申请记录，如何预测是否拖欠？","训练表中哪些行提供先验，哪些行提供条件概率？","把属性与标签视为随机变量，以最大的后验概率选择类别。","原课件第 78 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",78],["最大后验概率 MAP","同一个证据的分母对各类相同。","为什么比较 P(X∣Y)P(Y) 就可以决定类别？","MAP 最大化后验；归一化分母不影响类别排序。","原课件第 79 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",79],["贷款示例：先猜结果","有房、婚姻状况和收入提供不同的证据。","测试记录 No、Divorced、120K，会被判为 Yes 还是 No？","用训练数据估计各类先验与似然，不能只根据一个属性直觉分类。","原课件第 80 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",80],["贷款示例：分解后验","把一个分类问题拆成两个后验比较。","P(Yes∣X) 与 P(No∣X) 的分子分别怎样计算？","两类的后验通过证据概率归一化；条件独立假设将简化联合似然。","原课件第 81 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",81],["条件独立：年龄是共同因素","手臂长度与阅读能力真的直接相关吗？","固定年龄组以后，散点的整体相关还成立吗？","边缘相关不等于条件相关；给定共同原因后，两个变量可以条件独立。","原课件第 82 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",82],["朴素贝叶斯的条件独立假设","把高维联合概率变成多个可估计项。","去掉条件独立假设，联合属性组合需要多少训练样本？","给定类别时假设属性条件独立，因此联合似然等于各条件概率乘积。","原课件第 83 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",83],["贷款数据的概率估计","逐项点亮属于该类且满足条件的行。","No 和 Yes 的有房、婚姻、收入似然分别如何估计？","离散属性使用条件频数，连续属性可使用概率密度模型。","原课件第 84 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",84],["离散属性：频数估计","先数分母，再数分子。","为什么 P(Married∣No)=4/7，而 P(有房=Yes∣Yes)=0？","条件概率的分母是对应类别的样本数，分子是同时满足属性取值的样本数。","原课件第 85 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",85],["连续属性：离散化或密度估计","收入不是有限的几个类别。","分箱与高斯密度在样本稀少时各有什么影响？","连续变量可以离散化，也可估计概率密度；密度值不是单点概率。","原课件第 86 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",86],["收入的高斯条件密度","用样本均值和方差估计概率密度。","120K 在两个收入分布上的条件密度差异有多大？","原始 No 类均值110、样本方差2975；Yes 类均值90、样本方差25。","原课件第 87 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",87],["朴素贝叶斯完整计算","把各项证据乘起来，得到分类结论。","改变收入，观察哪一类的联合得分改变得更明显。","默认记录的 No 类得分远大于 Yes 类，故模型预测 No。","原课件第 88 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",88],["存在缺失属性时怎么办","不是每个测试对象都有完整信息。","去掉收入这一项，仅保留已观察特征，预测会变吗？","在模型假设下可对缺失特征边缘化，只乘已观测的条件似然。","原课件第 89 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",89],["类概率消失问题","一个零概率会让整个乘积归零。","如果测试者是 Married，Yes 类为何被直接排除？","最大似然频数估计遇到未出现取值时可能为零，导致后验过度自信。","原课件第 90 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",90],["删除第7个样本之后","当数据中缺少一个组合，两类得分都可能为零。","删除 Tid=7 后，选择 Yes 有房、Divorced，模型能给出后验吗？","两类联合似然同时为零时无法正常归一化，需平滑或更合适模型。","原课件第 91 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",91],["Laplace 与 m-estimate 平滑","不要让从未见过的事件等于不可能。","调大平滑强度，零概率和后验怎样变化？","加性平滑为各离散取值保留概率；m-estimate 将先验估计和样本计数结合。","原课件第 92 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",92],["动物分类：另一组真实课件数据","根据生育、飞行、水生、腿等属性判断。","选定未知动物的属性，观察哪一类概率更大。","按原课件动物训练表计算朴素贝叶斯；模型结果依赖这些简化的属性编码。","原课件第 93 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",93],["条件独立假设失效","边缘特征毫无区分力，组合却有信息。","用 XOR 型四团数据检验朴素贝叶斯。","当类别依赖属性交互而非边缘分布时，朴素贝叶斯可能无法区分。","原课件第 94 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",94],["朴素贝叶斯的优势与局限","同一模型既可容忍缺失，也可能被冗余证据误导。","重复计算一个相关属性的似然，会怎样改变后验？","独立性违背会重复计权，需去冗余或使用更合适的概率图模型。","原课件第 95 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",95],["贝叶斯信念网络","从独立的特征走向有结构的依赖。","概率图为什么比一张庞大的联合概率表更容易表达知识？","DAG 与局部条件概率表共同定义联合分布。","原课件第 96 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",96],["朴素贝叶斯与贝叶斯网络","把假设画出来。","为什么朴素贝叶斯是一种特殊的贝叶斯网络？","类别 Y 指向各属性，给定 Y 时属性相互条件独立。","原课件第 97 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",97],["父节点、子节点与条件独立","有些路径会传递证据，有些会被条件阻断。","在 D→C→A、C→B 中，给定 C 后 A 与 B、D 的关系是什么？","局部马尔可夫性质：给定父节点，节点与其非子孙条件独立。","原课件第 98 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",98],["条件概率表 CPT","一个节点需要记住多少个条件概率？","从无父节点到多个二值父节点，CPT 行数如何增长？","根节点使用先验，其余节点按父节点组合指定条件概率。","原课件第 99 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",99],["风险因素和症状的概率图","风险因素影响疾病，疾病影响症状。","选择已观察症状，看看如何更新潜在状态的概率。","按教学贝叶斯网络推断；这不是临床诊断工具。","原课件第 100 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",100],["利用 BBN 进行推导","用原课件给定的 CPT 值逐步归一化。","0.45×0.8×0.85 与 0.55×0.01×0.2 如何转化为后验？","在课件条件下 HD=Yes 的联合得分较高；归一化后比较后验。","原课件第 101 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",101],["集成学习","Lecture 3.3.5：让多个模型共同决策。","多个不完美模型的组合，一定比一个模型好吗？","集成效果取决于基模型能力及错误相关性。","原课件第 102 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",102],["集成方法定义","将基分类器的预测变成投票。","改变几个基分类器的预测，集成输出何时改变？","多数投票或加权组合把多个基模型的输出合成为最终预测。","原课件第 103 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",103],["25 个独立分类器的错误率","每个模型错误率0.35，群体错误率是多少？","为什么必须超过12个模型同时犯错才算集成失败？","独立同分布假设下，错误数服从二项分布；尾概率决定多数投票错误率。","原课件第 104 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",104],["基模型错误率与集成收益","准确率低于随机猜测时，集成可能更糟。","将单模型错误率从0.35改到0.55，曲线会怎样变化？","独立且错误率小于0.5时，多数投票可降低错误率；实际错误相关会削弱收益。","原课件第 105 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",105],["构建集成分类器的一般方法","训练多个模型，再合并预测。","基分类器可以从哪些不同来源产生？","多样性可来自训练集、特征、标签和学习算法的差异。","原课件第 106 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",106],["集成多样性的四种来源","让模型从不同视角学习。","处理数据、特征、类别或随机性分别改变什么？","不同来源的多样性可以减弱模型之间的错误相关性。","原课件第 107 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",107],["通过训练集构建集成","从同一数据集产生多个训练样本。","如果不同训练集含有重复数据，分类器是否还会有差异？","Bagging 通过有放回抽样产生多组训练集，再聚合基分类器输出。","原课件第 108 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",108],["Bootstrap：有放回抽样","十个样本抽十次，为什么通常抽不齐十个？","对比原课件三轮抽样，观察重复与未被抽中的样本。","一个样本至少出现一次的概率为1−(1−1/n)^n，极限约0.632。","原课件第 109 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",109],["Bagging 算法","从自助采样到基模型训练再到投票。","执行一轮抽样和训练，观察未抽中样本的预测。","重复生成自助样本、独立训练基分类器，最后对预测多数表决。","原课件第 110 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",110],["Bagging 并行训练过程","并行而不是串行地训练多个分类器。","增加袋数量，哪些操作可并行？","各袋基模型可以独立训练；最终通过投票或平均合并。","原课件第 111 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",111],["一维决策树桩","原始数据中正类分布在两端。","只允许一个分割点，为什么最高只有70%正确率？","单一决策树桩不能同时表示两个分离的正类区间。","原课件第 112 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",112],["Bagging 第1轮","一个自助训练集产生一棵不同的树桩。","用原课件第1轮抽样，查看分割点及左右类别。","样本重复改变经验分布，从而改变基分类器。","原课件第 113 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",113],["Bagging 第2–5轮","不同袋子学到不同的分割阈值。","逐轮观察每个树桩的输出，哪些模型互相补充？","多个基分类器覆盖不同局部模式。","原课件第 114 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",114],["Bagging 第6–10轮","更多模型不意味着每个模型都更准确。","比较后五个树桩的分割点和方向。","基分类器多样性使集成决策能够组合多个区间。","原课件第 115 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",115],["十个基分类器的分割点","把原课件训练结果变成可操作模型。","用轮次选择器查看每棵树的分割规则。","原课件十个树桩可按阈值与左右标签确定各自预测。","原课件第 116 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",116],["Bagging 多数表决","十个简单树桩如何恢复两端的正类？","选择测试点，逐一查看十轮投票并求和。","多数表决组合树桩后可表达更复杂的分段决策边界。","原课件第 117 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",117],["Boosting：聚焦困难样本","下一轮更关注上一轮分错的对象。","如果一个样本持续分错，它的训练权重会怎样变化？","Boosting 自适应改变样本权重，顺序训练基学习器。","原课件第 118 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",118],["第4号困难样本","把错误变成下一轮的关注度。","原课件抽样中4号样本为什么越来越频繁出现？","错误样本权重提高，正确样本权重降低；被抽中的概率随权重变化。","原课件第 119 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",119],["AdaBoost 错误率与分类器重要性","基模型越可靠，投票权重越高。","ε 接近0.5时 α 为什么接近0？","对归一化样本权重，ε 是错分权重之和；α=½ln((1−ε)/ε)。","原课件第 120 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",120],["AdaBoost 权重更新","用一个指数因子改变下一轮分布。","比较正确与错误样本在归一化前后的权重。","wᵢ′∝wᵢexp(−αyᵢhᵢ)，归一化后总和为1。","原课件第 121 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",121],["AdaBoost 算法流程","逐轮训练、更新、加权投票。","执行三轮训练，观察误差、α 和样本权重的演变。","每轮选择弱分类器、计算加权误差及重要性、更新分布，最终取加权输出符号。","原课件第 122 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",122],["Boosting 一维数据示例","仍是原课件十个一维样本。","为什么第一棵树只能覆盖一部分规律？","Boosting 通过后续轮次修正早期弱模型的错误。","原课件第 123 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",123],["AdaBoost 前三轮","用实时计算检验课件中的权重更新。","原表中的权重与标准归一化公式有什么关系？","展示标准 AdaBoost 的实际重新计算；原课件给出的示例数值单独保留以便核对。","原课件第 124 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",124],["AdaBoost 加权分类结果","一个模型一票与重要性加权有何不同？","改变测试点，查看每轮预测与 α 加权和。","最终预测为 sign(Σαₜhₜ(x))，不是无权多数表决。","原课件第 125 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",125],["类不平衡问题","Lecture 3.3.6：少数类有时才是最重要的类。","千条记录只有十条异常，99%准确率可信吗？","类别比例失衡时，评估指标和业务代价必须匹配。","原课件第 126 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",126],["类不平衡的典型场景","信用卡诈骗、入侵检测、生产瑕疵。","选择异常比例，观察正常记录如何淹没少数类。","少数类样本虽少，却常具有更高业务价值。","原课件第 127 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",127],["99% 准确率的陷阱","一个从不报警的模型也可以有很高准确率。","把所有样本判成正常，漏掉了多少真正异常？","总体准确率容易被多数类支配；少数类样本也难以充分覆盖邻域。","原课件第 128 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",128],["混淆矩阵","四个格子讲清楚模型犯了哪类错。","改变真正和假正数量，四格计数如何联动？","TP、FN、FP、TN 分别对应预测与真实标签的四种组合。","原课件第 129 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",129],["准确率","只数对的预测，可能掩盖错误结构。","保持准确率相同，能否构造两个完全不同的混淆矩阵？","Accuracy=(TP+TN)/总数，不区分两类错误的代价。","原课件第 130 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",130],["全判负类的模型","十个异常和990个正常，一个也不报警。","准确率99%，召回率是多少？","TP=0，FN=10，FP=0，TN=990；召回率为0，精确率因无预测正类而未定义。","原课件第 131 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",131],["Precision、Recall、F1","误报和漏报之间如何权衡？","提高召回率是否必然降低精确率？","Precision 衡量报警可信度，Recall 衡量真实正类检出比例，F1 为两者调和平均。","原课件第 132 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",132],["示例一：高召回的分类器","识别全部十个异常，同时误报十个正常。","复算原课件矩阵的准确率、精确率、召回率与 F1。","TP=10、FN=0、FP=10、TN=980；F1≈0.667。","原课件第 133 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",133],["示例二：保守分类器","只报一个异常，且这个预测是对的。","准确率略高时，F1 为什么反而变低？","TP=1、FN=9、FP=0、TN=990；F1≈0.182。","原课件第 134 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",134],["相同准确率，不同精确率","两组数据的类别比例完全不同。","在 TPR=0.8、FPR=0.2 不变时，为什么 Precision 会变？","精确率受基准率影响；原例平衡集0.8，不平衡集约0.0385。","原课件第 135 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",135],["指标与统计检验约定","区分错误名称与统计含义。","在负类为 H₀ 的约定下，误报与漏报对应哪两类错误？","α=FPR，β=FNR；与原第129页的错误编号存在冲突，按本页明确约定。","原课件第 136 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",136],["ROC 的真正率与假正率","一条曲线展示多种评分阈值的折中。","移动分类阈值，TPR 与 FPR 会向哪个方向变化？","ROC 横轴 FPR、纵轴 TPR；阈值改变产生不同工作点。","原课件第 137 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",137],["ROC 的三个特殊点","全负、全正与完美分类。","把阈值移到两端，曲线上的点会走到哪里？","A(0,0)全负，B(1,1)全正，C(0,1)完美。","原课件第 138 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",138],["随机猜测的 ROC","对角线是能力基准。","如果模型曲线在对角线下方，怎样解释？","独立随机预测的期望 TPR=FPR；反向排序可能改进低于随机的分数。","原课件第 139 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",139],["从类别预测到连续分数","ROC 需要对对象排序，不仅是标签。","移动阈值，观察同一组分数变成哪些类别。","分数越大越倾向正类；树叶比例、SVM 决策值、后验概率都可作分数。","原课件第 140 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",140],["决策树如何输出分数","叶节点不仅有标签，还可以有正类比例。","选择叶节点，看其正类比例如何决定评分。","以训练叶节点正类比例分配分数；概率校准是另一个问题。","原课件第 141 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",141],["两个不同的分类阈值","相同的模型可以产生不同混淆矩阵。","比较0.3和0.7阈值，哪一个更容易漏检？","提高阈值通常减少预测正类，TPR 与 FPR 非增。","原课件第 142 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",142],["从分数分布画出 ROC","从一个阈值点走出整条曲线。","移动阈值，同时观察分数分布和 ROC 工作点。","每个阈值对应一组 TPR/FPR；扫描所有分数可构成阶梯曲线。","原课件第 143 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",143],["ROC、AUC 与业务工作点","AUC 较大的模型，不一定在所有阈值区间都更好。","在非常低的 FPR 预算下，M1 还是 M2 更适合？","ROC 曲线可能交叉，应结合 AUC 和业务可接受误报区间选择。","原课件第 144 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",144],["ROC 曲线构建算法","从排序到逐阈值统计。","遇到多个同分样本，应该怎样更新混淆矩阵？","对相同分数成组处理，并加入全负、全正端点，得到 ROC 曲线。","原课件第 145 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",145],["ROC 曲线手算示例","保留原始课件的 TP、FP、TN、FN 和阈值轨迹。","按原表的每一步移动工作点，查看 TPR 和 FPR。","原表按逐项计数给出工作点；实际计算必须明确阈值比较规则及同分处理。","原课件第 146 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",146],["类不平衡数据的分类方法","让业务价值进入模型选择。","漏检比误报贵100倍时，应该怎样改变分类决策？","可调整类别优先级、代价敏感目标或训练样本分布。","原课件第 147 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",147],["代价矩阵","不是每种错误都有相同后果。","改变 FN 代价后，总代价会怎样变化？","总成本等于各混淆格计数与其成本的乘积之和。","原课件第 148 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",148],["准确度更高，代价反而更大","原课件 M1 与 M2 的反直觉比较。","当漏报代价为100时，为什么80%准确率的模型反而更好？","原例 M1 成本4900，M2 成本6850；最优选择依赖成本矩阵。","原课件第 149 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",149],["欠采样与过采样","重新组织训练集，避免多数类完全支配学习。","删除多数样本或复制少数样本，会丢失或增加什么信息？","欠采样可能丢失有效样本，过采样可能增加重复导致过拟合；只在训练集采样。","原课件第 150 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",150],["六大分类器工程选型速查","不背模型名称，学会根据条件选择。","给出高维稀疏文本、小样本或大规模表格数据，你会先试什么基线？","模型选择综合规模、维度、特征缩放、缺失值、可解释性、时延与评估。","原课件第 151 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",151],["本讲回顾：分类器工具箱","从单一决策树走向完整的分类器谱系。","面对新的业务问题，你会从边界、泛化与指标哪几方面做决策？","没有万能分类器；选择模型、控制泛化并匹配业务指标。下一讲：无监督聚类。","原课件第 152 页。先让学生操作或预测，再根据本页计算和原课件资料讲解。","extended",152]]);
let tab="q",revealed=false,dockOpen=true,disposeEditor=null,editorPage=0,editorVariant="",codeVariant="";
function choose(t){tab=t;dockOpen=true;drawDock()}
$("workbench").addEventListener("lesson:open-code",event=>{codeVariant=event.detail?.variant||"supplement";choose("c")});
function updateSourceHeader(){const p=P[current-1];$("title").textContent=current===1?"数据挖掘与知识处理":p[0];$("lead").textContent=p[1];$("fileTitle").textContent=" / "+p[0]}
function drawDock(){$("dockbody").hidden=!dockOpen;document.querySelector(".dock").classList.toggle("collapsed",!dockOpen);$("toolDock").setAttribute("aria-pressed",String(dockOpen));["q","a","n","c"].forEach(x=>$("tab"+x).classList.toggle("active",tab===x&&dockOpen));$("question").hidden=tab!=="q";$("key").hidden=tab!=="a"||!revealed;$("notes").hidden=tab!=="n";$("reveal").hidden=tab==="n"||tab==="c";$("codePanel").hidden=tab!=="c"||!dockOpen;$("dockbody").classList.toggle("code-dock",tab==="c"&&dockOpen);$("workbench").dispatchEvent(new CustomEvent("lesson:dock-mode",{detail:tab==="c"?"code":"normal"}));if(tab==="c"&&dockOpen){const variant=codeVariant||sourceCodeVariants[current]?.[0]?.id||"supplement";if(editorPage!==current||editorVariant!==variant||!disposeEditor){disposeEditor?.();disposeEditor=mountFullCode($("codePanel"),current,variant);editorPage=current;editorVariant=variant}}else if(disposeEditor){disposeEditor();disposeEditor=null;editorPage=0;editorVariant=""}$("reveal").textContent=tab==="a"&&revealed?"隐藏结论":"揭示核心结论"}

function render(n){
 current=Math.max(1,Math.min(fullPageCount,Math.trunc(Number(n)||1)));const p=P[current-1];
 $("chapter").textContent=String(current).padStart(2,"0");updateSourceHeader();
 $("question").textContent=p[2];$("key").textContent=p[3];$("notes").textContent=p[4];$("slideNo").textContent="3.3 · "+String(current).padStart(2,"0");$("footNo").textContent=current+" / "+fullPageCount;$("position").textContent=current+" / "+fullPageCount;$("progress").style.width=current/fullPageCount*100+"%";$("jump").value=current;syncSelect($("jump"));
 for(const id of ["prev","projectPrev","toolFirst"])$(id).disabled=current===1;
 for(const id of ["next","projectNext","toolLast"])$(id).disabled=current===fullPageCount;
 tab="q";revealed=false;codeVariant="";drawDock();drawFullDirectory();renderFullSlide();navigateAddress(current);$("stage").scrollTop=0;document.querySelector(".navitem.active")?.scrollIntoView({block:"nearest"});
}
P.forEach((p,i)=>{const o=document.createElement("option");o.value=i+1;o.textContent=String(i+1).padStart(2,"0");o.dataset.menuLabel=String(i+1).padStart(2,"0")+" · "+p[0];$("jump").append(o)});
click("prev",()=>render(current-1));click("next",()=>render(current+1));bind("jump",()=>render(val("jump")));mountSelect($("jump"));bind("filter",drawFullDirectory);["q","a","n","c"].forEach(x=>click("tab"+x,()=>{if(x==="c"&&tab!=="c")codeVariant=sourceCodeVariants[current]?.[0]?.id||"supplement";choose(x)}));click("toggleDock",()=>{dockOpen=!dockOpen;drawDock()});click("reveal",()=>{revealed=tab==="a"?!revealed:true;choose("a")});let projected=false;
function setProject(on){projected=on;$("workbench").classList.toggle("projector",on);$("present").textContent=on?"退出投影":"投影模式 ⛶";$("projectExit").textContent=on?"⊟":"⛶";$("projectExit").title=on?"退出投影 (Esc)":"投影模式 (F)";$("projectExit").setAttribute("aria-pressed",String(on))}
function toggleProject(){closeControlMenu(false);const el=$("workspace");if(projected){setProject(false);if(document.fullscreenElement===el)document.exitFullscreen().catch(()=>{});return}setProject(true);if(el.requestFullscreen)el.requestFullscreen().catch(()=>{})}
document.addEventListener("fullscreenchange",()=>{if(document.fullscreenElement===$("workspace"))setProject(true);else if(projected)setProject(false)});
click("present",toggleProject);click("projectExit",toggleProject);click("projectPrev",()=>render(current-1));click("projectNext",()=>render(current+1));// Keep a single logical artboard; never independently stretch the plots.
function installSlideFit(stage){
  if(!stage)return ()=>{};
  let raf=0,disposed=false;
  const fit=()=>{
    raf=0;if(disposed)return;
    const frame=stage.querySelector(".slide-frame"),slide=stage.querySelector(".slide"),lab=stage.querySelector(".experiment"),body=stage.querySelector(".lab-body:not([hidden])");
    if(!frame||!slide)return;
    if(window.innerWidth<=800){frame.style.removeProperty("width");frame.style.removeProperty("height");slide.style.removeProperty("--fit-scale");if(body){body.style.transform="";body.style.top="";body.style.left=""}return}
    const cs=getComputedStyle(stage),w=Math.max(1,stage.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight)),h=Math.max(1,stage.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom));
    const zoom=Number(stage.dataset.zoom||100)/100,s=Math.min(w/1280,h/720)*zoom;
    frame.style.width=(1280*s)+"px";frame.style.height=(720*s)+"px";slide.style.setProperty("--fit-scale",String(s));
    if(lab&&body){
      const height=Math.max(1,body.scrollHeight,body.offsetHeight),width=lab.clientWidth,naturalWidth=Math.max(1,body.scrollWidth,body.offsetWidth);
      const ratio=Math.min(1,lab.clientHeight/height,width/naturalWidth);
      body.style.transform="scale("+ratio+")";
      body.style.left=Math.max(0,(width-naturalWidth*ratio)/2)+"px";
      body.style.top=Math.max(0,(lab.clientHeight-height*ratio)/2)+"px";
    }
  };
  const schedule=()=>{if(!disposed&&!raf)raf=requestAnimationFrame(fit)};
  const ro=new ResizeObserver(schedule);ro.observe(stage);
  const mo=new MutationObserver(schedule);mo.observe(stage,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:["hidden"]});
  window.addEventListener("resize",schedule);document.addEventListener("fullscreenchange",schedule);
  schedule();
  return ()=>{disposed=true;ro.disconnect();mo.disconnect();window.removeEventListener("resize",schedule);document.removeEventListener("fullscreenchange",schedule);if(raf)cancelAnimationFrame(raf)};
}

let sidebarOpen=innerWidth>800,slideZoom=100;let disposeFit=()=>{};function reFit(){disposeFit();disposeFit=installSlideFit($("stage"))}
function setSidebar(on){sidebarOpen=on;$("workbench").classList.toggle("sidebar-closed",!on);$("toolSidebar").setAttribute("aria-pressed",String(on))}
function setZoom(v){slideZoom=Math.max(75,Math.min(150,v));$("stage").dataset.zoom=slideZoom;reFit();$("zoomValue").textContent=slideZoom+"%";$("toolMinus").disabled=slideZoom<=75;$("toolPlus").disabled=slideZoom>=150}
function resetExperiment(){renderFullSlide()}
function showHelp(on){$("lessonHelp").hidden=!on}
function showBlack(on){$("lessonBlack").hidden=!on}
click("toolSidebar",()=>setSidebar(!sidebarOpen));click("toolFirst",()=>render(1));click("toolLast",()=>render(fullPageCount));click("toolReset",resetExperiment);click("toolMinus",()=>setZoom(slideZoom-10));click("toolPlus",()=>setZoom(slideZoom+10));click("toolFit",()=>setZoom(100));click("toolDock",()=>{dockOpen=!dockOpen;drawDock()});click("toolBlack",()=>showBlack(true));click("blackClose",()=>showBlack(false));click("toolHelp",()=>showHelp(true));click("helpClose",()=>showHelp(false));$("lessonHelp").addEventListener("click",e=>{if(e.target===$("lessonHelp"))showHelp(false)});
document.addEventListener("keydown",e=>{if(e.metaKey||e.ctrlKey||e.altKey)return;if(e.key==="Escape"){if(!$("lessonBlack").hidden){showBlack(false);return}if(!$("lessonHelp").hidden){showHelp(false);return}if(projected&&!document.fullscreenElement)toggleProject();return}if(e.target.closest?.("input,select,textarea,[role=combobox],[role=separator],[contenteditable]"))return;let key=e.key.toLowerCase();if(!$("lessonHelp").hidden||!$("lessonBlack").hidden){if(key==="b")showBlack(false);if(key==="?")showHelp(false);return}if(["arrowright","arrowleft","home","end","f","s","d","r","+","=","-","0","b","?"].includes(key))e.preventDefault();if(key==="arrowright")render(current+1);if(key==="arrowleft")render(current-1);if(key==="home")render(1);if(key==="end")render(fullPageCount);if(key==="f")toggleProject();if(key==="s"&&!projected)setSidebar(!sidebarOpen);if(key==="d"){dockOpen=!dockOpen;drawDock()}if(key==="r"){if(e.shiftKey)resetExperiment();else{revealed=!revealed;choose("a")}}if(key==="+"||key==="=")setZoom(slideZoom+10);if(key==="-")setZoom(slideZoom-10);if(key==="0")setZoom(100);if(key==="b")showBlack(true);if(key==="?")showHelp(true)});
installPanelResize($("workbench"));setSidebar(sidebarOpen);setZoom(100);render(locationPage());window.addEventListener("popstate",()=>render(locationPage()));window.addEventListener("hashchange",()=>{if(locationPage()!==current)render(locationPage())});
