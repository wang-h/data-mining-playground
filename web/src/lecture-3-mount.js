import {E} from "./full-lecture/core.js";
import {codeButton} from "./full-lecture/ann-studio-core.js";
import {mountLectureCodeEditor} from "./teaching-materials.js";

export function teachingModule(id,expected,ranges,samples,chapterClass="lecture-three"){
  const renderers=[];
  for(const [last,renderer] of ranges){
    if(last<=renderers.length)throw Error(id+" page ranges overlap");
    while(renderers.length<last)renderers.push(renderer);
  }
  if(renderers.length!==expected)throw Error(id+" page count mismatch");
  return {
    renderPage(root,page){
      const body=E("div","lab-body course-source integrated-lesson chapter-studio ann-studio "+chapterClass);
      body.dataset.sourcePage=String(page);
      root.dataset.lab=id;root.replaceChildren(body);
      renderers[page-1](body,page);
      if(samples[page]){
        const scene=body.querySelector(".ann-scene"),heading=scene.querySelector(".ann-scene-title");
        const header=E("div","ann-scene-header"),actions=E("div","ann-scene-actions");
        scene.prepend(header);header.append(heading,actions);codeButton(actions);
      }
    },
    mountCode(root,page){
      return mountLectureCodeEditor(root,page,samples[page],id);
    }
  };
}
