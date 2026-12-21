import { Alert, type AlertProps } from "@mui/material";

export interface AlertMessageProps extends Omit<AlertProps, "severity"> {
  severity?: "success" | "error" | "warning" | "info";
  message: string;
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
