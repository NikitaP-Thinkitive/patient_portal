import { useState } from "react";
import { Box, MenuItem, Typography } from "@mui/material";
import { TextFields as TextField } from "../../../common-components/forms/TextFields";
import { Clock3, RefreshCw } from "lucide-react";
import { CommonDrawer } from "../../../common-components/CommonDrawer";
import type { PastAppointment } from "./PastAppointmentCard";
import { bookAgainStyles as styles } from "./style.styles";
import {
  rebookDayOptions as days,
  rebookTimeOptions as slots,
  visitFlowMock,
} from "../appointments.mockData";
import { Buttons } from "../../../common-components/buttons/Buttons";
export function BookAgainDrawer({
  open,
  appointment,
  onClose,
  onBook,
}: {
  open: boolean;
  appointment: PastAppointment | null;
  onClose: () => void;
  onBook: () => void;
}) {
  const [day, setDay] = useState("");
  const [time, setTime] = useState("");
  const [description, setDescription] = useState("Follow-up on sore throat");
  const close = () => {
    setDay("");
    setTime("");
    onClose();
  };
  return (
    <CommonDrawer
      open={open}
      onClose={close}
      title="Book again"
      description={`For ${visitFlowMock.patientFullName}`}
      width={600}
      bodySx={{ p: 2.5 }}
      actions={
        <>
          <Box sx={styles.footer}>
            Still needed: {!day ? "a date" : !time ? "a time" : "✓ selected"}
          </Box>
          <Buttons
            onClick={close}
            variant="outlined"
            sx={{ textTransform: "none" }}
          >
            Cancel
          </Buttons>
          <Buttons
            onClick={() => {
              onBook();
              close();
            }}
            disabled={!day || !time || !description.trim()}
            variant="contained"
            sx={{ textTransform: "none", bgcolor: "#4267B2" }}
          >
            Book appointment
          </Buttons>
        </>
      }
    >
      {appointment && (
        <>
          <Box sx={styles.notice}>
            <RefreshCw size={18} />
            <Box>
              Filled in from your visit on <b>{appointment.date}</b>:{" "}
              {appointment.title} with Dr. {appointment.doctor}. Change anything
              you need, then choose a date and time.
            </Box>
          </Box>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 0.75,
              color: "#52627A",
              fontSize: 13,
              mb: 2,
            }}
          >
            <Clock3 size={16} />
            Need to be seen today? Urgent care has no appointment times.{" "}
            <Box component="span" sx={{ color: "#4267B2", fontWeight: 700 }}>
              Join today’s urgent care queue ›
            </Box>
          </Box>
          <Typography sx={styles.section}>WHAT IS THE VISIT FOR?</Typography>
          <Box sx={styles.grid}>
            <Box>
              <Typography sx={styles.label}>Visit type</Typography>
              <TextField
                select
                fullWidth
                size="small"
                defaultValue="Follow-up"
                sx={styles.control}
              >
                <MenuItem value="Follow-up">Follow-up</MenuItem>
                <MenuItem value="Office visit">Office visit</MenuItem>
              </TextField>
            </Box>
            <Box>
              <Typography sx={styles.label}>
                How would you like to be seen?
              </Typography>
              <TextField
                select
                fullWidth
                size="small"
                defaultValue="In the clinic"
                sx={styles.control}
              >
                <MenuItem value="In the clinic">In the clinic</MenuItem>
                <MenuItem value="Video visit">Video visit</MenuItem>
              </TextField>
            </Box>
            <Box>
              <Typography sx={styles.label}>Provider</Typography>
              <TextField
                select
                fullWidth
                size="small"
                defaultValue={appointment.doctor}
                sx={styles.control}
              >
                <MenuItem value={appointment.doctor}>
                  Dr. {appointment.doctor}
                </MenuItem>
                <MenuItem value="Amara Okafor">Dr. Amara Okafor</MenuItem>
              </TextField>
            </Box>
            <Box>
              <Typography sx={styles.label}>Location</Typography>
              <TextField
                select
                fullWidth
                size="small"
                defaultValue="Crystal Urgent Care"
                sx={styles.control}
              >
                <MenuItem value="Crystal Urgent Care">
                  Crystal Urgent Care
                </MenuItem>
              </TextField>
            </Box>
            <Box sx={{ gridColumn: "1 / -1" }}>
              <Typography sx={styles.label}>Description *</Typography>
              <TextField
                fullWidth
                multiline
                minRows={2}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                sx={styles.control}
              />
            </Box>
          </Box>
          <Box sx={styles.datePanel}>
            <Typography sx={styles.section}>
              CHOOSE A DATE AND TIME · SEPTEMBER 2026
            </Typography>
            <Box sx={styles.dayGrid}>
              {days.map((value) => (
                <Buttons
                  key={value}
                  variant={day === value ? "contained" : "text"}
                  onClick={() => {
                    setDay(value);
                    setTime("");
                  }}
                  sx={{
                    ...styles.day,
                    ...(day === value ? styles.selected : {}),
                  }}
                >
                  {value}
                </Buttons>
              ))}
            </Box>
            <Typography sx={{ ...styles.section, mt: 2 }}>
              AVAILABLE TIMES
            </Typography>
            <Box sx={styles.slotGrid}>
              {slots.map((value) => (
                <Buttons
                  key={value}
                  variant={time === value ? "contained" : "outlined"}
                  onClick={() => setTime(value)}
                  sx={{
                    ...styles.slot,
                    ...(time === value ? styles.selected : {}),
                  }}
                >
                  {value}
                </Buttons>
              ))}
            </Box>
          </Box>
        </>
      )}
    </CommonDrawer>
  );
}
