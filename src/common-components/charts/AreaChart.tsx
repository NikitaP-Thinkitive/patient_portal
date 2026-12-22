import {
  AreaChart as RechartsAreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
  LabelList,
  ResponsiveContainer,
} from "recharts";

import type { AreaChartProps } from "./types";

export function AreaChart({
  title,
  subtitle,
  data,
  xAxisKey,
  areaKeys,
  height = 300,
  colors = ["#2563EB", "#14B8A6", "#F59E0B"],
  showLegend = true,
  showGrid = true,
  stacked = false,
  showYAxis = true,
  valueLabel,
  gridColor,
  yDomain,
  showDots = false,
  fillOpacity = 0.2,
  straight = false,
  sidePadding = 0,
  axisTick = { fill: "#64748B", fontSize: 12 },
  showValues = false,
  showVerticalGrid = false,
  bare = false,
  margin,
  xAxisHeight,
  xTickMargin,
  lineWidth = 2,
  dotRadius = 3.5,
  dotRingWidth = 2,
  valueStyle,
}: AreaChartProps) {
  const chart = (
    <ResponsiveContainer width="100%" height="100%">
      <RechartsAreaChart
        data={data}
        margin={{
          top: valueLabel ? 24 : 10,
          right: 20,
          left: 5,
          bottom: 5,
          ...margin,
        }}
      >
        {showGrid && (
          <CartesianGrid
            strokeDasharray={gridColor ? undefined : "3 3"}
            stroke={gridColor ?? "#E5E7EB"}
            vertical={showVerticalGrid}
          />
        )}

        <XAxis
          dataKey={xAxisKey}
          axisLine={false}
          tickLine={false}
          tick={axisTick}
          padding={{ left: sidePadding, right: sidePadding }}
          height={xAxisHeight}
          tickMargin={xTickMargin}
          tickSize={xTickMargin === undefined ? undefined : 0}
        />

        <YAxis
          hide={!showYAxis}
          domain={yDomain}
          tickCount={yDomain ? 5 : undefined}
          axisLine={false}
          tickLine={false}
          tick={{ fill: "#64748B", fontSize: 12 }}
        />


        {showLegend && <Legend />}

        {areaKeys.map((key, index) => (
          <Area
            activeDot={false}
            key={key}
            type={straight ? "linear" : "monotone"}
            dataKey={key}
            stroke={colors[index % colors.length]}
            fill={colors[index % colors.length]}
            fillOpacity={fillOpacity}
            baseValue={yDomain?.[0]}
            strokeWidth={lineWidth}
            stackId={stacked ? "stack" : undefined}
            connectNulls
            dot={
              showDots
                ? {
                    r: dotRadius,
                    fill: colors[index % colors.length],
                    stroke: "#FFFFFF",
                    strokeWidth: dotRingWidth,
                    fillOpacity: 1,
                  }
                : false
            }
            isAnimationActive={false}
            label={
              showValues && !valueLabel
                ? {
                    position: "top",
                    fill: "#183153",
                    fontSize: 11,
                    fontWeight: 700,
                  }
                : undefined
            }
          >
            {valueLabel && (
              <LabelList
                dataKey={key}
                position="top"
                offset={valueStyle?.offset ?? 8}
                formatter={(value) => valueLabel(Number(value))}
                style={{
                  fontSize: valueStyle?.fontSize ?? 11,
                  fontWeight: valueStyle?.fontWeight ?? 600,
                  fill: valueStyle?.fill ?? "#162B47",
                }}
              />
            )}
          </Area>
        ))}
      </RechartsAreaChart>
    </ResponsiveContainer>
  );

  // Only the chart: no card frame, title or "no data" box
  if (bare) {
    return <div style={{ width: "100%", height }}>{chart}</div>;
  }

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
        <p style={{ color: "#64748B", fontSize: "13px", marginBottom: "16px" }}>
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
          {chart}
        </div>
      )}
    </div>
  );
}
