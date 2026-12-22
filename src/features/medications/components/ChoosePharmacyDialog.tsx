import { useEffect, useState } from "react";
import { Box, Radio, Typography } from "@mui/material";
import { CommonDialog } from "../../../common-components/ CommonDialog";
import type { Pharmacy } from "../medications.types";
import { pharmacyData } from "../medications.mockData";
import { medicationDialogStyles as styles } from "./medicationDialogs.styles";
import { Buttons } from "../../../common-components/buttons/Buttons";

export function ChoosePharmacyDialog({
  open,
  current,
  onClose,
  onSave,
}: {
  open: boolean;
  current: Pharmacy;
  onClose: () => void;
  onSave: (pharmacy: Pharmacy) => void;
}) {
  const [selected, setSelected] = useState(current.id);
  useEffect(() => {
    if (open) setSelected(current.id);
  }, [open, current]);
  return (
    <CommonDialog
      open={open}
      onClose={onClose}
      title="Choose your pharmacy"
      maxWidth="xs"
      contentSx={{ pt: 1.5 }}
      actions={
        <>
          <Buttons
            onClick={onClose}
            variant="outlined"
            sx={{ textTransform: "none" }}
          >
            Cancel
          </Buttons>
          <Buttons
            onClick={() =>
              onSave(
                pharmacyData.find((item) => item.id === selected) ?? current,
              )
            }
            variant="contained"
            sx={{ textTransform: "none", bgcolor: "#4267B2" }}
          >
            Save pharmacy
          </Buttons>
        </>
      }
    >
      <Typography sx={{ mb: 1, color: "#52627A", fontSize: 12 }}>
        Pharmacies near you
      </Typography>
      {pharmacyData.map((pharmacy) => (
        <Box
          key={pharmacy.id}
          onClick={() => setSelected(pharmacy.id)}
          sx={{
            ...styles.pharmacyOption,
            ...(selected === pharmacy.id
              ? { borderColor: "#4267B2", bgcolor: "#EDF6FF" }
              : {}),
          }}
        >
          <Radio checked={selected === pharmacy.id} size="small" />
          <Box>
            <b>{pharmacy.name}</b>
            <Typography sx={{ color: "#52627A", fontSize: 12 }}>
              {pharmacy.address} · {pharmacy.phone}
            </Typography>
          </Box>
        </Box>
      ))}
    </CommonDialog>
  );
}
