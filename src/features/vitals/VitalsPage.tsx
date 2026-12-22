import { Box, Typography } from "@mui/material";

import { VitalSection } from "./components/VitalSection";
import { VitalsSummaryStrip } from "./components/VitalsSummaryStrip";
import { VITAL_CONFIGS } from "./vitals.config";
import { mockHeightCm, mockVitalReadings } from "./vitals.mock";
import { vitalsStyles } from "./vitals.styles";
import type { VitalsData } from "./vitals.types";
import { sortByDate } from "./vitals.utils";

const readings = sortByDate(mockVitalReadings);

const data: VitalsData | null =
  readings.length === 0
    ? null
    : {
        readings,
        latest: readings[readings.length - 1],
        heightCm: mockHeightCm,
      };

export default function VitalsPage() {
  return (
    <Box sx={vitalsStyles.page}>
      <Typography component="h1" sx={vitalsStyles.title}>
        Vitals
      </Typography>

      {!data && (
        <Typography sx={vitalsStyles.state}>
          No vitals have been recorded yet.
        </Typography>
      )}

      {data && (
        <>
          <VitalsSummaryStrip data={data} />

          <Box sx={vitalsStyles.sections}>
            {VITAL_CONFIGS.map((config) => (
              <VitalSection
                key={config.key}
                config={config}
                readings={data.readings}
              />
            ))}
          </Box>
        </>
      )}
    </Box>
  );
}
