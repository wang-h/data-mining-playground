// The browser-only shell and the Vite entry use the same lesson, code and navigation modules.
if(location.protocol==="file:"&&/\/lecture-(?:[1246]|3-[12])\//.test(location.pathname)){
  document.body.textContent="请通过课程网站打开这讲课件。";
}else if(location.protocol==="file:"){
  const archive=new URL("../../legacy-30.html",document.currentScript.src);
  archive.hash=location.hash;
  location.replace(archive.href);
}else{
  startStandalone().catch(error=>{
    const message=document.createElement("p");
    message.textContent="课件加载失败，请刷新页面。"+String(error?.message||error);
    document.body.replaceChildren(message);
  });
}

async function startStandalone(){
  const [{P,CHAPTERS,TOTAL,LECTURE,chapterFor,chapterHref,getPage,normalizePage,loadChapter,defaultCodeVariant},
    {mountSelect,syncSelect,closeControlMenu},{installPanelResize},{installSlideFit}]=await Promise.all([
    import("../src/course-manifest.js"),
    import("../src/controls.js"),
    import("../src/panels.js"),
    import("../src/slide-fit.js")
  ]);
  document.body.innerHTML="<div class=\"workbench\" id=\"workbench\"><header class=\"topbar\"><div class=\"brand\"><span class=\"brandmark\">H!</span> H!NT Classroom <span class=\"breadcrumb\">/ Data Mining and Knowledge Processing</span></div><div class=\"topactions\"><button id=\"present\">投影模式 ⛶</button><button id=\"prev\">←</button><button id=\"next\">→</button></div></header><div class=\"shell\"><aside class=\"sidebar\"><div class=\"sidehead\"><h2>课程目录</h2><input class=\"searchbox\" id=\"filter\" placeholder=\"搜索标题或页码…\"></div><nav class=\"navigation\" id=\"nav\"></nav><div class=\"sidefoot\">152 页 · V0.13</div><div class=\"resize-handle vertical\" data-resize=\"sidebar\" role=\"separator\" aria-label=\"调整左侧目录宽度\" aria-orientation=\"vertical\" tabindex=\"0\" title=\"拖动调整，双击恢复默认\"></div></aside><section class=\"workspace\" id=\"workspace\"><div class=\"editorbar\"><div class=\"filetab\"><span class=\"filepage\">Slide <span id=\"chapter\"></span></span><span id=\"fileTitle\" class=\"file-title\"></span></div><div class=\"lesson-tools\" role=\"toolbar\" aria-label=\"授课工具栏\"><div class=\"toolgroup\"><button type=\"button\" id=\"toolSidebar\" class=\"toolbtn sidebar-toggle\" title=\"显示 / 隐藏课程目录 (S)\" aria-label=\"显示 / 隐藏课程目录 (S)\">▥</button></div><div class=\"toolgroup\"><button type=\"button\" id=\"toolFirst\" class=\"toolbtn \" title=\"首页 (Home)\" aria-label=\"首页 (Home)\">⇤</button><button type=\"button\" id=\"projectPrev\" class=\"toolbtn \" title=\"上一页 (←)\" aria-label=\"上一页 (←)\">‹</button><span class=\"ui-select-host\"><select id=\"jump\" data-wide=\"true\" aria-label=\"跳转页码\"></select></span><span class=\"page-total\">/ 152</span><button type=\"button\" id=\"projectNext\" class=\"toolbtn \" title=\"下一页 (→)\" aria-label=\"下一页 (→)\">›</button><button type=\"button\" id=\"toolLast\" class=\"toolbtn \" title=\"末页 (End)\" aria-label=\"末页 (End)\">⇥</button></div><div class=\"toolgroup\"><button type=\"button\" id=\"toolReset\" class=\"toolbtn \" title=\"重置当前实验 (Shift+R)\" aria-label=\"重置当前实验 (Shift+R)\">↻</button><button type=\"button\" id=\"toolMinus\" class=\"toolbtn \" title=\"缩小 (−)\" aria-label=\"缩小 (−)\">−</button><span class=\"zoom-value\" id=\"zoomValue\">100%</span><button type=\"button\" id=\"toolPlus\" class=\"toolbtn \" title=\"放大 (+)\" aria-label=\"放大 (+)\">+</button><button type=\"button\" id=\"toolFit\" class=\"toolbtn \" title=\"适应画布 (0)\" aria-label=\"适应画布 (0)\">⊡</button></div><div class=\"toolgroup\"><button type=\"button\" id=\"toolDock\" class=\"toolbtn \" title=\"显示 / 隐藏底部面板 (D)\" aria-label=\"显示 / 隐藏底部面板 (D)\">▤</button><button type=\"button\" id=\"toolBlack\" class=\"toolbtn \" title=\"黑屏 / 恢复 (B)\" aria-label=\"黑屏 / 恢复 (B)\">■</button><button type=\"button\" id=\"toolHelp\" class=\"toolbtn \" title=\"快捷键帮助 (?)\" aria-label=\"快捷键帮助 (?)\">?</button><button type=\"button\" id=\"projectExit\" class=\"toolbtn \" title=\"投影模式 (F)\" aria-label=\"投影模式 (F)\">⛶</button></div><span hidden id=\"position\"></span><span hidden id=\"progress\"></span></div></div><div class=\"slidewrap\" id=\"stage\" data-zoom=\"100\"><div class=\"slide-frame\"><article class=\"slide\"><div class=\"slide-meta\"><b>Data Mining and Knowledge Processing / LECTURE 3.3</b><span id=\"slideNo\"></span></div><h1 id=\"title\"></h1><p class=\"lead\" id=\"lead\"></p><div class=\"slide-rule\"></div><div class=\"experiment\" id=\"experiment\"></div><div class=\"slidefoot\"><span>H!NT Lab · Interactive Textbook</span><span id=\"footNo\"></span></div></article></div></div><section class=\"dock\"><div class=\"resize-handle horizontal\" data-resize=\"dock\" role=\"separator\" aria-label=\"调整底部面板高度\" aria-orientation=\"horizontal\" tabindex=\"0\" title=\"拖动调整，双击恢复默认\"></div><div class=\"dockbar\" role=\"tablist\"><button class=\"docktab active\" id=\"tabq\">课堂问题</button><button class=\"docktab\" id=\"taba\">核心结论</button><button class=\"docktab\" id=\"tabn\">教师备注</button><button class=\"docktab code-tab\" id=\"tabc\">Code / 代码</button><button class=\"dockhide\" id=\"toggleDock\">折叠 / 展开</button></div><div class=\"dockbody\" id=\"dockbody\"><p class=\"question\" id=\"question\"></p><p class=\"answer\" id=\"key\" hidden></p><p id=\"notes\" hidden></p><div id=\"codePanel\" class=\"code-panel-host\" hidden></div><button class=\"fallback-reveal\" id=\"reveal\">揭示核心结论</button></div></section><div class=\"lesson-overlay\" id=\"lessonHelp\" hidden><div class=\"help-card\" role=\"dialog\" aria-modal=\"true\" aria-label=\"授课快捷键\"><h2>授课快捷键</h2><p>普通模式和投影模式都可使用；输入框和滑块操作不受影响。</p><div class=\"help-list\"><span>上一页 / 下一页</span><kbd>← / →</kbd><span>首页 / 末页</span><kbd>Home / End</kbd><span>投影 / 退出</span><kbd>F / Esc</kbd><span>显示 / 隐藏目录</span><kbd>S</kbd><span>显示 / 隐藏底部面板</span><kbd>D</kbd><span>揭示 / 隐藏答案</span><kbd>R</kbd><span>重置当前实验</span><kbd>Shift + R</kbd><span>缩小 / 放大</span><kbd>− / +</kbd><span>适应画布</span><kbd>0</kbd><span>黑屏 / 恢复</span><kbd>B</kbd><span>快捷键帮助</span><kbd>?</kbd></div><button id=\"helpClose\" class=\"close-help\">关闭</button></div></div><div class=\"lesson-blackout\" id=\"lessonBlack\" hidden><button id=\"blackClose\">恢复课堂投影 · B / Esc</button></div><div class=\"control-portal\"></div></section></div><footer class=\"statusbar\"><span><b>●</b> Lecture 3.3 · Interactive Textbook</span><span>← → 翻页 · F 投影 · R 揭示结论</span></footer></div>";
  const $=id=>document.getElementById(id);
  for(const link of LECTURE.links){
    const lectureLink=document.createElement("a");
    lectureLink.className="lecture-switch";
    lectureLink.href=link.href;
    lectureLink.textContent=link.title+" ↗";
    $("filter").before(lectureLink);
  }
  document.querySelector(".statusbar span").lastChild.textContent=" Lecture "+LECTURE.number+" · Interactive Textbook";
  document.querySelector(".sidefoot").textContent=TOTAL+" 页 · V0.13";
  document.querySelector(".page-total").textContent="/ "+TOTAL;
  let current=1;
  function click(id,handler){$(id).addEventListener("click",handler)}
  let renderSerial=0,slideDispose=()=>{},lastChapter="";
  function navigateAddress(n){
   const href=chapterHref(n),slug=chapterFor(n).slug;
   if(location.pathname+location.hash!==href){if(lastChapter&&lastChapter!==slug)history.pushState(null,"",href);else history.replaceState(null,"",href)}
   lastChapter=slug
  }
  function mountFullCode(root,n,variant){
   let dead=false,dispose=()=>{};root.textContent="加载章节代码…";
   loadChapter(n).then(m=>{if(!dead)dispose=m.mountCode(root,n,variant)||(()=>{})}).catch(e=>{if(!dead)root.textContent="加载失败："+String(e)});
   return ()=>{dead=true;dispose()};
  }
  function renderFullSlide(){
   const n=current,el=$("experiment"),id=++renderSerial;
   slideDispose();slideDispose=()=>{};closeControlMenu(false);el.replaceChildren();delete el.dataset.renderedPage;
   const status=document.createElement("div");status.className="chapter-loading";status.textContent="正在加载章节…";el.append(status);
   loadChapter(n).then(m=>{if(id!==renderSerial||n!==current)return;el.replaceChildren();slideDispose=m.renderPage(el,n)||(()=>{});el.dataset.renderedPage=String(n)}).catch(e=>{if(id!==renderSerial)return;el.replaceChildren();const msg=document.createElement("div");msg.className="chapter-loading";msg.textContent="章节加载失败："+String(e?.message||e);const retry=document.createElement("button");retry.textContent="重试";retry.onclick=renderFullSlide;msg.append(retry);el.append(msg)})
  }
  function drawFullDirectory(){
   const nav=$("nav"),query=$("filter").value.trim().toLowerCase(),active=chapterFor(current);
   nav.replaceChildren();
   const directory=document.createElement("div");directory.className="chapter-directory";
   CHAPTERS.forEach((g,i)=>{const a=document.createElement("a"),title=document.createElement("span"),pages=document.createElement("small");a.className="chapter-link"+(g.slug===active.slug?" active":"");a.href=chapterHref(g.start);title.textContent=String(i+1).padStart(2,"0")+" · "+g.title;pages.textContent=g.start+"–"+g.end;a.append(title,pages);if(g.slug===active.slug)a.setAttribute("aria-current","location");a.onclick=e=>{if(e.button!==0||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return;e.preventDefault();render(g.start)};directory.append(a)});nav.append(directory);
   CHAPTERS.filter(g=>query||g.slug===active.slug).forEach(g=>{
    const visible=P.slice(g.start-1,g.end).map((p,j)=>({p,n:g.start+j})).filter(({p,n})=>!query||p.slice(0,2).join(" ").toLowerCase().includes(query)||String(n)===query);
    if(!visible.length)return;
    const heading=document.createElement("div");heading.className="group";heading.textContent=query?g.title:"当前章节 · "+g.title;nav.append(heading);
    visible.forEach(({p,n})=>{const b=document.createElement("button"),num=document.createElement("span"),title=document.createElement("span");b.className="navitem"+(n===current?" active":"");b.title=p[0];num.className="num";num.textContent=String(n).padStart(2,"0");title.textContent=p[0];b.append(num,title);b.onclick=()=>render(n);if(n===current)b.setAttribute("aria-current","page");nav.append(b)})
   })
  }
  let tab="q",revealed=false,dockOpen=true,disposeEditor=null,editorPage=0,editorVariant="",codeVariant="";
  function choose(t){tab=t;dockOpen=true;drawDock()}
  $("workbench").addEventListener("lesson:open-code",event=>{codeVariant=event.detail?.variant||"supplement";choose("c")});
  function updateSourceHeader(){const p=P[current-1];document.querySelector(".slide-meta b").textContent="Data Mining and Knowledge Processing / LECTURE "+LECTURE.number;$("title").textContent=current===1?"数据挖掘与知识处理":p[0];$("lead").textContent=p[1];$("fileTitle").textContent=" / "+p[0]}
  function drawDock(){$("dockbody").hidden=!dockOpen;document.querySelector(".dock").classList.toggle("collapsed",!dockOpen);$("toolDock").setAttribute("aria-pressed",String(dockOpen));["q","a","n","c"].forEach(x=>$("tab"+x).classList.toggle("active",tab===x&&dockOpen));$("question").hidden=tab!=="q";$("key").hidden=tab!=="a"||!revealed;$("notes").hidden=tab!=="n";$("reveal").hidden=tab==="n"||tab==="c";$("codePanel").hidden=tab!=="c"||!dockOpen;$("dockbody").classList.toggle("code-dock",tab==="c"&&dockOpen);$("workbench").dispatchEvent(new CustomEvent("lesson:dock-mode",{detail:tab==="c"?"code":"normal"}));if(tab==="c"&&dockOpen){const variant=codeVariant||defaultCodeVariant(current);if(editorPage!==current||editorVariant!==variant||!disposeEditor){disposeEditor?.();disposeEditor=mountFullCode($("codePanel"),current,variant);editorPage=current;editorVariant=variant}}else if(disposeEditor){disposeEditor();disposeEditor=null;editorPage=0;editorVariant=""}$("reveal").textContent=tab==="a"&&revealed?"隐藏结论":"揭示核心结论"}

  function render(n){
   current=normalizePage(n);const p=P[current-1];
   $("chapter").textContent=String(current).padStart(2,"0");updateSourceHeader();
   $("question").textContent=p[2];$("key").textContent=p[3];$("notes").textContent=p[4];$("slideNo").textContent=LECTURE.number+" · "+String(current).padStart(2,"0");$("footNo").textContent=current+" / "+TOTAL;$("position").textContent=current+" / "+TOTAL;$("progress").style.width=current/TOTAL*100+"%";$("jump").value=current;syncSelect($("jump"));
   for(const id of ["prev","projectPrev","toolFirst"])$(id).disabled=current===1;
   for(const id of ["next","projectNext","toolLast"])$(id).disabled=current===TOTAL;
   tab="q";revealed=false;codeVariant="";drawDock();drawFullDirectory();renderFullSlide();navigateAddress(current);$("stage").scrollTop=0;document.querySelector(".navitem.active")?.scrollIntoView({block:"nearest"});
  }
  P.forEach((p,i)=>{const o=document.createElement("option");o.value=i+1;o.textContent=String(i+1).padStart(2,"0");o.dataset.menuLabel=String(i+1).padStart(2,"0")+" · "+p[0];$("jump").append(o)});
  click("prev",()=>render(current-1));click("next",()=>render(current+1));$("jump").addEventListener("change",()=>render($("jump").value));mountSelect($("jump"));$("filter").addEventListener("input",drawFullDirectory);["q","a","n","c"].forEach(x=>click("tab"+x,()=>{if(x==="c"&&tab!=="c")codeVariant=defaultCodeVariant(current);choose(x)}));click("toggleDock",()=>{dockOpen=!dockOpen;drawDock()});click("reveal",()=>{revealed=tab==="a"?!revealed:true;choose("a")});let projected=false;
  function setProject(on){projected=on;$("workbench").classList.toggle("projector",on);$("present").textContent=on?"退出投影":"投影模式 ⛶";$("projectExit").textContent=on?"⊟":"⛶";$("projectExit").title=on?"退出投影 (Esc)":"投影模式 (F)";$("projectExit").setAttribute("aria-pressed",String(on))}
  function toggleProject(){closeControlMenu(false);const el=$("workspace");if(projected){setProject(false);if(document.fullscreenElement===el)document.exitFullscreen().catch(()=>{});return}setProject(true);if(el.requestFullscreen)el.requestFullscreen().catch(()=>{})}
  document.addEventListener("fullscreenchange",()=>{if(document.fullscreenElement===$("workspace"))setProject(true);else if(projected)setProject(false)});
  click("present",toggleProject);click("projectExit",toggleProject);click("projectPrev",()=>render(current-1));click("projectNext",()=>render(current+1));
  let sidebarOpen=innerWidth>800,slideZoom=100;let disposeFit=()=>{};function reFit(){disposeFit();disposeFit=installSlideFit($("stage"))}
  function setSidebar(on){sidebarOpen=on;$("workbench").classList.toggle("sidebar-closed",!on);$("toolSidebar").setAttribute("aria-pressed",String(on))}
  function setZoom(v){slideZoom=Math.max(75,Math.min(150,v));$("stage").dataset.zoom=slideZoom;reFit();$("zoomValue").textContent=slideZoom+"%";$("toolMinus").disabled=slideZoom<=75;$("toolPlus").disabled=slideZoom>=150}
  function resetExperiment(){renderFullSlide()}
  function showHelp(on){$("lessonHelp").hidden=!on}
  function showBlack(on){$("lessonBlack").hidden=!on}
  click("toolSidebar",()=>setSidebar(!sidebarOpen));click("toolFirst",()=>render(1));click("toolLast",()=>render(TOTAL));click("toolReset",resetExperiment);click("toolMinus",()=>setZoom(slideZoom-10));click("toolPlus",()=>setZoom(slideZoom+10));click("toolFit",()=>setZoom(100));click("toolDock",()=>{dockOpen=!dockOpen;drawDock()});click("toolBlack",()=>showBlack(true));click("blackClose",()=>showBlack(false));click("toolHelp",()=>showHelp(true));click("helpClose",()=>showHelp(false));$("lessonHelp").addEventListener("click",e=>{if(e.target===$("lessonHelp"))showHelp(false)});
  document.addEventListener("keydown",e=>{if(e.metaKey||e.ctrlKey||e.altKey)return;if(e.key==="Escape"){if(!$("lessonBlack").hidden){showBlack(false);return}if(!$("lessonHelp").hidden){showHelp(false);return}if(projected&&!document.fullscreenElement)toggleProject();return}if(e.target.closest?.("input,select,textarea,[role=combobox],[role=separator],[role=region][tabindex],[contenteditable]"))return;let key=e.key.toLowerCase();if(!$("lessonHelp").hidden||!$("lessonBlack").hidden){if(key==="b")showBlack(false);if(key==="?")showHelp(false);return}if(["arrowright","arrowleft","home","end","f","s","d","r","+","=","-","0","b","?"].includes(key))e.preventDefault();if(key==="arrowright")render(current+1);if(key==="arrowleft")render(current-1);if(key==="home")render(1);if(key==="end")render(TOTAL);if(key==="f")toggleProject();if(key==="s"&&!projected)setSidebar(!sidebarOpen);if(key==="d"){dockOpen=!dockOpen;drawDock()}if(key==="r"){if(e.shiftKey)resetExperiment();else{revealed=!revealed;choose("a")}}if(key==="+"||key==="=")setZoom(slideZoom+10);if(key==="-")setZoom(slideZoom-10);if(key==="0")setZoom(100);if(key==="b")showBlack(true);if(key==="?")showHelp(true)});
  installPanelResize($("workbench"));setSidebar(sidebarOpen);setZoom(100);render(getPage());const syncPage=()=>{if(getPage()!==current)render(getPage())};
  window.addEventListener("popstate",syncPage);
  window.addEventListener("hashchange",syncPage);
}
