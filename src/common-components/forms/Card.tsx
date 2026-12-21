import type { ReactNode } from "react";
import {
  Box,
  Paper,
  Stack,
  Typography,
  type SxProps,
  type Theme,
} from "@mui/material";

export interface CardProps {
  title?: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  children: ReactNode;
  sx?: SxProps<Theme>;
  contentSx?: SxProps<Theme>;
}

export const Card = ({
  title,
  description,
  actions,
  children,
  sx,
  contentSx,
}: CardProps) => {
  return (
    <Paper
      variant="outlined"
      sx={[
        {
          width: "100%",
          p: 3,
          borderRadius: 2,
          borderColor: "#DCE4F0",
          backgroundColor: "#FFFFFF",
          boxShadow: "none",
        },
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
    >
      {(title || description || actions) && (
        <Stack
          direction="row"
          spacing={2}
          sx={{
            alignItems: "flex-start",
            justifyContent: "space-between",
            mb: 2,
          }}
        >
          <Box sx={{ minWidth: 0 }}>
            {title && <Typography>{title}</Typography>}

            {description && (
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ mt: title ? 0.75 : 0 }}
              >
                {description}
              </Typography>
            )}
          </Box>

          {actions}
        </Stack>
      )}

      <Box
        sx={[
          { width: "100%" },
          ...(Array.isArray(contentSx)
            ? contentSx
            : contentSx
              ? [contentSx]
              : []),
        ]}
      >
        {children}
      </Box>
    </Paper>
  );
};
