import { useState } from "react";
import { Box, MenuItem, Typography } from "@mui/material";
import { TextFields as TextField } from "../../../common-components/forms/TextFields";
import { CommonDialog } from "../../../common-components/ CommonDialog";
import { addAllergyStyles as styles } from "./AddAllergyDialog.styles";
import type { AllergyRecord } from "../allergies.types";
import {
  allergyNameOptions,
  allergySeverityOptions,
  allergyTypeOptions,
} from "../allergies.mockData";
import { Buttons } from "../../../common-components/buttons/Buttons";

export type AllergyDraft = Omit<AllergyRecord, "status"> & {
  status: "Pending";
};

export function AddAllergyDialog({
  open,
  onClose,
  onSave,
}: {
  open: boolean;
  onClose: () => void;
  onSave: (allergy: AllergyDraft) => void;
}) {
  const [name, setName] = useState("");
  const [type, setType] = useState("");
  const [reaction, setReaction] = useState("");
  const [severity, setSeverity] = useState("");
  const [onset, setOnset] = useState("");
  const reset = () => {
    setName("");
    setType("");
    setReaction("");
    setSeverity("");
    setOnset("");
  };
  const close = () => {
    reset();
    onClose();
  };
  const save = () => {
    if (!name.trim() || !type || !severity) return;
    onSave({
      id: `allergy-${Date.now()}`,
      name: name.trim(),
      type,
      reaction: reaction.trim() || "Not specified",
      severity: severity as AllergyDraft["severity"],
      onset: onset || "—",
      recorded: new Date().toLocaleDateString("en-US"),
      addedBy: "You",
      status: "Pending",
    });
    reset();
  };
  return (
    <CommonDialog
      open={open}
      onClose={close}
      title="Add an allergy"
      maxWidth="sm"
      contentSx={{ pt: 2 }}
      actions={
        <>
          <Buttons
            onClick={close}
            variant="outlined"
            sx={{
              textTransform: "none",
              color: "#172B4D",
              borderColor: "#DCE3ED",
            }}
          >
            Cancel
          </Buttons>
          <Buttons
            onClick={save}
            disabled={!name.trim() || !type || !severity}
            variant="contained"
            sx={{ textTransform: "none", bgcolor: "#4267B2" }}
          >
            Save
          </Buttons>
        </>
      }
    >
      <Box sx={styles.notice}>
        Anything you add here goes to your care team to review before it becomes
        part of your record.
      </Box>
      <Box sx={styles.grid}>
        <Box sx={styles.field}>
          <Typography sx={styles.label}>
            Allergy <b style={{ color: "#D14343" }}>*</b>
          </Typography>
          <TextField
            select
            fullWidth
            size="small"
            value={name}
            onChange={(e) => setName(e.target.value)}
            sx={styles.control}
          >
            <MenuItem value="" disabled>
              Select
            </MenuItem>
            {allergyNameOptions.map((x) => (
              <MenuItem key={x} value={x}>
                {x}
              </MenuItem>
            ))}
          </TextField>
        </Box>
        <Box sx={styles.field}>
          <Typography sx={styles.label}>
            Allergy type <b style={{ color: "#D14343" }}>*</b>
          </Typography>
          <TextField
            select
            fullWidth
            size="small"
            value={type}
            onChange={(e) => setType(e.target.value)}
            sx={styles.control}
          >
            <MenuItem value="" disabled>
              Select
            </MenuItem>
            {allergyTypeOptions.map((x) => (
              <MenuItem key={x} value={x}>
                {x}
              </MenuItem>
            ))}
          </TextField>
        </Box>
        <Box sx={styles.field}>
          <Typography sx={styles.label}>Reaction</Typography>
          <TextField
            fullWidth
            size="small"
            value={reaction}
            onChange={(e) => setReaction(e.target.value)}
            placeholder="Rash, hives"
            sx={styles.control}
          />
        </Box>
        <Box sx={styles.field}>
          <Typography sx={styles.label}>
            Severity <b style={{ color: "#D14343" }}>*</b>
          </Typography>
          <TextField
            select
            fullWidth
            size="small"
            value={severity}
            onChange={(e) => setSeverity(e.target.value)}
            sx={styles.control}
          >
            <MenuItem value="" disabled>
              Select
            </MenuItem>
            {allergySeverityOptions.map((x) => (
              <MenuItem key={x} value={x}>
                {x}
              </MenuItem>
            ))}
          </TextField>
        </Box>
        <Box sx={{ ...styles.field, ...styles.full }}>
          <Typography sx={styles.label}>Onset date</Typography>
          <TextField
            fullWidth
            size="small"
            type="date"
            value={onset}
            onChange={(e) => setOnset(e.target.value)}
            sx={styles.control}
            slotProps={{ inputLabel: { shrink: true } }}
          />
        </Box>
      </Box>
    </CommonDialog>
  );
}
