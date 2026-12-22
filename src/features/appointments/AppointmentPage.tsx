import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  Box,
  Button,
  FormControl,
  MenuItem,
  Select,
  Typography,
} from "@mui/material";
import { Plus } from "lucide-react";
import { StatusTabs } from "../../common-components/StatusTabs";
import { BookingDrawer } from "../homes/components/BookingDrawer";
import { AppointmentCard } from "./components/AppointmentCard";
import {
  PastAppointmentCard,
  type PastAppointment,
} from "./components/PastAppointmentCard";
import { RescheduleDrawer } from "./components/RescheduleDrawer";
import { BookAgainDrawer } from "./components/BookAgainDrawer";
import { appointmentStyles as styles } from "./appointments.styles";
import {
  appointmentProviderOptions,
  appointments,
  pastVisits,
} from "./appointments.mockData";

export default function AppointmentPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [tab, setTab] = useState(
    (location.state as { tab?: string } | null)?.tab ?? "upcoming",
  );
  const [bookingOpen, setBookingOpen] = useState(false);
  const [rescheduleOpen, setRescheduleOpen] = useState(false);
  const [rebookAppointment, setRebookAppointment] =
    useState<PastAppointment | null>(null);
  const [dateFilter, setDateFilter] = useState("Any date");
  const [typeFilter, setTypeFilter] = useState("All types");
  const [statusFilter, setStatusFilter] = useState("Any status");
  const [providerFilter, setProviderFilter] = useState("Providers");
  const finishBooking = () => {
    setBookingOpen(false);
  };
  const visiblePastVisits = pastVisits.filter((item) => {
    if (
      statusFilter !== "Any status" &&
      item.outcome !== statusFilter.toLowerCase()
    )
      return false;
    if (typeFilter === "Video visit" && !item.video) return false;
    if (
      typeFilter === "Urgent care" &&
      !item.title.toLowerCase().includes("urgent")
    )
      return false;
    if (
      typeFilter === "Clinic visit" &&
      (item.video || item.title.toLowerCase().includes("urgent"))
    )
      return false;
    if (
      providerFilter !== "Providers" &&
      !item.doctor
        .toLowerCase()
        .includes(providerFilter.replace("Dr. ", "").toLowerCase())
    )
      return false;
    if (dateFilter === "Past 30 days" && !["SEP"].includes(item.month))
      return false;
    if (
      dateFilter === "Past 6 months" &&
      !["SEP", "AUG", "JUL", "JUN", "MAY", "MAR"].includes(item.month)
    )
      return false;
    if (dateFilter === "Past year" && item.month === "NOV") return false;
    return true;
  });
  return (
    <Box sx={styles.page}>
      <Box sx={styles.toolbar}>
        <Typography sx={styles.heading}>Appointments</Typography>
      </Box>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 1.5,
          flexWrap: "wrap",
          mb: 2,
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1.5,
            flexWrap: "wrap",
          }}
        >
          <StatusTabs
            value={tab}
            onChange={setTab}
            options={[
              { value: "upcoming", label: "Upcoming", count: 3 },
              { value: "past", label: "Past", count: 10 },
            ]}
          />
          {tab === "past" && (
            <>
              {select(dateFilter, setDateFilter, [
                "Any date",
                "Past 30 days",
                "Past 6 months",
                "Past year",
              ])}
              {select(typeFilter, setTypeFilter, [
                "All types",
                "Clinic visit",
                "Video visit",
                "Urgent care",
              ])}
              {select(statusFilter, setStatusFilter, [
                "Any status",
                "Completed",
                "Cancelled",
                "Missed",
              ])}
              {select(providerFilter, setProviderFilter, [
                "Providers",
                ...appointmentProviderOptions,
              ])}
            </>
          )}
        </Box>
        <Button
          variant="contained"
          startIcon={<Plus size={16} />}
          onClick={() => setBookingOpen(true)}
          sx={styles.primaryButton}
        >
          Book appointment
        </Button>
      </Box>
      {tab === "upcoming" ? (
        <>
          <Typography sx={styles.sectionLabel}>NEXT APPOINTMENT</Typography>
          <AppointmentCard
            appointment={appointments[0]}
            onJoin={() => navigate("/patient-portal/video-visit")}
            onOpen={() => navigate("/patient-portal/video-visit")}
            onPrecheck={() => navigate("/patient-portal/check-in")}
            onReschedule={() => setRescheduleOpen(true)}
            onForms={() => navigate("/patient-portal/forms")}
          />
          <Typography sx={styles.sectionLabel}>LATER</Typography>
          {appointments.slice(1).map((item) => (
            <AppointmentCard
              key={item.title}
              appointment={item}
              onJoin={() => navigate("/patient-portal/video-visit")}
              onOpen={() => {}}
              onPrecheck={() => navigate("/patient-portal/check-in")}
              onReschedule={() => setRescheduleOpen(true)}
              onForms={() => navigate("/patient-portal/forms")}
            />
          ))}
        </>
      ) : (
        <>
          <Typography sx={styles.sectionLabel}>PAST VISITS</Typography>
          {visiblePastVisits.map((item) => (
            <PastAppointmentCard
              key={`${item.month}-${item.day}-${item.title}`}
              appointment={item}
              onBookAgain={() => setRebookAppointment(item)}
              onSummary={() =>
                navigate("/patient-portal/visit-summary-0902.html")
              }
            />
          ))}
        </>
      )}
      <BookingDrawer
        open={bookingOpen}
        onClose={finishBooking}
        onSubmit={finishBooking}
      />
      <BookAgainDrawer
        open={Boolean(rebookAppointment)}
        appointment={rebookAppointment}
        onClose={() => setRebookAppointment(null)}
        onBook={() => setRebookAppointment(null)}
      />
      <RescheduleDrawer
        open={rescheduleOpen}
        onClose={() => setRescheduleOpen(false)}
        onConfirm={() => setRescheduleOpen(false)}
      />
    </Box>
  );
}

function select(
  value: string,
  setValue: (value: string) => void,
  options: string[],
) {
  return (
    <FormControl size="small" sx={{ minWidth: 150, bgcolor: "#fff" }}>
      <Select value={value} onChange={(event) => setValue(event.target.value)}>
        {options.map((option) => (
          <MenuItem key={option} value={option}>
            {option}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
}
