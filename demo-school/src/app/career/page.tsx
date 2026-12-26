"use client";

import { useState } from "react";
import Link from "next/link";
import { themeConfig } from "../../config/theme.config";

export default function CareerPage() {
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [phone, setPhone] = useState("");
  const [position, setPosition] = useState("");
  const [qualification, setQualification] = useState("Graduation");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (typeof window !== "undefined") {
      const existing = JSON.parse(localStorage.getItem("demo_careers") || "[]");
      localStorage.setItem(
        "demo_careers",
        JSON.stringify([
          { id: String(Date.now()), name, city, phone, position, qualification },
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
          <h1 className="font-bold text-lg">{themeConfig.schoolName} — Careers</h1>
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
              <h2 className="text-xl font-bold">Application Submitted!</h2>
              <p className="text-sm text-slate-300">
                Dhanyawad <b>{name}</b>! Aapki application (<b>{position}</b>) submit ho gayi hai.{" "}
                <span className="text-emerald-300 font-medium">
                  Hamari team aapse jaldi hi contact karegi.
                </span>
              </p>
              <button
                onClick={() => {
                  setSubmitted(false);
                  setName("");
                  setCity("");
                  setPhone("");
                  setPosition("");
                }}
                className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white"
                style={{ backgroundColor: themeConfig.primaryColor }}
              >
                Apply for Another Position
              </button>
            </div>
          ) : (
            <>
              <h2 className="text-xl font-bold mb-1">Join Our Team (Career)</h2>
              <p className="text-xs text-slate-300 mb-5">
                Teaching ya non-teaching position ke liye neeche apni details bharein.
              </p>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Priya Sharma"
                    className="w-full px-3.5 py-2.5 bg-white/10 border border-white/15 rounded-xl text-sm text-white placeholder-slate-400"
                    required
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      City
                    </label>
                    <input
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="e.g. New Delhi"
                      className="w-full px-3.5 py-2.5 bg-white/10 border border-white/15 rounded-xl text-sm text-white placeholder-slate-400"
                      required
                    />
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
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Highest Qualification
                  </label>
                  <select
                    value={qualification}
                    onChange={(e) => setQualification(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-900 border border-white/15 rounded-xl text-sm text-white"
                  >
                    <option value="PG">PG (Post Graduation)</option>
                    <option value="Graduation">Graduation</option>
                    <option value="Diploma">Diploma</option>
                    <option value="12th">12th</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Position(s) Applying For
                  </label>
                  <textarea
                    value={position}
                    onChange={(e) => setPosition(e.target.value)}
                    placeholder="e.g. Maths Teacher, Pre-Primary Teacher, Office Admin..."
                    className="w-full px-3.5 py-2.5 bg-white/10 border border-white/15 rounded-xl text-sm text-white placeholder-slate-400"
                    rows={3}
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl text-white font-semibold text-sm shadow-lg hover:-translate-y-0.5 transition-all"
                  style={{ backgroundColor: themeConfig.primaryColor }}
                >
                  Submit Application
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </main>
  );
}
