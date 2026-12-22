import type { ReactNode } from "react";
import { Box, Typography } from "@mui/material";

import { Card } from "../../../common-components/forms/Card";
import { formsStyles as styles } from "../forms.styles";
import type { Fact } from "../forms.types";

interface AboutFormCardProps {
  facts?: Fact[];
  title?: string;
  /** Anything under the facts: a note or a link */
  children?: ReactNode;
}

export function AboutFormCard({
  facts = [],
  title = "About this form",
  children,
}: AboutFormCardProps) {
  return (
    <Card sx={styles.card}>
      <Box sx={styles.cardHead}>
        <Typography component="h2" sx={styles.cardTitle}>
          {title}
        </Typography>
      </Box>
      <Box sx={styles.cardBody}>
        {facts.map(([label, value]) => (
          <Box key={label} sx={styles.aboutRow}>
            <Typography sx={styles.factLabel}>{label}</Typography>
            <Typography sx={styles.factValue}>{value}</Typography>
          </Box>
        ))}
        {children}
      </Box>
    </Card>
  );
}
