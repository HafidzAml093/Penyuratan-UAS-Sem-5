// app/mahasiswa/status/page.tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

const JENIS_SURAT = [
  { value: "izin-sakit", label: "Surat Izin Sakit" },
  { value: "aktif-kuliah", label: "Surat Keterangan Aktif Kuliah" },
  { value: "peminjaman-barang", label: "Surat Peminjaman Barang" },
] as const;

export default function StatusPage() {
  const [nim, setNim] = useState("");
  const [jenis, setJenis] = useState("");
  const [result, setResult] = useState<{
    status: string;
    created_at: string;
  } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleCheck = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setResult(null);
    setLoading(true);

    if (!nim.trim() || !jenis) {
      setError("NIM dan jenis surat wajib diisi");
      setLoading(false);
      return;
    }

    try {
      const res = await fetch(
        `/api/surat/status?nim=${nim.trim()}&jenis=${jenis}`,
      );

      if (!res.ok) {
        const { error } = await res.json();
        throw new Error(error || "Gagal memuat status");
      }

      const data = await res.json();
      setResult(data);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Terjadi kesalahan");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-100 flex items-start justify-center px-4 pt-16 pb-20">
      <section className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 space-y-8">
        <header className="text-center">
          <h1 className="text-2xl font-semibold text-gray-800">
            Cek Status Pengajuan Surat
          </h1>
          <p className="text-sm text-gray-600 mt-2">
            Masukkan NIM dan pilih jenis surat
          </p>
        </header>

        <form onSubmit={handleCheck} className="space-y-6">
          <div>
            <label
              htmlFor="nim"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Nomor Induk Mahasiswa (NIM)
            </label>
            <input
              id="nim"
              className="w-full rounded-lg border border-gray-300 text-gray-500 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
              type="text"
              value={nim}
              onChange={(e) => setNim(e.target.value.trim())}
              placeholder="Contoh: 2123032"
              required
            />
          </div>

          <div>
            <label
              htmlFor="jenis"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Jenis Surat
            </label>
            <select
              id="jenis"
              className="w-full rounded-lg border border-gray-300 text-gray-500 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white transition"
              value={jenis}
              onChange={(e) => setJenis(e.target.value)}
              required
            >
              <option value="">Pilih Jenis Surat</option>
              {JENIS_SURAT.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-indigo-600 text-white py-3 text-sm font-medium hover:bg-indigo-700 disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-200"
          >
            {loading ? (
              <span className="flex items-center justify-center">
                <svg
                  className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                Memeriksa...
              </span>
            ) : (
              "Cek Status"
            )}
          </button>
        </form>

        <div className="text-center">
          <Link
            href="/mahasiswa"
            className="text-indigo-600 hover:text-indigo-800 text-sm font-medium transition"
          >
            ← Kembali ke Menu Mahasiswa
          </Link>
        </div>

        {/* Result dengan animasi smooth */}
        <AnimatePresence>
          {result && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="mt-6 p-6 bg-linear-to-br from-green-50 to-green-100 rounded-xl border border-green-200 shadow-sm text-center"
            >
              <h3 className="text-xl font-semibold text-green-800 mb-3">
                Status Pengajuan
              </h3>
              <p className="text-2xl font-bold text-green-700 mb-2">
                {result.status}
              </p>
              <p className="text-sm text-gray-700">
                Diajukan pada:{" "}
                <span className="font-medium">
                  {new Date(result.created_at).toLocaleString("id-ID", {
                    dateStyle: "long",
                    timeStyle: "short",
                  })}
                </span>
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Error dengan animasi */}
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg text-center text-red-700 shadow-sm"
            >
              {error}
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </main>
  );
}
