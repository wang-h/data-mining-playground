import {teachingModule} from "../lecture-3-mount.js";
import {recommendationPages} from "./plan.js";

const total = recommendationPages.length;

function lectureModule(renderer, samples) {
  return teachingModule("lecture-6", total, [[total, renderer]], samples, "lecture-six");
}

const loadRetrieval = () => import("./retrieval.js").then(({retrieval, retrievalCode}) =>
  lectureModule(retrieval, retrievalCode));
const loadRanking = () => import("./ranking.js").then(({ranking, rankingCode}) =>
  lectureModule(ranking, rankingCode));
const loadRerank = () => import("./rerank.js").then(({rerank, rerankCode}) =>
  lectureModule(rerank, rerankCode));

export function loadRecommendationPage(page) {
  if (page < 22) return loadRetrieval();
  if (page < 39) return loadRanking();
  return loadRerank();
}
