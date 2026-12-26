"use client";

import { useState } from "react";
import Link from "next/link";
import { themeConfig } from "../../config/theme.config";
import { SCHOOL_CLASSES, SCHOOL_TEACHERS, PRE_PRIMARY_CLASSES } from "../../config/classes.config";

const INITIAL_LEAVES = [
  {
    id: "L1",
    teacher: "Neha Gupta (Maths)",
    dates: "28 Dec – 29 Dec 2026",
    reason: "Family function",
    status: "pending",
  },
  {
    id: "L2",
    teacher: "Rahul Mehta (Science)",
    dates: "30 Dec 2026",
    reason: "Medical checkup",
    status: "pending",
  },
];

const INITIAL_STUDENTS = [
  {
    rollNo: "101",
    name: "Aarav Sharma",
    className: "8-A",
    dob: "2012-05-14",
    parentPhone: "+91 98765-43210",
    attendance: "92% (110/120 days)",
    marks: [
      { subject: "Mathematics", score: 88, max: 100 },
      { subject: "Science", score: 84, max: 100 },
      { subject: "English", score: 91, max: 100 },
    ],
    amount: 3500,
    feeStatus: "paid" as "paid" | "pending",
  },
  {
    rollNo: "102",
    name: "Priya Verma",
    className: "8-A",
    dob: "2012-08-22",
    parentPhone: "+91 98111-22334",
    attendance: "85% (102/120 days)",
    marks: [
      { subject: "Mathematics", score: 79, max: 100 },
      { subject: "Science", score: 82, max: 100 },
      { subject: "English", score: 88, max: 100 },
    ],
    amount: 3500,
    feeStatus: "pending" as "paid" | "pending",
  },
  {
    rollNo: "103",
    name: "Rohan Das",
    className: "8-A",
    dob: "2012-03-10",
    parentPhone: "+91 99001-11223",
    attendance: "78% (94/120 days)",
    marks: [
      { subject: "Mathematics", score: 72, max: 100 },
      { subject: "Science", score: 75, max: 100 },
      { subject: "English", score: 80, max: 100 },
    ],
    amount: 3500,
    feeStatus: "pending" as "paid" | "pending",
  },
  {
    rollNo: "104",
    name: "Ananya Singh",
    className: "8-A",
    dob: "2012-11-05",
    parentPhone: "+91 97654-32109",
    attendance: "96% (115/120 days)",
    marks: [
      { subject: "Mathematics", score: 95, max: 100 },
      { subject: "Science", score: 92, max: 100 },
      { subject: "English", score: 94, max: 100 },
    ],
    amount: 3500,
    feeStatus: "paid" as "paid" | "pending",
  },
];

