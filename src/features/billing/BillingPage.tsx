import { useMemo, useState } from "react";
import { Box, Typography } from "@mui/material";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Plus } from "lucide-react";

import { BillingOverview } from "./components/BillingOverview";
import { CardDialog, PayDialog } from "./components/BillingModals";

import {
  getInvoiceColumns,
  getPaymentColumns,
  getCardColumns,
  statementColumns,
} from "./billing.columns";

import { StatusTabs } from "../../common-components/StatusTabs";
import { Card } from "../../common-components/forms/Card";
import { ReusableTable } from "../../common-components/ReusableTable";
import { Buttons } from "../../common-components/buttons/Buttons";

import { billingStyles as styles } from "./billing.styles";

import { cards as initialCards, invoices, statementRows } from "./billing.data";

import type { BillingTab, PaymentCard } from "./billing.types";

const billingTabOptions = [
  { value: "invoices", label: "Invoices & receipts" },
  { value: "payments", label: "Payment history" },
  { value: "statements", label: "Statements" },
  { value: "cards", label: "Cards on file" },
];

function getTab(value: string | null): BillingTab {
  return value === "payments" || value === "statements" || value === "cards"
    ? value
    : "invoices";
}

export default function BillingPage() {
  const [params] = useSearchParams();
  const navigate = useNavigate();

  const tab = getTab(params.get("tab"));

  const invoiceColumns = useMemo(() => getInvoiceColumns(navigate), [navigate]);

  const paymentColumns = useMemo(() => getPaymentColumns(navigate), [navigate]);

  const [paymentCards, setPaymentCards] = useState(initialCards);
  const [menuId, setMenuId] = useState("");

  const cardColumns = useMemo(
    () =>
      getCardColumns(menuId, setMenuId, (id) => {
        setPaymentCards((prev) => prev.filter((card) => card.id !== id));
      }),
    [menuId],
  );

  const [payOpen, setPayOpen] = useState(false);
  const [cardOpen, setCardOpen] = useState(false);
  const [replaceOpen, setReplaceOpen] = useState(false);

  const defaultCard =
    paymentCards.find((card) => card.isDefault) ?? paymentCards[0];

  const saveCard = (data: {
    name: string;
    number: string;
    expires: string;
    makeDefault: boolean;
  }) => {
    const digits = data.number.replace(/\D/g, "");

    if (!data.name || digits.length < 4 || !data.expires) return;

    const next: PaymentCard = {
      id: `card-${Date.now()}`,
      brand: "VISA",
      lastFour: digits.slice(-4),
      name: data.name,
      expires: data.expires,
      status: "Active",
      isDefault: data.makeDefault,
    };

    setPaymentCards((prev) => [
      ...(data.makeDefault
        ? prev.map((card) => ({ ...card, isDefault: false }))
        : prev),
      next,
    ]);

    setCardOpen(false);
    setReplaceOpen(false);
  };

  return (
    <Box sx={styles.page}>
      <Typography sx={styles.heading}>Billing</Typography>

      <Box sx={styles.tabsWrapper}>
        <StatusTabs
          value={tab}
          options={billingTabOptions}
          onChange={(selectedTab) =>
            navigate(
              `/patient-portal/billing${
                selectedTab === "invoices" ? "" : `?tab=${selectedTab}`
              }`,
            )
          }
        />
      </Box>

      {tab === "invoices" ? (
        <>
          <BillingOverview
            card={defaultCard}
            onPay={() => setPayOpen(true)}
            onCards={() => navigate("/patient-portal/billing?tab=cards")}
            onReplace={() => setReplaceOpen(true)}
          />

          <Card sx={{ p: 0, overflow: "hidden" }}>
            <Typography sx={styles.cardTitle}>Invoices and receipts</Typography>

            <ReusableTable
              title="Invoices and receipts"
              rows={invoices}
              totalCount={invoices.length}
              columns={invoiceColumns}
              getRowId={(row) => row.id}
              page={0}
              rowsPerPage={13}
              onPageChange={() => undefined}
              onRowsPerPageChange={() => undefined}
              showSelection={false}
              recordLabel="documents"
              rowHeight={56}
              headerHeight={32}
              tableSx={styles.table}
              containerSx={{ border: 0, borderRadius: 0 }}
              emptyMessage="No invoices or receipts found."
            />
          </Card>
        </>
      ) : tab === "cards" ? (
        <Card sx={{ p: 0, overflow: "hidden" }}>
          <Box>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                px: 1.5,
                py: 1.25,
                borderBottom: "1px solid #EDF1F6",
              }}
            >
              <Typography sx={{ fontWeight: 700 }}>Cards on file</Typography>

              <Buttons
                startIcon={<Plus size={16} />}
                onClick={() => setCardOpen(true)}
                sx={styles.button}
              >
                Add card
              </Buttons>
            </Box>

            <ReusableTable
              title="Cards on file"
              rows={paymentCards}
              totalCount={paymentCards.length}
              columns={cardColumns}
              getRowId={(card) => card.id}
              page={0}
              rowsPerPage={13}
              onPageChange={() => undefined}
              onRowsPerPageChange={() => undefined}
              showSelection={false}
              showFooter={false}
              rowHeight={56}
              headerHeight={32}
              tableSx={styles.table}
              containerSx={{ border: 0, borderRadius: 0 }}
              emptyMessage="No cards on file."
            />
          </Box>
        </Card>
      ) : tab === "payments" ? (
        <Card sx={{ p: 0, overflow: "hidden" }}>
          <ReusableTable
            title="Payment history"
            rows={statementRows.slice(0, 2)}
            totalCount={2}
            columns={paymentColumns}
            getRowId={(row) => row.id}
            page={0}
            rowsPerPage={13}
            onPageChange={() => undefined}
            onRowsPerPageChange={() => undefined}
            showSelection={false}
            recordLabel="payments"
            rowHeight={48}
            headerHeight={32}
            tableSx={styles.table}
            emptyMessage="No payments found."
          />
        </Card>
      ) : (
        <Card
          title="Statement · January to September 2026"
          actions={
            <Buttons variant="outlined" sx={styles.button}>
              Download PDF
            </Buttons>
          }
        >
          <Box sx={styles.summary}>
            <Box>
              <Typography sx={styles.subtle}>Patient</Typography>
              <b>Marisol Vega · MRN 100319</b>
            </Box>

            <Box>
              <Typography sx={styles.subtle}>Charged</Typography>
              <b>$115.00</b>
            </Box>

            <Box>
              <Typography sx={styles.subtle}>Paid</Typography>
              <b>$90.00</b>
            </Box>

            <Box>
              <Typography sx={styles.subtle}>Balance</Typography>
              <b>$25.00</b>
            </Box>
          </Box>

          <ReusableTable
            title="Statement"
            rows={statementRows}
            totalCount={3}
            columns={statementColumns}
            getRowId={(row) => row.id}
            page={0}
            rowsPerPage={13}
            onPageChange={() => undefined}
            onRowsPerPageChange={() => undefined}
            showSelection={false}
            showFooter={false}
            rowHeight={42}
            headerHeight={32}
            tableSx={styles.table}
          />

          <Box sx={{ ...styles.info, mt: 1.5 }}>
            <span>ⓘ</span>
            Services covered by Alberta Health Care are billed to AHCTP by the
            clinic and never appear here.
          </Box>
        </Card>
      )}

      <PayDialog
        open={payOpen}
        onClose={() => setPayOpen(false)}
        invoice={invoices[0]}
        card={defaultCard}
        onPaid={() => setPayOpen(false)}
      />

      <CardDialog
        open={cardOpen}
        onClose={() => setCardOpen(false)}
        onSave={saveCard}
        showDefault
      />

      <CardDialog
        open={replaceOpen}
        onClose={() => setReplaceOpen(false)}
        onSave={saveCard}
        title="Replace your card"
      />
    </Box>
  );
}
