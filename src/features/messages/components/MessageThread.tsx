import { useEffect, useRef } from "react";
import { Box } from "@mui/material";
import { MessageBubble } from "./MessageBubble";
import { groupByDay } from "../messages.utils";
import { messagesStyles as styles } from "../messages.styles";
import type { Message } from "../messages.types";

export const MessageThread = ({ messages }: { messages: Message[] }) => {
  const endRef = useRef<HTMLDivElement>(null);

  // Keep the newest message in view
  useEffect(() => {
    endRef.current?.scrollIntoView?.({ block: "end" });
  }, [messages.length]);

  return (
    <Box sx={styles.thread}>
      {groupByDay(messages).map((group) => (
        <Box key={group.day} sx={{ display: "contents" }}>
          <Box sx={styles.day}>
            <span>{group.day}</span>
          </Box>
          {group.messages.map((message) => (
            <MessageBubble key={message.id} message={message} />
          ))}
        </Box>
      ))}
      <div ref={endRef} />
    </Box>
  );
};
