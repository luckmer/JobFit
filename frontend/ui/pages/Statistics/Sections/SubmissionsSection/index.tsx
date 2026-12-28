"use client";
import { Button } from "@components/Buttons/Button";
import { ColumnChart } from "@components/Charts/ColumnChart";
import EmptyState from "@components/EmptyState";
import SectionHeader from "@components/SectionHeader";
import { Typography } from "@components/Typography";
import type {
  SubmissionActivityBucket,
  SubmissionInterval,
} from "@interfaces/statistics/types";
import { BarChart3 } from "lucide-react";
import { type FC, useMemo } from "react";

export type IProps = {
  submissions: SubmissionActivityBucket[];
  total: number;
  peak: number;
  interval: SubmissionInterval;
  isLoading: boolean;
  onIntervalChange: (interval: SubmissionInterval) => void;
};

const SubmissionsSection: FC<IProps> = ({
  submissions,
  total,
  peak,
  interval,
  isLoading,
  onIntervalChange,
}) => {
  const hasSubmissions = total > 0;
  const chartData = useMemo(
    () =>
      submissions.map((bucket) => ({
        name: bucket.label,
        value: bucket.count,
      })),
    [submissions],
  );

  return (
    <section className="flex min-w-0 flex-col xl:col-span-5">
      <SectionHeader title="Submission activity">
        <div className="flex items-center gap-1 h-[20px]">
          <Button
            variant={interval === "week" ? "secondary" : "ghost"}
            className="h-7 px-2"
            onClick={() => onIntervalChange("week")}
          >
            <Typography text="small">Weekly</Typography>
          </Button>
          <Button
            variant={interval === "month" ? "secondary" : "ghost"}
            className="h-7 px-2"
            onClick={() => onIntervalChange("month")}
          >
            <Typography text="small">Monthly</Typography>
          </Button>
        </div>
      </SectionHeader>
      <div className="mb-4 flex h-8 items-center gap-1">
        <Typography text="h2">{total}</Typography>
        <Typography text="small" color="faint">
          Submitted in selected range
        </Typography>
      </div>
      {hasSubmissions ? (
        <>
          <ColumnChart
            data={chartData}
            tooltipLabel="Submissions"
            className={isLoading ? "opacity-60" : ""}
          />
          <div className="mt-4 flex justify-between border-t border-border pt-3">
            <div className="flex items-center gap-1.5">
              <div className="h-1.5 w-1.5 shrink-0 rounded-sm bg-s-blue" />
              <Typography text="small" color="faint">
                Actual submission dates · Wishlist excluded
              </Typography>
            </div>
            <Typography text="small" color="faint">
              Peak {interval}: {peak}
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
