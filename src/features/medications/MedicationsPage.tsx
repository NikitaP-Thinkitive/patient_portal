import { useEffect, useMemo, useState } from "react";
import { Box, Snackbar, Typography } from "@mui/material";
import { useLocation, useNavigate } from "react-router-dom";
import { Clock3, Plus } from "lucide-react";
import { Card } from "../../common-components/forms/Card";
import { SearchBar } from "../../common-components/Seachbar";
import { ReusableTable } from "../../common-components/ReusableTable";
import { StatusTabs } from "../../common-components/StatusTabs";
import { AddMedicationDialog } from "./components/AddMedicationDialog";
import { ChoosePharmacyDialog } from "./components/ChoosePharmacyDialog";
import { PharmacyPanel } from "./components/PharmacyPanel";
import { RequestRepeatDrawer } from "./components/RequestRepeatDrawer";
import {
  getActiveMedicationColumns,
  pastMedicationColumns,
} from "./medications.columns";
import {
  activeMedicationData,
  pastMedicationData,
  pharmacyData,
} from "./medications.mockData";
import type { Medication, PastMedication, Pharmacy } from "./medications.types";
import { medicationStyles as styles } from "./medications.styles";
import { Buttons } from "../../common-components/buttons/Buttons";

type MedicationTab = "active" | "past" | "pharmacy";

export default function MedicationsPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const [tab, setTab] = useState<MedicationTab>("active");
  const [medications, setMedications] = useState(activeMedicationData);
  const [pastMedications] = useState<PastMedication[]>(pastMedicationData);
  const [pharmacy, setPharmacy] = useState<Pharmacy>(pharmacyData[0]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(13);
  const [addOpen, setAddOpen] = useState(false);
  const [repeatOpen, setRepeatOpen] = useState(false);
  const [selectedMedication, setSelectedMedication] =
    useState<Medication | null>(null);
  const [pharmacyOpen, setPharmacyOpen] = useState(false);
  const [toast, setToast] = useState("");
  useEffect(() => {
    if (location.pathname.includes("medications-refill")) {
      setTab("active");
      setSelectedMedication(
        activeMedicationData.find(
          (item) => item.repeats !== null && item.repeats > 0,
        ) ?? null,
      );
      setRepeatOpen(true);
    }
  }, [location.pathname]);
  const filteredActive = useMemo(
    () =>
      medications.filter((item) =>
        `${item.name} ${item.frequency} ${item.prescriber} ${item.status}`
          .toLowerCase()
          .includes(search.toLowerCase()),
      ),
    [medications, search],
  );
  const filteredPast = useMemo(
    () =>
      pastMedications.filter((item) =>
        `${item.name} ${item.reason}`
          .toLowerCase()
          .includes(search.toLowerCase()),
      ),
    [pastMedications, search],
  );
  const pendingCount = medications.filter(
    (item) => item.status === "Pending",
  ).length;
  const activePage = filteredActive.slice(
    page * rowsPerPage,
    (page + 1) * rowsPerPage,
  );
  const pastPage = filteredPast.slice(
    page * rowsPerPage,
    (page + 1) * rowsPerPage,
  );
  const switchTab = (value: string) => {
    setTab(value as MedicationTab);
    setSearch("");
    setPage(0);
  };
  const openRepeat = (medication: Medication) => {
    setSelectedMedication(medication);
    setRepeatOpen(true);
  };
  const saveMedication = (medication: Medication) => {
    setMedications((current) => [medication, ...current]);
    setAddOpen(false);
    setToast("Medication added and sent to your care team for review.");
  };
  const submitRepeat = () => {
    setRepeatOpen(false);
    setToast("Repeat request sent to your care team.");
  };
  return (
    <Box sx={styles.page}>
      <Typography sx={styles.heading}>Medications</Typography>
      <Card
        sx={styles.surface}
        contentSx={{
          p: 0,
          display: "flex",
          flexDirection: "column",
          flex: 1,
          minHeight: 0,
        }}
      >
        <Box sx={styles.toolbar}>
          <StatusTabs
            value={tab}
            onChange={switchTab}
            options={[
              { value: "active", label: "Active medications" },
              { value: "past", label: "Past medications" },
              { value: "pharmacy", label: "Pharmacy" },
            ]}
          />
          {tab !== "pharmacy" && (
            <Box sx={styles.search}>
              <SearchBar
                value={search}
                onChange={(value) => {
                  setSearch(value);
                  setPage(0);
                }}
                placeholder="Search medications"
                fullWidth
              />
            </Box>
          )}
          {tab === "active" && (
            <Buttons
              variant="contained"
              startIcon={<Plus size={16} />}
              onClick={() => setAddOpen(true)}
              sx={styles.addButton}
            >
              Add medication
            </Buttons>
          )}
        </Box>
        {tab === "active" && (
          <>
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
            <Box sx={styles.tableBox}>
              <ReusableTable
                title="Active medications"
                rows={activePage}
                totalCount={filteredActive.length}
                columns={getActiveMedicationColumns(openRepeat)}
                getRowId={(row) => row.id}
                page={page}
                rowsPerPage={rowsPerPage}
                onPageChange={setPage}
                onRowsPerPageChange={(value) => {
                  setRowsPerPage(value);
                  setPage(0);
                }}
                showSelection={false}
                recordLabel="medications"
                rowHeight={48}
                headerHeight={32}
                tableSx={styles.table}
                fillHeight
                emptyMessage="No medications found."
              />
            </Box>
          </>
        )}
        {tab === "past" && (
          <Box sx={styles.tableBox}>
            <ReusableTable
              title="Past medications"
              rows={pastPage}
              totalCount={filteredPast.length}
              columns={pastMedicationColumns}
              getRowId={(row) => row.id}
              page={page}
              rowsPerPage={rowsPerPage}
              onPageChange={setPage}
              onRowsPerPageChange={(value) => {
                setRowsPerPage(value);
                setPage(0);
              }}
              showSelection={false}
              recordLabel="medications"
              rowHeight={48}
              headerHeight={32}
              tableSx={styles.table}
              fillHeight
              emptyMessage="No past medications found."
            />
          </Box>
        )}
        {tab === "pharmacy" && (
          <Box sx={{ p: 1.5 }}>
            <PharmacyPanel
              pharmacy={pharmacy}
              onChange={() => setPharmacyOpen(true)}
            />
          </Box>
        )}
      </Card>
      <AddMedicationDialog
        open={addOpen}
        onClose={() => setAddOpen(false)}
        onSave={saveMedication}
      />
      <RequestRepeatDrawer
        open={repeatOpen}
        medication={selectedMedication}
        medications={medications}
        pharmacy={pharmacy}
        onClose={() => {
          setRepeatOpen(false);
          if (location.pathname.includes("medications-refill")) {
            navigate("/patient-portal/medications");
          }
        }}
        onSubmit={submitRepeat}
        onChangePharmacy={() => setPharmacyOpen(true)}
      />
      <ChoosePharmacyDialog
        open={pharmacyOpen}
        current={pharmacy}
        onClose={() => setPharmacyOpen(false)}
        onSave={(selected) => {
          setPharmacy(selected);
          setPharmacyOpen(false);
        }}
      />
      <Snackbar
        open={Boolean(toast)}
        autoHideDuration={3500}
        onClose={() => setToast("")}
        message={toast}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      />
    </Box>
  );
}
