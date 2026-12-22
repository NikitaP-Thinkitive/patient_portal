import { useState } from "react";
import { Box, IconButton, InputAdornment, Typography } from "@mui/material";
import { Eye, EyeOff, LockKeyhole } from "lucide-react";
import { Card } from "../../../common-components/forms/Card";
import { Buttons } from "../../../common-components/buttons/Buttons";
import { TextFields } from "../../../common-components/forms/TextFields";
import { accountStyles as s } from "../accountInfo.styles";
export function PasswordPage() {
  const [visible, setVisible] = useState(false);
  return (
    <Card sx={s.card}>
      <Typography sx={s.cardTitle}>Change password</Typography>
      <Box sx={s.body}>
        <Box sx={{ display: "grid", gap: 1.5, maxWidth: 420 }}>
          {["Current password", "New password", "Confirm new password"].map(
            (label) => (
              <TextFields
                key={label}
                label={label}
                sx={s.field}
                required
                type={visible ? "text" : "password"}
                size="small"
                slotProps={{
                  input: {
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          size="small"
                          onClick={() => setVisible((v) => !v)}
                        >
                          {visible ? <EyeOff size={16} /> : <Eye size={16} />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  },
                }}
              />
            ),
          )}
        </Box>
        <Box
          sx={{
            display: "inline-flex",
            flexDirection: "column",
            gap: 0.5,
            p: 1.5,
            bgcolor: "#EDF6FF",
            border: "1px solid #D6E8FF",
            borderRadius: 1.5,
            mt: 1.5,
          }}
        >
          <Typography
            sx={{
              fontSize: 13,
              fontWeight: 700,
              display: "flex",
              alignItems: "center",
              gap: 0.75,
            }}
          >
            <LockKeyhole size={15} />
            Your password must have
          </Typography>
          <Typography sx={s.label}>
            • &nbsp;At least 12 characters
            <br />• &nbsp;At least one number
            <br />• &nbsp;At least one symbol, like ! or #
          </Typography>
        </Box>
        <Box sx={s.actions}>
          <Buttons onClick={() => undefined}>Update password</Buttons>
        </Box>
      </Box>
    </Card>
  );
}
