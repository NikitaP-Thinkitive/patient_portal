import { Box, Typography } from "@mui/material";
import {
  AlertTriangle,
  CalendarDays,
  Clock3,
  FileText,
  MapPin,
  RefreshCw,
  Video,
  X,
} from "lucide-react";
import { Card } from "../../../common-components/forms/Card";
import { StatusBadge } from "../../../common-components/StatusBadge";
import { pastCardStyles as styles } from "./style.styles";
import { Buttons } from "../../../common-components/buttons/Buttons";

export type PastAppointment = {
  month: string;
  day: string;
  weekday: string;
  title: string;
  date: string;
  time: string;
  duration: string;
  doctor: string;
  initials: string;
  color: string;
  specialty: string;
  outcome: "completed" | "cancelled" | "missed";
  video?: boolean;
};

export function PastAppointmentCard({
  appointment,
  onBookAgain,
  onSummary,
}: {
  appointment: PastAppointment;
  onBookAgain: () => void;
  onSummary: () => void;
}) {
  const a = appointment;
  const label =
    a.outcome === "completed"
      ? "Completed"
      : a.outcome === "cancelled"
        ? "Cancelled"
        : "Missed";
  return (
    <Card sx={styles.card} contentSx={{ p: 0 }}>
      <Box sx={styles.head}>
        <Box sx={styles.date}>
          <small>{a.month}</small>
          <b>{a.day}</b>
          <span>{a.weekday}</span>
        </Box>
        <Box sx={styles.info}>
          <b>{a.title}</b>
          <Box sx={styles.details}>
            <CalendarDays size={15} />
            {a.date}
            <Clock3 size={15} />
            {a.time}
            <span>⌛ {a.duration}</span>
          </Box>
        </Box>
        <Box sx={{ display: "flex", alignItems: "center", gap: 0.7 }}>
          {a.video && (
            <StatusBadge
              status="completed"
              label="Video visit"
              variant="outlined"
            />
          )}
          <StatusBadge
            status={
              a.outcome === "completed"
                ? "paid"
                : a.outcome === "cancelled"
                  ? "cancelled"
                  : "overdue"
            }
            label={label}
            variant="outlined"
            dot
          />
        </Box>
      </Box>
      <Box sx={styles.body}>
        <Box sx={styles.provider}>
          <MapPin size={18} color="#52627A" />
          <Box>
            <b>Crystal Urgent Care</b>
            <Typography sx={{ color: "#60718A", fontSize: 12 }}>
              Address to be confirmed
            </Typography>
          </Box>
        </Box>
        <Box sx={styles.provider}>
          <Box sx={{ ...styles.avatar, bgcolor: a.color }}>{a.initials}</Box>
          <Box>
            <b>Dr. {a.doctor}</b>
            <Typography sx={{ color: "#60718A", fontSize: 12 }}>
              {a.specialty}
            </Typography>
          </Box>
        </Box>
        <Box sx={styles.actions}>
          {a.outcome === "completed" && (
            <Buttons
              variant="outlined"
              startIcon={<FileText size={15} />}
              sx={styles.button}
              onClick={onSummary}
            >
              Summary
            </Buttons>
          )}
          <Buttons
            variant="outlined"
            startIcon={<RefreshCw size={15} />}
            onClick={onBookAgain}
            sx={styles.button}
          >
            Book again
          </Buttons>
        </Box>
      </Box>
      {a.outcome === "cancelled" && (
        <Box sx={styles.note}>
          <X size={15} />
          You cancelled this visit.
        </Box>
      )}
      {a.outcome === "missed" && (
        <Box sx={styles.note}>
          <AlertTriangle size={15} />
          This visit was missed. Book again if you still need it.
        </Box>
      )}
      {a.video && (
        <Box sx={styles.note}>
          <Video size={15} />
          Visit completed
        </Box>
      )}
    </Card>
  );
}
