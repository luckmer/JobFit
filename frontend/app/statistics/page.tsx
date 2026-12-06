"use client";

import Statistics from "@pages/Statistics";

const pipelineChartData = [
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

const resumes = [
  {
    label: "Frontend developer",
    category: "React",
    value: 20,
    used: 4,
    isMostUsed: true,
    colorClassName: "bg-s-purple",
  },
  {
    label: "Frontend developer",
    category: "Web3",
    value: 20,
    used: 2,
    colorClassName: "bg-ring",
  },
  {
    label: "Frontend developer",
    category: "UI/UX",
    value: 20,
    used: 2,
    colorClassName: "bg-ring",
  },
  {
    label: "Frontend developer",
    category: "Frontend",
    value: 5,
    used: 1,
    colorClassName: "bg-ring",
  },
];

const pipelineStages = {
  wishlist: 20,
  applied: 2,
  screening: 20,
  interview: 20,
  technicalInterview: 2,
  offer: 20,
  rejected: 20,
};

const outcomes = {
  stillActive: 2,
  offer: 20,
  rejected: 20,
};

const StatisticsRoot = () => {
  return (
    <Statistics
      outcomes={outcomes}
      resumes={resumes}
      submissions={submissions}
      pipelineStages={pipelineStages}
      pipelineChartData={pipelineChartData}
    />
  );
};

export default StatisticsRoot;
