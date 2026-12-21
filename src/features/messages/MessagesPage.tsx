import { useState } from "react";
import { Box, Snackbar, Typography } from "@mui/material";
import { Check } from "lucide-react";
import { Card } from "../../common-components/forms/Card";
import { ConversationList } from "./components/ConversationList";
import { ConversationView } from "./components/ConversationView";
import { NewMessageDialog } from "./components/NewMessageDialog";
import { useMessages } from "./useMessages";
import { useNewMessage } from "./useNewMessage";
import { messagesStyles as styles } from "./messages.styles";
import type { ClinicMember } from "./messages.types";

export default function MessagesPage() {
  const messages = useMessages();
  const newMessage = useNewMessage();
  // Small screens show either the list or the open conversation
  const [mobileOpen, setMobileOpen] = useState(false);
  const [toast, setToast] = useState("");

  const handleSendNew = (
    recipient: ClinicMember,
    subject: string,
    body: string,
  ) => {
    messages.sendNewMessage(recipient, subject, body);
    setMobileOpen(true);
    setToast(`Sent to ${recipient.name}.`);
  };

  return (
    <Box sx={styles.page}>
      <Typography component="h1" sx={styles.heading}>
        Messages
      </Typography>
      <Card sx={styles.card} contentSx={styles.cardContent}>
        <ConversationList
          conversations={messages.conversations}
          selectedId={messages.selectedId}
          filter={messages.filter}
          query={messages.query}
          hidden={mobileOpen}
          onFilterChange={messages.setFilter}
          onQueryChange={messages.setQuery}
          onSelect={(id) => {
            messages.selectConversation(id);
            setMobileOpen(true);
          }}
          onNewMessage={newMessage.openDialog}
        />
        <ConversationView
          conversation={messages.selected}
          hidden={!mobileOpen}
          onBack={() => setMobileOpen(false)}
          onSend={messages.sendMessage}
        />
      </Card>

      <NewMessageDialog
        state={newMessage}
        hasConversation={messages.hasConversation}
        onSend={handleSendNew}
      />

      <Snackbar
        open={Boolean(toast)}
        autoHideDuration={3500}
        onClose={() => setToast("")}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        message={
          <Box sx={styles.toast}>
            <Check size={16} aria-hidden="true" />
            {toast}
          </Box>
        }
      />
    </Box>
  );
}
