import type { Theme } from "@mui/material";
import type { SystemStyleObject } from "@mui/system";
export const accountStyles: Record<string, SystemStyleObject<Theme>> = {
  page: {
    width: "100%",
    display: "flex",
    flexDirection: "column",
    gap: 2,
    color: "#172B4D",
  },
  heading: { fontSize: 23, fontWeight: 700 },
  card: { p: 0, overflow: "hidden" },
  cardTitle: {
    px: 2,
    py: 1.5,
    m: 0,
    borderBottom: "1px solid #EDF1F6",
    fontSize: 18,
    fontWeight: 700,
  },
  body: { p: 2.5 },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(7,minmax(0,1fr))",
    gap: "24px 20px",
    "@media(max-width:1100px)": {
      gridTemplateColumns: "repeat(3,minmax(0,1fr))",
    },
    "@media(max-width:650px)": {
      gridTemplateColumns: "repeat(2,minmax(0,1fr))",
    },
  },
  label: { fontSize: 12, color: "#52627A" },
  field: {
    "& .MuiOutlinedInput-root": { minHeight: 34, height: 34 },
    "& .MuiInputBase-input": { py: 0.75, fontSize: 13 },
    "& .MuiInputLabel-root": { fontSize: 12 },
  },
  value: { fontSize: 13, fontWeight: 600, color: "#172B4D", lineHeight: 1.4 },
  tabs: { alignSelf: "flex-start", maxWidth: "100%" },
  formGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 1.5,
    "@media(max-width:700px)": { gridTemplateColumns: "1fr" },
  },
  actions: {
    display: "flex",
    justifyContent: "flex-end",
    gap: 1,
    mt: 2,
    pt: 1.5,
    borderTop: "1px solid #EDF1F6",
  },
  button: { textTransform: "none", fontWeight: 700 },
  notice: { fontSize: 13, color: "#40516A", mb: 1.5 },
  row: {
    display: "flex",
    alignItems: "center",
    gap: 1.5,
    p: "12px 0",
    borderBottom: "1px solid #EDF1F6",
  },
  note: {
    display: "flex",
    alignItems: "center",
    gap: 1,
    color: "#52627A",
    fontSize: 13,
    mt: 1.5,
  },
  twoCol: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 2,
    "@media(max-width:800px)": { gridTemplateColumns: "1fr" },
  },
  inviteGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 1.5 },
  checkGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3,1fr)",
    gap: 0.5,
  },
};
