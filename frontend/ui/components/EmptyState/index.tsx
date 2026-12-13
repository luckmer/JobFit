"use client";
import { Typography } from "@components/Typography";
import type { FC, ReactNode } from "react";

type IProps = {
  icon: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
};

export const EmptyState: FC<IProps> = ({
  icon,
  title,
  description,
  action,
  className = "",
}) => (
  <div
    className={`flex flex-col items-center justify-center gap-3 rounded-lg border border-dashed border-border bg-muted/20 px-6 py-10 text-center ${className}`}
  >
    <div className="flex size-10 items-center justify-center rounded-full border border-border bg-muted/50 text-muted-foreground">
      {icon}
    </div>
    <div className="flex max-w-[280px] flex-col gap-1">
      <Typography text="small" medium color="mutedForeground">
        {title}
      </Typography>
      {description && (
        <Typography text="tiny" color="faint" class="leading-relaxed">
          {description}
        </Typography>
      )}
    </div>
    {action}
  </div>
);

export default EmptyState;
