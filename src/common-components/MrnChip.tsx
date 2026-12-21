import { Box, type SxProps, type Theme } from '@mui/material';

interface MrnChipProps {
  mrn: string;
  /** Only for a screen whose design needs a different shape (radius, height) */
  sx?: SxProps<Theme>;
}

/** The light-blue "MRN 100803" tag shown next to a patient's name */
export const MrnChip = ({ mrn, sx }: MrnChipProps) => (
  <Box
    component="span"
    sx={[
      {
        px: 0.75,
        py: '1px',
        borderRadius: '999px',
        bgcolor: '#EEF6FF',
        color: 'primary.main',
        fontSize: 11,
        fontWeight: 600,
        whiteSpace: 'nowrap',
      },
      ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
    ]}
  >
    MRN {mrn}
  </Box>
);
