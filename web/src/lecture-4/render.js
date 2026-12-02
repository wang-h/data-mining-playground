import {teachingModule} from "../lecture-3-mount.js";
import {bisectDemo,limitDemo,partition} from "./partition.js";
import {hierarchical} from "./hierarchical.js";
import {density} from "./density.js";
import {evaluation} from "./evaluation.js";
import {overview} from "./overview.js";
import {clusterCode} from "./code.js";
import {clusterPages} from "./plan.js";

const ranges=[
 [9,overview],[10,hierarchical],[15,overview],[16,density],[19,overview],
 [35,partition],[46,bisectDemo],[53,limitDemo],[88,hierarchical],[97,density],[102,evaluation]
];
export const {renderPage,mountCode}=teachingModule("lecture-4",clusterPages.length,ranges,clusterCode,"lecture-four");
