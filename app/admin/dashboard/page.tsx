// app/admin/dashboard/page.tsx
"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  ShieldCheckIcon,
  DocumentTextIcon,
  FunnelIcon,
  ArrowPathIcon,
} from "@heroicons/react/24/outline";
import SuratCard from "@/components/SuratCard";
import { supabase } from "@/app/lib/supabase/client";
import { STATUS } from "@/app/lib/utils/constants";
import { Surat } from "@/app/lib/utils/types"; // pastikan import ini

export default function AdminDashboardPage() {
  const [surats, setSurats] = useState<Surat[]>([]); // ← diganti ke Surat[]
  const [filterStatus, setFilterStatus] = useState("Semua Status");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fungsi fetch data + update status lama (dibungkus useCallback agar stabil)
  const fetchSurats = useCallback(async (silent = false) => {
    try {
      if (!silent) setLoading(true);

      const res = await fetch("/api/surat", {
        method: "GET",
        cache: "no-store",
      });

      if (!res.ok) throw new Error("Gagal memuat pengajuan");

      const data: Surat[] = await res.json();
      setSurats(data);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Terjadi kesalahan");
    } finally {
      if (!silent) setLoading(false);
    }
  }, []);

  // Fungsi update status lama

  useEffect(() => {
    // initial fetch
    fetchSurats();

    // subscribe realtime
    const channel = supabase
      .channel("surat-realtime")
      .on(
        "postgres_changes",
        {
          event: "*", // INSERT | UPDATE | DELETE
          schema: "public",
          table: "surat",
        },
        (payload) => {
          console.log("Realtime update:", payload);
          fetchSurats(true); // silent refresh
        },
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [fetchSurats]);

  // Filter surat berdasarkan select
  const filteredSurats =
    filterStatus === "Semua Status"
      ? surats
      : surats.filter((s) => s.status === filterStatus);

  // Hitung statistik dari semua data (bukan filtered)
  const stats = {
    total: surats.length,
    ditinjau: surats.filter((s) => s.status === STATUS.DITINJAU).length,
    diterima: surats.filter((s) => s.status === STATUS.DITERIMA).length,
    ditolak: surats.filter((s) => s.status === STATUS.DITOLAK).length,
  };

  return (
    <main className="min-h-screen bg-slate-100 px-6 py-10">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <header className="bg-linear-to-r from-purple-600 to-indigo-600 text-white rounded-2xl p-6 flex items-center justify-between shadow">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
              <ShieldCheckIcon className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-semibold">Dashboard Admin</h1>
              <p className="text-sm opacity-90">Kelola semua pengajuan surat</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={() => fetchSurats()}
              disabled={loading}
              className="flex items-center gap-2 text-sm border border-white/30 rounded-lg px-4 py-2 hover:bg-white/10 transition disabled:opacity-50"
            >
              <ArrowPathIcon
                className={`w-5 h-5 ${loading ? "animate-spin" : ""}`}
              />
              {loading ? "Memuat..." : "Refresh"}
            </button>
            <Link
              href="/"
              className="text-sm border border-white/30 rounded-lg px-4 py-2 hover:bg-white/10 transition"
            >
              ← Kembali
            </Link>
          </div>
        </header>

        {/* Info Admin */}
        <section className="bg-white rounded-2xl shadow p-5 flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
            <ShieldCheckIcon className="w-5 h-5 text-purple-600" />
          </div>
          <div>
            <p className="text-gray-500 font-medium">Admin</p>
            <p className="text-sm text-gray-500">admin@example.com</p>
          </div>
        </section>

        {/* Statistik */}
        <section aria-label="Statistik Pengajuan">
          <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {[
              {
                label: "Total Pengajuan",
                value: stats.total,
                color: "text-gray-500",
              },
              {
                label: "Ditinjau",
                value: stats.ditinjau,
                color: "border-yellow-500 border-t-4 text-yellow-600",
              },
              {
                label: "Diterima",
                value: stats.diterima,
                color: "border-green-500 border-t-4 text-green-600",
              },
              {
                label: "Ditolak",
                value: stats.ditolak,
                color: "border-red-500 border-t-4 text-red-600",
              },
            ].map((item, i) => (
              <li
                key={i}
                className={`bg-white rounded-xl shadow p-4 text-center border ${item.color ?? "border-gray-200"}`}
              >
                <div className="text-2xl font-bold">{item.value}</div>
                <p className="text-sm text-gray-500">{item.label}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Daftar Pengajuan */}
        <section className="bg-white rounded-2xl shadow p-6 space-y-6">
          <header className="flex items-center justify-between">
            <div>
              <h2 className="font-semibold text-gray-700">
                Daftar Pengajuan Surat
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                Klik kartu untuk melihat detail dan mengubah status
              </p>
            </div>

            <div className="flex items-center gap-2">
              <FunnelIcon className="w-4 h-4 text-gray-400" />
              <select
                className="text-gray-600 text-sm bg-gray-100 rounded-lg px-3 py-1.5 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
              >
                <option>Semua Status</option>
                <option>Diajukan</option>
                <option>Ditinjau</option>
                <option>Diterima</option>
                <option>Ditolak</option>
              </select>
            </div>
          </header>

          {loading ? (
            <div className="flex justify-center py-16">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-600"></div>
            </div>
          ) : error ? (
            <div className="text-center text-red-600 py-16">
              <p className="text-lg font-medium">{error}</p>
            </div>
          ) : filteredSurats.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredSurats.map((surat) => (
                <SuratCard key={surat.id} surat={surat} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-16 text-center text-gray-500">
              <div className="w-14 h-14 rounded-full bg-gray-100 flex items-center justify-center mb-4">
                <DocumentTextIcon className="w-7 h-7 text-gray-400" />
              </div>
              <p className="font-medium text-lg">Tidak Ada Pengajuan</p>
              <p className="text-sm mt-2">
                {filterStatus !== "Semua Status"
                  ? `Tidak ada surat dengan status "${filterStatus}"`
                  : "Belum ada pengajuan surat yang masuk"}
              </p>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
