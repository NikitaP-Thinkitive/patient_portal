
import { Box, IconButton, Typography } from '@mui/material';
import { DateCalendar } from '@mui/x-date-pickers/DateCalendar';
import type { PickersCalendarHeaderProps } from '@mui/x-date-pickers/PickersCalendarHeader';
import type { Dayjs } from 'dayjs';
import type { SxProps, Theme } from '@mui/material';

import KeyboardArrowLeftIcon from '@mui/icons-material/KeyboardArrowLeft';
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';

interface CommonCalendarProps {
  value: Dayjs;
  onChange: (value: Dayjs) => void;
  sx?: SxProps<Theme>;
  minDate?: Dayjs;
  maxDate?: Dayjs;
}

const calendarStyles = {
  container: {
    width: '100%',
    minWidth: 0,
    p: 1,
    border: '1px solid #DBE3EE',
    borderRadius: '9px',
    backgroundColor: '#FFFFFF',
    boxSizing: 'border-box',
    overflow: 'hidden',
  },

  header: {
    width: '100%',
    height: 38,
    display: 'grid',
    gridTemplateColumns: '32px minmax(0, 1fr) 32px',
    alignItems: 'center',
    justifyItems: 'center',
    mb: 0.5,
  },

  arrow: {
    width: 28,
    height: 28,
    color: '#52647A',
    borderRadius: '6px',
    '&:hover': {
      backgroundColor: '#F1F5F9',
    },
  },

  month: {
    fontSize: 12,
    fontWeight: 700,
    color: '#183153',
    textAlign: 'center',
    whiteSpace: 'nowrap',
  },

  calendar: {
    width: '100%',
    height: 'auto',
    maxHeight: 'none',
    m: 0,

    '& .MuiPickersCalendarHeader-root': {
      display: 'none',
    },

    '& .MuiDayCalendar-header': {
      display: 'flex',
      justifyContent: 'space-around',
      width: '100%',
      mb: 0.5,
    },

    '& .MuiDayCalendar-weekDayLabel': {
      width: 29,
      height: 25,
      m: 0,
      fontSize: 10,
      color: '#667085',
    },

    '& .MuiDayCalendar-weekContainer': {
      display: 'flex',
      justifyContent: 'space-around',
      margin: '2px 0',
    },

    '& .MuiPickersDay-root': {
      width: 29,
      minWidth: 29,
      height: 29,
      m: 0,
      borderRadius: '50%',
      fontSize: 10.5,
      color: '#344054',
    },

    '& .MuiPickersDay-root.Mui-selected': {
      backgroundColor: '#4169B2',
      color: '#FFFFFF',
      '&:hover': {
        backgroundColor: '#315A9E',
      },
    },

    '& .MuiPickersDay-today': {
      border: '1px solid #4169B2',
    },

    '& .MuiDayCalendar-slideTransition': {
      minHeight: 160,
    },
  },
};

function CustomCalendarHeader({
  currentMonth,
  onMonthChange,
}: PickersCalendarHeaderProps) {
  return (
    <Box sx={calendarStyles.header}>
      {/* Previous month */}
      <IconButton
        size="small"
        aria-label="Previous month"
        onClick={() =>
          onMonthChange(currentMonth.subtract(1, 'month'))
        }
        sx={calendarStyles.arrow}
      >
        <KeyboardArrowLeftIcon fontSize="small" />
      </IconButton>

      {/* Month and year */}
      <Typography sx={calendarStyles.month}>
        {currentMonth.format('MMMM YYYY')}
      </Typography>

      {/* Next month */}
      <IconButton
        size="small"
        aria-label="Next month"
        onClick={() =>
          onMonthChange(currentMonth.add(1, 'month'))
        }
        sx={calendarStyles.arrow}
      >
        <KeyboardArrowRightIcon fontSize="small" />
      </IconButton>
    </Box>
  );
}

export function CommonCalendar({
  value,
  onChange,
  sx,
  minDate,
  maxDate,
}: CommonCalendarProps) {
  return (
    <Box
      sx={[
        calendarStyles.container,
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
    >
      <DateCalendar
        value={value}
        onChange={(next) => next && onChange(next)}
        minDate={minDate}
        maxDate={maxDate}
        showDaysOutsideCurrentMonth
        fixedWeekNumber={5}
        views={['day']}
        slots={{
          calendarHeader: CustomCalendarHeader,
        }}
        sx={calendarStyles.calendar}
      />
    </Box>
  );
}
