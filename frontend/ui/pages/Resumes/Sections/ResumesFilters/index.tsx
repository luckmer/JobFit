import { Button } from "@components/Buttons/Button";
import { Dropdown } from "@components/Dropdown";
import { Input } from "@components/Input";
import { Typography } from "@components/Typography";
import { ALL_CATEGORIES, SORT_OPTIONS } from "@static/constants";
import { Search, X } from "lucide-react";
import type { FC } from "react";
import { Controller, useFormContext, useWatch } from "react-hook-form";

export interface IFiltersForm {
  search: string;
  category: string;
  sort: string;
}

interface IProps {
  categories: string[];
}

export const ResumesFilters: FC<IProps> = ({ categories }) => {
  const { control, resetField } = useFormContext<IFiltersForm>();
  const [search, category] = useWatch({
    control,
    name: ["search", "category"],
  });

  const hasActiveFilters = search !== "" || category !== ALL_CATEGORIES;

  const onClickReset = () => {
    resetField("search");
    resetField("category");
  };

  return (
    <section className="flex shrink-0 flex-col gap-3 border-b border-border bg-muted/30 px-6 py-3 sm:flex-row sm:items-center">
      <div className="relative min-w-0 flex-1">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Controller
          control={control}
          name="search"
          render={({ field }) => (
            <Input
              className="w-full pl-9"
              placeholder="Search resumes, skills..."
              value={field.value}
              onChange={field.onChange}
            />
          )}
        />
      </div>
      <div className="flex items-center gap-2">
        <div className="w-full sm:w-[180px]">
          <Controller
            control={control}
            name="category"
            render={({ field }) => (
              <Dropdown
                data={categories}
                placeholder={ALL_CATEGORIES}
                activeElement={field.value}
                onSelect={field.onChange}
              />
            )}
          />
        </div>
        <div className="w-full sm:w-[160px]">
          <Controller
            control={control}
            name="sort"
            render={({ field }) => (
              <Dropdown
                data={SORT_OPTIONS}
                placeholder="Sort by"
                activeElement={field.value}
                onSelect={field.onChange}
              />
            )}
          />
        </div>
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
