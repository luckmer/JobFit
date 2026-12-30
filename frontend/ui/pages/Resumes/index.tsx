"use client";

import { Button } from "@components/Buttons/Button";
import { CvCard } from "@components/Cards/CvCard";
import { Empty } from "@components/Empty";
import { Typography } from "@components/Typography";
import type { Resume } from "@interfaces/resume/types";
import { ALL_CATEGORIES, SORT_OPTIONS } from "@static/constants";
import { Loader2, Plus } from "lucide-react";
import { type FC, useMemo } from "react";
import { FormProvider, useForm, useWatch } from "react-hook-form";
import { type IFiltersForm, ResumesFilters } from "./Sections/ResumesFilters";

export interface IProps {
  onClickAddResume: () => void;
  onClickDeleteResume: (id: number) => void;
  resumes: Resume[];
  isLoadingResumes: boolean;
}

const MyResumes: FC<IProps> = ({
  resumes,
  isLoadingResumes,
  onClickAddResume,
  onClickDeleteResume,
}) => {
  const form = useForm<IFiltersForm>({
    defaultValues: {
      search: "",
      category: ALL_CATEGORIES,
      sort: SORT_OPTIONS[0],
    },
  });

  const [search, category, sort] = useWatch({
    control: form.control,
    name: ["search", "category", "sort"],
  });

  const categories = useMemo(() => {
    const unique = new Set<string>();
    for (const resume of resumes) {
      if (resume.category) unique.add(resume.category);
    }
    return [ALL_CATEGORIES, ...Array.from(unique)];
  }, [resumes]);

  const filteredResumes = useMemo(() => {
    const query = search.trim().toLowerCase();

    const filtered = resumes.filter((resume) => {
      const matchesCategory =
        category === ALL_CATEGORIES || resume.category === category;

      if (!matchesCategory) return false;
      if (!query) return true;

      return (
        resume.title?.toLowerCase().includes(query) ||
        resume.filename?.toLowerCase().includes(query) ||
        resume.skills?.toLowerCase().includes(query)
      );
    });

    return filtered.sort((a, b) => {
      switch (sort) {
        case "Oldest first":
          return +new Date(a.created_at) - +new Date(b.created_at);
        case "Recently updated":
          return +new Date(b.updated_at) - +new Date(a.updated_at);
        case "A–Z":
          return (a.title ?? "").localeCompare(b.title ?? "");
        default:
          return +new Date(b.created_at) - +new Date(a.created_at);
      }
    });
  }, [resumes, search, category, sort]);

  return (
    <FormProvider {...form}>
      <main className="flex h-full min-h-0 min-w-0 flex-1 flex-col overflow-hidden">
        <section className="flex shrink-0 flex-wrap items-end justify-between gap-4 border-b border-border px-6 py-5">
          <div>
            <Typography text="h3" medium class="leading-6.75!">
              My Resumes
            </Typography>
            <div className="mt-0.5 flex">
              <Typography color="mutedForeground" class="leading-5!">
                {resumes.length} resumes · {filteredResumes.length} shown
              </Typography>
            </div>
          </div>
          <Button onClick={onClickAddResume}>
            <Plus />
            Add resume
          </Button>
        </section>
        <ResumesFilters categories={categories} />
        <section className="min-h-0 flex-1 overflow-y-auto p-6">
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {isLoadingResumes ? (
              <div className="col-span-full flex justify-center py-16">
                <Loader2 className="size-6 animate-spin text-muted-foreground" />
              </div>
            ) : !resumes.length ? (
              <Empty
                title="No resumes yet"
                description="It's quiet in here. Upload your first resume and it will show up on this list."
              />
            ) : !filteredResumes.length ? (
              <Empty
                title="No matching resumes"
                description="Try a different search phrase or clear the filters."
              />
            ) : (
              filteredResumes.map((resume) => (
                <CvCard
                  key={resume.id}
                  category={resume.category}
                  filename={resume.filename}
                  isDefault={resume.is_default ?? false}
                  title={resume.title}
                  created_at={resume.created_at}
                  updated_at={resume.updated_at}
                  skills={JSON.parse(resume.skills)}
                  onClickDeleteResume={() => {
                    onClickDeleteResume(resume.id);
                  }}
                />
              ))
            )}
          </div>
        </section>
      </main>
    </FormProvider>
  );
};

export default MyResumes;
