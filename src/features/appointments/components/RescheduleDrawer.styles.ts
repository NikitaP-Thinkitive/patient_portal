import type { Theme } from "@mui/material";
import type { SystemStyleObject } from "@mui/system";
export const rescheduleStyles: Record<string, SystemStyleObject<Theme>> = {
  current: {
    display: "flex",
    alignItems: "center",
    gap: 1.2,
    p: 1.5,
    mb: 2,
    border: "1px solid #DCE3ED",
    borderRadius: 2,
    bgcolor: "#F8FAFD",
    color: "#172B4D",
  },
  label: {
    mb: 0.75,
    color: "#52627A",
    fontSize: 11,
    fontWeight: 800,
    letterSpacing: 1,
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "1.1fr .9fr",
    gap: 1.5,
    "@media (max-width: 560px)": { gridTemplateColumns: "1fr" },
  },
  panel: {
    p: 1.5,
    minWidth: 0,
    border: "1px solid #DCE3ED",
    borderRadius: 2,
    bgcolor: "#F8FAFD",
    color: "#26364D",
    fontSize: 13,
  },
  days: {
    mt: 1,
    display: "grid",
    gridTemplateColumns: "repeat(7,minmax(0,1fr))",
    gap: 0.3,
  },
  times: { mt: 1, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 0.75 },
  footer: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 1,
    width: "100%",
  },
};
