import Button, { type ButtonProps } from '@mui/material/Button';

export const Buttons = ({
  children,
  variant = 'contained',
  startIcon,
  endIcon,
  size = 'medium',
  type = 'button',
  ...props
}: ButtonProps) => {
  return (
    <Button
      variant={variant}
      size={size}
      type={type}
      startIcon={startIcon}
      endIcon={endIcon}
      {...props}
    >
      {children}
    </Button>
  );
};
