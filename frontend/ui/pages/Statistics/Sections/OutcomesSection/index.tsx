"use client";
import EmptyState from "@components/EmptyState";
import { ProgressStat } from "@components/ProgressStat";
import SectionHeader from "@components/SectionHeader";
import { Typography } from "@components/Typography";
import type { Outcome } from "@interfaces/overview/types";
import { BarChart3 } from "lucide-react";
import type { FC } from "react";

export type IProps = {
  applicationSent: string;
  outcomes: Record<Outcome, number>;
};

const OutcomesSection: FC<IProps> = ({ outcomes, applicationSent }) => {
  const hasOutcomes = Object.values(outcomes).every((val) => val > 0);

  return (
    <section className="flex min-w-0 flex-col xl:col-span-3">
      <SectionHeader title="Application outcomes">
        <Typography medium color="faint" text="small">
          {applicationSent} sent
        </Typography>
      </SectionHeader>
      {hasOutcomes ? (
        <>
          <div className="space-y-0.5">
            <ProgressStat
              label="Still active"
              value={outcomes.active}
              colorClassName="bg-s-blue"
            />
            <ProgressStat
              label="Offer"
              value={outcomes.offer}
              colorClassName="bg-s-teal"
            />
            <ProgressStat
              label="Rejected"
              value={outcomes.rejected}
              colorClassName="bg-destructive"
            />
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
