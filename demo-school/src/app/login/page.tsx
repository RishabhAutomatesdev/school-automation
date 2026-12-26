"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { themeConfig } from "../../config/theme.config";

export default function LoginPage() {
  const router = useRouter();
  const [role, setRole] = useState<"principal" | "admin" | "teacher">("principal");
  const [email, setEmail] = useState("principal@sunrise.edu");
  const [password, setPassword] = useState("demo1234");
  const [loginError, setLoginError] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const r = params.get("role");
    if (r === "teacher") {
      setRole("teacher");
      setEmail("teacher@sunrise.edu");
    } else if (r === "admin") {
      setRole("admin");
      setEmail("admin@sunrise.edu");
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    if (role === "teacher" && typeof window !== "undefined") {
      const restricted: string[] = JSON.parse(
        localStorage.getItem("demo_restricted_teachers") || "[]"
      );
      if (restricted.includes("Neha Gupta")) {
        setLoginError("⚠️ Access Restricted: Principal ne aapka login temporarily restrict kar diya hai.");
        return;
      }
    }
    if (typeof window !== "undefined") {
      localStorage.setItem("demo_logged_in_role", role);
    }
    if (role === "principal") router.push("/principal");
    else if (role === "admin") router.push("/admin");
    else router.push("/teacher");
  };

  return (
    <main className="min-h-screen relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white flex flex-col items-center justify-center p-6">
      <div
        className="pointer-events-none absolute -top-32 -left-32 w-[450px] h-[450px] rounded-full opacity-35 blur-[120px]"
        style={{ backgroundColor: themeConfig.primaryColor }}
      />
      <div
        className="pointer-events-none absolute bottom-0 -right-32 w-[400px] h-[400px] rounded-full opacity-30 blur-[120px]"
        style={{ backgroundColor: themeConfig.accentColor }}
      />

      <div className="relative z-10 w-full max-w-md bg-white/10 backdrop-blur-2xl rounded-2xl border border-white/20 p-8 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.55)]">
        <div className="flex items-center gap-3.5 mb-6">
          <div
            className="w-11 h-11 rounded-xl flex items-center justify-center font-bold text-base text-white shadow-lg border border-white/20"
            style={{ backgroundColor: themeConfig.primaryColor }}
          >
            {themeConfig.logoText}
          </div>
          <div>
            <h1 className="font-bold text-lg text-white leading-tight">
              {themeConfig.schoolName}
            </h1>
            <p className="text-xs text-slate-300">Staff Login (Demo Mode)</p>
          </div>
        </div>

        <div className="flex gap-1.5 mb-5 p-1 rounded-xl bg-white/5 border border-white/10">
          {loginError && <p className="text-xs text-red-400 font-medium">{loginError}</p>}
          <button
            type="button"
            onClick={() => {
              setRole("principal");
              setEmail("principal@sunrise.edu");
            }}
            className={`flex-1 py-2 text-xs sm:text-sm font-medium rounded-lg transition-all ${
              role === "principal" ? "text-white shadow-md" : "text-slate-300 hover:text-white"
            }`}
            style={role === "principal" ? { backgroundColor: themeConfig.primaryColor } : {}}
          >
            Principal
          </button>
          {loginError && <p className="text-xs text-red-400 font-medium">{loginError}</p>}
          <button
            type="button"
            onClick={() => {
              setRole("admin");
              setEmail("admin@sunrise.edu");
            }}
            className={`flex-1 py-2 text-xs sm:text-sm font-medium rounded-lg transition-all ${
              role === "admin" ? "text-white shadow-md" : "text-slate-300 hover:text-white"
            }`}
            style={role === "admin" ? { backgroundColor: themeConfig.primaryColor } : {}}
          >
            Admin
          </button>
          {loginError && <p className="text-xs text-red-400 font-medium">{loginError}</p>}
          <button
            type="button"
            onClick={() => {
              setRole("teacher");
              setEmail("teacher@sunrise.edu");
            }}
            className={`flex-1 py-2 text-xs sm:text-sm font-medium rounded-lg transition-all ${
              role === "teacher" ? "text-white shadow-md" : "text-slate-300 hover:text-white"
            }`}
            style={role === "teacher" ? { backgroundColor: themeConfig.accentColor } : {}}
          >
            Teacher
          </button>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-white/10 border border-white/15 rounded-xl text-sm text-white placeholder-slate-400 focus:outline-none focus:border-white/40"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-white/10 border border-white/15 rounded-xl text-sm text-white placeholder-slate-400 focus:outline-none focus:border-white/40"
              required
            />
          </div>
          {loginError && <p className="text-xs text-red-400 font-medium">{loginError}</p>}
          <button
            type="submit"
            className="w-full py-3 rounded-xl text-white font-semibold text-sm shadow-[0_5px_0_rgba(0,0,0,0.3)] hover:-translate-y-0.5 active:translate-y-0.5 transition-all"
            style={{
              backgroundColor:
                role === "admin" ? themeConfig.primaryColor : themeConfig.accentColor,
            }}
          >
            Login as{" "}
            {role === "principal" ? "Principal" : role === "admin" ? "Admin" : "Teacher"}
          </button>
        </form>

        <div className="mt-6 pt-4 border-t border-white/10 flex justify-between text-xs text-slate-300">
          <Link href="/" className="hover:text-white transition">
            ← Back to Home
          </Link>
          <Link href="/student" className="hover:text-white transition">
            Student Result Login →
          </Link>
        </div>
      </div>
    </main>
  );
}
