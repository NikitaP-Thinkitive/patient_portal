import { Box, Typography } from "@mui/material";
import {
  Bell,
  CalendarDays,
  Clock3,
  CreditCard,
  LockKeyhole,
  MapPin,
  Video,
} from "lucide-react";
import { Card } from "../../../common-components/forms/Card";
import { StatusBadge } from "../../../common-components/StatusBadge";
import { appointmentStyles as styles } from "../appointments.styles";
import { Buttons  as Button  } from "../../../common-components/buttons/Buttons";


type Appointment = {
  month: string;
  day: string;
  weekday: string;
  title: string;
  date: string;
  time: string;
  duration: string;
  provider: string;
  initials: string;
  color: string;
  video?: boolean;
  state: "active" | "pending";
  late?: string;
  next?: boolean;
};

export function AppointmentCard({
  appointment,
  onJoin,
  onPrecheck,
  onReschedule,
  onOpen,
  onForms,
}: {
  appointment: Appointment;
  onJoin: () => void;
  onPrecheck: () => void;
  onReschedule: () => void;
  onOpen: () => void;
  onForms: () => void;
}) {
  const {
    month,
    day,
    weekday,
    title,
    date,
    time,
    duration,
    provider,
    initials,
    color,
    video,
    state,
    late,
    next,
  } = appointment;
  return (
    <Card
      sx={next ? styles.firstCard : styles.appointmentCard}
      contentSx={{ p: 0 }}
    >
      <Box
        onClick={onOpen}
        sx={{
          ...styles.summary,
          ...(next ? styles.highlightedSummary : {}),
          cursor: "pointer",
          "&:hover": { bgcolor: "#F4F8FD" },
        }}
      >
        <Box sx={styles.date}>
          <small>{month}</small>
          <b>{day}</b>
          <span>{weekday}</span>
        </Box>
        <Box sx={styles.summaryText}>
          <Typography sx={styles.title}>{title}</Typography>
          <Box sx={styles.detailLine}>
            <CalendarDays size={15} />
            {date}
            <Clock3 size={15} />
            {time}
            <span>⌛ {duration}</span>
            <Bell size={15} color="#00A56A" />
            Confirmation sent · text &amp; email
          </Box>
        </Box>
        <Box
          sx={{
            display: "flex",
            gap: 0.8,
            flexWrap: "wrap",
            justifyContent: "flex-end",
          }}
        >
          {late && (
            <StatusBadge status="pending" label={late} variant="outlined" dot />
          )}
          {video && (
            <StatusBadge
              status="completed"
              label="Video visit"
              variant="outlined"
            />
          )}
          <StatusBadge
            status={state === "active" ? "completed" : "pending"}
            label={state === "active" ? "Confirmed" : "Requested"}
            variant="outlined"
            dot
          />
        </Box>
      </Box>
      <Box sx={styles.cardBody}>
        <Box>
          {video ? (
            <>
              <b>Video visit</b>
              <Typography
                sx={{ color: "#4267B2", fontSize: 13, fontWeight: 600 }}
              >
                https://visit.example.com/k7Q-2xM
              </Typography>
              <Typography sx={{ color: "#52627A", fontSize: 13 }}>
                Opens 10 minutes before your visit, at 10:50 AM
              </Typography>
              <Typography sx={{ ...styles.detailLine, mt: 0.5 }}>
                <MapPin size={14} />
                Switch to in-person
              </Typography>
            </>
          ) : (
            <Box sx={styles.provider}>
              <MapPin size={18} />
              <Box>
                <b>Crystal Urgent Care</b>
                <Typography sx={{ color: "#52627A", fontSize: 12 }}>
                  Address to be confirmed
                </Typography>
              </Box>
            </Box>
          )}
        </Box>
        <Box sx={styles.provider}>
          <Box sx={{ ...styles.providerAvatar, bgcolor: color }}>
            {initials}
          </Box>
          <Box>
            <b>Dr. {provider}</b>
            <Typography sx={{ color: "#52627A", fontSize: 12 }}>
              MD · Family Medicine &amp; Urgent Care
            </Typography>
          </Box>
        </Box>
        <Box sx={styles.actionGroup}>
          <Button sx={styles.textButton}>Cancel visit</Button>
          <Button
            variant="outlined"
            onClick={onReschedule}
            sx={{ ...styles.textButton, borderColor: "#DCE3ED" }}
          >
            Reschedule
          </Button>
          {state === "active" &&
            (video ? (
              <Button
                variant="contained"
                startIcon={<Video size={16} />}
                onClick={onJoin}
                sx={styles.primaryButton}
              >
                Pay and join
              </Button>
            ) : (
              <Button
                variant="contained"
                onClick={onPrecheck}
                sx={styles.primaryButton}
              >
                Pre-check-in
              </Button>
            ))}
        </Box>
      </Box>
      {next && (
        <>
          <Box sx={styles.notice}>
            <CreditCard size={16} />
            Visit fee due: $60.00. Travel medicine consult is not covered by
            AHCIP. Pay it before you join.
            <Button
              onClick={onJoin}
              sx={{
                ml: "auto",
                color: "#4267B2",
                textTransform: "none",
                fontWeight: 700,
              }}
            >
              Pay and join　›
            </Button>
          </Box>
          <Box sx={styles.footnote}>
            <LockKeyhole size={15} />
            Less than 24 hours to go. To cancel, reschedule or switch to
            in-person, call the clinic.
          </Box>
        </>
      )}
      {!next && state === "active" && late && (
        <>
          <Box sx={{ ...styles.notice, py: 0.8 }}>
            <Clock3 size={15} />
            Now around 2:50 PM. Dr. Daniel Reyes is running 20 min late · you
            keep your place, no need to call · updated 1:58 PM
          </Box>
          <Box sx={styles.footnote}>
            <LockKeyhole size={15} />
            Less than 24 hours to go. To cancel, reschedule, call the clinic.
          </Box>
        </>
      )}
      {state === "pending" && (
        <>
          <Box sx={styles.footnote}>
            <Clock3 size={15} />
            Waiting for Crystal Urgent Care to confirm this time
          </Box>
          <Box sx={styles.narrowLink}>
            Your intake form is not finished
            <Button
              onClick={onForms}
              sx={{ color: "#4267B2", textTransform: "none" }}
            >
              Complete intake form　›
            </Button>
          </Box>
        </>
      )}
    </Card>
  );
}

export type { Appointment };
