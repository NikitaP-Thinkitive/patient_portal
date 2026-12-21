import { Box, Button, Typography } from "@mui/material";
import { CheckCircle2, RefreshCw } from "lucide-react";
import { Card } from "../../../common-components/forms/Card";
import { roomStyles as styles } from "./CheckInRoom.styles";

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
              At 2:21 PM — you tapped I’m here
            </Typography>
          </Box>
        </Box>
        <Box sx={styles.queue}>
          <Box sx={styles.number}>2</Box>
          <Box>
            <Typography sx={{ fontSize: 18, fontWeight: 700 }}>
              You’re 2nd in line for Dr. Daniel Reyes
            </Typography>
            <Typography sx={{ color: "#52627A", fontSize: 13 }}>
              About 10 min · updated 2:21 PM
            </Typography>
          </Box>
        </Box>
        <Typography sx={styles.note}>
          The front desk can see you are here. Take a seat in the waiting room.
          Your room will show here, and we will text you, when it is ready.
        </Typography>
      </Box>
      <Box sx={styles.footer}>
        <Button
          startIcon={<RefreshCw size={15} />}
          sx={{ textTransform: "none", color: "#172B4D" }}
        >
          Refresh
        </Button>
      </Box>
    </Card>
  );
}
