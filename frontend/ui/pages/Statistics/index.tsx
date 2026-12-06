"use client";

import { Button } from "@components/Buttons/Button";
import { Dropdown } from "@components/Dropdown";
import { Input } from "@components/Input";
import { Typography } from "@components/Typography";
import { Search, X } from "lucide-react";
import type { FC } from "react";
import NeedsAttentionSection from "./Sections/NeedsAttentionSection";
import OutcomesSection from "./Sections/OutcomesSection";
import PipelineSection from "./Sections/PipelineSection";
import ResumeUsageSection from "./Sections/ResumeUsageSection";
import StageActivitySection from "./Sections/StageActivitySection";
import SubmissionsSection from "./Sections/SubmissionsSection";

const filters = [
  { placeholder: "All time", className: "w-full sm:w-[180px]" },
  { placeholder: "All stages", className: "w-full sm:w-[160px]" },
  { placeholder: "All resumes", className: "w-full sm:w-[160px]" },
];

export type IProps = {
  outcomes: Record<string, number>;
  resumes: any[];
  submissions: any[];
  pipelineStages: Record<string, number>;
  pipelineChartData: any[];
};

const Statistics: FC<IProps> = ({
  outcomes,
  pipelineChartData,
  pipelineStages,
  resumes,
  submissions,
}) => {
  const hasActiveFilters = false;
  const onClickResetFilters = () => {};

  return (
    <main className="flex h-full min-h-0 min-w-0 flex-1 flex-col overflow-y-auto">
      <section className="flex shrink-0 flex-wrap items-end justify-between gap-4 border-b border-border px-6 py-5">
        <div>
          <Typography text="h3" medium class="leading-6.75!">
            Statistics
          </Typography>
          <div className="mt-0.5 flex">
            <Typography color="mutedForeground" class="leading-5!">
              {12} applications · {12} shown
            </Typography>
          </div>
        </div>
      </section>
      <section className="flex shrink-0 flex-col gap-3 border-b border-border bg-muted/30 px-6 py-3 sm:flex-row sm:items-center">
        <div className="relative min-w-0 flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input className="w-full pl-9" placeholder="Search company" />
        </div>
        <div className="flex items-center gap-2">
          {filters.map(({ placeholder, className }) => (
            <div key={placeholder} className={className}>
              <Dropdown data={[]} placeholder={placeholder} />
            </div>
          ))}
          {hasActiveFilters && (
            <Button
              variant="ghost"
              onClick={onClickResetFilters}
              className="shrink-0"
            >
              <X />
              <Typography>Clear</Typography>
            </Button>
          )}
        </div>
      </section>
      <div className="p-6">
        <div className="grid gap-x-8 gap-y-10 xl:grid-cols-12">
          <PipelineSection
            pipelineStages={pipelineStages}
            pipelineChartData={pipelineChartData}
          />
          <NeedsAttentionSection />
          <OutcomesSection outcomes={outcomes} />
          <SubmissionsSection submissions={submissions} />
          <ResumeUsageSection resumes={resumes} />
          <StageActivitySection />
        </div>
      </div>
    </main>
  );
};

export default Statistics;
