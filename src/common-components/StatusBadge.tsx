import { Box } from "@mui/material";

export type StatusType =
  | "active"
  | "inactive"
  | "pending"
  | "completed"
  | "cancelled"
  | "rejected"
  | "approved"
  | "paid"
  | "unpaid"
  | "overdue";

interface StatusBadgeProps {
  status: StatusType;
  label?: string;
  size?: "small" | "medium";
  /** `outlined` is the compact bordered pill with no dot; the default look is unchanged */
  variant?: "soft" | "outlined";
  /** A small dot before the text, for the `outlined` look */
  dot?: boolean;
}

const statusStyles: Record<
  StatusType,
  { background: string; color: string; dot: string }
> = {
  active: {
    background: "#E8F7EE",
    color: "#218653",
    dot: "#218653",
  },
  inactive: {
    background: "#F1F2F4",
    color: "#667085",
    dot: "#667085",
  },
  pending: {
    background: "#FFF4E5",
    color: "#B76E00",
    dot: "#E99A22",
  },
  completed: {
    background: "#E8F1FF",
    color: "#2457A6",
    dot: "#2457A6",
  },
  cancelled: {
    background: "#FDECEC",
    color: "#D14343",
    dot: "#D14343",
  },
  rejected: {
    background: "#FDECEC",
    color: "#D14343",
    dot: "#D14343",
  },
  approved: {
    background: "#E8F7EE",
    color: "#218653",
    dot: "#218653",
  },
  paid: {
    background: "#E8F7EE",
    color: "#218653",
    dot: "#218653",
  },
  unpaid: {
    background: "#FFF4E5",
    color: "#B76E00",
    dot: "#E99A22",
  },
  overdue: {
    background: "#FDECEC",
    color: "#D14343",
    dot: "#D14343",
  },
};

const outlinedStyles: Record<
  StatusType,
  { background: string; color: string; border: string }
> = {
  active: { background: "#ECFDF3", color: "#067647", border: "#ABEFC6" },
  approved: { background: "#ECFDF3", color: "#067647", border: "#ABEFC6" },
  paid: { background: "#ECFDF3", color: "#067647", border: "#ABEFC6" },
  inactive: { background: "#F1F5F9", color: "#475569", border: "#E2E8F0" },
  pending: { background: "#FFFAEB", color: "#B54708", border: "#FEDF89" },
  unpaid: { background: "#FFFAEB", color: "#B54708", border: "#FEDF89" },
  cancelled: { background: "#FEF3F2", color: "#B42318", border: "#FDA29B" },
  rejected: { background: "#FEF3F2", color: "#B42318", border: "#FDA29B" },
  overdue: { background: "#FEF3F2", color: "#B42318", border: "#FDA29B" },
  completed: { background: "#E9F8FF", color: "#045274", border: "#C5EEFF" },
};

export const StatusBadge = ({
  status,
  label,
  size = "small",
  variant = "soft",
  dot = false,
}: StatusBadgeProps) => {
  const styles = statusStyles[status];
  const text = label ?? status.charAt(0).toUpperCase() + status.slice(1);

  if (variant === "outlined") {
    const outlined = outlinedStyles[status];
    return (
      <Box
        component="span"
        sx={{
          display: "inline-flex",
          alignItems: "center",
          height: 16,
          px: "7px",
          border: `1px solid ${outlined.border}`,
          borderRadius: "999px",
          backgroundColor: outlined.background,
          color: outlined.color,
          gap: "6px",
          fontSize: 11,
          fontWeight: 500,
          lineHeight: "11px",
          whiteSpace: "nowrap",
        }}
      >
        {dot && (
          <Box
            component="span"
            sx={{
              width: 5,
              height: 5,
              borderRadius: "50%",
              backgroundColor: outlined.color,
            }}
          />
        )}
        {text}
      </Box>
    );
  }

  return (
    <Box
      component="span"
      sx={{
        display: "inline-flex",
        alignItems: "center",
        gap: 0.75,
        width: "fit-content",
        px: size === "small" ? 1.25 : 1.75,
        py: size === "small" ? 0.5 : 0.75,
        borderRadius: "20px",
        backgroundColor: styles.background,
        color: styles.color,
        fontSize: size === "small" ? 12 : 13,
        fontWeight: 600,
        lineHeight: 1.4,
        whiteSpace: "nowrap",
      }}
    >
      <Box
        component="span"
        sx={{
          width: 6,
          height: 6,
          borderRadius: "50%",
          backgroundColor: styles.dot,
        }}
      />
      {text}
    </Box>
  );
};
