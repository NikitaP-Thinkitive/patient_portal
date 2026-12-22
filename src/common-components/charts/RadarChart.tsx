import {
  Legend,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart as RechartsRadarChart,
  ResponsiveContainer,
} from "recharts";

import { Box } from "@mui/material";

import type { RadarChartProps } from "./types";

/** Several things compared across the same few measures, drawn as overlapping shapes */
export const RadarChart = ({
  data,
  axisKey,
  radarKeys,
  height = 250,
  colors = ["#2563EB", "#14B8A6", "#F59E0B"],
  domain = [0, 1],
  fillOpacity = 0.25,
  showLegend = true,
}: RadarChartProps) => (
  <Box
    sx={{
      width: "100%",
      p: 2.5,
      border: "1px solid #E5E7EB",
      borderRadius: 2,
      backgroundColor: "#FFFFFF",
    }}
  >
    <Box sx={{ width: "100%", height }}>
      <ResponsiveContainer width="100%" height="100%">
        <RechartsRadarChart data={data} outerRadius="62%">
          <PolarGrid gridType="polygon" stroke="#E2E8F0" />
          <PolarAngleAxis
            dataKey={axisKey}
            tick={{ fontSize: 11, fill: "#5F6E85" }}
          />
          <PolarRadiusAxis
            domain={domain}
            tick={false}
            axisLine={false}
            tickCount={5}
          />
          {radarKeys.map((key, index) => (
            <Radar
              activeDot={false}
              key={key}
              dataKey={key}
              stroke={colors[index % colors.length]}
              fill={colors[index % colors.length]}
              fillOpacity={fillOpacity}
              strokeWidth={2}
              isAnimationActive={false}
            />
          ))}
          {showLegend && <Legend iconType="square" iconSize={9} />}
        </RechartsRadarChart>
      </ResponsiveContainer>
    </Box>
  </Box>
);
