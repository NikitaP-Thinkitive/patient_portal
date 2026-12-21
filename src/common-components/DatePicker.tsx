import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker as MuiDatePicker } from "@mui/x-date-pickers/DatePicker";
import dayjs, { type Dayjs } from "dayjs";
import type { SxProps, Theme } from "@mui/material";
import type { SystemStyleObject } from "@mui/system";
import { DatePickerHeader } from "./DatePickerHeader";

const popupStyle: SystemStyleObject<Theme> = {
  width: 290,
  p: "12px",
  border: "1px solid #E2E8F0",
  borderRadius: "12px",
  boxShadow: "0 4px 12px rgba(24,43,70,0.08), 0 12px 24px rgba(24,43,70,0.06)",
  "& .MuiDateCalendar-root": { width: 264, maxHeight: "none", height: "auto" },
  "& .MuiPickersFadeTransitionGroup-root": { overflow: "visible" },
  "& .MuiDayCalendar-header": { gap: "2px", mb: "2px" },
  "& .MuiPickersSlideTransition-root": { minHeight: 226 },
  "& .MuiDayCalendar-weekDayLabel": {
    width: 36,
    height: 20,
    m: 0,
    fontSize: 10,
    lineHeight: "12px",
    fontWeight: 600,
    color: "#5F6E85",
  },
  "& .MuiDayCalendar-weekContainer": {
    gap: "2px",
    m: "0 0 2px",
    "&:last-of-type": { mb: 0 },
  },
  "& .MuiPickerDay-root": {
    width: 36,
    height: 36,
    m: 0,
    fontSize: 12,
    color: "#162B47",
    "&.MuiPickerDay-dayOutsideMonth": { color: "#94A3B8" },
    "&.MuiPickerDay-today": {
      border: 0,
      boxShadow: "inset 0 0 0 1px #3F66AF",
      color: "primary.main",
      fontWeight: 600,
    },
    "&:not(.Mui-selected):focus": { bgcolor: "transparent" },
    "&.Mui-selected": {
      bgcolor: "primary.main",
      color: "#FFFFFF",
      fontWeight: 600,
    },
  },
  "& .MuiDialogActions-root": {
    justifyContent: "space-between",
    mt: "8px",
    p: 0,
    pt: "12px",
    borderTop: "1px solid #F1F5F9",
    "& .MuiButton-root": {
      minWidth: 0,
      height: 32,
      py: 0,
      px: "12px",
      border: "1px solid transparent",
      lineHeight: "14.4px",
      borderRadius: "8px",
      fontSize: 12,
      fontWeight: 600,
      color: "#475569",
      textTransform: "none",
    },
  },
};

export interface DatePickerProps {
  label?: string;
  value: Date | null;
  onChange: (date: Date | null) => void;
  minDate?: Date;
  maxDate?: Date;
  disabled?: boolean;
  required?: boolean;
  error?: boolean;
  helperText?: string;
  fullWidth?: boolean;
  sx?: SxProps<Theme>;
}

export function DatePicker({
  label,
  value,
  onChange,
  minDate,
  maxDate,
  disabled = false,
  required = false,
  error = false,
  helperText,
  fullWidth = true,
  sx,
}: DatePickerProps) {
  const toDayjs = (date?: Date | null): Dayjs | null => {
    return date ? dayjs(date) : null;
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <MuiDatePicker
        label={label}
        value={toDayjs(value)}
        onChange={(newValue) => {
          onChange(newValue && newValue.isValid() ? newValue.toDate() : null);
        }}
        format="MM/DD/YYYY"
        views={["day"]}
        showDaysOutsideCurrentMonth
        fixedWeekNumber={6}
        slots={{ calendarHeader: DatePickerHeader }}
        minDate={toDayjs(minDate) ?? undefined}
        maxDate={toDayjs(maxDate) ?? undefined}
        disabled={disabled}
        slotProps={{
          desktopPaper: { sx: popupStyle },
          actionBar: { actions: ["today", "clear"] },
          textField: {
            fullWidth,
            required,
            error,
            helperText,
            size: "small",
            sx: [
              {
                "& .MuiPickersInputBase-root": {
                  height: "26px !important",
                  minHeight: "26px !important",
                  padding: "0 4px 0 0 !important",
                  boxSizing: "border-box",
                  borderRadius: "6px",
                },
                "& .MuiPickersInputBase-input": {
                  height: "100%",
                  minWidth: 0,
                  boxSizing: "border-box",
                  padding: "0 8px !important",
                  fontSize: "9px !important",
                  lineHeight: "26px",
                },
                "& .MuiInputAdornment-root": { margin: 0 },
                "& .MuiIconButton-root": {
                  width: "22px",
                  height: "22px",
                  padding: "3px",
                  marginRight: "1px",
                },
                "& .MuiSvgIcon-root": { fontSize: "15px" },
                "& .MuiFormHelperText-root": {
                  fontSize: "12px",
                  marginTop: "2px",
                },
                "& input::placeholder": { fontSize: "12px", opacity: 1 },
                "& .MuiPickersSectionList-root": {
                  fontSize: "12px !important",
                  lineHeight: "26px !important",
                },
                "& .MuiPickersSectionList-section": {
                  fontSize: "12px !important",
                },
                "& .MuiPickersSectionList-sectionContent": {
                  fontSize: "12px !important",
                },
                "& .MuiPickersInputBase-sectionsContainer": {
                  fontSize: "12px !important",
                },
              },
              ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
            ],
          },
        }}
      />
    </LocalizationProvider>
  );
}
