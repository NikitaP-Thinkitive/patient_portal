import { useState, type ReactNode } from "react";
import { Box, MenuItem, Typography } from "@mui/material";
import { TextFields as TextField } from "../../../common-components/forms/TextFields";
import { ChevronLeft, ChevronRight, Clock3 } from "lucide-react";
import { CommonDrawer } from "../../../common-components/CommonDrawer";
import {
  appointmentMonths,
  bookingTimeOptions,
  calendarDaysForMonth,
} from "../../appointments/appointments.mockData";
import { Buttons } from "../../../common-components/buttons/Buttons";

export function BookingDrawer({
  open,
  onClose,
  onSubmit,
}: {
  open: boolean;
  onClose: () => void;
  onSubmit: () => void;
}) {
  const [day, setDay] = useState<number | null>(null);
  const [time, setTime] = useState("");
  const [month, setMonth] = useState(0);
  const monthName = appointmentMonths[month];
  const days = calendarDaysForMonth(month);
  return (
    <CommonDrawer
      open={open}
      onClose={onClose}
      title="Book appointment"
      description="For Marisol Vega"
      width={600}
      paperSx={{ color: "#172B4D" }}
      bodySx={{ p: 2.5 }}
      actions={
        <Box
          sx={{
            width: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 1,
          }}
        >
          <Typography sx={{ mr: "auto", fontSize: 12, color: "#60718A" }}>
            Still needed: {day ? "" : "◯ a date　"}
            {time ? "" : "◯ a time　"}◯ a description
          </Typography>
          <Buttons
            onClick={onClose}
            variant="outlined"
            sx={{
              textTransform: "none",
              color: "#172B4D",
              borderColor: "#DCE3ED",
            }}
          >
            Cancel
          </Buttons>
          <Buttons
            onClick={onSubmit}
            variant="contained"
            disabled={!day || !time}
            sx={{ textTransform: "none", bgcolor: "#6EA9F7" }}
          >
            Book appointment
          </Buttons>
        </Box>
      }
    >
      <Box
        sx={{
          display: "flex",
          gap: 1,
          alignItems: "flex-start",
          mb: 2.5,
          color: "#52627A",
          fontSize: 13,
        }}
      >
        <Clock3 size={16} />
        <Typography sx={{ fontSize: 13 }}>
          Need to be seen today? Urgent care has no appointment times.
          <br />
          <Box
            component="button"
            onClick={onSubmit}
            sx={{
              p: 0,
              border: 0,
              bgcolor: "transparent",
              color: "#4267B2",
              font: "inherit",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            Join today’s urgent care queue　›
          </Box>
        </Typography>
      </Box>
      <Typography sx={sectionLabel}>WHAT IS THE VISIT FOR?</Typography>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 1.5,
          mb: 1.5,
        }}
      >
        <Field label="Visit type" select defaultValue="Follow-up">
          <MenuItem value="Follow-up">Follow-up</MenuItem>
          <MenuItem value="New concern">New concern</MenuItem>
          <MenuItem value="Annual physical">Annual physical</MenuItem>
        </Field>
        <Field
          label="How would you like to be seen?"
          select
          defaultValue="In the clinic"
        >
          <MenuItem value="In the clinic">In the clinic</MenuItem>
          <MenuItem value="By video">By video</MenuItem>
        </Field>
        <Field label="Provider" select defaultValue="Any available provider">
          <MenuItem value="Any available provider">
            Any available provider
          </MenuItem>
          <MenuItem value="Dr. Daniel Reyes">Dr. Daniel Reyes</MenuItem>
        </Field>
        <Field label="Location" select defaultValue="Crystal Urgent Care">
          <MenuItem value="Crystal Urgent Care">Crystal Urgent Care</MenuItem>
        </Field>
      </Box>
      <Typography sx={fieldLabel}>
        Description <b style={{ color: "#D32F2F" }}>*</b>
      </Typography>
      <TextField
        fullWidth
        multiline
        minRows={3}
        placeholder="Briefly describe what you would like to be seen for."
        size="small"
        sx={{
          mb: 2.5,
          "& .MuiOutlinedInput-root": { borderRadius: 2, fontSize: 13 },
        }}
      />
      <Typography sx={sectionLabel}>CHOOSE A DATE AND TIME</Typography>
      <Box
        sx={{ display: "grid", gridTemplateColumns: "1.05fr .95fr", gap: 1.5 }}
      >
        <Box sx={calendarPanel}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: 1.3,
            }}
          >
            <b>{monthName}</b>
            <Box>
              <Buttons
                size="small"
                onClick={() => {
                  setMonth(0);
                  setDay(null);
                }}
              >
                <ChevronLeft size={16} />
              </Buttons>
              <Buttons
                size="small"
                onClick={() => {
                  setMonth(1);
                  setDay(null);
                }}
              >
                <ChevronRight size={16} />
              </Buttons>
            </Box>
          </Box>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "repeat(7,1fr)",
              textAlign: "center",
              gap: 0.35,
            }}
          >
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
              <Typography
                key={d}
                sx={{ fontSize: 11, fontWeight: 700, color: "#60718A" }}
              >
                {d}
              </Typography>
            ))}
            {days.map((d) => (
              <Buttons
                key={d}
                onClick={() => {
                  setDay(d);
                  setTime("");
                }}
                sx={{
                  minWidth: 0,
                  height: 35,
                  p: 0,
                  border:
                    day === d ? "1px solid #4267B2" : "1px solid transparent",
                  borderRadius: 1.5,
                  color: day === d ? "#2455A6" : "#40516A",
                  fontSize: 12,
                }}
              >
                {d}
                {[21, 22, 23, 24, 28, 30].includes(d) && month === 0 ? (
                  <Box
                    sx={{
                      position: "absolute",
                      mt: 2.2,
                      width: 4,
                      height: 4,
                      borderRadius: "50%",
                      bgcolor: "#00A56A",
                    }}
                  />
                ) : null}
              </Buttons>
            ))}
          </Box>
        </Box>
        <Box sx={calendarPanel}>
          <b>Available times</b>
          {day ? (
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.8, mt: 2 }}>
              {bookingTimeOptions.map((t) => (
                <Buttons
                  key={t}
                  variant={time === t ? "contained" : "outlined"}
                  onClick={() => setTime(t)}
                  sx={{ textTransform: "none" }}
                >
                  {t}
                </Buttons>
              ))}
            </Box>
          ) : (
            <Box
              sx={{
                height: 170,
                mt: 2,
                display: "grid",
                placeItems: "center",
                border: "1px dashed #C9D7E8",
                borderRadius: 2,
                color: "#52627A",
                textAlign: "center",
                fontSize: 13,
              }}
            >
              Choose a date to see
              <br />
              available times
            </Box>
          )}
        </Box>
      </Box>
    </CommonDrawer>
  );
}

function Field({
  label,
  children,
  ...props
}: {
  label: string;
  children?: ReactNode;
  select?: boolean;
  defaultValue?: string;
}) {
  return (
    <Box>
      <Typography sx={fieldLabel}>{label}</Typography>
      <TextField
        fullWidth
        select={props.select}
        defaultValue={props.defaultValue}
        size="small"
        sx={{
          "& .MuiOutlinedInput-root": {
            borderRadius: 2,
            fontSize: 13,
            fontWeight: 600,
          },
        }}
      >
        {children}
      </TextField>
    </Box>
  );
}
const sectionLabel = {
  mb: 1.1,
  color: "#52627A",
  fontSize: 11,
  fontWeight: 800,
  letterSpacing: 1,
};
const fieldLabel = { mb: 0.5, color: "#52627A", fontSize: 12, fontWeight: 600 };
const calendarPanel = {
  p: 1.5,
  minWidth: 0,
  border: "1px solid #DCE3ED",
  borderRadius: 2,
  bgcolor: "#F8FAFD",
  color: "#26364D",
  fontSize: 13,
};
