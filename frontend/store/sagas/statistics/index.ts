import {
  getStatisticsActivity,
  getStatisticsEvents,
  getStatisticsOverviewApi,
} from "@api/statistics";
import type { PayloadAction } from "@reduxjs/toolkit";
import {
  type PayloadTypes,
  statisticsActions,
} from "@store/reducers/statistics";
import { statisticsSelector } from "@store/selectors/statistics";
import { all, call, put, select, takeLatest } from "typed-redux-saga";

export function* fetchOverviewStatistics() {
  try {
    const data = yield* call(getStatisticsOverviewApi);

    yield* put(
      statisticsActions.setResumeUsage({
        resumeUsage: data.resume_usage,
      }),
    );
  } catch (err) {
    console.error("failed to fetch overview statistics", err);
  }
}

export function* fetchStageActivity() {
  try {
    const data = yield* call(getStatisticsEvents);
    yield* put(statisticsActions.setStageActivity(data));
  } catch (err) {
    console.error("failed to fetch stage activity", err);
  }
}

export function* fetchMoreStageActivity() {
  const cursor = yield* select(statisticsSelector.stageActivityCursor);

  if (!cursor) {
    return;
  }

  try {
    const data = yield* call(getStatisticsEvents, cursor);
    yield* put(statisticsActions.appendStageActivity(data));
  } catch (err) {
    console.error("failed to fetch more stage activity", err);
    yield* put(statisticsActions.setStageActivityLoadingFailed());
  }
}

export function* fetchSubmissionActivity(
  action: PayloadAction<PayloadTypes["fetchSubmissionActivity"]>,
) {
  try {
    const { dateFrom, dateTo, interval } = action.payload;
    const data = yield* call(getStatisticsActivity, dateFrom, dateTo, interval);

    yield* put(statisticsActions.setSubmissionActivity(data));
  } catch (err) {
    console.error("failed to fetch submission activity", err);
    yield* put(statisticsActions.setSubmissionActivityLoadingFailed());
  }
}

export function* fetchOverviewStatisticsSaga() {
  yield* takeLatest(
    statisticsActions.fetchOverviewStatistics,
    fetchOverviewStatistics,
  );
}

export function* fetchStageActivitySaga() {
  yield* takeLatest(statisticsActions.fetchStageActivity, fetchStageActivity);
}

export function* fetchMoreStageActivitySaga() {
  yield* takeLatest(
    statisticsActions.fetchMoreStageActivity,
    fetchMoreStageActivity,
  );
}

export function* fetchSubmissionActivitySaga() {
  yield* takeLatest(
    statisticsActions.fetchSubmissionActivity,
    fetchSubmissionActivity,
  );
}

export function* statisticsRootSaga() {
  yield all([
    fetchOverviewStatisticsSaga(),
    fetchStageActivitySaga(),
    fetchMoreStageActivitySaga(),
    fetchSubmissionActivitySaga(),
  ]);
}
