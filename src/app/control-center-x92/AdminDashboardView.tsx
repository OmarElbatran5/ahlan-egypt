"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  Search,
  RefreshCw,
  Trash2,
  CheckCircle2,
  XCircle,
  Clock,
  Smartphone,
  Monitor,
  Users,
  DollarSign,
  Calendar,
  ExternalLink,
  Mail,
  Phone,
} from "lucide-react";
import {
  subscribeToBookings,
  updateBookingStatusInFirestore,
  deleteBookingFromFirestore,
  type BookingStatus,
  type FirestoreBookingRecord,
} from "../../lib/bookingsFirestore";

type StatusFilter = "all" | BookingStatus;

const STATUS_BADGE: Record<
  BookingStatus,
  { label: string; className: string }
> = {
  booked: {
    label: "Booked",
    className: "border-emerald-500/40 bg-emerald-950/60 text-emerald-300",
  },
  modified: {
    label: "Modified",
    className: "border-amber-500/40 bg-amber-950/60 text-amber-300",
  },
  cancelled: {
    label: "Cancelled",
    className: "border-rose-500/40 bg-rose-950/60 text-rose-300",
  },
};

export default function AdminDashboardView() {
  const [bookings, setBookings] = useState<FirestoreBookingRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [busyId, setBusyId] = useState<string | null>(null);
  const [listenerEpoch, setListenerEpoch] = useState(0);

  const unsubscribeRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    let active = true;
    setIsLoading(true);
    setError(null);

    const timeout = setTimeout(() => {
      if (!active) return;
      setIsLoading(false);
      setError((prev) =>
        prev ??
        "Firestore connection timed out. Check your Firebase config, database rules, and network."
      );
    }, 10000);

    const unsubscribe = subscribeToBookings(
      (rows) => {
        if (!active) return;
        clearTimeout(timeout);
        setBookings(rows);
        setError(null);
        setIsLoading(false);
      },
      (err) => {
        if (!active) return;
        clearTimeout(timeout);
        console.error("Admin bookings listener error:", err);
        setError(
          err?.message ||
            "Failed to load live bookings from Firestore. Check your Firebase config and rules."
        );
        setIsLoading(false);
      }
    );

    unsubscribeRef.current = unsubscribe;

    return () => {
      active = false;
      clearTimeout(timeout);
      unsubscribe();
      unsubscribeRef.current = null;
    };
  }, [listenerEpoch]);

  const handleReconnect = () => {
    unsubscribeRef.current?.();
    setListenerEpoch((n) => n + 1);
  };

  const filteredBookings = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return bookings.filter((b) => {
      if (statusFilter !== "all" && b.status !== statusFilter) return false;
      if (!q) return true;
      return (
        b.reference.toLowerCase().includes(q) ||
        b.customerName.toLowerCase().includes(q) ||
        b.customerEmail.toLowerCase().includes(q) ||
        b.customerPhone.toLowerCase().includes(q) ||
        b.tourTitle.toLowerCase().includes(q) ||
        b.region.toLowerCase().includes(q)
      );
    });
  }, [bookings, searchQuery, statusFilter]);

  const stats = useMemo(() => {
    const active = bookings.filter((b) => b.status !== "cancelled");
    const totalRevenue = active.reduce((sum, b) => sum + (b.totalPrice || 0), 0);
    const totalGuests = active.reduce((sum, b) => sum + (b.guests || 0), 0);
    const mobileCount = bookings.filter((b) => b.source === "mobile").length;
    return {
      totalCount: bookings.length,
      activeCount: active.length,
      totalRevenue,
      totalGuests,
      mobileCount,
    };
  }, [bookings]);

  const handleStatusChange = async (id: string, status: BookingStatus) => {
    setBusyId(id);
    setError(null);
    try {
      await updateBookingStatusInFirestore(id, status);
    } catch (err) {
      console.error("Status update failed:", err);
      setError(
        err instanceof Error
          ? err.message
          : "Could not update booking status in Firestore."
      );
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (id: string, reference: string) => {
    const confirmed = window.confirm(
      `Delete booking ${reference} permanently from Firestore?`
    );
    if (!confirmed) return;

    setBusyId(id);
    setError(null);
    try {
      await deleteBookingFromFirestore(id);
    } catch (err) {
      console.error("Delete failed:", err);
      setError(
        err instanceof Error
          ? err.message
          : "Could not delete booking from Firestore."
      );
    } finally {
      setBusyId(null);
    }
  };

  const formatCreatedAt = (ms: number) => {
    if (!ms) return "—";
    try {
      return new Intl.DateTimeFormat("en-GB", {
        dateStyle: "medium",
        timeStyle: "short",
      }).format(new Date(ms));
    } catch {
      return "—";
    }
  };

  return (
    <div className="min-h-screen bg-[#120d08] text-amber-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 rounded-3xl border border-[#D99B26]/30 bg-[#181109]/95 p-6 shadow-2xl">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#F5D076]">
              <span className="inline-block h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              Live Firestore Feed
            </div>
            <h1 className="mt-1 font-serif text-3xl font-bold text-white">
              AhlanEgypt Control Center
            </h1>
            <p className="mt-1 text-xs text-amber-100/70">
              Real-time bookings from mobile and desktop devices.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleReconnect}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#D99B26]/40 bg-[#120c06] px-4 py-2 text-xs font-semibold text-[#F5D076] hover:border-[#F5D076] transition cursor-pointer"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${isLoading ? "animate-spin" : ""}`} />
              Reconnect
            </button>
            <Link
              href="/tours"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#D99B26]/40 bg-[#120c06] px-4 py-2 text-xs font-semibold text-[#F5D076] hover:border-[#F5D076] transition"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              View Site
            </Link>
          </div>
        </header>

        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-2xl border border-[#D99B26]/25 bg-[#181109]/90 p-5">
            <div className="flex items-center justify-between text-xs text-amber-200/70">
              <span>Total Bookings</span>
              <Calendar className="h-4 w-4 text-[#D99B26]" />
            </div>
            <p className="mt-2 font-serif text-3xl font-bold text-white">
              {stats.totalCount}
            </p>
            <p className="mt-1 text-[11px] text-amber-100/55">
              {stats.activeCount} active
            </p>
          </div>

          <div className="rounded-2xl border border-[#D99B26]/25 bg-[#181109]/90 p-5">
            <div className="flex items-center justify-between text-xs text-amber-200/70">
              <span>Expected Revenue</span>
              <DollarSign className="h-4 w-4 text-[#D99B26]" />
            </div>
            <p className="mt-2 font-serif text-3xl font-bold text-[#F5D076]">
              ${stats.totalRevenue.toLocaleString()}
            </p>
            <p className="mt-1 text-[11px] text-amber-100/55">
              Excludes cancelled
            </p>
          </div>

          <div className="rounded-2xl border border-[#D99B26]/25 bg-[#181109]/90 p-5">
            <div className="flex items-center justify-between text-xs text-amber-200/70">
              <span>Total Guests</span>
              <Users className="h-4 w-4 text-[#D99B26]" />
            </div>
            <p className="mt-2 font-serif text-3xl font-bold text-white">
              {stats.totalGuests}
            </p>
            <p className="mt-1 text-[11px] text-amber-100/55">
              Active reservations
            </p>
          </div>

          <div className="rounded-2xl border border-[#D99B26]/25 bg-[#181109]/90 p-5">
            <div className="flex items-center justify-between text-xs text-amber-200/70">
              <span>Mobile Bookings</span>
              <Smartphone className="h-4 w-4 text-[#D99B26]" />
            </div>
            <p className="mt-2 font-serif text-3xl font-bold text-white">
              {stats.mobileCount}
            </p>
            <p className="mt-1 text-[11px] text-amber-100/55">
              {stats.totalCount - stats.mobileCount} desktop
            </p>
          </div>
        </section>

        <section className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between rounded-2xl border border-[#D99B26]/25 bg-[#181109]/90 p-4">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-amber-200/50" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by ref, name, email, phone, tour, or city..."
              className="w-full rounded-xl border border-[#D99B26]/30 bg-[#120c06] pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-amber-100/35 focus:border-[#F5D076] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {(["all", "booked", "modified", "cancelled"] as StatusFilter[]).map(
              (tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setStatusFilter(tab)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold capitalize transition cursor-pointer ${
                    statusFilter === tab
                      ? "bg-[#F5D076] text-slate-950"
                      : "border border-[#D99B26]/25 bg-[#120c06] text-amber-100/75 hover:border-[#F5D076]"
                  }`}
                >
                  {tab}
                </button>
              )
            )}
          </div>
        </section>

        {error && (
          <div className="flex items-center justify-between gap-4 rounded-2xl border border-rose-500/40 bg-rose-950/40 px-4 py-3 text-xs text-rose-200">
            <span>{error}</span>
            <button
              type="button"
              onClick={handleReconnect}
              className="shrink-0 rounded-lg border border-rose-400/40 px-2.5 py-1 font-semibold text-rose-100 hover:bg-rose-900/50 cursor-pointer"
            >
              Retry
            </button>
          </div>
        )}

        <section className="rounded-3xl border border-[#D99B26]/30 bg-[#181109]/95 overflow-hidden shadow-2xl">
          {isLoading ? (
            <div className="flex items-center justify-center gap-2 py-16 text-sm text-amber-200/75">
              <RefreshCw className="h-4 w-4 animate-spin text-[#F5D076]" />
              Connecting to Firestore...
            </div>
          ) : filteredBookings.length === 0 ? (
            <div className="py-16 text-center text-sm text-amber-200/65">
              No bookings found yet.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-[#D99B26]/25 bg-[#120c06] text-[11px] uppercase tracking-wider text-amber-200/70">
                  <tr>
                    <th className="px-4 py-3.5">Ref / Source</th>
                    <th className="px-4 py-3.5">Tour</th>
                    <th className="px-4 py-3.5">Customer</th>
                    <th className="px-4 py-3.5">Trip Date</th>
                    <th className="px-4 py-3.5">Guests / Total</th>
                    <th className="px-4 py-3.5">Status</th>
                    <th className="px-4 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#D99B26]/15">
                  {filteredBookings.map((booking) => {
                    const badge =
                      STATUS_BADGE[booking.status] ?? STATUS_BADGE.booked;
                    const isBusy = busyId === booking.id;
                    return (
                      <tr
                        key={booking.id}
                        className="hover:bg-[#22170d]/70 transition"
                      >
                        <td className="px-4 py-4 align-top">
                          <div className="font-mono text-xs font-semibold text-[#F5D076]">
                            {booking.reference}
                          </div>
                          <div className="mt-1 inline-flex items-center gap-1 text-[11px] text-amber-100/60">
                            {booking.source === "mobile" ? (
                              <Smartphone className="h-3 w-3" />
                            ) : (
                              <Monitor className="h-3 w-3" />
                            )}
                            {booking.source === "mobile" ? "Mobile" : "Desktop"}
                          </div>
                          <div className="mt-1 text-[10px] text-amber-100/45">
                            {formatCreatedAt(booking.createdAtMs)}
                          </div>
                        </td>

                        <td className="px-4 py-4 align-top">
                          <div className="font-medium text-white">
                            {booking.tourTitle || booking.tourSlug}
                          </div>
                          <div className="mt-0.5 text-xs text-amber-200/65">
                            {booking.region || "Egypt"}
                          </div>
                        </td>

                        <td className="px-4 py-4 align-top">
                          <div className="font-medium text-white">
                            {booking.customerName}
                          </div>
                          {booking.customerEmail && (
                            <div className="mt-0.5 inline-flex items-center gap-1 text-xs text-amber-100/70">
                              <Mail className="h-3 w-3 text-[#D99B26]" />
                              {booking.customerEmail}
                            </div>
                          )}
                          {booking.customerPhone && (
                            <div className="mt-0.5 flex items-center gap-1 text-xs text-amber-100/70">
                              <Phone className="h-3 w-3 text-[#D99B26]" />
                              {booking.customerPhone}
                            </div>
                          )}
                        </td>

                        <td className="px-4 py-4 align-top text-xs text-amber-100/85">
                          {booking.tripDate || "—"}
                        </td>

                        <td className="px-4 py-4 align-top">
                          <div className="font-serif text-base font-bold text-[#F5D076]">
                            ${booking.totalPrice}
                          </div>
                          <div className="text-[11px] text-amber-100/65">
                            {booking.guests} guest{booking.guests === 1 ? "" : "s"}
                          </div>
                        </td>

                        <td className="px-4 py-4 align-top">
                          <span
                            className={`inline-flex items-center rounded-full border px-2.5 py-1 text-[11px] font-semibold ${badge.className}`}
                          >
                            {badge.label}
                          </span>
                        </td>

                        <td className="px-4 py-4 align-top">
                          <div className="flex items-center justify-end gap-1.5">
                            <button
                              type="button"
                              disabled={isBusy || booking.status === "booked"}
                              onClick={() =>
                                handleStatusChange(booking.id, "booked")
                              }
                              title="Mark Booked"
                              className="rounded-lg border border-emerald-500/30 bg-emerald-950/40 p-1.5 text-emerald-300 hover:border-emerald-400 disabled:opacity-35 cursor-pointer"
                            >
                              <CheckCircle2 className="h-4 w-4" />
                            </button>
                            <button
                              type="button"
                              disabled={isBusy || booking.status === "modified"}
                              onClick={() =>
                                handleStatusChange(booking.id, "modified")
                              }
                              title="Mark Modified"
                              className="rounded-lg border border-amber-500/30 bg-amber-950/40 p-1.5 text-amber-300 hover:border-amber-400 disabled:opacity-35 cursor-pointer"
                            >
                              <Clock className="h-4 w-4" />
                            </button>
                            <button
                              type="button"
                              disabled={isBusy || booking.status === "cancelled"}
                              onClick={() =>
                                handleStatusChange(booking.id, "cancelled")
                              }
                              title="Mark Cancelled"
                              className="rounded-lg border border-rose-500/30 bg-rose-950/40 p-1.5 text-rose-300 hover:border-rose-400 disabled:opacity-35 cursor-pointer"
                            >
                              <XCircle className="h-4 w-4" />
                            </button>
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() =>
                                handleDelete(booking.id, booking.reference)
                              }
                              title="Delete Booking"
                              className="rounded-lg border border-rose-500/40 bg-rose-950/60 p-1.5 text-rose-300 hover:bg-rose-900/70 disabled:opacity-35 cursor-pointer"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}