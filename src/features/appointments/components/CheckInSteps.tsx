import { Box } from "@mui/material";
import { Check } from "lucide-react";
import { checkInStepsStyles as styles } from "./style.styles";

interface CheckInStepsProps {
  /** The active step, from 1. One past the last marks every step as done */
  current: number;
  /** Three step names */
  steps?: string[];
}

export function CheckInSteps({
  current,
  steps = ["Pre-check-in", "Arrive", "Room"],
}: CheckInStepsProps) {
  return (
    <Box sx={styles.wrap}>
      {steps.map((label, index) => {
        const step = index + 1;
        const done = step < current;
        const active = step === current;
        return (
          <Box key={label} sx={[styles.step, done ? styles.completed : {}]}>
            <Box
              sx={{
                ...styles.circle,
                ...(done ? styles.done : {}),
                ...(active ? styles.current : {}),
              }}
            >
              {done ? <Check size={15} /> : step}
            </Box>
            {label}
          </Box>
        );
      })}
    </Box>
  );
}
