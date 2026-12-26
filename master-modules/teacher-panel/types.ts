export type LeaveStatus = "pending" | "approved" | "rejected";

export interface TeacherLeaveRequest {
  id: string;
  teacherId: string;
  teacherName: string;
  fromDate: string;
  toDate: string;
  reason: string;
  status: LeaveStatus;
}

export interface SyllabusChapter {
  id: string;
  className: string;
  subject: string;
  chapterName: string;
  status: "pending" | "in_progress" | "completed";
}
