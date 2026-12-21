import { useState } from "react";
import { Box } from "@mui/material";
import { Buttons } from "../../../common-components/buttons/Buttons";
import { TextFields } from "../../../common-components/forms/TextFields";
import { messagesStyles as styles } from "../messages.styles";

interface MessageComposerProps {
  onSend: (text: string) => void;
}

export const MessageComposer = ({ onSend }: MessageComposerProps) => {
  const [text, setText] = useState("");

  const submit = () => {
    if (!text.trim()) return;
    onSend(text);
    setText("");
  };

  return (
    <Box
      component="form"
      sx={styles.composer}
      onSubmit={(event) => {
        event.preventDefault();
        submit();
      }}
    >
      <TextFields
        size="small"
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder="Write a message…"
        slotProps={{ htmlInput: { "aria-label": "Write a message" } }}
      />
      <Buttons type="submit" disabled={!text.trim()} sx={styles.sendButton}>
        Send
      </Buttons>
    </Box>
  );
};
