"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { themeConfig } from "../../config/theme.config";

type Status = "present" | "absent" | "late";
type ChapterStatus = "pending" | "in_progress" | "completed";
type TeacherTab = "attendance" | "marks" | "notes" | "syllabus" | "ptm" | "leave" | "notices" | "hod";

const SAMPLE_NAMES = [
  "Aarav Sharma", "Priya Verma", "Rohan Das", "Ananya Singh", "Kabir Patel",
  "Sneha Nair", "Vikram Joshi", "Isha Gupta", "Arjun Mehta", "Diya Kapoor",
  "Aditya Rao", "Kavya Iyer", "Siddharth Jain", "Meera Kulkarni", "Vivaan Malhotra",
  "Riya Bansal", "Karan Tiwari", "Pooja Mishra", "Nikhil Yadav", "TanviSaxena",
];

const STUDENTS_BY_CLASS: Record<string, { rollNo: string; name: string; status: Status }[]> = {
  "8-A": SAMPLE_NAMES.map((name, i) => ({
    rollNo: String(101 + i),
    name,
    status: i % 5 === 1 ? "absent" : i % 7 === 2 ? "late" : "present",
  })),
  "9-B": SAMPLE_NAMES.map((name, i) => ({
    rollNo: String(201 + i),
    name,
    status: i % 6 === 2 ? "absent" : i % 8 === 3 ? "late" : "present",
  })),
};

const INITIAL_CHAPTERS = [
  { id: "C1", subject: "Maths", chapter: "Ch 1: Number Systems", status: "completed" as ChapterStatus },
  { id: "C2", subject: "Maths", chapter: "Ch 2: Linear Equations", status: "in_progress" as ChapterStatus },
  { id: "C3", subject: "Maths", chapter: "Ch 3: Mensuration", status: "pending" as ChapterStatus },
];

const TABS: { id: TeacherTab; label: string }[] = [
  { id: "attendance", label: "Attendance" },
  { id: "marks", label: "Student Marks" },
  { id: "notes", label: "Class Notes" },
  { id: "syllabus", label: "Syllabus Tracker" },
  { id: "ptm", label: "Schedule PTM" },
  { id: "leave", label: "Apply Leave" },
  { id: "notices", label: "Notices" },
];

