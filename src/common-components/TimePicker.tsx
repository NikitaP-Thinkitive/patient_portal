import dayjs, { type Dayjs } from 'dayjs';
import { TimePicker as MuiTimePicker } from '@mui/x-date-pickers/TimePicker';
import type { SxProps, Theme } from '@mui/material';

export interface TimePickerProps {
  label?: string;
  value: string | null;
  onChange: (value: string | null) => void;
  disabled?: boolean;
  required?: boolean;
  ampm?: boolean;
  format?: string;
  minTime?: string;
  maxTime?: string;
  error?: boolean;
  helperText?: string;
  size?: 'small' | 'medium';
  sx?: SxProps<Theme>;
}

export const TimePicker = ({
  label = 'Select Time',
  value,
  onChange,
  disabled = false,
  required = false,
  ampm = true,
  format,
  minTime,
  maxTime,
  error = false,
  helperText,
  size = 'small',
  sx,
}: TimePickerProps) => {
  const parseTime = (time: string | null | undefined): Dayjs | null => {
    if (!time) return null;

    const parsedTime = dayjs(time, 'HH:mm', true);

    return parsedTime.isValid() ? parsedTime : null;
  };

  return (
    <MuiTimePicker
      label={label}
      value={parseTime(value)}
      onChange={(newValue) => {
        onChange(newValue?.isValid() ? newValue.format('HH:mm') : null);
      }}
      disabled={disabled}
      ampm={ampm}
      format={format ?? (ampm ? 'hh:mm A' : 'HH:mm')}
      minTime={parseTime(minTime) ?? undefined}
      maxTime={parseTime(maxTime) ?? undefined}
      slotProps={{
        textField: {
          fullWidth: false,
          required,
          size,
          error,
          helperText,
          sx: [
            {
              width: 200,
              '& .MuiOutlinedInput-root': {
                borderRadius: 2,
              },
            },
            ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
          ],
        },
      }}
    />
  );
};
