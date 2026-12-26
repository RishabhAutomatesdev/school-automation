export type AttendanceStatus = "present" | "absent" | "late";

export interface AttendanceRecord {
  id: string;
  studentName: string;
  rollNo: string;
  className: string;
  date: string; // YYYY-MM-DD
  status: AttendanceStatus;
  parentPhone: string;
}

export function getAbsentStudentsForAlert(records: AttendanceRecord[]): AttendanceRecord[] {
  return records.filter((r) => r.status === "absent");
}
