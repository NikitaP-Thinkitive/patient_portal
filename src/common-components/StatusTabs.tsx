import type { ReactNode } from "react";
import { Box, Tab, Tabs } from "@mui/material";

export interface StatusTabOption {
  value: string;
  label: string;
  count?: number;
  /** Shown before the label */
  icon?: ReactNode;
}

interface StatusTabsProps {
  value: string;
  options: StatusTabOption[];
  onChange: (value: string) => void;
  appearance?: "segmented" | "underline";
}

export const StatusTabs = ({
  value,
  options,
  onChange,
  appearance = "segmented",
}: StatusTabsProps) => {
  const underlined = appearance === "underline";
  return (
    <Box
      sx={{
        display: "inline-flex",
        maxWidth: "100%",
        p: underlined ? 0 : "3px",
        border: underlined ? 0 : "1px solid #E0E6EF",
        borderRadius: underlined ? 0 : "12px",
        backgroundColor: underlined ? "transparent" : "#F1F5F9",
      }}
    >
      <Tabs
        value={value}
        onChange={(_, newValue: string) => onChange(newValue)}
        variant="scrollable"
        scrollButtons="auto"
        sx={{
          minHeight: underlined ? 44 : 26,
          backgroundColor: "transparent",
          borderRadius: underlined ? 0 : "9px",
          p: 0,

          "& .MuiTabs-indicator": {
            display: underlined ? "block" : "none",
            height: 2,
            backgroundColor: "#3F66AF",
          },

          "& .MuiTab-root": {
            minHeight: underlined ? 44 : 26,
            minWidth: "auto",
            px: 2,
            py: 0,
            fontSize: 13.5,
            fontWeight: 600,
            lineHeight: 1,
            color: "#475569",
            textTransform: "none",
            borderRadius: underlined ? 0 : "8px",
            borderBottom: underlined ? "2px solid transparent" : undefined,
          },
        }}
      >
        {options.map((option) => {
          return (
            <Tab
              key={option.value}
              value={option.value}
              disableRipple
              label={
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 0.75,
                  }}
                >
                  {option.icon && (
                    <Box
                      component="span"
                      sx={{ display: "flex", "& svg": { fontSize: 15 } }}
                    >
                      {option.icon}
                    </Box>
                  )}
                  <Box component="span">{option.label}</Box>

                  {option.count !== undefined && (
                    <Box
                      component="span"
                      sx={{
                        minWidth: 20,
                        height: 20,
                        px: 0.5,
                        borderRadius: "50%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        backgroundColor: "#E6ECF4",
                        color: "#52647A",
                        fontSize: 10,
                        fontWeight: 600,
                      }}
                    >
                      {option.count}
                    </Box>
                  )}
                </Box>
              }
              sx={{
                minWidth: "auto",
                minHeight: 24,
                px: 2,
                py: 0,
                borderRadius: "8px",
                textTransform: "none",
                fontSize: 13.5,
                fontWeight: 600,
                color: "#475569",

                "&.Mui-selected": {
                  color: "#315DB5",
                  backgroundColor: underlined ? "transparent" : "#FFFFFF",
                  border: underlined ? 0 : "1px solid #DCE4F0",
                  borderBottom: underlined ? "2px solid #426BB5" : undefined,
                  fontWeight: 600,
                  boxShadow: "0 1px 2px rgba(16, 24, 40, 0.06)",
                },
              }}
            />
          );
        })}
      </Tabs>
    </Box>
  );
};
