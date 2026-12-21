import { useId, useState } from "react";
import { Box, Typography } from "@mui/material";
import UploadFileIcon from "@mui/icons-material/UploadFile";

interface FileUploadTileProps {
  label: string;
  uploadText?: string;
  accept?: string;
  onFileSelect?: (file: File | null) => void;
  helperText?: string;
  fileName?: string;
  dropzone?: boolean;
}

export function FileUploadTile({
  label,
  uploadText = "Upload file",
  accept = "image/*",
  onFileSelect,
  helperText,
  fileName,
  dropzone = false,
}: FileUploadTileProps) {
  const inputId = useId();
  const [internalFileName, setInternalFileName] = useState("");
  const [isDragging, setIsDragging] = useState(false);

  const handleFile = (file: File | null) => {
    if (!file) return;

    setInternalFileName(file.name);
    onFileSelect?.(file);
  };

  return (
    <Box sx={{ width: "100%" }}>
      <Typography
        variant="body2"
        sx={{
          mb: 0.5,
          fontWeight: 500,
          color: "text.primary",
        }}
      >
        {label}
      </Typography>

      <Box
        component="label"
        htmlFor={inputId}
        onDragOver={(event) => {
          event.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(event) => {
          event.preventDefault();
          setIsDragging(false);
          handleFile(event.dataTransfer.files[0] ?? null);
        }}
        sx={{
          minHeight: dropzone ? 132 : 56,
          px: dropzone ? 2 : 1.5,
          display: "flex",
          flexDirection: dropzone ? "column" : "row",
          alignItems: "center",
          justifyContent: dropzone ? "center" : "flex-start",
          gap: 1.5,
          border: "1px dashed",
          borderColor: isDragging ? "primary.main" : "#C9D7E8",
          borderRadius: 2,
          backgroundColor: isDragging ? "action.hover" : "#F8FAFC",
          cursor: "pointer",
          transition: "border-color 0.2s",

          "&:hover": {
            borderColor: "primary.main",
          },
        }}
      >
        <Box
          sx={{
            width: 32,
            height: 32,
            minWidth: 32,
            borderRadius: "50%",
            backgroundColor: "#EDF2F8",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <UploadFileIcon
            sx={{ fontSize: dropzone ? 20 : 17, color: "text.secondary" }}
          />
        </Box>

        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            justifyContent: "center",
            minWidth: 0,
            flex: 1,
            gap: 0.25,
          }}
        >
          <Typography
            sx={{
              fontSize: 12,
              fontWeight: 600,
              color: "#4168B5",
              lineHeight: 1.4,
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
              maxWidth: "100%",
            }}
          >
            {fileName !== undefined
              ? fileName || uploadText
              : internalFileName || uploadText}
          </Typography>

          {helperText && (
            <Typography
              sx={{
                fontSize: 12,
                fontWeight: 400,
                color: "#64748B",
                lineHeight: 1.4,
              }}
            >
              {helperText}
            </Typography>
          )}
        </Box>
        <input
          id={inputId}
          type="file"
          accept={accept}
          hidden
          onChange={(event) => {
            handleFile(event.target.files?.[0] ?? null);
            event.target.value = "";
          }}
        />
      </Box>
    </Box>
  );
}
