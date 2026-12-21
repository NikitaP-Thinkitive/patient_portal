import {
  BarChart as RechartsBarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  LabelList,
  Cell,
  ResponsiveContainer,
} from "recharts";

import { Box, Typography } from "@mui/material";

import type { BarChartProps } from "./types";

export const BarChart = ({
  title,
  subtitle,
  data,
  xAxisKey,
  barKeys,
  height = 300,
  colors = ["#2563EB", "#14B8A6", "#F59E0B"],
  horizontal = false,
  showLegend = true,
  showGrid = true,
  showTooltip = true,
  showYAxis = true,
  valueLabel,
  gridColor,
  barRadius = 5,
  barSize,
  barGap,
  yDomain,
  axisTick,
  barColors,
  labelKey,
  showValues = false,
  valueSuffix = "k",
  showYAxisTicks = true,
  showVerticalGrid = true,
}: BarChartProps) => {
  return (
    <Box
      sx={{
        width: "100%",
        p: 2.5,
        border: "1px solid #E5E7EB",
        borderRadius: 2,
        backgroundColor: "#FFFFFF",
      }}
    >
      {title && <Typography>{title}</Typography>}

      {subtitle && (
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          {subtitle}
        </Typography>
      )}

      <Box sx={{ width: "100%", height }}>
        <ResponsiveContainer width="100%" height="100%">
          <RechartsBarChart
            barSize={barSize}
            barGap={barGap}
            data={data}
            layout={horizontal ? "vertical" : "horizontal"}
            margin={{
              top: valueLabel || labelKey ? 24 : 10,
              right: 20,
              left: horizontal ? 20 : 0,
              bottom: 5,
            }}
          >
            {showGrid && (
              <CartesianGrid
                strokeDasharray={gridColor ? undefined : "3 3"}
                stroke={gridColor}
                vertical={!horizontal && showVerticalGrid && !gridColor}
              />
            )}

            <XAxis
              type={horizontal ? "number" : "category"}
              dataKey={horizontal ? undefined : xAxisKey}
              axisLine={false}
              tickLine={false}
              tick={
                axisTick ?? (showYAxisTicks || horizontal ? undefined : false)
              }
            />

            <YAxis
              hide={!showYAxis}
              domain={yDomain}
              tickCount={yDomain ? 5 : undefined}
              type={horizontal ? "category" : "number"}
              dataKey={horizontal ? xAxisKey : undefined}
              axisLine={false}
              tickLine={false}
              width={horizontal ? 100 : 45}
            />

            {showTooltip && <Tooltip />}

            {showLegend && <Legend />}

            {barKeys.map((key, index) => (
              <Bar
                key={key}
                dataKey={key}
                fill={colors[index % colors.length]}
                radius={[barRadius, barRadius, 0, 0]}
              >
                {barColors &&
                  index === 0 &&
                  data.map((item, position) => (
                    <Cell
                      key={String(item[xAxisKey])}
                      fill={barColors[position % barColors.length]}
                    />
                  ))}
                {(valueLabel || labelKey || showValues) && (
                  <LabelList
                    dataKey={labelKey ?? key}
                    position="top"
                    formatter={
                      labelKey
                        ? undefined
                        : valueLabel
                          ? (value) => valueLabel(Number(value))
                          : (value) =>
                              valueSuffix === "k"
                                ? `$${Number(value).toFixed(1)}k`
                                : `${value} ${valueSuffix}`
                    }
                    style={{ fontSize: 11, fontWeight: 600, fill: "#162B47" }}
                  />
                )}
              </Bar>
            ))}
          </RechartsBarChart>
        </ResponsiveContainer>
      </Box>
    </Box>
  );
};
