import { useState, type ReactNode } from "react";
import { Box, MenuItem, Typography } from "@mui/material";
import { TextFields as TextField } from "../../../common-components/forms/TextFields";
import { CommonDialog } from "../../../common-components/ CommonDialog";
import { FileUploadTile } from "../../../common-components/FileUploadTile";
import type { Medication } from "../medications.types";
import { medicationDialogStyles as styles } from "./medicationDialogs.styles";
import { medicationNameOptions } from "../medications.mockData";
import { Buttons } from "../../../common-components/buttons/Buttons";

export function AddMedicationDialog({
  open,
  onClose,
  onSave,
}: {
  open: boolean;
  onClose: () => void;
  onSave: (medication: Medication) => void;
}) {
  const [mode, setMode] = useState<"type" | "photo">("type");
  const [medicine, setMedicine] = useState("");
  const [sig, setSig] = useState("One tablet once daily");
  const [started, setStarted] = useState("");
  const [ended, setEnded] = useState("");
  const [diagnosis, setDiagnosis] = useState("");
  const [status, setStatus] = useState("Pending");
  const [fileName, setFileName] = useState("");
  const reset = () => {
    setMode("type");
    setMedicine("");
    setSig("One tablet once daily");
    setStarted("");
    setEnded("");
    setDiagnosis("");
    setStatus("Pending");
    setFileName("");
  };
  const close = () => {
    reset();
    onClose();
  };
  const save = () => {
    const medName =
      mode === "type" ? medicine : fileName ? "Medication list photo" : "";
    if (!medName) return;
    onSave({
      id: `med-${Date.now()}`,
      name: medName,
      frequency: sig || "As directed",
      started: started || new Date().toLocaleDateString("en-US"),
      prescriber: "Self-reported",
      repeats: null,
      status: status as Medication["status"],
    });
    reset();
  };
  return (
    <CommonDialog
      open={open}
      onClose={close}
      title="Add a medication"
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
            disabled={mode === "type" ? !medicine : !fileName}
            variant="contained"
            sx={{ textTransform: "none", bgcolor: "#4267B2" }}
          >
            Save
          </Buttons>
        </>
      }
    >
      <Box sx={styles.tabs}>
        <Buttons
          onClick={() => setMode("type")}
          sx={mode === "type" ? styles.activeTab : styles.inactiveTab}
        >
          Type it in
        </Buttons>
        <Buttons
          onClick={() => setMode("photo")}
          sx={mode === "photo" ? styles.activeTab : styles.inactiveTab}
        >
          Upload a photo
        </Buttons>
      </Box>
      {mode === "type" ? (
        <Box sx={styles.grid}>
          <Field label="Medicine *">
            <TextField
              select
              fullWidth
              size="small"
              value={medicine}
              onChange={(e) => setMedicine(e.target.value)}
              sx={styles.field}
            >
              <MenuItem value="" disabled>
                Select
              </MenuItem>
              {medicationNameOptions.map((x) => (
                <MenuItem key={x} value={x}>
                  {x}
                </MenuItem>
              ))}
            </TextField>
          </Field>
          <Field label="Sig">
            <TextField
              fullWidth
              size="small"
              value={sig}
              onChange={(e) => setSig(e.target.value)}
              sx={styles.field}
            />
          </Field>
          <Field label="Start date">
            <TextField
              fullWidth
              type="date"
              size="small"
              value={started}
              onChange={(e) => setStarted(e.target.value)}
              sx={styles.field}
              slotProps={{ inputLabel: { shrink: true } }}
            />
          </Field>
          <Field label="End date">
            <TextField
              fullWidth
              type="date"
              size="small"
              value={ended}
              onChange={(e) => setEnded(e.target.value)}
              sx={styles.field}
              slotProps={{ inputLabel: { shrink: true } }}
            />
          </Field>
          <Field label="Diagnosis code">
            <TextField
              fullWidth
              size="small"
              value={diagnosis}
              onChange={(e) => setDiagnosis(e.target.value)}
              sx={styles.field}
            />
          </Field>
          <Field label="Status">
            <TextField
              select
              fullWidth
              size="small"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              sx={styles.field}
            >
              <MenuItem value="Pending">Pending review</MenuItem>
              <MenuItem value="Approved">Approved</MenuItem>
            </TextField>
          </Field>
        </Box>
      ) : (
        <>
          <Typography sx={{ mb: 1.5, color: "#52627A", fontSize: 13 }}>
            No need to spell the names. Take a photo of your medication list, a
            prescription label or the box, and we’ll read it for you to check.
          </Typography>
          <FileUploadTile
            label="Photo of your medicines"
            uploadText="Upload or take a photo"
            helperText="Attaches a sample for this demo"
            accept="image/*"
            onFileSelect={(file) => setFileName(file?.name ?? "")}
            fileName={fileName}
          />
        </>
      )}
    </CommonDialog>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <Box sx={{ minWidth: 0 }}>
      <Typography sx={styles.label}>{label}</Typography>
      {children}
    </Box>
  );
}
