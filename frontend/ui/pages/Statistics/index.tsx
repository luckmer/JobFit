"use client";

import { Typography } from "@components/Typography";
import type { Job } from "@interfaces/job/types";
import type { ColumnId, Outcome } from "@interfaces/overview/types";
import type { Resume } from "@interfaces/resume/types";
import type {
  Pipeline,
  ResumeUsage,
  StageActivity,
  SubmissionActivityBucket,
  SubmissionInterval,
} from "@interfaces/statistics/types";
import {
  ALL_RESUMES,
  ALL_STAGES,
  ALL_TIME,
  PERIOD_TO_DAYS,
  STAGE_CONFIG,
} from "@static/constants";
import { format, isValid, parseISO, startOfDay, subDays } from "date-fns";
import { type FC, useEffect, useMemo, useState } from "react";
import { FormProvider, useForm, useWatch } from "react-hook-form";
import OutcomesSection from "./Sections/OutcomesSection";
import PipelineSection from "./Sections/PipelineSection";
import ResumeUsageSection from "./Sections/ResumeUsageSection";
import StageActivitySection from "./Sections/StageActivitySection";
import {
  defaultStatisticsFilters,
  type IFiltersForm,
  StatisticsFilters,
} from "./Sections/StatisticsFilters";
import SubmissionsSection from "./Sections/SubmissionsSection";

export type IProps = {
  jobs: Job[];
  resumes: (Resume & { usage: ResumeUsage | null })[];
  stageActivity: StageActivity[];
  hasMoreStageActivity: boolean;
  isLoadingMoreStageActivity: boolean;
  onLoadMoreStageActivity: () => void;
  submissionActivity: SubmissionActivityBucket[];
  submissionActivityTotal: number;
  submissionActivityPeak: number;
  isLoadingSubmissionActivity: boolean;
  onFetchSubmissionActivity: (params: {
    dateFrom: string;
    dateTo: string;
    interval: SubmissionInterval;
  }) => void;
};

const parseDateValue = (value?: string | null) => {
  if (!value) return null;

  const normalized = value.includes("T") ? value : value.replace(" ", "T");
  const parsed = parseISO(normalized);

  return isValid(parsed) ? parsed : null;
};

