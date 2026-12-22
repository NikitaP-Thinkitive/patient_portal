import { Box, Typography } from "@mui/material";
import { CheckCircle2, RefreshCw } from "lucide-react";
import { Card } from "../../../common-components/forms/Card";
import { roomStyles as styles } from "./style.styles";
import { visitFlowMock as visit } from "../appointments.mockData";
import { Buttons } from "../../../common-components/buttons/Buttons";

export function CheckInRoom() {
  return (
    <Card
      sx={styles.card}
      contentSx={{ p: 0 }}
      title={<Box sx={styles.header}>You’re here</Box>}
    >
      <Box sx={styles.body}>
        <Box sx={styles.arrived}>
          <Box sx={styles.check}>
            <CheckCircle2 size={18} />
          </Box>
          <Box>
            <Typography sx={styles.line}>
              Your visit is marked Arrived
            </Typography>
            <Typography sx={{ fontSize: 13 }}>
              At {visit.arrivalTime} — you tapped I’m here
            </Typography>
          </Box>
        </Box>
        <Box sx={styles.queue}>
          <Box sx={styles.number}>{visit.queuePosition}</Box>
          <Box>
            <Typography sx={{ fontSize: 18, fontWeight: 700 }}>
              You’re {visit.queuePosition}nd in line for {visit.provider}
            </Typography>
            <Typography sx={{ color: "#52627A", fontSize: 13 }}>
              {visit.queueWait}
            </Typography>
          </Box>
        </Box>
        <Typography sx={styles.note}>
          The front desk can see you are here. Take a seat in the waiting room.
          Your room will show here, and we will text you, when it is ready.
        </Typography>
      </Box>
      <Box sx={styles.footer}>
        <Buttons
          startIcon={<RefreshCw size={15} />}
          sx={{ textTransform: "none", color: "#172B4D" }}
        >
          Refresh
        </Buttons>
      </Box>
    </Card>
  );
}
