import { Box, Typography } from "@mui/material";
import { Info, Send } from "lucide-react";
import { CommonDrawer } from "../../../common-components/CommonDrawer";
import { Buttons } from "../../../common-components/buttons/Buttons";
import { TextFields } from "../../../common-components/forms/TextFields";
import { CheckboxField } from "../../../common-components/forms/CheckboxField";
import { accountStyles as s } from "../accountInfo.styles";
export function InviteCaregiverDrawer({
  open,
  onClose,
  onSend,
}: {
  open: boolean;
  onClose: () => void;
  onSend: () => void;
}) {
  return (
    <CommonDrawer
      open={open}
      onClose={onClose}
      title="Invite a caregiver"
      description="They get an email to set up their own login."
      width={585}
      bodySx={{ p: 2.5 }}
      actions={
        <>
          <Buttons variant="outlined" onClick={onClose}>
            Cancel
          </Buttons>
          <Buttons startIcon={<Send size={15} />} onClick={onSend}>
            Send invitation
          </Buttons>
        </>
      }
    >
      <Typography
        sx={{ fontSize: 11, fontWeight: 800, letterSpacing: 0.6, mb: 1 }}
      >
        WHO
      </Typography>
      <Box sx={s.inviteGrid}>
        <TextFields
          label="Full name"
          sx={s.field}
          required
          size="small"
          defaultValue="Rafael Vega"
        />
        <TextFields
          label="Relationship"
          sx={s.field}
          required
          size="small"
          defaultValue="Spouse"
        />
      </Box>
      <TextFields
        label="Email"
        sx={{ ...s.field, mt: 1.5 }}
        required
        size="small"
        defaultValue="rafael.vega@example.com"
      />
      <Typography
        sx={{
          fontSize: 11,
          fontWeight: 800,
          letterSpacing: 0.6,
          mt: 2,
          mb: 0.5,
        }}
      >
        FOR WHOM
      </Typography>
      <CheckboxField label="Marisol Vega (you)" />
      <CheckboxField label="Mateo Vega" defaultChecked />
      <CheckboxField
        label={
          <Box>
            Sofia Vega
            <Typography sx={s.label}>
              Visits Sofia keeps private stay hidden from caregivers too
            </Typography>
          </Box>
        }
        defaultChecked
      />
      <Typography
        sx={{
          fontSize: 11,
          fontWeight: 800,
          letterSpacing: 0.6,
          mt: 1.5,
          mb: 0.5,
        }}
      >
        WHAT THEY CAN SEE
      </Typography>
      <Box sx={s.checkGrid}>
        {[
          "Appointments",
          "Vaccines",
          "Medications",
          "Allergies",
          "Results",
          "Forms",
          "Messages",
          "Documents",
          "Billing",
        ].map((x, i) => (
          <CheckboxField
            key={x}
            label={x}
            defaultChecked={[0, 1, 2, 5].includes(i)}
          />
        ))}
      </Box>
      <Box sx={s.note}>
        <Info size={15} />
        They see Home and the sections you tick. You can change or remove their
        access at any time.
      </Box>
    </CommonDrawer>
  );
}
