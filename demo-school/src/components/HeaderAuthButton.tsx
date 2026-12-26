"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { themeConfig } from "../config/theme.config";

export default function HeaderAuthButton() {
  const [role, setRole] = useState<string | null>(null);

  useEffect(() => {
    setRole(localStorage.getItem("demo_logged_in_role"));
  }, []);

  if (!role) {
    return (
      <Link
        href="/login"
        className="px-4 py-2 rounded-xl text-sm font-semibold text-white shadow-lg hover:-translate-y-0.5 transition-all border border-white/20"
        style={{ backgroundColor: themeConfig.primaryColor }}
      >
        Staff Login
      </Link>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <Link
        href={`/${role}`}
        className="px-4 py-2 rounded-xl text-sm font-semibold text-white shadow-lg hover:-translate-y-0.5 transition-all border border-white/20 capitalize"
        style={{ backgroundColor: themeConfig.accentColor }}
      >
        {role} Panel
      </Link>
      <button
        onClick={() => {
          localStorage.removeItem("demo_logged_in_role");
          setRole(null);
        }}
        className="px-3 py-2 rounded-xl text-xs font-semibold bg-red-500/20 hover:bg-red-500/30 border border-red-400/30 text-red-300 transition"
      >
        Logout
      </button>
    </div>
  );
}
