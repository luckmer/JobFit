import { combineReducers } from "@reduxjs/toolkit";
import { persistReducer } from "redux-persist";
import { filtersReducers, filtersStore } from "./filters";
import { persistFilters } from "./filters/config";
import { jobReducers, jobStore } from "./jobs";
import { opencodeReducers, opencodeStore } from "./opencode";
import { resumeReducers, resumeStore } from "./resume";
import { statisticsReducers, statisticsStore } from "./statistics";
import { uiReducers, uiStore } from "./ui";

export const index = combineReducers({
  [filtersStore]: persistReducer(persistFilters, filtersReducers),
  [statisticsStore]: statisticsReducers,
  [resumeStore]: resumeReducers,
  [uiStore]: uiReducers,
  [jobStore]: jobReducers,
  [opencodeStore]: opencodeReducers,
});
