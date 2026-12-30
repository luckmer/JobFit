import { createJobApi, deleteJobApi, getJobsApi, patchJobApi } from "@api/jobs";
import type { ResumeUsage, StageActivity } from "@interfaces/statistics/types";
import type { PayloadAction } from "@reduxjs/toolkit";
import { jobActions, type PayloadTypes } from "@store/reducers/jobs";
import { statisticsActions } from "@store/reducers/statistics";
import { jobsSelector } from "@store/selectors/jobs";
import { resumeSelector } from "@store/selectors/resume";
import { resumeUsageKey } from "@store/selectors/statistics";
import { format } from "date-fns";
import { all, call, debounce, put, select, takeEvery } from "typed-redux-saga";
export function* fetchJobs() {
  const data = yield* call(getJobsApi);

  yield* put(
    jobActions.setJobs({
      jobs: data?.jobs ?? [],
      nextCursor: data?.next_cursor ?? null,
      isLoadingJobs: false,
    }),
  );
}

export function* updateJobStage(
  action: PayloadAction<PayloadTypes["updateJobStage"]>,
) {
  const jobs = yield* select(jobsSelector.jobs);

  const index = jobs.findIndex(
    (job) => job.id === parseInt(action.payload.id, 10),
  );

  if (index === -1) {
    return;
  }

  const job = jobs[index];

  try {
    const jobPayload = {
      last_updated: format(Date.now(), "yyyy-MM-dd"),
      event_date: action.payload.date,
      stage: job.stage,
    };

    yield* call(patchJobApi, parseInt(action.payload.id, 10), {
      job_payload: jobPayload,
    });

    const stage: StageActivity = {
      company: job.company,
      event_date: format(action.payload.date, "yyyy-MM-dd"),
      stage: job.stage,
      job_id: job.id,
      id: job.id,
    };

    yield* put(statisticsActions.addStageActivity(stage));
  } catch (err) {
    console.error("failed to patch job", err);
    yield* put(
      jobActions.updateJobStage({
        id: action.payload.id,
        date: action.payload.date,
        column: action.payload.prevColumn,
        prevColumn: action.payload.prevColumn,
      }),
    );
  }
}

export function* createJob(action: PayloadAction<PayloadTypes["createJob"]>) {
  try {
    const job = yield* call(createJobApi, action.payload);
    yield* put(jobActions.setJob(job));

    yield* put(
      statisticsActions.addStageActivity({
        company: job.company,
        event_date: format(Date.now(), "yyyy-MM-dd"),
        stage: job.stage,
        job_id: job.id,
        id: job.id,
      }),
    );

    const resumeId = Number(action.payload?.resumeID);
    if (!resumeId) {
      return;
    }

    const usageMap: Record<number, ResumeUsage> = yield* select(resumeUsageKey);
    const resumes = yield* select(resumeSelector.resumes);
    const resume = resumes.find((item) => item.id === resumeId);

    const currentUsage: ResumeUsage = usageMap[resumeId] ?? {
      resume_id: resumeId,
      title: resume?.title ?? "",
      used: 0,
      interviewed: 0,
      offers: 0,
    };

    const { stage } = action.payload;

    const updatedUsage: ResumeUsage = {
      ...currentUsage,
      used: currentUsage.used + 1,
      offers: currentUsage.offers + (stage === "offer" ? 1 : 0),
      interviewed:
        currentUsage.interviewed + (stage === "techInterview" ? 1 : 0),
    };

    yield* put(
      statisticsActions.updateResumeUsage({ resumeUsage: updatedUsage }),
    );
  } catch (err) {
    console.error("failed to create job", err);
  }
}

export function* deleteJob(action: PayloadAction<PayloadTypes["deleteJob"]>) {
  yield* call(deleteJobApi, action.payload);
  yield* put(jobActions.removeJob(action.payload));
}

export function* fetchJobsSaga() {
  yield* debounce(200, jobActions.fetchJobs, fetchJobs);
}

export function* updateJobStageSaga() {
  yield* debounce(200, jobActions.updateJobStage, updateJobStage);
}

export function* deleteJobSaga() {
  yield* takeEvery(jobActions.deleteJob, deleteJob);
}

export function* createJobSaga() {
  yield* takeEvery(jobActions.createJob, createJob);
}

export function* jobsRootSaga() {
  yield all([
    fetchJobsSaga(),
    updateJobStageSaga(),
    deleteJobSaga(),
    createJobSaga(),
  ]);
}
