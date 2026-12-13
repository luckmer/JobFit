"use client";
import EmptyState from "@components/EmptyState";
import { ProgressResume } from "@components/ProgressResume";
import SectionHeader from "@components/SectionHeader";
import { Typography } from "@components/Typography";
import type { Resume } from "@interfaces/resume/types";
import type { ResumeUsage } from "@interfaces/statistics/types";
import { ArrowUpRight, FileText } from "lucide-react";
import { type FC, useMemo } from "react";

export type IProps = {
  resumes: (Resume & { usage: ResumeUsage })[];
};

const ResumeUsageSection: FC<IProps> = ({ resumes }) => {
  const hasResumes = resumes.length > 0;

  const { totalUsed, maxUsed, categoryCounts, unusedCount } = useMemo(() => {
    let total = 0;
    let max = 0;
    let unused = 0;
    const counts = new Map<string, number>();

    for (const resume of resumes) {
      const used = resume.usage?.used ?? 0;
      total += used;
      if (used > max) max = used;
      if (used === 0) unused += 1;

      if (resume.category) {
        counts.set(resume.category, (counts.get(resume.category) ?? 0) + 1);
      }
    }

    return {
      totalUsed: total,
      maxUsed: max,
      categoryCounts: Array.from(counts.entries()),
      unusedCount: unused,
    };
  }, [resumes]);

  const resumeSummary = [
    { value: resumes.length, label: "available" },
    { value: unusedCount, label: "unused in range" },
    { value: 0, label: "unlinked submissions" },
  ];

  return (
    <section className="flex min-w-0 flex-col xl:col-span-7">
      <SectionHeader title="Resume usage">
        <ArrowUpRight size={16} />
      </SectionHeader>
      <div className="mb-4 flex h-8 items-center gap-5">
        {resumeSummary.map(({ value, label }) => (
          <div key={label} className="flex flex-row items-center gap-1">
            <Typography text="small">{value}</Typography>
            <Typography color="faint" text="tiny">
              {label}
            </Typography>
          </div>
        ))}
      </div>
      {hasResumes ? (
        <>
          <div className="flex flex-col gap-4">
            {resumes
              .sort((a, b) => b.usage.used - a.usage.used)
              .map((resume) => {
                const used = resume.usage?.used ?? 0;
                const percentage =
                  totalUsed > 0 ? Math.round((used / totalUsed) * 100) : 0;

                return (
                  <ProgressResume
                    key={resume.id}
                    label={resume.title}
                    value={percentage}
                    max={100}
                    used={used}
                    category={resume.category}
                    interviewed={resume.usage?.interviewed ?? 0}
                    offers={resume.usage?.offers ?? 0}
                    isMostUsed={used > 0 && used === maxUsed}
                  />
                );
              })}
          </div>
          <div className="mt-4 flex h-fit flex-wrap gap-x-3 gap-y-1 border-t border-border pt-3">
            {categoryCounts.map(([category, count]) => (
              <div key={category} className="flex flex-row gap-0.5">
                <Typography text="small" color="faint">
                  {category}
                </Typography>
                <Typography text="small" color="mutedForeground">
                  {count}
                </Typography>
              </div>
            ))}
          </div>
          <div className="mt-2">
            <Typography text="small" color="faint">
              Usage is not a measure of resume quality.
            </Typography>
          </div>
        </>
      ) : (
        <EmptyState
          className="flex-1"
          icon={<FileText size={18} />}
          title="No resumes used"
          description="Link a resume to your submissions to see how often each one is used."
        />
      )}
    </section>
  );
};

export default ResumeUsageSection;
