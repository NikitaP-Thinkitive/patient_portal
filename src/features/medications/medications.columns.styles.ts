import type { Theme } from "@mui/material";
import type { SystemStyleObject } from "@mui/system";
export const medicationColumnStyles: Record<
  string,
  SystemStyleObject<Theme>
> = {
  name: {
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
    bgcolor: "#EEF6FF",
    color: "#4267B2",
  },
  action: {
    p: 0,
    color: "#4267B2",
    textTransform: "none",
    fontSize: 13.5,
    fontWeight: 600,
  },
};
