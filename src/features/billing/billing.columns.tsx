import type { NavigateFunction } from "react-router-dom";
import { Box, IconButton, Stack } from "@mui/material";
import { Download, Eye } from "lucide-react";

import type { TableColumn } from "../../common-components/ReusableTable";
import { Buttons } from "../../common-components/buttons/Buttons";
import { StatusBadge } from "../../common-components/StatusBadge";

import type { BillingInvoice } from "./billing.types";
import { statementRows } from "./billing.data";
import { billingStyles as styles } from "./billing.styles";
import { downloadBillingPdf } from "./downloadBillingPdf";

import { MoreVertical, Trash2 } from "lucide-react";
import type { PaymentCard } from "./billing.types";

type StatementRow = (typeof statementRows)[number];

export const getInvoiceColumns = (
  navigate: NavigateFunction,
): TableColumn<BillingInvoice>[] => [
  {
    id: "document",
    label: "Document",
    width: "21%",
    render: (r) => (
      <b>
        {r.kind} {r.id}
      </b>
    ),
  },
  {
    id: "service",
    label: "Service",
    width: "27%",
  },
  {
    id: "visit",
    label: "Visit",
    width: "16%",
  },
  {
    id: "amount",
    label: "Amount",
    width: "10%",
    render: (r) => <b>${r.amount.toFixed(2)}</b>,
  },
  {
    id: "status",
    label: "Status",
    width: "12%",
    render: (r) => (
      <StatusBadge
        status={r.status === "Paid" ? "paid" : "unpaid"}
        label={r.status}
        variant="outlined"
        dot
      />
    ),
  },
  {
    id: "actions",
    label: "",
    width: "14%",
    render: (r) => (
      <Stack direction="row" spacing={0.5}>
        <IconButton
          aria-label="View invoice"
          size="small"
          onClick={() =>
            navigate(
              `/patient-portal/billing-invoice-${r.id.replace("INV-", "")}`,
            )
          }
        >
          <Eye size={18} />
        </IconButton>

        <IconButton
          aria-label="Download invoice"
          size="small"
          onClick={() => downloadBillingPdf(r)}
        >
          <Download size={18} />
        </IconButton>
      </Stack>
    ),
  },
];

export const getPaymentColumns = (
  navigate: NavigateFunction,
): TableColumn<StatementRow>[] => [
  {
    id: "date",
    label: "Paid on",
    width: "17%",
    render: (r) => (
      <b>
        {r.date === "08/14/2026" ? "Fri, Aug 14, 2026" : "Wed, Mar 4, 2026"}
      </b>
    ),
  },
  {
    id: "item",
    label: "For",
    width: "30%",
  },
  {
    id: "charged",
    label: "Amount",
    width: "12%",
  },
  {
    id: "paid",
    label: "How",
    width: "34%",
    render: (r) => (
      <span>
        {r.id === "s1"
          ? "Debit card · at the front desk"
          : "Visa ending 4242 · paid online at booking"}
      </span>
    ),
  },
  {
    id: "receipt",
    label: "",
    width: "7%",
    render: (r) => (
      <Buttons
        variant="text"
        size="small"
        onClick={() =>
          navigate(
            `/patient-portal/billing-invoice-${
              r.id === "s1" ? "inv-1032" : "inv-1055"
            }`,
          )
        }
        sx={styles.button}
      >
        Receipt
      </Buttons>
    ),
  },
];

export const statementColumns: TableColumn<StatementRow>[] = [
  {
    id: "date",
    label: "Date",
    width: "34%",
  },
  {
    id: "item",
    label: "Item",
    width: "34%",
  },
  {
    id: "charged",
    label: "Charged",
    width: "16%",
  },
  {
    id: "paid",
    label: "Paid",
    width: "16%",
  },
];

export const getCardColumns = (
  menuId: string,
  setMenuId: (id: string) => void,
  onRemove: (id: string) => void,
): TableColumn<PaymentCard>[] => [
  {
    id: "number",
    label: "Card number",
    width: "36%",
    render: (c) => (
      <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
        <Box
          sx={{
            border: "1px solid #DCE4F0",
            borderRadius: 1,
            px: 1,
            py: 0.25,
            fontSize: 11,
            fontWeight: 800,
          }}
        >
          {c.brand}
        </Box>
        <b>•••• {c.lastFour}</b>
        {c.isDefault && (
          <StatusBadge status="inactive" label="Default" variant="outlined" />
        )}
      </Stack>
    ),
  },
  {
    id: "name",
    label: "Name on card",
    width: "20%",
  },
  {
    id: "expires",
    label: "Expires",
    width: "12%",
  },
  {
    id: "status",
    label: "Status",
    width: "14%",
    render: (c) => (
      <StatusBadge
        status={c.status === "Active" ? "active" : "overdue"}
        label={c.status}
        variant="outlined"
        dot
      />
    ),
  },
  {
    id: "actions",
    label: "",
    width: "12%",
    render: (c) => (
      <Box>
        <IconButton
          aria-label="Card options"
          onClick={() => setMenuId(menuId === c.id ? "" : c.id)}
        >
          <MoreVertical size={18} />
        </IconButton>

        {menuId === c.id && (
          <Buttons
            variant="outlined"
            size="small"
            startIcon={<Trash2 size={14} />}
            onClick={() => {
              onRemove(c.id);
              setMenuId("");
            }}
          >
            Remove
          </Buttons>
        )}
      </Box>
    ),
  },
];
