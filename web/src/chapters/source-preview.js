// Source recovery is not the same as a finished interactive slide.
// These explicit previews live on the development branch until each page is reviewed.
export function sourcePreview(root,page,text){
 root.replaceChildren();
 const body=document.createElement("div");body.className="lab-body course-source integrated-lesson chapter-preview";body.dataset.sourcePage=String(page);
 const status=document.createElement("div");status.className="chapter-preview-status";status.textContent="开发预览 · 原课件文字已提取，图形、公式及交互待逐页核对";
 const content=document.createElement("div");content.className="chapter-source-scroll";content.tabIndex=0;content.setAttribute("role","region");content.setAttribute("aria-label","原课件提取内容");
 const clean=String(text||"").split(/\n\s*Speaker notes:/)[0].replaceAll("‹#›","").split("\n").map(l=>l.trimEnd());
 let lines=[],table=null;
 function flushText(){if(!lines.length)return;const el=document.createElement("div");el.className="chapter-source-text";el.textContent=lines.join("\n").trim();if(el.textContent)content.append(el);lines=[]}
 function flushTable(){if(!table?.length){table=null;return}const wrap=document.createElement("div");wrap.className="chapter-source-table";const t=document.createElement("table");table.forEach((row,i)=>{const tr=document.createElement("tr");row.forEach(value=>{const td=document.createElement(i===0?"th":"td");td.textContent=value;tr.append(td)});t.append(tr)});wrap.append(t);content.append(wrap);table=null}
 for(const line of clean){
  if(line.trim()==="Table:"){flushText();flushTable();table=[];continue}
  if(table!==null){if(line.includes("\t")){table.push(line.split(/\t+/));continue}if(!line.trim())continue;flushTable()}
  if(line.trim()&&line.trim()!==String(page))lines.push(line)
 }
 flushText();flushTable();
 if(!content.textContent.trim()){const p=document.createElement("p");p.textContent="此页主要由原始插图或公式组成，文字提取不足，需查阅原图后重构。";content.append(p)}
 body.append(status,content);root.append(body);
}
export function unavailableCode(root){const p=document.createElement("div");p.className="code-empty";p.textContent="本页的代码示例尚未完成审核。";root.replaceChildren(p);return ()=>root.replaceChildren()}
