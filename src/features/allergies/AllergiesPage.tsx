import { useMemo, useState } from "react";
import { Box, Typography } from "@mui/material";
import { Clock3, Plus } from "lucide-react";
import { Card } from "../../common-components/forms/Card";
import { SearchBar } from "../../common-components/Seachbar";
import { ReusableTable } from "../../common-components/ReusableTable";
import {
  AddAllergyDialog,
  type AllergyDraft,
} from "./components/AddAllergyDialog";
import { allergyColumns } from "./allergies.columns";
import type { AllergyRecord } from "./allergies.types";
import { initialAllergies } from "./allergies.mockData";
import { allergyStyles as styles } from "./allergies.styles";
import { Buttons } from "../../common-components/buttons/Buttons";

export default function AllergiesPage() {
  const [allergies, setAllergies] = useState<AllergyRecord[]>(initialAllergies);
  const [search, setSearch] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(13);
  const pendingCount = allergies.filter(
    (item) => item.status === "Pending",
  ).length;
  const filteredRows = useMemo(
    () =>
      allergies.filter((item) =>
        [
          item.name,
          item.type,
          item.reaction,
          item.severity,
          item.status,
          item.addedBy,
        ]
          .join(" ")
          .toLowerCase()
          .includes(search.trim().toLowerCase()),
      ),
    [allergies, search],
  );
  const pageRows = filteredRows.slice(
    page * rowsPerPage,
    (page + 1) * rowsPerPage,
  );
  const addAllergy = (allergy: AllergyDraft) => {
    setAllergies((previous) => [allergy, ...previous]);
    setSearch("");
    setPage(0);
    setDialogOpen(false);
  };
  return (
    <Box sx={styles.page}>
      <Typography sx={styles.heading}>Allergies</Typography>
      <Card
        sx={styles.tableCard}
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
            placeholder="Search allergies"
          />
          <Buttons
            variant="contained"
            startIcon={<Plus size={16} />}
            onClick={() => setDialogOpen(true)}
            sx={styles.addButton}
          >
            Add allergy
          </Buttons>
        </Box>
        {pendingCount > 0 && (
          <Box sx={styles.notice}>
            <Clock3 size={16} />
            <b>
              {pendingCount} {pendingCount === 1 ? "item is" : "items are"}{" "}
              waiting for your care team to review.
            </b>
            <Box component="span" sx={{ color: "#40516A" }}>
              Until they accept it, it is not part of your medical record.
            </Box>
          </Box>
        )}
        <Box sx={{ flex: 1, minHeight: 0 }}>
          <ReusableTable
            title="Patient allergies"
            rows={pageRows}
            totalCount={filteredRows.length}
            columns={allergyColumns}
            getRowId={(row) => row.id}
            page={page}
            rowsPerPage={rowsPerPage}
            onPageChange={setPage}
            onRowsPerPageChange={(value) => {
              setRowsPerPage(value);
              setPage(0);
            }}
            showSelection={false}
            recordLabel="allergies"
            rowHeight={48}
            headerHeight={32}
            tableSx={styles.table}
            containerSx={{ borderRadius: 0 }}
            fillHeight
            emptyMessage="No allergies found."
          />
        </Box>
      </Card>
      <AddAllergyDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        onSave={addAllergy}
      />
    </Box>
  );
}
