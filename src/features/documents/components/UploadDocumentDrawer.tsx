import { useState } from "react";
import { Box, Button, Typography } from "@mui/material";
import { ChevronRight } from "lucide-react";
import { CommonDrawer } from "../../../common-components/CommonDrawer";
import { FileUploadTile } from "../../../common-components/FileUploadTile";
import { TextFields } from "../../../common-components/forms/TextFields";
import { documentsStyles as styles } from "../documents.styles";
import { uploadDocumentTypes as types } from "../documents.mockData";
export function UploadDocumentDrawer({
  open,
  onClose,
  onSave,
}: {
  open: boolean;
  onClose: () => void;
  onSave: (name: string, type: string) => void;
}) {
  const [selected, setSelected] = useState<(typeof types)[number] | null>(null);
  const close = () => {
    setSelected(null);
    onClose();
  };
  const save = () => {
    if (selected) {
      onSave(
        selected.label,
        selected.label === "Coverage card" ? "Coverage" : "Patient document",
      );
      close();
    }
  };
  return (
    <CommonDrawer
      open={open}
      onClose={close}
      title={
        selected
          ? `Upload ${selected.label.toLowerCase()}`
          : "Upload a document"
      }
      description={
        selected
          ? "Add a photo to your record."
          : "Photos stay in your record; only your care team can see them."
      }
      width={620}
      bodySx={{ p: 2.5 }}
      actions={
        selected ? (
          <>
            <Button
              onClick={close}
              variant="outlined"
              sx={{ textTransform: "none" }}
            >
              Cancel
            </Button>
            <Button
              onClick={save}
              variant="contained"
              sx={{ textTransform: "none", bgcolor: "#4267B2" }}
            >
              Save
            </Button>
          </>
        ) : (
          <Button
            onClick={close}
            variant="outlined"
            sx={{ textTransform: "none" }}
          >
            Cancel
          </Button>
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
                  sx={styles.uploadItem}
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
      ) : (
        <>
          <Typography
            sx={{ fontSize: 12, fontWeight: 600, color: "#52627A", mb: 1 }}
          >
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
              {[
                "Type of ID",
                "ID number",
                "Name",
                "Date of birth",
                "Expires",
              ].map((label, index) => (
                <Box key={label} sx={{ mt: 2 }}>
                  <TextFields label={label} required={index < 2} size="small" />
                </Box>
              ))}
            </Box>
          )}
          {selected.id === "coverage" && (
            <Box sx={{ mt: 2 }}>
              <Typography
                sx={{ fontSize: 12, fontWeight: 600, color: "#52627A" }}
              >
                Type of coverage
              </Typography>
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mt: 1 }}>
                {[
                  "Alberta Health card",
                  "Out of province",
                  "Third-party insurance",
                  "NIHB (First Nations and Inuit)",
                  "No coverage",
                ].map((label) => (
                  <Button
                    key={label}
                    variant="outlined"
                    sx={{ textTransform: "none" }}
                  >
                    {label}
                  </Button>
                ))}
              </Box>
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
