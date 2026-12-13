"use client";

import type { ColumnId, Outcome } from "@interfaces/overview/types";
import type { Pipeline } from "@interfaces/statistics/types";
import Statistics from "@pages/Statistics";
import { STAGE_CONFIG } from "@static/constants";
import { resumesWithUsage } from "@store/selectors/aggregated/resumes";
import { jobsSelector } from "@store/selectors/jobs";
import { statisticsSelector } from "@store/selectors/statistics";
import { useSelector } from "react-redux";

const StatisticsRoot = () => {
  const jobs = useSelector(jobsSelector.jobs);
  const resumes = useSelector(resumesWithUsage);
  const stageActivity = useSelector(statisticsSelector.stageActivity);

  const pipelineStages = jobs.reduce((acc, job) => {
    acc[job.stage] = (acc[job.stage] ?? 0) + 1;
    return acc;
  }, {} as Pipeline);

  const outcomes = jobs.reduce<Record<Outcome, number>>(
    (acc, { stage }) => {
      if (stage === "new") return acc;

      const key = stage === "offer" || stage === "rejected" ? stage : "active";
      acc[key] += 1;
      return acc;
    },
    { active: 0, offer: 0, rejected: 0 },
  );

  const pipelineChartData = (
    Object.entries(pipelineStages) as Array<[ColumnId, number]>
  ).map(([stage, value]) => ({
    name: STAGE_CONFIG[stage]?.name ?? stage,
    value,
    color: STAGE_CONFIG[stage]?.color ?? "#b48afa",
  }));

  return (
    <Statistics
      applicationSent={String(jobs.length)}
      outcomes={outcomes}
      resumes={resumes}
      submissions={[]}
      pipelineStages={pipelineStages}
      stageActivity={stageActivity}
      pipelineChartData={pipelineChartData}
    />
  );
};

export default StatisticsRoot;
