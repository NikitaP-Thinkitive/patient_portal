import {
  Clock3,
  CircleDollarSign,
  CalendarDays,
  ClipboardList,
  MessageSquare,
  CreditCard,
  FlaskConical,
  Syringe,
} from "lucide-react";

import type {
  Doctor,
  Appointment,
  Medication,
  LabResult,
  Allergy,
  Attention,
} from "./home.types";

// Doctor details
export const mockDoctor: Doctor = {
  id: "DOC001",
  name: "Dr. Amara Okafor",
  designation: "MD",
  specialization: "Family Medicine & Urgent Care",
};

// Patient details
export const mockPatient = {
  id: "PAT001",
  name: "Marisol Vega",
  greeting: "Hello, Marisol",
  mrn: "100319",
};

// Today's appointment
export const mockTodayVisit = {
  month: "SEP",
  day: "21",
  weekday: "MON",
  title: "Travel medicine consult · Trip to Peru in November",
  date: "Mon, Sep 21, 2026",
  time: "11:00 AM – 11:20 AM",
  visitType: "Video visit",
  fee: "$60.00",
  status: "Confirmed",
  doctorId: "DOC001",
};

// Upcoming appointments
export const mockUpcomingVisits: Appointment[] = [
  {
    id: "APT001",
    month: "SEP",
    day: "21",
    title: "Follow-up · Sore throat recheck",
    subtitle: "Mon · 2:30 PM · Crystal Urgent Care",
    status: "Late · 20 min",
  },
  {
    id: "APT002",
    month: "OCT",
    day: "6",
    title: "Annual physical · Yearly check-up",
    subtitle: "Tue · 9:00 AM · Crystal Urgent Care",
    status: "Requested",
  },
];

// Lab results
export const mockLabResults: LabResult[] = [
  {
    id: "LAB001",
    name: "Comprehensive metabolic panel",
    doctor: "Dr. Amara Okafor",
    releasedDate: "09/17/2026",
    status: "Ready",
  },
];

// Medications
export const mockMedications: Medication[] = [
  {
    id: "MED001",
    name: "Amlodipine 5 mg",
    detail: "Once daily",
    repeats: "2 repeats left",
  },
  {
    id: "MED002",
    name: "Atorvastatin 20 mg",
    detail: "Once daily",
    repeats: "3 repeats left",
  },
  {
    id: "MED003",
    name: "Cetirizine 10 mg",
    detail: "As needed",
    repeats: "—",
  },
  {
    id: "MED004",
    name: "Vitamin D 1000 IU",
    detail: "Once daily",
    repeats: "—",
  },
];

// Needs attention
export const mockAttentionItems: Attention[] = [
  {
    id: "ATT001",
    icon: Clock3,
    title: "Dr. Daniel Reyes is running 20 min late",
    detail: "Your 2:30 PM visit today is now around 2:50 PM",
    route: "/patient-portal/appointments",
  },
  {
    id: "ATT002",
    icon: CircleDollarSign,
    title: "Pay the $60.00 visit fee",
    detail: "Before today’s video visit",
    route: "/patient-portal/billing",
  },
  {
    id: "ATT003",
    icon: CalendarDays,
    title: "Pre-check-in for 2:30 PM today",
    detail: "Follow-up · Dr. Daniel Reyes",
    route: "/patient-portal/appointments",
  },
  {
    id: "ATT004",
    icon: ClipboardList,
    title: "Finish 2 forms",
    detail: "Pre-visit health questionnaire · Consent to treatment",
    route: "/patient-portal/forms",
  },
  {
    id: "ATT005",
    icon: MessageSquare,
    title: "1 survey to answer",
    detail: "Your urgent care visit on Sep 2",
    route: "/patient-portal/messages",
  },
  {
    id: "ATT006",
    icon: CreditCard,
    title: "$25.00 balance due",
    detail: "Sick note · due Sep 23",
    route: "/patient-portal/billing",
  },
  {
    id: "ATT007",
    icon: FlaskConical,
    title: "1 result ready to view",
    detail: "Comprehensive metabolic panel",
    route: "/patient-portal/orders",
  },
  {
    id: "ATT008",
    icon: MessageSquare,
    title: "2 unread messages",
    detail: "From your providers",
    route: "/patient-portal/messages",
  },
  {
    id: "ATT009",
    icon: Syringe,
    title: "Influenza vaccine due",
    detail: "Ask at any visit, or at the front desk",
    route: "/patient-portal/vaccines",
  },
];

// Allergies
export const mockAllergies: Allergy[] = [
  { id: "ALG001", name: "Penicillin", reaction: "Hives" },
  { id: "ALG002", name: "Latex", reaction: "Skin rash" },
  { id: "ALG003", name: "Sulfa drugs", reaction: "Rash" },
];

// Quick information
export const mockHomeSummary = {
  upcomingVisitCount: 2,
  resultCount: 1,
  medicationCount: 4,
  attentionCount: 9,
  dueAmount: "$25.00",
};
