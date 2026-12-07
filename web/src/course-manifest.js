// This is the small course directory; experiments and source text are lazy imports.
import {P as legacyPages} from "./content.js";
import {extendedPages} from "./full-lecture/page-plan.js";
import {introPages,introChapters} from "./lecture-1/plan.js";
import {secondPages,secondChapters} from "./lecture-2/plan.js";
import {treePages,treeChapters} from "./lecture-3-1/plan.js";
import {fitPages,fitChapters} from "./lecture-3-2/plan.js";
import {clusterPages,clusterChapters} from "./lecture-4/plan.js";
import {recommendationPages,recommendationChapters} from "./lecture-6/plan.js";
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
const lectures=[
  {slug:"lecture-1",number:"1",title:"数据挖掘导论",pages:introPages,chapters:introChapters,load:()=>import("./lecture-1/render.js")},
  {slug:"lecture-2",number:"2",title:"认识数据与预处理",pages:secondPages,chapters:secondChapters,load:()=>import("./lecture-2/render.js")},
  {slug:"lecture-3-1",number:"3.1",title:"分类与决策树",pages:treePages,chapters:treeChapters,load:()=>import("./lecture-3-1/render.js")},
  {slug:"lecture-3-2",number:"3.2",title:"过拟合",pages:fitPages,chapters:fitChapters,load:()=>import("./lecture-3-2/render.js")},
  {slug:"",number:"3.3",title:"其他分类器",pages:[...legacyPages,...extendedPages],chapters:classifierChapters},
  {slug:"lecture-4",number:"4",title:"聚类",pages:clusterPages,chapters:clusterChapters,load:()=>import("./lecture-4/render.js")},
  {slug:"lecture-6",number:"6",title:"推荐系统",pages:recommendationPages,chapters:recommendationChapters,
    load:page=>import("./lecture-6/render.js").then(module=>module.loadRecommendationPage(page))}
];
const directory=entryPath.split("/").at(-2);
const current=lectures.find(lecture=>lecture.slug===directory)||lectures.find(lecture=>lecture.slug==="");
const slug=current.slug;
const siteRoot=slug?entryPath.slice(0,-(slug.length+1)):entryPath;
export const LECTURE={
  number:current.number,
  links:lectures.filter(lecture=>lecture!==current).map(lecture=>({
    title:`Lecture ${lecture.number} · ${lecture.title}`,
    href:siteRoot+(lecture.slug?lecture.slug+"/":"")
  }))
};
export const P=current.pages;
export const CHAPTERS=current.chapters;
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
export function loadChapter(page){return current.load?current.load(page):page<30?loaders.intro():loaders[chapterFor(page).slug]()}
export function defaultCodeVariant(page){return !slug&&page===27?"torch-perceptron":!slug&&page===29?"train-original":"supplement"}
