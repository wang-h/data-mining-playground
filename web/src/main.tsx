import React,{useEffect,useRef,useState} from "react";
import {createRoot} from "react-dom/client";
import {ChevronLeft,ChevronRight,PanelLeft,PanelBottom,Presentation,BookOpen,FileText,Search,Eye,EyeOff,SkipBack,SkipForward,RotateCcw,ZoomIn,ZoomOut,Scan,Keyboard,MonitorOff,Maximize,Minimize} from "lucide-react";
import {Button} from "./components/ui/button";
import {P} from "./content";
import {renderExperiment} from "./experiments";
import "./styles.css";
import {installSlideFit} from "./slide-fit.js";
import {mountSelect,syncSelect,closeControlMenu} from "./controls.js";
import {installPanelResize} from "./panels.js";
import {mountCodeEditor} from "./teaching-materials.js";
import {mountCourseSource,setCourseMode,sourceTitle,sourceCodeVariants} from "./course-source.js";
type Tab="question"|"answer"|"notes"|"code";
function CodePanel({page,variant}:{page:number,variant:string}){const host=useRef<HTMLDivElement>(null);useEffect(()=>mountCodeEditor(host.current,page,variant),[page,variant]);return <div className="code-panel-host" ref={host}/>;}
const groups=[{title:"01 · 分类器导入",start:0,end:3},{title:"02 · 最近邻分类器",start:3,end:19},{title:"03 · 人工神经网络",start:19,end:30}];
const tabs:{id:Tab;label:string}[]=[{id:"question",label:"课堂问题"},{id:"answer",label:"核心结论"},{id:"notes",label:"教师备注"},{id:"code",label:"Code / 代码"}];
function getPage(){return Math.max(1,Math.min(30,Number(location.hash.match(/^#p(\d+)$/)?.[1])||1))}
function App(){
const [page,setPage]=useState(getPage),[query,setQuery]=useState(""),[tab,setTab]=useState<Tab>("question"),[reveal,setReveal]=useState(false),[dock,setDock]=useState(true),[project,setProject]=useState(false),[sidebar,setSidebar]=useState(()=>window.innerWidth>800),[zoom,setZoom]=useState(100),[help,setHelp]=useState(false),[blackout,setBlackout]=useState(false),[mode,setMode]=useState<"source"|"experiment">("source"),[codeVariant,setCodeVariant]=useState("");
const p=P[page-1],group=groups.find(g=>page-1>=g.start&&page-1<g.end)!, experiment=useRef<HTMLDivElement>(null), workspace=useRef<HTMLElement>(null), projected=useRef(false), stage=useRef<HTMLDivElement>(null), root=useRef<HTMLDivElement>(null), jump=useRef<HTMLSelectElement>(null);
useEffect(()=>installPanelResize(root.current),[]);
useEffect(()=>{const el=root.current;if(!el)return;const open=(event:Event)=>{setCodeVariant((event as CustomEvent).detail?.variant||"supplement");setTab("code");setDock(true)};el.addEventListener("lesson:open-code",open);return()=>el.removeEventListener("lesson:open-code",open)},[]);
useEffect(()=>{root.current?.dispatchEvent(new CustomEvent("lesson:dock-mode",{detail:tab==="code"?"code":"normal"}))},[tab]);
useEffect(()=>mountSelect(jump.current),[]);
useEffect(()=>{syncSelect(jump.current);closeControlMenu(false)},[page]);
function toggleProject(){closeControlMenu(false);const el=workspace.current;if(!el)return;if(projected.current){projected.current=false;setProject(false);if(document.fullscreenElement===el)void document.exitFullscreen().catch(()=>{});return}projected.current=true;setProject(true);if(el.requestFullscreen)void el.requestFullscreen().catch(()=>{/* Keep the viewport-only fallback when fullscreen is denied. */})}
useEffect(()=>{const sync=()=>{if(document.fullscreenElement===workspace.current){projected.current=true;setProject(true)}else if(projected.current){projected.current=false;setProject(false)}};document.addEventListener("fullscreenchange",sync);return()=>document.removeEventListener("fullscreenchange",sync)},[]);
function go(n:number){setPage(Math.max(1,Math.min(30,n)))}
function resetExperiment(){closeControlMenu(false);if(experiment.current){experiment.current.replaceChildren();renderExperiment(p[5],p[6],page);mountCourseSource(experiment.current,page,mode)}}
useEffect(()=>{setCourseMode(experiment.current,mode);closeControlMenu(false)},[mode,page]);
useEffect(()=>installSlideFit(stage.current),[page,zoom,dock,sidebar,project,mode]);
function changeZoom(delta:number){setZoom(v=>Math.max(75,Math.min(150,v+delta)))}
function tool(label:string,icon:React.ReactNode,action:()=>void,disabled=false,pressed?:boolean,extra=""){return <button type="button" className={"toolbtn "+extra} title={label} aria-label={label} aria-pressed={pressed} disabled={disabled} onClick={action}>{icon}</button>}
useEffect(()=>{setTab("question");setReveal(false);setCodeVariant("");history.replaceState(null,"","#p"+page);if(experiment.current){experiment.current.replaceChildren();renderExperiment(p[5],p[6],page);mountCourseSource(experiment.current,page,mode)}requestAnimationFrame(()=>document.querySelector(".navitem.active")?.scrollIntoView({block:"nearest"}));},[page]);
useEffect(()=>{const listener=(e:KeyboardEvent)=>{
if(e.metaKey||e.ctrlKey||e.altKey)return;
if(e.key==="Escape"){if(blackout){setBlackout(false);return}if(help){setHelp(false);return}if(projected.current&&!document.fullscreenElement)toggleProject();return}
if((e.target as HTMLElement)?.closest("input,select,textarea,[contenteditable],[role=combobox],[role=separator]"))return;
if(help||blackout){if(e.key.toLowerCase()==="b"&&blackout)setBlackout(false);if(e.key==="?"&&help)setHelp(false);return}
const key=e.key.toLowerCase();
if(["arrowright","arrowleft","home","end","f","s","d","r","+","=","-","0","b","?","v"].includes(key))e.preventDefault();
if(key==="arrowright")go(page+1);
if(key==="arrowleft")go(page-1);
if(key==="home")go(1);
if(key==="end")go(30);
if(key==="f")toggleProject();
if(key==="v")setMode(v=>v==="source"?"experiment":"source");
if(key==="s"&&!projected.current)setSidebar(v=>!v);
if(key==="d")setDock(v=>!v);
if(key==="r"){if(e.shiftKey)resetExperiment();else{setDock(true);setTab("answer");setReveal(v=>!v)}}
if(key==="+"||key==="=")changeZoom(10);
if(key==="-")changeZoom(-10);
if(key==="0")setZoom(100);
if(key==="b")setBlackout(v=>!v);
if(key==="?")setHelp(v=>!v);
};document.addEventListener("keydown",listener);return()=>document.removeEventListener("keydown",listener)},[page,help,blackout]);
return <div ref={root} className={"workbench"+(project?" projector":"")+(!sidebar?" sidebar-closed":"")}>
<header className="topbar"><div className="brand"><span className="brandmark">H!</span><span>H!NT Classroom</span><span className="breadcrumb">/ Data Mining and Knowledge Processing</span></div><div className="topactions"><Button variant="outline" size="sm" onClick={toggleProject}><Presentation size={15}/>{project?"退出投影":"投影模式"}</Button><Button variant="outline" size="icon" aria-label="上一页" disabled={page===1} onClick={()=>go(page-1)}><ChevronLeft size={16}/></Button><Button variant="outline" size="icon" aria-label="下一页" disabled={page===30} onClick={()=>go(page+1)}><ChevronRight size={16}/></Button></div></header>
<div className="shell"><aside className="sidebar"><div className="sidehead"><small>EXPLORER / 课程目录</small><h2>Lecture 3.3 分类器</h2><input className="searchbox" placeholder="搜索标题或页码…" value={query} onChange={e=>setQuery(e.target.value)} aria-label="搜索课件"/></div><nav className="navigation">{groups.map(g=>{const items=P.slice(g.start,g.end).map((row,i)=>({row,n:g.start+i+1})).filter(({row,n})=>!query||row.slice(0,2).join(" ").toLowerCase().includes(query.toLowerCase())||String(n)===query);return items.length?<React.Fragment key={g.start}><div className="group">{g.title}</div>{items.map(({row,n})=><button className={"navitem"+(page===n?" active":"")} key={n} aria-current={page===n?"page":undefined} title={row[0]} onClick={()=>go(n)}><span className="num">{String(n).padStart(2,"0")}</span><FileText size={13} strokeWidth={1.6}/><span>{row[0]}</span></button>)}</React.Fragment>:null})}</nav><div className="sidefoot">30 slides · Lecture 3.3 · v0.8</div><div className="resize-handle vertical" data-resize="sidebar" role="separator" aria-label="调整左侧目录宽度" aria-orientation="vertical" tabIndex={0} title="拖动调整，双击恢复默认"></div></aside>
<section className="workspace" ref={workspace}><div className="editorbar"><div className="filetab"><BookOpen size={14}/><span className="filepage">Slide {String(page).padStart(2,"0")}</span><div className="course-view-switch" role="group" aria-label="课程视图"><button type="button" aria-pressed={mode==="source"} onClick={()=>setMode("source")}>课程正文</button><button type="button" aria-pressed={mode==="experiment"} onClick={()=>setMode("experiment")}>交互实验</button></div><span className="file-title">/ {p[0]}</span></div><div className="lesson-tools" role="toolbar" aria-label="授课工具栏">
<div className="toolgroup">{tool("显示 / 隐藏课程目录 (S)",<PanelLeft/>,()=>setSidebar(v=>!v),false,sidebar,"sidebar-toggle")}</div>
<div className="toolgroup">{tool("首页 (Home)",<SkipBack/>,()=>go(1),page===1)}{tool("上一页 (←)",<ChevronLeft/>,()=>go(page-1),page===1)}<span className="ui-select-host"><select ref={jump} data-wide="true" aria-label="跳转页码" value={page} onChange={e=>go(+e.target.value)}>{P.map((a,i)=><option key={i} value={i+1} data-menu-label={String(i+1).padStart(2,"0")+" · "+a[0]}>{String(i+1).padStart(2,"0")}</option>)}</select></span><span className="page-total">/ 30</span>{tool("下一页 (→)",<ChevronRight/>,()=>go(page+1),page===30)}{tool("末页 (End)",<SkipForward/>,()=>go(30),page===30)}</div>
<div className="toolgroup">{tool("重置当前实验 (Shift+R)",<RotateCcw/>,resetExperiment)}{tool("缩小 (−)",<ZoomOut/>,()=>changeZoom(-10),zoom<=75)}<span className="zoom-value">{zoom}%</span>{tool("放大 (+)",<ZoomIn/>,()=>changeZoom(10),zoom>=150)}{tool("适应画布 (0)",<Scan/>,()=>setZoom(100))}</div>
<div className="toolgroup">{tool("显示 / 隐藏底部面板 (D)",<PanelBottom/>,()=>setDock(v=>!v),false,dock)}{tool("黑屏 / 恢复 (B)",<MonitorOff/>,()=>setBlackout(true))}{tool("快捷键帮助 (?)",<Keyboard/>,()=>setHelp(true))}{tool(project?"退出投影 (Esc)":"投影模式 (F)",project?<Minimize/>:<Maximize/>,toggleProject,false,project)}</div></div></div>
<div className="slidewrap" ref={stage} data-zoom={zoom} key={"stage"+page}><div className="slide-frame"><article className="slide"><div className="slide-meta"><b>Data Mining and Knowledge Processing / {group.title}</b><span>3.3 · {String(page).padStart(2,"0")}</span></div><h1>{mode==="source"?sourceTitle(page):p[0]}</h1><p className={"lead"+(mode==="source"?" source-lead":"")}>{mode==="source"?"原课件第 "+page+" 页 · 正文复原":p[1]}</p><div className="slide-rule"/><div className="experiment" id="experiment" ref={experiment}/><div className="slidefoot"><span>{mode==="source"?"H!NT Lab · 原课件正文 · 图形网页重绘":"H!NT Lab · 增强课堂实验"}</span><span>{String(page).padStart(2,"0")} / 30</span></div></article></div></div>
<section className={"dock"+(!dock?" collapsed":"")}><div className="resize-handle horizontal" data-resize="dock" role="separator" aria-label="调整底部面板高度" aria-orientation="horizontal" tabIndex={0} title="拖动调整，双击恢复默认"></div><div className="dockbar" role="tablist" aria-label="教学面板">{tabs.map(t=><button key={t.id} role="tab" aria-selected={tab===t.id&&dock} className={"docktab"+(t.id==="code"?" code-tab":"")+(tab===t.id&&dock?" active":"")} onClick={()=>{if(t.id==="code"&&tab!=="code")setCodeVariant(mode==="source"?(sourceCodeVariants[page]?.[0]?.id||"supplement"):"supplement");setTab(t.id);setDock(true)}}>{t.label}</button>)}<button className="dockhide" aria-label={dock?"折叠教学面板":"展开教学面板"} onClick={()=>setDock(!dock)}><PanelBottom size={14}/></button></div>{dock&&<div className={"dockbody"+(tab==="code"?" code-dock":"")} role="tabpanel">{tab==="code"?<CodePanel page={page} variant={codeVariant||(mode==="source"?sourceCodeVariants[page]?.[0]?.id:"")||"supplement"}/>:tab==="question"?<><p className="question">{p[2]}</p><Button variant="outline" size="sm" className="mt-3" onClick={()=>{setTab("answer");setReveal(true)}}><Eye size={14}/> 揭示结论</Button></>:tab==="answer"?<>{reveal?<p className="answer">{p[3]}</p>:<p>先让学生作出判断，再揭示结论。</p>}<Button variant="outline" size="sm" className="mt-3" onClick={()=>setReveal(!reveal)}>{reveal?<EyeOff size={14}/>:<Eye size={14}/>} {reveal?"隐藏结论":"揭示结论"}</Button></>:<p>{p[4]}</p>}</div>}</section>
{help&&<div className="lesson-overlay" onClick={()=>setHelp(false)}><div role="dialog" aria-modal="true" aria-label="授课快捷键" className="help-card" onClick={e=>e.stopPropagation()}><h2>授课快捷键</h2><p>普通模式和投影模式都可使用；输入框和滑块操作不受影响。</p><div className="help-list"><span>上一页 / 下一页</span><kbd>← / →</kbd><span>首页 / 末页</span><kbd>Home / End</kbd><span>投影 / 退出</span><kbd>F / Esc</kbd><span>课程正文 / 交互实验</span><kbd>V</kbd><span>显示 / 隐藏目录</span><kbd>S</kbd><span>显示 / 隐藏底部面板</span><kbd>D</kbd><span>揭示 / 隐藏答案</span><kbd>R</kbd><span>重置当前实验</span><kbd>Shift + R</kbd><span>缩小 / 放大</span><kbd>− / +</kbd><span>适应画布</span><kbd>0</kbd><span>黑屏 / 恢复</span><kbd>B</kbd><span>快捷键帮助</span><kbd>?</kbd></div><button className="close-help" onClick={()=>setHelp(false)}>关闭</button></div></div>}{blackout&&<div className="lesson-blackout"><button onClick={()=>setBlackout(false)}>恢复课堂投影 · B / Esc</button></div>}
<div className="control-portal"/></section></div><footer className="statusbar"><span><b>●</b> Lecture 3.3　·　{group.title}</span><span>← → 翻页　 V 正文 / 实验　 F 投影　 R 答案　·　无需 AI API</span></footer></div>}
createRoot(document.getElementById("root")!).render(<App/>);
