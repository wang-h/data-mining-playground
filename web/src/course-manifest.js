// This is the small course directory; experiments and source text are lazy imports.
import {P as legacyPages} from "./content.js";
import {extendedPages} from "./full-lecture/page-plan.js";
import {introPages,introChapters} from "./lecture-1/plan.js";
const classifierChapters=[
  {
    "slug": "intro",
    "title": "导论",
    "start": 1,
    "end": 3
  },
  {
    "slug": "knn",
    "title": "最近邻分类器",
    "start": 4,
    "end": 19
  },
  {
    "slug": "ann",
    "title": "人工神经网络",
    "start": 20,
    "end": 50
  },
  {
    "slug": "svm",
    "title": "支持向量机",
    "start": 51,
    "end": 75
  },
  {
    "slug": "bayes",
    "title": "贝叶斯分类器",
    "start": 76,
    "end": 101
  },
  {
    "slug": "ensemble",
    "title": "集成学习",
    "start": 102,
    "end": 125
  },
  {
    "slug": "evaluation",
    "title": "类不平衡与评估",
    "start": 126,
    "end": 150
  },
  {
    "slug": "summary",
    "title": "全章总结",
    "start": 151,
    "end": 152
  }
];
const entryPath=location.pathname.replace(/chapters\/[^/]+(?:\/index\.html)?\/?$/,"").replace(/index\.html$/,"").replace(/\/?$/,"/");
const isIntro=entryPath.endsWith("/lecture-1/");
const siteRoot=isIntro?entryPath.slice(0,-"lecture-1/".length):entryPath;
export const LECTURE=isIntro
 ? {number:"1",title:"数据挖掘导论",otherTitle:"Lecture 3.3 · 其他分类器",otherHref:siteRoot}
 : {number:"3.3",title:"其他分类器",otherTitle:"Lecture 1 · 数据挖掘导论",otherHref:siteRoot+"lecture-1/"};
export const P=isIntro?introPages:[...legacyPages,...extendedPages];
export const CHAPTERS=isIntro?introChapters:classifierChapters;
export const TOTAL=P.length;
export function chapterFor(page){return CHAPTERS.find(c=>page>=c.start&&page<=c.end)||CHAPTERS[0]}
export function normalizePage(value){return Math.max(1,Math.min(TOTAL,Math.trunc(Number(value)||1)))}
export function chapterHref(page){const n=normalizePage(page);return entryPath+"chapters/"+chapterFor(n).slug+"/#p"+n}
export function getPage(){
 const match=location.hash.match(/^#p(\d+)$/);
 if(match)return normalizePage(match[1]);
 const slug=location.pathname.match(/\/chapters\/([^/]+)/)?.[1];
 return CHAPTERS.find(c=>c.slug===slug)?.start||1;
}
// Explicit imports let Vite generate separate chunks rather than a 152-page monolith.
const loaders={intro:()=>import("./chapters/legacy.js"),knn:()=>import("./chapters/legacy.js"),ann:()=>import("./chapters/ann.js"),svm:()=>import("./chapters/svm.js"),bayes:()=>import("./chapters/bayes.js"),ensemble:()=>import("./chapters/ensemble.js"),evaluation:()=>import("./chapters/evaluation.js"),summary:()=>import("./chapters/summary.js")};
export function loadChapter(page){return isIntro?import("./lecture-1/render.js"):page<30?loaders.intro():loaders[chapterFor(page).slug]()}
export function defaultCodeVariant(page){return !isIntro&&page===27?"torch-perceptron":!isIntro&&page===29?"train-original":"supplement"}
