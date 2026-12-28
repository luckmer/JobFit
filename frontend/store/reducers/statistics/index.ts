import type {
  ResumeUsage,
  StageActivity,
  StatisticsActivityResponse,
  StatisticsEventsResponse,
  SubmissionActivityBucket,
  SubmissionInterval,
} from "@interfaces/statistics/types";
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { PayloadType } from "@store/helper";

export const statisticsStore = "statisticsStore";

export type IStatisticsStore = {
  resumeUsage: ResumeUsage[];
  stageActivity: StageActivity[];
  stageActivityCursor: string | null;
  isLoadingMoreStageActivity: boolean;
  submissionActivity: SubmissionActivityBucket[];
  submissionActivityTotal: number;
  submissionActivityPeak: number;
  isLoadingSubmissionActivity: boolean;
};

export const defaultState: IStatisticsStore = {
  resumeUsage: [],
  stageActivity: [],
  stageActivityCursor: null,
  isLoadingMoreStageActivity: false,
  submissionActivity: [],
  submissionActivityTotal: 0,
  submissionActivityPeak: 0,
  isLoadingSubmissionActivity: false,
};

export const store = createSlice({
  name: statisticsStore,
  initialState: defaultState,
  reducers: {
    fetchOverviewStatistics(state) {
      return state;
    },
    fetchStageActivity(state) {
      return state;
    },
    fetchSubmissionActivity(
      state,
      _: PayloadAction<{
        dateFrom: string;
        dateTo: string;
        interval: SubmissionInterval;
      }>,
    ) {
      state.isLoadingSubmissionActivity = true;
      return state;
    },
    setSubmissionActivity(
      state,
      action: PayloadAction<StatisticsActivityResponse>,
    ) {
      state.submissionActivity = action.payload.buckets;
      state.submissionActivityTotal = action.payload.total;
      state.submissionActivityPeak = action.payload.peak;
      state.isLoadingSubmissionActivity = false;

      return state;
    },
    setSubmissionActivityLoadingFailed(state) {
      state.isLoadingSubmissionActivity = false;
      return state;
    },
    fetchMoreStageActivity(state) {
      if (!state.stageActivityCursor || state.isLoadingMoreStageActivity) {
        return state;
      }

      state.isLoadingMoreStageActivity = true;
      return state;
    },
    setStageActivity(state, action: PayloadAction<StatisticsEventsResponse>) {
      state.stageActivity = action.payload.events;
      state.stageActivityCursor = action.payload.next_cursor;
      state.isLoadingMoreStageActivity = false;

      return state;
    },
    appendStageActivity(
      state,
      action: PayloadAction<StatisticsEventsResponse>,
    ) {
      state.stageActivity.push(...action.payload.events);
      state.stageActivityCursor = action.payload.next_cursor;
      state.isLoadingMoreStageActivity = false;

      return state;
    },
    setStageActivityLoadingFailed(state) {
      state.isLoadingMoreStageActivity = false;
      return state;
    },
    addStageActivity(state, action: PayloadAction<StageActivity>) {
      state.stageActivity.unshift({
        ...action.payload,
        id: state.stageActivity.length + 1,
      });
      return state;
    },
    setResumeUsage(
      state,
      action: PayloadAction<{ resumeUsage: ResumeUsage[] }>,
    ) {
      state.resumeUsage = action.payload.resumeUsage;
      return state;
    },

    updateResumeUsage(
      state,
      action: PayloadAction<{ resumeUsage: ResumeUsage }>,
    ) {
      const { resumeUsage } = action.payload;
      const index = state.resumeUsage.findIndex(
        (item) => item.resume_id === resumeUsage.resume_id,
      );

      if (index === -1) {
        state.resumeUsage.push(resumeUsage);
      } else {
        state.resumeUsage[index] = resumeUsage;
      }

      return state;
    },
  },
});

export const statisticsReducers = store.reducer;
export const statisticsActions = store.actions;

export type PayloadTypes = PayloadType<typeof statisticsActions>;
