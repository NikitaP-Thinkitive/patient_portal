export type OrderStatus = "Released" | "Awaiting review" | "Ordered";
export interface LabResult {
  id: string;
  name: string;
  detail: string;
  value: string;
  unit: string;
  low: number;
  high: number;
  current: number;
  rangeLabel: string;
}
export interface LabOrder {
  id: string;
  code: string;
  name: string;
  provider: string;
  ordered: string;
  status: OrderStatus;
  statusDetail: string;
  state: "released" | "review" | "ordered";
  collected: string;
  reported: string;
  note?: string;
  results?: LabResult[];
}
