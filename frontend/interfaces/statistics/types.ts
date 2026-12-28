import type { ColumnId } from "@interfaces/overview/types";

export type Pipeline = Partial<Record<ColumnId, number>>;

export type ResumeUsage = {
  interviewed: number;
  offers: number;
  resume_id: number;
  title: string;
  used: number;
};

export type StageActivity = {
  id: number;
  job_id: number;
  company: string;
  stage: ColumnId;
  event_date: string;
};

export type StatisticsOverviewResponse = {
  resume_usage: ResumeUsage[];
};

export type StatisticsEventsResponse = {
  events: StageActivity[];
  next_cursor: string | null;
};

export type SubmissionInterval = "week" | "month";

export type SubmissionActivityBucket = {
  date: string;
  label: string;
  count: number;
};

export type StatisticsActivityResponse = {
  total: number;
  peak: number;
  buckets: SubmissionActivityBucket[];
};

export type Period = "7d" | "30d" | "90d" | "12m";
