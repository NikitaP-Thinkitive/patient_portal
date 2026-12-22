import { Alert, type AlertProps } from "@mui/material";
import type { ReactNode } from "react";

export interface AlertMessageProps extends Omit<AlertProps, "severity"> {
  severity?: "success" | "error" | "warning" | "info";
  message: ReactNode;
}

export const AlertMessage = ({
  severity = "info",
  message,
  ...props
}: AlertMessageProps) => {
  return (
    <Alert
      severity={severity}
      {...props}
      sx={{
        borderRadius: 2,
        ...props.sx,
      }}
    >
      {message}
    </Alert>
  );
};
