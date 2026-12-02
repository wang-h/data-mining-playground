import {lessonFormulas,lessonCode} from "./lesson-materials.js";
import {sourceCodeVariants} from "./course-source.js";
import {mountSelect} from "./controls.js";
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
export function enhanceTeachingMaterials(root,page){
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
export function mountCodeEditor(root,page,variant=""){
  if(!root)return ()=>{};
  const originals=sourceCodeVariants[page]||[];
  const choices=[...originals,...(lessonCode[page]?[{...lessonCode[page],id:"supplement",label:"课堂实验 · "+lessonCode[page].file}]:[])];
  let cleanup=()=>{};
  const open=id=>{cleanup();const sample=choices.find(v=>v.id===id)||choices.find(v=>v.id==="supplement")||choices[0];cleanup=mountEditorInstance(root,page,sample,choices,open)};
  open(variant);return ()=>cleanup();
}
export function mountLectureCodeEditor(root,page,sample,lecture){
  const choice=sample?{...sample,id:"supplement",label:"课堂实验 · "+sample.file}:null;
  return mountEditorInstance(root,page,choice,choice?[choice]:[],()=>{},lecture);
}
function mountEditorInstance(root,page,sample,choices,onChoice,lecture=""){
  if(!root)return ()=>{};
  root.replaceChildren();
  if(!sample){
    const empty=document.createElement("div");empty.className="code-empty";empty.textContent="本页以概念或图解为主，暂未配置独立的 Python 示例。";
    root.append(empty);return ()=>root.replaceChildren();
  }
  const storageKey="hint-code-draft-v1:"+(lecture?lecture+":":"")+page+(sample.id&&sample.id!=="supplement"?":"+sample.id:"");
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
