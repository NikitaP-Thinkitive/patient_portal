import { Box, Typography } from "@mui/material";

import { LineChart } from "../../../common-components/charts/LineChart";
import { Card } from "../../../common-components/forms/Card";
import type { VitalConfig, VitalReading } from "../vitals.types";
import { vitalsStyles } from "../vitals.styles";
import { formatMonthYear, formatValue } from "../vitals.utils";

import { VitalHistoryTable } from "./VitalHistoryTable";

// The design draws a 600x210 SVG scaled to 0.803, so its 13/14px text is 10.4/11.25px here.
const X_TICK = { fill: "#5F6E85", fontSize: 11.25 };
const Y_TICK = { fill: "#5F6E85", fontSize: 10.4 };
const VALUE_LABEL = {
  fill: "#475569",
  fontSize: 11.25,
  fontWeight: 500,
  offset: 6,
};
const CHART_MARGIN = { top: 17.5, right: 10, left: 0, bottom: 0 };

interface VitalSectionProps {
  config: VitalConfig;
  /** Oldest -> newest */
  readings: VitalReading[];
}

/**
 * One card per vital: title with the latest value on the right, a one-sentence
 * caption, the trend chart, a legend (blood pressure only) and a table that
 * only screen readers see.
 */
export function VitalSection({ config, readings }: VitalSectionProps) {
  const latest = readings[readings.length - 1];

  // One flat row per visit: { label: "Nov ’25", systolic: 148, ... }
  const rows = readings.map((reading) => ({
    label: formatMonthYear(reading.date),
    systolic: reading.systolic,
    diastolic: reading.diastolic,
    pulse: reading.pulse,
    weight: reading.weight,
    bmi: reading.bmi,
    temperature: reading.temperature,
    spo2: reading.spo2,
  }));

  return (
    <Card sx={vitalsStyles.sectionCard}>
      <Box sx={vitalsStyles.sectionHead}>
        <Typography component="h2" sx={vitalsStyles.sectionTitle}>
          {config.title}
        </Typography>

        <Typography sx={vitalsStyles.headline}>
          {config.headline(latest)}
          {config.unit && (
            <Box component="span" sx={vitalsStyles.headlineUnit}>
              {config.unit}
            </Box>
          )}
        </Typography>
      </Box>

      <Typography sx={vitalsStyles.caption}>
        {config.caption(readings)}
      </Typography>

      <LineChart
        bare
        animate={false}
        data={rows}
        xAxisKey="label"
        lineKeys={config.series.map((line) => line.field)}
        colors={config.series.map((line) => line.color)}
        height={169}
        ariaLabel={`${config.title} over time. The same values are listed in the table.`}
        showGrid={false}
        showLegend={false}
        curveType="linear"
        inset
        yDomain={config.yDomain}
        yTicks={config.yTicks}
        yTickFormatter={(value) => formatValue(value, config.decimals)}
        yAxisWidth={35}
        band={config.band && { from: config.band[0], to: config.band[1] }}
        showValues
        valueFormatter={(value) => formatValue(value, config.decimals)}
        valueLabel={VALUE_LABEL}
        xTick={X_TICK}
        yTick={Y_TICK}
        xTickMargin={8}
        yTickMargin={6}
        xAxisHeight={28}
        margin={CHART_MARGIN}
        lineWidth={2}
        dotRadius={2.8}
        lastDotRadius={4}
        dotRing={{ color: "#FFFFFF", width: 1.6 }}
      />

      {config.series.length > 1 && (
        <Box sx={vitalsStyles.legend}>
          {config.series.map((line) => (
            <Box key={line.field} sx={vitalsStyles.legendItem}>
              <Box
                component="span"
                sx={{
                  ...vitalsStyles.legendSwatch,
                  backgroundColor: line.color,
                }}
              />
              {line.label}
            </Box>
          ))}
        </Box>
      )}

      <VitalHistoryTable config={config} readings={readings} />
    </Card>
  );
}
