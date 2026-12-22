import type { Medication, PastMedication, Pharmacy } from "./medications.types";
export const medicationNameOptions = [
  "Amlodipine 5 mg",
  "Atorvastatin 20 mg",
  "Cetirizine 10 mg",
  "Vitamin D 1000 IU",
  "Other",
];

export const activeMedicationData: Medication[] = [
  {
    id: "amlodipine",
    name: "Amlodipine 5 mg",
    frequency: "Once daily",
    started: "05/07/2026",
    prescriber: "Dr. Amara Okafor",
    repeats: 2,
    status: "Approved",
  },
  {
    id: "atorvastatin",
    name: "Atorvastatin 20 mg",
    frequency: "Once daily",
    started: "12/04/2025",
    prescriber: "Dr. Amara Okafor",
    repeats: 3,
    status: "Approved",
  },
  {
    id: "cetirizine",
    name: "Cetirizine 10 mg",
    frequency: "As needed",
    started: "03/04/2026",
    prescriber: "Self-reported",
    repeats: null,
    status: "Approved",
  },
  {
    id: "vitamin-d",
    name: "Vitamin D 1000 IU",
    frequency: "Once daily",
    started: "01/27/2026",
    prescriber: "Self-reported",
    repeats: null,
    status: "Approved",
  },
  {
    id: "melatonin",
    name: "Melatonin 3 mg",
    frequency: "At night",
    started: "08/29/2026",
    prescriber: "Self-reported",
    repeats: null,
    status: "Pending",
  },
];

export const pastMedicationData: PastMedication[] = [
  {
    id: "amoxicillin",
    name: "Amoxicillin 500 mg",
    started: "03/02/2026",
    ended: "03/12/2026",
    reason: "Finished the full course for a sinus infection",
  },
  {
    id: "prednisone",
    name: "Prednisone 20 mg",
    started: "03/04/2026",
    ended: "03/09/2026",
    reason: "Short course for a rash",
  },
  {
    id: "naproxen",
    name: "Naproxen 500 mg",
    started: "05/01/2026",
    ended: "05/14/2026",
    reason: "No longer needed",
  },
];

export const pharmacyData: Pharmacy[] = [
  {
    id: "kensington",
    name: "Kensington Care Pharmacy",
    address: "1104 Kensington Road NW, Calgary",
    phone: "(403) 555-0150",
  },
  {
    id: "bowness",
    name: "Bowness Road Pharmacy",
    address: "6408 Bowness Road NW, Calgary",
    phone: "(403) 555-0184",
  },
  {
    id: "crowfoot",
    name: "Crowfoot Health Pharmacy",
    address: "20 Crowfoot Rise NW, Calgary",
    phone: "(403) 555-0122",
  },
  {
    id: "sunnyside",
    name: "Sunnyside Family Pharmacy",
    address: "310 10 Street NW, Calgary",
    phone: "(403) 555-0109",
  },
];
