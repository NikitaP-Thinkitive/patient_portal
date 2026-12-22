export type MedicationStatus = "Approved" | "Pending" | "Denied";
export type Medication = {
  id: string;
  name: string;
  frequency: string;
  started: string;
  prescriber: string;
  repeats: number | null;
  status: MedicationStatus;
};
export type PastMedication = {
  id: string;
  name: string;
  started: string;
  ended: string;
  reason: string;
};
export type Pharmacy = {
  id: string;
  name: string;
  address: string;
  phone: string;
};
