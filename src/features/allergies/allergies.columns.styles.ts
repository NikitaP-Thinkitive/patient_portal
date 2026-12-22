import type { Theme } from "@mui/material";
import type { SystemStyleObject } from "@mui/system";
export const allergyColumnStyles: Record<string, SystemStyleObject<Theme>> = {
  allergy: {
    display: "flex",
    alignItems: "center",
    gap: 1,
    fontWeight: 700,
    whiteSpace: "nowrap",
  },
  icon: {
    width: 28,
    height: 28,
    flex: "0 0 28px",
    display: "grid",
    placeItems: "center",
    borderRadius: 1.5,
    bgcolor: "#FFF1F0",
    color: "#D14343",
  },
};
