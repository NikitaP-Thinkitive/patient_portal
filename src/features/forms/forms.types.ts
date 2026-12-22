export type FormTab = "intake" | "consent" | "screening" | "surveys";

export type FormStatus = "todo" | "assigned" | "completed";

export type FormId =
  | "previsit"
  | "history"
  | "coverage"
  | "contact"
  | "consent-to-treatment"
  | "hia"
  | "chiro";

/** A label and its value, e.g. "Assigned" / "09/18/2026" */
export type Fact = [label: string, value: string];

export interface Question {
  id: string;
  type: "text" | "textarea" | "radio" | "checkbox";
  label: string;
  /** Label used on the read-only page */
  viewLabel: string;
  placeholder?: string;
  options?: string[];
  required?: boolean;
}

export interface QuestionSection {
  title: string;
  questions: Question[];
}

export interface FactSection {
  title: string;
  facts: Fact[];
}

export type Answers = Record<string, string | boolean>;

export interface PatientForm {
  id: FormId;
  tab: "intake" | "consent";
  title: string;
  description: string;
  status: FormStatus;
  assignedOn: string;
  completedOn?: string;
  /** e.g. "Mon, Sep 21, 2026", shown on the read-only page */
  submittedOn?: string;
  /** Extra rows of the "About this form" card, between the dates and the end */
  about?: Fact[];

  /** The rest is only for forms the patient fills in */
  intro?: string;
  onFile?: Fact[];
  sections?: QuestionSection[];
  defaults?: Answers;
  submitLabel?: string;
  /** Shows "Signing as" and the date under the questions */
  signed?: boolean;

  /** What the read-only page shows */
  completedSections?: FactSection[];
}

export interface Survey {
  id: string;
  title: string;
  detail: string;
  sentOn: string;
  answeredOn?: string;
  rating?: string;
}

export interface SurveyQuestion {
  id: string;
  label: string;
  options?: string[];
  /** Words under the two ends of the scale */
  ends?: [string, string];
}
