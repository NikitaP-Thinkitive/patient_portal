import type { VaccineRecord } from "./vaccines.types";
export const vaccineRecords: VaccineRecord[] = [
  {
    id: "influenza",
    vaccine: "Influenza (2026–27 season)",
    given: "—",
    dose: "Annual",
    where: "—",
    nextDue: "Due now",
    dueNow: true,
  },
  {
    id: "tdap",
    vaccine: "Tdap (tetanus, diphtheria, pertussis)",
    given: "06/02/2021",
    dose: "Booster",
    where: "Crystal Urgent Care",
    nextDue: "June 2031",
  },
  {
    id: "covid",
    vaccine: "COVID-19 (2025–26 formulation)",
    given: "09/28/2025",
    dose: "Booster",
    where: "Crystal Urgent Care",
    nextDue: "—",
  },
  {
    id: "mmr",
    vaccine: "Measles, mumps and rubella",
    given: "05/14/1991",
    dose: "2 of 2",
    where: "Recorded from your childhood record",
    nextDue: "Complete",
  },
  {
    id: "hepatitis-b",
    vaccine: "Hepatitis B",
    given: "11/03/2004",
    dose: "3 of 3",
    where: "Recorded from your childhood record",
    nextDue: "Complete",
  },
];
