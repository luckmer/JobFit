"use client";
import EmptyState from "@components/EmptyState";
import Metric from "@components/Metric";
import { ProgressStat } from "@components/ProgressStat";
import SectionHeader from "@components/SectionHeader";
import { Typography } from "@components/Typography";
import { BarChart3 } from "lucide-react";
import type { FC } from "react";

export type IProps = {
  outcomes: Record<string, number>;
};

const OutcomesSection: FC<IProps> = ({ outcomes }) => {
  const hasOutcomes = Object.keys(outcomes).length > 0;
  return (
    <section className="flex min-w-0 flex-col xl:col-span-3">
      <SectionHeader title="Application outcomes">
        <Typography medium color="faint" text="small">
          {12} sent
        </Typography>
      </SectionHeader>
      {hasOutcomes ? (
        <>
          <div className="space-y-0.5">
            <ProgressStat
              label="Still active"
              value={outcomes.stillActive ?? 0}
              colorClassName="bg-s-blue"
            />
            <ProgressStat
              label="Offer"
              value={outcomes.offer ?? 0}
              colorClassName="bg-s-teal"
            />
            <ProgressStat
              label="Rejected"
              value={outcomes.rejected ?? 0}
              colorClassName="bg-destructive"
            />
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3 border-t border-border pt-4">
            <Metric value="33%" label="Reached interview" color="purple" />
            <Metric value="8%" label="At offer stage" color="teal" />
          </div>
          <div className="mt-4">
            <Typography text="small" color="faint" class="leading-relaxed">
              Each distribution uses {12} dated submissions. Current stages are
              exclusive; interview history can overlap. Explicit outcomes are
              not recorded.
            </Typography>
          </div>
        </>
      ) : (
        <EmptyState
          className="flex-1"
          icon={<BarChart3 size={18} />}
          title="No outcomes yet"
          description="Outcomes appear after you send your first application."
        />
      )}
    </section>
  );
};

export default OutcomesSection;
