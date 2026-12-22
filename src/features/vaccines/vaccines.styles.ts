import type { Theme } from "@mui/material";
import type { SystemStyleObject } from "@mui/system";
export const vaccineStyles: Record<string, SystemStyleObject<Theme>> = {
  page: {
    width: "100%",
    minWidth: 0,
    minHeight: "100%",
    height: "100%",
    display: "flex",
    flexDirection: "column",
    color: "#172B4D",
  },
  heading: { mb: 2, fontSize: 23, fontWeight: 700, flexShrink: 0 },
  card: {
    p: 0,
    flex: 1,
    width: "100%",
    minHeight: 500,
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
  },
  table: {
    "& th": { height: 32, color: "#52627A", fontSize: 13.5, fontWeight: 500 },
    "& td": { height: 48, color: "#172B4D", fontSize: 13.5 },
    "& tbody tr:first-of-type": { bgcolor: "#FFFAEB" },
  },
  vaccineCell: {
    display: "flex",
    alignItems: "center",
    gap: 1,
    fontWeight: 500,
    whiteSpace: "nowrap",
  },
  icon: {
    width: 28,
    height: 28,
    flex: "0 0 28px",
    display: "grid",
    placeItems: "center",
    borderRadius: 1.5,
    bgcolor: "#EAFBF2",
    color: "#168052",
  },
};
