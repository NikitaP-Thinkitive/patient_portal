import {
  Cell,
  Funnel,
  FunnelChart as FunnelCharts,
  LabelList,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

import type { FunnelChartProps } from "./types";

const DEFAULT_COLORS = ["#2563EB", "#14B8A6", "#F59E0B", "#8B5CF6", "#EC4899"];

const FunnelChart = ({
  title,
  subtitle,
  data,
  height = 300,
  colors = DEFAULT_COLORS,
  showTooltip = true,
  showLabels = true,
}: FunnelChartProps) => {
  const isEmpty = data.length === 0;

  const hasValidData = data.every(
    (item) => Number.isFinite(item.value) && item.value >= 0,
  );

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

      {isEmpty || !hasValidData ? (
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
          {isEmpty ? "No chart data available" : "Invalid chart data"}
        </div>
      ) : (
        <div style={{ width: "100%", height }}>
          <ResponsiveContainer width="100%" height="100%">
            <FunnelCharts>
              {showTooltip && <Tooltip />}

              <Funnel
                data={data}
                dataKey="value"
                nameKey="name"
                isAnimationActive
              >
                {data.map((item, index) => (
                  <Cell
                    key={`funnel-cell-${index}`}
                    fill={item.color || colors[index % colors.length]}
                  />
                ))}

                {showLabels && (
                  <LabelList
                    position="right"
                    fill="#374151"
                    stroke="none"
                    dataKey="name"
                    fontSize={12}
                  />
                )}
              </Funnel>
            </FunnelCharts>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
};

export default FunnelChart;
