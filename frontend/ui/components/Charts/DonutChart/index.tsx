"use client";

import type { FC } from "react";
import { Pie, PieChart, ResponsiveContainer, Sector, Tooltip } from "recharts";

export type IChartData = {
  name: string;
  value: number;
  color: string;
};

export interface IProps {
  data: IChartData[];
  label?: string;
  centerValue?: string | number;
  height?: number;
  innerRadius?: number;
  outerRadius?: number;
  paddingAngle?: number;
  tooltipLabel?: string;
  formatValue?: (value: number) => string;
  onSegmentClick?: (item: IChartData) => void;
  className?: string;
  valueClassName?: string;
  labelClassName?: string;
}

export const DonutChart: FC<IProps> = ({
  data,
  label,
  centerValue,
  height = 220,
  innerRadius = 58,
  outerRadius = 73,
  paddingAngle = 3,
  tooltipLabel = "value",
  formatValue,
  onSegmentClick,
  className,
  valueClassName,
  labelClassName,
}) => {
  const total = data.reduce((sum, d) => sum + d.value, 0);
  const segments = data.map((d) => ({ ...d, fill: d.color }));

  return (
    <div
      className={`[&_*:focus:not(:focus-visible)]:outline-none ${className ?? ""}`}
    >
      <ResponsiveContainer width="100%" height={height}>
        <PieChart>
          <Pie
            data={segments}
            dataKey="value"
            nameKey="name"
            innerRadius={innerRadius}
            outerRadius={outerRadius}
            paddingAngle={data.length > 1 ? paddingAngle : 0}
            startAngle={90}
            endAngle={-270}
            stroke="none"
            rootTabIndex={-1}
            shape={(props) => (
              <Sector {...props} style={{ filter: "brightness(1.25)" }} />
            )}
            onClick={(_, index) => onSegmentClick?.(data[index])}
            cursor={onSegmentClick ? "pointer" : "default"}
          />
          <text x="50%" y="50%" textAnchor="middle">
            <tspan
              x="50%"
              fill="#f4f4f5"
              fontSize={30}
              fontWeight={700}
              className={valueClassName}
            >
              {centerValue ?? total}
            </tspan>
            {label && (
              <tspan
                x="50%"
                dy={22}
                fill="#52525b"
                fontSize={10}
                className={labelClassName}
              >
                {label}
              </tspan>
            )}
          </text>
          <Tooltip
            contentStyle={{
              background: "#18181b",
              border: "1px solid #27272a",
              borderRadius: 6,
              fontSize: 12,
            }}
            itemStyle={{ color: "#f4f4f5" }}
            formatter={(value) => [
              formatValue ? formatValue(Number(value)) : value,
              tooltipLabel,
            ]}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};
