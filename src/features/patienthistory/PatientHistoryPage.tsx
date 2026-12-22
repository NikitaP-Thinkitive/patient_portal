import { useMemo, useState } from "react";
import { Box, Typography } from "@mui/material";
import { Clock3, Plus } from "lucide-react";
import { Card } from "../../common-components/forms/Card";
import { StatusTabs } from "../../common-components/StatusTabs";
import { SearchBar } from "../../common-components/Seachbar";
import { ReusableTable } from "../../common-components/ReusableTable";
import { AddHistoryDialog } from "./components/AddHistoryDialog";
import { getHistoryColumns } from "./patientHistory.columns";
import { initialHistory, tabMeta } from "./patientHistory.mockData";
import type { HistoryRecord, HistoryTab } from "./patientHistory.types";
import { patientHistoryStyles as styles } from "./patientHistory.styles";
import { Buttons } from "../../common-components/buttons/Buttons";

export default function PatientHistoryPage() {
  const [tab, setTab] = useState<HistoryTab>("conditions");
  const [records, setRecords] = useState(initialHistory);
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(13);
  const tabs: HistoryTab[] = ["conditions", "surgeries", "past", "family"];
  const current = records[tab];
  const filtered = useMemo(
    () =>
      current.filter((row) =>
        [row.name, row.first, row.second, row.note, row.status]
          .join(" ")
          .toLowerCase()
          .includes(search.trim().toLowerCase()),
      ),
    [current, search],
  );
  const pending = current.filter((row) => row.status === "Pending").length;
  const addRecord = (row: HistoryRecord) => {
    setRecords((prev) => ({ ...prev, [tab]: [...prev[tab], row] }));
    setOpen(false);
    setSearch("");
    setPage(0);
  };
  return (
    <Box sx={styles.page}>
      <Typography sx={styles.heading}>Patient History</Typography>
      <Box sx={styles.tabs}>
        <StatusTabs
          value={tab}
          onChange={(value) => {
            setTab(value as HistoryTab);
            setSearch("");
            setPage(0);
          }}
          options={tabs.map((key) => ({
            value: key,
            label: tabMeta[key].label,
            count: records[key].length,
          }))}
        />
      </Box>
      <Card
        sx={styles.card}
        contentSx={{
          p: 0,
          display: "flex",
          flexDirection: "column",
          flex: 1,
          minHeight: 0,
        }}
      >
        <Box sx={styles.toolbar}>
          <SearchBar
            value={search}
            onChange={(value) => {
              setSearch(value);
              setPage(0);
            }}
            placeholder={tabMeta[tab].search}
          />
          <Buttons
            variant="contained"
            startIcon={<Plus size={16} />}
            onClick={() => setOpen(true)}
            sx={styles.addButton}
          >
            {tabMeta[tab].add}
          </Buttons>
        </Box>
        {pending > 0 && (
          <Box sx={styles.notice}>
            <Clock3 size={16} />
            <b>
              {pending} {pending === 1 ? "item is" : "items are"} waiting for
              your care team to review.
            </b>
            <Box component="span" sx={{ color: "#40516A" }}>
              Until they accept it, it is not part of your medical record.
            </Box>
          </Box>
        )}
        <Box sx={{ flex: 1, minHeight: 0 }}>
          <ReusableTable
            title="Patient history"
            rows={filtered.slice(page * rowsPerPage, (page + 1) * rowsPerPage)}
            totalCount={filtered.length}
            columns={getHistoryColumns(tab)}
            getRowId={(row) => row.id}
            page={page}
            rowsPerPage={rowsPerPage}
            onPageChange={setPage}
            onRowsPerPageChange={(value) => {
              setRowsPerPage(value);
              setPage(0);
            }}
            showSelection={false}
            recordLabel="records"
            rowHeight={48}
            headerHeight={32}
            tableSx={styles.table}
            containerSx={{ borderRadius: 0 }}
            fillHeight
            emptyMessage="No history records found."
          />
        </Box>
      </Card>
      <AddHistoryDialog
        open={open}
        tab={tab}
        onClose={() => setOpen(false)}
        onSave={addRecord}
      />
    </Box>
  );
}
