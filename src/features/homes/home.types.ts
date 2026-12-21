import type { LucideIcon } from "lucide-react";

export interface Doctor {
  id: string;
  name: string;
  designation: string;
  specialization: string;
}

export interface Appointment {
  id: string;
  month: string;
  day: string;
  title: string;
  subtitle: string;
  status: string;
}

export interface Medication {
  id: string;
  name: string;
  detail: string;
  repeats: string;
}

export interface LabResult {
  id: string;
  name: string;
  doctor: string;
  releasedDate: string;
  status: string;
}

export interface Allergy {
  id: string;
  name: string;
  reaction: string;
}

export interface Attention {
  id: string;
  icon: LucideIcon;
  title: string;
  detail: string;
  route: string;
}
