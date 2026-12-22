import { Box, Typography } from "@mui/material";
import { Info, Upload } from "lucide-react";
import { Card } from "../../../common-components/forms/Card";
import { Buttons } from "../../../common-components/buttons/Buttons";
import { accountStyles as s } from "../accountInfo.styles";
export function CoveragePage({ onUpload }: { onUpload: () => void }) {
  return (
    <>
      <Box sx={s.twoCol}>
        <Card sx={s.card}>
          <Typography sx={s.cardTitle}>Alberta Health Care</Typography>
          <Box sx={s.body}>
            <Box sx={{ ...s.grid, gridTemplateColumns: "repeat(3,1fr)" }}>
              {[
                ["Category", "Alberta Health card"],
                ["Personal health number", "•••• •6789"],
                ["Name on card", "Marisol Vega"],
                ["Last checked", "Mon, Sep 21, 2026 · active"],
              ].map(([a, b]) => (
                <Box key={a}>
                  <Typography sx={s.label}>{a}</Typography>
                  <Typography sx={s.value}>{b}</Typography>
                </Box>
              ))}
            </Box>
            <Box sx={s.note}>
              <Info size={16} />
              Crystal bills Alberta Health Care directly for insured services.
              You only see bills for what it does not cover.
            </Box>
          </Box>
        </Card>
        <Card sx={s.card}>
          <Typography sx={s.cardTitle}>Extended health</Typography>
          <Box sx={s.body}>
            <Box sx={{ ...s.grid, gridTemplateColumns: "repeat(3,1fr)" }}>
              {[
                ["Category", "Third-party insurance"],
                ["Insurer", "Sun Life (group benefits)"],
                ["Plan and member", "Plan 77120 · Member 0004 8213"],
                ["Used for", "Receipts you send to your insurer"],
              ].map(([a, b]) => (
                <Box key={a}>
                  <Typography sx={s.label}>{a}</Typography>
                  <Typography sx={s.value}>{b}</Typography>
                </Box>
              ))}
            </Box>
          </Box>
        </Card>
      </Box>
      <Card sx={s.card}>
        <Typography sx={s.cardTitle}>Change your coverage</Typography>
        <Box sx={s.body}>
          <Typography sx={s.notice}>
            Take a photo of the card and we’ll fill in the details for you to
            check. Coverage can be: Alberta Health card, out of province,
            third-party insurance, NIHB, or no coverage.
          </Typography>
          <Box sx={s.actions}>
            <Buttons
              startIcon={<Upload size={15} />}
              onClick={onUpload}
              sx={s.button}
            >
              Upload a card
            </Buttons>
          </Box>
        </Box>
      </Card>
    </>
  );
}
