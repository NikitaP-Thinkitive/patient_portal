import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  FormControlLabel,
  Radio,
  RadioGroup,
  Snackbar,
  Typography,
} from "@mui/material";
import { CheckboxField } from "../../common-components/forms/CheckboxField";
import { TextFields as TextField } from "../../common-components/forms/TextFields";
import { ChevronLeft } from "lucide-react";
import { Card } from "../../common-components/forms/Card";
import { CheckInArrival } from "./components/CheckInArrival";
import { CheckInRoom } from "./components/CheckInRoom";
import { CheckInSteps } from "./components/CheckInSteps";
import { TodayVisitSummary } from "./components/TodayVisitSummary";
import { precheckStyles as styles } from "./appointments.styles";
import { preCheckInQuestions, visitFlowMock } from "./appointments.mockData";
import { Buttons as Button } from "../../common-components/buttons/Buttons";

export default function PreCheckInPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [toast, setToast] = useState("");
  const submitPreCheckIn = () => {
    setStep(2);
    setToast("Pre-check-in sent. See you at 2:30 PM.");
  };
  const markArrived = () => {
    setStep(3);
    setToast("Marked as arrived. Take a seat; we will call you.");
  };
  return (
    <Box sx={styles.page}>
      <Button
        onClick={() => navigate("/patient-portal/appointments")}
        startIcon={<ChevronLeft size={15} />}
        sx={styles.back}
      >
        Appointments
      </Button>
      <Typography sx={styles.title}>Check in</Typography>
      <CheckInSteps current={step} />
      <Box sx={styles.columns}>
        <Box>
          {step === 1 && (
            <PreCheckInForm
              onSubmit={submitPreCheckIn}
              onNotNow={() => navigate("/patient-portal/appointments")}
            />
          )}
          {step === 2 && <CheckInArrival onArrived={markArrived} />}
          {step === 3 && <CheckInRoom />}
        </Box>
        <TodayVisitSummary arrived={step === 3} />
      </Box>
      <Snackbar
        open={Boolean(toast)}
        autoHideDuration={3500}
        onClose={() => setToast("")}
        message={toast}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      />
    </Box>
  );
}

function PreCheckInForm({
  onSubmit,
  onNotNow,
}: {
  onSubmit: () => void;
  onNotNow: () => void;
}) {
  return (
    <Card
      sx={{ p: 0 }}
      contentSx={{ p: 0 }}
      title={<Box sx={styles.sectionHead}>Pre-check-in</Box>}
    >
      <Box sx={styles.body}>
        <Typography sx={styles.intro}>
          Two minutes now means less time at the front desk. Your answers go to
          {visitFlowMock.provider} before you arrive.
        </Typography>
        <Box sx={styles.divider} />
        <Typography sx={styles.label}>Your details</Typography>
        <Box sx={styles.details}>
          <Box sx={styles.detailItem}>
            Phone<b>{visitFlowMock.phone}</b>
          </Box>
          <Box sx={styles.detailItem}>
            Email<b>{visitFlowMock.email}</b>
          </Box>
          <Box sx={styles.detailItem}>
            Alberta Health card<b>{visitFlowMock.healthCard}</b>
          </Box>
        </Box>
        <Button
          sx={{
            p: 0,
            textTransform: "none",
            color: "#4267B2",
            fontWeight: 600,
          }}
        >
          Something changed? Update your details　›
        </Button>
        <Box sx={styles.divider} />
        <Typography sx={styles.label}>Why you are coming in</Typography>
        <Typography sx={{ color: "#52627A", fontSize: 12, mb: 0.5 }}>
          Anything new since you booked?
        </Typography>
        <TextField
          fullWidth
          multiline
          minRows={2}
          placeholder="New symptoms, or how you have been since your last visit"
          size="small"
        />
        <Box sx={styles.divider} />
        <Typography sx={styles.label}>A few quick questions</Typography>
        {preCheckInQuestions.map((question) => (
          <Box key={question} sx={styles.question}>
            <Typography>{question}</Typography>
            <RadioGroup row defaultValue="no">
              <FormControlLabel
                value="yes"
                control={<Radio size="small" />}
                label="Yes"
              />
              <FormControlLabel
                value="no"
                control={<Radio size="small" />}
                label="No"
              />
            </RadioGroup>
          </Box>
        ))}
        <Box sx={styles.divider} />
        <Typography sx={styles.label}>Medicines and allergies</Typography>
        <CheckboxField label="My medicines and allergies in the portal are up to date" />
        <Box sx={styles.actions}>
          <Button
            variant="outlined"
            onClick={onNotNow}
            sx={{ textTransform: "none" }}
          >
            Not now
          </Button>
          <Button
            variant="contained"
            onClick={onSubmit}
            sx={{ textTransform: "none", bgcolor: "#4267B2" }}
          >
            Submit pre-check-in
          </Button>
        </Box>
      </Box>
    </Card>
  );
}
