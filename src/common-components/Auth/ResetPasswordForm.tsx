import { useState, type FormEvent } from "react";
import { Box, Stack, Typography } from "@mui/material";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";

import { TextFields } from "../forms/TextFields";
import { Buttons } from "../buttons/Buttons";

interface ResetPasswordFormProps {
  onSubmit?: (password: string) => void;
  loading?: boolean;
}

export function ResetPasswordForm({
  onSubmit,
  loading = false,
}: ResetPasswordFormProps) {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const requirements = [
    {
      label: "At least 8 characters",
      valid: password.length >= 8,
    },
    {
      label: "One uppercase letter",
      valid: /[A-Z]/.test(password),
    },
    {
      label: "One lowercase letter",
      valid: /[a-z]/.test(password),
    },
    {
      label: "One number",
      valid: /\d/.test(password),
    },
    {
      label: "One special character",
      valid: /[^A-Za-z0-9]/.test(password),
    },
    {
      label: "Passwords match",
      valid: password.length > 0 && password === confirmPassword,
    },
  ];

  const allRequirementsMet = requirements.every(
    (requirement) => requirement.valid,
  );

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);

    if (!allRequirementsMet) return;

    onSubmit?.(password);
  };

  return (
    <Box component="form" onSubmit={handleSubmit}>
      <Stack spacing={2}>
        <Box>
          <Typography
            sx={{
              fontSize: 18,
              fontWeight: 600,
              color: "#172B4D",
              mb: 0.75,
            }}
          >
            Set a new password
          </Typography>

          <Typography
            sx={{
              fontSize: 13,
              color: "#44546F",
            }}
          >
            Choose one you don't use anywhere else.
          </Typography>
        </Box>

        <TextFields
          label="New password"
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
          autoComplete="new-password"
          sx={{
            "& .MuiOutlinedInput-root": {
              borderRadius: "6px",
            },
          }}
        />

        <Box
          sx={{
            border: "1px solid #DCE4F0",
            borderRadius: "7px",
            backgroundColor: "#F7F9FC",
            p: 1.5,
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              mb: 0.75,
            }}
          >
            <LockOutlinedIcon sx={{ fontSize: 15, color: "#64748B" }} />

            <Typography
              sx={{
                fontSize: 12,
                fontWeight: 600,
                color: "#172B4D",
              }}
            >
              Your password must have
            </Typography>
          </Box>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
              columnGap: 1.5,
              rowGap: 0.5,
              pl: 0.5,
            }}
          >
            {requirements.map((requirement) => (
              <Box
                key={requirement.label}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 0.75,
                }}
              >
                <Typography
                  sx={{
                    fontSize: 13,
                    color: requirement.valid ? "#16A36A" : "#64748B",
                  }}
                >
                  {requirement.valid ? "✓" : "◦"}
                </Typography>

                <Typography
                  sx={{
                    fontSize: 12,
                    color: requirement.valid ? "#16845B" : "#44546F",
                  }}
                >
                  {requirement.label}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>

        <TextFields
          label="Confirm new password"
          type="password"
          value={confirmPassword}
          onChange={(event) => setConfirmPassword(event.target.value)}
          required
          autoComplete="new-password"
          error={submitted && password !== confirmPassword}
          helperText={
            submitted && password !== confirmPassword
              ? "Passwords do not match"
              : ""
          }
          sx={{
            "& .MuiOutlinedInput-root": {
              borderRadius: "6px",
            },
          }}
        />

        {submitted && !allRequirementsMet && password === confirmPassword && (
          <Typography sx={{ fontSize: 12, color: "#D32F2F" }}>
            Please meet all password requirements.
          </Typography>
        )}

        <Buttons
          type="submit"
          fullWidth
          disabled={loading || !allRequirementsMet}
        >
          {loading ? "Saving..." : "Save password"}
        </Buttons>
      </Stack>
    </Box>
  );
}
