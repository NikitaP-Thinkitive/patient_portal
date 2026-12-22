import { Box, Typography } from "@mui/material";
import { Plus } from "lucide-react";
import { StatusTabs } from "../../../common-components/StatusTabs";
import { SearchBar } from "../../../common-components/Seachbar";
import { Buttons } from "../../../common-components/buttons/Buttons";
import { ConversationItem } from "./ConversationItem";
import { messagesStyles as styles } from "../messages.styles";
import type { Conversation, MessageFilter } from "../messages.types";

const FILTER_OPTIONS = [
  { value: "all", label: "All" },
  { value: "provider", label: "Providers" },
  { value: "staff", label: "Staff" },
];

const EMPTY_TEXT: Record<MessageFilter, string> = {
  all: "No conversations yet. Use New message to start one.",
  provider: "No conversations from your providers yet.",
  staff:
    "No conversations with the clinic team yet. Use New message to start one.",
};

interface ConversationListProps {
  conversations: Conversation[];
  selectedId: string | null;
  filter: MessageFilter;
  query: string;
  /** Hidden on small screens while a conversation is open */
  hidden?: boolean;
  onFilterChange: (value: MessageFilter) => void;
  onQueryChange: (value: string) => void;
  onSelect: (id: string) => void;
  onNewMessage: () => void;
}

export const ConversationList = ({
  conversations,
  selectedId,
  filter,
  query,
  hidden,
  onFilterChange,
  onQueryChange,
  onSelect,
  onNewMessage,
}: ConversationListProps) => (
  <Box
    component="nav"
    aria-labelledby="conversations-title"
    sx={{
      ...styles.list,
      display: { xs: hidden ? "none" : "flex", md: "flex" },
    }}
  >
    <Box sx={styles.listHead}>
      <Box sx={styles.listTitleRow}>
        <Typography
          component="h2"
          id="conversations-title"
          sx={styles.listTitle}
        >
          Your conversations
        </Typography>
        <Buttons
          startIcon={<Plus size={16} />}
          onClick={onNewMessage}
          sx={styles.newButton}
        >
          New message
        </Buttons>
      </Box>
      <SearchBar
        fullWidth
        value={query}
        onChange={onQueryChange}
        placeholder="Search conversations"
      />
      <StatusTabs
        value={filter}
        options={FILTER_OPTIONS}
        onChange={(next) => onFilterChange(next as MessageFilter)}
      />
    </Box>

    {conversations.length === 0 ? (
      <Typography sx={styles.empty}>
        {query ? "No conversations match your search." : EMPTY_TEXT[filter]}
      </Typography>
    ) : (
      conversations.map((conversation) => (
        <ConversationItem
          key={conversation.id}
          conversation={conversation}
          active={conversation.id === selectedId}
          onSelect={onSelect}
        />
      ))
    )}
  </Box>
);
