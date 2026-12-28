import type { ColumnId as ColumnIdType } from "@interfaces/overview/types";
import type { Period } from "@interfaces/statistics/types";
export const COLUMN_IDS = [
  "new",
  "ranked",
  "applied",
  "screening",
  "tech interview",
  "final round",
  "offer",
  "rejected",
  "skipped",
] as const;

export type ColumnId = (typeof COLUMN_IDS)[number];

export const COLUMN_ID_TO_TITLE: Record<string, ColumnId> = {
  new: "new",
  ranked: "ranked",
  applied: "applied",
  screening: "screening",
  techInterview: "tech interview",
  finalRound: "final round",
  offer: "offer",
  rejected: "rejected",
  skipped: "skipped",
};

export const TITLE_TO_COLUMN_ID = Object.fromEntries(
  Object.entries(COLUMN_ID_TO_TITLE).map(([id, title]) => [title, id]),
) as Record<string, ColumnId>;

export const COLUMNS = [
  { fallback: "Nothing saved for later", id: "new", title: "New" },
  { fallback: "No applications sent", id: "ranked", title: "Ranked" },
  { fallback: "No recruiter call booked", id: "applied", title: "Applied" },
  { fallback: "No interview booked", id: "screening", title: "Screening" },
  {
    fallback: "No technical stage booked",
    id: "techInterview",
    title: "Tech Interview",
  },
  { fallback: "No finall round", id: "finalRound", title: "Final Round" },
  { fallback: "No offers yet", id: "offer", title: "Offer" },
  { fallback: "Nothing rejected", id: "rejected", title: "Rejected" },
  { fallback: "nothing passed over", id: "skipped", title: "Skipped" },
] as const;

export const ALL_CATEGORIES = "All categories";
export const SORT_OPTIONS = [
  "Newest first",
  "Oldest first",
  "Recently updated",
  "A–Z",
] as const;

export const STAGE_CONFIG: Record<
  ColumnIdType,
  { name: string; color: string }
> = {
  new: { name: "New", color: "#6b7280" },
  ranked: { name: "Ranked", color: "#4da6ff" },
  applied: { name: "Applied", color: "#6366f1" },
  screening: { name: "Screening", color: "#eab354" },
  techInterview: { name: "Tech interview", color: "#b48afa" },
  finalRound: { name: "Final round", color: "#b48afa" },
  offer: { name: "Offer", color: "#2dd4bf" },
  rejected: { name: "Rejected", color: "#f87171" },
  skipped: { name: "Skipped", color: "#71717a" },
};

export const ALL_TIME = "All time";
export const ALL_STAGES = "All stages";
export const ALL_RESUMES = "All resumes";
export const PERIOD_TO_TITLE: Record<Period, string> = {
  "7d": "Last 7 days",
  "30d": "Last 30 days",
  "90d": "Last 90 days",
  "12m": "Last 12 months",
};

export const PERIOD_TO_DAYS: Record<Period, number> = {
  "7d": 7,
  "30d": 30,
  "90d": 90,
  "12m": 365,
};

export const PERIOD_OPTIONS = [ALL_TIME, ...Object.keys(PERIOD_TO_TITLE)];
export const STAGE_OPTIONS = [ALL_STAGES, ...COLUMN_IDS];
