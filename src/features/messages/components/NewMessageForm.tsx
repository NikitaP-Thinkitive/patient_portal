import { Box, Typography } from "@mui/material";
import { TriangleAlert } from "lucide-react";
import { Avatar } from "../../../common-components/Avatar/Avatar";
import { TextFields } from "../../../common-components/forms/TextFields";
import { messagesStyles as styles } from "../messages.styles";
import type { ClinicMember } from "../messages.types";

interface NewMessageFormProps {
  recipient: ClinicMember;
  subject: string;
  body: string;
  onSubjectChange: (value: string) => void;
  onBodyChange: (value: string) => void;
  onChangeRecipient: () => void;
}

export const NewMessageForm = ({
  recipient,
  subject,
  body,
  onSubjectChange,
  onBodyChange,
  onChangeRecipient,
}: NewMessageFormProps) => (
  <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
    <Box>
      <Typography sx={styles.fieldLabel}>To</Typography>
      <Box sx={styles.selectedRecipient}>
        <Avatar
          name={recipient.name}
          bgColor={recipient.color}
          textColor="#fff"
        />
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Typography sx={styles.recipientName}>{recipient.name}</Typography>
          <Typography sx={styles.recipientRole}>{recipient.role}</Typography>
        </Box>
        <Box
          component="button"
          type="button"
          onClick={onChangeRecipient}
          sx={styles.changeButton}
        >
          Change
        </Box>
      </Box>
    </Box>

    <TextFields
      id="new-message-subject"
      label="Subject *"
      size="small"
      value={subject}
      onChange={(event) => onSubjectChange(event.target.value)}
      sx={styles.dialogInput}
    />

    <TextFields
      id="new-message-body"
      label="Message *"
      size="small"
      multiline
      minRows={3}
      value={body}
      onChange={(event) => onBodyChange(event.target.value)}
      sx={styles.dialogInput}
    />

    <Box sx={styles.dialogNote}>
      <TriangleAlert aria-hidden="true" />
      <span>
        Not for emergencies. If this is an emergency, call 911. We reply within
        one working day.
      </span>
    </Box>
  </Box>
);
