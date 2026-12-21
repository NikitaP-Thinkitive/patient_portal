import {
  Checkbox as MuiCheckbox,
  FormControlLabel,
  type CheckboxProps as MuiCheckboxProps,
  type SxProps,
  type Theme,
} from "@mui/material";
import type { ReactNode } from "react";

export interface CheckboxFieldProps {
  label: ReactNode;
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
  name?: string;
  size?: MuiCheckboxProps["size"];
  color?: MuiCheckboxProps["color"];
  sx?: SxProps<Theme>;
  checkboxSx?: SxProps<Theme>;
}

export function CheckboxField({
  label,
  checked,
  defaultChecked,
  onChange,
  disabled = false,
  name,
  size = "small",
  color = "primary",
  sx,
  checkboxSx,
}: CheckboxFieldProps) {
  return (
    <FormControlLabel
      label={label}
      disabled={disabled}
      sx={sx}
      control={
        <MuiCheckbox
          name={name}
          checked={checked}
          defaultChecked={defaultChecked}
          onChange={(event) => onChange?.(event.target.checked)}
          disabled={disabled}
          size={size}
          color={color}
          sx={checkboxSx}
        />
      }
    />
  );
}
