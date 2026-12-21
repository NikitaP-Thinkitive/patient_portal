import { Box, Typography } from "@mui/material";
import { Avatar } from "../../../common-components/Avatar/Avatar";
import { getPreview } from "../messages.utils";
import { messagesStyles as styles } from "../messages.styles";
import type { Conversation } from "../messages.types";

interface ConversationItemProps {
  conversation: Conversation;
  active: boolean;
  onSelect: (id: string) => void;
}

export const ConversationItem = ({
  conversation,
  active,
  onSelect,
}: ConversationItemProps) => {
  const unread = conversation.unread > 0;
  return (
    <Box
      component="button"
      type="button"
      aria-current={active ? "true" : undefined}
      onClick={() => onSelect(conversation.id)}
      sx={{ ...styles.item, ...(active ? styles.itemActive : {}) }}
    >
      <Avatar
        name={conversation.name}
        bgColor={conversation.color}
        textColor="#fff"
      />
      <Box sx={styles.itemBody}>
        <Box sx={styles.itemTop}>
          <Typography
            sx={{
              ...styles.itemName,
              ...(unread ? styles.itemNameUnread : {}),
            }}
          >
            {conversation.name}
          </Typography>
          <Typography sx={styles.itemDate}>{conversation.lastDate}</Typography>
        </Box>
        <Typography sx={styles.itemRole}>{conversation.role}</Typography>
        <Box sx={styles.itemRow}>
          <Typography
            sx={{
              ...styles.itemPreview,
              ...(unread ? styles.itemPreviewUnread : {}),
            }}
          >
            {getPreview(conversation)}
          </Typography>
          {unread && (
            <Box component="span" sx={styles.unread}>
              {conversation.unread}
              <Box
                component="span"
                className="sr-only"
                sx={{ display: "none" }}
              >
                {" "}
                unread
              </Box>
            </Box>
          )}
        </Box>
      </Box>
    </Box>
  );
};
