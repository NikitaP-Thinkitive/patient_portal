import type { Theme } from "@mui/material";
import type { SystemStyleObject } from "@mui/system";
export const pharmacyPanelStyles: Record<string, SystemStyleObject<Theme>> = {
  card: {
    p: 0,
    overflow: "hidden",
  },

  changeButton: {
    textTransform: "none",
    color: "#172B4D",
    borderColor: "#DCE3ED",
    flexShrink: 0,
  },
  header: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    width: "100%",
    flex: 1,
    gap: 2,
    px: 2,
    py: 1.5,
    minHeight: 60,
    borderBottom: "1px solid #EDF1F6",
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