const Statistics: FC<IProps> = ({
  jobs,
  stageActivity,
  resumes,
  hasMoreStageActivity,
  isLoadingMoreStageActivity,
  onLoadMoreStageActivity,
  submissionActivity,
  submissionActivityTotal,
  submissionActivityPeak,
  isLoadingSubmissionActivity,
  onFetchSubmissionActivity,
}) => {
  const form = useForm<IFiltersForm>({
    defaultValues: defaultStatisticsFilters,
  });
  const [activityInterval, setActivityInterval] =
    useState<SubmissionInterval>("month");
  const [today, setToday] = useState<Date | null>(null);

  useEffect(() => {
    setToday(new Date());
  }, []);

  const [search, period, stage, resume] = useWatch({
    control: form.control,
    name: ["search", "period", "stage", "resume"],
  });

  const activityRange = useMemo(() => {
    if (!today) {
      return null;
    }

    const periodDays =
      period === ALL_TIME
        ? null
        : (PERIOD_TO_DAYS[period as keyof typeof PERIOD_TO_DAYS] ?? null);

    let dateFrom = periodDays ? subDays(today, periodDays) : today;

    if (!periodDays) {
      const submittedDates = jobs
        .map((job) => parseDateValue(job.applied_date))
        .filter((value): value is Date => value !== null);

      if (submittedDates.length) {
        dateFrom = submittedDates.reduce((earliest, value) =>
          value < earliest ? value : earliest,
        );
      }
    }

    return {
      dateFrom: format(dateFrom, "yyyy-MM-dd"),
      dateTo: format(today, "yyyy-MM-dd"),
    };
  }, [jobs, period, today]);

  useEffect(() => {
    if (!activityRange) {
      return;
    }

    onFetchSubmissionActivity({
      dateFrom: activityRange.dateFrom,
      dateTo: activityRange.dateTo,
      interval: activityInterval,
    });
  }, [activityRange, activityInterval, onFetchSubmissionActivity]);

  const filteredJobs = useMemo(() => {
    const query = search.trim().toLowerCase();
    const periodDays =
      period === ALL_TIME
        ? null
        : (PERIOD_TO_DAYS[period as keyof typeof PERIOD_TO_DAYS] ?? null);
    const cutoff =
      periodDays && today ? startOfDay(subDays(today, periodDays)) : null;

    return jobs.filter((job) => {
      if (query && !job.company?.toLowerCase().includes(query)) {
        return false;
      }

      if (stage !== ALL_STAGES && job.stage !== stage) {
        return false;
      }

      if (resume !== ALL_RESUMES && String(job.resume_id ?? "") !== resume) {
        return false;
      }

      if (cutoff) {
        const jobDate = parseDateValue(
          job.applied_date ?? job.first_seen ?? job.last_updated,
        );

        if (!jobDate || jobDate < cutoff) {
          return false;
        }
      }

      return true;
    });
  }, [jobs, search, period, stage, resume, today]);

  const filteredStageActivity = useMemo(() => {
    const query = search.trim().toLowerCase();
    const periodDays =
      period === ALL_TIME
        ? null
        : (PERIOD_TO_DAYS[period as keyof typeof PERIOD_TO_DAYS] ?? null);
    const cutoff =
      periodDays && today ? startOfDay(subDays(today, periodDays)) : null;
    const resumeByJobId = new Map(
      jobs.map((job) => [job.id, String(job.resume_id ?? "")]),
    );

    return stageActivity.filter((event) => {
      if (query && !event.company?.toLowerCase().includes(query)) {
        return false;
      }

      if (stage !== ALL_STAGES && event.stage !== stage) {
        return false;
      }

      if (
        resume !== ALL_RESUMES &&
        resumeByJobId.get(event.job_id) !== resume
      ) {
        return false;
      }

      if (cutoff) {
        const eventDate = parseDateValue(event.event_date);

        if (!eventDate || eventDate < cutoff) {
          return false;
        }
      }

      return true;
    });
  }, [stageActivity, jobs, search, period, stage, resume, today]);

  const { pipelineStages, pipelineChartData, outcomes } = useMemo(() => {
    const stages = filteredJobs.reduce((acc, job) => {
      acc[job.stage] = (acc[job.stage] ?? 0) + 1;
      return acc;
    }, {} as Pipeline);

    const outcomeCounts = filteredJobs.reduce<Record<Outcome, number>>(
      (acc, { stage: jobStage }) => {
        if (jobStage === "new") return acc;

        const key =
          jobStage === "offer" || jobStage === "rejected" ? jobStage : "active";
        acc[key] += 1;
        return acc;
      },
      { active: 0, offer: 0, rejected: 0 },
    );

    const chartData = (Object.entries(stages) as Array<[ColumnId, number]>).map(
      ([stageId, value]) => ({
        name: STAGE_CONFIG[stageId]?.name ?? stageId,
        value,
        color: STAGE_CONFIG[stageId]?.color ?? "#b48afa",
      }),
    );

    return {
      pipelineStages: stages,
      pipelineChartData: chartData,
      outcomes: outcomeCounts,
    };
  }, [filteredJobs]);

  const filteredResumes = useMemo(() => {
    const normalized = resumes.map((item) => ({
      ...item,
      usage: item.usage ?? {
        resume_id: item.id,
        title: item.title,
        used: 0,
        interviewed: 0,
        offers: 0,
      },
    }));

    const selected =
      resume === ALL_RESUMES
        ? normalized
        : normalized.filter((item) => String(item.id) === resume);

    const hasJobFilters =
      search.trim() !== "" || period !== ALL_TIME || stage !== ALL_STAGES;

    if (!hasJobFilters) {
      return selected;
    }

    return selected.map((item) => {
      const linkedJobs = filteredJobs.filter(
        (job) => String(job.resume_id ?? "") === String(item.id),
      );

      return {
        ...item,
        usage: {
          ...item.usage,
          used: linkedJobs.length,
          interviewed: linkedJobs.filter((job) =>
            ["techInterview", "finalRound", "offer"].includes(job.stage),
          ).length,
          offers: linkedJobs.filter((job) => job.stage === "offer").length,
        },
      };
    });
  }, [resumes, filteredJobs, search, period, stage, resume]);

  return (
    <FormProvider {...form}>
      <main className="flex h-full min-h-0 min-w-0 flex-1 flex-col overflow-y-auto">
        <section className="flex shrink-0 flex-wrap items-end justify-between gap-4 border-b border-border px-6 py-5">
          <div>
            <Typography text="h3" medium class="leading-6.75!">
              Statistics
            </Typography>
            <div className="mt-0.5 flex">
              <Typography color="mutedForeground" class="leading-5!">
                {jobs.length} applications · {filteredJobs.length} shown
              </Typography>
            </div>
          </div>
        </section>
        <StatisticsFilters resumes={resumes} />
        <div className="p-6">
          <div className="grid gap-x-8 gap-y-10 xl:grid-cols-12">
            <PipelineSection
              pipelineStages={pipelineStages}
              pipelineChartData={pipelineChartData}
            />
            <OutcomesSection
              outcomes={outcomes}
              applicationSent={String(filteredJobs.length)}
            />
            <SubmissionsSection
              submissions={submissionActivity}
              total={submissionActivityTotal}
              peak={submissionActivityPeak}
              interval={activityInterval}
              isLoading={isLoadingSubmissionActivity}
              onIntervalChange={setActivityInterval}
            />
            <ResumeUsageSection resumes={filteredResumes} />
            <StageActivitySection
              stageActivity={filteredStageActivity}
              hasMore={hasMoreStageActivity}
              isLoadingMore={isLoadingMoreStageActivity}
              onLoadMore={onLoadMoreStageActivity}
            />
          </div>
        </div>
      </main>
    </FormProvider>
  );
};

export default Statistics;
