import { useSyncExternalStore } from "react";

import type {
  Answers,
  FactSection,
  FormId,
  PatientForm,
  Survey,
  SurveyQuestion,
} from "./forms.types";

/** The design's "today" */
export const TODAY = {
  short: "09/21/2026",
  long: "Mon, Sep 21, 2026",
  time: "10:52 AM",
};

export const SIGNER = { name: "Marisol Vega", mrn: "100319" };

const CARE_TEAM = "Your care team at Crystal Urgent Care";
const YES_NO = ["Yes", "No"];

const initialForms: PatientForm[] = [
  {
    id: "previsit",
    tab: "intake",
    title: "Pre-visit health questionnaire",
    description: "Tell us why you are coming in and how you have been.",
    status: "todo",
    assignedOn: "09/18/2026",
    about: [
      ["For", "Annual physical · Yearly check-up"],
      ["Takes", "About 3 minutes"],
      ["Who sees it", CARE_TEAM],
    ],
    intro:
      "For your annual physical on Tue, Oct 6, 2026 at 9:00 AM with Dr. Daniel Reyes. Your answers reach them before the visit.",
    sections: [
      {
        title: "Why you are coming in",
        questions: [
          {
            id: "topic",
            type: "textarea",
            label: "What would you like to talk about?",
            viewLabel: "What you would like to talk about",
            placeholder:
              "For example: my home readings, a side effect, a new symptom",
            required: true,
          },
        ],
      },
      {
        title: "Since your last visit",
        questions: [
          {
            id: "bpChecked",
            type: "radio",
            label: "Have you checked your blood pressure at home?",
            viewLabel: "Checked your blood pressure at home?",
            options: YES_NO,
          },
          {
            id: "reading",
            type: "text",
            label: "Your most recent reading",
            viewLabel: "Most recent reading",
            placeholder: "For example: 132/84",
          },
          {
            id: "symptoms",
            type: "radio",
            label: "Any headaches, dizziness or chest pain?",
            viewLabel: "Headaches, dizziness or chest pain?",
            options: YES_NO,
          },
          {
            id: "medicines",
            type: "radio",
            label: "Are you taking your medicines as prescribed?",
            viewLabel: "Taking your medicines as prescribed?",
            options: YES_NO,
          },
        ],
      },
      {
        title: "Medicines and allergies",
        questions: [
          {
            id: "upToDate",
            type: "checkbox",
            label: "My medicines and allergies in the portal are up to date",
            viewLabel: "Up to date in the portal",
          },
        ],
      },
    ],
    defaults: { bpChecked: "Yes", symptoms: "No", medicines: "Yes" },
    submitLabel: "Submit form",
  },
  {
    id: "history",
    tab: "intake",
    title: "Medical history update",
    description: "Conditions, surgeries and family history.",
    status: "assigned",
    assignedOn: "08/26/2026",
    about: [
      ["Takes", "About 2 minutes"],
      ["Who sees it", CARE_TEAM],
    ],
    intro:
      "Check what we have on file and tell us what has changed. Your care team reviews each change before it goes on your record.",
    onFile: [
      ["Conditions", "Hypertension, Seasonal allergic rhinitis, Migraine"],
      ["Surgeries", "Appendectomy, Wisdom teeth removal"],
      ["Past history", "Asthma, Anaemia"],
      [
        "Family history",
        "Hypertension (mother), Type 2 diabetes (grandmother), Coronary artery disease (father)",
      ],
    ],
    sections: [
      {
        title: "What has changed",
        questions: [
          {
            id: "conditions",
            type: "textarea",
            label: "New conditions or diagnoses",
            viewLabel: "New conditions",
            placeholder: "Leave blank if nothing is new",
          },
          {
            id: "surgeries",
            type: "textarea",
            label: "New surgeries or procedures",
            viewLabel: "New surgeries",
            placeholder: "Leave blank if nothing is new",
          },
          {
            id: "family",
            type: "textarea",
            label: "Changes in your family’s health",
            viewLabel: "Family health",
            placeholder: "For example: my brother was diagnosed with diabetes",
          },
        ],
      },
      {
        title: "Confirm",
        questions: [
          {
            id: "confirmed",
            type: "checkbox",
            label:
              "I have checked my history. Apart from the changes above, it is up to date.",
            viewLabel: "History up to date",
            required: true,
          },
        ],
      },
    ],
    submitLabel: "Submit form",
  },
  {
    id: "coverage",
    tab: "intake",
    title: "Coverage update",
    description: "Add or change the Alberta Health card we have on file.",
    status: "assigned",
    assignedOn: "07/23/2026",
    about: [
      ["Takes", "About 1 minute"],
      ["Who sees it", CARE_TEAM],
    ],
    intro:
      "Check the coverage we have on file. If anything has changed, upload a photo of the new card and we fill in the details for you to check.",
    onFile: [
      ["Alberta Health card", "PHN •••• •6789 · Marisol Vega"],
      [
        "Extended health",
        "Sun Life (group benefits) · Plan 77120 · Member 0004 8213",
      ],
    ],
    sections: [
      {
        title: "Has your coverage changed?",
        questions: [
          {
            id: "changed",
            type: "radio",
            label: "Has your coverage changed?",
            viewLabel: "Has your coverage changed?",
            options: ["No, it is the same", "Yes, it has changed"],
            required: true,
          },
        ],
      },
    ],
    submitLabel: "Confirm coverage",
  },
  {
    id: "contact",
    tab: "intake",
    title: "Contact and emergency details",
    description: "Keep your phone, address and emergency contact up to date.",
    status: "completed",
    assignedOn: "08/20/2026",
    completedOn: "09/02/2026",
    submittedOn: "Wed, Sep 2, 2026",
    about: [["Who sees it", CARE_TEAM]],
    completedSections: [
      {
        title: "Contact",
        facts: [
          ["Mobile", "(403) 555-0142"],
          ["Email", "marisol.vega@example.com"],
          ["Address", "312 – 1120 Kensington Road NW, Calgary, AB T2N 3P5"],
        ],
      },
      {
        title: "Emergency contacts",
        facts: [
          ["Rafael Vega", "Spouse · (403) 555-0177"],
          ["Rosa Vega", "Mother-in-law · (403) 555-0193"],
        ],
      },
    ],
  },
  {
    id: "consent-to-treatment",
    tab: "consent",
    title: "Consent to treatment",
    description: "General consent for the care we provide.",
    status: "todo",
    assignedOn: "09/18/2026",
    about: [
      ["Needed before", "Your visit on Tue, Oct 6, 2026"],
      ["Takes", "About 2 minutes"],
      ["Valid", "Until you withdraw it"],
    ],
  },
  {
    id: "hia",
    tab: "consent",
    title: "Health Information Act notice",
    description: "How we protect and use your health information.",
    status: "completed",
    assignedOn: "01/26/2026",
    completedOn: "02/01/2026",
    submittedOn: "Sun, Feb 1, 2026",
    about: [["Who sees it", CARE_TEAM]],
    completedSections: [
      {
        title: "What you acknowledged",
        facts: [
          [
            "Notice",
            "How Crystal Urgent Care collects, uses and shares your health information under Alberta’s Health Information Act",
          ],
          ["Acknowledged by", SIGNER.name],
        ],
      },
    ],
  },
  {
    id: "chiro",
    tab: "consent",
    title: "Chiropractic intake and consent",
    description: "Before a chiropractic visit. Chiropractic is private pay.",
    status: "assigned",
    assignedOn: "09/01/2026",
    about: [
      ["For", "Chiropractic visits"],
      ["Takes", "About 3 minutes"],
      ["Who sees it", CARE_TEAM],
    ],
    intro:
      "Before your chiropractic visit with Dr. Nadia Brant. Chiropractic is private pay ($65.00 for a follow-up, $95.00 for a first visit); Alberta Health Care does not cover it.",
    sections: [
      {
        title: "Your back, neck or joints",
        questions: [
          {
            id: "where",
            type: "textarea",
            label: "Where is the pain or stiffness?",
            viewLabel: "Where",
            placeholder: "For example: lower back, worse after sitting",
            required: true,
          },
          {
            id: "started",
            type: "text",
            label: "When did it start?",
            viewLabel: "Started",
            placeholder: "For example: about two weeks ago",
          },
          {
            id: "seenBefore",
            type: "radio",
            label: "Have you seen a chiropractor before?",
            viewLabel: "Seen a chiropractor before?",
            options: YES_NO,
          },
          {
            id: "numbness",
            type: "radio",
            label: "Any numbness, tingling or weakness in your arms or legs?",
            viewLabel: "Numbness, tingling or weakness?",
            options: YES_NO,
          },
          {
            id: "injury",
            type: "radio",
            label: "Any recent fall, accident or injury?",
            viewLabel: "Recent fall or injury?",
            options: YES_NO,
          },
        ],
      },
      {
        title: "Consent",
        questions: [
          {
            id: "consent",
            type: "checkbox",
            label:
              "I understand chiropractic is private pay, and I consent to Dr. Nadia Brant assessing and treating me.",
            viewLabel: "Private pay understood, and consent given",
            required: true,
          },
        ],
      },
    ],
    defaults: { seenBefore: "Yes", numbness: "No", injury: "No" },
    submitLabel: "Sign and submit",
    signed: true,
  },
];

