import {defineConfig} from "vite";
import react from "@vitejs/plugin-react";
import {fileURLToPath} from "node:url";
const root=fileURLToPath(new URL("./web/",import.meta.url));
const chapterSlugs=["intro","knn","ann","svm","bayes","ensemble","evaluation","summary"];
const input=Object.fromEntries([["home",fileURLToPath(new URL("./web/index.html",import.meta.url))],...chapterSlugs.map(slug=>[slug,fileURLToPath(new URL("./web/chapters/"+slug+"/index.html",import.meta.url))])]);
export default defineConfig({root,base:"./",plugins:[react()],build:{outDir:"../dist",emptyOutDir:true,manifest:true,rollupOptions:{input}}});
