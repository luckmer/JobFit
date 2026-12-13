import type {
  ResumeUsage,
  StageActivity,
  StatisticsEventsResponse,
} from "@interfaces/statistics/types";
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { PayloadType } from "@store/helper";

export const statisticsStore = "statisticsStore";

export type IStatisticsStore = {
  resumeUsage: ResumeUsage[];
  stageActivity: StageActivity[];
  stageActivityCursor?: string;
};

export const defaultState: IStatisticsStore = {
  resumeUsage: [],
  stageActivity: [],
  stageActivityCursor: undefined,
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
    setStageActivity(state, action: PayloadAction<StatisticsEventsResponse>) {
      state.stageActivity = action.payload.events;
      state.stageActivityCursor = action.payload.cursor;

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
