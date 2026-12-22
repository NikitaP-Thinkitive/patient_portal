import { useMemo, useState } from "react";
import { Box, Typography } from "@mui/material";
import { Plus } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { Card } from "../../common-components/forms/Card";
import { SearchBar } from "../../common-components/Seachbar";
import { ReusableTable } from "../../common-components/ReusableTable";
import { documentsData } from "./documents.mockData";
import type { DocumentRecord } from "./documents.types";
import { getDocumentColumns } from "./documents.columns";
import { UploadDocumentDrawer } from "./components/UploadDocumentDrawer";
import { documentsStyles as styles } from "./documents.styles";
import { Buttons } from "../../common-components/buttons/Buttons";
export default function DocumentsPage() {
  const [documents, setDocuments] = useState(documentsData);
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const coverageUploadRoute =
    location.pathname === "/patient-portal/documents-upload-card";
  const filtered = useMemo(
    () =>
      documents.filter((row) =>
        [row.name, row.type, row.category, row.received, row.addedBy]
          .join(" ")
          .toLowerCase()
          .includes(search.trim().toLowerCase()),
      ),
    [documents, search],
  );
  const openDocument = (row: DocumentRecord) => {
    if (row.destination) {
      const [path, query] = row.destination.split("?");
      navigate(path, { state: query ? { tab: "past" } : undefined });
      return;
    }
    navigate("/patient-portal/documents/view", { state: { document: row } });
  };
  const columns = useMemo(() => getDocumentColumns(openDocument), [documents]);
  const addDocument = (name: string, type: string) =>
    setDocuments((previous) => [
      {
        id: `document-${Date.now()}`,
        name,
        type,
        category: type === "Coverage" ? "Administrative" : "Medical record",
        received: new Date().toLocaleDateString("en-US"),
        addedBy: "You",
      },
      ...previous,
    ]);
  return (
    <Box sx={styles.page}>
      <Typography sx={styles.heading}>Documents</Typography>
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
            onChange={setSearch}
            placeholder="Search documents"
          />
          <Buttons
            variant="contained"
            startIcon={<Plus size={16} />}
            onClick={() => setOpen(true)}
            sx={styles.addButton}
          >
            Upload document
          </Buttons>
        </Box>
        <Box sx={{ flex: 1, minHeight: 0 }}>
          <ReusableTable
            title="Documents"
            rows={filtered}
            totalCount={filtered.length}
            columns={columns}
            getRowId={(row) => row.id}
            page={0}
            rowsPerPage={13}
            onPageChange={() => undefined}
            onRowsPerPageChange={() => undefined}
            showSelection={false}
            recordLabel="documents"
            rowHeight={56}
            headerHeight={32}
            tableSx={styles.table}
            containerSx={{ borderRadius: 0 }}
            fillHeight
            emptyMessage="No documents found."
          />
        </Box>
      </Card>
      <UploadDocumentDrawer
        open={open || coverageUploadRoute}
        initialType={coverageUploadRoute ? "coverage" : undefined}
        onClose={() => {
          setOpen(false);
          if (coverageUploadRoute) navigate("/patient-portal/documents");
        }}
        onSave={addDocument}
      />
    </Box>
  );
}
