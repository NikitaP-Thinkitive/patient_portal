import type { ReactNode } from "react";
import { Box, Snackbar, Typography } from "@mui/material";
import { Check, FileText, MessageSquare } from "lucide-react";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";

import { Buttons } from "../../common-components/buttons/Buttons";
import { Card } from "../../common-components/forms/Card";
import { StatusBadge } from "../../common-components/StatusBadge";
import { StatusTabs } from "../../common-components/StatusTabs";
import { useFormsData } from "./forms.mock";
import { formsStyles as styles } from "./forms.styles";
import type { FormStatus, FormTab, PatientForm, Survey } from "./forms.types";

const BADGES = {
  todo: { status: "pending", label: "To do" },
  assigned: { status: "inactive", label: "Assigned" },
  completed: { status: "active", label: "Completed" },
} as const satisfies Record<FormStatus, object>;

interface RowProps {
  icon: ReactNode;
  title: string;
  detail: string;
  meta: string;
  badge: ReactNode;
  action?: ReactNode;
}

function Row({ icon, title, detail, meta, badge, action }: RowProps) {
  return (
    <Box component="li" sx={styles.row}>
      <Box component="span" sx={styles.rowIcon}>
        {icon}
      </Box>
      <Box sx={styles.rowText}>
        <Typography sx={styles.rowTitle}>{title}</Typography>
        <Typography sx={styles.rowDetail}>{detail}</Typography>
        <Typography sx={styles.rowMeta}>{meta}</Typography>
      </Box>
      {badge}
      {action}
    </Box>
  );
}

const List = ({ children }: { children: ReactNode }) => (
  <Box component="ul" sx={{ listStyle: "none", m: 0, p: 0 }}>
    {children}
  </Box>
);

export default function FormsPage() {
  const { forms, surveys } = useFormsData();
  const navigate = useNavigate();
  const location = useLocation();
  const [params, setParams] = useSearchParams();
  const tab = (params.get("tab") ?? "intake") as FormTab;
  const toast = (location.state as { toast?: string } | null)?.toast;

  const intake = forms.filter((form) => form.tab === "intake");
  const consent = forms.filter((form) => form.tab === "consent");
  const waiting = surveys.filter((survey) => !survey.answeredOn);
  const answered = surveys.filter((survey) => survey.answeredOn);

  const open = (form: PatientForm) => {
    if (form.id === "consent-to-treatment") {
      navigate("/patient-portal/forms/consent-to-treatment");
    } else if (form.status === "completed") {
      navigate(`/patient-portal/forms/${form.id}/view`);
    } else {
      navigate(`/patient-portal/forms/${form.id}`);
    }
  };

  const actionLabel = (form: PatientForm) => {
    if (form.status === "completed") return "View";
    return form.id === "consent-to-treatment" ? "Read and sign" : "Fill";
  };

  const formList = (list: PatientForm[]) => (
    <Card sx={styles.listCard}>
      <List>
        {list.map((form) => (
          <Row
            key={form.id}
            icon={<FileText size={18} />}
            title={form.title}
            detail={form.description}
            meta={
              form.completedOn
                ? `Assigned ${form.assignedOn} · completed ${form.completedOn}`
                : `Assigned ${form.assignedOn}`
            }
            badge={
              <StatusBadge {...BADGES[form.status]} variant="outlined" dot />
            }
            action={
              <Buttons
                variant={form.status === "completed" ? "outlined" : "contained"}
                sx={
                  form.status === "completed"
                    ? styles.secondaryButton
                    : styles.primaryButton
                }
                aria-label={`${actionLabel(form)} ${form.title}`}
                onClick={() => open(form)}
              >
                {actionLabel(form)}
              </Buttons>
            }
          />
        ))}
      </List>
    </Card>
  );

  const surveyRow = (survey: Survey) => (
    <Row
      key={survey.id}
      icon={<MessageSquare size={18} />}
      title={survey.title}
      detail={survey.detail}
      meta={
        survey.answeredOn
          ? `Answered ${survey.answeredOn} · you rated it ${survey.rating}`
          : `Sent ${survey.sentOn}`
      }
      badge={
        <StatusBadge
          status={survey.answeredOn ? "active" : "pending"}
          label={survey.answeredOn ? "Done" : "To do"}
          variant="outlined"
          dot
        />
      }
      action={
        survey.answeredOn ? undefined : (
          <Buttons
            sx={styles.primaryButton}
            onClick={() => navigate("/patient-portal/forms/survey")}
          >
            Start
          </Buttons>
        )
      }
    />
  );

  return (
    <Box sx={styles.page}>
      <Typography component="h1" sx={styles.title}>
        Forms
      </Typography>

      <Box sx={styles.tabs}>
        <StatusTabs
          value={tab}
          onChange={(value) => setParams({ tab: value })}
          options={[
            {
              value: "intake",
              label: "Intake & registration",
              count: intake.length,
            },
            { value: "consent", label: "Consent forms", count: consent.length },
            {
              value: "screening",
              label: "Screenings & assessments",
              count: 0,
            },
            { value: "surveys", label: "Surveys", count: surveys.length },
          ]}
        />
      </Box>

      {tab === "intake" && formList(intake)}
      {tab === "consent" && formList(consent)}

      {tab === "screening" && (
        <Card sx={styles.listCard}>
          <Box sx={styles.empty}>
            <Box sx={styles.emptyIcon}>
              <FileText size={18} />
            </Box>
            <Typography component="h2" sx={styles.emptyTitle}>
              No screening forms yet
            </Typography>
            <Typography sx={styles.emptyText}>
              Crystal has not chosen which screening and assessment
              questionnaires it uses. When your care team assigns one, it will
              appear here.
            </Typography>
          </Box>
        </Card>
      )}

      {tab === "surveys" && (
        <Box sx={styles.listStack}>
          <Card sx={styles.listCard}>
            <Typography component="h2" sx={styles.listHeading}>
              Waiting for you
            </Typography>
            {waiting.length ? (
              <List>{waiting.map(surveyRow)}</List>
            ) : (
              <Typography sx={{ ...styles.rowDetail, px: 2.5, pb: 2 }}>
                Nothing to answer right now. Thank you.
              </Typography>
            )}
          </Card>
          <Card sx={styles.listCard}>
            <Typography component="h2" sx={styles.listHeading}>
              Survey history
            </Typography>
            <List>{answered.map(surveyRow)}</List>
          </Card>
        </Box>
      )}

      <Snackbar
        open={Boolean(toast)}
        message={
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
            <Check size={16} color="#17B26A" />
            {toast}
          </Box>
        }
        autoHideDuration={4000}
        onClose={(_, reason) => {
          // A click elsewhere must not override where that click is going
          if (reason === "clickaway") return;
          navigate(location.pathname + location.search, { replace: true });
        }}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        sx={styles.toast}
      />
    </Box>
  );
}
