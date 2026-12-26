export const SCHOOL_CLASSES = [
  "Nursery",
  "LKG A",
  "LKG B",
  "UKG A",
  "UKG B",
  "Class 1",
  "Class 2",
  "Class 3",
  "Class 4",
  "Class 5",
  "Class 6A",
  "Class 6B",
  "Class 7A",
  "Class 7B",
  "Class 7C",
  "Class 8A",
  "Class 8B",
  "Class 8C",
  "Class 9A",
  "Class 9B",
  "Class 9C",
  "Class 10A",
  "Class 10B",
  "Class 10C",
  "Class 11S",
  "Class 11C",
  "Class 11A",
  "Class 12S",
  "Class 12C",
  "Class 12A",
];

export interface TeacherProfile {
  id: string;
  name: string;
  subjects: string;
  classes: string[];
}

export const SCHOOL_TEACHERS: TeacherProfile[] = [
  // 5 Fixed Pre-Primary Teachers
  { id: "T1", name: "Pooja Sharma", subjects: "All Subjects (Pre-Primary)", classes: ["Nursery"] },
  { id: "T2", name: "Anjali Verma", subjects: "All Subjects (Pre-Primary)", classes: ["LKG A"] },
  { id: "T3", name: "Kavita Rao", subjects: "All Subjects (Pre-Primary)", classes: ["LKG B"] },
  { id: "T4", name: "Meena Joshi", subjects: "All Subjects (Pre-Primary)", classes: ["UKG A"] },
  { id: "T5", name: "Ritu Kapoor", subjects: "All Subjects (Pre-Primary)", classes: ["UKG B"] },
  // 15 Subject Teachers (Class 1 to Class 12)
  { id: "T6", name: "Neha Gupta", subjects: "Maths", classes: ["Class 8A", "Class 9B", "Class 11S"] },
  { id: "T7", name: "Suresh Iyer", subjects: "Maths", classes: ["Class 6A", "Class 7A", "Class 10A", "Class 12S"] },
  { id: "T8", name: "Rahul Mehta", subjects: "Physics, Science", classes: ["Class 8A", "Class 11S", "Class 12S"] },
  { id: "T9", name: "Deepak Kulkarni", subjects: "Chemistry, Science", classes: ["Class 9A", "Class 10B", "Class 11S", "Class 12S"] },
  { id: "T10", name: "Priya Menon", subjects: "Biology, Science", classes: ["Class 7B", "Class 11S", "Class 12S"] },
  { id: "T11", name: "Sunita Verma", subjects: "English", classes: ["Class 8A", "Class 10A", "Class 11S", "Class 12S"] },
  { id: "T12", name: "Nisha Roy", subjects: "English", classes: ["Class 6B", "Class 7C", "Class 9A", "Class 11C"] },
  { id: "T13", name: "Anil Kumar", subjects: "Hindi, Sanskrit", classes: ["Class 6A", "Class 8A", "Class 11A", "Class 12A"] },
  { id: "T14", name: "Manoj Mishra", subjects: "Hindi, Sanskrit", classes: ["Class 7A", "Class 9B", "Class 10C"] },
  { id: "T15", name: "Alok Pandey", subjects: "SST", classes: ["Class 6A", "Class 8B", "Class 11A", "Class 12A"] },
  { id: "T16", name: "Seema Saxena", subjects: "SST", classes: ["Class 7A", "Class 9C", "Class 10A"] },
  { id: "T17", name: "Vikram Singh", subjects: "Accountancy, Business, Eco", classes: ["Class 11C", "Class 12C"] },
  { id: "T18", name: "Gaurav Bansal", subjects: "Business, Eco", classes: ["Class 11C", "Class 12C", "Class 11A"] },
  { id: "T19", name: "Rakesh Tiwari", subjects: "Maths, Hindi, EVS", classes: ["Class 1", "Class 2", "Class 3", "Class 4", "Class 5"] },
  { id: "T20", name: "Arjun Yadav", subjects: "Games, Activity", classes: ["Class 1", "Class 6A", "Class 8A", "Class 10A"] },
];

// Pre-Primary: 1 fixed teacher per class. Class 1st onwards: multiple teachers & 2+ teachers per subject allowed.
export const PRE_PRIMARY_CLASSES = [
  "Nursery",
  "LKG A",
  "LKG B",
  "UKG A",
  "UKG B",
];

export const SUBJECTS_6_TO_12 = [
  "Maths",
  "Science",
  "English",
  "Hindi",
  "SST",
  "Chemistry",
  "Physics",
  "Biology",
  "Games",
  "Business",
  "Accountancy",
  "Eco",
  "Sanskrit",
];

export interface DemoStudentFull {
  rollNo: string;
  name: string;
  gender: "Boy" | "Girl";
  className: string;
  dob: string;
  parentPhone: string;
  attendance: string;
  feeStatus: "paid" | "pending";
  amount: number;
  marks: string;
}

const BOY_NAMES = [
  "Aarav Sharma", "Rohan Das", "Kabir Patel", "Vikram Joshi", "Arjun Mehta",
  "Aditya Rao", "Siddharth Jain", "Vivaan Malhotra", "Karan Tiwari", "Nikhil Yadav",
];
const GIRL_NAMES = [
  "Priya Verma", "Ananya Singh", "Sneha Nair", "Isha Gupta", "Diya Kapoor",
  "Kavya Iyer", "Meera Kulkarni", "Riya Bansal", "Pooja Mishra", "Tanvi Saxena",
];

export const ALL_SCHOOL_STUDENTS: DemoStudentFull[] = SCHOOL_CLASSES.flatMap(
  (cls, classIdx) => {
    const baseRoll = (classIdx + 1) * 100;
    return Array.from({ length: 20 }, (_, i) => {
      const isBoy = i % 2 === 0;
      const name = isBoy ? BOY_NAMES[i / 2] : GIRL_NAMES[(i - 1) / 2];
      const rollNo = String(baseRoll + i + 1);
      return {
        rollNo,
        name,
        gender: isBoy ? "Boy" : "Girl",
        className: cls,
        dob: `201${(classIdx % 8) + 1}-0${(i % 9) + 1}-1${i % 9}`,
        parentPhone: `+91 9876543${String(100000 + classIdx * 20 + i).slice(-6)}`,
        attendance: `${80 + (i % 18)}% (${96 + (i % 22)}/120)`,
        feeStatus: i % 4 === 1 ? "pending" : "paid",
        amount: 3500,
        marks: `Maths: ${72 + (i % 24)}, Science: ${74 + (i % 20)}, English: ${80 + (i % 16)}`,
      };
    });
  }
);
