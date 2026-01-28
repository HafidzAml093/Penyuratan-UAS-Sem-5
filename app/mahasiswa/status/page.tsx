"use client";

import { useState } from "react";
import Link from "next/link";

const JENIS_SURAT = [
  { value: "izin-sakit", label: "Surat Izin Sakit" },
  { value: "aktif-kuliah", label: "Surat Keterangan Aktif Kuliah" },
  { value: "peminjaman-barang", label: "Surat Peminjaman Barang" },
];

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

    if (!nim || !jenis) {
      setError("NIM dan jenis surat wajib diisi");
      setLoading(false);
      return;
    }

    try {
      const res = await fetch(`/api/surat/status?nim=${nim}&jenis=${jenis}`);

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
    <main className="min-h-screen flex items-center justify-center bg-slate-100 px-4">
      <section className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8 space-y-6">
        <header className="text-center">
          <h1 className="text-2xl font-semibold text-gray-700">
            Cek Status Pengajuan Surat
          </h1>
          <p className="text-sm text-gray-500 mt-2">
            Masukkan NIM dan pilih jenis surat
          </p>
        </header>

        <form onSubmit={handleCheck} className="space-y-5">
          <div>
            <input
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 text-gray-500"
              type="text"
              value={nim}
              onChange={(e) => setNim(e.target.value.trim())}
              placeholder="Masukkan NIM"
              required
            />
          </div>

          <div>
            <select
              className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white text-gray-500"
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
            className="w-full rounded-lg bg-indigo-600 text-white py-2.5 text-sm font-medium hover:bg-indigo-700 disabled:opacity-60 transition"
          >
            {loading ? "Memeriksa..." : "Cek Status"}
          </button>
        </form>

        <div className="text-center">
          <Link
            href="/mahasiswa"
            className="text-indigo-600 hover:underline text-sm"
          >
            ← Kembali
          </Link>
        </div>

        {result && (
          <div className="mt-6 p-4 bg-green-50 rounded-lg text-center">
            <p className="text-lg font-medium text-green-700">
              Status: {result.status}
            </p>
            <p className="text-sm text-gray-600 mt-1">
              Diajukan pada:{" "}
              {new Date(result.created_at).toLocaleString("id-ID")}
            </p>
          </div>
        )}

        {error && (
          <div className="mt-6 p-4 bg-red-50 rounded-lg text-center text-red-700">
            {error}
          </div>
        )}
      </section>
    </main>
  );
}
