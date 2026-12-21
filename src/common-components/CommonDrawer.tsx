import type { ReactNode } from "react";

import { Box, Drawer, IconButton, Typography } from "@mui/material";
import type { Theme } from "@mui/material";
import type { SystemStyleObject } from "@mui/system";

import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import CloseIcon from "@mui/icons-material/Close";

export interface CommonDrawerProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: ReactNode;
  children: ReactNode;
  actions?: ReactNode;
  anchor?: "left" | "right" | "top" | "bottom";
  width?: number | string;
  height?: number | string;
  paperSx?: SystemStyleObject<Theme>;
  /** Shows a back arrow before the title */
  onBack?: () => void;
  bodySx?: SystemStyleObject<Theme>;
}

export const CommonDrawer = ({
  open,
  onClose,
  title,
  description,
  children,
  actions,
  anchor = "right",
  width = 500,
  height = "70vh",
  paperSx,
  onBack,
  bodySx,
}: CommonDrawerProps) => {
  const isHorizontal = anchor === "left" || anchor === "right";

  return (
    <Drawer
      anchor={anchor}
      open={open}
      onClose={onClose}
      slotProps={{
        paper: {
          sx: {
            width: isHorizontal ? { xs: "100%", sm: width } : "100%",
            height: isHorizontal ? "100%" : height,
            maxWidth: "100%",
            display: "flex",
            flexDirection: "column",
            backgroundColor: "#FFFFFF",
            ...paperSx,
          },
        },
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          p: 2.5,
          borderBottom: "1px solid #E5E7EB",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
          {onBack && (
            <IconButton
              onClick={onBack}
              aria-label="Back"
              sx={{
                border: 1,
                borderColor: "#E2E8F0",
                borderRadius: "8px",
                width: 40,
                height: 40,
              }}
            >
              <ArrowBackIosNewIcon sx={{ fontSize: 16 }} />
            </IconButton>
          )}
          <Box>
            <Typography
              sx={{
                fontSize: 18,
                fontWeight: 600,
                color: "#202124",
              }}
            >
              {title}
            </Typography>

            {description && (
              <Typography
                sx={{
                  fontSize: 13,
                  color: "#667085",
                  mt: 0.5,
                }}
              >
                {description}
              </Typography>
            )}
          </Box>
        </Box>

        <IconButton size="small" onClick={onClose} aria-label="Close drawer">
          <CloseIcon fontSize="small" />
        </IconButton>
      </Box>

      <Box
        sx={{
          flex: 1,
          overflowY: "auto",
          p: 2.5,
          ...bodySx,
        }}
      >
        {children}
      </Box>

      {actions && (
        <Box
          sx={{
            p: 2,
            borderTop: "1px solid #E5E7EB",
            display: "flex",
            justifyContent: "flex-end",
            gap: 1.5,
          }}
        >
          {actions}
        </Box>
      )}
    </Drawer>
  );
};
