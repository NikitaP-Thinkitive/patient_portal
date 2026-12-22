import { useState } from "react";
import { Box, Snackbar, Typography } from "@mui/material";
import {
  Check,
  ChevronRight,
  CircleCheck,
  Clock,
  Download,
  MessageSquare,
  PenLine,
  Shield,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

import { Buttons } from "../../common-components/buttons/Buttons";
import { AlertMessage } from "../../common-components/AlertMessage";
import { BackChevronIcon } from "../../common-components/icons/BackChevronIcon";
import { Card } from "../../common-components/forms/Card";
import { CheckboxField } from "../../common-components/forms/CheckboxField";
import { TextFields } from "../../common-components/forms/TextFields";
import { StatusBadge } from "../../common-components/StatusBadge";
import { CheckInSteps } from "../appointments/components/CheckInSteps";
import { AboutFormCard } from "./components/AboutFormCard";
import {
  completeForm,
  consentContent as content,
  SIGNER,
  TODAY,
  useFormsData,
} from "./forms.mock";
import { formsStyles as styles } from "./forms.styles";

const LIST = "/patient-portal/forms?tab=consent";

function CheckList({ items }: { items: string[] }) {
  return (
    <Box component="ul" sx={styles.checkList}>
      {items.map((item) => (
        <Box component="li" key={item} sx={styles.checkItem}>
          <Check size={14} />
          {item}
        </Box>
      ))}
    </Box>
  );
}

function ConsentText() {
  const sections = [
    {
      title: "What you agree to",
      icon: <CircleCheck size={18} />,
      body: <CheckList items={content.agree} />,
    },
    {
      title: "Your rights",
      icon: <Shield size={18} />,
      body: <CheckList items={content.rights} />,
    },
    {
      title: "How long it lasts",
      icon: <Clock size={18} />,
      body: <Typography sx={styles.lead}>{content.duration}</Typography>,
    },
  ];

  return sections.map((section) => (
    <Box key={section.title} sx={styles.consentSection}>
      <Box component="span" sx={styles.rowIcon}>
        {section.icon}
      </Box>
      <Box>
        <Typography component="h3" sx={styles.sectionTitle}>
          {section.title}
        </Typography>
        {section.body}
      </Box>
    </Box>
  ));
}

export default function ConsentPage() {
  const navigate = useNavigate();
  const form = useFormsData().forms.find(
    (item) => item.id === "consent-to-treatment",
  )!;
  const signed = form.status === "completed";

  const [reading, setReading] = useState(true);
  const [agreed, setAgreed] = useState(false);
  const [name, setName] = useState(SIGNER.name);
  const [toast, setToast] = useState(false);
  const step = signed ? 4 : reading ? 1 : 2;

  const sign = () => {
    completeForm(form.id);
    setToast(true);
  };

  return (
    <Box sx={styles.page}>
      <Box component={Link} to={LIST} sx={styles.back}>
        <BackChevronIcon sx={{ fontSize: 18 }} /> Forms
      </Box>
      <Typography component="h1" sx={styles.title}>
        {form.title}
      </Typography>

      <CheckInSteps current={step} steps={["Read", "Sign", "Done"]} />

      <Box sx={styles.columns}>
        <Card sx={styles.card}>
          <Box sx={styles.cardHead}>
            <Typography component="h2" sx={styles.cardTitle}>
              {step === 2 ? "Sign this form" : form.title}
            </Typography>
            {step === 1 && (
              <StatusBadge
                status="pending"
                label="To do"
                variant="outlined"
                dot
              />
            )}
            {signed && (
              <Box sx={styles.cardActions}>
                <StatusBadge
                  status="active"
                  label="Signed"
                  variant="outlined"
                  dot
                />
                <Buttons
                  variant="outlined"
                  sx={styles.secondaryButton}
                  startIcon={<Download size={16} />}
                  onClick={() => navigate("/patient-portal/documents")}
                >
                  Download PDF
                </Buttons>
              </Box>
            )}
          </Box>

          <Box sx={styles.cardBody}>
            {step === 1 && (
              <>
                <Typography sx={styles.lead}>{content.lead}</Typography>
                <ConsentText />
                <Box sx={{ ...styles.footer, borderTop: 0, pt: 0 }}>
                  <Buttons
                    variant="outlined"
                    sx={styles.secondaryButton}
                    onClick={() => navigate(LIST)}
                  >
                    Not now
                  </Buttons>
                  <Buttons
                    sx={styles.primaryButton}
                    endIcon={<ChevronRight size={16} />}
                    onClick={() => setReading(false)}
                  >
                    Continue to sign
                  </Buttons>
                </Box>
              </>
            )}

            {step === 2 && (
              <>
                <CheckboxField
                  label="I have read the consent to treatment and I agree to it"
                  checked={agreed}
                  onChange={setAgreed}
                  sx={styles.choice}
                />
                <Box sx={styles.signatureInput}>
                  <Box
                    component="label"
                    htmlFor="signature-name"
                    sx={styles.fieldLabel}
                  >
                    Type your full name to sign
                    <Box component="span" sx={styles.required}>
                      {" *"}
                    </Box>
                  </Box>
                  <TextFields
                    id="signature-name"
                    size="small"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    sx={{ ...styles.input, mt: 0.5 }}
                  />
                </Box>
                <Box sx={styles.signature}>
                  <Typography sx={styles.factLabel}>Signature</Typography>
                  <Box sx={styles.signatureLine}>
                    <Typography sx={styles.signatureText}>{name}</Typography>
                  </Box>
                </Box>
                <Box component="dl" sx={styles.facts}>
                  <Box>
                    <Typography component="dt" sx={styles.factLabel}>
                      Signing as
                    </Typography>
                    <Typography component="dd" sx={styles.factValue}>
                      {SIGNER.name} · MRN {SIGNER.mrn}
                    </Typography>
                  </Box>
                  <Box>
                    <Typography component="dt" sx={styles.factLabel}>
                      Date
                    </Typography>
                    <Typography component="dd" sx={styles.factValue}>
                      {TODAY.long}
                    </Typography>
                  </Box>
                </Box>
                <Box sx={styles.footer}>
                  <Buttons
                    variant="outlined"
                    sx={styles.secondaryButton}
                    onClick={() => setReading(true)}
                  >
                    Back
                  </Buttons>
                  <Buttons
                    sx={styles.primaryButton}
                    startIcon={<PenLine size={16} />}
                    disabled={!agreed || !name.trim()}
                    onClick={sign}
                  >
                    Sign
                  </Buttons>
                </Box>
              </>
            )}

            {signed && (
              <>
                <AlertMessage
                  severity="success"
                  icon={<CircleCheck size={18} />}
                  sx={styles.success}
                  message={
                    <>
                      <strong>Signed.</strong> A copy is in your Documents, and
                      your care team has it.
                    </>
                  }
                />
                <Box component="dl" sx={{ ...styles.facts, mt: 2 }}>
                  <Box>
                    <Typography component="dt" sx={styles.factLabel}>
                      Signed by
                    </Typography>
                    <Typography component="dd" sx={styles.factValue}>
                      {SIGNER.name}
                    </Typography>
                  </Box>
                  <Box>
                    <Typography component="dt" sx={styles.factLabel}>
                      Signed
                    </Typography>
                    <Typography component="dd" sx={styles.factValue}>
                      {TODAY.long} · {TODAY.time}
                    </Typography>
                  </Box>
                  <Box>
                    <Typography component="dt" sx={styles.factLabel}>
                      Signature
                    </Typography>
                    <Typography component="dd" sx={styles.signatureText}>
                      {name}
                    </Typography>
                  </Box>
                </Box>
                <ConsentText />
              </>
            )}
          </Box>
        </Card>

        {signed ? (
          <AboutFormCard title="What happens next">
            <CheckList items={content.next} />
            <Box component={Link} to={LIST} sx={styles.link}>
              Back to your forms <ChevronRight size={16} />
            </Box>
          </AboutFormCard>
        ) : (
          <AboutFormCard
            facts={[
              ["Requested by", content.requestedBy],
              ["Assigned", form.assignedOn],
              ...(form.about ?? []),
            ]}
          >
            <Box sx={styles.aboutNote}>
              <MessageSquare size={16} />
              <span>
                Questions about this form?{" "}
                <Link to="/patient-portal/messages">
                  Message your care team
                </Link>
              </span>
            </Box>
          </AboutFormCard>
        )}
      </Box>

      <Snackbar
        open={toast}
        message="Consent signed. Thank you."
        autoHideDuration={4000}
        onClose={() => setToast(false)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        sx={styles.toast}
      />
    </Box>
  );
}
