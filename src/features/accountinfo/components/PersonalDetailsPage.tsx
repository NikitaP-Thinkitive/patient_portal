import { useState } from "react";
import { Box, Typography } from "@mui/material";
import { Pencil } from "lucide-react";
import { Card } from "../../../common-components/forms/Card";
import { Buttons } from "../../../common-components/buttons/Buttons";
import { TextFields } from "../../../common-components/forms/TextFields";
import { personalDetails } from "../accountInfo.mockData";
import { accountStyles as s } from "../accountInfo.styles";
export function PersonalDetailsPage({
  editing,
  onDone,
  onEdit,
}: {
  editing: boolean;
  onDone: () => void;
  onEdit: () => void;
}) {
  const [form, setForm] = useState(personalDetails);
  const update = (key: keyof typeof personalDetails, value: string) =>
    setForm((p) => ({ ...p, [key]: value }));
  return editing ? (
    <Card sx={s.card}>
      <Typography sx={s.cardTitle}>Edit personal details</Typography>
      <Box sx={s.body}>
        <Typography sx={s.notice}>
          Your legal name and date of birth must match your Alberta Health card.
          To change them, bring the card to the front desk.
        </Typography>
        <Box sx={s.formGrid}>
          <Box>
            <Typography sx={s.label}>Legal name</Typography>
            <Typography sx={s.value}>{form.legalName}</Typography>
          </Box>
          <Box>
            <Typography sx={s.label}>Date of birth</Typography>
            <Typography sx={s.value}>{form.birthDate}</Typography>
          </Box>
          <TextFields
            label="Preferred name"
            sx={s.field}
            size="small"
            value={form.preferredName}
            onChange={(e) => update("preferredName", e.target.value)}
          />
          <TextFields
            label="Mobile phone"
            sx={s.field}
            required
            size="small"
            value={form.phone}
            onChange={(e) => update("phone", e.target.value)}
          />
          <TextFields
            label="Email"
            sx={s.field}
            required
            size="small"
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
          />
          <TextFields
            label="Address"
            required
            size="small"
            value={form.address}
            onChange={(e) => update("address", e.target.value)}
            sx={{ ...s.field, gridColumn: "1 / -1" }}
          />
          <TextFields
            label="Preferred language"
            sx={s.field}
            size="small"
            value={form.language}
            onChange={(e) => update("language", e.target.value)}
          />
        </Box>
        <Box sx={s.actions}>
          <Buttons variant="outlined" onClick={onDone}>
            Cancel
          </Buttons>
          <Buttons onClick={onDone}>Save changes</Buttons>
        </Box>
      </Box>
    </Card>
  ) : (
    <Card sx={s.card}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          px: 2,
          py: 1.5,
          borderBottom: "1px solid #EDF1F6",
        }}
      >
        <Typography sx={{ fontSize: 18, fontWeight: 700 }}>
          Personal details
        </Typography>
        <Buttons
          variant="outlined"
          startIcon={<Pencil size={15} />}
          onClick={onEdit}
          sx={s.button}
        >
          Edit
        </Buttons>
      </Box>
      <Box sx={s.body}>
        <Box sx={s.grid}>
          {[
            ["Legal name", form.legalName],
            ["Preferred name", form.preferredName],
            ["Date of birth", `${form.birthDate} · ${form.age}`],
            ["Sex", form.sex],
            ["Phone", form.phone],
            ["Email", form.email],
            ["Address", form.address],
            ["Preferred language", form.language],
            ["Patient number (MRN)", form.mrn],
          ].map(([label, value]) => (
            <Box key={label}>
              <Typography sx={s.label}>{label}</Typography>
              <Typography sx={s.value}>{value}</Typography>
            </Box>
          ))}
        </Box>
      </Box>
    </Card>
  );
}
