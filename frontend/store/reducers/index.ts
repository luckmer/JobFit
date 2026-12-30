import { combineReducers } from "@reduxjs/toolkit";
import { jobReducers, jobStore } from "./jobs";
import { opencodeReducers, opencodeStore } from "./opencode";
import { resumeReducers, resumeStore } from "./resume";
import { statisticsReducers, statisticsStore } from "./statistics";
import { uiReducers, uiStore } from "./ui";

export const index = combineReducers({
  [statisticsStore]: statisticsReducers,
  [resumeStore]: resumeReducers,
  [uiStore]: uiReducers,
  [jobStore]: jobReducers,
  [opencodeStore]: opencodeReducers,
});
