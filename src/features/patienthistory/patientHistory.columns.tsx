import { Box } from "@mui/material";
import { History, UserRound } from "lucide-react";
import type { TableColumn } from "../../common-components/ReusableTable";
import { StatusBadge } from "../../common-components/StatusBadge";
import type { HistoryRecord, HistoryTab } from "./patientHistory.types";
import { patientHistoryStyles as styles } from "./patientHistory.styles";
import { tabMeta } from "./patientHistory.mockData";
export const getHistoryColumns = (
  tab: HistoryTab,
): TableColumn<HistoryRecord>[] => {
  const [name, first, second, note] = tabMeta[tab].columns;
  return [
    {
      id: "name",
      label: name,
      width: tab === "family" ? "30%" : "27%",
      render: (row) => (
        <Box sx={styles.cell}>
          <Box sx={styles.icon}>
            {tab === "family" ? <UserRound size={14} /> : <History size={14} />}
          </Box>
          {row.name}
        </Box>
      ),
    },
    { id: "first", label: first, width: "12%" },
    { id: "second", label: second, width: "12%" },
    { id: "note", label: note, width: "32%" },
    {
      id: "status",
      label: "Status",
      width: "14%",
      render: (row) => (
        <StatusBadge
          status={row.status === "Approved" ? "approved" : "pending"}
          label={row.status}
          variant="outlined"
          dot
        />
      ),
    },
  ];
};
