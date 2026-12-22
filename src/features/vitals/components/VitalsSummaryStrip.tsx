import { Box, Typography } from "@mui/material";

import { Card } from "../../../common-components/forms/Card";
import { formatLongDate, formatValue } from "../vitals.utils";
import { vitalsStyles } from "../vitals.styles";
import type { VitalsData } from "../vitals.types";

interface VitalsSummaryStripProps {
  data: VitalsData;
}

/**
 * One card: "Latest reading <date> · <visit>" and 7 grey tiles
 * (Height, Weight, BMI, Blood pressure, Pulse, Temperature, Oxygen).
 */
export function VitalsSummaryStrip({ data }: VitalsSummaryStripProps) {
  const { latest, heightCm } = data;

  const items = [
    { label: "Height", value: formatValue(heightCm, 1), unit: "cm" },
    { label: "Weight", value: formatValue(latest.weight, 1), unit: "kg" },
    { label: "BMI", value: formatValue(latest.bmi, 1), unit: "" },
    {
      label: "Blood pressure",
      value: `${latest.systolic}/${latest.diastolic}`,
      unit: "mmHg",
    },
    { label: "Pulse", value: formatValue(latest.pulse, 0), unit: "bpm" },
    {
      label: "Temperature",
      value: formatValue(latest.temperature, 1),
      unit: "°C",
    },
    { label: "Oxygen", value: formatValue(latest.spo2, 0), unit: "%" },
  ];

  return (
    <Card sx={vitalsStyles.stripCard}>
      <Typography sx={vitalsStyles.stripHead}>
        Latest reading
        <Box component="span" sx={vitalsStyles.stripDate}>
          {formatLongDate(latest.date)} · {latest.visit}
        </Box>
      </Typography>

      <Box component="dl" sx={vitalsStyles.strip}>
        {items.map((item) => (
          <Box key={item.label} sx={vitalsStyles.stripTile}>
            <Typography component="dt" sx={vitalsStyles.stripLabel}>
              {item.label}
            </Typography>
            <Typography component="dd" sx={vitalsStyles.stripValue}>
              {item.value}
              {item.unit && (
                <Box component="span" sx={vitalsStyles.stripUnit}>
                  {item.unit}
                </Box>
              )}
            </Typography>
          </Box>
        ))}
      </Box>
    </Card>
  );
}
