export type AllergyStatus = "Approved" | "Pending" | "Denied";
export type AllergySeverity = "Mild" | "Moderate" | "Severe";
export type AllergyRecord = {
  id: string;
  name: string;
  type: string;
  reaction: string;
  severity: AllergySeverity;
  onset: string;
  recorded: string;
  addedBy: string;
  status: AllergyStatus;
};
