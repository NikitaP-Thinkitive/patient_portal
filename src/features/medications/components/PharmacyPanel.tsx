import { Box, Button, Typography } from "@mui/material";
import { Info, MapPin, Pill } from "lucide-react";
import { Card } from "../../../common-components/forms/Card";
import type { Pharmacy } from "../medications.types";
import { pharmacyPanelStyles as styles } from "./PharmacyPanel.styles";

export function PharmacyPanel({
  pharmacy,
  onChange,
}: {
  pharmacy: Pharmacy;
  onChange: () => void;
}) {
  return (
    <Card
      sx={styles.card}
      contentSx={{ p: 0 }}
      title={
        <Box sx={styles.header}>
          Your pharmacy
          <Button
            variant="outlined"
            onClick={onChange}
            sx={{
              textTransform: "none",
              color: "#172B4D",
              borderColor: "#DCE3ED",
            }}
          >
            Change pharmacy
          </Button>
        </Box>
      }
    >
      <Box sx={styles.body}>
        <Box sx={styles.details}>
          <Box sx={styles.icon}>
            <Pill size={17} />
          </Box>
          <Box>
            <b>{pharmacy.name}</b>
            <Typography sx={{ color: "#52627A", fontSize: 12 }}>
              {pharmacy.address} · {pharmacy.phone}
            </Typography>
          </Box>
        </Box>
        <Box sx={styles.helper}>
          <Info size={16} />
          When your provider approves a repeat, the clinic sends it here.
        </Box>
        <Box sx={styles.helper}>
          <MapPin size={16} />
          Prescription pickup at this pharmacy.
        </Box>
      </Box>
    </Card>
  );
}
