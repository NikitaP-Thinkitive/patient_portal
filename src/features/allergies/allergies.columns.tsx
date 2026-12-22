import { Box } from "@mui/material";
import { AlertTriangle } from "lucide-react";
import type { TableColumn } from "../../common-components/ReusableTable";
import { StatusBadge } from "../../common-components/StatusBadge";
import type { AllergyRecord } from "./allergies.types";
import { allergyColumnStyles as styles } from "./allergies.columns.styles";

const statusType: Record<
  AllergyRecord["status"],
  "approved" | "pending" | "rejected"
> = { Approved: "approved", Pending: "pending", Denied: "rejected" };
const severityType: Record<
  AllergyRecord["severity"],
  "overdue" | "pending" | "inactive"
> = { Severe: "overdue", Moderate: "pending", Mild: "inactive" };

export const allergyColumns: TableColumn<AllergyRecord>[] = [
  {
    id: "name",
    label: "Allergy",
    width: "14%",
    render: (row) => (
      <Box sx={styles.allergy}>
        <Box sx={styles.icon}>
          <AlertTriangle size={15} />
        </Box>
        {row.name}
      </Box>
    ),
  },
  { id: "type", label: "Type", width: "10%" },
  { id: "reaction", label: "Reaction", width: "15%" },
  {
    id: "severity",
    label: "Severity",
    width: "10%",
    render: (row) => (
      <StatusBadge
        status={severityType[row.severity]}
        label={row.severity}
        variant="outlined"
        dot
      />
    ),
  },
  { id: "onset", label: "Onset", width: "10%" },
  { id: "recorded", label: "Recorded", width: "10%" },
  { id: "addedBy", label: "Added by", width: "14%" },
  {
    id: "status",
    label: "Status",
    width: "10%",
    render: (row) => (
      <StatusBadge
        status={statusType[row.status]}
        label={row.status}
        variant="outlined"
        dot
      />
    ),
  },
];
