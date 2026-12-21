import type { Theme } from "@mui/material";
import type { SystemStyleObject } from "@mui/system";
export const todayVisitStyles: Record<string, SystemStyleObject<Theme>> = {
  card: { p: 0 },
  header: {
    p: 2,
    borderBottom: "1px solid #EDF1F6",
    fontSize: 18,
    fontWeight: 700,
  },
  body: {
    p: 2.5,
    "& dl": { m: 0 },
    "& dt": { mt: 1.1, color: "#60718A", fontSize: 12 },
    "& dd": { m: 0, color: "#172B4D", fontSize: 14 },
  },
  status: { mb: 1 },
  note: {
    display: "flex",
    alignItems: "flex-start",
    gap: 1,
    mt: 1.5,
    color: "#52627A",
    fontSize: 13,
  },
};
