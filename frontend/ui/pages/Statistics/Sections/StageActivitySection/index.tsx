"use client";
import { Button } from "@components/Buttons/Button";
import EmptyState from "@components/EmptyState";
import SectionHeader from "@components/SectionHeader";
import StageElement from "@components/StageElement";
import { Typography } from "@components/Typography";
import type { StageActivity } from "@interfaces/statistics/types";
import { History } from "lucide-react";
import type { FC } from "react";

export type IProps = {
  stageActivity: StageActivity[];
  hasMore: boolean;
  isLoadingMore: boolean;
  onLoadMore: () => void;
};

const StageActivitySection: FC<IProps> = ({
  stageActivity,
  hasMore,
  isLoadingMore,
  onLoadMore,
}) => {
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
          <>
            {stageActivity.map((el) => (
              <StageElement
                key={el.id}
                company={el.company}
                event_date={el.event_date}
                id={el.id}
                job_id={el.job_id}
                stage={el.stage}
              />
            ))}
            {hasMore && (
              <div className="flex justify-center py-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={onLoadMore}
                  disabled={isLoadingMore}
                >
                  <Typography text="small">
                    {isLoadingMore ? "Loading..." : "Load more"}
                  </Typography>
                </Button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
};

export default StageActivitySection;
