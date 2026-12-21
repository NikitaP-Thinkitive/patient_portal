import { useState } from "react";
import { Box, Typography, Link, Stack } from "@mui/material";

import { TextFields } from "../forms/TextFields";
import { Buttons } from "../buttons/Buttons";

export interface LoginFormProps {
  onSubmit?: (values: { email: string; password: string }) => void;
  onForgotPassword?: () => void;
  onSignUp?: () => void;
  loading?: boolean;
}

export function LoginForm({
  onSubmit,
  onForgotPassword,
  loading = false,
}: LoginFormProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    setShowPassword;
    event.preventDefault();

    onSubmit?.({ email, password });
  };

  return (
    <Box component="form" onSubmit={handleSubmit}>
      <Stack spacing={3}>
        <Box>
          <Typography>Sign in</Typography>

          <Typography>To the Crystal Urgent Care provider portal.</Typography>
        </Box>

        <TextFields
          label="Email"
          placeholder="Enter your email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
          autoComplete="email"
        />

        <Box>
          <TextFields
            label="Password"
            placeholder="Enter your password"
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
            autoComplete="current-password"
          />

          <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 1 }}>
            <Link
              component="button"
              type="button"
              underline="hover"
              onClick={onForgotPassword}
            >
              Forgot Password?
            </Link>
          </Box>
        </Box>

        <Buttons type="submit" fullWidth disabled={loading}>
          Sign in
        </Buttons>
      </Stack>
    </Box>
  );
}
