"use client";

import { useState } from "react";
import Link from "next/link";
import { themeConfig } from "../../config/theme.config";

const DEMO_STUDENT = {
  rollNo: "101",
  dob: "2012-05-14",
  name: "Aarav Sharma",
  className: "Class 8-A",
  attendance: "92% (Present: 110 / 120 days)",
  results: [
    { subject: "Mathematics", marks: 88, max: 100 },
    { subject: "Science", marks: 84, max: 100 },
    { subject: "English", marks: 91, max: 100 },
    { subject: "Social Studies", marks: 79, max: 100 },
  ],
  notes: [
    { title: "Chapter 4: Quadratic Equations (PDF)", date: "24 Dec 2026" },
    { title: "Science Mid-Term Revision Notes", date: "22 Dec 2026" },
  ],
  notices: [
    { type: "Exam", title: "Half-Yearly Exam Date Sheet (Jan 2027)", date: "26 Dec 2026" },
    { type: "Event", title: "Annual Science Exhibition — 10 Jan", date: "24 Dec 2026" },
    { type: "Holiday", title: "Winter Vacation: 1 Jan – 5 Jan", date: "20 Dec 2026" },
  ],
};

export default function StudentPortalPage() {
  const [rollNo, setRollNo] = useState("101");
  const [dob, setDob] = useState("2012-05-14");
  const [loggedIn, setLoggedIn] = useState(false);
  const [error, setError] = useState("");
  const [ptm] = useState<{ date: string; time: string }>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("demo_ptm");
      if (saved) return JSON.parse(saved);
    }
    return { date: "2027-01-06", time: "10:00 AM – 01:00 PM" };
  });

  const getStudentResults = () => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("demo_student_marks");
      if (saved) {
        try {
          const list = JSON.parse(saved) as {
            rollNo: string;
            maths: number;
            physics: number;
            science: number;
            english: number;
          }[];
          const found = list.find((s) => s.rollNo === rollNo);
          if (found) {
            return [
              { subject: "Mathematics", marks: found.maths, max: 100 },
              { subject: "Physics", marks: found.physics, max: 100 },
              { subject: "Science", marks: found.science, max: 100 },
              { subject: "English", marks: found.english, max: 100 },
            ];
          }
        } catch {
          // ignore
        }
      }
    }
    return DEMO_STUDENT.results;
  };
  const activeResults = getStudentResults();

  const handleDownload = (filename: string, content: string) => {
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (rollNo === DEMO_STUDENT.rollNo && dob === DEMO_STUDENT.dob) {
      setError("");
      setLoggedIn(true);
    } else {
      setError("Invalid Roll No or DOB. Demo: Roll No 101, DOB 2012-05-14");
    }
  };

  return (
    <main className="min-h-screen relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      <div
        className="pointer-events-none absolute -top-32 -left-32 w-[450px] h-[450px] rounded-full opacity-35 blur-[120px]"
        style={{ backgroundColor: themeConfig.primaryColor }}
      />
      <div
        className="pointer-events-none absolute bottom-0 -right-32 w-[400px] h-[400px] rounded-full opacity-30 blur-[120px]"
        style={{ backgroundColor: themeConfig.accentColor }}
      />

      <header className="sticky top-0 z-20 backdrop-blur-xl bg-slate-900/60 border-b border-white/10">
        <div className="max-w-4xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="font-bold text-lg">{themeConfig.schoolName} — Student Portal</h1>
          <Link href="/" className="text-sm text-slate-300 hover:text-white transition">
            ← Home
          </Link>
        </div>
      </header>

      <div className="relative z-10 max-w-4xl mx-auto p-6">
        {!loggedIn ? (
          <div className="max-w-md mx-auto bg-white/10 backdrop-blur-2xl p-7 rounded-2xl border border-white/20 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.55)] mt-8">
            <h2 className="text-xl font-bold mb-1">Quick Result &amp; Notes Login</h2>
            <p className="text-xs text-slate-300 mb-5">
              Demo: Roll No <b className="text-white">101</b> | DOB{" "}
              <b className="text-white">2012-05-14</b>
            </p>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  Roll Number
                </label>
                <input
                  type="text"
                  value={rollNo}
                  onChange={(e) => setRollNo(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-white/10 border border-white/15 rounded-xl text-sm text-white focus:outline-none focus:border-white/40"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  Date of Birth
                </label>
                <input
                  type="date"
                  value={dob}
                  onChange={(e) => setDob(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-white/10 border border-white/15 rounded-xl text-sm text-white focus:outline-none focus:border-white/40"
                  required
                />
              </div>
              {error && <p className="text-xs text-red-400">{error}</p>}
              <button
                type="submit"
                className="w-full py-3 rounded-xl text-white font-semibold text-sm shadow-[0_5px_0_rgba(0,0,0,0.3)] hover:-translate-y-0.5 active:translate-y-0.5 transition-all"
                style={{ backgroundColor: themeConfig.primaryColor }}
              >
                View Result &amp; Portal
              </button>
            </form>
          </div>
        ) : (
          <div className="space-y-6 mt-4">
            <div className="bg-white/10 backdrop-blur-xl p-6 rounded-2xl border border-white/15 shadow-lg flex flex-wrap justify-between items-center gap-4">
              <div>
                <h2 className="text-xl font-bold">{DEMO_STUDENT.name}</h2>
                <p className="text-sm text-slate-300">
                  {DEMO_STUDENT.className} • Roll No: {DEMO_STUDENT.rollNo}
                </p>
                <p className="text-xs text-emerald-300 mt-1.5 font-medium">
                  Attendance: {DEMO_STUDENT.attendance}
                </p>
                <p className="text-xs text-sky-300 mt-1">
                  Class Teacher: <b>Neha Gupta</b> (Mathematics, Physics) • Wing Incharge:{" "}
                  <b>Neha Gupta</b>
                </p>
              </div>
              <button
                onClick={() => setLoggedIn(false)}
                className="text-xs px-3.5 py-2 bg-white/10 hover:bg-white/20 border border-white/20 rounded-xl transition"
              >
                Logout
              </button>
            </div>

            <div className="bg-white/10 backdrop-blur-xl p-6 rounded-2xl border border-white/15 shadow-lg">
              <h3 className="font-semibold text-lg mb-4">Mid-Term Result</h3>
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="border-b border-white/10 text-slate-300">
                    <th className="py-2.5">Subject</th>
                    <th className="py-2.5">Marks</th>
                    <th className="py-2.5">Max Marks</th>
                  </tr>
                </thead>
                <tbody>
                  {activeResults.map((r) => (
                    <tr key={r.subject} className="border-b border-white/5 last:border-0">
                      <td className="py-2.5 font-medium">{r.subject}</td>
                      <td className="py-2.5 text-emerald-300 font-semibold">{r.marks}</td>
                      <td className="py-2.5 text-slate-300">{r.max}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="border-t border-white/20 font-bold text-white">
                    <td className="pt-3">Total</td>
                    <td className="pt-3 text-emerald-300">
                      {activeResults.reduce((sum, r) => sum + r.marks, 0)} (
                      {(
                        (activeResults.reduce((sum, r) => sum + r.marks, 0) /
                          activeResults.reduce((sum, r) => sum + r.max, 0)) *
                        100
                      ).toFixed(1)}
                      %)
                    </td>
                    <td className="pt-3 text-slate-300">
                      {activeResults.reduce((sum, r) => sum + r.max, 0)}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>

            <div className="bg-white/10 backdrop-blur-xl p-5 rounded-2xl border border-emerald-400/30 shadow-lg flex flex-wrap justify-between items-center gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
                  Upcoming PTM (Parent-Teacher Meeting)
                </p>
                <p className="text-base font-bold mt-1">
                  Date: {ptm.date} • Time: {ptm.time}
                </p>
              </div>
              <span className="text-xs px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                Scheduled by Class Teacher
              </span>
            </div>

            <div className="bg-white/10 backdrop-blur-xl p-6 rounded-2xl border border-white/15 shadow-lg">
              <h3 className="font-semibold text-lg mb-4">Notice Board</h3>
              <ul className="space-y-2.5 text-sm">
                {DEMO_STUDENT.notices.map((n) => (
                  <li
                    key={n.title}
                    className="flex justify-between items-center p-3.5 bg-white/5 border border-white/10 rounded-xl"
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                          n.type === "Exam"
                            ? "bg-blue-500/20 text-blue-300"
                            : n.type === "Event"
                            ? "bg-purple-500/20 text-purple-300"
                            : "bg-amber-500/20 text-amber-300"
                        }`}
                      >
                        {n.type}
                      </span>
                      <span>{n.title}</span>
                    </div>
                    <span className="text-xs text-slate-400">{n.date}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white/10 backdrop-blur-xl p-6 rounded-2xl border border-white/15 shadow-lg">
              <h3 className="font-semibold text-lg mb-4">Downloads (Time Table, Date Sheet &amp; Result)</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
                <button
                  onClick={() =>
                    handleDownload(
                      "Class-8A-TimeTable.txt",
                      "Sunrise Public School - Class 8-A Time Table\n09:00 AM: Maths\n10:30 AM: Science\n12:15 PM: English"
                    )
                  }
                  className="p-3.5 bg-white/5 hover:bg-white/15 border border-white/15 rounded-xl text-left transition"
                >
                  <p className="font-semibold text-white">Time Table</p>
                  <p className="text-xs text-sky-300 mt-1">Download ↓</p>
                </button>
                <button
                  onClick={() =>
                    handleDownload(
                      "Half-Yearly-DateSheet.txt",
                      "Sunrise Public School - Half-Yearly Date Sheet\n10 Jan: Maths\n12 Jan: Science\n15 Jan: English"
                    )
                  }
                  className="p-3.5 bg-white/5 hover:bg-white/15 border border-white/15 rounded-xl text-left transition"
                >
                  <p className="font-semibold text-white">Exam Date Sheet</p>
                  <p className="text-xs text-sky-300 mt-1">Download ↓</p>
                </button>
                <button
                  onClick={() =>
                    handleDownload(
                      "Result-101-Aarav.txt",
                      "Sunrise Public School - Result\nName: Aarav Sharma (Roll No 101)\nMaths: 88/100\nScience: 84/100\nEnglish: 91/100"
                    )
                  }
                  className="p-3.5 bg-white/5 hover:bg-white/15 border border-white/15 rounded-xl text-left transition"
                >
                  <p className="font-semibold text-white">Mid-Term Result</p>
                  <p className="text-xs text-sky-300 mt-1">Download ↓</p>
                </button>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-xl p-6 rounded-2xl border border-white/15 shadow-lg">
              <h3 className="font-semibold text-lg mb-4">Class Notes</h3>
              <ul className="space-y-2.5 text-sm">
                {DEMO_STUDENT.notes.map((n) => (
                  <li
                    key={n.title}
                    className="flex justify-between items-center p-3.5 bg-white/5 border border-white/10 rounded-xl"
                  >
                    <span>{n.title}</span>
                    <span className="text-xs text-slate-400">{n.date}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
