"use client";
import { ProgressBar } from "@components/Progress";
import { Typography } from "@components/Typography";
import { cn } from "cn";
import { FileText } from "lucide-react";

type IProps = {
  label: string;
  value: number;
  used: number;
  max?: number;
  category?: string;
  interviewed?: number;
  offers?: number;
  isMostUsed?: boolean;
  className?: string;
  colorClassName?: string;
};

export const ProgressResume = ({
  label,
  value,
  max = 100,
  category,
  used,
  interviewed = 0,
  offers = 0,
  isMostUsed = false,
  className,
  colorClassName,
}: IProps) => {
  const percent = max > 0 ? Math.min(Math.max((value / max) * 100, 0), 100) : 0;
  const barColor =
    colorClassName ?? (isMostUsed ? "bg-[#a78bfa]" : "bg-[#6366f1]");

  const leftMeta = [category, isMostUsed ? "Most used" : null]
    .filter(Boolean)
    .join(" · ");

  return (
    <div className={cn("flex w-full flex-col text-left", className)}>
      <div className="mb-1.5 flex items-center gap-2 w-full">
        <div className="mb-1.5 flex items-center gap-2 w-full">
          <FileText className="h-3 w-3 shrink-0 text-faint" />
          <Typography text="smallBold" truncate left>
            {label}
          </Typography>
        </div>
        <Typography text="small" right>
          {used}
        </Typography>
        <Typography text="small" color="faint" right>
          {Math.round(percent)}%
        </Typography>
      </div>
      <ProgressBar value={value} max={max} indicatorClassName={barColor} />
      <div className="mt-1.5 flex justify-between">
        <Typography text="tiny" color="faint" left>
          {leftMeta}
        </Typography>
        <Typography text="tiny" color="faint" nowrap right>
          {`${interviewed} interviewed · ${offers} offers`}
        </Typography>
      </div>
    </div>
  );
};
