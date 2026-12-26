export type UserRole = "principal" | "admin" | "teacher" | "student";

export interface StaffUser {
  id: string;
  name: string;
  email: string;
  role: Exclude<UserRole, "student">;
  assignedClass?: string;
}

export interface StudentSession {
  rollNo: string;
  dob: string; // YYYY-MM-DD
  name: string;
  className: string;
  role: "student";
}
