import { useState } from "react";
import { Box, Typography } from "@mui/material";
import { Card } from "../../common-components/forms/Card";
import { labOrders } from "./orders.mockData";
import type { LabOrder } from "./orders.types";
import { ordersStyles as styles } from "./orders.styles";
import { OrderList } from "./components/OrderList";
import { OrderDetailPanel } from "./components/OrderDetailPanel";
export default function OrdersPage() {
  const [selected, setSelected] = useState<LabOrder>(labOrders[0]);
  return (
    <Box sx={styles.page}>
      <Typography sx={styles.heading}>Orders</Typography>
      <Card
        sx={styles.card}
        contentSx={{ p: 0, display: "flex", flex: 1, minHeight: 0 }}
      >
        <OrderList
          orders={labOrders}
          selectedId={selected.id}
          onSelect={setSelected}
        />
        <OrderDetailPanel key={selected.id} order={selected} />
      </Card>
    </Box>
  );
}
