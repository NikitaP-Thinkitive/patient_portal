import type { Theme } from "@mui/material";
import type { SystemStyleObject } from "@mui/system";

const INK = "#162B47";
const MUTED = "#475569";
const FAINT = "#5F6E85";
const PRIMARY = "#4267B2";
const BORDER = "#E2E8F0";
const DIVIDER = "#F1F5F9";

const button = {
  minHeight: 40,
  minWidth: 84,
  px: 2,
  borderRadius: "8px",
  textTransform: "none",
  fontSize: 14,
  fontWeight: 600,
  boxShadow: "none",
};

export const formsStyles = {
  page: { width: "100%", minWidth: 0, color: INK, pb: 3 },
  title: { fontSize: 23, fontWeight: 700, mb: 2 },
  back: {
    display: "inline-flex",
    alignItems: "center",
    gap: 0.5,
    color: MUTED,
    fontSize: 14,
    fontWeight: 600,
    textDecoration: "none",
    mb: 0.25,
  },

  /* list */
  tabs: { mb: 2.5 },
  listCard: { p: 0, borderColor: BORDER, borderRadius: "12px" },
  listStack: { display: "flex", flexDirection: "column", gap: 2.5 },
  listHeading: { px: 2.5, pt: 2, pb: 0.5, fontSize: 18, fontWeight: 600 },
  row: {
    display: "flex",
    alignItems: "center",
    gap: 1.5,
    px: 2,
    py: 1.5,
    borderTop: `1px solid ${DIVIDER}`,
    "&:first-of-type": { borderTop: 0 },
    "@media (max-width:600px)": { flexWrap: "wrap" },
  },
  rowIcon: {
    width: 36,
    height: 36,
    flexShrink: 0,
    display: "grid",
    placeItems: "center",
    borderRadius: "8px",
    bgcolor: "#EFF6FF",
    color: PRIMARY,
  },
  rowText: { flex: 1, minWidth: 0 },
  rowTitle: { fontSize: 14, fontWeight: 600, lineHeight: 1.35 },
  rowDetail: { fontSize: 14, color: MUTED, lineHeight: 1.35 },
  rowMeta: { fontSize: 12, color: FAINT, lineHeight: 1.35 },
  empty: { py: 4, px: 2, textAlign: "center" },
  emptyIcon: {
    width: 40,
    height: 40,
    mx: "auto",
    mb: 2,
    display: "grid",
    placeItems: "center",
    borderRadius: "50%",
    bgcolor: DIVIDER,
    color: FAINT,
  },
  emptyTitle: { fontSize: 16, fontWeight: 600, mb: 1.5 },
  emptyText: { fontSize: 14, color: FAINT, maxWidth: 360, mx: "auto" },

  /* detail pages */
  columns: {
    display: "grid",
    gridTemplateColumns: "minmax(0,1fr) 360px",
    gap: 2.5,
    alignItems: "start",
    "@media (max-width:1100px)": { gridTemplateColumns: "1fr" },
  },
  narrow: { maxWidth: 832 },
  card: { p: 0, borderColor: BORDER, borderRadius: "12px" },
  cardHead: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: 1,
    px: 2.5,
    py: 2,
    borderBottom: `1px solid ${DIVIDER}`,
  },
  cardTitle: { fontSize: 18, fontWeight: 600 },
  cardActions: { display: "flex", alignItems: "center", gap: 1.5 },
  cardBody: { p: 2.5 },
  lead: { fontSize: 14, color: MUTED },
  section: { mt: 2, pt: 2, borderTop: `1px solid ${DIVIDER}` },
  sectionTitle: { fontSize: 14, fontWeight: 700, mb: 1 },
  questions: { display: "flex", flexDirection: "column", gap: 1.5 },
  facts: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(230px, 1fr))",
    gap: 1.5,
    m: 0,
    "& dd": { m: 0 },
  },
  factLabel: { fontSize: 12, color: FAINT },
  factValue: { fontSize: 14, color: INK },
  links: { display: "flex", flexWrap: "wrap", gap: 3, mt: 2 },
  link: {
    display: "inline-flex",
    alignItems: "center",
    gap: 0.5,
    color: PRIMARY,
    fontSize: 14,
    fontWeight: 600,
    textDecoration: "none",
  },
  footer: {
    display: "flex",
    justifyContent: "flex-end",
    gap: 1.5,
    mt: 2,
    pt: 2,
    borderTop: `1px solid ${DIVIDER}`,
  },
  primaryButton: {
    ...button,
    bgcolor: PRIMARY,
    "&:hover": { bgcolor: "#35599F", boxShadow: "none" },
    "&.Mui-disabled": { bgcolor: "#B2D6FF", color: "#fff" },
  },
  secondaryButton: {
    ...button,
    color: INK,
    borderColor: BORDER,
    "&:hover": { borderColor: "#CBD5E1", bgcolor: "#F8FAFC" },
  },

  /* inputs */
  fieldLabel: { fontSize: 12, fontWeight: 600, color: MUTED, mb: 0.5 },
  required: { color: "#D92D20" },
  input: {
    "& .MuiOutlinedInput-root": { borderRadius: "8px", fontSize: 14 },
  },
  choiceLabel: { fontSize: 14, color: INK },
  choice: { "& .MuiFormControlLabel-label": { fontSize: 14 } },
  notice: {
    mt: 1.5,
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    gap: 1,
    fontSize: 14,
    color: MUTED,
  },

  /* about card */
  aboutRow: { mb: 1.25 },
  aboutNote: {
    display: "flex",
    gap: 1,
    mt: 2,
    color: MUTED,
    fontSize: 14,
    "& svg": { flexShrink: 0, marginTop: "3px" },
    "& a": { color: PRIMARY, textDecoration: "none" },
  },

  /* completed + consent */
  success: {
    alignItems: "center",
    px: 2,
    py: 0.5,
    border: "1px solid #ABEFC6",
    borderRadius: "8px",
    bgcolor: "#ECFDF3",
    color: "#067647",
    fontSize: 13.5,
    "& .MuiAlert-icon": { color: "inherit", mr: 1.5 },
  },
  consentSection: {
    display: "flex",
    gap: 1.5,
    py: 2,
    borderBottom: `1px solid ${DIVIDER}`,
  },
  checkList: { listStyle: "none", m: 0, p: 0 },
  checkItem: {
    display: "flex",
    gap: 1,
    fontSize: 14,
    mb: 1,
    "& svg": { flexShrink: 0, marginTop: "4px", color: "#17B26A" },
  },
  signatureInput: { maxWidth: 480 },
  signature: {
    maxWidth: 480,
    mt: 2,
    mb: 2,
    px: 2,
    py: 1.5,
    border: "1px dashed #CBD5E1",
    borderRadius: "12px",
  },
  signatureText: { fontSize: 20, fontStyle: "italic" },
  signatureLine: { borderBottom: "1px solid #CBD5E1", minHeight: 36 },

  /* survey */
  question: { mt: 2, pt: 2, borderTop: `1px solid ${DIVIDER}` },
  questionLabel: {
    display: "flex",
    gap: 1.25,
    fontSize: 14,
    fontWeight: 600,
    mb: 1.5,
  },
  questionNumber: {
    width: 20,
    height: 20,
    flexShrink: 0,
    display: "grid",
    placeItems: "center",
    borderRadius: "50%",
    bgcolor: "#EFF6FF",
    color: PRIMARY,
    fontSize: 12,
  },
  scale: { display: "flex", flexWrap: "wrap", gap: 1 },
  scaleOption: {
    ...button,
    minWidth: 0,
    fontWeight: 400,
    color: INK,
    borderColor: BORDER,
  },
  numberOption: { flex: "1 1 48px" },
  scaleSelected: {
    borderColor: PRIMARY,
    bgcolor: "#EFF6FF",
    color: "#2D4B7D",
    fontWeight: 600,
    "&:hover": { borderColor: PRIMARY, bgcolor: "#EFF6FF" },
  },
  scaleEnds: {
    display: "flex",
    justifyContent: "space-between",
    mt: 1,
    fontSize: 12,
    color: FAINT,
  },

  toast: {
    "& .MuiSnackbarContent-root": { bgcolor: INK, borderRadius: "8px" },
  },
} satisfies Record<string, SystemStyleObject<Theme>>;
