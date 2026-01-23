"use client";
import { useState } from "react";
import Link from "next/link";

export default function StatusPage() {
  const [nim, setNim] = useState("");
  const [status, setStatus] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleCheck = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch(`/api/surat/status?nim=${nim}`);
    if (res.ok) {
      const { status } = await res.json();
      setStatus(status);
      setError(null);
    } else {
      setError("Error fetching status");
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-100 px-4">
      <section className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
        <header className="text-center">
          <h1 className="text-2xl mb-8 text-gray-700 font-semibold">
            Cek Status Pengajuan Surat
          </h1>
        </header>
        <form onSubmit={handleCheck} className="text-gray-600 space-y-5">
          <input
            className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:outline-none focus-ring-2 focus:ring-indigo-500"
            type="text"
            value={nim}
            onChange={(e) => setNim(e.target.value)}
            placeholder="Masukkan NIM"
          />
          <button
            className="w-full rounded-lg bg-indigo-500 text-white py-1.5 text-sm hover:bg-indigo-600"
            type="submit"
          >
            Cek Status
          </button>
          <Link href="/mahasiswa"> kembali</Link>
        </form>
        {status && <p className="text-gray-500">Status: {status}</p>}
        {error && <p>{error}</p>}
      </section>
    </main>
  );
}
