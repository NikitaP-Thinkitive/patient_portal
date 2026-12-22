import {
  LineChart as RechartsLineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  ReferenceArea,
  Legend,
  ResponsiveContainer,
} from "recharts";

import type { LineChartProps } from "./types";

const DEFAULT_TICK = { fill: "#64748B", fontSize: 12 };
const DEFAULT_MARGIN = { top: 10, right: 20, left: 5, bottom: 5 };

interface DotProps {
  cx?: number;
  cy?: number;
  index?: number;
}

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
  showDots = true,
  curveType = "monotone",
  bare = false,
  animate = true,
  ariaLabel,
  yDomain,
  yTicks,
  yTickFormatter,
  yAxisWidth,
  band,
  inset = false,
  showValues = false,
  valueFormatter,
  valueLabel,
  xTick,
  yTick,
  xTickMargin,
  yTickMargin,
  xAxisHeight,
  margin,
  lineWidth = 2.5,
  dotRadius = 4,
  lastDotRadius,
  dotRing,
}: LineChartProps) {
  const lastIndex = data.length - 1;

  // With `inset` the bottom axis becomes a number line (0, 1, 2 ...) with half a
  // step of room at each end; the real labels are looked up by position.
  const rows = inset
    ? data.map((row, index) => ({ ...row, __index: index }))
    : data;
  const labelAt = (value: number | string) =>
    String(data[Number(value)]?.[xAxisKey] ?? "");

  // Tick marks are removed only when the caller asks for tighter axes
  const customAxes = xTickMargin !== undefined || yTickMargin !== undefined;

  // A custom dot is only needed when the caller wants a different size or a ring
  const customDot = lastDotRadius !== undefined || dotRing !== undefined;

  const renderDot = (color: string, key: string) => {
    if (!showDots) return false;
    if (!customDot) return { r: dotRadius, fill: color };

    return ({ cx, cy, index }: DotProps) => (
      <circle
        key={`${key}-${index}`}
        cx={cx}
        cy={cy}
        r={index === lastIndex ? (lastDotRadius ?? dotRadius) : dotRadius}
        fill={color}
        stroke={dotRing?.color ?? "none"}
        strokeWidth={dotRing?.width ?? 0}
      />
    );
  };

  const chart = (
    <ResponsiveContainer width="100%" height="100%">
      <RechartsLineChart
        data={rows}
        margin={{ ...DEFAULT_MARGIN, ...margin }}
        role={ariaLabel ? "img" : undefined}
        aria-label={ariaLabel}
      >
        {showGrid && (
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="#E5E7EB"
            vertical={false}
          />
        )}

        {inset ? (
          <XAxis
            type="number"
            dataKey="__index"
            domain={[-0.5, lastIndex + 0.5]}
            ticks={rows.map((row) => (row as { __index: number }).__index)}
            tickFormatter={labelAt}
            axisLine={false}
            tickLine={false}
            tick={{ ...DEFAULT_TICK, ...xTick }}
            tickSize={customAxes ? 0 : undefined}
            tickMargin={xTickMargin}
            height={xAxisHeight}
          />
        ) : (
          <XAxis
            dataKey={xAxisKey}
            axisLine={false}
            tickLine={false}
            tick={{ ...DEFAULT_TICK, ...xTick }}
            padding={{ left: 10, right: 10 }}
            tickSize={customAxes ? 0 : undefined}
            tickMargin={xTickMargin}
            height={xAxisHeight}
          />
        )}

        <YAxis
          axisLine={false}
          tickLine={false}
          tick={{ ...DEFAULT_TICK, ...yTick }}
          domain={yDomain}
          ticks={yTicks}
          tickFormatter={yTickFormatter}
          allowDataOverflow={yDomain !== undefined}
          tickSize={customAxes ? 0 : undefined}
          tickMargin={yTickMargin}
          width={yAxisWidth}
        />

        {band && (
          <ReferenceArea
            y1={band.from}
            y2={band.to}
            fill={band.color ?? "#ECFDF3"}
            fillOpacity={1}
            stroke="none"
            ifOverflow="hidden"
          />
        )}


        {showLegend && <Legend />}

        {lineKeys.map((key, index) => {
          const color = colors[index % colors.length];

          return (
            <Line
              key={key}
              type={curveType}
              dataKey={key}
              stroke={color}
              strokeWidth={lineWidth}
              strokeLinejoin="round"
              dot={renderDot(color, key)}
              activeDot={false}
              isAnimationActive={animate}
              connectNulls
              label={
                showValues
                  ? {
                      position: "top",
                      offset: valueLabel?.offset ?? 5,
                      fontSize: valueLabel?.fontSize ?? 12,
                      fontWeight: valueLabel?.fontWeight ?? 500,
                      fill: valueLabel?.fill ?? "#475569",
                      formatter: (value: unknown) =>
                        valueFormatter
                          ? valueFormatter(Number(value))
                          : String(value),
                    }
                  : false
              }
            />
          );
        })}
      </RechartsLineChart>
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
        <div style={{ width: "100%", height }}>{chart}</div>
      )}
    </div>
  );
}
