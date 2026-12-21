import { Box, IconButton } from "@mui/material";
import type { SystemStyleObject } from "@mui/system";
import type { Theme } from "@mui/material";
import type { PickersCalendarHeaderProps } from "@mui/x-date-pickers/PickersCalendarHeader";
import dayjs from "dayjs";
import { Dropdown } from "./forms/Dropdown";

const MONTHS = Array.from({ length: 12 }, (_, index) => ({
  label: dayjs().month(index).format("MMMM"),
  value: String(index),
}));
const YEAR_SPAN = 10;

const style: Record<string, SystemStyleObject<Theme>> = {
  header: { display: "flex", alignItems: "center", gap: "6px", mb: 1 },
  arrow: {
    width: 26,
    height: 26,
    border: "1px solid #E2E8F0",
    borderRadius: "6px",
    color: "#475569",
    fontSize: 14,
    lineHeight: 1,
  },
  selects: { flex: 1, minWidth: 0, display: "flex", gap: "4px" },
  // The month is wider, so "September" is not cut off
  month: { flex: "0 0 122px" },
  year: { flex: 1, minWidth: 0 },
  selectBox: {
    height: 32,
    minHeight: 32,
    borderRadius: "8px",
    "& .MuiOutlinedInput-notchedOutline": { borderColor: "#E2E8F0" },
    "& .MuiSelect-select": {
      py: 0,
      pl: "10px",
      pr: "26px !important",
      minWidth: 0,
    },
    "& .MuiSelect-select .MuiTypography-root": {
      fontWeight: 500,
      color: "#162B47",
      overflow: "hidden",
      textOverflow: "ellipsis",
    },
    "& .MuiSelect-icon": { fontSize: 16, right: 8, color: "#5F6E85" },
  },
};

/** Calendar top row of the design: previous / month / year / next, in place of MUI's title */
export function DatePickerHeader({
  currentMonth,
  onMonthChange,
  minDate,
  maxDate,
}: PickersCalendarHeaderProps) {
  const month = dayjs(currentMonth);
  const firstYear = minDate ? dayjs(minDate).year() : month.year() - YEAR_SPAN;
  const lastYear = maxDate ? dayjs(maxDate).year() : month.year() + YEAR_SPAN;
  const years = Array.from({ length: lastYear - firstYear + 1 }, (_, index) => {
    const year = lastYear - index;
    return { label: String(year), value: String(year) };
  });

  return (
    <Box sx={style.header}>
      <IconButton
        aria-label="Previous month"
        sx={style.arrow}
        onClick={() => onMonthChange(month.subtract(1, "month"))}
      >
        ‹
      </IconButton>
      <Box sx={style.selects}>
        <Dropdown
          sx={style.month}
          selectSx={style.selectBox}
          fontSize={14}
          openOnClick
          value={String(month.month())}
          options={MONTHS}
          onChange={(value) => onMonthChange(month.month(Number(value)))}
        />
        <Dropdown
          sx={style.year}
          selectSx={style.selectBox}
          fontSize={14}
          openOnClick
          value={String(month.year())}
          options={years}
          onChange={(value) => onMonthChange(month.year(Number(value)))}
        />
      </Box>
      <IconButton
        aria-label="Next month"
        sx={style.arrow}
        onClick={() => onMonthChange(month.add(1, "month"))}
      >
        ›
      </IconButton>
    </Box>
  );
}
