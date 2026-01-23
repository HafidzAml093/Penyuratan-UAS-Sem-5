"use client";

import {
  DocumentTextIcon,
  HomeIcon,
  PaperAirplaneIcon,
} from "@heroicons/react/24/outline";
import Link from "next/link";
import { useState } from "react";

export default function IzinSakitForm() {
  const [nim, setNim] = useState("");
  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [tanggalMulaiSakit, setTanggalMulaiSakit] = useState("");
  const [tanggalSelesaiSakit, setTanggalSelesaiSakit] = useState("");
  const [diagnosis, setDiagnosis] = useState("");
  const [lokasi, setLokasi] = useState("");
  const [keterangan, setKeterangan] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess(false);

    try {
      const res = await fetch("/api/surat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          jenis: "izin-sakit",
          nim,
          nama,
          email,
          data: {
            tanggalMulaiSakit,
            tanggalSelesaiSakit,
            diagnosis,
            lokasi,
            keterangan,
          },
        }),
      });

      const result = await res.json();

      if (!res.ok) {
        setError(result.message || "Gagal mengirim pengajuan");
      } else {
        setSuccess(true);
      }
    } catch (err) {
      setError("kesalahan jaringan: " + (err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-100 px-6 py-10 ">
      <section className="max-w-4xl mx-auto space-y-6 text-gray-700">
        {/* ======= Header ========= */}
        <header className="bg-white rounded-2xl shadow p-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/mahasiswa"
              className="flex items-center gap-2 text-sm border border-gray-400 rounded-lg px-4 py-2 hover:bg-gray-100"
            >
              ← Kembali
            </Link>

            <div className="flex items-center gap-3">
              <span className="w-10 h-10 flex items-center justify-center rounded-full bg-red-500 text-white">
                <DocumentTextIcon className="h-6 w-6" />
              </span>
              <div>
                <h1 className="font-semibold">Surat Izin Sakit</h1>
                <p className="text-sm text-gray-500">
                  Formulir pengajuan surat keterangan Sakit
                </p>
              </div>
            </div>
          </div>

          <Link
            href="/mahasiswa"
            className="flex items-center gap-2 text-sm border border-gray-400 rounded-lg px-4 py-2 hover:bg-gray-100 "
          >
            <HomeIcon className="h-5 w-5" />
            Menu Utama
          </Link>
        </header>

        {/* ======= Form ======= */}
        <form
          action=""
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl shadow p-6 space-y-6"
        >
          <fieldset className="space-y-4">
            <legend className="font-semibold text-lg">Data Pengajuan</legend>
            <p className="text-sm text-gray-500">
              Lengkapi formulir berikut untuk mengajukan surat izin Sakit
            </p>

            {/* grid input */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-bold">Nama Lengkap</label>
                <input
                  type="text"
                  value={nama}
                  onChange={(e) => setNama(e.target.value)}
                  placeholder="Masukkan Nama Lengkap"
                  className="mt-1 w-full rounded-lg bg-gray-100 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-400"
                />
              </div>

              <div>
                <label className="text-sm font-bold">NIM</label>
                <input
                  type="number"
                  value={nim}
                  onChange={(e) => setNim(e.target.value)}
                  placeholder="Masukkan NIM"
                  className="mt-1 w-full rounded-lg bg-gray-100 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-400"
                />
              </div>

              <div className="md:col-span-2">
                <label className="text-sm font-bold">Email</label>
                <input
                  type="text"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Name@gmail.com"
                  className="mt-1 w-full rounded-lg bg-gray-100 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-400 "
                />
              </div>

              <div>
                <label className="text-sm font-bold">Tanggal Mulai Sakit</label>
                <input
                  type="date"
                  value={tanggalMulaiSakit}
                  onChange={(e) => setTanggalMulaiSakit(e.target.value)}
                  placeholder="date"
                  className="mt-1 w-full rounded-lg bg-gray-100 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-400"
                />
              </div>

              <div>
                <label className="text-sm font-bold">
                  Tanggal Selesai Sakit
                </label>
                <input
                  type="date"
                  value={tanggalSelesaiSakit}
                  onChange={(e) => setTanggalSelesaiSakit(e.target.value)}
                  placeholder="date"
                  className="mt-1 w-full rounded-lg bg-gray-100 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-400"
                />
              </div>

              <div className="md:col-span-2">
                <label className="text-sm font-bold">
                  Diagnosis / Keterangan Sakit
                </label>
                <input
                  type="text"
                  value={diagnosis}
                  onChange={(e) => setDiagnosis(e.target.value)}
                  placeholder="Contoh: Demam, Flu, dll"
                  className="mt-1 w-full rounded-lg bg-gray-100 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-400 "
                />
              </div>

              <div className="md:col-span-2">
                <label className="text-sm font-bold">
                  Nama Rumah Sakit / Klinik
                </label>
                <input
                  type="text"
                  value={lokasi}
                  onChange={(e) => setLokasi(e.target.value)}
                  placeholder="Masukkan nama rumah sakit atau klinik"
                  className="mt-1 w-full rounded-lg bg-gray-100 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-400 "
                />
              </div>

              <div className="md:col-span-2">
                <label className="text-sm font-bold">
                  Keterangan Tambahan (Opsional)
                </label>
                <input
                  type="text"
                  value={keterangan}
                  onChange={(e) => setKeterangan(e.target.value)}
                  placeholder="Informasi Tambahan Jika diperlukan"
                  className="mt-1 w-full rounded-lg bg-gray-100 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-400 "
                />
              </div>
            </div>
          </fieldset>

          {/* ===== Feedback ===== */}
          {error && (
            <div className="rounded-lg bg-red-50 border border-red-200 px-4 py-2 text-sm text-red-600">
              {error}
            </div>
          )}

          {success && (
            <div className="rounded-lg bg-green-50 border border-green-200 px-4 py-2 text-sm text-green-600">
              Pengajuan berhasil dikirim
            </div>
          )}

          {/* ===== Action ===== */}
          <footer className="flex gap-4">
            <Link
              href="/mahasiswa"
              className="w-1/2 border border-gray-300 rounded-lg py-1 hover:bg-gray-100 flex justify-center"
            >
              Batal
            </Link>
            <button
              type="submit"
              disabled={loading}
              className="w-1/2 bg-red-500 text-white rounded-lg py-1  hover:bg-red-600 flex items-center justify-center gap-2"
            >
              <PaperAirplaneIcon className="h-5 w-5" /> Kirim Pengajuan
            </button>
          </footer>
        </form>

        {/* ===== Note ===== */}
        <aside className="bg-yellow-100 border border-yellow-300 rounded-xl p-4 text-sm text-yellow-800">
          <strong>Catatan:</strong> Pastikan untuk melampirkan surat keterangan
          dokter asli ke bagian akademik maksimal 3 hari setelah pengajuan di
          setujui
        </aside>
      </section>
    </main>
  );
}
