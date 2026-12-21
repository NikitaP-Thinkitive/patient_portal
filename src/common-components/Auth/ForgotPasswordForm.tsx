import { useState } from 'react';
import { Box, Typography, Link, Stack } from '@mui/material';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import { TextFields } from '../forms/TextFields';
import { Buttons } from '../buttons/Buttons';

interface ForgotPasswordFormProps {
  onBackToLogin?: () => void;
  onSubmit?: (email: string) => void;
  loading?: boolean;
}

export function ForgotPasswordForm({
  onBackToLogin,
  onSubmit,
  loading = false,
}: ForgotPasswordFormProps) {
  const [email, setEmail] = useState('');

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit?.(email);
  };

  return (
    <Box component="form" onSubmit={handleSubmit}>
      <Stack spacing={2}>
        <Link
          component="button"
          type="button"
          underline="none"
          onClick={onBackToLogin}
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1,
            justifyContent: 'flex-start',
            color: '#344563',
            fontSize: 13,
          }}
        >
          <ArrowBackIosNewIcon sx={{ fontSize: 13 }} />
          Back to sign in
        </Link>

        <Typography>Forgot your password?</Typography>

        <Typography variant="body2" color="text.secondary">
          Enter the email you sign in with and we'll send you a 6-digit code.
        </Typography>

        <TextFields
          label="Email"
          placeholder="Enter your email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
          autoComplete="email"
        />

        <Buttons type="submit" fullWidth disabled={loading}>
          {loading ? 'Sending...' : 'Send code'}
        </Buttons>
      </Stack>
    </Box>
  );
}
