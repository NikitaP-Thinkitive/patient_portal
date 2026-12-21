import type { Theme } from "@mui/material";
import type { SystemStyleObject } from "@mui/system";
export const arrivalStyles: Record<string, SystemStyleObject<Theme>> = {
  card: { p: 0, overflow: "hidden" },
  header: {
    p: 2,
    borderBottom: "1px solid #EDF1F6",
    fontSize: 18,
    fontWeight: 700,
  },
  body: { p: 2.5 },
  intro: { mb: 1.5, color: "#52627A", fontSize: 14 },
  ways: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 2,
    "@media (max-width: 720px)": { gridTemplateColumns: "1fr" },
  },
  pane: { minWidth: 0 },
  caption: { mb: 1, fontSize: 14, fontWeight: 700 },
  messageBox: { p: 1.5, borderRadius: 2, bgcolor: "#F8FAFD" },
  message: {
    maxWidth: 485,
    p: 1.5,
    border: "1px solid #DCE3ED",
    borderRadius: 2,
    bgcolor: "#fff",
    color: "#172B4D",
    fontSize: 13,
    lineHeight: 1.35,
  },
  time: { display: "block", color: "#60718A", fontSize: 11 },
  primary: {
    mt: 1.2,
    minHeight: 40,
    bgcolor: "#4267B2",
    textTransform: "none",
    fontWeight: 700,
    boxShadow: "none",
  },
  link: {
    mt: 1.5,
    p: 0,
    textTransform: "none",
    color: "#4267B2",
    fontWeight: 600,
  },
};
