import { useEffect, useState } from "react";
import { Box, MenuItem, Typography } from "@mui/material";
import { TextFields as TextField } from "../../../common-components/forms/TextFields";
import { CommonDialog } from "../../../common-components/ CommonDialog";
import { historyNameOptions, tabMeta } from "../patientHistory.mockData";
import type { HistoryRecord, HistoryTab } from "../patientHistory.types";
import { addHistoryDialogStyles as styles } from "../patientHistory.styles";
import { Buttons } from "../../../common-components/buttons/Buttons";
export function AddHistoryDialog({
  open,
  tab,
  onClose,
  onSave,
}: {
  open: boolean;
  tab: HistoryTab;
  onClose: () => void;
  onSave: (row: HistoryRecord) => void;
}) {
  const [name, setName] = useState("");
  const [first, setFirst] = useState("");
  const [second, setSecond] = useState("");
  const [note, setNote] = useState("");
  useEffect(() => {
    if (open) {
      setName("");
      setFirst("");
      setSecond("");
      setNote("");
    }
  }, [open, tab]);
  const submit = () => {
    if (!name.trim()) return;
    onSave({
      id: `${tab}-${Date.now()}`,
      name: name.trim(),
      first: first || "—",
      second: second || "—",
      note: note.trim() || "—",
      status: "Pending",
    });
  };
  const primaryLabel =
    tab === "conditions"
      ? "Condition name"
      : tab === "surgeries"
        ? "Surgery name"
        : tab === "past"
          ? "Condition or event"
          : "Problem";
  const firstLabel =
    tab === "conditions"
      ? "Onset date"
      : tab === "surgeries"
        ? "Date"
        : tab === "past"
          ? "From"
          : "Relative";
  const secondLabel =
    tab === "conditions"
      ? "Recorded date"
      : tab === "surgeries"
        ? "Recorded date"
        : tab === "past"
          ? "To"
          : "Onset age";
  const options = historyNameOptions[tab];
  const isFamily = tab === "family";
  const isDate = tab !== "family";
  return (
    <CommonDialog
      open={open}
      onClose={onClose}
      title={tabMeta[tab].add.replace(
        "Add to past history",
        "Add to past medical history",
      )}
      maxWidth="sm"
      paperSx={{ borderRadius: 3, p: 1 }}
      contentSx={{ pt: 2 }}
      actions={
        <>
          <Buttons
            onClick={onClose}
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
            onClick={submit}
            disabled={!name.trim()}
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
            {primaryLabel} <b style={{ color: "#D14343" }}>*</b>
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
            {options.map((item) => (
              <MenuItem key={item} value={item}>
                {item}
              </MenuItem>
            ))}
          </TextField>
        </Box>
        <Box sx={styles.field}>
          <Typography sx={styles.label}>{firstLabel}</Typography>
          {isFamily && tab === "family" ? (
            <TextField
              select
              fullWidth
              size="small"
              value={first}
              onChange={(e) => setFirst(e.target.value)}
              sx={styles.control}
            >
              <MenuItem value="">Select</MenuItem>
              {[
                "Mother",
                "Father",
                "Sister",
                "Brother",
                "Grandmother",
                "Grandfather",
                "Other",
              ].map((item) => (
                <MenuItem key={item} value={item}>
                  {item}
                </MenuItem>
              ))}
            </TextField>
          ) : (
            <TextField
              fullWidth
              size="small"
              type={isDate ? "date" : "text"}
              value={first}
              onChange={(e) => setFirst(e.target.value)}
              placeholder={isDate ? "MM / DD / YYYY" : ""}
              sx={styles.control}
              slotProps={{ inputLabel: { shrink: true } }}
            />
          )}
        </Box>
        <Box sx={styles.field}>
          <Typography sx={styles.label}>{secondLabel}</Typography>
          <TextField
            fullWidth
            size="small"
            type={isFamily ? "number" : "date"}
            value={second}
            onChange={(e) => setSecond(e.target.value)}
            placeholder={isFamily ? "" : "MM / DD / YYYY"}
            sx={styles.control}
            slotProps={{ inputLabel: { shrink: true } }}
          />
        </Box>
        <Box sx={styles.field}>
          <Typography sx={styles.label}>Note</Typography>
          <TextField
            fullWidth
            size="small"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            sx={styles.control}
          />
        </Box>
      </Box>
    </CommonDialog>
  );
}
