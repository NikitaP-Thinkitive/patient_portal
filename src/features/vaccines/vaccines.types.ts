export interface VaccineRecord {
  id: string;
  vaccine: string;
  given: string;
  dose: string;
  where: string;
  nextDue: string;
  dueNow?: boolean;
}
