"use client";
import { cn } from "cn";

type ProgressBarProps = {
  value: number;
  max?: number;
  className?: string;
  indicatorClassName?: string;
};

export const ProgressBar = ({
  value,
  max = 100,
  className,
  indicatorClassName,
}: ProgressBarProps) => {
  const percent = max > 0 ? Math.min(Math.max((value / max) * 100, 0), 100) : 0;

  return (
    <div
      role="progressbar"
      aria-label="Progress"
      aria-valuenow={Math.round(percent)}
      aria-valuemin={0}
      aria-valuemax={100}
      className={cn(
        "h-1.5 w-full overflow-hidden rounded-full bg-[#25242b]",
        className,
      )}
    >
      <div
        className={cn(
          "h-full rounded-full bg-[#f87171] transition-[width] duration-300 ease-out",
          indicatorClassName,
        )}
        style={{ width: `${percent}%` }}
      />
    </div>
  );
};
