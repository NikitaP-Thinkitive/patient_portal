import { useState } from "react";
import { Box, Button, Typography } from "@mui/material";
import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";
import { CommonDrawer } from "../../../common-components/CommonDrawer";
import { rescheduleStyles as styles } from "./RescheduleDrawer.styles";

export function RescheduleDrawer({
  open,
  onClose,
  onConfirm,
  title = "Annual physical · Yearly check-up · Dr. Daniel Reyes",
}: {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title?: string;
}) {
  const [day, setDay] = useState<number | null>(null);
  const [time, setTime] = useState("");
  const [month, setMonth] = useState(0);
  const days =
    month === 0
      ? Array.from({ length: 30 }, (_, i) => i + 1)
      : Array.from({ length: 31 }, (_, i) => i + 1);
  return (
    <CommonDrawer
      open={open}
      onClose={onClose}
      title="Reschedule appointment"
      description={title}
      width={600}
      bodySx={{ p: 2.5 }}
      actions={
        <Box sx={styles.footer}>
          <Typography sx={{ mr: "auto", color: "#60718A", fontSize: 12 }}>
            Still needed: {day ? "✅ a date" : "◯ a date"}　
            {time ? "✅ a time" : "◯ a time"}
          </Typography>
          <Button
            onClick={onClose}
            variant="outlined"
            sx={{ textTransform: "none" }}
          >
            Cancel
          </Button>
          <Button
            disabled={!day || !time}
            onClick={onConfirm}
            variant="contained"
            sx={{ textTransform: "none", bgcolor: "#6EA9F7" }}
          >
            Confirm new time
          </Button>
        </Box>
      }
    >
      <Box sx={styles.current}>
        <CalendarDays size={18} color="#52627A" />
        <Box>
          <Typography sx={styles.label}>CURRENT TIME</Typography>
          <b>Tue, Oct 6, 2026 · 9:00 AM – 9:45 AM</b>
        </Box>
      </Box>
      <Typography sx={styles.label}>CHOOSE A NEW DATE AND TIME</Typography>
      <Box sx={styles.grid}>
        <Box sx={styles.panel}>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <b>{month === 0 ? "September 2026" : "October 2026"}</b>
            <Box>
              <Button
                size="small"
                onClick={() => {
                  setMonth(0);
                  setDay(null);
                }}
              >
                <ChevronLeft size={16} />
              </Button>
              <Button
                size="small"
                onClick={() => {
                  setMonth(1);
                  setDay(null);
                }}
              >
                <ChevronRight size={16} />
              </Button>
            </Box>
          </Box>
          <Box sx={styles.days}>
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((x) => (
              <Typography
                key={x}
                sx={{ textAlign: "center", fontSize: 10, fontWeight: 700 }}
              >
                {x}
              </Typography>
            ))}
            {days.map((n) => (
              <Button
                key={n}
                onClick={() => {
                  setDay(n);
                  setTime("");
                }}
                sx={{
                  minWidth: 0,
                  height: 35,
                  p: 0,
                  fontSize: 12,
                  border:
                    day === n ? "1px solid #4267B2" : "1px solid transparent",
                  bgcolor: day === n ? "#4267B2" : "transparent",
                  color: day === n ? "#fff" : "#40516A",
                }}
              >
                {n}
              </Button>
            ))}
          </Box>
        </Box>
        <Box sx={styles.panel}>
          <b>Available times</b>
          <Typography sx={{ mt: 0.6, color: "#60718A", fontSize: 12 }}>
            30-min · 7/8 available
          </Typography>
          {day ? (
            <Box sx={styles.times}>
              {[
                "9:00 AM",
                "10:00 AM",
                "11:00 AM",
                "12:00 PM",
                "1:00 PM",
                "2:00 PM",
                "3:00 PM",
                "4:00 PM",
              ].map((t) => (
                <Button
                  key={t}
                  variant={time === t ? "contained" : "outlined"}
                  onClick={() => setTime(t)}
                  sx={{ minHeight: 39, textTransform: "none", fontWeight: 600 }}
                >
                  {t}
                </Button>
              ))}
            </Box>
          ) : (
            <Box
              sx={{
                ...styles.times,
                height: 175,
                alignItems: "center",
                justifyItems: "center",
                color: "#60718A",
              }}
            >
              Choose a date
            </Box>
          )}
        </Box>
      </Box>
    </CommonDrawer>
  );
}
