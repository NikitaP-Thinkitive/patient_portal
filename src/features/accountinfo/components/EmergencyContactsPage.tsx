import { useState } from "react";
import { Box, Typography } from "@mui/material";
import { Plus } from "lucide-react";
import { Card } from "../../../common-components/forms/Card";
import { Buttons } from "../../../common-components/buttons/Buttons";
import { Avatar } from "../../../common-components/Avatar/Avatar";
import { CommonDialog } from "../../../common-components/ CommonDialog";
import { TextFields } from "../../../common-components/forms/TextFields";
import { emergencyContacts as initial } from "../accountInfo.mockData";
import { accountStyles as s } from "../accountInfo.styles";
export function EmergencyContactsPage({
  addOpen = false,
  onAddOpenChange,
}: {
  addOpen?: boolean;
  onAddOpenChange?: (open: boolean) => void;
}) {
  const [contacts, setContacts] = useState(initial);
  const [localOpen, setLocalOpen] = useState(false);
  const open = addOpen || localOpen;
  const setOpen = (v: boolean) => {
    setLocalOpen(v);
    onAddOpenChange?.(v);
  };
  const [name, setName] = useState("Lucía Ortega"),
    [relation, setRelation] = useState("Sister"),
    [phone, setPhone] = useState("(403) 555-0168");
  return (
    <>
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
            Emergency contacts
          </Typography>
          <Buttons
            variant="outlined"
            startIcon={<Plus size={15} />}
            onClick={() => setOpen(true)}
            sx={s.button}
          >
            Add contact
          </Buttons>
        </Box>
        <Box sx={s.body}>
          {contacts.map((c) => (
            <Box key={c.name} sx={s.row}>
              <Avatar
                name={c.name}
                size={34}
                bgColor={c.color}
                textColor="#fff"
              />
              <Box>
                <Typography sx={s.value}>{c.name}</Typography>
                <Typography sx={s.label}>
                  {c.relationship} · {c.phone}
                </Typography>
              </Box>
            </Box>
          ))}
        </Box>
      </Card>
      <CommonDialog
        open={open}
        onClose={() => setOpen(false)}
        title="Add an emergency contact"
        maxWidth="xs"
        contentSx={{ p: 0 }}
        actions={
          <Box sx={s.actions}>
            <Buttons variant="outlined" onClick={() => setOpen(false)}>
              Cancel
            </Buttons>
            <Buttons
              onClick={() => {
                setContacts((p) => [
                  ...p,
                  { name, relationship: relation, phone, color: "#F27824" },
                ]);
                setOpen(false);
              }}
            >
              Add contact
            </Buttons>
          </Box>
        }
      >
        <Box sx={{ display: "grid", gap: 1.5, p: 2.5 }}>
          <TextFields
            label="Full name"
            sx={s.field}
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            size="small"
          />
          <TextFields
            label="Relationship"
            sx={s.field}
            required
            value={relation}
            onChange={(e) => setRelation(e.target.value)}
            size="small"
          />
          <TextFields
            label="Phone"
            sx={s.field}
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            size="small"
          />
        </Box>
      </CommonDialog>
    </>
  );
}
