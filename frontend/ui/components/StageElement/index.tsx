import { Typography } from "@components/Typography";
import type { StageActivity } from "@interfaces/statistics/types";
import { STAGE_CONFIG } from "@static/constants";
import { format } from "date-fns";
import type { FC } from "react";

export const StageElement: FC<StageActivity> = ({
  company,
  stage,
  event_date,
}) => {
  return (
    <div className="py-2.5 flex items-center justify-between border-b border-border">
      <div className="min-w-0 flex items-center gap-2">
        <div
          className="h-1.5 w-1.5 shrink-0 rounded-full"
          style={{ background: STAGE_CONFIG[stage]?.color ?? "#b48afa" }}
        />
        <Typography truncate left text="small" medium>
          {company}
        </Typography>
        <Typography truncate left text="small" color="mutedForeground">
          Moved to {stage}
        </Typography>
      </div>
      <Typography>{format(event_date, "yyyy-MM-dd")}</Typography>
    </div>
  );
};

export default StageElement;
