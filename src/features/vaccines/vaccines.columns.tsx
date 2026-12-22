import { Box } from "@mui/material";
import { Syringe } from "lucide-react";
import type { TableColumn } from "../../common-components/ReusableTable";
import { StatusBadge } from "../../common-components/StatusBadge";
import type { VaccineRecord } from "./vaccines.types";
import { vaccineStyles as styles } from "./vaccines.styles";
export const vaccineColumns: TableColumn<VaccineRecord>[] = [
  {
    id: "vaccine",
    label: "Vaccine",
    width: "35%",
    render: (row) => (
      <Box sx={styles.vaccineCell}>
        <Box sx={styles.icon}>
          <Syringe size={15} />
        </Box>
        {row.vaccine}
      </Box>
    ),
  },
  { id: "given", label: "Given", width: "12%" },
  { id: "dose", label: "Dose", width: "9%" },
  { id: "where", label: "Where", width: "31%" },
  {
    id: "nextDue",
    label: "Next due",
    width: "13%",
    render: (row) =>
      row.dueNow ? (
        <StatusBadge status="pending" label="Due now" variant="outlined" dot />
      ) : (
        row.nextDue
      ),
  },
];
