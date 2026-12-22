import type { HistoryRecord, HistoryTab } from "./patientHistory.types";
export const initialHistory: Record<HistoryTab, HistoryRecord[]> = {
  conditions: [
    {
      id: "c1",
      name: "Hypertension",
      first: "01/15/2024",
      second: "01/15/2024",
      note: "Managed with amlodipine.",
      status: "Approved",
    },
    {
      id: "c2",
      name: "Seasonal allergic rhinitis",
      first: "04/02/2026",
      second: "04/02/2026",
      note: "Worse in the spring.",
      status: "Approved",
    },
    {
      id: "c3",
      name: "Migraine",
      first: "02/03/2026",
      second: "02/03/2026",
      note: "Reported by me; two or three a month.",
      status: "Pending",
    },
  ],
  surgeries: [
    {
      id: "s1",
      name: "Appendectomy",
      first: "06/08/2015",
      second: "06/08/2020",
      note: "Laparoscopic, no complications.",
      status: "Approved",
    },
    {
      id: "s2",
      name: "Wisdom teeth removal",
      first: "09/12/2011",
      second: "08/27/2026",
      note: "All four, under sedation.",
      status: "Pending",
    },
  ],
  past: [
    {
      id: "p1",
      name: "Asthma",
      first: "03/01/2004",
      second: "06/30/2012",
      note: "Childhood asthma, grown out of it.",
      status: "Approved",
    },
    {
      id: "p2",
      name: "Anaemia",
      first: "11/04/2019",
      second: "05/20/2020",
      note: "Iron supplements for six months.",
      status: "Approved",
    },
  ],
  family: [
    {
      id: "f1",
      name: "Hypertension",
      first: "Mother",
      second: "48",
      note: "—",
      status: "Approved",
    },
    {
      id: "f2",
      name: "Type 2 diabetes",
      first: "Grandmother",
      second: "60",
      note: "Maternal side.",
      status: "Approved",
    },
    {
      id: "f3",
      name: "Coronary artery disease",
      first: "Father",
      second: "55",
      note: "Bypass in his fifties.",
      status: "Approved",
    },
  ],
};
export const historyNameOptions: Record<HistoryTab, string[]> = {
  conditions: [
    "Hypertension",
    "Seasonal allergic rhinitis",
    "Migraine",
    "Asthma",
    "Other",
  ],
  surgeries: ["Appendectomy", "Wisdom teeth removal", "Other"],
  past: ["Asthma", "Anaemia", "Other"],
  family: [
    "Hypertension",
    "Type 2 diabetes",
    "Coronary artery disease",
    "Other",
  ],
};
export const tabMeta: Record<
  HistoryTab,
  {
    label: string;
    add: string;
    search: string;
    columns: [string, string, string, string];
  }
> = {
  conditions: {
    label: "Conditions",
    add: "Add condition",
    search: "Search conditions",
    columns: ["Condition", "Onset", "Recorded", "Note"],
  },
  surgeries: {
    label: "Surgeries",
    add: "Add surgery",
    search: "Search surgeries",
    columns: ["Surgery", "Date", "Recorded", "Note"],
  },
  past: {
    label: "Past medical history",
    add: "Add to past history",
    search: "Search past medical history",
    columns: ["Condition or event", "From", "To", "Note"],
  },
  family: {
    label: "Family history",
    add: "Add family history",
    search: "Search family history",
    columns: ["Problem", "Relative", "Onset age", "Note"],
  },
};
