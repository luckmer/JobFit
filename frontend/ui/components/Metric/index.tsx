"use client";
import { Typography } from "@components/Typography";

export const Metric = ({
  value,
  label,
  color,
}: {
  value: string;
  label: string;
  color: "purple" | "teal";
}) => (
  <div>
    <Typography text="h3" color={color} medium>
      {value}
    </Typography>
    <Typography text="small" color="faint" class="mt-1">
      {label}
    </Typography>
  </div>
);

export default Metric;
