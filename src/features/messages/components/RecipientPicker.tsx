import { Box, InputAdornment, Typography } from "@mui/material";
import { ChevronRight, Search } from "lucide-react";
import { Avatar } from "../../../common-components/Avatar/Avatar";
import { TextFields } from "../../../common-components/forms/TextFields";
import { messagesStyles as styles } from "../messages.styles";
import type { ClinicMember } from "../messages.types";

interface RecipientPickerProps {
  members: ClinicMember[];
  teamSize: number;
  search: string;
  hasConversation: (memberId: string) => boolean;
  onSearchChange: (value: string) => void;
  onPick: (member: ClinicMember) => void;
}

export const RecipientPicker = ({
  members,
  teamSize,
  search,
  hasConversation,
  onSearchChange,
  onPick,
}: RecipientPickerProps) => (
  <Box>
    <TextFields
      id="recipient-search"
      label="To *"
      autoFocus
      size="small"
      value={search}
      onChange={(event) => onSearchChange(event.target.value)}
      placeholder="Search by name or role"
      slotProps={{
        input: {
          startAdornment: (
            <InputAdornment position="start">
              <Search size={16} />
            </InputAdornment>
          ),
        },
      }}
      sx={styles.dialogInput}
    />
    <Typography sx={styles.teamCaption}>Clinic team · {teamSize}</Typography>
    <Box sx={styles.recipientList}>
      {members.length === 0 ? (
        <Typography sx={styles.empty}>No clinic team members match.</Typography>
      ) : (
        members.map((member) => (
          <Box
            key={member.id}
            component="button"
            type="button"
            onClick={() => onPick(member)}
            sx={styles.recipientRow}
          >
            <Avatar
              name={member.name}
              bgColor={member.color}
              textColor="#fff"
            />
            <Box sx={{ flex: 1, minWidth: 0, textAlign: "left" }}>
              <Typography sx={styles.recipientName}>{member.name}</Typography>
              <Typography sx={styles.recipientRole}>{member.role}</Typography>
            </Box>
            {hasConversation(member.id) && (
              <Box component="span" sx={styles.existingChip}>
                Your conversation
              </Box>
            )}
            <ChevronRight size={16} color="#60718A" />
          </Box>
        ))
      )}
    </Box>
  </Box>
);
