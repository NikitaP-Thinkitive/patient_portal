import { Box } from "@mui/material";
import { TriangleAlert } from "lucide-react";
import { messagesStyles as styles } from "../messages.styles";

export const EmergencyNote = () => (
  <Box sx={styles.note}>
    <TriangleAlert aria-hidden="true" />
    <span>
      If this is an emergency, call 911. For anything urgent call the clinic or
      Health Link at 811 — messages are not monitored around the clock.{" "}
      <b>We reply within one working day.</b>
    </span>
  </Box>
);
