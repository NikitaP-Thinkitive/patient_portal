import type { VitalConfig, VitalReading } from "./vitals.types";
import {
  describeBloodPressureChange,
  describeChange,
  formatDate,
  formatValue,
} from "./vitals.utils";

const BLUE = "#3F66AF";
const LIGHT_BLUE = "#8EC1FF";

/**
 * One entry per chart section, in the order they appear on the page.
 * To add a new vital, add an entry here: no component needs to change.
 */
export const VITAL_CONFIGS: VitalConfig[] = [
  {
    key: "bloodPressure",
    title: "Blood pressure",
    unit: "mmHg",
    decimals: 0,
    series: [
      { field: "systolic", label: "Systolic (top number)", color: BLUE },
      {
        field: "diastolic",
        label: "Diastolic (bottom number)",
        color: LIGHT_BLUE,
      },
    ],
    band: [70, 130],
    yDomain: [70, 160],
    yTicks: [70, 100, 130, 160],
    headline: (latest) => `${latest.systolic}/${latest.diastolic}`,
    caption: (readings) =>
      `${describeBloodPressureChange(readings)} The shaded band is the healthy range for the top number, below 130.`,
  },
  {
    key: "pulse",
    title: "Pulse",
    unit: "bpm",
    decimals: 0,
    series: [{ field: "pulse", label: "Pulse", color: BLUE }],
    band: [60, 100],
    yDomain: [50, 110],
    yTicks: [50, 70, 90, 110],
    headline: (latest) => formatValue(latest.pulse, 0),
    caption: () =>
      "Resting heart rate. The shaded band is the usual adult range, 60 to 100.",
  },
  {
    key: "weight",
    title: "Weight",
    unit: "kg",
    decimals: 1,
    series: [{ field: "weight", label: "Weight", color: BLUE }],
    // No healthy range for weight, so no shaded band.
    yDomain: [66, 75],
    yTicks: [66, 69, 72, 75],
    headline: (latest) => formatValue(latest.weight, 1),
    caption: (readings) => describeChange(readings, "weight", "kg", 1),
  },
  {
    key: "bmi",
    title: "BMI",
    unit: "",
    decimals: 1,
    series: [{ field: "bmi", label: "BMI", color: BLUE }],
    band: [18.5, 24.9],
    yDomain: [18, 30],
    yTicks: [18, 22, 26, 30],
    headline: (latest) => formatValue(latest.bmi, 1),
    caption: () =>
      "Worked out from your height and weight. The shaded band is 18.5 to 24.9.",
  },
  {
    key: "temperature",
    title: "Temperature",
    unit: "°C",
    decimals: 1,
    series: [{ field: "temperature", label: "Temperature", color: BLUE }],
    band: [36.1, 37.2],
    yDomain: [35.5, 38.5],
    yTicks: [35.5, 36.5, 37.5, 38.5],
    headline: (latest) => formatValue(latest.temperature, 1),
    caption: (readings) => {
      const latest: VitalReading = readings[readings.length - 1];
      const range = "The shaded band is 36.1 to 37.2.";
      if (latest.temperature > 37.2) {
        const why = latest.reason ? `, the day of your ${latest.reason}` : "";
        return `Raised on ${formatDate(latest.date)}${why}. ${range}`;
      }
      return `In the usual range. ${range}`;
    },
  },
  {
    key: "oxygen",
    title: "Oxygen saturation",
    unit: "%",
    decimals: 0,
    series: [{ field: "spo2", label: "Oxygen saturation", color: BLUE }],
    band: [95, 100],
    yDomain: [88, 100],
    yTicks: [88, 92, 96, 100],
    headline: (latest) => formatValue(latest.spo2, 0),
    caption: () =>
      "How much oxygen your blood is carrying. The shaded band is 95 and above.",
  },
];
