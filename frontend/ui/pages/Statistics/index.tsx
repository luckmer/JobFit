"use client";

import { Button } from "@components/Buttons/Button";
import { ColumnChart } from "@components/Charts/ColumnChart";
import { DonutChart } from "@components/Charts/DonutChart";
import { Dropdown } from "@components/Dropdown";
import { Input } from "@components/Input";
import { ProgressStat } from "@components/ProgressStat";
import { Typography } from "@components/Typography";
import { Search, X } from "lucide-react";

const data = [
  { name: "A", value: 3, color: "#4da6ff" },
  { name: "B", value: 2, color: "#6366f1" },
  { name: "C", value: 3, color: "#f87171" },
  { name: "D", value: 1, color: "#2dd4bf" },
  { name: "E", value: 1, color: "#eab354" },
  { name: "F", value: 2, color: "#eab354" },
  { name: "G", value: 2, color: "#b48afa" },
];

const submissions = [
  { name: "Sep 21", value: 0 },
  { name: "Sep 28", value: 2 },
  { name: "Oct 5", value: 1 },
  { name: "Oct 12", value: 1 },
  { name: "Oct 19", value: 2 },
  { name: "Oct 26", value: 3 },
  { name: "Nov 2", value: 3 },
  { name: "Nov 9", value: 0 },
  { name: "Nov 16", value: 0 },
  { name: "Nov 23", value: 0 },
  { name: "Nov 30", value: 0 },
];

const Statistics = () => {
  const hasActiveFilters = false;

  const onClickResetFilters = () => {};

  return (
    <main className="flex h-full min-h-0 min-w-0 flex-1 flex-col overflow-hidden">
      <section className="flex shrink-0 flex-wrap items-end justify-between gap-4 border-b border-border px-6 py-5">
        <div>
          <Typography text="h3" medium class="leading-6.75!">
            Statistics
          </Typography>
        </div>
      </section>
      <section className="flex shrink-0 flex-col gap-3 border-b border-border bg-muted/30 px-6 py-3 sm:flex-row sm:items-center">
        <div className="relative min-w-0 flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            className="w-full pl-9"
            placeholder="Search company"
            onChange={(e) => {}}
          />
        </div>
        <div className="flex items-center gap-2">
          <div className="w-full sm:w-[180px]">
            <Dropdown
              data={[]}
              placeholder="All time"
              onSelect={(option) => {}}
            />
          </div>
          <div className="w-full sm:w-[160px]">
            <Dropdown
              data={[]}
              placeholder="All stages"
              onSelect={(option) => {}}
            />
          </div>
          <div className="w-full sm:w-[160px]">
            <Dropdown
              data={[]}
              placeholder="All resumes"
              onSelect={(option) => {}}
            />
          </div>
          {hasActiveFilters && (
            <Button
              variant="ghost"
              onClick={onClickResetFilters}
              className="shrink-0"
            >
              <X />
              <Typography>Clear</Typography>
            </Button>
          )}
        </div>
      </section>
      <section className="grid gap-x-5 gap-y-5 xl:grid-cols-12 p-6">
        <div className="min-w-0 border-t border-border bg-card/40 p-4 sm:p-5 xl:col-span-5">
          <div className="pb-2">
            <Typography>Pipeline</Typography>
          </div>
          <div className="grid items-center gap-5 sm:grid-cols-[160px_minmax(0,1fr)]">
            <DonutChart
              tooltipLabel="Applied"
              data={data}
              label="opportunities"
            />
            <div className="space-y-0.5">
              <ProgressStat label="Wishlist" value={20} />
              <ProgressStat
                label="Applied"
                value={2}
                colorClassName="bg-s-blue"
              />
              <ProgressStat
                label="Screening"
                value={20}
                colorClassName="bg-s-purple"
              />
              <ProgressStat
                label="Interview"
                value={20}
                colorClassName="bg-s-amber"
              />
              <ProgressStat
                label="Technical interview"
                value={2}
                colorClassName="bg-s-amber"
              />
              <ProgressStat
                label="Offer"
                value={20}
                colorClassName="bg-s-teal"
              />
              <ProgressStat
                label="Rejected"
                value={20}
                colorClassName="bg-destructive"
              />
            </div>
          </div>
        </div>
        <div className="min-w-0 border-t border-border bg-card/40 p-4 sm:p-5 xl:col-span-4"></div>
        <div className="min-w-0 border-t border-border bg-card/40 p-4 sm:p-5 xl:col-span-3"></div>
        <div className="min-w-0 border-t border-border bg-card/40 p-4 sm:p-5 xl:col-span-5">
          <div className="pb-2">
            <Typography>Applications</Typography>
          </div>
          <ColumnChart data={submissions} tooltipLabel="Submitted" />
        </div>
      </section>
    </main>
  );
};

export default Statistics;
