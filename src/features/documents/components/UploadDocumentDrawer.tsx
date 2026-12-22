import { useState } from "react";
import { Box, FormControlLabel, Radio, Typography } from "@mui/material";
import { ChevronRight } from "lucide-react";
import { CommonDrawer } from "../../../common-components/CommonDrawer";
import { Buttons } from "../../../common-components/buttons/Buttons";
import { FileUploadTile } from "../../../common-components/FileUploadTile";
import { TextFields } from "../../../common-components/forms/TextFields";
import { documentsStyles as styles } from "../documents.styles";
import { uploadDocumentTypes as types } from "../documents.mockData";

type UploadType = (typeof types)[number];

export function UploadDocumentDrawer({
  open,
  onClose,
  onSave,
  initialType,
}: {
  open: boolean;
  onClose: () => void;
  onSave: (name: string, type: string) => void;
  initialType?: "coverage";
}) {
  const [selected, setSelected] = useState<UploadType | null>(
    initialType ? (types.find((item) => item.id === initialType) ?? null) : null,
  );
  const [coverageType, setCoverageType] = useState("Alberta Health card");

  const close = () => {
    setSelected(null);
    onClose();
  };

  const save = () => {
    if (!selected) return;
    onSave(
      selected.label,
      selected.id === "coverage" ? "Coverage" : "Patient document",
    );
    close();
  };

  return (
    <CommonDrawer
      open={open}
      onClose={close}
      title={selected ? `Upload ${selected.label.toLowerCase()}` : "Upload a document"}
      description={
        selected?.id === "coverage"
          ? "Pick the type, then add a photo of the front."
          : selected
            ? "Add a photo to your record."
            : "Photos stay in your record; only your care team can see them."
      }
      width={620}
      bodySx={{ p: 2.5 }}
      actions={
        selected ? (
          <>
            <Buttons variant="outlined" onClick={close}>
              Cancel
            </Buttons>
            <Buttons onClick={save}>Save</Buttons>
          </>
        ) : (
          <Buttons variant="outlined" onClick={close}>
            Cancel
          </Buttons>
        )
      }
    >
      {!selected ? (
        <>
          <Typography sx={{ mb: 2, color: "#40516A", fontSize: 14 }}>
            What would you like to add? A photo is enough; we read the details
            for you to check.
          </Typography>
          <Box sx={styles.uploadList}>
            {types.map((item) => {
              const Icon = item.icon;
              return (
                <Box
                  key={item.id}
                  component="button"
                  type="button"
                  sx={{ ...styles.uploadItem, width: "100%", textAlign: "left", bgcolor: "#fff" }}
                  onClick={() => setSelected(item)}
                >
                  <Box sx={styles.uploadIcon}>
                    <Icon size={17} />
                  </Box>
                  <Box sx={{ flex: 1 }}>
                    <Typography sx={styles.uploadText}>{item.label}</Typography>
                    <Typography sx={styles.uploadSub}>{item.detail}</Typography>
                  </Box>
                  <ChevronRight size={17} color="#64748B" />
                </Box>
              );
            })}
          </Box>
        </>
      ) : selected.id === "coverage" ? (
        <>
          <Typography sx={styles.uploadSectionLabel}>TYPE OF COVERAGE</Typography>
          <Box sx={styles.coverageOptions}>
            {[
              "Alberta Health card",
              "Out of province",
              "Third-party insurance",
              "NIHB (First Nations and Inuit)",
              "No coverage",
            ].map((label) => (
              <FormControlLabel
                key={label}
                control={
                  <Radio
                    size="small"
                    checked={coverageType === label}
                    onChange={() => setCoverageType(label)}
                  />
                }
                label={label}
                sx={{
                  ...styles.coverageOption,
                  borderColor: coverageType === label ? "#4267B2" : "#DCE4F0",
                  bgcolor: coverageType === label ? "#EDF6FF" : "#fff",
                }}
              />
            ))}
          </Box>
          <Box sx={styles.coverageForm}>
            <FileUploadTile
              label="Card — front"
              uploadText="Upload or take a photo"
              helperText="Attaches a sample for this demo"
              accept="image/*"
            />
            <FileUploadTile
              label="Card — back"
              uploadText="Upload or take a photo"
              helperText="Attaches a sample for this demo"
              accept="image/*"
            />
            <TextFields label="Personal health number" required size="small" sx={styles.uploadField} />
            <TextFields label="Name on card" size="small" sx={styles.uploadField} />
            <TextFields label="Date of birth" size="small" sx={styles.uploadField} />
          </Box>
        </>
      ) : (
        <>
          <Typography sx={{ fontSize: 12, fontWeight: 600, color: "#52627A", mb: 1 }}>
            {selected.label} — front
          </Typography>
          <FileUploadTile
            label={selected.label}
            uploadText="Upload or take a photo"
            helperText="Attaches a sample for this demo"
            accept="image/*,.pdf"
          />
          {selected.id === "id" && (
            <Box sx={styles.formGrid}>
              {["Type of ID", "ID number", "Name", "Date of birth", "Expires"].map(
                (label, index) => (
                  <Box key={label} sx={{ mt: 2 }}>
                    <TextFields
                      label={label}
                      required={index < 2}
                      size="small"
                      sx={styles.uploadField}
                    />
                  </Box>
                ),
              )}
            </Box>
          )}
          {selected.id === "meds" && (
            <Typography sx={{ mt: 2, color: "#40516A", fontSize: 13 }}>
              We read each medicine, the strength and how often you take it, and
              match it to your record.
            </Typography>
          )}
        </>
      )}
    </CommonDrawer>
  );
}
