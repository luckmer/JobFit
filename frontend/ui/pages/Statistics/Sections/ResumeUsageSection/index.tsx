"use client";
import EmptyState from "@components/EmptyState";
import { ProgressResume } from "@components/ProgressResume";
import SectionHeader from "@components/SectionHeader";
import { Typography } from "@components/Typography";
import { ArrowUpRight, FileText } from "lucide-react";
import type { FC } from "react";

export type IProps = {
  resumes: any[];
};

const resumeSummary = [
  { value: 4, label: "available" },
  { value: 0, label: "unused in range" },
  { value: 0, label: "unlinked submissions" },
];

const ResumeUsageSection: FC<IProps> = ({ resumes }) => {
  const hasResumes = resumes.length > 0;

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
            {resumes.map((resume) => (
              <ProgressResume key={resume.category} {...resume} />
            ))}
          </div>
          <div className="mt-4 flex h-fit flex-wrap gap-x-3 gap-y-1 border-t border-border pt-3">
            {resumes.map(({ category }) => (
              <div key={category} className="flex flex-row gap-0.5">
                <Typography text="small" color="faint">
                  {category}
                </Typography>
                <Typography text="small" color="mutedForeground">
                  1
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
