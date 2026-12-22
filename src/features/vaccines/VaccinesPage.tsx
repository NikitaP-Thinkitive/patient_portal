import { Box, Typography } from "@mui/material";
import { Card } from "../../common-components/forms/Card";
import { ReusableTable } from "../../common-components/ReusableTable";
import { vaccineRecords } from "./vaccines.mockData";
import { vaccineColumns } from "./vaccines.columns";
import { vaccineStyles as styles } from "./vaccines.styles";
export default function VaccinesPage() {
  return (
    <Box sx={styles.page}>
      <Typography sx={styles.heading}>Vaccines</Typography>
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
        <Box sx={{ flex: 1, minHeight: 0 }}>
          <ReusableTable
            title="Vaccines"
            rows={vaccineRecords}
            totalCount={vaccineRecords.length}
            columns={vaccineColumns}
            getRowId={(row) => row.id}
            page={0}
            rowsPerPage={13}
            onPageChange={() => undefined}
            onRowsPerPageChange={() => undefined}
            showSelection={false}
            recordLabel="vaccines"
            rowHeight={48}
            headerHeight={32}
            tableSx={styles.table}
            containerSx={{ borderRadius: 0 }}
            fillHeight
            emptyMessage="No vaccine records found."
          />
        </Box>
      </Card>
    </Box>
  );
}
