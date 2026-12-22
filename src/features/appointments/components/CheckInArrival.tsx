import { Box, Typography } from "@mui/material";
import { MapPin } from "lucide-react";
import { Card } from "../../../common-components/forms/Card";
import { arrivalStyles as styles } from "./style.styles";
import { visitFlowMock as visit } from "../appointments.mockData";
import { Buttons } from "../../../common-components/buttons/Buttons";

export function CheckInArrival({ onArrived }: { onArrived: () => void }) {
  return (
    <Card
      sx={styles.card}
      contentSx={{ p: 0 }}
      title={<Box sx={styles.header}>When you arrive</Box>}
    >
      <Box sx={styles.body}>
        <Typography sx={styles.intro}>
          Pre-check-in is done. When you get to the clinic, tell us you are here
          in either of two ways.
        </Typography>
        <Box sx={styles.ways}>
          <Box sx={styles.pane}>
            <Typography sx={styles.caption}>Reply to our text</Typography>
            <Box sx={styles.messageBox}>
              <Box sx={styles.message}>
                {visit.clinic.split(" · ")[0]}: Hi {visit.patient}, you are
                booked today at {visit.appointmentTime}
                with {visit.provider}. When you arrive, reply HERE. Reply STOP
                to opt out.
                <Typography sx={styles.time}>{visit.smsTime}</Typography>
              </Box>
            </Box>
          </Box>
          <Box sx={styles.pane}>
            <Typography sx={styles.caption}>Or tap the button</Typography>
            <Typography sx={{ color: "#52627A", fontSize: 13 }}>
              Once you are inside the clinic.
            </Typography>
            <Buttons
              fullWidth
              variant="contained"
              startIcon={<MapPin size={16} />}
              onClick={onArrived}
              sx={styles.primary}
            >
              I’m here
            </Buttons>
          </Box>
        </Box>
        <Buttons onClick={onArrived} sx={styles.link}>
          Replied HERE? See your check-in　›
        </Buttons>
      </Box>
    </Card>
  );
}
