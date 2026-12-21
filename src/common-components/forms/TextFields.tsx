import { useId } from "react";
import { Box, Typography } from "@mui/material";
import TextField, { type TextFieldProps } from "@mui/material/TextField";

export interface TextFieldProp extends Omit<
  TextFieldProps,
  "label" | "inputProps" | "InputProps" | "SelectProps"
> {
  label?: string;
  /** Compatibility props used by existing form fields while components migrate to slotProps. */
  inputProps?: Record<string, unknown>;
  InputProps?: Record<string, unknown>;
  SelectProps?: Record<string, unknown>;
}

export const TextFields = ({
  label,
  required = false,
  variant = "outlined",
  size = "medium",
  fullWidth = true,
  margin = "none",
  id,
  inputProps,
  InputProps,
  SelectProps,
  slotProps,
  ...props
}: TextFieldProp) => {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const resolvedSlotProps = {
    ...slotProps,
    ...(inputProps ? { htmlInput: inputProps } : {}),
    ...(InputProps ? { input: InputProps } : {}),
    ...(SelectProps ? { select: SelectProps } : {}),
  };

  return (
    <Box sx={{ width: fullWidth ? "100%" : "auto" }}>
      {label && (
        <Typography
          component="label"
          htmlFor={inputId}
          variant="body2"
          sx={{
            display: "block",
            mb: 0.75,
            fontWeight: 500,
            color: "#475467",
          }}
        >
          {label}
        </Typography>
      )}

      <TextField
        id={inputId}
        required={required}
        variant={variant}
        size={size}
        fullWidth={fullWidth}
        margin={margin}
        {...props}
        slotProps={resolvedSlotProps}
      />
    </Box>
  );
};