export default function AdminPanelPage() {
  const [adminStaff, setAdminStaff] = useState<"Admin 1" | "Admin 2" | "Admin 3" | "Admin 4">("Admin 1");
  const [students, setStudents] = useState(() => {
    if (typeof window !== "undefined") {
      const savedMarks = localStorage.getItem("demo_student_marks");
      if (savedMarks) {
        try {
          const parsed = JSON.parse(savedMarks) as {
            rollNo: string;
            maths: number;
            physics: number;
            science: number;
            english: number;
          }[];
          return INITIAL_STUDENTS.map((st) => {
            const m = parsed.find((x) => x.rollNo === st.rollNo);
            if (!m) return st;
            return {
              ...st,
              marks: [
                { subject: "Mathematics", score: m.maths, max: 100 },
                { subject: "Physics", score: m.physics, max: 100 },
                { subject: "Science", score: m.science, max: 100 },
                { subject: "English", score: m.english, max: 100 },
              ],
            };
          });
        } catch {
          // ignore
        }
      }
    }
    return INITIAL_STUDENTS;
  });
  const [newStudentName, setNewStudentName] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [singleReminderMsg, setSingleReminderMsg] = useState("");
  const [excelMsg, setExcelMsg] = useState("");
  const [leaves, setLeaves] = useState(INITIAL_LEAVES);
  const [feeMsg, setFeeMsg] = useState("");
  const [noticeType, setNoticeType] = useState<"Exam" | "Event" | "Holiday">("Exam");
  const [noticeTitle, setNoticeTitle] = useState("Half-Yearly Exam Date Sheet (Jan 2027)");
  const [noticeMsg, setNoticeMsg] = useState("");
  const [ttMode, setTtMode] = useState<"teacher" | "class">("teacher");
  const [selectedTtTarget, setSelectedTtTarget] = useState("Neha Gupta");
  const [classTeachers, setClassTeachers] = useState<Record<string, string>>({
    "Class 8A": "Neha Gupta",
    "Class 9B": "Rahul Mehta",
    Nursery: "Pooja Sharma",
  });
  const [timetable, setTimetable] = useState([
    { day: "Monday", p1: "Maths (Neha)", p2: "Science (Rahul)", p3: "Games", p4: "English (Sunita)", p5: "Hindi (Anil)", p6: "SST (Anil)" },
    { day: "Tuesday", p1: "Maths (Neha)", p2: "Library", p3: "English (Sunita)", p4: "Science (Rahul)", p5: "Hindi (Anil)", p6: "SST (Anil)" },
    { day: "Wednesday", p1: "Maths (Neha)", p2: "Science (Rahul)", p3: "Hindi (Anil)", p4: "Activity", p5: "English (Sunita)", p6: "Sanskrit (Anil)" },
    { day: "Thursday", p1: "Maths (Neha)", p2: "English (Sunita)", p3: "SST (Anil)", p4: "Science (Rahul)", p5: "Free", p6: "Hindi (Anil)" },
    { day: "Friday", p1: "Maths (Neha)", p2: "Lab (Rahul)", p3: "English (Sunita)", p4: "Games", p5: "SST (Anil)", p6: "Hindi (Anil)" },
    { day: "Saturday", p1: "Test (Neha)", p2: "PTM", p3: "Library", p4: "Activity", p5: "—", p6: "—" },
  ]);
  const [ttMsg, setTtMsg] = useState("");
  const [imgTitle, setImgTitle] = useState("");
  const [imgMsg, setImgMsg] = useState("");
  const [enquiries] = useState<
    { id: string; studentName: string; gender?: string; parentName: string; dob: string; phone: string; className: string }[]
  >(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("demo_admissions");
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed) && parsed.length > 0) return parsed;
        } catch {
          // ignore
        }
      }
    }
    return [
      {
        id: "E1",
        studentName: "Kabir Verma",
        gender: "Boy",
        parentName: "Suresh Verma",
        dob: "2015-04-12",
        phone: "9876501234",
        className: "Class 5",
      },
    ];
  });

  const pendingCount = students.filter((s) => s.feeStatus === "pending").length;

  const toggleFeeStatus = (rollNo: string) => {
    setStudents((prev) =>
      prev.map((s) =>
        s.rollNo === rollNo
          ? { ...s, feeStatus: s.feeStatus === "paid" ? "pending" : "paid" }
          : s
      )
    );
  };

  const handleAddStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStudentName.trim()) return;
    const nextRoll = String(101 + students.length);
    setStudents((prev) => [
      ...prev,
      {
        rollNo: nextRoll,
        name: newStudentName.trim(),
        className: "8-A",
        dob: "2012-01-01",
        parentPhone: "+91 90000-00000",
        attendance: "100% (1/1 days)",
        marks: [{ subject: "Mathematics", score: 0, max: 100 }],
        amount: 3500,
        feeStatus: "pending",
      },
    ]);
    setNewStudentName("");
  };

  const handleExcelUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const lines = text.split(/\r?\n/).filter((l) => l.trim());
    const parsed = lines.slice(1).map((line, idx) => {
      const [rollNo, name, className, amount, feeStatus] = line.split(",").map((v) => v?.trim());
      return {
        rollNo: rollNo || String(200 + idx),
        name: name || `Student ${idx + 1}`,
        className: className || "8-A",
        dob: "2012-01-01",
        parentPhone: "+91 90000-00000",
        attendance: "90%",
        marks: [{ subject: "Mathematics", score: 85, max: 100 }],
        amount: Number(amount) || 3500,
        feeStatus: (feeStatus?.toLowerCase() === "paid" ? "paid" : "pending") as "paid" | "pending",
      };
    });
    if (parsed.length > 0) {
      setStudents(parsed);
      setExcelMsg(`Excel/CSV se ${parsed.length} students import ho gaye!`);
    }
  };

  const filteredStudents = students.filter(
    (s) =>
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.rollNo.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleLeave = (id: string, status: "approved" | "rejected") => {
    setLeaves((prev) => prev.map((l) => (l.id === id ? { ...l, status } : l)));
  };

  return (
    <main className="min-h-screen relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      <div
        className="pointer-events-none absolute -top-32 -left-32 w-[450px] h-[450px] rounded-full opacity-35 blur-[120px]"
        style={{ backgroundColor: themeConfig.primaryColor }}
      />
      <div
        className="pointer-events-none absolute bottom-0 -right-32 w-[400px] h-[400px] rounded-full opacity-25 blur-[120px]"
        style={{ backgroundColor: themeConfig.accentColor }}
      />

      <header className="sticky top-0 z-20 backdrop-blur-xl bg-slate-900/60 border-b border-white/10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="font-bold text-lg">{themeConfig.schoolName} — Principal / Admin</h1>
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

      <div className="relative z-10 max-w-6xl mx-auto p-6 space-y-6">
        {/* Multi-Admin Staff Switcher */}
        <section className="bg-white/10 backdrop-blur-xl p-4 rounded-2xl border border-white/15 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs text-slate-300">Logged in Staff:</p>
            <p className="font-bold text-sm text-white">
              {adminStaff} —{" "}
              <span className="text-sky-300 font-normal">
                {adminStaff === "Admin 1"
                  ? "Fees & Time Table"
                  : adminStaff === "Admin 2"
                  ? "Admissions & Gallery"
                  : adminStaff === "Admin 3"
                  ? "Teacher Leave Records & Student Search"
                  : "Notice & Events Management"}
              </span>
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(["Admin 1", "Admin 2", "Admin 3", "Admin 4"] as const).map((staff) => (
              <button
                key={staff}
                onClick={() => setAdminStaff(staff)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
                  adminStaff === staff
                    ? "bg-white text-slate-900 shadow"
                    : "bg-white/10 text-slate-300 hover:bg-white/20"
                }`}
              >
                {staff}
              </button>
            ))}
          </div>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white/10 backdrop-blur-xl p-5 rounded-2xl border border-white/15 shadow-lg">
            <p className="text-xs text-slate-300">Total Students</p>
            <p className="text-2xl font-bold mt-1">{students.length}</p>
          </div>
          <div className="bg-white/10 backdrop-blur-xl p-5 rounded-2xl border border-white/15 shadow-lg">
            <p className="text-xs text-slate-300">Pending Fees</p>
            <p className="text-2xl font-bold mt-1 text-amber-300">{pendingCount} Students</p>
          </div>
          <div className="bg-white/10 backdrop-blur-xl p-5 rounded-2xl border border-white/15 shadow-lg">
            <p className="text-xs text-slate-300">Syllabus Completed (Avg)</p>
            <p className="text-2xl font-bold mt-1 text-emerald-300">68%</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Fee Reminders & Student Manager (Admin 1 only) */}
          {adminStaff === "Admin 1" && (
          <section className="bg-white/10 backdrop-blur-xl p-6 rounded-2xl border border-white/15 shadow-lg">
            <div className="flex flex-wrap gap-2 justify-between items-center mb-3">
              <h2 className="font-bold text-lg">Student &amp; Fee Manager</h2>
              <div className="flex gap-2">
                <label className="px-3 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-xs font-semibold cursor-pointer">
                  Import Excel / CSV
                  <input
                    type="file"
                    accept=".csv,.txt"
                    onChange={handleExcelUpload}
                    className="hidden"
                  />
                </label>
                <button
                  onClick={() =>
                    setFeeMsg(`${pendingCount} pending parents ko WhatsApp Fee Reminder queue ho gaya (Demo).`)
                  }
                  className="px-3.5 py-2 rounded-xl text-white text-xs font-semibold shadow-md hover:-translate-y-0.5 transition-all"
                  style={{ backgroundColor: themeConfig.primaryColor }}
                >
                  Send Bulk Reminder ({pendingCount})
                </button>
              </div>
            </div>
            {excelMsg && <p className="mb-2 text-xs text-emerald-300">{excelMsg}</p>}
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search student by Name or Roll No..."
              className="w-full px-3 py-2 bg-white/10 border border-white/15 rounded-xl text-xs text-white placeholder-slate-400 mb-3"
            />
            <form onSubmit={handleAddStudent} className="flex gap-2 mb-3">
              <input
                type="text"
                value={newStudentName}
                onChange={(e) => setNewStudentName(e.target.value)}
                placeholder="Add new student name..."
                className="flex-1 px-3 py-1.5 bg-white/10 border border-white/15 rounded-xl text-xs text-white placeholder-slate-400"
              />
              <button
                type="submit"
                className="px-3 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-xs font-medium"
              >
                + Add
              </button>
            </form>
            <div className="space-y-2 max-h-44 overflow-y-auto pr-1">
              {filteredStudents.map((s) => (
                <div
                  key={s.rollNo}
                  className="flex items-center justify-between p-2.5 bg-white/5 border border-white/10 rounded-xl text-xs"
                >
                  <span>
                    <b>{s.rollNo}</b> • {s.name} ({s.className}) • ₹{s.amount}
                  </span>
                  <button
                    onClick={() => toggleFeeStatus(s.rollNo)}
                    className={`px-2.5 py-1 rounded-lg font-semibold capitalize ${
                      s.feeStatus === "paid"
                        ? "bg-emerald-500/20 text-emerald-300 border border-emerald-400/30"
                        : "bg-amber-500/20 text-amber-300 border border-amber-400/30"
                    }`}
                  >
                    {s.feeStatus}
                  </button>
                </div>
              ))}
            </div>
            {feeMsg && <p className="mt-3 text-xs text-emerald-300 font-medium">{feeMsg}</p>}
          </section>
          )}

          {/* Exam / Event / Holiday Notice (Admin 4 only) */}
          {adminStaff === "Admin 4" && (
          <section className="bg-white/10 backdrop-blur-xl p-6 rounded-2xl border border-white/15 shadow-lg">
            <h2 className="font-bold text-lg mb-3">Publish Notice (Exam / Event / Holiday)</h2>
            <div className="flex gap-2 mb-3">
              {(["Exam", "Event", "Holiday"] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setNoticeType(t)}
                  className={`px-3 py-1 text-xs rounded-lg font-medium transition ${
                    noticeType === t
                      ? "bg-white text-slate-900"
                      : "bg-white/10 text-slate-300 hover:bg-white/20"
                  }`}
                >
                  {t} Notice
                </button>
              ))}
            </div>
            <input
              type="text"
              value={noticeTitle}
              onChange={(e) => setNoticeTitle(e.target.value)}
              className="w-full px-3.5 py-2 bg-white/10 border border-white/15 rounded-xl text-sm text-white mb-3"
            />
            <button
              onClick={() =>
                setNoticeMsg(`[${noticeType} Notice] "${noticeTitle}" sabhi parents ko WhatsApp + Student Portal par broadcast ho gaya (Demo).`)
              }
              className="px-4 py-2.5 rounded-xl text-white text-sm font-semibold shadow-[0_5px_0_rgba(0,0,0,0.3)] hover:-translate-y-0.5 active:translate-y-0.5 transition-all"
              style={{ backgroundColor: themeConfig.accentColor }}
            >
              Publish &amp; Broadcast {noticeType} Notice
            </button>
            {noticeMsg && <p className="mt-3 text-xs text-emerald-300 font-medium">{noticeMsg}</p>}
          </section>
          )}
        </div>

        {/* Dedicated Student Details Search */}
        <section className="bg-white/10 backdrop-blur-xl p-6 rounded-2xl border border-white/15 shadow-lg">
          <h2 className="font-bold text-lg mb-3">Search Student Details</h2>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Enter Student Name or Roll No. (e.g. 101 or Aarav)..."
            className="w-full px-4 py-2.5 bg-white/10 border border-white/15 rounded-xl text-sm text-white placeholder-slate-400 mb-4"
          />
          {searchQuery.trim() ? (
            filteredStudents.length > 0 ? (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {filteredStudents.map((s) => (
                  <div
                    key={s.rollNo}
                    className="p-4 bg-white/5 border border-white/10 rounded-xl space-y-1.5 text-sm"
                  >
                    <p className="font-bold text-base text-white">{s.name}</p>
                    <p className="text-xs text-slate-300">
                      Roll No: <b>{s.rollNo}</b> • Class: <b>{s.className}</b> • DOB: <b>{s.dob}</b>
                    </p>
                    <p className="text-xs text-slate-300">
                      Parent Phone: <b>{s.parentPhone}</b>
                    </p>
                    <p className="text-xs text-emerald-300">
                      Attendance: <b>{s.attendance}</b>
                    </p>
                    <div className="pt-1">
                      <p className="text-xs font-semibold text-sky-300 mb-1">Subject-wise Marks:</p>
                      <div className="grid grid-cols-3 gap-1.5 text-xs">
                        {s.marks.map((m) => (
                          <div
                            key={m.subject}
                            className="bg-white/5 border border-white/10 rounded-lg px-2 py-1 text-center"
                          >
                            <p className="text-[10px] text-slate-400 truncate">{m.subject}</p>
                            <p className="font-bold text-white">
                              {m.score}/{m.max}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                    <p className="text-xs text-slate-300">
                      Fee: ₹{s.amount} • Status:{" "}
                      <span
                        className={
                          s.feeStatus === "paid" ? "text-emerald-300 font-semibold" : "text-amber-300 font-semibold"
                        }
                      >
                        {s.feeStatus.toUpperCase()}
                      </span>
                    </p>
                    {s.feeStatus === "pending" && (
                      <button
                        onClick={() =>
                          setSingleReminderMsg(
                            `${s.name} (Roll No ${s.rollNo}) ke parent (${s.parentPhone}) ko WhatsApp Fee Reminder bhej diya gaya!`
                          )
                        }
                        className="mt-2 px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-white text-xs font-semibold transition"
                      >
                        Send Fee Reminder (WhatsApp)
                      </button>
                    )}
                  </div>
                ))}
              </div>
              {singleReminderMsg && (
                <p className="mt-3 text-xs text-emerald-300 font-medium">{singleReminderMsg}</p>
              )}
              </>
            ) : (
              <p className="text-xs text-slate-400">Koi student nahi mila.</p>
            )
          ) : (
            <p className="text-xs text-slate-400">
              Upar Name ya Roll No. daalein student ki full details dekhne ke liye.
            </p>
          )}
        </section>

        {/* Teacher / Class Time Table Manager (Admin 1 only) */}
        {adminStaff === "Admin 1" && (
        <section className="bg-white/10 backdrop-blur-xl p-6 rounded-2xl border border-white/15 shadow-lg">
          <div className="flex flex-wrap justify-between items-center gap-3 mb-4">
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="font-bold text-lg">Time Table Manager</h2>
              <div className="flex gap-1.5 p-1 rounded-xl bg-white/5 border border-white/10">
                <button
                  type="button"
                  onClick={() => {
                    setTtMode("teacher");
                    setSelectedTtTarget("Neha Gupta");
                    setTtMsg("");
                  }}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold transition ${
                    ttMode === "teacher" ? "bg-white text-slate-900" : "text-slate-300"
                  }`}
                >
                  By Teacher
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTtMode("class");
                    setSelectedTtTarget("Class 8-A");
                    setTtMsg("");
                  }}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold transition ${
                    ttMode === "class" ? "bg-white text-slate-900" : "text-slate-300"
                  }`}
                >
                  By Class
                </button>
              </div>
              <select
                value={selectedTtTarget}
                onChange={(e) => {
                  const val = e.target.value;
                  setSelectedTtTarget(val);
                  if (ttMode === "class" && PRE_PRIMARY_CLASSES.includes(val)) {
                    const prePrimaryTeachers: Record<string, string> = {
                      Nursery: "Pooja",
                      "LKG A": "Anjali",
                      "LKG B": "Kavita",
                      "UKG A": "Meena",
                      "UKG B": "Ritu",
                    };
                    const t = prePrimaryTeachers[val] || "Pooja";
                    setTimetable([
                      { day: "Monday", p1: `English (${t})`, p2: `Maths (${t})`, p3: "Games", p4: `Rhymes (${t})`, p5: `Hindi (${t})`, p6: "Activity" },
                      { day: "Tuesday", p1: `English (${t})`, p2: "Library", p3: `Maths (${t})`, p4: `Hindi (${t})`, p5: `Drawing (${t})`, p6: "Free" },
                      { day: "Wednesday", p1: `English (${t})`, p2: `Rhymes (${t})`, p3: `Maths (${t})`, p4: "Activity", p5: `Hindi (${t})`, p6: "Games" },
                      { day: "Thursday", p1: `English (${t})`, p2: `Maths (${t})`, p3: `Hindi (${t})`, p4: `Story (${t})`, p5: "Free", p6: `Drawing (${t})` },
                      { day: "Friday", p1: `English (${t})`, p2: "Activity", p3: `Maths (${t})`, p4: "Games", p5: `Hindi (${t})`, p6: `Rhymes (${t})` },
                      { day: "Saturday", p1: `Test (${t})`, p2: "PTM", p3: "Activity", p4: "Games", p5: "—", p6: "—" },
                    ]);
                  } else if (ttMode === "class") {
                    if (val.endsWith("S")) {
                      // Science (11S, 12S)
                      setTimetable([
                        { day: "Monday", p1: "Physics (Rahul)", p2: "Chemistry (Deepak)", p3: "Games (Arjun)", p4: "Maths (Neha)", p5: "Biology (Priya)", p6: "English (Sunita)" },
                        { day: "Tuesday", p1: "Physics (Rahul)", p2: "Library", p3: "Maths (Neha)", p4: "Chemistry (Deepak)", p5: "English (Sunita)", p6: "Biology (Priya)" },
                        { day: "Wednesday", p1: "Physics (Rahul)", p2: "Maths (Neha)", p3: "Biology (Priya)", p4: "Activity", p5: "Chemistry (Deepak)", p6: "English (Sunita)" },
                        { day: "Thursday", p1: "Physics (Rahul)", p2: "Chemistry (Deepak)", p3: "English (Sunita)", p4: "Maths (Neha)", p5: "Free", p6: "Biology (Priya)" },
                        { day: "Friday", p1: "Physics (Rahul)", p2: "Lab (Rahul)", p3: "Maths (Neha)", p4: "Games (Arjun)", p5: "Chemistry (Deepak)", p6: "English (Sunita)" },
                        { day: "Saturday", p1: "Test (Rahul)", p2: "PTM", p3: "Library", p4: "Activity", p5: "—", p6: "—" },
                      ]);
                    } else if (val.endsWith("C") && (val.startsWith("Class 11") || val.startsWith("Class 12"))) {
                      // Commerce (11C, 12C)
                      setTimetable([
                        { day: "Monday", p1: "Accountancy (Vikram)", p2: "Business (Gaurav)", p3: "Games (Arjun)", p4: "Eco (Vikram)", p5: "English (Nisha)", p6: "Maths (Suresh)" },
                        { day: "Tuesday", p1: "Accountancy (Vikram)", p2: "Library", p3: "Eco (Vikram)", p4: "Business (Gaurav)", p5: "English (Nisha)", p6: "Maths (Suresh)" },
                        { day: "Wednesday", p1: "Accountancy (Vikram)", p2: "Eco (Vikram)", p3: "Maths (Suresh)", p4: "Activity", p5: "Business (Gaurav)", p6: "English (Nisha)" },
                        { day: "Thursday", p1: "Accountancy (Vikram)", p2: "Business (Gaurav)", p3: "English (Nisha)", p4: "Eco (Vikram)", p5: "Free", p6: "Maths (Suresh)" },
                        { day: "Friday", p1: "Accountancy (Vikram)", p2: "Eco (Vikram)", p3: "Business (Gaurav)", p4: "Games (Arjun)", p5: "Maths (Suresh)", p6: "English (Nisha)" },
                        { day: "Saturday", p1: "Test (Vikram)", p2: "PTM", p3: "Library", p4: "Activity", p5: "—", p6: "—" },
                      ]);
                    } else if (val.endsWith("A") && (val.startsWith("Class 11") || val.startsWith("Class 12"))) {
                      // Arts (11A, 12A)
                      setTimetable([
                        { day: "Monday", p1: "SST (Alok)", p2: "Hindi (Anil)", p3: "Games (Arjun)", p4: "Eco (Gaurav)", p5: "English (Nisha)", p6: "Sanskrit (Manoj)" },
                        { day: "Tuesday", p1: "SST (Alok)", p2: "Library", p3: "English (Nisha)", p4: "Hindi (Anil)", p5: "Eco (Gaurav)", p6: "Sanskrit (Manoj)" },
                        { day: "Wednesday", p1: "SST (Alok)", p2: "Eco (Gaurav)", p3: "Sanskrit (Manoj)", p4: "Activity", p5: "Hindi (Anil)", p6: "English (Nisha)" },
                        { day: "Thursday", p1: "SST (Alok)", p2: "Hindi (Anil)", p3: "English (Nisha)", p4: "Eco (Gaurav)", p5: "Free", p6: "Sanskrit (Manoj)" },
                        { day: "Friday", p1: "SST (Alok)", p2: "Sanskrit (Manoj)", p3: "English (Nisha)", p4: "Games (Arjun)", p5: "Hindi (Anil)", p6: "Eco (Gaurav)" },
                        { day: "Saturday", p1: "Test (Alok)", p2: "PTM", p3: "Library", p4: "Activity", p5: "—", p6: "—" },
                      ]);
                    } else {
                      // Class 1 to 10
                      setTimetable([
                        { day: "Monday", p1: "Maths (Suresh)", p2: "Science (Deepak)", p3: "Games (Arjun)", p4: "English (Sunita)", p5: "Hindi (Manoj)", p6: "SST (Seema)" },
                        { day: "Tuesday", p1: "Maths (Suresh)", p2: "Library", p3: "English (Sunita)", p4: "Science (Deepak)", p5: "Hindi (Manoj)", p6: "SST (Seema)" },
                        { day: "Wednesday", p1: "Maths (Suresh)", p2: "Science (Deepak)", p3: "Hindi (Manoj)", p4: "Activity", p5: "English (Sunita)", p6: "Sanskrit (Manoj)" },
                        { day: "Thursday", p1: "Maths (Suresh)", p2: "English (Sunita)", p3: "SST (Seema)", p4: "Science (Deepak)", p5: "Free", p6: "Hindi (Manoj)" },
                        { day: "Friday", p1: "Maths (Suresh)", p2: "Lab (Deepak)", p3: "English (Sunita)", p4: "Games (Arjun)", p5: "SST (Seema)", p6: "Hindi (Manoj)" },
                        { day: "Saturday", p1: "Test (Suresh)", p2: "PTM", p3: "Library", p4: "Activity", p5: "—", p6: "—" },
                      ]);
                    }
                  }
                }}
                className="px-3 py-1.5 bg-slate-900 border border-white/15 rounded-xl text-xs text-white"
              >
                {ttMode === "teacher" ? (
                  SCHOOL_TEACHERS.map((t) => (
                    <option key={t.id} value={t.name}>
                      {t.name} ({t.subjects})
                    </option>
                  ))
                ) : (
                  SCHOOL_CLASSES.map((cls) => (
                    <option key={cls} value={cls}>
                      {cls}
                    </option>
                  ))
                )}
              </select>
            </div>
            <button
              onClick={() => {
                // 1. Check same-cell multiple classes
                const clashRow = timetable.find((r) =>
                  [r.p1, r.p2, r.p3, r.p4, r.p5, r.p6].some((cell) =>
                    (cell.match(/\b\d+[A-Za-z]+\b/g) || []).length > 1
                  )
                );
                if (clashRow) {
                  setTtMsg(
                    `⚠️ Clash detected on ${clashRow.day}! Ek period mein sirf 1 class rakhein.`
                  );
                  return;
                }
                // 2. Cross-class teacher clash check in localStorage
                if (typeof window !== "undefined" && ttMode === "class") {
                  const periods = ["p1", "p2", "p3", "p4", "p5", "p6"] as const;
                  for (const cls of SCHOOL_CLASSES) {
                    if (cls === selectedTtTarget) continue;
                    const otherRaw = localStorage.getItem(`demo_class_timetable_${cls}`);
                    if (!otherRaw) continue;
                    const otherTt = JSON.parse(otherRaw) as typeof timetable;
                    for (let i = 0; i < timetable.length; i++) {
                      for (const p of periods) {
                        const t1 = timetable[i][p].match(/\(([^)]+)\)/)?.[1];
                        const t2 = otherTt[i]?.[p]?.match(/\(([^)]+)\)/)?.[1];
                        if (t1 && t2 && t1.toLowerCase() === t2.toLowerCase()) {
                          setTtMsg(
                            `⚠️ Teacher Clash on ${timetable[i].day} (${p.toUpperCase()}): ${t1} already has a lecture in ${cls}!`
                          );
                          return;
                        }
                      }
                    }
                  }
                }
                // 3. One subject = one teacher per class check
                if (ttMode === "class") {
                  const periods = ["p1", "p2", "p3", "p4", "p5", "p6"] as const;
                  const subjectTeacherMap: Record<string, string> = {};
                  for (const row of timetable) {
                    for (const p of periods) {
                      const match = row[p].match(/^([^(]+)\(([^)]+)\)$/);
                      if (match) {
                        const subj = match[1].trim().toLowerCase();
                        const tchr = match[2].trim();
                        if (subjectTeacherMap[subj] && subjectTeacherMap[subj].toLowerCase() !== tchr.toLowerCase()) {
                          setTtMsg(
                            `⚠️ Ek class ko "${match[1].trim()}" sirf 1 hi teacher padha sakta hai (${subjectTeacherMap[subj]} vs ${tchr})!`
                          );
                          return;
                        }
                        subjectTeacherMap[subj] = tchr;
                      }
                    }
                  }
                }
                // 4. Shared periods (Games / Activity / Library) max 2 classes at same time
                if (typeof window !== "undefined" && ttMode === "class") {
                  const periods = ["p1", "p2", "p3", "p4", "p5", "p6"] as const;
                  const sharedKeywords = ["games", "activity", "library"];
                  for (let i = 0; i < timetable.length; i++) {
                    for (const p of periods) {
                      const val = timetable[i][p].toLowerCase();
                      const matched = sharedKeywords.find((kw) => val.includes(kw));
                      if (!matched) continue;
                      let count = 0;
                      for (const cls of SCHOOL_CLASSES) {
                        if (cls === selectedTtTarget) continue;
                        const otherRaw = localStorage.getItem(`demo_class_timetable_${cls}`);
                        if (!otherRaw) continue;
                        const otherTt = JSON.parse(otherRaw) as typeof timetable;
                        if (otherTt[i]?.[p]?.toLowerCase().includes(matched)) {
                          count++;
                        }
                      }
                      if (count >= 2) {
                        setTtMsg(
                          `⚠️ Limit Exceeded on ${timetable[i].day} (${p.toUpperCase()}): "${matched}" mein ek saath max 2 classes hi ho sakti hain!`
                        );
                        return;
                      }
                    }
                  }
                }
                // 5. Pre-Primary: strictly 1 teacher for all subjects
                if (ttMode === "class" && PRE_PRIMARY_CLASSES.includes(selectedTtTarget)) {
                  const periods = ["p1", "p2", "p3", "p4", "p5", "p6"] as const;
                  const teachersFound = new Set<string>();
                  for (const row of timetable) {
                    for (const p of periods) {
                      const t = row[p].match(/\(([^)]+)\)/)?.[1]?.trim();
                      if (t) teachersFound.add(t.toLowerCase());
                    }
                  }
                  if (teachersFound.size > 1) {
                    setTtMsg(
                      `⚠️ Pre-Primary (${selectedTtTarget}) mein saari padhai sirf 1 hi teacher karega!`
                    );
                    return;
                  }
                }
                if (typeof window !== "undefined") {
                  const key =
                    ttMode === "teacher"
                      ? "demo_teacher_timetable"
                      : `demo_class_timetable_${selectedTtTarget}`;
                  localStorage.setItem(key, JSON.stringify(timetable));
                }
                setTtMsg(`${selectedTtTarget} ka Time Table save ho gaya (No Clashes)!`);
              }}
              className="px-4 py-2 rounded-xl text-white text-xs font-semibold shadow-md hover:-translate-y-0.5 transition-all"
              style={{ backgroundColor: themeConfig.primaryColor }}
            >
              Save Time Table
            </button>
          </div>
          {ttMode === "class" && (
            <div className="mb-4 p-3 bg-white/5 border border-white/10 rounded-xl flex flex-wrap items-center justify-between gap-3 text-xs">
              <span className="text-slate-300">
                Assign Class Teacher for <b className="text-white">{selectedTtTarget}</b> (har period mein <b>Subject (Teacher)</b> dikhega):
              </span>
              <select
                value={classTeachers[selectedTtTarget] || ""}
                onChange={(e) => {
                  const teacherName = e.target.value;
                  setClassTeachers((prev) => ({ ...prev, [selectedTtTarget]: teacherName }));
                  if (teacherName) {
                    const firstName = teacherName.split(" ")[0];
                    setTimetable((prev) =>
                      prev.map((row) =>
                        row.day !== "Saturday"
                          ? { ...row, p1: `${row.p1.split(" (")[0]} (${firstName})` }
                          : row
                      )
                    );
                  }
                  setTtMsg(`${selectedTtTarget} ke liye ${teacherName} Class Teacher assign ho gaye (1st Period set)!`);
                }}
                className="px-3 py-1.5 bg-slate-900 border border-white/15 rounded-xl text-xs text-white"
              >
                <option value="">-- Select Class Teacher --</option>
                {SCHOOL_TEACHERS.map((t) => (
                  <option key={t.id} value={t.name}>
                    {t.name}
                  </option>
                ))}
              </select>
            </div>
          )}
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="border-b border-white/10 text-slate-300">
                  <th className="py-2 pr-3">Day</th>
                  <th className="py-2 px-1.5">09:00–09:40</th>
                  <th className="py-2 px-1.5">09:40–10:20</th>
                  <th className="py-2 px-1.5">10:20–11:00</th>
                  <th className="py-2 px-1.5 text-amber-300">11:00–11:30</th>
                  <th className="py-2 px-1.5">11:30–12:10</th>
                  <th className="py-2 px-1.5">12:10–12:50</th>
                  <th className="py-2 pl-1.5">12:50–01:30</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {timetable.map((row, idx) => (
                  <tr key={row.day}>
                    <td className="py-2 pr-3 font-semibold text-white">{row.day}</td>
                    {(["p1", "p2", "p3"] as const).map((field) => (
                      <td key={field} className="py-1.5 px-1.5">
                        <input
                          type="text"
                          value={row[field]}
                          onChange={(e) =>
                            setTimetable((prev) =>
                              prev.map((r, i) => (i === idx ? { ...r, [field]: e.target.value } : r))
                            )
                          }
                          className="w-24 px-2 py-1 bg-white/10 border border-white/15 rounded-lg text-xs text-white"
                        />
                      </td>
                    ))}
                    <td className="py-1.5 px-1.5 text-center text-[11px] font-semibold text-amber-300">
                      LUNCH
                    </td>
                    {(["p4", "p5", "p6"] as const).map((field) => (
                      <td key={field} className="py-1.5 px-1.5">
                        <input
                          type="text"
                          value={row[field]}
                          onChange={(e) =>
                            setTimetable((prev) =>
                              prev.map((r, i) => (i === idx ? { ...r, [field]: e.target.value } : r))
                            )
                          }
                          className="w-24 px-2 py-1 bg-white/10 border border-white/15 rounded-lg text-xs text-white"
                        />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {ttMsg && <p className="mt-3 text-xs text-emerald-300 font-medium">{ttMsg}</p>}
          <div className="mt-4 pt-4 border-t border-white/10 text-xs text-slate-300 flex flex-wrap justify-between gap-2">
            <span>
              <b>Pre-Primary Rule:</b> Nursery–UKG mein sirf 1 fixed teacher.
            </span>
            <span>
              <b>Saturday / Arrangement:</b> Absent teacher ka period Pre-Primary ya free teacher ko assign kar sakte hain.
            </span>
          </div>
        </section>
        )}

        {/* Admin 3: Teacher Leave Record Management */}
        {adminStaff === "Admin 3" && (
          <section className="bg-white/10 backdrop-blur-xl p-6 rounded-2xl border border-white/15 shadow-lg">
            <h2 className="font-bold text-lg mb-3">Teacher Leave Records (Admin 3)</h2>
            <p className="text-xs text-slate-300 mb-3">
              Principal ke approval ke baad leaves ka record aur substitute arrangement yahan manage hota hai.
            </p>
            <div className="space-y-2 text-xs">
              {leaves.map((l) => (
                <div key={l.id} className="p-3 bg-white/5 border border-white/10 rounded-xl flex justify-between">
                  <span><b>{l.teacher}</b> • {l.dates}</span>
                  <span className="capitalize text-amber-300 font-semibold">{l.status}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Upload Campus Image to Home Gallery (Admin 2 & Admin 4) */}
        {(adminStaff === "Admin 2" || adminStaff === "Admin 4") && (
        <section className="bg-white/10 backdrop-blur-xl p-6 rounded-2xl border border-white/15 shadow-lg">
          <h2 className="font-bold text-lg mb-3">Upload School Gallery Image</h2>
          <div className="flex flex-wrap gap-3 items-center">
            <input
              type="text"
              value={imgTitle}
              onChange={(e) => setImgTitle(e.target.value)}
              placeholder="Image title (e.g. Science Fair 2026)"
              className="flex-1 min-w-[200px] px-3.5 py-2 bg-white/10 border border-white/15 rounded-xl text-sm text-white placeholder-slate-400"
            />
            <label className="px-4 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-xs font-semibold cursor-pointer">
              Choose &amp; Upload Image
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;
                  const reader = new FileReader();
                  reader.onload = () => {
                    const existing = JSON.parse(localStorage.getItem("demo_school_images") || "[]");
                    const updated = [
                      {
                        id: String(Date.now()),
                        title: imgTitle.trim() || file.name,
                        url: reader.result as string,
                      },
                      ...existing,
                    ];
                    localStorage.setItem("demo_school_images", JSON.stringify(updated));
                    setImgTitle("");
                    setImgMsg("Image uploaded! Home page ke School Gallery mein sabko dikhegi.");
                  };
                  reader.readAsDataURL(file);
                }}
              />
            </label>
          </div>
          {imgMsg && <p className="mt-3 text-xs text-emerald-300 font-medium">{imgMsg}</p>}
        </section>
        )}

        {/* New Admission Enquiries */}
        <section className="bg-white/10 backdrop-blur-xl p-6 rounded-2xl border border-white/15 shadow-lg">
          <h2 className="font-bold text-lg mb-4">
            New Admission Enquiries ({enquiries.length})
          </h2>
          <div className="space-y-3">
            {enquiries.map((eq) => (
              <div
                key={eq.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 bg-white/5 border border-white/10 rounded-xl text-sm"
              >
                <div>
                  <p className="font-semibold text-white">
                    {eq.studentName}{" "}
                    {eq.gender && (
                      <span className="text-xs font-normal text-sky-300">({eq.gender})</span>
                    )}{" "}
                    • {eq.className}
                  </p>
                  <p className="text-xs text-slate-300 mt-0.5">
                    Parent: <b>{eq.parentName}</b> • DOB: {eq.dob} • Phone: <b>{eq.phone}</b>
                  </p>
                </div>
                <a
                  href={`https://wa.me/91${eq.phone.replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3.5 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-semibold text-center transition"
                >
                  WhatsApp Parent
                </a>
              </div>
            ))}
          </div>
        </section>

      </div>
    </main>
  );
}
