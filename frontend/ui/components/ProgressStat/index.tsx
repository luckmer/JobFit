"use client";
import { ProgressBar } from "@components/Progress";
import { Typography } from "@components/Typography";
import { cn } from "cn";

type ProgressStatProps = {
  label: string;
  value: number;
  max?: number;
  className?: string;
  colorClassName?: string;
  onClick?: () => void;
};

export const ProgressStat = ({
  label,
  value,
  max = 100,
  className,
  colorClassName = "bg-[#6366f1]",
  onClick,
}: ProgressStatProps) => {
  const percent = max > 0 ? Math.min(Math.max((value / max) * 100, 0), 100) : 0;

  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        onClick?.();
      }}
      type="button"
      className={cn(
        "flex w-full flex-col gap-3 mb-[2px] py-[6px] px-[4px] hover:bg-accent cursor-pointer",
        className,
      )}
    >
      <div className="grid  grid-cols-[minmax(0,1fr)_30px_32px]">
        <div className="flex flex-row items-center gap-2">
          <div
            className={cn("h-1.5 w-1.5 shrink-0 rounded-sm", colorClassName)}
          ></div>
          <Typography text="small" left>
            {label}
          </Typography>
        </div>
        <Typography text="small" right>
          {value}
        </Typography>
        <Typography color="faint" text="small" right>
          {Math.round(percent)}%
        </Typography>
      </div>
      <ProgressBar
        value={value}
        max={max}
        indicatorClassName={colorClassName}
      />
    </button>
  );
};
