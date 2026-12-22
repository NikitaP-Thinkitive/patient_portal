import { Box, Typography } from "@mui/material";
import { CircleCheck } from "lucide-react";
import { Link, Navigate, useParams } from "react-router-dom";

import { AlertMessage } from "../../common-components/AlertMessage";
import { BackChevronIcon } from "../../common-components/icons/BackChevronIcon";
import { Card } from "../../common-components/forms/Card";
import { StatusBadge } from "../../common-components/StatusBadge";
import { AboutFormCard } from "./components/AboutFormCard";
import { useFormsData } from "./forms.mock";
import { formsStyles as styles } from "./forms.styles";
import type { Fact } from "./forms.types";

export default function ViewFormPage() {
  const { formId } = useParams();
  const form = useFormsData().forms.find((item) => item.id === formId);

  if (!form?.completedSections) {
    return <Navigate to="/patient-portal/forms" replace />;
  }

  const facts: Fact[] = [
    ["Assigned", form.assignedOn],
    ["Completed", form.completedOn ?? ""],
    // "Takes" and "For" no longer matter once the form is done
    ...(form.about ?? []).filter(([label]) => label === "Who sees it"),
  ];

  return (
    <Box sx={styles.page}>
      <Box
        component={Link}
        to={`/patient-portal/forms?tab=${form.tab}`}
        sx={styles.back}
      >
        <BackChevronIcon sx={{ fontSize: 18 }} /> Forms
      </Box>
      <Typography component="h1" sx={styles.title}>
        {form.title}
      </Typography>

      <Box sx={styles.columns}>
        <Card sx={styles.card}>
          <Box sx={styles.cardHead}>
            <Typography component="h2" sx={styles.cardTitle}>
              {form.title}
            </Typography>
            <StatusBadge
              status="active"
              label="Completed"
              variant="outlined"
              dot
            />
          </Box>

          <Box sx={styles.cardBody}>
            <AlertMessage
              severity="success"
              icon={<CircleCheck size={18} />}
              sx={styles.success}
              message={
                <>
                  <strong>Submitted {form.submittedOn}.</strong> Your care team
                  has it. To change an answer, message the clinic team.
                </>
              }
            />

            {form.completedSections.map((section) => (
              <Box key={section.title} sx={styles.section}>
                <Typography component="h3" sx={styles.sectionTitle}>
                  {section.title}
                </Typography>
                <Box component="dl" sx={styles.facts}>
                  {section.facts.map(([label, value]) => (
                    <Box key={label}>
                      <Typography component="dt" sx={styles.factLabel}>
                        {label}
                      </Typography>
                      <Typography component="dd" sx={styles.factValue}>
                        {value}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              </Box>
            ))}
          </Box>
        </Card>

        <AboutFormCard facts={facts} />
      </Box>
    </Box>
  );
}
