import { Box, IconButton, Typography } from "@mui/material";
import { ChevronLeft, Info } from "lucide-react";
import { Avatar } from "../../../common-components/Avatar/Avatar";
import { EmergencyNote } from "./EmergencyNote";
import { MessageComposer } from "./MessageComposer";
import { MessageThread } from "./MessageThread";
import { messagesStyles as styles } from "../messages.styles";
import type { Conversation } from "../messages.types";

interface ConversationViewProps {
  conversation: Conversation | null;
  /** Hidden on small screens until a conversation is opened */
  hidden?: boolean;
  onBack: () => void;
  onSend: (text: string) => void;
}

export const ConversationView = ({
  conversation,
  hidden,
  onBack,
  onSend,
}: ConversationViewProps) => {
  const display = { xs: hidden ? "none" : "flex", md: "flex" };

  if (!conversation) {
    return (
      <Box sx={{ ...styles.view, display }}>
        <Typography sx={styles.placeholder}>
          Select a conversation to read it, or start a new message.
        </Typography>
      </Box>
    );
  }

  const name = conversation.name;
  const subtitle = `${conversation.role} · ${conversation.clinic}`;

  return (
    <Box
      sx={{ ...styles.view, display }}
      aria-label={`Conversation with ${name}`}
    >
      <Box component="header" sx={styles.viewHead}>
        <IconButton
          aria-label="Back to conversations"
          size="small"
          onClick={onBack}
          sx={styles.backButton}
        >
          <ChevronLeft size={20} />
        </IconButton>
        <Avatar name={name} bgColor={conversation.color} textColor="#fff" />
        <Box>
          <Typography sx={styles.viewName}>{name}</Typography>
          <Typography sx={styles.viewSub}>{subtitle}</Typography>
        </Box>
      </Box>

      {conversation.startedBy === "them" && (
        <Box sx={styles.banner}>
          <Info aria-hidden="true" />
          <span>
            <b>{name} started this conversation.</b> You can reply here. To
            start a new one, message the clinic team.
          </span>
        </Box>
      )}

      <MessageThread messages={conversation.messages} />

      <EmergencyNote />
      <MessageComposer key={conversation?.id ?? "new"} onSend={onSend} />
    </Box>
  );
};
