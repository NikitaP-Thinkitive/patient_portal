import { useState } from "react";
import { useNavigate } from "react-router-dom";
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
import {
  AppointmentCard,
  type Appointment,
} from "./components/AppointmentCard";
import {
  PastAppointmentCard,
  type PastAppointment,
} from "./components/PastAppointmentCard";
import { RescheduleDrawer } from "./components/RescheduleDrawer";
import { appointmentStyles as styles } from "./appointments.styles";

const appointments: Appointment[] = [
  {
    month: "SEP",
    day: "21",
    weekday: "Mon",
    title: "Travel medicine consult · Trip to Peru in November",
    date: "Mon, Sep 21, 2026",
    time: "11:00 AM – 11:20 AM",
    duration: "20 min",
    provider: "Amara Okafor",
    initials: "AO",
    color: "#B01787",
    video: true,
    state: "active",
    next: true,
  },
  {
    month: "SEP",
    day: "21",
    weekday: "Mon",
    title: "Follow-up · Sore throat recheck",
    date: "Mon, Sep 21, 2026",
    time: "2:30 PM – 2:50 PM",
    duration: "20 min",
    provider: "Daniel Reyes",
    initials: "DR",
    color: "#E6533E",
    state: "active",
    late: "Running late · 20 min",
  },
  {
    month: "OCT",
    day: "6",
    weekday: "Tue",
    title: "Annual physical · Yearly check-up",
    date: "Tue, Oct 6, 2026",
    time: "9:00 AM – 9:45 AM",
    duration: "45 min",
    provider: "Daniel Reyes",
    initials: "DR",
    color: "#E6533E",
    state: "pending",
  },
];

const pastVisits: PastAppointment[] = [
  {
    month: "SEP",
    day: "2",
    weekday: "Wed",
    title: "Urgent care visit · Sore throat",
    date: "Wed, Sep 2, 2026",
    time: "3:15 PM – 3:45 PM",
    duration: "30 min",
    doctor: "Daniel Reyes",
    initials: "DR",
    color: "#E6533E",
    specialty: "MD · Family Medicine & Urgent Care",
    outcome: "completed",
  },
  {
    month: "AUG",
    day: "28",
    weekday: "Fri",
    title: "Follow-up · Blood pressure check",
    date: "Fri, Aug 28, 2026",
    time: "10:30 AM – 11:00 AM",
    duration: "30 min",
    doctor: "Amara Okafor",
    initials: "AO",
    color: "#B01787",
    specialty: "MD · Family Medicine & Urgent Care",
    outcome: "cancelled",
  },
  {
    month: "AUG",
    day: "18",
    weekday: "Tue",
    title: "Chiropractic follow-up · Lower back",
    date: "Tue, Aug 18, 2026",
    time: "10:00 AM – 10:30 AM",
    duration: "30 min",
    doctor: "Nadia Brant",
    initials: "NB",
    color: "#F07820",
    specialty: "DC · Chiropractic",
    outcome: "completed",
  },
  {
    month: "JUL",
    day: "14",
    weekday: "Tue",
    title: "Follow-up · Blood pressure",
    date: "Tue, Jul 14, 2026",
    time: "10:30 AM – 11:00 AM",
    duration: "30 min",
    doctor: "Amara Okafor",
    initials: "AO",
    color: "#B01787",
    specialty: "MD · Family Medicine & Urgent Care",
    outcome: "completed",
  },
  {
    month: "JUN",
    day: "16",
    weekday: "Tue",
    title: "Chiropractic follow-up · Lower back",
    date: "Tue, Jun 16, 2026",
    time: "3:00 PM – 3:30 PM",
    duration: "30 min",
    doctor: "Nadia Brant",
    initials: "NB",
    color: "#F07820",
    specialty: "DC · Chiropractic",
    outcome: "missed",
  },
  {
    month: "MAY",
    day: "7",
    weekday: "Thu",
    title: "Follow-up · Blood pressure",
    date: "Thu, May 7, 2026",
    time: "2:00 PM – 2:20 PM",
    duration: "20 min",
    doctor: "Amara Okafor",
    initials: "AO",
    color: "#B01787",
    specialty: "MD · Family Medicine & Urgent Care",
    outcome: "completed",
  },
  {
    month: "MAR",
    day: "24",
    weekday: "Tue",
    title: "Follow-up · Rash, after treatment",
    date: "Tue, Mar 24, 2026",
    time: "9:40 AM – 10:00 AM",
    duration: "20 min",
    doctor: "Amara Okafor",
    initials: "AO",
    color: "#B01787",
    specialty: "MD · Family Medicine & Urgent Care",
    outcome: "completed",
  },
  {
    month: "FEB",
    day: "11",
    weekday: "Wed",
    title: "Follow-up · Medication review",
    date: "Wed, Feb 11, 2026",
    time: "3:30 PM – 3:45 PM",
    duration: "15 min",
    doctor: "Amara Okafor",
    initials: "AO",
    color: "#B01787",
    specialty: "MD · Family Medicine & Urgent Care",
    outcome: "completed",
    video: true,
  },
  {
    month: "JAN",
    day: "20",
    weekday: "Tue",
    title: "Annual physical · Yearly check-up",
    date: "Tue, Jan 20, 2026",
    time: "11:15 AM – 11:45 AM",
    duration: "30 min",
    doctor: "Amara Okafor",
    initials: "AO",
    color: "#B01787",
    specialty: "MD · Family Medicine & Urgent Care",
    outcome: "completed",
  },
  {
    month: "NOV",
    day: "18",
    weekday: "Tue",
    title: "Office visit · New patient visit",
    date: "Tue, Nov 18, 2025",
    time: "4:00 PM – 4:30 PM",
    duration: "30 min",
    doctor: "Amara Okafor",
    initials: "AO",
    color: "#B01787",
    specialty: "MD · Family Medicine & Urgent Care",
    outcome: "completed",
  },
];

export default function AppointmentPage() {
  const navigate = useNavigate();
  const [tab, setTab] = useState("upcoming");
  const [bookingOpen, setBookingOpen] = useState(false);
  const [rescheduleOpen, setRescheduleOpen] = useState(false);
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
                "Dr. Amara Okafor",
                "Dr. Daniel Reyes",
                "Dr. Nadia Brant",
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
              onBookAgain={() => setBookingOpen(true)}
            />
          ))}
        </>
      )}
      <BookingDrawer
        open={bookingOpen}
        onClose={finishBooking}
        onSubmit={finishBooking}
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
