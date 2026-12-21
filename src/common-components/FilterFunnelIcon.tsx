import { SvgIcon, type SvgIconProps } from "@mui/material";

export function FilterFunnelIcon(props: SvgIconProps) {
  return (
    <SvgIcon viewBox="0 0 24 24" {...props}>
      <path
        d="M4 5h16l-6 7v5.5l-4 2.5V12L4 5Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </SvgIcon>
  );
}
