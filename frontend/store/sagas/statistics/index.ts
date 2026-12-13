import { getStatisticsEvents, getStatisticsOverviewApi } from "@api/statistics";
import { statisticsActions } from "@store/reducers/statistics";
import { all, call, put, takeLatest } from "typed-redux-saga";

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
    console.error("failed to create job", err);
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

export function* statisticsRootSaga() {
  yield all([fetchOverviewStatisticsSaga(), fetchStageActivitySaga()]);
}
