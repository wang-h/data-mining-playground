import {transcript} from "./evaluation-source.js";
import {sourcePreview,unavailableCode} from "./source-preview.js";
export function renderPage(root,page){sourcePreview(root,page,transcript[page])}
export const mountCode=unavailableCode;
