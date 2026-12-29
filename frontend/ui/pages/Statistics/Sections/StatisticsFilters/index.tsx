"use client";

import { Button } from "@components/Buttons/Button";
import { Dropdown } from "@components/Dropdown";
import { Input } from "@components/Input";
import { Typography } from "@components/Typography";
import type { ColumnId } from "@interfaces/overview/types";
import type { Resume } from "@interfaces/resume/types";
import type { Period } from "@interfaces/statistics/types";
import {
  ALL_RESUMES,
  ALL_STAGES,
  ALL_TIME,
  PERIOD_OPTIONS,
  PERIOD_TO_TITLE,
  STAGE_CONFIG,
  STAGE_OPTIONS,
  TITLE_TO_COLUMN_ID,
} from "@static/constants";
import { Search, X } from "lucide-react";
import { type FC, useMemo } from "react";
import { Controller, useFormContext, useWatch } from "react-hook-form";

export interface IFiltersForm {
  search: string;
  period: string;
  stage: string;
  resume: string;
}

export const defaultStatisticsFilters: IFiltersForm = {
  search: "",
  period: ALL_TIME,
  stage: ALL_STAGES,
  resume: ALL_RESUMES,
};

interface IProps {
  resumes: Pick<Resume, "id" | "title">[];
}

export const StatisticsFilters: FC<IProps> = ({ resumes }) => {
  const { control, reset } = useFormContext<IFiltersForm>();
  const [search, period, stage, resume] = useWatch({
    control,
    name: ["search", "period", "stage", "resume"],
  });

  const selects = useMemo(() => {
    const resumeTitles = resumes.reduce<Record<string, string>>((acc, item) => {
      acc[String(item.id)] = item.title;
      return acc;
    }, {});

    return [
      {
        name: "period" as const,
        data: PERIOD_OPTIONS,
        placeholder: ALL_TIME,
        getLabel: (value: string) => PERIOD_TO_TITLE[value as Period] ?? value,
        className: "lg:w-45",
      },
      {
        name: "stage" as const,
        data: STAGE_OPTIONS,
        placeholder: ALL_STAGES,
        getLabel: (value: string) =>
          STAGE_CONFIG[value as ColumnId]?.name ?? value,
        className: "lg:w-40",
      },
      {
        name: "resume" as const,
        data: [ALL_RESUMES, ...resumes.map((item) => String(item.id))],
        placeholder: ALL_RESUMES,
        getLabel: (value: string) => resumeTitles[value] ?? value,
        className: "lg:w-40",
      },
    ];
  }, [resumes]);

  const hasActiveFilters =
    search.trim() !== "" ||
    period !== ALL_TIME ||
    stage !== ALL_STAGES ||
    resume !== ALL_RESUMES;

  const onClickReset = () => {
    reset(defaultStatisticsFilters);
  };

  return (
    <section className="flex shrink-0 flex-col gap-3 border-b border-border bg-muted/30 px-6 py-3 lg:flex-row lg:items-center">
      <div className="relative min-w-0 flex-1">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Controller
          control={control}
          name="search"
          render={({ field }) => (
            <Input
              className="w-full pl-9"
              placeholder="Search company"
              value={field.value}
              onChange={field.onChange}
            />
          )}
        />
      </div>
      <div className="flex items-center gap-2">
        {selects.map(({ name, data, placeholder, getLabel, className }) => (
          <div key={name} className={`w-full ${className}`}>
            <Controller
              control={control}
              name={name}
              render={({ field }) => (
                <Dropdown
                  data={data}
                  activeElement={field.value}
                  getLabel={getLabel}
                  placeholder={placeholder}
                  onSelect={(val) => {
                    if (
                      field.name === "stage" &&
                      typeof TITLE_TO_COLUMN_ID[val] !== "undefined"
                    ) {
                      field.onChange(TITLE_TO_COLUMN_ID[val]);
                    } else {
                      field.onChange(val);
                    }
                  }}
                />
              )}
            />
          </div>
        ))}

        {hasActiveFilters && (
          <Button variant="ghost" onClick={onClickReset} className="shrink-0">
            <X />
            <Typography>Clear</Typography>
          </Button>
        )}
      </div>
    </section>
  );
};
