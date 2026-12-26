"use client";

import { useState } from "react";
import Link from "next/link";
import { themeConfig } from "../../config/theme.config";
import { SCHOOL_CLASSES, SCHOOL_TEACHERS, ALL_SCHOOL_STUDENTS } from "../../config/classes.config";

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
    teacher: "Rahul Mehta (Physics)",
    dates: "30 Dec 2026",
    reason: "Medical checkup",
    status: "pending",
  },
];

export default function PrincipalPanelPage() {
  const [leaves, setLeaves] = useState(INITIAL_LEAVES);
  const [noticeType, setNoticeType] = useState<"Exam" | "Event" | "Holiday">("Exam");
  const [noticeTitle, setNoticeTitle] = useState("Half-Yearly Exam Date Sheet (Jan 2027)");
  const [noticeMsg, setNoticeMsg] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [teacherQuery, setTeacherQuery] = useState("");
  const [selectedTeacher, setSelectedTeacher] = useState(SCHOOL_TEACHERS[0]);
  const [restrictedTeachers, setRestrictedTeachers] = useState<string[]>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("demo_restricted_teachers");
      if (saved) return JSON.parse(saved);
    }
    return [];
  });
  const [hodRoles, setHodRoles] = useState<Record<string, string>>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("demo_teacher_hod_roles");
      if (saved) return JSON.parse(saved);
    }
    return { "Neha Gupta": "Pre-Primary Incharge" };
  });

  const [hodError, setHodError] = useState("");
  const [absentAdmin, setAbsentAdmin] = useState("Admin 1");
  const [delegateAdmin, setDelegateAdmin] = useState("Admin 2");
  const [transferMsg, setTransferMsg] = useState("");

  const assignHodRole = (teacherName: string, role: string) => {
    setHodError("");
    if (role) {
      const existingHolder = Object.entries(hodRoles).find(
        ([tName, r]) => r === role && tName !== teacherName
      );
      if (existingHolder) {
        setHodError(`⚠️ Clash: "${role}" pehle se ${existingHolder[0]} ko assigned hai!`);
        return;
      }
    }
    setHodRoles((prev) => {
      const updated = { ...prev, [teacherName]: role };
      if (typeof window !== "undefined") {
        localStorage.setItem("demo_teacher_hod_roles", JSON.stringify(updated));
      }
      return updated;
    });
  };

  const toggleRestrictTeacher = (teacherName: string) => {
    setRestrictedTeachers((prev) => {
      const updated = prev.includes(teacherName)
        ? prev.filter((t) => t !== teacherName)
        : [...prev, teacherName];
      if (typeof window !== "undefined") {
        localStorage.setItem("demo_restricted_teachers", JSON.stringify(updated));
      }
      return updated;
    });
  };
  const [selectedClass, setSelectedClass] = useState("Class 8A");
  const [activeStudent, setActiveStudent] = useState<{
    rollNo: string;
    name: string;
    className: string;
    attendance: string;
    feeStatus: string;
    parentPhone: string;
    marks: string;
  } | null>(null);
  const [ttModalTitle, setTtModalTitle] = useState<string | null>(null);
  const [ttModalRows, setTtModalRows] = useState<
    { day: string; p1: string; p2: string; p3: string; p4: string; p5: string; p6: string }[]
  >([]);

  const openTimeTableModal = (title: string, storageKey: string, clsName?: string) => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        try {
          setTtModalRows(JSON.parse(saved));
          setTtModalTitle(title);
          return;
        } catch {
          // ignore
        }
      }
    }
    const c = clsName || "";
    const prePrimary: Record<string, string> = {
      Nursery: "Pooja",
      "LKG A": "Anjali",
      "LKG B": "Kavita",
      "UKG A": "Meena",
      "UKG B": "Ritu",
    };
    let rows;
    if (prePrimary[c]) {
      const t = prePrimary[c];
      rows = [
        { day: "Monday", p1: `English (${t})`, p2: `Maths (${t})`, p3: "Games", p4: `Rhymes (${t})`, p5: `Hindi (${t})`, p6: "Activity" },
        { day: "Tuesday", p1: `English (${t})`, p2: "Library", p3: `Maths (${t})`, p4: `Hindi (${t})`, p5: `Drawing (${t})`, p6: "Free" },
        { day: "Wednesday", p1: `English (${t})`, p2: `Rhymes (${t})`, p3: `Maths (${t})`, p4: "Activity", p5: `Hindi (${t})`, p6: "Games" },
        { day: "Thursday", p1: `English (${t})`, p2: `Maths (${t})`, p3: `Hindi (${t})`, p4: `Story (${t})`, p5: "Free", p6: `Drawing (${t})` },
        { day: "Friday", p1: `English (${t})`, p2: "Activity", p3: `Maths (${t})`, p4: "Games", p5: `Hindi (${t})`, p6: `Rhymes (${t})` },
        { day: "Saturday", p1: `Test (${t})`, p2: "PTM", p3: "Activity", p4: "Games", p5: "—", p6: "—" },
      ];
    } else if (c.endsWith("S")) {
      rows = [
        { day: "Monday", p1: "Physics (Rahul)", p2: "Chemistry (Deepak)", p3: "Games (Arjun)", p4: "Maths (Neha)", p5: "Biology (Priya)", p6: "English (Sunita)" },
        { day: "Tuesday", p1: "Physics (Rahul)", p2: "Library", p3: "Maths (Neha)", p4: "Chemistry (Deepak)", p5: "English (Sunita)", p6: "Biology (Priya)" },
        { day: "Wednesday", p1: "Physics (Rahul)", p2: "Maths (Neha)", p3: "Biology (Priya)", p4: "Activity", p5: "Chemistry (Deepak)", p6: "English (Sunita)" },
        { day: "Thursday", p1: "Physics (Rahul)", p2: "Chemistry (Deepak)", p3: "English (Sunita)", p4: "Maths (Neha)", p5: "Free", p6: "Biology (Priya)" },
        { day: "Friday", p1: "Physics (Rahul)", p2: "Lab (Rahul)", p3: "Maths (Neha)", p4: "Games (Arjun)", p5: "Chemistry (Deepak)", p6: "English (Sunita)" },
        { day: "Saturday", p1: "Test (Rahul)", p2: "PTM", p3: "Library", p4: "Activity", p5: "—", p6: "—" },
      ];
    } else if (c.endsWith("C") && (c.startsWith("Class 11") || c.startsWith("Class 12"))) {
      rows = [
        { day: "Monday", p1: "Accountancy (Vikram)", p2: "Business (Gaurav)", p3: "Games (Arjun)", p4: "Eco (Vikram)", p5: "English (Nisha)", p6: "Maths (Suresh)" },
        { day: "Tuesday", p1: "Accountancy (Vikram)", p2: "Library", p3: "Eco (Vikram)", p4: "Business (Gaurav)", p5: "English (Nisha)", p6: "Maths (Suresh)" },
        { day: "Wednesday", p1: "Accountancy (Vikram)", p2: "Eco (Vikram)", p3: "Maths (Suresh)", p4: "Activity", p5: "Business (Gaurav)", p6: "English (Nisha)" },
        { day: "Thursday", p1: "Accountancy (Vikram)", p2: "Business (Gaurav)", p3: "English (Nisha)", p4: "Eco (Vikram)", p5: "Free", p6: "Maths (Suresh)" },
        { day: "Friday", p1: "Accountancy (Vikram)", p2: "Eco (Vikram)", p3: "Business (Gaurav)", p4: "Games (Arjun)", p5: "Maths (Suresh)", p6: "English (Nisha)" },
        { day: "Saturday", p1: "Test (Vikram)", p2: "PTM", p3: "Library", p4: "Activity", p5: "—", p6: "—" },
      ];
    } else if (c.endsWith("A") && (c.startsWith("Class 11") || c.startsWith("Class 12"))) {
      rows = [
        { day: "Monday", p1: "SST (Alok)", p2: "Hindi (Anil)", p3: "Games (Arjun)", p4: "Eco (Gaurav)", p5: "English (Nisha)", p6: "Sanskrit (Manoj)" },
        { day: "Tuesday", p1: "SST (Alok)", p2: "Library", p3: "English (Nisha)", p4: "Hindi (Anil)", p5: "Eco (Gaurav)", p6: "Sanskrit (Manoj)" },
        { day: "Wednesday", p1: "SST (Alok)", p2: "Eco (Gaurav)", p3: "Sanskrit (Manoj)", p4: "Activity", p5: "Hindi (Anil)", p6: "English (Nisha)" },
        { day: "Thursday", p1: "SST (Alok)", p2: "Hindi (Anil)", p3: "English (Nisha)", p4: "Eco (Gaurav)", p5: "Free", p6: "Sanskrit (Manoj)" },
        { day: "Friday", p1: "SST (Alok)", p2: "Sanskrit (Manoj)", p3: "English (Nisha)", p4: "Games (Arjun)", p5: "Hindi (Anil)", p6: "Eco (Gaurav)" },
        { day: "Saturday", p1: "Test (Alok)", p2: "PTM", p3: "Library", p4: "Activity", p5: "—", p6: "—" },
      ];
    } else {
      rows = [
        { day: "Monday", p1: "Maths (Suresh)", p2: "Science (Deepak)", p3: "Games (Arjun)", p4: "English (Sunita)", p5: "Hindi (Manoj)", p6: "SST (Seema)" },
        { day: "Tuesday", p1: "Maths (Suresh)", p2: "Library", p3: "English (Sunita)", p4: "Science (Deepak)", p5: "Hindi (Manoj)", p6: "SST (Seema)" },
        { day: "Wednesday", p1: "Maths (Suresh)", p2: "Science (Deepak)", p3: "Hindi (Manoj)", p4: "Activity", p5: "English (Sunita)", p6: "Sanskrit (Manoj)" },
        { day: "Thursday", p1: "Maths (Suresh)", p2: "English (Sunita)", p3: "SST (Seema)", p4: "Science (Deepak)", p5: "Free", p6: "Hindi (Manoj)" },
        { day: "Friday", p1: "Maths (Suresh)", p2: "Lab (Deepak)", p3: "English (Sunita)", p4: "Games (Arjun)", p5: "SST (Seema)", p6: "Hindi (Manoj)" },
        { day: "Saturday", p1: "Test (Suresh)", p2: "PTM", p3: "Library", p4: "Activity", p5: "—", p6: "—" },
      ];
    }
    setTtModalRows(rows);
    setTtModalTitle(title);
  };

  const handleLeave = (id: string, status: "approved" | "rejected") => {
    setLeaves((prev) => prev.map((l) => (l.id === id ? { ...l, status } : l)));
  };

  const filtered = ALL_SCHOOL_STUDENTS.filter(
    (s) =>
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.rollNo.includes(searchQuery.trim())
  ).slice(0, 30);

  const classStudentsList = ALL_SCHOOL_STUDENTS.filter(
    (s) => s.className === selectedClass
  );

  const filteredTeachers = SCHOOL_TEACHERS.filter((t) =>
    t.name.toLowerCase().includes(teacherQuery.toLowerCase())
  );

  const classTeacherForSelected =
    SCHOOL_TEACHERS.find((t) => t.classes.includes(selectedClass))?.name || "Neha Gupta";

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      <header className="sticky top-0 z-20 backdrop-blur-xl bg-slate-900/60 border-b border-white/10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="font-bold text-lg">{themeConfig.schoolName} — Principal Panel</h1>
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

      <div className="max-w-6xl mx-auto p-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white/10 backdrop-blur-xl p-5 rounded-2xl border border-white/15">
            <p className="text-xs text-slate-300">Total Students</p>
            <p className="text-2xl font-bold mt-1">{ALL_SCHOOL_STUDENTS.length}</p>
          </div>
          <div className="bg-white/10 backdrop-blur-xl p-5 rounded-2xl border border-white/15">
            <p className="text-xs text-slate-300">Pending Leave Requests</p>
            <p className="text-2xl font-bold mt-1 text-amber-300">
              {leaves.filter((l) => l.status === "pending").length}
            </p>
          </div>
          <div className="bg-white/10 backdrop-blur-xl p-5 rounded-2xl border border-white/15">
            <p className="text-xs text-slate-300">Syllabus Completed (Avg)</p>
            <p className="text-2xl font-bold mt-1 text-emerald-300">68%</p>
          </div>
        </div>

        {/* Publish Notice */}
        <section className="bg-white/10 backdrop-blur-xl p-6 rounded-2xl border border-white/15">
          <h2 className="font-bold text-lg mb-3">Publish Notice (Exam / Event / Holiday)</h2>
          <div className="flex gap-2 mb-3">
            {(["Exam", "Event", "Holiday"] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setNoticeType(t)}
                className={`px-3 py-1 text-xs rounded-lg font-medium transition ${
                  noticeType === t ? "bg-white text-slate-900" : "bg-white/10 text-slate-300"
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
              setNoticeMsg(`[${noticeType} Notice] "${noticeTitle}" sabhi parents & teachers ko bhej diya gaya!`)
            }
            className="px-4 py-2.5 rounded-xl text-white text-sm font-semibold"
            style={{ backgroundColor: themeConfig.primaryColor }}
          >
            Publish &amp; Broadcast {noticeType} Notice
          </button>
          {noticeMsg && <p className="mt-3 text-xs text-emerald-300">{noticeMsg}</p>}
        </section>

        {/* 3 Blocks: Search Student | Search Teacher | Class Explorer */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Block 1: Search Student */}
          <section className="bg-white/10 backdrop-blur-xl p-6 rounded-2xl border border-white/15">
            <h2 className="font-bold text-lg mb-3">1. Search Student</h2>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Name or Roll No (e.g. 101)..."
              className="w-full px-3.5 py-2 bg-white/10 border border-white/15 rounded-xl text-sm text-white mb-3"
            />
            <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
              {filtered.map((s) => (
                <button
                  key={s.rollNo}
                  type="button"
                  onClick={() => setActiveStudent(s)}
                  className="w-full text-left p-3 bg-white/5 hover:bg-white/15 border border-white/10 rounded-xl text-xs transition"
                >
                  <p className="font-bold text-sm text-white">{s.name}</p>
                  <p className="text-slate-300">
                    Roll: {s.rollNo} • {s.className} • Fee: {s.feeStatus}
                  </p>
                </button>
              ))}
            </div>
          </section>

          {/* Block 2: Search Teacher */}
          <section className="bg-white/10 backdrop-blur-xl p-6 rounded-2xl border border-white/15">
            <h2 className="font-bold text-lg mb-3">2. Search Teacher</h2>
            <input
              type="text"
              value={teacherQuery}
              onChange={(e) => setTeacherQuery(e.target.value)}
              placeholder="Teacher name (e.g. Neha)..."
              className="w-full px-3.5 py-2 bg-white/10 border border-white/15 rounded-xl text-sm text-white mb-3"
            />
            <div className="flex flex-wrap gap-1.5 mb-3 max-h-24 overflow-y-auto">
              {filteredTeachers.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    setSelectedTeacher(t);
                    const c1 = t.classes[0] || "Class 8A";
                    const c2 = t.classes[1] || c1;
                    const subj = t.subjects.split(",")[0].trim();
                    setTtModalRows([
                      { day: "Monday", p1: `${c1} ${subj}`, p2: `${c2} ${subj}`, p3: "Free", p4: `${c1} Lab`, p5: "Free", p6: `${c2} Doubt` },
                      { day: "Tuesday", p1: `${c1} ${subj}`, p2: "Free", p3: `${c2} ${subj}`, p4: "Free", p5: `${c1} ${subj}`, p6: "Free" },
                      { day: "Wednesday", p1: `${c2} ${subj}`, p2: `${c1} ${subj}`, p3: "Free", p4: `${c1} ${subj}`, p5: "Free", p6: `${c2} Lab` },
                      { day: "Thursday", p1: `${c1} ${subj}`, p2: `${c2} ${subj}`, p3: "Free", p4: `${c2} ${subj}`, p5: `${c1} ${subj}`, p6: "Free" },
                      { day: "Friday", p1: `${c1} ${subj}`, p2: `${c1} Lab`, p3: `${c2} ${subj}`, p4: "Free", p5: `${c1} ${subj}`, p6: `${c2} ${subj}` },
                      { day: "Saturday", p1: `${c1} Test`, p2: "PTM", p3: "Free", p4: "Activity", p5: "—", p6: "—" },
                    ]);
                    setTtModalTitle(`${t.name} — Weekly Time Table`);
                  }}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium transition ${
                    selectedTeacher.id === t.id
                      ? "bg-white text-slate-900"
                      : "bg-white/10 text-slate-300 hover:bg-white/20"
                  }`}
                >
                  {t.name}
                </button>
              ))}
            </div>
            <div className="p-3.5 bg-white/5 border border-white/10 rounded-xl text-xs space-y-1.5">
              <p className="font-bold text-sm text-white">{selectedTeacher.name}</p>
              <p className="text-sky-300">Subjects: {selectedTeacher.subjects}</p>
              <p className="text-emerald-300">Classes: {selectedTeacher.classes.join(", ")}</p>
              <p className="text-slate-300 pt-1 border-t border-white/10">
                <b>Schedule:</b> 09:00–09:40 ({selectedTeacher.classes[0]}) • 10:20–11:00 (
                {selectedTeacher.classes[1] || selectedTeacher.classes[0]})
              </p>
              <div className="pt-2 border-t border-white/10">
                <label className="block text-[11px] text-slate-400 mb-1">
                  Assign HOD / Incharge (All powers except marks edit):
                </label>
                <select
                  value={hodRoles[selectedTeacher.name] || ""}
                  onChange={(e) => assignHodRole(selectedTeacher.name, e.target.value)}
                  className="w-full px-3 py-1.5 bg-slate-900 border border-white/15 rounded-lg text-xs text-white"
                >
                  <option value="">None (Regular Teacher)</option>
                  <option value="Pre-Primary Incharge">Pre-Primary Incharge</option>
                  <option value="1-5 Class Incharge">1–5 Class Incharge</option>
                  <option value="Science HOD">Science HOD</option>
                  <option value="Commerce HOD">Commerce HOD</option>
                  <option value="Arts HOD">Arts HOD</option>
                  <option value="Event Incharge">Event Incharge</option>
                  <option value="Literature Incharge">Literature Incharge</option>
                </select>
                {hodError && <p className="mt-1.5 text-[11px] text-amber-300 font-medium">{hodError}</p>}
              </div>
              <div className="flex gap-2 mt-2">
                <button
                  type="button"
                  onClick={() =>
                    openTimeTableModal(
                      `${selectedTeacher.name} — Weekly Time Table`,
                      "demo_teacher_timetable"
                    )
                  }
                  className="flex-1 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-white font-semibold transition"
                >
                  Time Table ↗
                </button>
                <button
                  type="button"
                  onClick={() => toggleRestrictTeacher(selectedTeacher.name)}
                  className={`px-3 py-1.5 rounded-lg font-semibold transition ${
                    restrictedTeachers.includes(selectedTeacher.name)
                      ? "bg-emerald-500/20 text-emerald-300 border border-emerald-400/30"
                      : "bg-red-500/20 text-red-300 border border-red-400/30"
                  }`}
                >
                  {restrictedTeachers.includes(selectedTeacher.name)
                    ? "Allow Login"
                    : "Restrict Login"}
                </button>
              </div>
            </div>
          </section>

          {/* Block 3: Class Dropdown & Details */}
          <section className="bg-white/10 backdrop-blur-xl p-6 rounded-2xl border border-white/15">
            <h2 className="font-bold text-lg mb-3">3. Class Details</h2>
            <select
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
              className="w-full px-3.5 py-2 bg-slate-900 border border-white/15 rounded-xl text-sm text-white mb-3"
            >
              {SCHOOL_CLASSES.map((cls) => (
                <option key={cls} value={cls}>
                  {cls}
                </option>
              ))}
            </select>
            <div className="p-3 bg-white/5 border border-white/10 rounded-xl text-xs space-y-1.5 mb-3">
              <p>
                Class Teacher: <b className="text-emerald-300">{classTeacherForSelected}</b>
              </p>
              <button
                type="button"
                onClick={() =>
                  openTimeTableModal(
                    `${selectedClass} — Student Time Table`,
                    `demo_class_timetable_${selectedClass}`,
                    selectedClass
                  )
                }
                className="w-full py-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-white font-semibold transition"
              >
                View Class Time Table ↗
              </button>
            </div>
            <p className="text-xs font-semibold text-slate-300 mb-2">
              Students ({classStudentsList.length} • Click for details):
            </p>
            <div className="flex flex-wrap gap-1.5 max-h-40 overflow-y-auto pr-1">
              {classStudentsList.map((s) => (
                <button
                  key={s.rollNo}
                  type="button"
                  onClick={() => setActiveStudent(s)}
                  className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-xs text-white transition"
                >
                  {s.rollNo} • {s.name} ({s.gender})
                </button>
              ))}
            </div>
          </section>
        </div>

        {activeStudent && (
          <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="w-full max-w-md bg-slate-900 border border-white/20 rounded-2xl p-6 shadow-2xl space-y-3 text-sm">
              <div className="flex justify-between items-center border-b border-white/10 pb-3">
                <h3 className="font-bold text-lg text-white">{activeStudent.name}</h3>
                <button
                  onClick={() => setActiveStudent(null)}
                  className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-xs"
                >
                  ✕
                </button>
              </div>
              <p className="text-slate-300">
                Roll No: <b className="text-white">{activeStudent.rollNo}</b> • Class:{" "}
                <b className="text-white">{activeStudent.className}</b>
              </p>
              <p className="text-slate-300">
                Parent Phone: <b className="text-white">{activeStudent.parentPhone}</b>
              </p>
              <p className="text-emerald-300">
                Attendance: <b>{activeStudent.attendance}</b>
              </p>
              <p className="text-amber-300">
                Fee Status: <b>{activeStudent.feeStatus}</b>
              </p>
              <div className="p-3 bg-white/5 border border-white/10 rounded-xl text-sky-300 text-xs">
                <p className="font-semibold mb-1">Subject-wise Marks:</p>
                <p>{activeStudent.marks}</p>
              </div>
            </div>
          </div>
        )}

        {ttModalTitle && (
          <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="w-full max-w-3xl bg-slate-900 border border-white/20 rounded-2xl p-6 shadow-2xl space-y-4">
              <div className="flex justify-between items-center border-b border-white/10 pb-3">
                <h3 className="font-bold text-lg text-white">{ttModalTitle}</h3>
                <button
                  onClick={() => setTtModalTitle(null)}
                  className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-xs"
                >
                  ✕
                </button>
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
                    {ttModalRows.map((row) => (
                      <tr key={row.day}>
                        <td className="py-2 pr-3 font-semibold text-white">{row.day}</td>
                        <td className="py-2 px-2">{row.p1}</td>
                        <td className="py-2 px-2">{row.p2}</td>
                        <td className="py-2 px-2">{row.p3}</td>
                        <td className="py-2 px-2 text-amber-300 font-semibold">LUNCH</td>
                        <td className="py-2 px-2">{row.p4}</td>
                        <td className="py-2 px-2">{row.p5}</td>
                        <td className="py-2 pl-2">{row.p6}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Admin Power Transfer (In Absence) */}
        <section className="bg-white/10 backdrop-blur-xl p-6 rounded-2xl border border-white/15">
          <h2 className="font-bold text-lg mb-2">Admin Power Transfer (In Absence)</h2>
          <p className="text-xs text-slate-300 mb-4">
            Agar koi Admin absent hai, toh Principal uski power kisi dusre Admin ko temporarily transfer kar sakti hain.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
            <div>
              <label className="block text-xs text-slate-300 mb-1">Absent Admin</label>
              <select
                value={absentAdmin}
                onChange={(e) => setAbsentAdmin(e.target.value)}
                className="w-full px-3 py-2 bg-slate-900 border border-white/15 rounded-xl text-xs text-white"
              >
                {["Admin 1", "Admin 2", "Admin 3", "Admin 4"].map((a) => (
                  <option key={a} value={a}>{a}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs text-slate-300 mb-1">Transfer Power To</label>
              <select
                value={delegateAdmin}
                onChange={(e) => setDelegateAdmin(e.target.value)}
                className="w-full px-3 py-2 bg-slate-900 border border-white/15 rounded-xl text-xs text-white"
              >
                {["Admin 1", "Admin 2", "Admin 3", "Admin 4"].map((a) => (
                  <option key={a} value={a}>{a}</option>
                ))}
              </select>
            </div>
            <button
              type="button"
              onClick={() => {
                if (absentAdmin === delegateAdmin) {
                  setTransferMsg("⚠️ Absent Admin aur Target Admin alag hone chahiye!");
                  return;
                }
                if (typeof window !== "undefined") {
                  localStorage.setItem(
                    "demo_admin_power_transfer",
                    JSON.stringify({ from: absentAdmin, to: delegateAdmin })
                  );
                }
                setTransferMsg(`✓ ${absentAdmin} ki power temporarily ${delegateAdmin} ko transfer ho gayi!`);
              }}
              className="py-2 px-4 rounded-xl text-white text-xs font-semibold"
              style={{ backgroundColor: themeConfig.primaryColor }}
            >
              Transfer Power
            </button>
          </div>
          {transferMsg && <p className="mt-3 text-xs text-emerald-300 font-medium">{transferMsg}</p>}
        </section>

        {/* Teacher Leave Approvals */}
        <section className="bg-white/10 backdrop-blur-xl p-6 rounded-2xl border border-white/15">
          <h2 className="font-bold text-lg mb-4">Teacher Leave Approvals</h2>
          <div className="space-y-3">
            {leaves.map((l) => (
              <div
                key={l.id}
                className="flex flex-col md:flex-row md:items-center justify-between p-4 bg-white/5 border border-white/10 rounded-xl gap-3"
              >
                <div>
                  <p className="font-semibold text-sm">{l.teacher}</p>
                  <p className="text-xs text-slate-300">
                    {l.dates} • Reason: {l.reason}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  {l.status === "pending" ? (
                    <>
                      <button
                        onClick={() => handleLeave(l.id, "approved")}
                        className="px-3.5 py-1.5 bg-emerald-500 hover:bg-emerald-600 text-white text-xs rounded-lg font-medium"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => handleLeave(l.id, "rejected")}
                        className="px-3.5 py-1.5 bg-red-500 hover:bg-red-600 text-white text-xs rounded-lg font-medium"
                      >
                        Reject
                      </button>
                    </>
                  ) : (
                    <span className="text-xs font-semibold px-3 py-1 rounded-full bg-white/10 capitalize">
                      {l.status}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
