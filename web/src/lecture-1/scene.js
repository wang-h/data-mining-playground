import {E,buttonExt,feedbackExt,tableExt} from "../full-lecture/core.js";
import {scene} from "../full-lecture/ann-studio-core.js";

export function lessonScene(host,title) {
  const s=scene(host,title,"wide");
  s.graphic.setAttribute("role","region");
  s.graphic.setAttribute("aria-label",title);
  s.feedback.setAttribute("aria-live","polite");
  const example=E("div","lecture-one-example");
  s.side.className="lecture-one-example-notes";
  example.append(s.controls,s.graphic,s.steps,s.side,s.formula,s.feedback);
  s.section.querySelector(".ann-scene-grid").replaceWith(example);
  return s;
}

export function tiles(host,items,{active=-1,select}={}) {
  const hadFocus=host.contains(document.activeElement);
  const row=E("div","lecture-one-tiles");
  for(const [index,[heading,body,foot]] of items.entries()){
    const tile=select?buttonExt(row,"",()=>select(index),"lecture-one-tile"):E("div","lecture-one-tile");
    if(select)tile.setAttribute("aria-pressed",String(index===active));
    else {if(index===active)tile.classList.add("current");row.append(tile);}
    tile.append(E("b","",heading),E("span","",body));
    if(foot)tile.append(E("small","",foot));
  }
  host.replaceChildren(row);
  if(select&&hadFocus&&active>=0)row.children[active]?.focus();
  return row;
}

export function explain(s,text,facts) {
  feedbackExt(s,text,facts);
}

export function showTable(s,headers,rows,active=-1) {
  s.graphic.replaceChildren(tableExt(headers,rows,{active,className:"lecture-one-table"}));
}

export function go(page) {
  location.hash="#p"+page;
}

export function writingField(host,label,placeholder) {
  const wrapper=E("label","lecture-one-writing");
  const field=E("textarea");
  field.rows=2;
  field.placeholder=placeholder;
  field.maxLength=400;
  wrapper.append(E("span","",label),field);
  host.append(wrapper);
  return field;
}
