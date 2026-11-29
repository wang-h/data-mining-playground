// Keep a single logical artboard; never independently stretch the plots.
export function installSlideFit(stage){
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
  const mo=new MutationObserver(schedule);mo.observe(stage,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:["hidden","open"]});
  window.addEventListener("resize",schedule);document.addEventListener("fullscreenchange",schedule);
  schedule();
  return ()=>{disposed=true;ro.disconnect();mo.disconnect();window.removeEventListener("resize",schedule);document.removeEventListener("fullscreenchange",schedule);if(raf)cancelAnimationFrame(raf)};
}
