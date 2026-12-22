import { Box, Typography } from "@mui/material";
import { Info, LockKeyhole, Plus, ChevronRight } from "lucide-react";
import { Card } from "../../../common-components/forms/Card";
import { Buttons } from "../../../common-components/buttons/Buttons";
import { Avatar } from "../../../common-components/Avatar/Avatar";
import { StatusBadge } from "../../../common-components/StatusBadge";
import { familyMembers } from "../accountInfo.mockData";
import { accountStyles as s } from "../accountInfo.styles";
export function FamilyAccessPage({ onInvite }: { onInvite: () => void }) {
  return (
    <>
      <Card sx={s.card}>
        <Typography sx={s.cardTitle}>People you look after</Typography>
        <Box sx={s.body}>
          {familyMembers.map((f) => (
            <Box key={f.name} sx={s.row}>
              <Avatar
                name={f.name}
                size={34}
                bgColor={f.color}
                textColor="#fff"
              />
              <Box sx={{ flex: 1 }}>
                <Typography sx={s.value}>{f.name}</Typography>
                <Typography sx={s.label}>{f.description}</Typography>
              </Box>
              <Buttons
                variant="text"
                endIcon={<ChevronRight size={15} />}
                sx={s.button}
              >
                View
              </Buttons>
            </Box>
          ))}
          <Box sx={s.note}>
            <LockKeyhole size={15} />
            From age 14, a visit your child keeps private is not shown to you.
          </Box>
        </Box>
      </Card>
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
            Caregivers
          </Typography>
          <Buttons
            variant="outlined"
            startIcon={<Plus size={15} />}
            onClick={onInvite}
            sx={s.button}
          >
            Invite a caregiver
          </Buttons>
        </Box>
        <Box sx={s.body}>
          <Typography sx={s.notice}>
            People you let see some of your family’s records. They sign in with
            their own account and see only what you choose.
          </Typography>
          <Box sx={s.row}>
            <Avatar
              name="Rosa Vega"
              size={34}
              bgColor="#AF1685"
              textColor="#fff"
            />
            <Box sx={{ flex: 1 }}>
              <Typography sx={s.value}>Rosa Vega</Typography>
              <Typography sx={s.label}>
                Grandmother · for Mateo Vega · Appointments, Vaccines
              </Typography>
            </Box>
            <StatusBadge
              status="active"
              label="Active"
              variant="outlined"
              dot
            />
          </Box>
        </Box>
      </Card>
      <Box sx={{ display: "none" }}>
        <Info />
      </Box>
    </>
  );
}