export const consentContent = {
  lead: "This form asks for your consent to the care Crystal Urgent Care provides. Please read it before you sign.",
  requestedBy: "Crystal Urgent Care",
  agree: [
    "Examinations, tests and treatment that your provider recommends and explains to you.",
    "Your provider will tell you about the risks, benefits and other options before any procedure, and ask you again for anything beyond routine care.",
    "Students and residents may take part in your care, with your permission each time.",
  ],
  rights: [
    "You can ask questions at any time, and say no to any test or treatment.",
    "You can withdraw this consent in writing at any time.",
    "Your health information is collected, used and shared under Alberta’s Health Information Act.",
  ],
  duration:
    "Until you withdraw it. We will ask you to review it every two years.",
  next: [
    "Your care team sees the signed form before your visit.",
    "Nothing more to do for this form until it is due for review in two years.",
    "Changed your mind? Tell the clinic in writing to withdraw it.",
  ],
};

const initialSurveys: Survey[] = [
  {
    id: "urgent-0902",
    title: "Your urgent care visit on Wed, Sep 2, 2026",
    detail: "With Dr. Daniel Reyes · about two minutes",
    sentOn: "09/03/2026",
  },
  {
    id: "followup-0714",
    title: "Your follow-up visit on Tue, Jul 14, 2026",
    detail: "With Dr. Amara Okafor · about two minutes",
    sentOn: "07/15/2026",
    answeredOn: "07/16/2026",
    rating: "Excellent",
  },
  {
    id: "video-0211",
    title: "Your video visit on Wed, Feb 11, 2026",
    detail: "With Dr. Amara Okafor · about two minutes",
    sentOn: "02/11/2026",
    answeredOn: "02/12/2026",
    rating: "Good",
  },
];

