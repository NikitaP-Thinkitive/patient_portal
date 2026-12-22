import type { ReactNode } from "react";
import { Box, Typography } from "@mui/material";
import { ChevronRight } from "lucide-react";
import { homeStyles } from "../home.styles";

export function VisitListRow({
  month,
  day,
  title,
  subtitle,
  badge,
}: {
  month: string;
  day: string;
  title: string;
  subtitle: string;
  badge: string;
}) {
  return (
    <Box sx={homeStyles.appointmentRow}>
      <Box sx={homeStyles.smallDate}>
        <small>{month}</small>
        <b>{day}</b>
      </Box>
      <Box sx={{ flex: 1 }}>
        <b>{title}</b>
        <Typography sx={homeStyles.subText}>{subtitle}</Typography>
      </Box>
      <Box component="span" sx={homeStyles.latePill}>
        ● {badge}
      </Box>
    </Box>
  );
}

export function AttentionItem({
  icon,
  title,
  detail,
  onClick,
}: {
  icon: ReactNode;
  title: string;
  detail: string;
  onClick: () => void;
}) {
  return (
    <Box component="button" onClick={onClick} sx={homeStyles.attentionRow}>
      <Box component="span" sx={homeStyles.attentionIcon}>
        {icon}
      </Box>
      <Box sx={{ flex: 1, minWidth: 0, textAlign: "left" }}>
        <b>{title}</b>
        <Typography sx={homeStyles.subText} noWrap>
          {detail}
        </Typography>
      </Box>
      <ChevronRight size={16} />
    </Box>
  );
}
