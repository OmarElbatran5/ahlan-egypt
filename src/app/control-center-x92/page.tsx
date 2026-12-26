"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ShieldCheck, LogOut, Lock } from "lucide-react";
import AdminDashboardView from "./AdminDashboardView";

const ADMIN_SESSION_KEY = "ahlanegypt_admin_verified";
const ADMIN_EMAIL = "admin@ahlanegypt.local";
const ADMIN_PASSCODE = "ahlan-admin-2026";

export default function ControlCenterPage() {
  const [isVerified, setIsVerified] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [passcode, setPasscode] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = window.sessionStorage.getItem(ADMIN_SESSION_KEY);
      if (saved === "1") {
        setIsVerified(true);
      }
    } catch {
      // Ignore storage errors in restricted contexts
    } finally {
      setHydrated(true);
    }
  }, []);

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode.trim() === ADMIN_PASSCODE) {
      setAuthError(null);
      setIsVerified(true);
      try {
        window.sessionStorage.setItem(ADMIN_SESSION_KEY, "1");
      } catch {
        // Ignore storage errors
      }
    } else {
      setAuthError("Invalid admin passcode.");
    }
  };

  const handleSignOut = () => {
    setIsVerified(false);
    setPasscode("");
    try {
      window.sessionStorage.removeItem(ADMIN_SESSION_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  if (!hydrated) {
    return (
      <div className="min-h-screen bg-[#120d08] flex items-center justify-center text-sm text-amber-200/70">
        Loading Control Center...
      </div>
    );
  }

  if (!isVerified) {
    return (
      <div className="min-h-screen bg-[#120d08] text-amber-50 flex items-center justify-center px-4">
        <form
          onSubmit={handleUnlock}
          className="w-full max-w-md rounded-3xl border border-[#D99B26]/35 bg-[#181109]/95 p-7 shadow-2xl space-y-5"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#D99B26]/40 bg-[#120c06] text-[#F5D076]">
              <Lock className="h-5 w-5" />
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-[#F5D076]">
                AhlanEgypt Admin
              </p>
              <h1 className="font-serif text-2xl font-bold text-white">
                Control Center Access
              </h1>
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="admin-passcode"
              className="block text-xs font-medium text-amber-100/80"
            >
              Passcode
            </label>
            <input
              id="admin-passcode"
              type="password"
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              placeholder="Enter admin passcode"
              className="w-full rounded-xl border border-[#D99B26]/30 bg-[#120c06] px-3.5 py-2.5 text-sm text-white placeholder:text-amber-100/35 focus:border-[#F5D076] focus:outline-none"
            />
          </div>

          {authError && (
            <p className="text-xs text-rose-400">{authError}</p>
          )}

          <button
            type="submit"
            className="w-full rounded-xl bg-gradient-to-r from-[#F5D076] to-[#D99B26] py-3 text-sm font-bold text-slate-950 hover:brightness-105 transition cursor-pointer"
          >
            Unlock Dashboard
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#120d08] text-amber-50">
      {/* Top Admin Bar */}
      <div className="border-b border-[#D99B26]/20 bg-[#140e08]/95">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="font-serif text-lg font-bold text-[#F5D076] hover:opacity-90 transition"
            >
              AhlanEgypt
            </Link>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/40 bg-emerald-950/50 px-3 py-1 text-xs font-medium text-emerald-300">
              <ShieldCheck className="h-3.5 w-3.5" />
              Verified Admin: {ADMIN_EMAIL}
            </span>
          </div>

          <button
            type="button"
            onClick={handleSignOut}
            className="inline-flex items-center gap-1.5 rounded-xl border border-rose-500/35 bg-rose-950/40 px-3.5 py-1.5 text-xs font-semibold text-rose-200 hover:bg-rose-900/50 transition cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign Out
          </button>
        </div>
      </div>

      <AdminDashboardView />
    </div>
  );
}