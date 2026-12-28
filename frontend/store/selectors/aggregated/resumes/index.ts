import { createSelector } from "@reduxjs/toolkit";
import { resumeSelector } from "@store/selectors/resume";
import { resumeUsageKey } from "@store/selectors/statistics";

export const resumesWithUsage = createSelector(
  [resumeSelector.resumes, resumeUsageKey],
  (resumesList = [], usageById) =>
    resumesList.map((resume) => ({
      ...resume,
      usage: usageById[resume.id] ?? null,
    })),
);
