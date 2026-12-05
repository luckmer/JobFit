"use client";

import type { FC } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Rectangle,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export type IColumnData = {
  name: string;
  value: number;
  color?: string;
};

export interface IProps {
  data: IColumnData[];
  height?: number;
  color?: string;
  barSize?: number;
  radius?: number;
  gridColor?: string;
  tickColor?: string;
  yMax?: number;
  showGrid?: boolean;
  showXAxis?: boolean;
  showYAxis?: boolean;
  tooltipLabel?: string;
  formatValue?: (value: number) => string;
  onColumnClick?: (item: IColumnData) => void;
  className?: string;
}

export const ColumnChart: FC<IProps> = ({
  data,
  height = 220,
  color = "#4da6fa",
  barSize = 26,
  radius = 3,
  gridColor = "#27272a",
  tickColor = "#52525b",
  yMax,
  showGrid = true,
  showXAxis = true,
  showYAxis = true,
  tooltipLabel = "value",
  formatValue,
  onColumnClick,
  className,
}) => {
  const columns = data.map((d) => ({ ...d, fill: d.color ?? color }));
  const max = yMax ?? Math.max(0, ...data.map((d) => d.value)) + 1;
  const tick = { fill: tickColor, fontSize: 10 };

  return (
    <div
      className={`[&_*:focus:not(:focus-visible)]:outline-none ${className ?? ""}`}
    >
      <ResponsiveContainer width="100%" height={height}>
        <BarChart
          data={columns}
          margin={{ top: 8, right: 8, bottom: 0, left: 0 }}
        >
          {showGrid && (
            <CartesianGrid
              vertical={false}
              stroke={gridColor}
              strokeDasharray="2 6"
            />
          )}
          <XAxis
            dataKey="name"
            hide={!showXAxis}
            tick={tick}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            hide={!showYAxis}
            width={36}
            tick={tick}
            tickLine={false}
            axisLine={false}
            allowDecimals={false}
            domain={[0, max]}
            tickFormatter={formatValue}
          />
          <Tooltip
            cursor={{ fill: "#ffffff", fillOpacity: 0.04, stroke: "none" }}
            contentStyle={{
              background: "#18181b",
              border: "1px solid #27272a",
              borderRadius: 6,
              fontSize: 12,
            }}
            labelStyle={{ color: "#a1a1aa" }}
            itemStyle={{ color: "#f4f4f5" }}
            formatter={(value) => [
              formatValue ? formatValue(Number(value)) : value,
              tooltipLabel,
            ]}
          />
          <Bar
            dataKey="value"
            barSize={barSize}
            radius={[radius, radius, 0, 0]}
            activeBar={(props) => (
              <Rectangle {...props} style={{ filter: "brightness(1.25)" }} />
            )}
            onClick={(_, index) => onColumnClick?.(data[index])}
            cursor={onColumnClick ? "pointer" : "default"}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};
