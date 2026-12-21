import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import type { StackedBarChartProps } from "./types";

const DEFAULT_COLORS = [
  "#2563EB",
  "#14B8A6",
  "#F59E0B",
  "#8B5CF6",
  "#EC4899",
  "#64748B",
];

const StackedBarChart = ({
  title,
  subtitle,
  data,
  xAxisKey,
  barKeys,
  height = 300,
  colors = DEFAULT_COLORS,
  horizontal = false,
  showLegend = true,
  showGrid = true,
  showTooltip = true,
  showTotal = false,
  showYAxis = true,
  yDomain,
  gridColor = "#E5E7EB",
  solidGrid = false,
  barSize,
  axisTick = { fill: "#6B7280", fontSize: 12 },
  barNames,
  roundTop = false,
  compactLegend = false,
}: StackedBarChartProps) => {
  const isEmpty = data.length === 0 || barKeys.length === 0;

  const chartData = showTotal
    ? data.map((item) => ({
        ...item,
        total: barKeys.reduce((sum, key) => sum + (Number(item[key]) || 0), 0),
      }))
    : data;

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
      {(title || subtitle) && (
        <div style={{ marginBottom: "20px" }}>
          {title && (
            <h3
              style={{
                margin: 0,
                fontSize: "18px",
                fontWeight: 600,
                color: "#111827",
              }}
            >
              {title}
            </h3>
          )}

          {subtitle && (
            <p
              style={{
                margin: "6px 0 0",
                fontSize: "13px",
                color: "#6B7280",
              }}
            >
              {subtitle}
            </p>
          )}
        </div>
      )}

      {isEmpty ? (
        <div
          style={{
            height,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#9CA3AF",
            fontSize: "14px",
          }}
        >
          No chart data available
        </div>
      ) : (
        <div style={{ width: "100%", height }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              layout={horizontal ? "vertical" : "horizontal"}
              margin={{
                top: 10,
                right: 20,
                left: horizontal ? 20 : 0,
                bottom: 5,
              }}
            >
              {showGrid && (
                <CartesianGrid
                  strokeDasharray={solidGrid ? undefined : "3 3"}
                  stroke={gridColor}
                  vertical={solidGrid ? false : !horizontal}
                />
              )}

              {horizontal ? (
                <>
                  <XAxis
                    type="number"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#6B7280", fontSize: 12 }}
                  />
                  <YAxis
                    type="category"
                    dataKey={xAxisKey}
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#6B7280", fontSize: 12 }}
                    width={100}
                  />
                </>
              ) : (
                <>
                  <XAxis
                    dataKey={xAxisKey}
                    axisLine={false}
                    tickLine={false}
                    tick={axisTick}
                  />
                  <YAxis
                    hide={!showYAxis}
                    domain={yDomain}
                    axisLine={false}
                    tickLine={false}
                    tick={axisTick}
                  />
                </>
              )}

              {showTooltip && (
                <Tooltip
                  contentStyle={{
                    borderRadius: "8px",
                    border: "1px solid #E5E7EB",
                    fontSize: "13px",
                  }}
                  cursor={{ fill: "#F3F4F6" }}
                />
              )}

              {showLegend && (
                <Legend
                  itemSorter={null}
                  iconType={compactLegend ? "square" : undefined}
                  iconSize={compactLegend ? 9 : undefined}
                  wrapperStyle={
                    compactLegend ? { fontSize: 12, paddingTop: 8 } : undefined
                  }
                  formatter={
                    compactLegend
                      ? (value) => (
                          <span
                            style={{
                              color: "#475569",
                              fontSize: 12,
                              marginRight: 8,
                            }}
                          >
                            {value}
                          </span>
                        )
                      : undefined
                  }
                />
              )}

              {barKeys.map((key, index) => (
                <Bar
                  key={key}
                  dataKey={key}
                  name={barNames?.[index] ?? key}
                  stackId="stack"
                  fill={colors[index % colors.length]}
                  barSize={barSize}
                  radius={
                    roundTop && index === barKeys.length - 1
                      ? [3, 3, 0, 0]
                      : [0, 0, 0, 0]
                  }
                />
              ))}

              {showTotal && (
                <Bar
                  dataKey="total"
                  name="Total"
                  fill="transparent"
                  stackId="total"
                  legendType="none"
                  isAnimationActive={false}
                  label={{
                    position: horizontal ? "right" : "top",
                    fill: "#374151",
                    fontSize: 11,
                  }}
                />
              )}
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
};

export default StackedBarChart;