export const surveyQuestions: SurveyQuestion[] = [
  {
    id: "overall",
    label: "Overall, how would you rate your visit?",
    options: ["Very poor", "Poor", "Fair", "Good", "Excellent"],
  },
  {
    id: "ease",
    label: "How easy was it to book and check in?",
    options: ["Very hard", "Hard", "Okay", "Easy", "Very easy"],
  },
  {
    id: "clear",
    label: "Did your provider explain things in a way you could understand?",
    options: ["Not at all", "Partly", "Yes, completely"],
  },
  {
    id: "recommend",
    label:
      "How likely are you to recommend Crystal Urgent Care to a friend or family member?",
    options: Array.from({ length: 11 }, (_, score) => String(score)),
    ends: ["Not at all likely", "Extremely likely"],
  },
  {
    id: "comments",
    label: "Is there anything else you would like to tell us?",
  },
];

export const surveyDefaults: Record<string, string> = {
  overall: "Excellent",
  ease: "Easy",
  clear: "Yes, completely",
  recommend: "9",
  comments: "The wait was short and Dr. Reyes was very kind.",
};

/*
 * There is no API: what the patient submits is kept here in memory, so it
 * survives moving between pages and is reset by a page refresh.
 */
let state = { forms: initialForms, surveys: initialSurveys };
const listeners = new Set<() => void>();

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

const update = (next: typeof state) => {
  state = next;
  listeners.forEach((listener) => listener());
};

export const useFormsData = () => useSyncExternalStore(subscribe, () => state);

/** Forms and surveys marked "To do", shown as the badge in the sidebar */
export const useToDoCount = () => {
  const { forms, surveys } = useFormsData();
  return (
    forms.filter((form) => form.status === "todo").length +
    surveys.filter((survey) => !survey.answeredOn).length
  );
};

const answerText = (value: string | boolean | undefined, isBox: boolean) => {
  if (isBox) return value ? "Yes, confirmed" : "No";
  return String(value ?? "").trim() || "Nothing new";
};

/** Turns the submitted answers into what the read-only page shows */
const summarise = (form: PatientForm, answers: Answers): FactSection[] => {
  const sections = (form.sections ?? []).map((section) => ({
    title: form.id === "coverage" ? "Coverage" : section.title,
    facts: section.questions.map((question): [string, string] => {
      const value = answers[question.id];
      const text = answerText(value, question.type === "checkbox");
      return [
        question.viewLabel,
        // "Nothing new" only makes sense on the history form
        text === "Nothing new" && form.id !== "history" ? "—" : text,
      ];
    }),
  }));

  if (form.id === "coverage") {
    sections[0].facts.push(
      ["Alberta Health card", "PHN •••• •6789"],
      ["Extended health", "Sun Life (group benefits)"],
    );
  }
  if (form.signed) {
    sections[sections.length - 1].facts.push(["Signed", SIGNER.name]);
  }
  return sections;
};

export const completeForm = (id: FormId, answers: Answers = {}) =>
  update({
    ...state,
    forms: state.forms.map((form) =>
      form.id === id
        ? {
            ...form,
            status: "completed",
            completedOn: TODAY.short,
            submittedOn: TODAY.long,
            completedSections: summarise(form, answers),
          }
        : form,
    ),
  });

export const completeSurvey = (id: string, rating: string) =>
  update({
    ...state,
    surveys: state.surveys.map((survey) =>
      survey.id === id
        ? { ...survey, answeredOn: TODAY.short, rating }
        : survey,
    ),
  });
