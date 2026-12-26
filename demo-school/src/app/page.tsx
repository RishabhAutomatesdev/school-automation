import Link from "next/link";
import { themeConfig } from "../config/theme.config";
import { modulesConfig } from "../config/modules.config";
import SchoolGallery from "../components/SchoolGallery";
import HeaderAuthButton from "../components/HeaderAuthButton";

export default function HomePage() {
  return (
    <main
      className="min-h-screen relative overflow-hidden text-white flex flex-col"
      style={{
        backgroundColor: "#0f172a",
        backgroundImage: `radial-gradient(circle at 10% 10%, ${themeConfig.primaryColor}55 0%, transparent 45%), radial-gradient(circle at 90% 85%, ${themeConfig.accentColor}45 0%, transparent 45%), linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)`,
      }}
    >

      {/* Glass Header */}
      <header className="sticky top-0 z-20 backdrop-blur-xl bg-slate-900/60 border-b border-white/10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3.5">
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center font-bold text-base text-white shadow-[0_0_20px_rgba(255,255,255,0.2)] border border-white/20"
              style={{ backgroundColor: themeConfig.primaryColor }}
            >
              {themeConfig.logoText}
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight leading-tight">
                {themeConfig.schoolName}
              </h1>
              <p className="text-xs text-slate-300">{themeConfig.tagline}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/student"
              className="hidden sm:inline-block px-4 py-2 rounded-xl text-sm font-medium text-slate-200 hover:text-white hover:bg-white/10 transition"
            >
              Student Result
            </Link>
            {modulesConfig.auth && <HeaderAuthButton />}
          </div>
        </div>
      </header>

      {/* Hero Section: Logo, School Name, Quote, Address, Contact -> Snapshot */}
      <section className="relative z-10 max-w-6xl mx-auto w-full pt-12 pb-6 px-6 space-y-10">
        <div className="max-w-3xl mx-auto text-center">
          <div
            className="w-20 h-20 mx-auto mb-5 rounded-2xl flex items-center justify-center font-extrabold text-2xl text-white shadow-[0_15px_35px_-5px_rgba(0,0,0,0.5)] border border-white/25"
            style={{ backgroundColor: themeConfig.primaryColor }}
          >
            {themeConfig.logoText}
          </div>
          <h2 className="text-5xl sm:text-6xl font-extrabold tracking-tight leading-tight mb-4">
            {themeConfig.schoolName}
          </h2>
          <p className="text-lg sm:text-xl italic text-sky-200/90 mb-4">
            {themeConfig.quote}
          </p>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-slate-300">
            <span>📍 {themeConfig.address}</span>
            <span>📞 {themeConfig.phone}</span>
          </div>
        </div>

        {/* Live School Snapshot */}
        <div className="bg-white/10 backdrop-blur-2xl rounded-2xl border border-white/20 p-6 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)]">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-300 mb-4">
            Live School Snapshot
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white/5 border border-white/10 rounded-xl p-4">
              <p className="text-2xl font-bold text-white">1,024</p>
              <p className="text-xs text-slate-300 mt-1">Active Students</p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-4">
              <p className="text-2xl font-bold text-emerald-400">94.2%</p>
              <p className="text-xs text-slate-300 mt-1">Today&apos;s Attendance</p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-4">
              <p className="text-2xl font-bold text-amber-300">42</p>
              <p className="text-xs text-slate-300 mt-1">Pending Fee Alerts</p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-4">
              <p className="text-2xl font-bold text-sky-300">30+</p>
              <p className="text-xs text-slate-300 mt-1">Qualified Teachers</p>
            </div>
          </div>
        </div>

        {/* Admission & Brochure Buttons */}
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href="/admission"
            className="px-6 py-3 rounded-xl text-sm font-semibold text-white shadow-lg hover:-translate-y-0.5 transition-all"
            style={{ backgroundColor: themeConfig.primaryColor }}
          >
            Admission Enquiry →
          </Link>
          <a
            href="#brochure"
            className="px-6 py-3 rounded-xl text-sm font-semibold bg-white/10 hover:bg-white/20 border border-white/20 backdrop-blur-md text-white shadow-lg hover:-translate-y-0.5 transition-all"
          >
            Download Brochure ↓
          </a>
          <a
            href="#gallery"
            className="px-6 py-3 rounded-xl text-sm font-semibold bg-white/10 hover:bg-white/20 border border-white/20 backdrop-blur-md text-white shadow-lg hover:-translate-y-0.5 transition-all"
          >
            School Images
          </a>
        </div>
      </section>

      {/* Role Cards */}
      <section className="relative z-10 max-w-6xl mx-auto w-full py-8 px-6 [perspective:1200px]">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {modulesConfig.adminPanel && (
            <div className="bg-slate-800/80 p-6 rounded-2xl border border-white/15 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.5)] hover:-translate-y-2 hover:bg-white/15 transition-all duration-300 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-lg bg-blue-500/20 border border-blue-400/30 flex items-center justify-center mb-4 text-blue-300">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z" />
                  </svg>
                </div>
                <h3 className="font-semibold text-lg text-white mb-1.5">Principal &amp; Admin</h3>
                <p className="text-sm text-slate-300 leading-relaxed mb-6">
                  School overview, bulk WhatsApp fee reminders, aur teacher leave approvals.
                </p>
              </div>
              <Link
                href="/login?role=admin"
                className="inline-flex items-center justify-center text-sm font-semibold text-white px-4 py-2.5 rounded-xl shadow-lg hover:-translate-y-0.5 active:translate-y-0.5 transition-all"
                style={{ backgroundColor: themeConfig.primaryColor }}
              >
                Admin Login
              </Link>
            </div>
          )}

          {modulesConfig.teacherPanel && (
            <div className="bg-slate-800/80 p-6 rounded-2xl border border-white/15 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.5)] hover:-translate-y-2 hover:bg-white/15 transition-all duration-300 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-lg bg-teal-500/20 border border-teal-400/30 flex items-center justify-center mb-4 text-teal-300">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="font-semibold text-lg text-white mb-1.5">Teacher Panel</h3>
                <p className="text-sm text-slate-300 leading-relaxed mb-6">
                  Daily attendance (Present/Absent/Late), absent alerts, aur leave apply.
                </p>
              </div>
              <Link
                href="/login?role=teacher"
                className="inline-flex items-center justify-center text-sm font-semibold text-white px-4 py-2.5 rounded-xl shadow-lg hover:-translate-y-0.5 active:translate-y-0.5 transition-all"
                style={{ backgroundColor: themeConfig.accentColor }}
              >
                Teacher Login
              </Link>
            </div>
          )}

          {modulesConfig.studentPortal && (
            <div className="bg-slate-800/80 p-6 rounded-2xl border border-white/15 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.5)] hover:-translate-y-2 hover:bg-white/15 transition-all duration-300 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-lg bg-indigo-500/20 border border-indigo-400/30 flex items-center justify-center mb-4 text-indigo-300">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                  </svg>
                </div>
                <h3 className="font-semibold text-lg text-white mb-1.5">Student &amp; Parent</h3>
                <p className="text-sm text-slate-300 leading-relaxed mb-6">
                  Roll Number + DOB se quick login karke Result, Attendance, aur Notes dekhein.
                </p>
              </div>
              <Link
                href="/student"
                className="inline-flex items-center justify-center text-sm font-semibold text-white px-4 py-2.5 rounded-xl shadow-lg hover:-translate-y-0.5 active:translate-y-0.5 transition-all"
                style={{ backgroundColor: themeConfig.primaryColor }}
              >
                Student Portal
              </Link>
            </div>
          )}
        </div>
      </section>

      <SchoolGallery />

      {/* Leadership Section: Owner, Principal, Vice Principal */}
      <section className="relative z-10 max-w-6xl mx-auto w-full py-10 px-6">
        <h3 className="text-xl font-bold text-white mb-6">Our Leadership</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              role: "Chairman / Owner",
              name: "Shri R. K. Sharma",
              quote:
                "Humara lakshya har bache ko modern technology aur sanskaron ke saath best shiksha dena hai.",
              img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80",
            },
            {
              role: "Principal",
              name: "Dr. Meera Nair",
              quote:
                "Discipline, curiosity, aur regular parent-teacher coordination hi har student ki safalta ki kunji hai.",
              img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80",
            },
            {
              role: "Vice Principal",
              name: "Prof. Amitabh Verma",
              quote:
                "Hum har class mein practical learning aur digital tracking par dhyan dete hain taaki koi bacha peeche na rahe.",
              img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
            },
          ].map((leader) => (
            <div
              key={leader.role}
              className="bg-slate-800/80 p-6 rounded-2xl border border-white/15 shadow-lg flex flex-col items-center text-center"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={leader.img}
                alt={leader.name}
                className="w-20 h-20 rounded-full object-cover border-2 border-white/25 mb-4 shadow-md"
              />
              <span className="text-[11px] font-semibold uppercase tracking-wider text-sky-300">
                {leader.role}
              </span>
              <h4 className="font-bold text-base text-white mt-0.5 mb-2">{leader.name}</h4>
              <p className="text-xs text-slate-300 leading-relaxed">&ldquo;{leader.quote}&rdquo;</p>
            </div>
          ))}
        </div>
      </section>

      {/* Public Footer */}
      <footer className="relative z-10 border-t border-white/10 bg-slate-900/80 backdrop-blur-md mt-8">
        <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-1 sm:grid-cols-3 gap-8 text-sm">
          <div>
            <h4 className="font-bold text-white text-base mb-2">{themeConfig.schoolName}</h4>
            <p className="text-xs text-slate-400 leading-relaxed mb-2">{themeConfig.address}</p>
            <p className="text-xs text-slate-400">📞 {themeConfig.phone}</p>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-3">Quick Links</h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li>
                <Link href="/" className="hover:text-white transition">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/admission" className="hover:text-white transition">
                  Admission Enquiry
                </Link>
              </li>
              <li>
                <Link href="/student" className="hover:text-white transition">
                  Student Result Portal
                </Link>
              </li>
              <li>
                <a href="#gallery" className="hover:text-white transition">
                  School Gallery
                </a>
              </li>
              <li>
                <Link href="/career" className="hover:text-white transition">
                  Career / Apply for Job
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-3">Public Downloads &amp; Notices</h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li>
                <a href="#brochure" className="hover:text-white transition">
                  Download School Brochure
                </a>
              </li>
              <li>
                <Link href="/student" className="hover:text-white transition">
                  Download Exam Date Sheet
                </Link>
              </li>
              <li>
                <Link href="/student" className="hover:text-white transition">
                  Download Class Time Table
                </Link>
              </li>
              <li>
                <Link href="/student" className="hover:text-white transition">
                  Notice Board (Exam / Event / Holiday)
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 py-4 text-center text-xs text-slate-500">
          © 2026 {themeConfig.schoolName}. All rights reserved.
        </div>
      </footer>
    </main>
  );
}
