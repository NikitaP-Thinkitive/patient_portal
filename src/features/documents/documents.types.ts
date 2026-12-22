export interface DocumentRecord {
  id: string;
  name: string;
  type: string;
  category: string;
  received: string;
  addedBy: "Care team" | "You";
  destination?: string;
}
