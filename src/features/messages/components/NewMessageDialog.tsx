import { Box } from "@mui/material";
import { Send } from "lucide-react";
import { CommonDialog } from "../../../common-components/ CommonDialog";
import { Buttons } from "../../../common-components/buttons/Buttons";
import { NewMessageForm } from "./NewMessageForm";
import { RecipientPicker } from "./RecipientPicker";
import { messagesStyles as styles } from "../messages.styles";
import type { ClinicMember } from "../messages.types";
import type { useNewMessage } from "../useNewMessage";

interface NewMessageDialogProps {
  state: ReturnType<typeof useNewMessage>;
  hasConversation: (memberId: string) => boolean;
  onSend: (recipient: ClinicMember, subject: string, body: string) => void;
}

export const NewMessageDialog = ({
  state,
  hasConversation,
  onSend,
}: NewMessageDialogProps) => {
  const handleSend = () => {
    if (!state.recipient || !state.canSend) return;
    onSend(state.recipient, state.subject, state.body);
    state.closeDialog();
  };

  return (
    <CommonDialog
      open={state.open}
      onClose={state.closeDialog}
      title="New message"
      maxWidth="sm"
      contentDividers={false}
      paperSx={styles.dialogPaper}
      actionsSx={styles.dialogActions}
      actions={
        <>
          <Buttons
            variant="outlined"
            onClick={state.closeDialog}
            sx={styles.cancelButton}
          >
            Cancel
          </Buttons>
          <Buttons
            startIcon={<Send size={16} />}
            disabled={!state.canSend}
            onClick={handleSend}
            sx={styles.sendButton}
          >
            Send
          </Buttons>
        </>
      }
    >
      <Box>
        {state.step === "recipient" || !state.recipient ? (
          <RecipientPicker
            members={state.members}
            teamSize={state.teamSize}
            search={state.search}
            hasConversation={hasConversation}
            onSearchChange={state.setSearch}
            onPick={state.pickRecipient}
          />
        ) : (
          <NewMessageForm
            recipient={state.recipient}
            subject={state.subject}
            body={state.body}
            onSubjectChange={state.setSubject}
            onBodyChange={state.setBody}
            onChangeRecipient={state.changeRecipient}
          />
        )}
      </Box>
    </CommonDialog>
  );
};
