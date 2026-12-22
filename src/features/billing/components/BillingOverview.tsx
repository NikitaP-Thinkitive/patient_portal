import { Box, Typography } from "@mui/material";
import { CreditCard, Info, LockKeyhole, RefreshCw } from "lucide-react";
import { Card } from "../../../common-components/forms/Card";
import { Buttons } from "../../../common-components/buttons/Buttons";
import { billingStyles as styles } from "../billing.styles";
import type { PaymentCard } from "../billing.types";
export function BillingOverview({
  card,
  onPay,
  onCards,
  onReplace,
}: {
  card: PaymentCard;
  onPay: () => void;
  onCards: () => void;
  onReplace: () => void;
}) {
  return (
    <Box sx={styles.balanceGrid}>
      <Card title="" sx={{ p: 0 }}>
        <Typography sx={styles.cardTitle}>Balance</Typography>
        <Box sx={styles.balanceBody}>
          <Typography sx={styles.subtle}>Due now</Typography>
          <Typography sx={styles.money}>$25.00</Typography>
          <Typography sx={{ fontSize: 13, mt: 1.5 }}>
            • &nbsp;Sick note · 09/02/2026 visit · due Wed, Sep 23, 2026
          </Typography>
          <Box sx={{ ...styles.info, mt: 1.5 }}>
            <Info size={15} />
            Due today as well: the $60.00 visit fee for your travel medicine
            consult, paid when you join.
          </Box>
          <Box sx={styles.actions}>
            <Buttons
              startIcon={<CreditCard size={15} />}
              onClick={onPay}
              sx={styles.button}
            >
              Pay $25.00
            </Buttons>
          </Box>
        </Box>
      </Card>
      <Card sx={{ p: 0 }}>
        <Typography sx={styles.cardTitle}>Default card</Typography>
        <Box sx={styles.balanceBody}>
          <Box sx={styles.bankCard}>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                fontWeight: 700,
              }}
            >
              <span>{card.brand}</span>
              <span>•••• {card.lastFour}</span>
            </Box>
            <Typography sx={{ fontSize: 12, mt: 0.5, color: "#E1E8F2" }}>
              Expires {card.expires} · {card.name}
            </Typography>
          </Box>
          <Box sx={{ ...styles.info, mt: 1.5 }}>
            <LockKeyhole size={15} />
            Used only when you say so: to book a private visit, pay a visit fee,
            or pay a balance.
          </Box>
          <Box sx={{ ...styles.actions, mt: 1.5 }}>
            <Buttons
              variant="text"
              startIcon={<CreditCard size={15} />}
              onClick={onCards}
              sx={styles.button}
            >
              All cards (4)
            </Buttons>
            <Buttons
              variant="outlined"
              startIcon={<RefreshCw size={15} />}
              onClick={onReplace}
              sx={styles.button}
            >
              Replace card
            </Buttons>
          </Box>
        </Box>
      </Card>
    </Box>
  );
}
