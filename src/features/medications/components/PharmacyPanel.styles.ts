import type { Theme } from "@mui/material";
import type { SystemStyleObject } from "@mui/system";
export const pharmacyPanelStyles: Record<string, SystemStyleObject<Theme>> = {
  card: { p: 0, overflow: "hidden" },
  header: {
    px: 2,
    py: 1.5,
    minHeight: 60,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottom: "1px solid #EDF1F6",
    fontSize: 18,
    fontWeight: 700,
  },
  body: { p: 2.5, display: "flex", flexDirection: "column", gap: 2 },
  details: { display: "flex", alignItems: "center", gap: 1.2 },
  icon: {
    width: 32,
    height: 32,
    display: "grid",
    placeItems: "center",
    borderRadius: 1.5,
    bgcolor: "#EEF6FF",
    color: "#4267B2",
  },
  helper: {
    display: "flex",
    alignItems: "center",
    gap: 0.8,
    color: "#52627A",
    fontSize: 13,
  },
};
