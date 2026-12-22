export type HistoryTab = "conditions" | "surgeries" | "past" | "family";
export type ReviewStatus = "Approved" | "Pending";
export interface HistoryRecord {
  id: string;
  name: string;
  first: string;
  second?: string;
  note: string;
  status: ReviewStatus;
}
