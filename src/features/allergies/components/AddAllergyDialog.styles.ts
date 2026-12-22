import type { Theme } from "@mui/material";
import type { SystemStyleObject } from "@mui/system";
export const addAllergyStyles: Record<string, SystemStyleObject<Theme>> = {
  notice: {
    mb: 1.5,
    px: 1.5,
    py: 1,
    borderRadius: 1.5,
    bgcolor: "#EDF6FF",
    color: "#40516A",
    fontSize: 13,
    lineHeight: 1.35,
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 1.5,
    "@media (max-width: 520px)": { gridTemplateColumns: "1fr" },
  },
  field: { minWidth: 0 },
  full: { gridColumn: "1 / -1" },
  label: {
    display: "block",
    mb: 0.5,
    color: "#52627A",
    fontSize: 12,
    fontWeight: 600,
  },
  control: { "& .MuiOutlinedInput-root": { borderRadius: 1.5, fontSize: 13 } },
};
