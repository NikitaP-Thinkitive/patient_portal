import { Box, Typography } from "@mui/material";
import type { TableColumn } from "../../common-components/ReusableTable";
import { StatusBadge } from "../../common-components/StatusBadge";
import type { LabResult } from "./orders.types";
import { ordersStyles as styles } from "./orders.styles";
import { ResultRangeBar } from "./components/ResultRangeBar";

export const orderResultColumns: TableColumn<LabResult>[] = [
  {
    id: "name",
    label: "Test",
    width: "34%",
    render: (row) => (
      <Box>
        <Typography sx={styles.testName}>{row.name}</Typography>
        <Typography sx={styles.testDetail}>{row.detail}</Typography>
      </Box>
    ),
  },
  {
    id: "value",
    label: "Your result",
    width: "19%",
    render: (row) => (
      <Typography sx={{ fontSize: 13 }}>
        <b>{row.value}</b> {row.unit}
      </Typography>
    ),
  },
  {
    id: "range",
    label: "Where it falls",
    width: "29%",
    render: (row) => <ResultRangeBar result={row} />,
  },
  {
    id: "status",
    label: "Status",
    width: "18%",
    render: () => (
      <StatusBadge status="approved" label="Normal" variant="outlined" dot />
    ),
  },
];
