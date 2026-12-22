import { useEffect, useState } from "react";
import { Box, Radio, Typography } from "@mui/material";
import { TextFields as TextField } from "../../../common-components/forms/TextFields";
import { Clock3, MapPin, Send } from "lucide-react";
import { CommonDrawer } from "../../../common-components/CommonDrawer";
import type { Medication, Pharmacy } from "../medications.types";
import { medicationDialogStyles as styles } from "./medicationDialogs.styles";
import { Buttons } from "../../../common-components/buttons/Buttons";

export function RequestRepeatDrawer({
  open,
  medication,
  medications,
  pharmacy,
  onClose,
  onSubmit,
  onChangePharmacy,
}: {
  open: boolean;
  medication: Medication | null;
  medications: Medication[];
  pharmacy: Pharmacy;
  onClose: () => void;
  onSubmit: () => void;
  onChangePharmacy: () => void;
}) {
  const [selectedId, setSelectedId] = useState(medication?.id ?? "");
  const [note, setNote] = useState("");
  useEffect(() => {
    if (open) {
      setSelectedId(medication?.id ?? "");
      setNote("");
    }
  }, [open, medication]);
  return (
    <CommonDrawer
      open={open}
      onClose={onClose}
      title="Request a repeat"
      description="A request to the clinic; your provider approves it."
      width={585}
      bodySx={{ p: 2.5 }}
      actions={
        <>
          <Buttons
            onClick={onClose}
            variant="outlined"
            sx={{ textTransform: "none" }}
          >
            Cancel
          </Buttons>
          <Buttons
            onClick={onSubmit}
            disabled={!selectedId}
            startIcon={<Send size={15} />}
            variant="contained"
            sx={{ textTransform: "none", bgcolor: "#4267B2" }}
          >
            Request repeat
          </Buttons>
        </>
      }
    >
      <Typography sx={styles.sectionLabel}>WHICH MEDICINE?</Typography>
      {medications
        .filter((item) => item.repeats !== null && item.repeats > 0)
        .map((item) => (
          <Box
            key={item.id}
            onClick={() => setSelectedId(item.id)}
            sx={{
              ...styles.option,
              ...(selectedId === item.id
                ? { borderColor: "#4267B2", bgcolor: "#EDF6FF" }
                : {}),
            }}
          >
            <Radio checked={selectedId === item.id} size="small" />
            <Box>
              <b>{item.name}</b>
              <Typography sx={{ color: "#52627A", fontSize: 12 }}>
                {item.frequency} · {item.repeats} repeats left ·{" "}
                {item.prescriber}
              </Typography>
            </Box>
          </Box>
        ))}
      <Typography sx={{ ...styles.sectionLabel, mt: 2 }}>SEND IT TO</Typography>
      <Box
        sx={{
          p: 1.5,
          display: "flex",
          alignItems: "center",
          gap: 1.2,
          border: "1px solid #DCE3ED",
          borderRadius: 2,
          bgcolor: "#F8FAFD",
        }}
      >
        <MapPin size={18} color="#52627A" />
        <Box sx={{ minWidth: 0, flex: 1 }}>
          <b>{pharmacy.name}</b>
          <Typography
            sx={{ color: "#52627A", fontSize: 11, textTransform: "uppercase" }}
          >
            {pharmacy.address}
          </Typography>
        </Box>
        <Buttons
          onClick={onChangePharmacy}
          sx={{ textTransform: "none", color: "#4267B2" }}
        >
          Change
        </Buttons>
      </Box>
      <Typography sx={{ ...styles.sectionLabel, mt: 2 }}>
        ANYTHING YOUR PROVIDER SHOULD KNOW?
      </Typography>
      <TextField
        fullWidth
        multiline
        minRows={3}
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="Side effects, a change in dose, or when you will run out"
        size="small"
        sx={styles.field}
      />
      <Box
        sx={{
          display: "flex",
          gap: 0.8,
          mt: 1.2,
          color: "#52627A",
          fontSize: 13,
        }}
      >
        <Clock3 size={16} />
        Your provider usually answers within two working days. We text you when
        it is at the pharmacy.
      </Box>
    </CommonDrawer>
  );
}
