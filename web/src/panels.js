import {closeControlMenu} from "./controls.js";
// Accessible IDE splitters. CSS variables persist independently from slide state.
export function installPanelResize(root){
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
