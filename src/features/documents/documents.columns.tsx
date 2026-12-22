import { Box, IconButton } from "@mui/material";
import { Download, Eye, FileText } from "lucide-react";
import type { TableColumn } from "../../common-components/ReusableTable";
import { StatusBadge } from "../../common-components/StatusBadge";
import type { DocumentRecord } from "./documents.types";
import { documentsStyles as styles } from "./documents.styles";
export const getDocumentColumns = (
  openDocument: (row: DocumentRecord) => void,
): TableColumn<DocumentRecord>[] => [
  {
    id: "name",
    label: "Document",
    width: "36%",
    render: (row) => (
      <Box sx={styles.documentCell}>
        <Box sx={styles.icon}>
          <FileText size={16} />
        </Box>
        {row.name}
      </Box>
    ),
  },
  { id: "type", label: "Type", width: "13%" },
  { id: "category", label: "Category", width: "13%" },
  { id: "received", label: "Received", width: "11%" },
  {
    id: "addedBy",
    label: "Added by",
    width: "13%",
    render: (row) => (
      <StatusBadge
        status={row.addedBy === "You" ? "completed" : "inactive"}
        label={row.addedBy}
        variant="outlined"
        dot
      />
    ),
  },
  {
    id: "actions",
    label: "",
    width: "14%",
    align: "right",
    render: (row) =>
      row.addedBy === "You" ? (
        "On file"
      ) : (
        <Box sx={styles.actionGroup}>
          <IconButton
            aria-label={`View ${row.name}`}
            sx={styles.action}
            onClick={() => openDocument(row)}
          >
            <Eye size={18} />
          </IconButton>
          <IconButton
            aria-label={`Download ${row.name}`}
            sx={styles.action}
            onClick={() => openDocument(row)}
          >
            <Download size={18} />
          </IconButton>
        </Box>
      ),
  },
];
