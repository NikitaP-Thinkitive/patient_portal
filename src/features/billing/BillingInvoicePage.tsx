import { useMemo, useState } from "react";
import {
  Box,
  Checkbox,
  FormControlLabel,
  Radio,
  RadioGroup,
  Typography,
} from "@mui/material";
import { ArrowLeft, Download, CreditCard, Info, Send } from "lucide-react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { Card } from "../../common-components/forms/Card";
import { Buttons } from "../../common-components/buttons/Buttons";
import { billingStyles as styles } from "./billing.styles";
import { invoices } from "./billing.data";
import { PayDialog } from "./components/BillingModals";
import { cards } from "./billing.data";
import { CommonDialog } from "../../common-components/ CommonDialog";
export default function BillingInvoicePage() {
  const routeParams = useParams();
  const location = useLocation();
  const isSendPage = location.pathname.endsWith("billing-send");
  const pathInvoiceId = location.pathname.split("billing-invoice-")[1];
  const invoiceId = (
    routeParams.invoiceId ??
    routeParams["*"] ??
    pathInvoiceId ??
    "inv-1056"
  ).replace(/^inv-/i, "");
  const navigate = useNavigate();
  const [payOpen, setPayOpen] = useState(false);
  const invoice = useMemo(
    () =>
      (isSendPage
        ? invoices.find((r) => r.id === "INV-1055")
        : invoices.find((r) =>
            r.id
              .toLowerCase()
              .endsWith(invoiceId.toLowerCase().replace(/^inv-/, "")),
          )) ?? invoices[0],
    [invoiceId, isSendPage],
  );
  const paid = invoice.status === "Paid";
  const [sendOpen, setSendOpen] = useState(isSendPage);
  return (
    <Box sx={styles.page}>
      <Buttons
        variant="text"
        startIcon={<ArrowLeft size={16} />}
        onClick={() => navigate("/patient-portal/billing")}
        sx={{ ...styles.button, alignSelf: "flex-start" }}
      >
        Billing
      </Buttons>
      <Typography sx={styles.heading}>Billing</Typography>
      <Card sx={{ p: 0, overflow: "hidden" }}>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            p: 2,
            borderBottom: "1px solid #EDF1F6",
            gap: 2,
            flexWrap: "wrap",
          }}
        >
          <Typography sx={{ fontSize: 19, fontWeight: 700 }}>
            {invoice.kind} {invoice.id}
          </Typography>
          <Box sx={{ display: "flex", gap: 1 }}>
            <Buttons
              variant="outlined"
              startIcon={<Download size={16} />}
              sx={styles.button}
            >
              Download PDF
            </Buttons>
            {paid ? (
              <Buttons
                startIcon={<Send size={16} />}
                onClick={() => {
                  setSendOpen(true);
                  navigate("/patient-portal/billing-send");
                }}
                sx={styles.button}
              >
                Send to my insurer
              </Buttons>
            ) : (
              <Buttons
                startIcon={<CreditCard size={16} />}
                onClick={() => setPayOpen(true)}
                sx={styles.button}
              >
                Pay ${invoice.amount.toFixed(2)}
              </Buttons>
            )}
          </Box>
        </Box>
        <Box sx={{ p: 2.5 }}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              borderBottom: "1px solid #EDF1F6",
              pb: 2,
              gap: 2,
            }}
          >
            <Box>
              <b>Crystal Urgent Care</b>
              <Typography>Address to be confirmed</Typography>
            </Box>
            <Box sx={{ textAlign: "right" }}>
              <Typography sx={styles.subtle}>
                {paid ? "Paid" : "Amount due"}
              </Typography>
              <Typography sx={styles.money}>
                ${invoice.amount.toFixed(2)}
              </Typography>
            </Box>
          </Box>
          <Box sx={styles.detailGrid}>
            {[
              ["Patient", "Marisol Vega · MRN 100319"],
              ["Issued", invoice.issued],
              ["Service", invoice.service],
              ["Visit", `${invoice.visit} · ${invoice.provider}`],
              [paid ? "Paid" : "Due", invoice.due ?? invoice.payment ?? "—"],
            ].map(([label, value]) => (
              <Box key={label}>
                <Typography sx={styles.subtle}>{label}</Typography>
                <Typography sx={{ fontSize: 13, fontWeight: 500 }}>
                  {value}
                </Typography>
              </Box>
            ))}
          </Box>
          <Box sx={styles.info}>
            <Info size={16} />
            Not covered by Alberta Health Care (AHCIP).{" "}
            {paid
              ? "You can claim it from your own extended-health plan with this receipt."
              : "Pay it in the portal, or at the front desk."}
          </Box>
        </Box>
      </Card>
      <PayDialog
        open={payOpen}
        onClose={() => setPayOpen(false)}
        invoice={invoice}
        card={cards[0]}
        onPaid={() => setPayOpen(false)}
      />
      <CommonDialog
        open={sendOpen}
        onClose={() => {
          setSendOpen(false);
          if (isSendPage)
            navigate(
              `/patient-portal/billing-invoice-${invoice.id.replace("INV-", "")}`,
            );
        }}
        title="Send this receipt to your insurer"
        maxWidth="xs"
        contentSx={{ p: 0 }}
        actions={
          <Box
            sx={{
              display: "flex",
              justifyContent: "flex-end",
              gap: 1,
              p: 1.5,
              borderTop: "1px solid #EDF1F6",
            }}
          >
            <Buttons
              variant="outlined"
              onClick={() => {
                setSendOpen(false);
                navigate(
                  `/patient-portal/billing-invoice-${invoice.id.replace("INV-", "")}`,
                );
              }}
            >
              Cancel
            </Buttons>
            <Buttons
              startIcon={<Send size={15} />}
              onClick={() => {
                setSendOpen(false);
                navigate("/patient-portal/billing");
              }}
            >
              Send receipt
            </Buttons>
          </Box>
        }
      >
        <Box sx={{ display: "grid", gap: 1.5, p: 2.5 }}>
          <Box
            sx={{
              bgcolor: "#F8FAFC",
              p: 1.5,
              borderRadius: 1.5,
              display: "flex",
              justifyContent: "space-between",
              gap: 1,
            }}
          >
            <Box>
              <Typography sx={{ fontWeight: 700 }}>
                Receipt {invoice.id} · {invoice.service}
              </Typography>
              <Typography variant="body2">
                {invoice.visit} · {invoice.provider}
              </Typography>
            </Box>
            <b>${invoice.amount.toFixed(2)}</b>
          </Box>
          <Typography variant="body2">Send to</Typography>
          <RadioGroup defaultValue="sunlife">
            <FormControlLabel
              value="sunlife"
              control={<Radio size="small" />}
              label="Sun Life (group benefits) · Plan 77120 · Member 0004 8213"
            />
            <FormControlLabel
              value="other"
              control={<Radio size="small" />}
              label="Another insurer"
            />
          </RadioGroup>
          <FormControlLabel
            control={<Checkbox size="small" defaultChecked />}
            label="Email me a copy"
          />
        </Box>
      </CommonDialog>
    </Box>
  );
}
