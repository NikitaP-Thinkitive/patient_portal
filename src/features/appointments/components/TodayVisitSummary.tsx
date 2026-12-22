import { Box, Typography } from "@mui/material";
import { Clock3 } from "lucide-react";
import { Card } from "../../../common-components/forms/Card";
import { StatusBadge } from "../../../common-components/StatusBadge";
import { todayVisitStyles as styles } from "./style.styles";
import { visitFlowMock as visit } from "../appointments.mockData";

export function TodayVisitSummary({ arrived }: { arrived: boolean }) {
  return (
    <Card
      sx={styles.card}
      contentSx={{ p: 0 }}
      title={<Box sx={styles.header}>Today’s visit</Box>}
    >
      <Box sx={styles.body}>
        <Typography sx={{ color: "#60718A", fontSize: 12 }}>Status</Typography>
        <Box sx={styles.status}>
          <StatusBadge
            status={arrived ? "active" : "completed"}
            label={arrived ? "Arrived" : "Confirmed"}
            variant="outlined"
            dot
          />
        </Box>
        <dl>
          <dt>Visit</dt>
          <dd>
            <b>{visit.visit}</b>
          </dd>
          <dt>When</dt>
          <dd>{visit.visitTime}</dd>
          <dt>Provider</dt>
          <dd>{visit.provider}</dd>
          <dt>Where</dt>
          <dd>{visit.clinic}</dd>
        </dl>
        {!arrived && (
          <Box sx={styles.note}>
            <Clock3 size={16} />
            Please arrive by {visit.arriveBy}.
          </Box>
        )}
      </Box>
    </Card>
  );
}
