import { useQuery } from "@tanstack/react-query";

import { mockHeightCm, mockVitalReadings } from "./vitals.mock";
import { sortByDate } from "./vitals.utils";
import type { VitalReading } from "./vitals.types";

export interface VitalsData {
  /** Oldest -> newest */
  readings: VitalReading[];
  latest: VitalReading;
  heightCm: number;
}

/**
 * Loads the patient's vitals.
 * Today this returns mock data. When the API is ready, replace the body of
 * `fetchVitals` with the real request: no component has to change.
 */
async function fetchVitals(): Promise<VitalsData | null> {
  const readings = sortByDate(mockVitalReadings);
  if (readings.length === 0) return null;

  return {
    readings,
    latest: readings[readings.length - 1],
    heightCm: mockHeightCm,
  };
}

export function useVitals() {
  return useQuery({
    queryKey: ["vitals"],
    queryFn: fetchVitals,
  });
}
