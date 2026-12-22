import { Box, Typography } from "@mui/material";
import type { LabResult } from "../orders.types";
import { ordersStyles as styles } from "../orders.styles";
export function ResultRangeBar({ result }: { result: LabResult }) {
  const position = Math.max(
    5,
    Math.min(
      95,
      22 + ((result.current - result.low) / (result.high - result.low)) * 58,
    ),
  );
  return (
    <Box sx={{ minWidth: 190 }}>
      <Box sx={styles.rangeTrack}>
        <Box sx={styles.rangeNormal} />
        <Box sx={{ ...styles.rangeMarker, left: `${position}%` }} />
      </Box>
      <Typography sx={styles.rangeLabel}>{result.rangeLabel}</Typography>
    </Box>
  );
}
