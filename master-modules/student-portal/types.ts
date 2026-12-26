export interface SubjectMark {
  subject: string;
  marksObtained: number;
  maxMarks: number;
}

export interface StudentResult {
  rollNo: string;
  studentName: string;
  className: string;
  examName: string;
  subjects: SubjectMark[];
}
