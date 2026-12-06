"use client";
import EmptyState from "@components/EmptyState";
import SectionHeader from "@components/SectionHeader";
import { CheckCircle2, Clock } from "lucide-react";

const NeedsAttentionSection = () => {
  return (
    <section className="flex min-w-0 flex-col xl:col-span-4">
      <SectionHeader title="Needs attention">
        <Clock className="text-s-amber" size={16} />
      </SectionHeader>
      <EmptyState
        className="flex-1"
        icon={<CheckCircle2 size={18} className="text-s-teal" />}
        title="You're all caught up"
        description="Applications that need a follow-up or have been idle for a while will appear here."
      />
    </section>
  );
};
export default NeedsAttentionSection;
