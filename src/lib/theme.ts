import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  typography: {
    fontFamily:
      "'Lexend', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
  },
  palette: {
    primary: { main: "#4267B2" },
    background: { default: "#F7F9FC", paper: "#FFFFFF" },
    text: { primary: "#172B4D", secondary: "#60718A" },
  },
  shape: { borderRadius: 8 },
});
