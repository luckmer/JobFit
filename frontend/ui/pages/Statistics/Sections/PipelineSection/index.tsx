"use client";
import { DonutChart } from "@components/Charts/DonutChart";
import EmptyState from "@components/EmptyState";
import { ProgressStat } from "@components/ProgressStat";
import SectionHeader from "@components/SectionHeader";
import { Typography } from "@components/Typography";
import type { Pipeline } from "@interfaces/statistics/types";
import { PieChart } from "lucide-react";
import type { FC } from "react";

export type IProps = {
  pipelineStages: Pipeline;
  pipelineChartData: {
    name: string;
    value: number;
    color: string;
  }[];
};

const PipelineSection: FC<IProps> = ({ pipelineStages, pipelineChartData }) => {
  const hasPipeline = Object.keys(pipelineStages).length > 0;
  const tracked = Object.values(pipelineStages).reduce(
    (sum, value) => sum + (value ?? 0),
    0,
  );

  return (
    <section className="flex min-w-0 flex-col xl:col-span-5">
      <SectionHeader title="Pipeline">
        <Typography color="faint" text="tiny">
          {tracked} tracked
        </Typography>
      </SectionHeader>
      {hasPipeline ? (
        <>
          <div className="grid items-center gap-5 sm:grid-cols-[160px_minmax(0,1fr)]">
            <DonutChart
              tooltipLabel="Applied"
              data={pipelineChartData}
              label="opportunities"
            />
            <div className="space-y-0.5">
              <ProgressStat
                label="New"
                value={pipelineStages?.new ?? 0}
                colorClassName="bg-faint"
              />
              <ProgressStat
                label="Ranked"
                value={pipelineStages?.ranked ?? 0}
                colorClassName="bg-s-blue"
              />
              <ProgressStat
                label="Applied"
                value={pipelineStages?.applied ?? 0}
                colorClassName="bg-primary"
              />
              <ProgressStat
                label="Screening"
                value={pipelineStages?.screening ?? 0}
                colorClassName="bg-s-amber"
              />
              <ProgressStat
                label="Tech interview"
                value={pipelineStages?.techInterview ?? 0}
                colorClassName="bg-s-purple"
              />
              <ProgressStat
                label="Final round"
                value={pipelineStages?.finalRound ?? 0}
                colorClassName="bg-s-purple"
              />
              <ProgressStat
                label="Offer"
                value={pipelineStages?.offer ?? 0}
                colorClassName="bg-s-teal"
              />
              <ProgressStat
                label="Rejected"
                value={pipelineStages?.rejected ?? 0}
                colorClassName="bg-s-red"
              />
              <ProgressStat
                label="Skipped"
                colorClassName="bg-faint"
                value={pipelineStages?.skipped ?? 0}
              />
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
            <Typography text="small" color="faint">
              Share of tracked opportunities
            </Typography>
          </div>
        </>
      ) : (
        <EmptyState
          className="flex-1"
          icon={<PieChart size={18} />}
          title="No pipeline data"
          description="Add your first application to see how opportunities move through stages."
        />
      )}
    </section>
  );
};

export default PipelineSection;
