"use client";

import type { SubmissionInterval } from "@interfaces/statistics/types";
import Statistics from "@pages/Statistics";
import { statisticsActions } from "@store/reducers/statistics";
import { resumesWithUsage } from "@store/selectors/aggregated/resumes";
import { jobsSelector } from "@store/selectors/jobs";
import { statisticsSelector } from "@store/selectors/statistics";
import { useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";

const StatisticsRoot = () => {
  const dispatch = useDispatch();
  const jobs = useSelector(jobsSelector.jobs);
  const resumes = useSelector(resumesWithUsage);
  const stageActivity = useSelector(statisticsSelector.stageActivity);
  const stageActivityCursor = useSelector(
    statisticsSelector.stageActivityCursor,
  );
  const isLoadingMoreStageActivity = useSelector(
    statisticsSelector.isLoadingMoreStageActivity,
  );
  const submissionActivity = useSelector(statisticsSelector.submissionActivity);
  const submissionActivityTotal = useSelector(
    statisticsSelector.submissionActivityTotal,
  );
  const submissionActivityPeak = useSelector(
    statisticsSelector.submissionActivityPeak,
  );
  const isLoadingSubmissionActivity = useSelector(
    statisticsSelector.isLoadingSubmissionActivity,
  );

  const onFetchSubmissionActivity = useCallback(
    (params: {
      dateFrom: string;
      dateTo: string;
      interval: SubmissionInterval;
    }) => {
      dispatch(statisticsActions.fetchSubmissionActivity(params));
    },
    [dispatch],
  );

  return (
    <Statistics
      jobs={jobs}
      resumes={resumes}
      stageActivity={stageActivity}
      hasMoreStageActivity={Boolean(stageActivityCursor)}
      isLoadingMoreStageActivity={isLoadingMoreStageActivity}
      onLoadMoreStageActivity={() => {
        dispatch(statisticsActions.fetchMoreStageActivity());
      }}
      submissionActivity={submissionActivity}
      submissionActivityTotal={submissionActivityTotal}
      submissionActivityPeak={submissionActivityPeak}
      isLoadingSubmissionActivity={isLoadingSubmissionActivity}
      onFetchSubmissionActivity={onFetchSubmissionActivity}
    />
  );
};

export default StatisticsRoot;
