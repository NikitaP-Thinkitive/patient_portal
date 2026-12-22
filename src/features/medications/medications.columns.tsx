import { Box } from "@mui/material";
import { Pill } from "lucide-react";
import type { TableColumn } from "../../common-components/ReusableTable";
import { StatusBadge } from "../../common-components/StatusBadge";
import type { Medication, PastMedication } from "./medications.types";
import { medicationColumnStyles as styles } from "./medications.columns.styles";
import { Buttons } from "../../common-components/buttons/Buttons";

export const getActiveMedicationColumns = (
  onRequestRepeat: (medication: Medication) => void,
): TableColumn<Medication>[] => [
  {
    id: "name",
    label: "Medication",
    width: "22%",
    render: (row) => (
      <Box sx={styles.name}>
        <Box sx={styles.icon}>
          <Pill size={15} />
        </Box>
        {row.name}
      </Box>
    ),
  },
  { id: "frequency", label: "How often", width: "12%" },
  { id: "started", label: "Started", width: "12%" },
  { id: "prescriber", label: "Prescriber", width: "16%" },
  {
    id: "repeats",
    label: "Repeats",
    width: "9%",
    render: (row) => (row.repeats === null ? "—" : `${row.repeats} left`),
  },
  {
    id: "status",
    label: "Status",
    width: "13%",
    render: (row) => (
      <StatusBadge
        status={
          row.status === "Approved"
            ? "approved"
            : row.status === "Pending"
              ? "pending"
              : "rejected"
        }
        label={row.status}
        variant="outlined"
        dot
      />
    ),
  },
  {
    id: "action",
    label: "Action",
    width: "12%",
    render: (row) =>
      row.repeats ? (
        <Buttons onClick={() => onRequestRepeat(row)} sx={styles.action}>
          Request repeat
        </Buttons>
      ) : (
        "—"
      ),
  },
];

export const pastMedicationColumns: TableColumn<PastMedication>[] = [
  {
    id: "name",
    label: "Medication",
    width: "28%",
    render: (row) => (
      <Box sx={styles.name}>
        <Box sx={styles.icon}>
          <Pill size={15} />
        </Box>
        {row.name}
      </Box>
    ),
  },
  { id: "started", label: "Started", width: "14%" },
  { id: "ended", label: "Ended", width: "14%" },
  { id: "reason", label: "Why it stopped", width: "44%" },
];
