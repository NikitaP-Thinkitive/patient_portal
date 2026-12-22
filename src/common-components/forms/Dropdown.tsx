import { useState } from "react";
import {
  Box,
  Typography,
  FormControl,
  Select,
  MenuItem,
  FormHelperText,
} from "@mui/material";
import type { SxProps, Theme } from "@mui/material";

export interface DropdownOption {
  label: string;
  value: string;
}

export interface DropdownProps {
  label?: string;
  value: string;
  options: DropdownOption[];
  onChange: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  required?: boolean;
  error?: boolean;
  helperText?: string;
  fullWidth?: boolean;
  sx?: SxProps<Theme>;
  selectSx?: SxProps<Theme>;
  fontSize?: number;
  /** Opens the list on click instead of on mouse-down, so a click-away listener around it (a date picker popup) does not close first */
  openOnClick?: boolean;
}

export function Dropdown({
  label,
  value,
  options,
  onChange,
  placeholder = "Select an option",
  disabled = false,
  required = false,
  error = false,
  helperText,
  fullWidth = true,
  sx,
  selectSx,
  fontSize = 9,
  openOnClick = false,
}: DropdownProps) {
  const [open, setOpen] = useState(false);
  const clickToOpen = openOnClick
    ? {
        open,
        // Mouse-down is ignored; the keyboard still opens it
        onOpen: (event: React.SyntheticEvent) =>
          event.type === "keydown" && setOpen(true),
        onClose: () => setOpen(false),
        SelectDisplayProps: { onClick: () => setOpen(true) },
      }
    : {};

  return (
    <Box
      sx={[
        { width: fullWidth ? "100%" : "auto" },
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
    >
      {label && (
        <Typography
          component="label"
          variant="body2"
          sx={{
            display: "block",
            mb: 0.75,
            fontWeight: 500,
            fontSize: "13px",
            color: "#475467",
          }}
        >
          {label}
          {required && " *"}
        </Typography>
      )}

      <FormControl
        fullWidth={fullWidth}
        size="small"
        disabled={disabled}
        required={required}
        error={error}
      >
        <Select
          value={value}
          displayEmpty
          {...clickToOpen}
          onChange={(event) => onChange(event.target.value)}
          sx={[
            {
              height: 38,
              minHeight: 38,
              fontSize: "14px",

              "& .MuiSelect-select": {
                padding: "8px 12px",
                fontSize: "14px",
                minHeight: "unset",
                display: "flex",
                alignItems: "center",
              },

              "& .MuiSelect-icon": {
                fontSize: 20,
              },
            },
            ...(Array.isArray(selectSx)
              ? selectSx
              : selectSx
                ? [selectSx]
                : []),
          ]}
          renderValue={(selected) => {
            if (!selected) {
              return (
                <Typography
                  sx={{ fontSize: `${fontSize}px`, color: "#98A2B3" }}
                >
                  {placeholder}
                </Typography>
              );
            }

            return (
              <Typography sx={{ fontSize: `${fontSize}px`, color: "#344054" }}>
                {options.find((option) => option.value === selected)?.label ??
                  selected}
              </Typography>
            );
          }}
        >
          <MenuItem value="" disabled sx={{ fontSize: `${fontSize}px` }}>
            {placeholder}
          </MenuItem>

          {options.map((option) => (
            <MenuItem
              key={option.value}
              value={option.value}
              sx={{ fontSize: `${fontSize}px` }}
            >
              {option.label}
            </MenuItem>
          ))}
        </Select>

        {helperText && <FormHelperText>{helperText}</FormHelperText>}
      </FormControl>
    </Box>
  );
}
