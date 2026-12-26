export type FeeStatus = "paid" | "pending";

export interface FeeRecord {
  id: string;
  studentName: string;
  rollNo: string;
  className: string;
  amount: number;
  dueDate: string;
  status: FeeStatus;
  parentPhone: string;
}

export function getPendingFees(records: FeeRecord[]): FeeRecord[] {
  return records.filter((r) => r.status === "pending");
}
