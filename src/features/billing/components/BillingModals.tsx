import { useState } from "react";
import {
  Box,
  FormControlLabel,
  Radio,
  RadioGroup,
  Typography,
} from "@mui/material";
import { LockKeyhole } from "lucide-react";
import { CommonDialog } from "../../../common-components/ CommonDialog";
import { Buttons } from "../../../common-components/buttons/Buttons";
import { TextFields } from "../../../common-components/forms/TextFields";
import type { BillingInvoice, PaymentCard } from "../billing.types";
import { billingStyles as styles } from "../billing.styles";
export function PayDialog({
  open,
  onClose,
  onPaid,
  invoice,
  card,
}: {
  open: boolean;
  onClose: () => void;
  onPaid: () => void;
  invoice: BillingInvoice;
  card: PaymentCard;
}) {
  const [method, setMethod] = useState("saved");
  return (
    <CommonDialog
      open={open}
      onClose={onClose}
      title="Pay your balance"
      maxWidth="xs"
      contentSx={{ p: 0 }}
      actions={
        <Box sx={styles.modalActions}>
          <Buttons variant="outlined" onClick={onClose}>
            Cancel
          </Buttons>
          <Buttons onClick={onPaid}>Pay ${invoice.amount.toFixed(2)}</Buttons>
        </Box>
      }
    >
      <Box sx={styles.modalBody}>
        <Box
          sx={{
            bgcolor: "#F8FAFC",
            p: 1.5,
            borderRadius: 1.5,
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <Box>
            <Typography sx={{ fontWeight: 700 }}>{invoice.service}</Typography>
            <Typography variant="body2">
              {invoice.id} · due {invoice.due}
            </Typography>
          </Box>
          <b>${invoice.amount.toFixed(2)}</b>
        </Box>
        <Typography variant="body2">Pay with</Typography>
        <RadioGroup value={method} onChange={(e) => setMethod(e.target.value)}>
          <FormControlLabel
            value="saved"
            control={<Radio size="small" />}
            label={`${card.brand} ending ${card.lastFour} · card on file`}
          />
          <FormControlLabel
            value="another"
            control={<Radio size="small" />}
            label="Another card"
          />
        </RadioGroup>
      </Box>
    </CommonDialog>
  );
}
export function CardDialog({
  open,
  onClose,
  onSave,
  title = "Add a card",
  showDefault = false,
}: {
  open: boolean;
  onClose: () => void;
  onSave: (data: {
    name: string;
    number: string;
    expires: string;
    makeDefault: boolean;
  }) => void;
  title?: string;
  showDefault?: boolean;
}) {
  const [name, setName] = useState("");
  const [number, setNumber] = useState("");
  const [expires, setExpires] = useState("");
  const [makeDefault, setMakeDefault] = useState(false);
  return (
    <CommonDialog
      open={open}
      onClose={onClose}
      title={title}
      maxWidth="xs"
      contentSx={{ p: 0 }}
      actions={
        <Box sx={styles.modalActions}>
          <Buttons variant="outlined" onClick={onClose}>
            Cancel
          </Buttons>
          <Buttons
            onClick={() => {
              onSave({ name, number, expires, makeDefault });
              setName("");
              setNumber("");
              setExpires("");
              setMakeDefault(false);
            }}
          >
            Save card
          </Buttons>
        </Box>
      }
    >
      <Box sx={styles.modalBody}>
        <TextFields
          label="Name on the card"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          size="small"
          sx={{
            "& .MuiOutlinedInput-root": { height: 34 },
            "& .MuiInputBase-input": { py: 0.75, fontSize: 13 },
            "& label": { mb: 0.4, fontSize: 12 },
          }}
        />
        <TextFields
          label="Card number"
          required
          value={number}
          onChange={(e) => setNumber(e.target.value)}
          placeholder="0000 0000 0000 0000"
          size="small"
          sx={{
            "& .MuiOutlinedInput-root": { height: 34 },
            "& .MuiInputBase-input": { py: 0.75, fontSize: 13 },
            "& label": { mb: 0.4, fontSize: 12 },
          }}
        />
        <TextFields
          label="Expires"
          required
          value={expires}
          onChange={(e) => setExpires(e.target.value)}
          placeholder="MM / YY"
          size="small"
          sx={{
            "& .MuiOutlinedInput-root": { height: 34 },
            "& .MuiInputBase-input": { py: 0.75, fontSize: 13 },
            "& label": { mb: 0.4, fontSize: 12 },
          }}
        />
        {showDefault && (
          <FormControlLabel
            control={
              <Radio
                checked={makeDefault}
                onChange={(e) => setMakeDefault(e.target.checked)}
              />
            }
            label="Make this my default card"
          />
        )}
        <Box
          sx={{
            display: "flex",
            gap: 1,
            alignItems: "flex-start",
            borderTop: "1px solid #EDF1F6",
            pt: 1.5,
            color: "#52627A",
          }}
        >
          <LockKeyhole size={16} />
          <Typography variant="body2">
            Card details go straight to the payment service; Crystal keeps only
            the last four digits and the expiry.
          </Typography>
        </Box>
      </Box>
    </CommonDialog>
  );
}
