import type { DocumentRecord } from "./documents.types";
import { CreditCard, Pill, UserRound } from "lucide-react";
export const documentsData: DocumentRecord[] = [
  {
    id: "lab-report",
    name: "Comprehensive metabolic panel — report",
    type: "Lab result",
    category: "Medical record",
    received: "09/16/2026",
    addedBy: "Care team",
    destination: "/patient-portal/orders",
  },
  {
    id: "visit-summary",
    name: "Visit summary — 2 September",
    type: "Visit summary",
    category: "Clinical",
    received: "09/02/2026",
    addedBy: "Care team",
    destination: "/patient-portal/visit-summary-0902.html",
  },
  {
    id: "after-visit",
    name: "After-visit instructions — 2 September",
    type: "Visit summary",
    category: "Clinical",
    received: "09/02/2026",
    addedBy: "Care team",
    destination: "/patient-portal/appointments?tab=past",
  },
  {
    id: "health-card",
    name: "Alberta Health card",
    type: "Coverage",
    category: "Administrative",
    received: "04/02/2026",
    addedBy: "You",
  },
  {
    id: "receipt",
    name: "Chiropractic receipt — 18 August",
    type: "Receipt",
    category: "Billing",
    received: "08/14/2026",
    addedBy: "Care team",
    destination: "/patient-portal/billing",
  },
];

export const uploadDocumentTypes = [
  {
    id: "id",
    label: "Photo ID",
    detail: "Driver’s licence, Alberta ID card or passport",
    icon: UserRound,
  },
  {
    id: "coverage",
    label: "Coverage card",
    detail: "Alberta Health card, another province, insurance or NIHB",
    icon: CreditCard,
  },
  {
    id: "meds",
    label: "Medication list",
    detail: "A pharmacy printout or the labels on your bottles",
    icon: Pill,
  },
];
