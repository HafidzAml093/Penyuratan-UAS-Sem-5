import Link from "next/link";
import {
  ShieldCheckIcon,
  DocumentTextIcon,
  FunnelIcon,
} from "@heroicons/react/24/outline";
import { supabaseServer } from "@/app/lib/supabase";
import SuratCard from "@/components/SuratCard";
import { STATUS } from "@/app/lib/utils/constants";

export default async function AdminDashboardPage() {
  const { data: surats, error } = await supabaseServer
    .from("surat")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching surat:", error);
    return <div className="p-8 text-red-600">Gagal memuat data pengajuan</div>;
  }

  const stats = {
    total: surats?.length || 0,
    diproses: surats?.filter((s) => s.status === STATUS.DIPROSES).length || 0,
    ditinjau: surats?.filter((s) => s.status === "Ditinjau").length || 0,
    diterima: surats?.filter((s) => s.status === STATUS.DITERIMA).length || 0,
    ditolak: surats?.filter((s) => s.status === STATUS.DITOLAK).length || 0,
  };

  return (
    <main className="min-h-screen bg-slate-100 px-6 py-10">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* ===== Header ===== */}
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

          <Link
            href="/"
            className="text-sm border border-white/30 rounded-lg px-4 py-2 hover:bg-white/10"
          >
            ← Kembali
          </Link>
        </header>

        {/* ===== Info Admin ===== */}
        <section className="bg-white rounded-2xl shadow p-5 flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
            <ShieldCheckIcon className="w-5 h-5 text-purple-600" />
          </div>
          <div>
            <p className="text-gray-500 font-medium">Admin</p>
            <p className="text-sm text-gray-500">admin@example.com</p>
          </div>
        </section>

        {/* ===== Statistik ===== */}
        <section aria-label="Statistik Pengajuan">
          <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4">
            {[
              {
                label: "Total Pengajuan",
                value: stats.total,
                color: "text-gray-500",
              },
              {
                label: "Proses",
                value: stats.diproses,
                color: "border-blue-500 border-t-4 text-blue-600",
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
                className={`bg-white rounded-xl shadow p-4 text-center border ${
                  item.color ?? "border-gray-200"
                }`}
              >
                <div className="text-2xl font-bold">{item.value}</div>
                <p className="text-sm text-gray-500">{item.label}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* ===== Daftar Pengajuan ===== */}
        <section className="bg-white rounded-2xl shadow p-6 space-y-4">
          <header className="flex items-center justify-between">
            <div>
              <h2 className="font-semibold text-gray-500">
                Daftar Pengajuan Surat
              </h2>
              <p className="text-sm text-gray-500">
                Klik untuk melihat detail dan mengubah status
              </p>
            </div>

            <div className="flex items-center gap-2">
              <FunnelIcon className="w-4 h-4 text-gray-400" />
              <select className="text-gray-500 text-sm bg-gray-100 rounded-lg px-3 py-1">
                <option>Semua Status</option>
                <option>Proses</option>
                <option>Ditinjau</option>
                <option>Diterima</option>
                <option>Ditolak</option>
              </select>
            </div>
          </header>

          {surats && surats.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap6">
              {surats.map((surat) => (
                <SuratCard key={surat.id} surat={surat} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-16 text-center text-gray-500">
              <div className="w-14 h-14 rounded-full bg-gray-100 flex items-center justify-center mb-4">
                <DocumentTextIcon className="w-7 h-7 text-gray-400" />
              </div>
              <p className="font-medium">Tidak Ada Pengajuan</p>
              <p className="text-sm">Belum ada pengajuan surat yang masuk</p>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
