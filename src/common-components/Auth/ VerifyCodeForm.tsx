import { useEffect, useState } from "react";
import { Box, Typography, Link, Stack } from "@mui/material";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";

import { TextFields } from "../forms/TextFields";
import { Buttons } from "../buttons/Buttons";

interface VerifyCodeFormProps {
  email: string;
  onBack?: () => void;
  onVerify?: (code: string) => void;
  onResend?: () => void;
  loading?: boolean;
}

export function VerifyCodeForm({
  email,
  onBack,
  onVerify,
  onResend,
  loading = false,
}: VerifyCodeFormProps) {
  const [code, setCode] = useState("");
  const [countdown, setCountdown] = useState(60);

  useEffect(() => {
    if (countdown <= 0) return;

    const timer = window.setTimeout(() => {
      setCountdown((previous) => previous - 1);
    }, 1000);

    return () => window.clearTimeout(timer);
  }, [countdown]);

  const maskedEmail = (value: string) => {
    const [name, domain] = value.split("@");

    if (!name || !domain) return value;

    return `${name.slice(0, 1)}${"*".repeat(Math.max(name.length - 1, 4))}@${domain}`;
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!/^\d{6}$/.test(code)) return;

    onVerify?.(code);
  };

  const handleResend = () => {
    onResend?.();
    setCode("");
    setCountdown(60);
  };

  return (
    <Box component="form" onSubmit={handleSubmit}>
      <Stack spacing={2}>
        <Link
          component="button"
          type="button"
          underline="none"
          onClick={onBack}
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-start",
            gap: 1,
            color: "#344563",
            fontSize: 13,
          }}
        >
          <ArrowBackIosNewIcon sx={{ fontSize: 13 }} />
          Back
        </Link>

        <Typography>Enter your code</Typography>

        <Typography variant="body2" color="text.secondary">
          We sent a 6-digit code to {maskedEmail(email)}.
        </Typography>

        <TextFields
          label="6-digit code"
          placeholder=""
          value={code}
          onChange={(event) =>
            setCode(event.target.value.replace(/\D/g, "").slice(0, 6))
          }
          required
        />

        <Buttons
          type="submit"
          fullWidth
          disabled={loading || code.length !== 6}
        >
          {loading ? "Verifying..." : "Verify code"}
        </Buttons>

        <Box>
          {countdown > 0 ? (
            <Typography variant="body2" color="text.secondary">
              Resend code in {countdown}s
            </Typography>
          ) : (
            <Link
              component="button"
              type="button"
              underline="hover"
              onClick={handleResend}
            >
              Resend code
            </Link>
          )}
        </Box>
      </Stack>
    </Box>
  );
}
