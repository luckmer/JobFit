"use client";
import { Button } from "@components/Buttons/Button";
import { ColumnChart } from "@components/Charts/ColumnChart";
import EmptyState from "@components/EmptyState";
import SectionHeader from "@components/SectionHeader";
import { Typography } from "@components/Typography";
import { BarChart3 } from "lucide-react";
import type { FC } from "react";

export type IProps = {
  submissions: any[];
};

const SubmissionsSection: FC<IProps> = ({ submissions }) => {
  const hasSubmissions = submissions.length > 0;

  return (
    <section className="flex min-w-0 flex-col xl:col-span-5">
      <SectionHeader title="Submission activity">
        <div className="flex items-center gap-1 h-[20px]">
          <Button variant="ghost" className="h-7 px-2">
            <Typography text="small">Weekly</Typography>
          </Button>
          <Button variant="secondary" className="h-7 px-2">
            <Typography text="small">Monthly</Typography>
          </Button>
        </div>
      </SectionHeader>
      <div className="mb-4 flex h-8 items-center gap-1">
        <Typography text="h2">{12}</Typography>
        <Typography text="small" color="faint">
          Submitted in selected range
        </Typography>
      </div>
      {hasSubmissions ? (
        <>
          <ColumnChart data={submissions} />
          <div className="mt-4 flex justify-between border-t border-border pt-3">
            <div className="flex items-center gap-1.5">
              <div className="h-1.5 w-1.5 shrink-0 rounded-sm bg-s-blue" />
              <Typography text="small" color="faint">
                Actual submission dates · Wishlist excluded
              </Typography>
            </div>
            <Typography text="small" color="faint">
              Peak week: 7
            </Typography>
          </div>
        </>
      ) : (
        <EmptyState
          className="flex-1"
          icon={<BarChart3 size={18} />}
          title="No submissions in this range"
          description="Submitted applications will be charted here by date."
        />
      )}
    </section>
  );
};

export default SubmissionsSection;
