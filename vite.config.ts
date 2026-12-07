import {defineConfig} from "vite";
import react from "@vitejs/plugin-react";
import {fileURLToPath} from "node:url";
import {introChapters} from "./web/src/lecture-1/plan.js";
import {secondChapters} from "./web/src/lecture-2/plan.js";
import {treeChapters} from "./web/src/lecture-3-1/plan.js";
import {fitChapters} from "./web/src/lecture-3-2/plan.js";
import {clusterChapters} from "./web/src/lecture-4/plan.js";
import {recommendationChapters} from "./web/src/lecture-6/plan.js";
const root=fileURLToPath(new URL("./web/",import.meta.url));
const chapterSlugs=["intro","knn","ann","svm","bayes","ensemble","evaluation","summary"];
const input=Object.fromEntries([["home",fileURLToPath(new URL("./web/index.html",import.meta.url))],...chapterSlugs.map(slug=>[slug,fileURLToPath(new URL("./web/chapters/"+slug+"/index.html",import.meta.url))])]);
for(const [slug,chapters] of [["lecture-1",introChapters],["lecture-2",secondChapters],["lecture-3-1",treeChapters],["lecture-3-2",fitChapters],["lecture-4",clusterChapters],["lecture-6",recommendationChapters]] as const){
  input[slug]=fileURLToPath(new URL("./web/"+slug+"/index.html",import.meta.url));
  for(const chapter of chapters)input[slug+"-"+chapter.slug]=fileURLToPath(new URL("./web/"+slug+"/chapters/"+chapter.slug+"/index.html",import.meta.url));
}
export default defineConfig({root,base:"./",plugins:[react()],build:{outDir:"../dist",emptyOutDir:true,manifest:true,rollupOptions:{input}}});