export default function TeacherPanelPage() {
  const [activeTab, setActiveTab] = useState<TeacherTab>("attendance");
  const [selectedClass, setSelectedClass] = useState<string>("8-A");
  const [classStudents, setClassStudents] = useState(STUDENTS_BY_CLASS);
  const [confirmAction, setConfirmAction] = useState<"save" | "alert" | null>(null);
  const [savedMsg, setSavedMsg] = useState("");
  const [leaveReason, setLeaveReason] = useState("");
  const [leaveMsg, setLeaveMsg] = useState("");
  const [isOneDay, setIsOneDay] = useState(true);
  const [leaveFrom, setLeaveFrom] = useState("2026-12-28");
  const [leaveTo, setLeaveTo] = useState("2026-12-29");
  const [leaveHistory, setLeaveHistory] = useState<
    { id: string; dates: string; reason: string; status: "pending" | "approved" | "rejected" }[]
  >([
    { id: "LH1", dates: "20 Dec 2026 (1 Day)", reason: "Personal work", status: "approved" },
    { id: "LH2", dates: "28 Dec – 29 Dec 2026", reason: "Family function", status: "pending" },
  ]);
  const [chapters, setChapters] = useState(INITIAL_CHAPTERS);
  const [syllabusClass, setSyllabusClass] = useState("8-A");
  const [syllabusSubject, setSyllabusSubject] = useState("Mathematics");
  const [noteTitle, setNoteTitle] = useState("");
  const [noteClass, setNoteClass] = useState("8-A");
  const [noteSubject, setNoteSubject] = useState("Mathematics");
  const [notesList, setNotesList] = useState([
    "Class 8-A • Mathematics — Ch 1: Number Systems Notes.pdf",
    "Class 9-B • Physics — Ch 2: Motion Practice Sheet.pdf",
  ]);
  const [ptmClass, setPtmClass] = useState("Class 8-A");
  const [ptmSubject, setPtmSubject] = useState("Mathematics");
  const [ptmDate, setPtmDate] = useState("2027-01-06");
  const [ptmTime, setPtmTime] = useState("10:00 AM – 01:00 PM");
  const [ptmMsg, setPtmMsg] = useState("");
  const [marksClass, setMarksClass] = useState("Class 8-A");
  const [marksRoll, setMarksRoll] = useState("101");
  const [marksSubject, setMarksSubject] = useState("Mathematics");
  const [marksScore, setMarksScore] = useState("88");
  const [marksMsg, setMarksMsg] = useState("");
  const [classMarks, setClassMarks] = useState(() =>
    SAMPLE_NAMES.map((name, i) => ({
      rollNo: String(101 + i),
      name,
      maths: 72 + (i % 24),
      physics: 74 + (i % 20),
      science: 75 + (i % 20),
      english: 80 + (i % 16),
    }))
  );
  const [hodLeaves, setHodLeaves] = useState([
    { id: "HL1", teacher: "Pooja Sharma (Nursery)", dates: "29 Dec 2026 (1 Day)", reason: "Personal work", status: "pending" },
    { id: "HL2", teacher: "Anjali Verma (LKG A)", dates: "30 Dec 2026 (1 Day)", reason: "Medical", status: "pending" },
  ]);
  const [hodTtTarget, setHodTtTarget] = useState("Nursery");
  const [hodProfileModal, setHodProfileModal] = useState<{
    title: string;
    subtitle: string;
    lines: string[];
  } | null>(null);
  const [todayDay, setTodayDay] = useState("");
  const [todayDate, setTodayDate] = useState("");
  const [hodRole] = useState<string>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("demo_teacher_hod_roles");
      if (saved) {
        const parsed = JSON.parse(saved);
        return parsed["Neha Gupta"] || "";
      }
    }
    return "Pre-Primary Incharge";
  });
  const [showMyClassList, setShowMyClassList] = useState(false);
  const [selectedStudentDetail, setSelectedStudentDetail] = useState<{
    rollNo: string;
    name: string;
    attendance: string;
    phone: string;
    marks: string;
  } | null>(null);

  useEffect(() => {
    const now = new Date();
    setTodayDay(now.toLocaleDateString("en-IN", { weekday: "long" }));
    setTodayDate(
      now.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })
    );
  }, []);
  const [timetable] = useState<
    { day: string; p1: string; p2: string; p3: string; p4?: string; p5?: string; p6?: string }[]
  >(() => {
    const base = [
      { day: "Monday", p1: "8A Maths", p2: "9B Maths", p3: "Free", p4: "8A Physics", p5: "9B Physics", p6: "Doubt" },
      { day: "Tuesday", p1: "8A Maths", p2: "Free", p3: "8A Lab", p4: "9B Maths", p5: "8A Physics", p6: "Free" },
      { day: "Wednesday", p1: "9B Maths", p2: "8A Maths", p3: "Doubt", p4: "8A Physics", p5: "Free", p6: "9B Lab" },
      { day: "Thursday", p1: "8A Maths", p2: "9B Maths", p3: "Free", p4: "9B Physics", p5: "8A Maths", p6: "Doubt" },
      { day: "Friday", p1: "8A Maths", p2: "8A Lab", p3: "9B Maths", p4: "Free", p5: "8A Physics", p6: "9B Physics" },
      { day: "Saturday", p1: "8A Test", p2: "PTM", p3: "Doubt", p4: "Activity", p5: "—", p6: "—" },
    ];
    if (typeof window !== "undefined") {
      const savedTeacher = localStorage.getItem("demo_teacher_timetable");
      if (savedTeacher) return JSON.parse(savedTeacher);

      // Also reflect any class timetables saved by Admin where Neha is assigned
      const periods = ["p1", "p2", "p3", "p4", "p5", "p6"] as const;
      const merged = base.map((r) => ({ ...r }));
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.startsWith("demo_class_timetable_")) {
          const clsName = key.replace("demo_class_timetable_", "").replace("Class ", "");
          const clsTt = JSON.parse(localStorage.getItem(key) || "[]");
          clsTt.forEach((row: Record<string, string>, idx: number) => {
            if (!merged[idx]) return;
            periods.forEach((p) => {
              if (row[p] && row[p].toLowerCase().includes("neha")) {
                merged[idx][p] = `${clsName} ${row[p].split(" (")[0]}`;
              }
            });
          });
        }
      }
      return merged;
    }
    return base;
  });
  const [teacherNoticeType, setTeacherNoticeType] = useState<"Exam" | "Event" | "Holiday">("Event");
  const [teacherNoticeTitle, setTeacherNoticeTitle] = useState("");
  const [teacherNoticeMsg, setTeacherNoticeMsg] = useState("");

  const assignedClasses = Array.from(
    new Set(
      timetable
        .flatMap((r) => [r.p1, r.p2, r.p3])
        .map((cell) => {
          const match = cell.match(/\b(\d+-[A-Za-z]+)\b/);
          return match ? match[1] : null;
        })
        .filter((c): c is string => Boolean(c))
    )
  );
  const classOptions = assignedClasses.length > 0 ? assignedClasses : ["8-A", "9-B"];

  const students = classStudents[selectedClass] || classStudents["8-A"];

  const updateStatus = (rollNo: string, status: Status) => {
    setClassStudents((prev) => ({
      ...prev,
      [selectedClass]: prev[selectedClass].map((s) =>
        s.rollNo === rollNo ? { ...s, status } : s
      ),
    }));
  };

  const updateChapterStatus = (id: string, status: ChapterStatus) => {
    setChapters((prev) => prev.map((c) => (c.id === id ? { ...c, status } : c)));
  };

  const handleConfirmAction = () => {
    if (confirmAction === "save") {
      setSavedMsg(`Class ${selectedClass} ki attendance save ho gayi!`);
    } else if (confirmAction === "alert") {
      const absentCount = students.filter((s) => s.status === "absent").length;
      setSavedMsg(
        `${absentCount} Absent student(s) ke parents ko WhatsApp alert bhej diya gaya (Demo)!`
      );
    }
    setConfirmAction(null);
  };

  const handleLeaveApply = (e: React.FormEvent) => {
    e.preventDefault();
    const dateLabel = isOneDay ? `${leaveFrom} (1 Day)` : `${leaveFrom} – ${leaveTo}`;
    setLeaveHistory((prev) => [
      { id: String(Date.now()), dates: dateLabel, reason: leaveReason, status: "pending" },
      ...prev,
    ]);
    setLeaveMsg("Leave request Principal ko bhej di gayi hai (Pending Approval).");
    setLeaveReason("");
  };

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteTitle.trim()) return;
    setNotesList((prev) => [
      `Class ${noteClass} • ${noteSubject} — ${noteTitle.trim()}.pdf`,
      ...prev,
    ]);
    setNoteTitle("");
  };

  const handlePublishPtm = (e: React.FormEvent) => {
    e.preventDefault();
    if (typeof window !== "undefined") {
      localStorage.setItem("demo_ptm", JSON.stringify({ date: ptmDate, time: ptmTime }));
    }
    setPtmMsg(`PTM scheduled for ${ptmDate} (${ptmTime}) — Student Portal par live ho gaya!`);
  };

  const handleDownload = (filename: string, content: string) => {
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleSaveMarks = (e: React.FormEvent) => {
    e.preventDefault();
    const numericScore = Number(marksScore);
    const field = marksSubject === "Physics" ? "physics" : "maths";
    setClassMarks((prev) => {
      const updated = prev.map((row) =>
        row.rollNo === marksRoll.trim() ? { ...row, [field]: numericScore } : row
      );
      if (typeof window !== "undefined") {
        localStorage.setItem("demo_student_marks", JSON.stringify(updated));
      }
      return updated;
    });
    setMarksMsg(`Roll No ${marksRoll} ke ${marksSubject} marks (${marksScore}/100) Student & Admin portal par update ho gaye!`);
  };

  return (
    <main className="min-h-screen relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      <header className="sticky top-0 z-20 backdrop-blur-xl bg-slate-900/60 border-b border-white/10">
        <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="font-bold text-lg">{themeConfig.schoolName} — Teacher Panel</h1>
          <div className="flex items-center gap-3">
            <Link href="/" className="text-sm text-slate-300 hover:text-white transition">
              ← Home
            </Link>
            <Link
              href="/login"
              className="px-3.5 py-1.5 rounded-lg bg-red-500/20 hover:bg-red-500/30 border border-red-400/30 text-red-300 text-xs font-semibold transition"
            >
              Logout
            </Link>
          </div>
        </div>
      </header>

      <div className="relative z-10 max-w-5xl mx-auto p-6 space-y-6">
        {/* Teacher Profile, Date/Day & Today's Time Table */}
        <section className="bg-slate-800/80 p-5 rounded-2xl border border-white/15 shadow-lg">
          <div className="flex flex-wrap justify-between items-center gap-3 pb-4 border-b border-white/10">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-xl font-bold text-white">Welcome, Neha Gupta</h2>
                <button
                  type="button"
                  onClick={() => {
                    setShowMyClassList((prev) => !prev);
                    setSelectedStudentDetail(null);
                  }}
                  className="text-xs font-semibold px-3 py-1 rounded-full bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-400/30 transition cursor-pointer"
                >
                  Class Teacher: Class 8-A {showMyClassList ? "▲" : "▼"}
                </button>
                {hodRole ? (
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-400/30">
                    {hodRole} (View &amp; Manage — No Marks Edit)
                  </span>
                ) : (
                  <span className="text-xs font-medium px-3 py-1 rounded-full bg-white/5 text-slate-400 border border-white/10">
                    HOD / Incharge: None
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-300 mt-1">
                Assigned Classes: <b className="text-white">Class 8-A, Class 9-B</b> • Subjects:{" "}
                <b className="text-white">Mathematics, Physics</b>
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm font-semibold text-emerald-300">{todayDay || "Today"}</p>
              <p className="text-xs text-slate-300">{todayDate}</p>
            </div>
          </div>
          {showMyClassList && (
            <div className="py-4 border-b border-white/10 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
                Class 8-A Students (Click a student to view full data)
              </p>
              <div className="flex flex-wrap gap-2 max-h-48 overflow-y-auto pr-1">
                {SAMPLE_NAMES.map((name, i) => ({
                  rollNo: String(101 + i),
                  name,
                  attendance: `${80 + (i % 18)}% (${96 + (i % 22)}/120)`,
                  phone: `+91 98765-${String(43210 + i)}`,
                  marks: `Maths: ${72 + (i % 24)}, Physics: ${74 + (i % 20)}, Science: ${75 + (i % 20)}, English: ${80 + (i % 16)}`,
                })).map((st) => (
                  <button
                    key={st.rollNo}
                    type="button"
                    onClick={() => setSelectedStudentDetail(st)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition ${
                      selectedStudentDetail?.rollNo === st.rollNo
                        ? "bg-white text-slate-900 border-white"
                        : "bg-white/5 text-slate-200 border-white/15 hover:bg-white/15"
                    }`}
                  >
                    {st.rollNo} • {st.name}
                  </button>
                ))}
              </div>
              {selectedStudentDetail && (
                <div className="p-4 bg-white/5 border border-emerald-400/30 rounded-xl text-xs space-y-1">
                  <p className="font-bold text-sm text-white">
                    {selectedStudentDetail.name} (Roll No: {selectedStudentDetail.rollNo})
                  </p>
                  <p className="text-slate-300">Parent Phone: {selectedStudentDetail.phone}</p>
                  <p className="text-emerald-300">Attendance: {selectedStudentDetail.attendance}</p>
                  <p className="text-sky-300">Marks: {selectedStudentDetail.marks}</p>
                </div>
              )}
            </div>
          )}
          <div className="pt-4 overflow-x-auto">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2.5">
              My Weekly Time Table (Day-wise)
            </p>
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 text-slate-400">
                  <th className="py-2 pr-3">Day</th>
                  <th className="py-2 px-2">09:00–09:40</th>
                  <th className="py-2 px-2">09:40–10:20</th>
                  <th className="py-2 px-2">10:20–11:00</th>
                  <th className="py-2 px-2 text-amber-300">11:00–11:30</th>
                  <th className="py-2 px-2">11:30–12:10</th>
                  <th className="py-2 px-2">12:10–12:50</th>
                  <th className="py-2 pl-2">12:50–01:30</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {timetable.map((row) => (
                  <tr key={row.day} className="hover:bg-white/5">
                    <td className="py-2 pr-3 font-semibold text-white">{row.day}</td>
                    <td className="py-2 px-2 text-slate-200">{row.p1}</td>
                    <td className="py-2 px-2 text-slate-200">{row.p2}</td>
                    <td className="py-2 px-2 text-slate-200">{row.p3}</td>
                    <td className="py-2 px-2 text-amber-300 font-semibold">LUNCH</td>
                    <td className="py-2 px-2 text-slate-200">{row.p4 || "—"}</td>
                    <td className="py-2 px-2 text-slate-200">{row.p5 || "—"}</td>
                    <td className="py-2 pl-2 text-slate-300">{row.p6 || "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-2.5">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                activeTab === tab.id
                  ? "text-white shadow-lg -translate-y-0.5"
                  : "bg-slate-800/80 text-slate-300 border border-white/10 hover:bg-slate-700/80 hover:text-white"
              }`}
              style={activeTab === tab.id ? { backgroundColor: themeConfig.accentColor } : {}}
            >
              {tab.label}
            </button>
          ))}
          {hodRole && (
            <button
              onClick={() => setActiveTab("hod")}
              className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                activeTab === "hod"
                  ? "bg-amber-500 text-white shadow-lg -translate-y-0.5"
                  : "bg-amber-500/20 text-amber-300 border border-amber-400/30 hover:bg-amber-500/30"
              }`}
            >
              {hodRole} Panel
            </button>
          )}
        </div>

        {/* Active Section */}
        {activeTab === "attendance" && (
          <section className="bg-slate-800/80 p-6 rounded-2xl border border-white/15 shadow-xl">
            <div className="flex flex-wrap justify-between items-center gap-3 mb-4">
              <h2 className="font-bold text-lg">Class {selectedClass} Attendance</h2>
              <div className="flex gap-2">
                {classOptions.map((cls) => (
                  <button
                    key={cls}
                    onClick={() => {
                      setSelectedClass(cls);
                      setSavedMsg("");
                    }}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition ${
                      selectedClass === cls
                        ? "bg-white text-slate-900 shadow"
                        : "bg-white/10 text-slate-300 border border-white/15 hover:bg-white/20"
                    }`}
                  >
                    Class {cls}
                  </button>
                ))}
              </div>
            </div>
            <div className="space-y-3">
              {students.map((s) => (
                <div
                  key={s.rollNo}
                  className="flex items-center justify-between p-3.5 bg-white/5 border border-white/10 rounded-xl"
                >
                  <div>
                    <p className="font-medium text-sm">{s.name}</p>
                    <p className="text-xs text-slate-400">Roll No: {s.rollNo}</p>
                  </div>
                  <div className="flex gap-1.5">
                    {(["present", "absent", "late"] as Status[]).map((st) => (
                      <button
                        key={st}
                        onClick={() => updateStatus(s.rollNo, st)}
                        className={`px-3 py-1.5 text-xs rounded-lg capitalize font-medium transition ${
                          s.status === st
                            ? st === "present"
                              ? "bg-emerald-500 text-white shadow"
                              : st === "absent"
                              ? "bg-red-500 text-white shadow"
                              : "bg-amber-500 text-white shadow"
                            : "bg-white/10 border border-white/15 text-slate-300 hover:bg-white/20"
                        }`}
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <button
                onClick={() => {
                  setSavedMsg("");
                  setConfirmAction("save");
                }}
                className="w-full py-3 rounded-xl text-white text-sm font-semibold shadow-lg hover:-translate-y-0.5 transition-all"
                style={{ backgroundColor: themeConfig.accentColor }}
              >
                Save Attendance
              </button>
              <button
                onClick={() => {
                  setSavedMsg("");
                  const absentCount = students.filter((s) => s.status === "absent").length;
                  if (absentCount === 0) {
                    setSavedMsg(`Class ${selectedClass} mein koi student Absent nahi hai.`);
                    return;
                  }
                  setConfirmAction("alert");
                }}
                className="w-full py-3 rounded-xl text-white text-sm font-semibold bg-red-600 hover:bg-red-700 shadow-lg hover:-translate-y-0.5 transition-all"
              >
                Send Absent Alert (WhatsApp)
              </button>
              <button
                onClick={() => {
                  const header = "Roll No,Student Name,Class,Date,Status\n";
                  const rows = students
                    .map(
                      (s) =>
                        `${s.rollNo},"${s.name}",Class ${selectedClass},${todayDate || "Today"},${s.status}`
                    )
                    .join("\n");
                  handleDownload(`Class-${selectedClass}-Attendance.csv`, header + rows);
                }}
                className="w-full py-3 rounded-xl text-white text-sm font-semibold bg-white/15 hover:bg-white/25 border border-white/20 shadow-lg hover:-translate-y-0.5 transition-all"
              >
                Download Excel (CSV) ↓
              </button>
            </div>

            {confirmAction && (
              <div className="mt-4 p-4 bg-white/10 border border-white/20 rounded-xl flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-white font-medium">
                  {confirmAction === "save"
                    ? `Kya aap Class ${selectedClass} ki attendance save karna chahte hain?`
                    : `Kya aap ${students.filter((s) => s.status === "absent").length} Absent student(s) ke parents ko WhatsApp alert bhejna chahte hain?`}
                </p>
                <div className="flex gap-2">
                  <button
                    onClick={handleConfirmAction}
                    className="px-3.5 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-semibold"
                  >
                    Yes, Confirm
                  </button>
                  <button
                    onClick={() => setConfirmAction(null)}
                    className="px-3.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-slate-200 text-xs font-semibold"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
            {savedMsg && <p className="mt-3 text-xs text-emerald-300 font-medium">{savedMsg}</p>}
          </section>
        )}

        {activeTab === "marks" && (
          <section className="bg-slate-800/80 p-6 rounded-2xl border border-white/15 shadow-xl">
            <h2 className="font-bold text-lg mb-4">Upload / Update Student Marks</h2>
            <form onSubmit={handleSaveMarks} className="grid grid-cols-1 sm:grid-cols-5 gap-3 items-end">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">Class</label>
                <select
                  value={marksClass}
                  onChange={(e) => setMarksClass(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-900 border border-white/15 rounded-xl text-sm text-white"
                >
                  {classOptions.map((cls) => (
                    <option key={cls} value={`Class ${cls}`}>
                      Class {cls}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">Roll No</label>
                <input
                  type="text"
                  value={marksRoll}
                  onChange={(e) => setMarksRoll(e.target.value)}
                  className="w-full px-3.5 py-2 bg-white/10 border border-white/15 rounded-xl text-sm text-white"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">Subject</label>
                <select
                  value={marksSubject}
                  onChange={(e) => setMarksSubject(e.target.value)}
                  className="w-full px-3.5 py-2 bg-slate-900 border border-white/15 rounded-xl text-sm text-white"
                >
                  <option value="Mathematics">Mathematics</option>
                  <option value="Physics">Physics</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">Marks (out of 100)</label>
                <input
                  type="number"
                  min={0}
                  max={100}
                  value={marksScore}
                  onChange={(e) => setMarksScore(e.target.value)}
                  className="w-full px-3.5 py-2 bg-white/10 border border-white/15 rounded-xl text-sm text-white"
                  required
                />
              </div>
              <button
                type="submit"
                className="py-2.5 px-4 rounded-xl text-white text-sm font-semibold shadow-md hover:-translate-y-0.5 transition-all"
                style={{ backgroundColor: themeConfig.accentColor }}
              >
                Save Marks
              </button>
            </form>
            {marksMsg && <p className="mt-3 text-xs text-emerald-300 font-medium">{marksMsg}</p>}

            {/* Class 8-A All-Subjects View (Class Teacher privilege) */}
            <div className="mt-6 pt-5 border-t border-white/10">
              <div className="flex flex-wrap justify-between items-center gap-2 mb-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Class 8-A All-Subjects Marks
                </p>
                <button
                  type="button"
                  onClick={() => {
                    const header = "Roll No,Student Name,Maths,Physics,Science,English\n";
                    const rows = classMarks
                      .map((m) => `${m.rollNo},"${m.name}",${m.maths},${m.physics},${m.science},${m.english}`)
                      .join("\n");
                    handleDownload("Class-8A-Marks.csv", header + rows);
                  }}
                  className="px-3 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 border border-white/20 text-xs font-semibold text-white transition"
                >
                  Download Marks (CSV) ↓
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead>
                    <tr className="border-b border-white/10 text-slate-400">
                      <th className="py-2 pr-3">Roll No</th>
                      <th className="py-2 px-2">Student</th>
                      <th className="py-2 px-2">Maths</th>
                      <th className="py-2 px-2">Physics</th>
                      <th className="py-2 px-2">Science</th>
                      <th className="py-2 pl-2">English</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {classMarks.map((m) => (
                      <tr key={m.rollNo}>
                        <td className="py-2 pr-3">{m.rollNo}</td>
                        <td className="py-2 px-2 font-medium">{m.name}</td>
                        <td className="py-2 px-2 text-emerald-300 font-semibold">{m.maths}</td>
                        <td className="py-2 px-2 text-emerald-300 font-semibold">{m.physics}</td>
                        <td className="py-2 px-2 text-slate-300">{m.science}</td>
                        <td className="py-2 pl-2 text-slate-300">{m.english}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        )}

        {activeTab === "notes" && (
          <section className="bg-slate-800/80 p-6 rounded-2xl border border-white/15 shadow-xl">
            <h2 className="font-bold text-lg mb-4">Upload Class Notes</h2>
            <form onSubmit={handleAddNote} className="grid grid-cols-1 sm:grid-cols-4 gap-2.5 mb-4">
              <select
                value={noteClass}
                onChange={(e) => setNoteClass(e.target.value)}
                className="px-3 py-2 bg-slate-900 border border-white/15 rounded-xl text-sm text-white"
              >
                {classOptions.map((cls) => (
                  <option key={cls} value={cls}>
                    Class {cls}
                  </option>
                ))}
              </select>
              <select
                value={noteSubject}
                onChange={(e) => setNoteSubject(e.target.value)}
                className="px-3 py-2 bg-slate-900 border border-white/15 rounded-xl text-sm text-white"
              >
                <option value="Mathematics">Mathematics</option>
                <option value="Physics">Physics</option>
              </select>
              <input
                type="text"
                value={noteTitle}
                onChange={(e) => setNoteTitle(e.target.value)}
                placeholder="e.g. Ch 3: Formula Sheet"
                className="px-3.5 py-2 bg-white/10 border border-white/15 rounded-xl text-sm text-white placeholder-slate-400"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-xl text-white text-sm font-semibold shadow-md"
                style={{ backgroundColor: themeConfig.accentColor }}
              >
                Upload
              </button>
            </form>
            <ul className="space-y-2 text-sm">
              {notesList.map((n, idx) => (
                <li
                  key={idx}
                  className="p-3 bg-white/5 border border-white/10 rounded-xl flex justify-between items-center"
                >
                  <span>{n}</span>
                  <span className="text-xs text-emerald-300">Live</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {activeTab === "syllabus" && (
          <section className="bg-slate-800/80 p-6 rounded-2xl border border-white/15 shadow-xl">
            <div className="flex flex-wrap justify-between items-center gap-3 mb-4">
              <h2 className="font-bold text-lg">Syllabus / Chapter Tracker</h2>
              <div className="flex gap-2">
                <select
                  value={syllabusClass}
                  onChange={(e) => setSyllabusClass(e.target.value)}
                  className="px-3 py-1.5 bg-slate-900 border border-white/15 rounded-xl text-xs text-white"
                >
                  {classOptions.map((cls) => (
                    <option key={cls} value={cls}>
                      Class {cls}
                    </option>
                  ))}
                </select>
                <select
                  value={syllabusSubject}
                  onChange={(e) => setSyllabusSubject(e.target.value)}
                  className="px-3 py-1.5 bg-slate-900 border border-white/15 rounded-xl text-xs text-white"
                >
                  <option value="Mathematics">Mathematics</option>
                  <option value="Physics">Physics</option>
                </select>
              </div>
            </div>
            <div className="space-y-3">
              {chapters.map((c) => (
                <div
                  key={c.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3.5 bg-white/5 border border-white/10 rounded-xl"
                >
                  <div>
                    <p className="font-medium text-sm">{c.chapter}</p>
                    <p className="text-xs text-slate-400">{c.subject}</p>
                  </div>
                  <div className="flex gap-1.5">
                    {(["pending", "in_progress", "completed"] as ChapterStatus[]).map((st) => (
                      <button
                        key={st}
                        onClick={() => updateChapterStatus(c.id, st)}
                        className={`px-2.5 py-1 text-xs rounded-lg capitalize font-medium transition ${
                          c.status === st
                            ? st === "completed"
                              ? "bg-emerald-500 text-white"
                              : st === "in_progress"
                              ? "bg-sky-500 text-white"
                              : "bg-amber-500 text-white"
                            : "bg-white/10 border border-white/15 text-slate-300"
                        }`}
                      >
                        {st.replace("_", " ")}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {activeTab === "ptm" && (
          <section className="bg-slate-800/80 p-6 rounded-2xl border border-white/15 shadow-xl">
            <h2 className="font-bold text-lg mb-1">Schedule PTM (Parent-Teacher Meeting)</h2>
            <p className="text-xs text-slate-400 mb-4">
              Aap sirf apni Class Teacher class (<b className="text-white">Class 8-A</b>) ka PTM bula sakti hain.
            </p>
            <form onSubmit={handlePublishPtm} className="grid grid-cols-1 sm:grid-cols-5 gap-3 items-end">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">Class</label>
                <select
                  value={ptmClass}
                  onChange={(e) => setPtmClass(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-900 border border-white/15 rounded-xl text-sm text-white"
                >
                  <option value="Class 8-A">Class 8-A</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">Subject</label>
                <select
                  value={ptmSubject}
                  onChange={(e) => setPtmSubject(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-900 border border-white/15 rounded-xl text-sm text-white"
                >
                  <option value="Mathematics">Mathematics</option>
                  <option value="Physics">Physics</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">PTM Date</label>
                <input
                  type="date"
                  value={ptmDate}
                  onChange={(e) => setPtmDate(e.target.value)}
                  className="w-full px-3.5 py-2 bg-white/10 border border-white/15 rounded-xl text-sm text-white"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">Time Slot</label>
                <input
                  type="text"
                  value={ptmTime}
                  onChange={(e) => setPtmTime(e.target.value)}
                  className="w-full px-3.5 py-2 bg-white/10 border border-white/15 rounded-xl text-sm text-white"
                  required
                />
              </div>
              <button
                type="submit"
                className="py-2.5 px-4 rounded-xl text-white text-sm font-semibold shadow-md hover:-translate-y-0.5 transition-all"
                style={{ backgroundColor: themeConfig.primaryColor }}
              >
                Publish PTM Date
              </button>
            </form>
            {ptmMsg && <p className="mt-3 text-xs text-emerald-300 font-medium">{ptmMsg}</p>}
          </section>
        )}

        {activeTab === "leave" && (
          <section className="bg-slate-800/80 p-6 rounded-2xl border border-white/15 shadow-xl space-y-6">
            <div>
              <div className="flex justify-between items-center mb-4">
                <h2 className="font-bold text-lg">Apply for Leave</h2>
                <label className="flex items-center gap-2 text-xs font-medium text-slate-200 cursor-pointer bg-white/10 px-3 py-1.5 rounded-lg border border-white/15">
                  <input
                    type="checkbox"
                    checked={isOneDay}
                    onChange={(e) => setIsOneDay(e.target.checked)}
                    className="accent-teal-500"
                  />
                  One Day Leave
                </label>
              </div>
              <form onSubmit={handleLeaveApply} className="space-y-4">
                <div className={`grid ${isOneDay ? "grid-cols-1" : "grid-cols-2"} gap-3`}>
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      {isOneDay ? "Leave Date" : "From Date"}
                    </label>
                    <input
                      type="date"
                      value={leaveFrom}
                      onChange={(e) => setLeaveFrom(e.target.value)}
                      className="w-full px-3 py-2 bg-white/10 border border-white/15 rounded-xl text-sm text-white"
                      required
                    />
                  </div>
                  {!isOneDay && (
                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1.5">To Date</label>
                      <input
                        type="date"
                        value={leaveTo}
                        onChange={(e) => setLeaveTo(e.target.value)}
                        className="w-full px-3 py-2 bg-white/10 border border-white/15 rounded-xl text-sm text-white"
                        required
                      />
                    </div>
                  )}
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">Reason</label>
                  <textarea
                    value={leaveReason}
                    onChange={(e) => setLeaveReason(e.target.value)}
                    placeholder="Family function / Medical leave..."
                    className="w-full px-3.5 py-2.5 bg-white/10 border border-white/15 rounded-xl text-sm text-white placeholder-slate-400"
                    rows={3}
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl text-white text-sm font-semibold shadow-lg hover:-translate-y-0.5 transition-all"
                  style={{ backgroundColor: themeConfig.primaryColor }}
                >
                  Submit Leave Request
                </button>
                {leaveMsg && <p className="text-xs text-emerald-300 font-medium">{leaveMsg}</p>}
              </form>
            </div>

            <div className="pt-5 border-t border-white/10">
              <h3 className="font-semibold text-base mb-3">My Leave Status</h3>
              <div className="space-y-2.5 text-sm">
                {leaveHistory.map((lh) => (
                  <div
                    key={lh.id}
                    className="flex justify-between items-center p-3.5 bg-white/5 border border-white/10 rounded-xl"
                  >
                    <div>
                      <p className="font-medium text-white">{lh.dates}</p>
                      <p className="text-xs text-slate-400">{lh.reason}</p>
                    </div>
                    <span
                      className={`text-xs font-semibold px-3 py-1 rounded-full capitalize ${
                        lh.status === "approved"
                          ? "bg-emerald-500/20 text-emerald-300 border border-emerald-400/30"
                          : lh.status === "rejected"
                          ? "bg-red-500/20 text-red-300 border border-red-400/30"
                          : "bg-amber-500/20 text-amber-300 border border-amber-400/30"
                      }`}
                    >
                      {lh.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {activeTab === "notices" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Block 1: Teacher Push Notice */}
            <section className="bg-slate-800/80 p-6 rounded-2xl border border-white/15 shadow-xl">
              <h2 className="font-bold text-lg mb-4">Push Class Notice</h2>
              <div className="flex gap-2 mb-3">
                {(["Exam", "Event", "Holiday"] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTeacherNoticeType(t)}
                    className={`px-3 py-1 text-xs rounded-lg font-medium transition ${
                      teacherNoticeType === t
                        ? "bg-white text-slate-900"
                        : "bg-white/10 text-slate-300 hover:bg-white/20"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!teacherNoticeTitle.trim()) return;
                  setTeacherNoticeMsg(
                    `[${teacherNoticeType}] "${teacherNoticeTitle}" Class 8-A students ko bhej diya gaya!`
                  );
                  setTeacherNoticeTitle("");
                }}
                className="space-y-3"
              >
                <input
                  type="text"
                  value={teacherNoticeTitle}
                  onChange={(e) => setTeacherNoticeTitle(e.target.value)}
                  placeholder="Enter notice title..."
                  className="w-full px-3.5 py-2.5 bg-white/10 border border-white/15 rounded-xl text-sm text-white placeholder-slate-400"
                  required
                />
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl text-white text-sm font-semibold shadow-md"
                  style={{ backgroundColor: themeConfig.accentColor }}
                >
                  Push {teacherNoticeType} Notice
                </button>
              </form>
              {teacherNoticeMsg && (
                <p className="mt-3 text-xs text-emerald-300 font-medium">{teacherNoticeMsg}</p>
              )}
            </section>

            {/* Block 2: Notices from Principal / Admin */}
            <section className="bg-slate-800/80 p-6 rounded-2xl border border-white/15 shadow-xl">
              <h2 className="font-bold text-lg mb-4">Notices from Principal / Admin</h2>
              <div className="space-y-3 text-sm">
                <div className="p-3.5 bg-white/5 border border-white/10 rounded-xl">
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300">
                    Exam
                  </span>
                  <p className="font-medium mt-1.5">Half-Yearly Exam Date Sheet (Jan 2027)</p>
                  <p className="text-xs text-slate-400 mt-0.5">From Principal • 26 Dec 2026</p>
                </div>
                <div className="p-3.5 bg-white/5 border border-white/10 rounded-xl">
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300">
                    Holiday
                  </span>
                  <p className="font-medium mt-1.5">Winter Vacation: 1 Jan – 5 Jan</p>
                  <p className="text-xs text-slate-400 mt-0.5">From Admin • 20 Dec 2026</p>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-white/10 grid grid-cols-2 gap-2.5 text-xs">
                <button
                  onClick={() =>
                    handleDownload(
                      "Teacher-TimeTable.txt",
                      "Neha Gupta - Time Table\n09:00 AM: Class 8-A Maths\n10:30 AM: Class 9-B Maths\n12:15 PM: Class 8-A Doubt Session"
                    )
                  }
                  className="p-3 bg-white/5 hover:bg-white/15 border border-white/15 rounded-xl text-left transition"
                >
                  <p className="font-semibold text-white">Time Table</p>
                  <p className="text-[11px] text-sky-300 mt-0.5">Download ↓</p>
                </button>
                <button
                  onClick={() =>
                    handleDownload(
                      "Half-Yearly-DateSheet.txt",
                      "Sunrise Public School - Half-Yearly Date Sheet\n10 Jan: Maths\n12 Jan: Science\n15 Jan: English"
                    )
                  }
                  className="p-3 bg-white/5 hover:bg-white/15 border border-white/15 rounded-xl text-left transition"
                >
                  <p className="font-semibold text-white">Exam Date Sheet</p>
                  <p className="text-[11px] text-sky-300 mt-0.5">Download ↓</p>
                </button>
              </div>
            </section>
          </div>
        )}

        {activeTab === "hod" && hodRole && (
          <section className="bg-slate-800/80 p-6 rounded-2xl border border-amber-400/30 shadow-xl space-y-6">
            <div>
              <h2 className="font-bold text-lg text-amber-300">{hodRole} — Wing Management</h2>
              <p className="text-xs text-slate-300 mt-0.5">
                Approve leaves of teachers under you, check wing time table, date sheet, teacher &amp; student profiles (Marks edit disabled).
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-sm mb-1">Wing Teacher Leave Requests</h3>
              <p className="text-[11px] text-slate-400 mb-3">
                Note: HOD / Incharge ki apni leave sirf Principal (`/principal`) hi approve karengi.
              </p>
              <div className="space-y-2.5">
                {hodLeaves.map((hl) => (
                  <div
                    key={hl.id}
                    className="flex flex-wrap items-center justify-between gap-3 p-3.5 bg-white/5 border border-white/10 rounded-xl text-xs"
                  >
                    <div>
                      <p className="font-semibold text-white">{hl.teacher}</p>
                      <p className="text-slate-400">{hl.dates} • {hl.reason}</p>
                    </div>
                    {hl.status === "pending" ? (
                      <div className="flex gap-2">
                        <button
                          onClick={() =>
                            setHodLeaves((prev) =>
                              prev.map((x) => (x.id === hl.id ? { ...x, status: "approved" } : x))
                            )
                          }
                          className="px-3 py-1 bg-emerald-500 text-white rounded-lg font-medium"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() =>
                            setHodLeaves((prev) =>
                              prev.map((x) => (x.id === hl.id ? { ...x, status: "rejected" } : x))
                            )
                          }
                          className="px-3 py-1 bg-red-500 text-white rounded-lg font-medium"
                        >
                          Reject
                        </button>
                      </div>
                    ) : (
                      <span className="px-2.5 py-1 rounded-full bg-white/10 capitalize font-semibold">
                        {hl.status}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4 pt-2 border-t border-white/10">
              <div className="flex flex-wrap justify-between items-center gap-3">
                <h3 className="font-semibold text-sm text-white">Wing Time Table (Select Class / Teacher)</h3>
                <select
                  value={hodTtTarget}
                  onChange={(e) => setHodTtTarget(e.target.value)}
                  className="px-3 py-1.5 bg-slate-900 border border-white/15 rounded-xl text-xs text-white"
                >
                  <option value="Nursery">Class: Nursery (Pooja Sharma)</option>
                  <option value="LKG A">Class: LKG A (Anjali Verma)</option>
                  <option value="LKG B">Class: LKG B (Kavita Rao)</option>
                  <option value="UKG A">Class: UKG A (Meena Joshi)</option>
                  <option value="UKG B">Class: UKG B (Ritu Kapoor)</option>
                </select>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead>
                    <tr className="border-b border-white/10 text-slate-400">
                      <th className="py-2 pr-3">Day</th>
                      <th className="py-2 px-2">09:00–09:40</th>
                      <th className="py-2 px-2">09:40–10:20</th>
                      <th className="py-2 px-2">10:20–11:00</th>
                      <th className="py-2 px-2 text-amber-300">11:00–11:30</th>
                      <th className="py-2 px-2">11:30–12:10</th>
                      <th className="py-2 px-2">12:10–12:50</th>
                      <th className="py-2 pl-2">12:50–01:30</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"].map((day) => (
                      <tr key={day} className="hover:bg-white/5">
                        <td className="py-2 pr-3 font-semibold text-white">{day}</td>
                        <td className="py-2 px-2">English ({hodTtTarget})</td>
                        <td className="py-2 px-2">Maths</td>
                        <td className="py-2 px-2">Games</td>
                        <td className="py-2 px-2 text-amber-300 font-semibold">LUNCH</td>
                        <td className="py-2 px-2">Hindi</td>
                        <td className="py-2 px-2">Rhymes</td>
                        <td className="py-2 pl-2">Activity</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-white/10 text-xs">
              <div className="p-4 bg-white/5 border border-white/10 rounded-xl space-y-2">
                <p className="font-semibold text-sm text-white">Wing Teachers (Click for details)</p>
                <div className="flex flex-col gap-1.5">
                  {[
                    { name: "Pooja Sharma", cls: "Nursery", subj: "All Subjects", phone: "+91 9876543210001" },
                    { name: "Anjali Verma", cls: "LKG A", subj: "All Subjects", phone: "+91 9876543210002" },
                    { name: "Kavita Rao", cls: "LKG B", subj: "All Subjects", phone: "+91 9876543210003" },
                    { name: "Meena Joshi", cls: "UKG A", subj: "All Subjects", phone: "+91 9876543210004" },
                    { name: "Ritu Kapoor", cls: "UKG B", subj: "All Subjects", phone: "+91 9876543210005" },
                  ].map((t) => (
                    <button
                      key={t.name}
                      type="button"
                      onClick={() =>
                        setHodProfileModal({
                          title: t.name,
                          subtitle: `Class Teacher: ${t.cls}`,
                          lines: [`Subjects: ${t.subj}`, `Phone: ${t.phone}`],
                        })
                      }
                      className="text-left px-3 py-2 rounded-lg bg-white/5 hover:bg-white/15 border border-white/10 text-slate-200 transition"
                    >
                      • <b>{t.name}</b> — {t.cls}
                    </button>
                  ))}
                </div>
              </div>
              <div className="p-4 bg-white/5 border border-white/10 rounded-xl space-y-2">
                <p className="font-semibold text-sm text-white">Students ({hodTtTarget} • Click for details)</p>
                <div className="flex flex-col gap-1.5">
                  {[
                    { roll: "101", name: "Aarav Sharma", att: "92%", fee: "PAID", marks: "English: 88, Maths: 90, Hindi: 85" },
                    { roll: "102", name: "Priya Verma", att: "85%", fee: "PENDING", marks: "English: 82, Maths: 79, Hindi: 88" },
                    { roll: "103", name: "Rohan Das", att: "78%", fee: "PENDING", marks: "English: 75, Maths: 72, Hindi: 80" },
                    { roll: "104", name: "Ananya Singh", att: "96%", fee: "PAID", marks: "English: 94, Maths: 95, Hindi: 92" },
                  ].map((s) => (
                    <button
                      key={s.roll}
                      type="button"
                      onClick={() =>
                        setHodProfileModal({
                          title: `${s.name} (Roll No: ${s.roll})`,
                          subtitle: `Class: ${hodTtTarget}`,
                          lines: [`Attendance: ${s.att}`, `Fee Status: ${s.fee}`, `Marks: ${s.marks}`],
                        })
                      }
                      className="text-left px-3 py-2 rounded-lg bg-white/5 hover:bg-white/15 border border-white/10 text-slate-200 transition"
                    >
                      • <b>{s.roll} • {s.name}</b> — Att: {s.att} • Fee: {s.fee}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {hodProfileModal && (
          <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="w-full max-w-md bg-slate-900 border border-white/20 rounded-2xl p-6 shadow-2xl space-y-3 text-sm">
              <div className="flex justify-between items-center border-b border-white/10 pb-3">
                <div>
                  <h3 className="font-bold text-lg text-white">{hodProfileModal.title}</h3>
                  <p className="text-xs text-emerald-300">{hodProfileModal.subtitle}</p>
                </div>
                <button
                  onClick={() => setHodProfileModal(null)}
                  className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-xs"
                >
                  ✕
                </button>
              </div>
              <div className="space-y-1.5 text-xs text-slate-300">
                {hodProfileModal.lines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
