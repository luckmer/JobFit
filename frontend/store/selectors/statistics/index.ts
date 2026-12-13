import type { ResumeUsage } from "@interfaces/statistics/types";
import { createSelector } from "@reduxjs/toolkit";
import { createStoreSelectors } from "@store/helper";
import { store } from "@store/reducers/statistics";

export const statisticsSelector = createStoreSelectors(store);

export const resumeUsageKey = createSelector(
  [statisticsSelector.resumeUsage],
  (resumeUsageList: ResumeUsage[] = []): Record<number, ResumeUsage> =>
    resumeUsageList.reduce<Record<number, ResumeUsage>>((acc, item) => {
      acc[item.resume_id] = item;
      return acc;
    }, {}),
);
