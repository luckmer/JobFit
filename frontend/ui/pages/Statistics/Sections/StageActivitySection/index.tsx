"use client";
import EmptyState from "@components/EmptyState";
import SectionHeader from "@components/SectionHeader";
import { Typography } from "@components/Typography";
import { History } from "lucide-react";

const StageActivitySection = () => {
  return (
    <section className="min-w-0 xl:col-span-12">
      <SectionHeader title="Recent stage activity">
        <Typography text="small" color="faint">
          Recorded events only
        </Typography>
      </SectionHeader>
      <div className="max-h-[207px] overflow-y-auto">
        <EmptyState
          icon={<History size={18} />}
          title="No stage events recorded"
          description="Moves between stages will show up here as you update your applications."
        />
      </div>
    </section>
  );
};

export default StageActivitySection;
