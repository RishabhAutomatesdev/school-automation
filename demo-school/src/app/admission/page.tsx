"use client";

import { useState } from "react";
import Link from "next/link";
import { themeConfig } from "../../config/theme.config";
import { SCHOOL_CLASSES } from "../../config/classes.config";

export default function AdmissionEnquiryPage() {
  const [studentName, setStudentName] = useState("");
  const [gender, setGender] = useState<"Boy" | "Girl">("Boy");
  const [parentName, setParentName] = useState("");
  const [dob, setDob] = useState("");
  const [phone, setPhone] = useState("");
  const [className, setClassName] = useState("Class 1");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (typeof window !== "undefined") {
      const existing = JSON.parse(localStorage.getItem("demo_admissions") || "[]");
      localStorage.setItem(
        "demo_admissions",
        JSON.stringify([
          { id: String(Date.now()), studentName, gender, parentName, dob, phone, className },
          ...existing,
        ])
      );
    }
    setSubmitted(true);
  };

  return (
    <main className="min-h-screen relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white flex flex-col">
      <header className="sticky top-0 z-20 backdrop-blur-xl bg-slate-900/60 border-b border-white/10">
        <div className="max-w-4xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="font-bold text-lg">{themeConfig.schoolName} — Admission Enquiry</h1>
          <Link href="/" className="text-sm text-slate-300 hover:text-white transition">
            ← Home
          </Link>
        </div>
      </header>

      <div className="relative z-10 max-w-xl mx-auto w-full p-6 flex-1 flex items-center">
        <div className="w-full bg-slate-800/80 p-7 rounded-2xl border border-white/15 shadow-2xl">
          {submitted ? (
            <div className="text-center space-y-4 py-6">
              <div className="w-12 h-12 mx-auto rounded-full bg-emerald-500/20 text-emerald-300 flex items-center justify-center text-xl font-bold">
                ✓
              </div>
              <h2 className="text-xl font-bold">Admission Enquiry Submitted!</h2>
              <p className="text-sm text-slate-300">
                Dhanyawad <b>{parentName}</b>! Humari team jald hi aapke number{" "}
                <b>{phone}</b> par sampark karegi.
              </p>
              <button
                onClick={() => {
                  setSubmitted(false);
                  setStudentName("");
                  setParentName("");
                  setDob("");
                  setPhone("");
                }}
                className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white"
                style={{ backgroundColor: themeConfig.primaryColor }}
              >
                Submit Another Enquiry
              </button>
            </div>
          ) : (
            <>
              <h2 className="text-xl font-bold mb-1">Admission Enquiry Form</h2>
              <p className="text-xs text-slate-300 mb-5">
                Bina login ke seedha details bharein — school team aapko call/WhatsApp karegi.
              </p>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Student Name
                  </label>
                  <input
                    type="text"
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    placeholder="e.g. Aarav Sharma"
                    className="w-full px-3.5 py-2.5 bg-white/10 border border-white/15 rounded-xl text-sm text-white placeholder-slate-400"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Gender
                  </label>
                  <div className="flex gap-2">
                    {(["Boy", "Girl"] as const).map((g) => (
                      <button
                        key={g}
                        type="button"
                        onClick={() => setGender(g)}
                        className={`flex-1 py-2 rounded-xl text-sm font-medium border transition ${
                          gender === g
                            ? "text-white border-transparent shadow-md"
                            : "bg-white/10 text-slate-300 border-white/15 hover:bg-white/20"
                        }`}
                        style={gender === g ? { backgroundColor: themeConfig.primaryColor } : {}}
                      >
                        {g}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Parent Name
                  </label>
                  <input
                    type="text"
                    value={parentName}
                    onChange={(e) => setParentName(e.target.value)}
                    placeholder="e.g. Rajesh Sharma"
                    className="w-full px-3.5 py-2.5 bg-white/10 border border-white/15 rounded-xl text-sm text-white placeholder-slate-400"
                    required
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      Date of Birth (DOB)
                    </label>
                    <input
                      type="date"
                      value={dob}
                      onChange={(e) => setDob(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-white/10 border border-white/15 rounded-xl text-sm text-white"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      Class
                    </label>
                    <select
                      value={className}
                      onChange={(e) => setClassName(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-slate-900 border border-white/15 rounded-xl text-sm text-white"
                    >
                      {SCHOOL_CLASSES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Phone Number (WhatsApp)
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. 9876543210"
                    className="w-full px-3.5 py-2.5 bg-white/10 border border-white/15 rounded-xl text-sm text-white placeholder-slate-400"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl text-white font-semibold text-sm shadow-lg hover:-translate-y-0.5 transition-all"
                  style={{ backgroundColor: themeConfig.primaryColor }}
                >
                  Submit Enquiry
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </main>
  );
}
