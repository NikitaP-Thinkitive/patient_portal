import { useState } from "react";
import { Box, Typography } from "@mui/material";
import { ChevronRight, Info } from "lucide-react";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";

import { Buttons } from "../../common-components/buttons/Buttons";
import { BackChevronIcon } from "../../common-components/icons/BackChevronIcon";
import { Card } from "../../common-components/forms/Card";
import { AboutFormCard } from "./components/AboutFormCard";
import { FormQuestion } from "./components/FormQuestion";
import { completeForm, SIGNER, TODAY, useFormsData } from "./forms.mock";
import { formsStyles as styles } from "./forms.styles";
import type { Answers, PatientForm } from "./forms.types";

export default function FillFormPage() {
  const { formId } = useParams();
  const form = useFormsData().forms.find((item) => item.id === formId);
  // Checked only on opening: submitting also marks the form completed
  const [openedCompleted] = useState(form?.status === "completed");

  if (!form?.sections) {
    return <Navigate to="/patient-portal/forms" replace />;
  }
  if (openedCompleted) {
    return <Navigate to={`/patient-portal/forms/${form.id}/view`} replace />;
  }
  return <FillForm key={form.id} form={form} />;
}

function FillForm({ form }: { form: PatientForm }) {
  const navigate = useNavigate();
  const [answers, setAnswers] = useState<Answers>(form.defaults ?? {});
  const list = `/patient-portal/forms?tab=${form.tab}`;
  const sections = form.sections ?? [];

  const ready = sections
    .flatMap((section) => section.questions)
    .filter((question) => question.required)
    .every(
      (question) =>
        String(answers[question.id] ?? "").trim() !== "" &&
        answers[question.id] !== false,
    );

  const submit = () => {
    navigate(list, {
      state: { toast: `${form.title}: sent to your care team.` },
    });
    completeForm(form.id, answers);
  };

  return (
    <Box sx={styles.page}>
      <Box component={Link} to={list} sx={styles.back}>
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
          </Box>

          <Box sx={styles.cardBody}>
            <Typography sx={styles.lead}>{form.intro}</Typography>

            {form.onFile && (
              <Box sx={styles.section}>
                <Typography component="h3" sx={styles.sectionTitle}>
                  On file now
                </Typography>
                <Box component="dl" sx={styles.facts}>
                  {form.onFile.map(([label, value]) => (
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
                {form.id === "history" && (
                  <Box sx={styles.links}>
                    <Box
                      component={Link}
                      to="/patient-portal/history"
                      sx={styles.link}
                    >
                      See your full health history <ChevronRight size={16} />
                    </Box>
                  </Box>
                )}
              </Box>
            )}

            {sections.map((section) => (
              <Box key={section.title} sx={styles.section}>
                <Typography component="h3" sx={styles.sectionTitle}>
                  {section.title}
                </Typography>
                <Box sx={styles.questions}>
                  {section.questions.map((question) => (
                    <FormQuestion
                      key={question.id}
                      question={question}
                      value={answers[question.id]}
                      onChange={(value) =>
                        setAnswers((previous) => ({
                          ...previous,
                          [question.id]: value,
                        }))
                      }
                    />
                  ))}
                </Box>

                {form.id === "previsit" &&
                  section.title === "Medicines and allergies" && (
                    <Box sx={styles.links}>
                      <Box
                        component={Link}
                        to="/patient-portal/medications"
                        sx={styles.link}
                      >
                        Check medications <ChevronRight size={16} />
                      </Box>
                      <Box
                        component={Link}
                        to="/patient-portal/allergies"
                        sx={styles.link}
                      >
                        Check allergies <ChevronRight size={16} />
                      </Box>
                    </Box>
                  )}

                {answers.changed === "Yes, it has changed" && (
                  <Box sx={styles.notice}>
                    Upload your new card. Alberta Health card, out of province,
                    third-party insurance, NIHB, or no coverage.
                    <Buttons
                      variant="outlined"
                      sx={styles.secondaryButton}
                      onClick={() => navigate("/patient-portal/documents")}
                    >
                      Upload a card
                    </Buttons>
                  </Box>
                )}
              </Box>
            ))}

            {form.signed && (
              <Box component="dl" sx={{ ...styles.facts, mt: 2 }}>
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
            )}

            <Box sx={styles.footer}>
              <Buttons
                variant="outlined"
                sx={styles.secondaryButton}
                onClick={() => navigate(list)}
              >
                Not now
              </Buttons>
              <Buttons
                sx={styles.primaryButton}
                disabled={!ready}
                onClick={submit}
              >
                {form.submitLabel}
              </Buttons>
            </Box>
          </Box>
        </Card>

        <AboutFormCard
          facts={[["Assigned", form.assignedOn], ...(form.about ?? [])]}
        >
          <Box sx={styles.aboutNote}>
            <Info size={16} />
            <span>
              Fields marked * as required are needed. Nothing is sent until you
              submit.
            </span>
          </Box>
        </AboutFormCard>
      </Box>
    </Box>
  );
}
