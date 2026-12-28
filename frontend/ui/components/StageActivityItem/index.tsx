"use client";
import { Typography } from "@components/Typography";
import { cn } from "cn";
import { format } from "date-fns";
import type { FC } from "react";

export type IProps = {
  date: string;
  stage: string;
  company: string;
};

const StageActivityItem: FC<IProps> = ({ company, date, stage }) => {
  return (
    <div className="py-[10px] flex justify-between  border-b border-border">
      <div className="flex flex-row items-center gap-2">
        <div className={cn("h-1.5 w-1.5 shrink-0 rounded-sm", "bg-s-amber")} />
        <Typography text="small" left>
          {company}
        </Typography>
        <Typography text="small" color="faint">
          Moved to {stage}
        </Typography>
      </div>
      <Typography text="small" color="faint">
        {format(date, "yyyy-MM-dd")}
      </Typography>
    </div>
  );
};

export default StageActivityItem;
