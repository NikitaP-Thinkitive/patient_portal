import type { ReactNode } from "react";
import { Box, Paper } from "@mui/material";

const altimedLogo = "/assets/altimed-logo.svg";

export interface AuthLayoutProps {
  children: ReactNode;
  brandName?: string;
  portalLabel?: string;
  headline?: string;
  description?: string;
}

export function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <Box
      sx={{
        display: "flex",
        minHeight: "100vh",
        width: "100%",
        backgroundColor: "#F7F9FC",
      }}
    >
      <Box
        sx={{
          width: { xs: "100%", md: "41.67%" },
          minHeight: { xs: "180px", md: "100vh" },
          display: { xs: "none", md: "flex" },
          flexDirection: "column",
          justifyContent: "space-between",
          position: "relative",
          overflow: "hidden",
          p: 4,
          color: "#FFFFFF",
          background:
            "linear-gradient(145deg, #365B91 0%, #25436F 55%, #1D365A 100%)",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center" }}>
          <Box
            component="img"
            src={altimedLogo}
            alt="altiMED Logo"
            sx={{
              width: 140,
              height: "auto",
              objectFit: "contain",
            }}
          />
        </Box>
      </Box>

      <Box
        sx={{
          flex: 1,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          p: { xs: 2, sm: 4 },
        }}
      >
        <Paper
          elevation={0}
          sx={{
            width: "100%",
            maxWidth: 400,
            p: { xs: 2.5, sm: 3.25 },
            border: "1px solid #DCE4F0",
            borderRadius: 2,
            boxShadow: "0 1px 3px rgba(16, 24, 40, 0.10)",
            backgroundColor: "#FFFFFF",
          }}
        >
          {children}
        </Paper>
      </Box>
    </Box>
  );
}
