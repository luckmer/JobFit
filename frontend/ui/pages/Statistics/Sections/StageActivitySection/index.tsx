"use client";
import EmptyState from "@components/EmptyState";
import SectionHeader from "@components/SectionHeader";
import StageElement from "@components/StageElement";
import { Typography } from "@components/Typography";
import type { StageActivity } from "@interfaces/statistics/types";
import { History } from "lucide-react";
import type { FC } from "react";

export type IProps = {
  stageActivity: StageActivity[];
};

const StageActivitySection: FC<IProps> = ({ stageActivity }) => {
  return (
    <section className="min-w-0 xl:col-span-12">
      <SectionHeader title="Recent stage activity">
        <Typography text="small" color="faint">
          Recorded events only
        </Typography>
      </SectionHeader>
      <div className="max-h-[207px] overflow-y-auto">
        {!stageActivity.length ? (
          <EmptyState
            icon={<History size={18} />}
            title="No stage events recorded"
            description="Moves between stages will show up here as you update your applications."
          />
        ) : (
          stageActivity.map((el) => (
            <StageElement
              key={el.id}
              company={el.company}
              event_date={el.event_date}
              id={el.id}
              job_id={el.job_id}
              stage={el.stage}
            />
          ))
        )}
      </div>
    </section>
  );
};

export default StageActivitySection;
