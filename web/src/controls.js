// Shared accessible controls. Popup is outside the scaled/clipped artboard, inside fullscreen.
const controllers=new WeakMap();let activeMenu=null,serial=0;
export function closeControlMenu(focus=false){activeMenu?.close(focus)}
export function syncSelect(select){controllers.get(select)?.sync()}
export function syncRange(input){if(!input||input.type!=="range")return;const min=Number(input.min||0),max=Number(input.max||100);input.style.setProperty("--range-progress",Math.max(0,Math.min(100,100*(Number(input.value)-min)/(max-min||1)))+"%")}
export function pressControl(button,pressed){if(!button)return;button.classList.toggle("active",Boolean(pressed));button.setAttribute("aria-pressed",String(Boolean(pressed)))}
export function mountSelect(select){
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
export function initExperimentControls(root){
  root.querySelectorAll("select").forEach(mountSelect);
  root.querySelectorAll('input[type="range"]').forEach(input=>{syncRange(input);input.addEventListener("input",()=>syncRange(input))});
  root.querySelectorAll(".controls button").forEach(button=>{if(button.hasAttribute("aria-pressed"))button.classList.toggle("active",button.getAttribute("aria-pressed")==="true")});
}
