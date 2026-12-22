import type { ReactNode } from "react";
import { Box, Typography } from "@mui/material";
import { ArrowLeft, Download } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Card } from "../../common-components/forms/Card";
import { visitSummaryStyles as styles } from "./appointments.styles";
import { downloadVisitSummaryPdf } from "./downloadVisitSummaryPdf";
import { visitSummaryMock as summary } from "./appointments.mockData";
import { Buttons as Button } from "../../common-components/buttons/Buttons";

export default function VisitSummaryPage() {
  const navigate = useNavigate();
  return (
    <Box sx={styles.page}>
      <Box
        sx={styles.back}
        onClick={() =>
          navigate("/patient-portal/appointments", { state: { tab: "past" } })
        }
      >
        <ArrowLeft size={15} />
        Past appointments
      </Box>
      <Typography sx={styles.heading}>Visit summary</Typography>
      <Card sx={styles.card} contentSx={{ p: 0 }}>
        <Box sx={styles.header}>
          <Typography sx={styles.title}>{summary.title}</Typography>
          <Button
            variant="outlined"
            startIcon={<Download size={16} />}
            onClick={downloadVisitSummaryPdf}
            sx={styles.button}
          >
            Download PDF
          </Button>
        </Box>
        <Box sx={styles.content}>
          <Box sx={styles.facts}>
            <Box>
              <Typography sx={styles.label}>Date</Typography>
              <Typography sx={styles.value}>{summary.date}</Typography>
            </Box>
            <Box>
              <Typography sx={styles.label}>Provider</Typography>
              <Typography sx={styles.value}>{summary.provider}</Typography>
            </Box>
            <Box>
              <Typography sx={styles.label}>Where</Typography>
              <Typography sx={styles.value}>{summary.location}</Typography>
            </Box>
          </Box>
          <SummarySection title="What we found">
            {summary.finding}
          </SummarySection>
          <SummarySection title="Your vitals">{summary.vitals}</SummarySection>
          <SummarySection title="What we did">
            <ul>
              {summary.actions.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </SummarySection>
          <SummarySection title="Your plan">
            <ul>
              {summary.plan.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </SummarySection>
          <SummarySection title="Follow-up">{summary.followUp}</SummarySection>
        </Box>
      </Card>
    </Box>
  );
}
function SummarySection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <Box sx={styles.section}>
      <Typography sx={styles.label}>{title}</Typography>
      <Box sx={styles.value}>{children}</Box>
    </Box>
  );
}
