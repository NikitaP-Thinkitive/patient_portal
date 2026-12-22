export type BillingTab = "invoices" | "payments" | "statements" | "cards";
export interface BillingInvoice {
  id: string;
  kind: "Invoice" | "Receipt";
  service: string;
  visit: string;
  amount: number;
  status: "Due" | "Paid";
  issued: string;
  due?: string;
  provider: string;
  payment?: string;
}
export interface PaymentCard {
  id: string;
  brand: string;
  lastFour: string;
  name: string;
  expires: string;
  status: "Active" | "Expired";
  isDefault?: boolean;
}
