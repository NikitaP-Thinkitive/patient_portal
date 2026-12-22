import dayjs from "dayjs";

import type { VitalField, VitalReading } from "./vitals.types";

/** "2026-09-02" -> "09/02/2026" (used in tables and captions) */
export const formatDate = (iso: string) => dayjs(iso).format("MM/DD/YYYY");

/** "2026-09-02" -> "Sep ’26" (used on the chart's bottom axis) */
export const formatMonthYear = (iso: string) => dayjs(iso).format("MMM [’]YY");

/** "2026-09-02" -> "Wed, Sep 2, 2026" (used in the page subheader) */
export const formatLongDate = (iso: string) =>
  dayjs(iso).format("ddd, MMM D, YYYY");

/** 68.9 -> "68.9", 98 with 0 decimals -> "98" */
export const formatValue = (value: number, decimals: number) =>
  value.toFixed(decimals);

/** Readings sorted oldest -> newest, so the chart reads left to right. */
export const sortByDate = (readings: VitalReading[]) =>
  [...readings].sort((a, b) => a.date.localeCompare(b.date));

/** Rounds away tiny floating point errors, e.g. 68.9 - 71.8 = -2.9000000000000057 */
const round = (value: number, decimals: number) =>
  Number(value.toFixed(decimals));

/**
 * One sentence about how a single number moved, e.g.
 * "Down 2.9 kg since Nov ’25." or "No change since Nov ’25."
 */
export function describeChange(
  readings: VitalReading[],
  field: VitalField,
  unit: string,
  decimals: number,
): string {
  const first = readings[0];
  const last = readings[readings.length - 1];
  const diff = round(last[field] - first[field], decimals);
  const since = `since ${formatMonthYear(first.date)}.`;

  if (diff === 0) return `No change ${since}`;

  const direction = diff < 0 ? "Down" : "Up";
  const amount = Math.abs(diff).toFixed(decimals);
  return `${direction} ${amount}${unit ? ` ${unit}` : ""} ${since}`;
}

/** Same idea for blood pressure, which has two numbers: "Down 20/12 since Nov ’25." */
export function describeBloodPressureChange(readings: VitalReading[]): string {
  const first = readings[0];
  const last = readings[readings.length - 1];
  const systolicDiff = last.systolic - first.systolic;
  const diastolicDiff = last.diastolic - first.diastolic;
  const since = `since ${formatMonthYear(first.date)}.`;

  if (systolicDiff === 0 && diastolicDiff === 0) return `No change ${since}`;

  const amount = `${Math.abs(systolicDiff)}/${Math.abs(diastolicDiff)}`;
  if (systolicDiff <= 0 && diastolicDiff <= 0) return `Down ${amount} ${since}`;
  if (systolicDiff >= 0 && diastolicDiff >= 0) return `Up ${amount} ${since}`;
  return `Changed since ${formatMonthYear(first.date)}.`;
}
