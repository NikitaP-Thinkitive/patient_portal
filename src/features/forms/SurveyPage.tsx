import { useState } from "react";
import { Box, Typography } from "@mui/material";
import { Link, Navigate, useNavigate } from "react-router-dom";

import { Buttons } from "../../common-components/buttons/Buttons";
import { BackChevronIcon } from "../../common-components/icons/BackChevronIcon";
import { Card } from "../../common-components/forms/Card";
import { TextFields } from "../../common-components/forms/TextFields";
import {
  completeSurvey,
  surveyDefaults,
  surveyQuestions,
  useFormsData,
} from "./forms.mock";
import { formsStyles as styles } from "./forms.styles";

const LIST = "/patient-portal/forms?tab=surveys";

export default function SurveyPage() {
  const navigate = useNavigate();
  const { surveys } = useFormsData();
  // Picked once on opening, so submitting does not swap it out from under us
  const [survey] = useState(() => surveys.find((item) => !item.answeredOn));
  const [answers, setAnswers] = useState(surveyDefaults);

  if (!survey) return <Navigate to={LIST} replace />;

  const answer = (id: string, value: string) =>
    setAnswers((previous) => ({ ...previous, [id]: value }));

  const submit = () => {
    navigate(LIST, {
      state: { toast: "Thank you. Your answers were sent." },
    });
    completeSurvey(survey.id, answers.overall);
  };

  return (
    <Box sx={styles.page}>
      <Box component={Link} to={LIST} sx={styles.back}>
        <BackChevronIcon sx={{ fontSize: 18 }} /> Surveys
      </Box>
      <Typography component="h1" sx={styles.title}>
        How was your visit?
      </Typography>

      <Box sx={styles.narrow}>
        <Card sx={styles.card}>
          <Box sx={styles.cardHead}>
            <Typography component="h2" sx={styles.cardTitle}>
              {survey.title}
            </Typography>
          </Box>

          <Box sx={styles.cardBody}>
            <Typography sx={styles.lead}>
              With Dr. Daniel Reyes. Five questions, about two minutes. Your
              answers go to the clinic team, not into your health record.
            </Typography>

            {surveyQuestions.map((question, index) => (
              <Box key={question.id} sx={styles.question}>
                <Typography
                  id={`survey-${question.id}`}
                  sx={styles.questionLabel}
                >
                  <Box component="span" sx={styles.questionNumber}>
                    {index + 1}
                  </Box>
                  {question.label}
                </Typography>

                {question.options ? (
                  <Box
                    role="group"
                    aria-labelledby={`survey-${question.id}`}
                    sx={styles.scale}
                  >
                    {question.options.map((option) => {
                      const selected = answers[question.id] === option;
                      return (
                        <Buttons
                          key={option}
                          variant="outlined"
                          aria-pressed={selected}
                          onClick={() => answer(question.id, option)}
                          sx={[
                            styles.scaleOption,
                            question.ends ? styles.numberOption : {},
                            selected ? styles.scaleSelected : {},
                          ]}
                        >
                          {option}
                        </Buttons>
                      );
                    })}
                  </Box>
                ) : (
                  <TextFields
                    multiline
                    minRows={3}
                    size="small"
                    placeholder="Optional comments"
                    inputProps={{
                      "aria-labelledby": `survey-${question.id}`,
                    }}
                    value={answers[question.id]}
                    onChange={(event) =>
                      answer(question.id, event.target.value)
                    }
                    sx={styles.input}
                  />
                )}

                {question.ends && (
                  <Box sx={styles.scaleEnds}>
                    <span>{question.ends[0]}</span>
                    <span>{question.ends[1]}</span>
                  </Box>
                )}
              </Box>
            ))}

            <Box sx={styles.footer}>
              <Buttons
                variant="outlined"
                sx={styles.secondaryButton}
                onClick={() => navigate(LIST)}
              >
                Not now
              </Buttons>
              <Buttons sx={styles.primaryButton} onClick={submit}>
                Submit
              </Buttons>
            </Box>
          </Box>
        </Card>
      </Box>
    </Box>
  );
}
