import { Box } from "@mui/material";
import { Check } from "lucide-react";
import { checkInStepsStyles as styles } from "./CheckInSteps.styles";

export function CheckInSteps({ current }: { current: 1 | 2 | 3 }) {
  return (
    <Box sx={styles.wrap}>
      {["Pre-check-in", "Arrive", "Room"].map((label, index) => {
        const step = index + 1;
        const done = step < current;
        const active = step === current;
        return (
          <Box
            key={label}
            sx={{ ...styles.step, ...(done ? styles.completed : {}) }}
          >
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
