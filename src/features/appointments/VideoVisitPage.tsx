import { useState } from "react";
import { Box, Button, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import {
  CalendarDays,
  Check,
  CheckCircle2,
  Clock3,
  CreditCard,
  LockKeyhole,
} from "lucide-react";
import { Card } from "../../common-components/forms/Card";
import { StatusBadge } from "../../common-components/StatusBadge";
import { videoVisitStyles as styles } from "./videoVisit.styles";

export default function VideoVisitPage() {
  const navigate = useNavigate();
  const [paid, setPaid] = useState(false);
  const [joined, setJoined] = useState(false);
  return (
    <Box sx={styles.page}>
      <Typography sx={styles.heading}>Video visit</Typography>
      <Box sx={styles.columns}>
        <Card
          sx={styles.card}
          title={
            <Typography sx={styles.cardTitle}>
              {joined ? "You’re ready to join" : "Before you join"}
            </Typography>
          }
        >
          <Typography sx={styles.visitTitle}>
            Travel medicine consult · Trip to Peru in November
          </Typography>
          <Box sx={styles.detail}>
            <CalendarDays size={15} />
            Mon, Sep 21, 2026 <Clock3 size={15} />
            11:00 AM – 11:20 AM <span>⌛ 20 min</span>
          </Box>
          <Box sx={styles.provider}>
            <Box sx={styles.avatar}>AO</Box>
            <Box>
              <b>Dr. Amara Okafor</b>
              <Typography sx={styles.sub}>
                MD · Family Medicine &amp; Urgent Care
              </Typography>
            </Box>
          </Box>
          <Box sx={styles.rule} />
          <CheckRow
            title="Alberta Health Care"
            description="Card checked at 10:51 AM · this service is not insured"
            badge="Checked"
          />
          <Box sx={styles.feeRow}>
            <Box sx={styles.feeIcon}>{paid ? <Check size={16} /> : "2"}</Box>
            <Box sx={{ minWidth: 0, flex: 1 }}>
              <b>Visit fee $60.00</b>
              <Typography sx={styles.sub}>
                {paid
                  ? "Payment received. You can join your visit."
                  : "Travel medicine consult is not covered by Alberta Health Care"}
              </Typography>
              {!paid && (
                <Button
                  fullWidth
                  variant="contained"
                  startIcon={<CreditCard size={16} />}
                  onClick={() => setPaid(true)}
                  sx={styles.payButton}
                >
                  Pay $60.00
                </Button>
              )}
            </Box>
            <StatusBadge
              status={paid ? "paid" : "unpaid"}
              label={paid ? "Paid" : "Due"}
              variant="outlined"
              dot
            />
          </Box>
          <CheckRow
            title="Visit details"
            description="Your appointment is confirmed and ready"
            badge="Ready"
          />
          <Button
            fullWidth
            variant="contained"
            disabled={!paid}
            onClick={() => setJoined(true)}
            sx={styles.joinButton}
          >
            {joined ? "Joined" : "Join video visit"}
          </Button>
          {!paid && (
            <Box sx={styles.lock}>
              <LockKeyhole size={14} />
              Pay the visit fee to join
            </Box>
          )}
          {joined && (
            <Box sx={styles.joined}>
              <CheckCircle2 size={16} />
              You have joined this visit. (Camera and microphone setup is not
              included.)
            </Box>
          )}
        </Card>
        <Box aria-label="Camera preview area" sx={styles.emptyCamera} />
      </Box>
      <Button onClick={() => navigate("/patient-portal/home")} sx={styles.back}>
        Back to home
      </Button>
    </Box>
  );
}

function CheckRow({
  title,
  description,
  badge,
}: {
  title: string;
  description: string;
  badge: string;
}) {
  return (
    <Box sx={styles.checkRow}>
      <Box sx={styles.checkIcon}>
        <Check size={15} />
      </Box>
      <Box sx={{ flex: 1, minWidth: 0 }}>
        <b>{title}</b>
        <Typography sx={styles.sub}>{description}</Typography>
      </Box>
      <StatusBadge status="paid" label={badge} variant="outlined" dot />
    </Box>
  );
}
