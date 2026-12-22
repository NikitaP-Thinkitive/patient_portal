import type { Theme } from "@mui/material";
import type { SystemStyleObject } from "@mui/system";

// Values below were measured on the design page (vitals.html) at 1900px wide.
const TEXT = "#162B47";
const MUTED = "#5F6E85";
const BODY = "#475569";
const BORDER = "#E2E8F0";
const TILE_BG = "#F8FAFC";

/** Shared look of every white card on this page. */
const card: SystemStyleObject<Theme> = {
  borderRadius: "12px",
  borderColor: BORDER,
  position: "relative",
};

export const vitalsStyles: Record<string, SystemStyleObject<Theme>> = {
  page: {
    width: "100%",
    minWidth: 0,
    maxWidth: 1700,
    mx: "auto",
    color: TEXT,
  },
  title: {
    m: 0,
    mb: "20px",
    fontSize: 22,
    lineHeight: 1.2,
    fontWeight: 600,
    color: TEXT,
  },

  // Summary card: "Latest reading ..." line + 7 tiles
  stripCard: { ...card, mb: "20px", p: "16px 20px" },
  stripHead: {
    m: 0,
    mb: "12px",
    fontSize: 14,
    lineHeight: "16.8px",
    fontWeight: 500,
    color: TEXT,
  },
  stripDate: { ml: "8px", fontWeight: 400, color: MUTED },
  strip: {
    display: "grid",
    gridTemplateColumns: {
      xs: "repeat(2, minmax(0, 1fr))",
      sm: "repeat(4, minmax(0, 1fr))",
      lg: "repeat(7, minmax(0, 1fr))",
    },
    gap: "12px",
    m: 0,
  },
  stripTile: {
    minWidth: 0,
    p: "12px",
    borderRadius: "8px",
    backgroundColor: TILE_BG,
    display: "flex",
    flexDirection: "column",
    gap: "2px",
  },
  stripLabel: { m: 0, fontSize: 12, lineHeight: "14.4px", color: MUTED },
  stripValue: {
    m: 0,
    fontSize: 14,
    lineHeight: "16.8px",
    fontWeight: 500,
    color: TEXT,
  },
  stripUnit: {
    ml: "4px",
    fontSize: 12,
    lineHeight: "14.4px",
    fontWeight: 400,
    color: BODY,
  },

  // Six chart cards: 3 per row on wide screens, cards in a row share one height
  sections: {
    display: "grid",
    gridTemplateColumns: {
      xs: "minmax(0, 1fr)",
      md: "repeat(2, minmax(0, 1fr))",
      xl: "repeat(3, minmax(0, 1fr))",
    },
    gap: "20px",
    alignItems: "stretch",
  },
  sectionCard: { ...card, p: "16px 20px 12px", height: "100%" },
  sectionHead: {
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: 2,
  },
  sectionTitle: {
    m: 0,
    fontSize: 18,
    lineHeight: "21.6px",
    fontWeight: 600,
    color: TEXT,
  },
  headline: {
    m: 0,
    mt: "4px",
    fontSize: 14,
    lineHeight: "16.8px",
    fontWeight: 500,
    color: TEXT,
    whiteSpace: "nowrap",
  },
  headlineUnit: { ml: "4px", fontWeight: 400, color: MUTED },
  // min height = 2 lines, so every chart starts at the same height
  caption: {
    m: 0,
    mt: "8px",
    mb: "11px",
    minHeight: "34px",
    fontSize: 14,
    lineHeight: "16.8px",
    color: BODY,
  },

  // Legend under the blood pressure chart
  legend: {
    m: 0,
    mt: "8px",
    display: "flex",
    flexWrap: "wrap",
    columnGap: "16px",
    rowGap: "4px",
    fontSize: 12,
    lineHeight: "14.4px",
    color: BODY,
  },
  legendItem: { display: "flex", alignItems: "center", gap: "6px" },
  legendSwatch: { width: "14px", height: "3px", borderRadius: "2px" },

  // The "by visit" table is for screen readers only: the design does not show it
  srOnly: {
    position: "absolute",
    // strings on purpose: in MUI's sx a bare 1 means 100%, not 1px
    width: "1px",
    height: "1px",
    p: 0,
    m: "-1px",
    overflow: "hidden",
    clip: "rect(0 0 0 0)",
    whiteSpace: "nowrap",
    border: 0,
  },

  state: { py: 6, textAlign: "center", color: MUTED, fontSize: 14 },
};
