import { Box, Typography } from "@mui/material";
import { messagesStyles as styles } from "../messages.styles";
import type { Message } from "../messages.types";

export const MessageBubble = ({ message }: { message: Message }) => (
  <Box
    sx={{
      ...styles.bubble,
      ...(message.from === "me" ? styles.bubbleOut : styles.bubbleIn),
    }}
  >
    <Typography sx={styles.bubbleFrom}>{message.sender}</Typography>
    <p>{message.text}</p>
    <Typography sx={styles.bubbleTime}>{message.time}</Typography>
  </Box>
);
