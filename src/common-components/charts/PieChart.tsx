import {
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

import type { PieChartProps } from "./types";

const DEFAULT_COLORS = [
  "#2563EB",
  "#14B8A6",
  "#F59E0B",
  "#8B5CF6",
  "#EC4899",
  "#64748B",
];

export function PieChart({
  title,
  subtitle,
  data,
  height = 300,
  innerRadius = 0,
  outerRadius = 100,
  showLegend = true,
  showTooltip = true,
  showLabels = false,
  bare = false,
  paddingAngle = 2,
  startAngle,
  endAngle,
  centerLabel,
}: PieChartProps) {
  return (
    <div
      style={
        bare
          ? { width: "100%", position: "relative" }
          : {
              width: "100%",
              padding: "20px",
              border: "1px solid #E5E7EB",
              borderRadius: "12px",
              backgroundColor: "#FFFFFF",
              boxSizing: "border-box",
            }
      }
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
        <div style={{ width: "100%", height, position: "relative" }}>
          <ResponsiveContainer width="100%" height="100%">
            <RechartsPieChart>
              <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={innerRadius}
                outerRadius={outerRadius}
                paddingAngle={paddingAngle}
                startAngle={startAngle}
                endAngle={endAngle}
                stroke={bare ? "none" : undefined}
                label={showLabels}
              >
                {data.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={
                      entry.color ??
                      DEFAULT_COLORS[index % DEFAULT_COLORS.length]
                    }
                  />
                ))}
              </Pie>

              {showTooltip && <Tooltip />}
              {showLegend && <Legend />}
            </RechartsPieChart>
          </ResponsiveContainer>
          {centerLabel && (
            <div
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                textAlign: "center",
                pointerEvents: "none",
              }}
            >
              {centerLabel}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
