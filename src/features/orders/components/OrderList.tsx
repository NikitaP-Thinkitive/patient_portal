import { Box, ButtonBase, Typography } from "@mui/material";
import { FlaskConical } from "lucide-react";
import { StatusBadge } from "../../../common-components/StatusBadge";
import type { LabOrder } from "../orders.types";
import { ordersStyles as styles } from "../orders.styles";
export function OrderList({
  orders,
  selectedId,
  onSelect,
}: {
  orders: LabOrder[];
  selectedId: string;
  onSelect: (order: LabOrder) => void;
}) {
  return (
    <Box component="nav" aria-label="Lab orders" sx={styles.list}>
      {orders.map((order) => (
        <ButtonBase
          key={order.id}
          onClick={() => onSelect(order)}
          sx={[styles.listItem, order.id === selectedId ? styles.selected : {}]}
        >
          <Box sx={styles.icon}>
            <FlaskConical size={17} />
          </Box>
          <Box sx={{ minWidth: 0, textAlign: "left" }}>
            <Typography sx={styles.itemTitle}>{order.name}</Typography>
            <Typography sx={styles.sub}>
              {order.provider} · ordered {order.ordered}
            </Typography>
            <Box sx={styles.statusLine}>
              <StatusBadge
                status={order.state === "released" ? "approved" : "inactive"}
                label={order.status}
                variant="outlined"
                dot
              />
              {order.statusDetail}
            </Box>
          </Box>
        </ButtonBase>
      ))}
    </Box>
  );
}
