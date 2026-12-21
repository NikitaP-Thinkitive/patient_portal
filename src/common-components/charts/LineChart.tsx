import {
  LineChart as RechartsLineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

import type { LineChartProps } from "./types";

export function LineChart({
  title,
  subtitle,
  data,
  xAxisKey,
  lineKeys,
  height = 300,
  colors = ["#2563EB", "#14B8A6", "#F59E0B"],
  showLegend = true,
  showGrid = true,
  showTooltip = true,
  showDots = true,
  curveType = "monotone",
}: LineChartProps) {
  return (
    <div
      style={{
        width: "100%",
        padding: "20px",
        border: "1px solid #E5E7EB",
        borderRadius: "12px",
        backgroundColor: "#FFFFFF",
        boxSizing: "border-box",
      }}
    >
      {title && (
        <h3 style={{ margin: 0, fontSize: "18px", fontWeight: 600 }}>
          {title}
        </h3>
      )}

      {subtitle && (
        <p
          style={{
            marginTop: "6px",
            marginBottom: "20px",
            color: "#64748B",
            fontSize: "13px",
          }}
        >
          {subtitle}
        </p>
      )}

      {data.length === 0 ? (
        <div
          style={{
            height,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#64748B",
          }}
        >
          No chart data available
        </div>
      ) : (
        <div style={{ width: "100%", height }}>
          <ResponsiveContainer width="100%" height="100%">
            <RechartsLineChart
              data={data}
              margin={{
                top: 10,
                right: 20,
                left: 5,
                bottom: 5,
              }}
            >
              {showGrid && (
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#E5E7EB"
                  vertical={false}
                />
              )}

              <XAxis
                dataKey={xAxisKey}
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#64748B", fontSize: 12 }}
                padding={{ left: 10, right: 10 }}
              />

              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#64748B", fontSize: 12 }}
              />

              {showTooltip && (
                <Tooltip
                  contentStyle={{
                    borderRadius: "8px",
                    border: "1px solid #E5E7EB",
                  }}
                />
              )}

              {showLegend && <Legend />}

              {lineKeys.map((key, index) => (
                <Line
                  key={key}
                  type={curveType}
                  dataKey={key}
                  stroke={colors[index % colors.length]}
                  strokeWidth={2.5}
                  dot={
                    showDots
                      ? { r: 4, fill: colors[index % colors.length] }
                      : false
                  }
                  activeDot={{ r: 6 }}
                  connectNulls
                />
              ))}
            </RechartsLineChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
