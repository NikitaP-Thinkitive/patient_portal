/** One row of the "by visit" data: everything measured at a single visit. */
export interface VitalReading {
  id: string;
  /** ISO date, e.g. "2026-09-02" */
  date: string;
  /** Where it was taken, e.g. "Urgent care" */
  visit: string;
  /** Why the patient came, used in captions, e.g. "sore-throat visit" */
  reason?: string;
  systolic: number;
  diastolic: number;
  pulse: number;
  weight: number;
  bmi: number;
  temperature: number;
  spo2: number;
}

/** The numeric fields of a reading that can be drawn as a line. */
export type VitalField =
  | "systolic"
  | "diastolic"
  | "pulse"
  | "weight"
  | "bmi"
  | "temperature"
  | "spo2";

export type VitalKey =
  | "bloodPressure"
  | "pulse"
  | "weight"
  | "bmi"
  | "temperature"
  | "oxygen";

/** Everything the vitals page shows. */
export interface VitalsData {
  /** Oldest -> newest */
  readings: VitalReading[];
  latest: VitalReading;
  heightCm: number;
}

/** One line on a chart (blood pressure has two, the rest have one). */
export interface VitalSeries {
  field: VitalField;
  label: string;
  color: string;
}

/** Everything that makes one vital different from another. */
export interface VitalConfig {
  key: VitalKey;
  title: string;
  unit: string;
  /** Digits after the decimal point when showing a value */
  decimals: number;
  series: VitalSeries[];
  /** Healthy range drawn as a shaded band: [low, high]. Leave out if none. */
  band?: [number, number];
  /** Lowest and highest value on the Y axis */
  yDomain: [number, number];
  yTicks: number[];
  /** Big number at the top of the section, e.g. "128/82" */
  headline: (latest: VitalReading) => string;
  /** One plain-language sentence under the headline */
  caption: (readings: VitalReading[]) => string;
}

/** The latest values shown in the summary strip. */
export interface VitalsSummary {
  latestDate: string;
  visit: string;
  items: { label: string; value: string; unit: string }[];
}
