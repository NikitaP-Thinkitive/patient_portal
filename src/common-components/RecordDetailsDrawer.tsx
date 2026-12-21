import type { ReactNode } from "react";
import { Box, Button, Drawer, IconButton, Typography } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

export interface RecordDetailsRow {
  label: string;
  value: ReactNode;
}

export interface RecordDetailsSection {
  title: string;
  rows: RecordDetailsRow[];
}

interface RecordDetailsDrawerProps {
  open: boolean;
  title: string;
  summaryTitle: string;
  summarySubtitle?: string;
  summaryBadge?: ReactNode;
  sections: RecordDetailsSection[];
  note?: string;
  editLabel: string;
  onClose: () => void;
  onEdit?: () => void;
}

export function RecordDetailsDrawer({
  open,
  title,
  summaryTitle,
  summarySubtitle,
  summaryBadge,
  sections,
  note,
  editLabel,
  onClose,
  onEdit,
}: RecordDetailsDrawerProps) {
  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      slotProps={{
        paper: {
          sx: {
            width: { xs: "100%", sm: 740 },
            maxWidth: "100%",
            display: "flex",
          },
        },
      }}
    >
      <Box
        sx={{
          height: 64,
          px: 2.5,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderBottom: "1px solid #EEF2F6",
          flexShrink: 0,
        }}
      >
        <Typography sx={{ fontSize: 18, fontWeight: 700, color: "#203653" }}>
          {title}
        </Typography>
        <IconButton aria-label={`Close ${title}`} onClick={onClose}>
          <CloseIcon />
        </IconButton>
      </Box>
      <Box sx={{ p: 2.5, flex: 1, overflowY: "auto" }}>
        <Box
          sx={{
            p: 2,
            bgcolor: "#F8FAFC",
            border: "1px solid #DCE4EF",
            borderRadius: 1.5,
            mb: 2.5,
            display: "flex",
            justifyContent: "space-between",
            gap: 2,
            alignItems: "flex-start",
          }}
        >
          <Box sx={{ minWidth: 0 }}>
            <Typography
              sx={{ fontSize: 16, fontWeight: 700, color: "#203653" }}
            >
              {summaryTitle}
            </Typography>
            {summarySubtitle && (
              <Typography sx={{ fontSize: 13, color: "#475569", mt: 0.25 }}>
                {summarySubtitle}
              </Typography>
            )}
          </Box>
          {summaryBadge}
        </Box>

        {sections.map((section) => (
          <Box key={section.title} sx={{ mb: 2.5 }}>
            <Typography
              sx={{ fontSize: 14, fontWeight: 700, mb: 0.75, color: "#203653" }}
            >
              {section.title}
            </Typography>
            <Box
              sx={{
                border: "1px solid #DCE4EF",
                borderRadius: 1.5,
                overflow: "hidden",
              }}
            >
              {section.rows.map((row, index) => (
                <Box
                  key={`${row.label}-${index}`}
                  sx={{
                    display: "grid",
                    gridTemplateColumns:
                      "minmax(150px, 1fr) minmax(120px, 2fr)",
                    alignItems: "center",
                    gap: 1,
                    minHeight: 43,
                    px: 1.5,
                    borderBottom:
                      index < section.rows.length - 1 ? "1px solid #EEF2F6" : 0,
                  }}
                >
                  <Typography sx={{ fontSize: 13, color: "#475569" }}>
                    {row.label}
                  </Typography>
                  <Box sx={{ fontSize: 13, fontWeight: 600, color: "#203653" }}>
                    {row.value || "—"}
                  </Box>
                </Box>
              ))}
            </Box>
          </Box>
        ))}

        {note !== undefined && (
          <>
            <Typography
              sx={{ fontSize: 14, fontWeight: 700, mb: 0.75, color: "#203653" }}
            >
              Note
            </Typography>
            <Box
              sx={{
                p: 1.5,
                border: "1px solid #DCE4EF",
                borderRadius: 1.5,
                fontSize: 13,
                color: "#203653",
              }}
            >
              {note || "—"}
            </Box>
          </>
        )}
      </Box>
      <Box
        sx={{
          p: 1.5,
          display: "flex",
          justifyContent: "flex-end",
          gap: 1,
          bgcolor: "#F8FAFC",
          borderTop: "1px solid #EEF2F6",
          flexShrink: 0,
        }}
      >
        <Button
          variant="outlined"
          onClick={onClose}
          sx={{ textTransform: "none", fontWeight: 600 }}
        >
          Cancel
        </Button>
        {onEdit && (
          <Button
            variant="contained"
            onClick={onEdit}
            sx={{ textTransform: "none", fontWeight: 600 }}
          >
            {editLabel}
          </Button>
        )}
      </Box>
    </Drawer>
  );
}
