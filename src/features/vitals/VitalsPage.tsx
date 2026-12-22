import { Box, CircularProgress, Typography } from "@mui/material";

import { VitalSection } from "./components/VitalSection";
import { VitalsSummaryStrip } from "./components/VitalsSummaryStrip";
import { useVitals } from "./useVitals";
import { VITAL_CONFIGS } from "./vitals.config";
import { vitalsStyles } from "./vitals.styles";

export default function VitalsPage() {
  const { data, isLoading, isError } = useVitals();

  return (
    <Box sx={vitalsStyles.page}>
      <Typography component="h1" sx={vitalsStyles.title}>
        Vitals
      </Typography>

      {isLoading && (
        <Box sx={vitalsStyles.state}>
          <CircularProgress size={28} aria-label="Loading vitals" />
        </Box>
      )}

      {isError && (
        <Typography sx={vitalsStyles.state} role="alert">
          We couldn’t load your vitals. Please try again.
        </Typography>
      )}

      {!isLoading && !isError && !data && (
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
