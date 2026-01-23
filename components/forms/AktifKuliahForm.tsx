"use client";

import {
  DocumentTextIcon,
  HomeIcon,
  PaperAirplaneIcon,
} from "@heroicons/react/24/outline";
import Link from "next/link";
import { useState } from "react";

export default function AktifKuliahForm() {
  const [nim, setNim] = useState("");
  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [fakultas, setFakultas] = useState("");
  const [prodi, setProdi] = useState("");
  const [semester, setSemester] = useState("");
  const [tahunAjaran, setTahunAjaran] = useState("");
  const [keperluan, setKeperluan] = useState("");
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
          jenis: "aktif-kuliah",
          nim,
          nama,
          email,
          data: {
            fakultas,
            prodi,
            semester,
            tahunAjaran,
            keperluan,
            keterangan,
          },
        }),
      });

      if (!res.ok) {
        setError("Gagal mengirim pengajuan");
      } else {
        setSuccess(true);
      }
    } catch (err) {
      setError("Kesalahan jaringan. coba lagi nanti");
      console.error(err);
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
              className="flex items-center gap-2 text-sm border rounded-lg px-4 py-2 hover:bg-gray-100"
            >
              ← Kembali
            </Link>

            <div className="flex items-center gap-3">
              <span className="w-10 h-10 flex items-center justify-center rounded-full bg-blue-500 text-white">
                <DocumentTextIcon className="h-6 w-6" />
              </span>
              <div>
                <h1 className="font-semibold ">Surat Aktif Kuliah</h1>
                <p className="text-sm text-gray-500">
                  Formulir pengajuan surat keterangan Aktif Kuliah
                </p>
              </div>
            </div>
          </div>

          <Link
            href="/mahasiswa"
            className="flex items-center gap-2 text-sm border rounded-lg px-4 py-2 hover:bg-gray-100"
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
            <legend className=" font-semibold text-lg">Data Pengajuan</legend>
            <p className="text-sm text-gray-500">
              Lengkapi formulir berikut untuk mengajukan surat aktif kuliah
            </p>

            {/* grid input */}
            <div className=" grid grid-cols-1 md:grid-cols-2 gap-4">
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
                <label className="text-sm font-Bold">NIM</label>
                <input
                  type="text"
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
                <label className="text-sm font-bold">Fakultas</label>
                <input
                  type="text"
                  value={fakultas}
                  onChange={(e) => setFakultas(e.target.value)}
                  placeholder="Contoh: Teknik"
                  className="mt-1 w-full rounded-lg bg-gray-100 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-400"
                />
              </div>
              <div>
                <label className="text-sm font-bold">Program Studi</label>
                <input
                  type="text"
                  value={prodi}
                  onChange={(e) => setProdi(e.target.value)}
                  placeholder="Contoh: Teknik Informatika"
                  className="mt-1 w-full rounded-lg bg-gray-100 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-400"
                />
              </div>
              <div>
                <label htmlFor="Semester" className="text-sm font-bold">
                  Semester Saat ini
                </label>

                <select
                  id="Semester"
                  value={semester}
                  onChange={(e) => setSemester(e.target.value)}
                  className="mt-1 w-full rounded-lg bg-gray-100 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-400"
                >
                  <option value="">Pilih Semester</option>
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((s) => (
                    <option key={s} value={s}>
                      Semester {s}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-sm font-bold">Tahun Akademik</label>
                <input
                  type="text"
                  value={tahunAjaran}
                  onChange={(e) => setTahunAjaran(e.target.value)}
                  placeholder="Contoh: 2024/2025"
                  className="mt-1 w-full rounded-lg bg-gray-100 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-400"
                />
              </div>
              <div className="md:col-span-2">
                <label htmlFor="Keperluan" className="text-sm font-bold">
                  Keperluan
                </label>

                <select
                  name="need"
                  value={keperluan}
                  onChange={(e) => setKeperluan(e.target.value)}
                  id="Keperluan"
                  className="mt-1 w-full rounded-lg bg-gray-100 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-400"
                >
                  <option value="">Pilih Keperluan</option>
                  <option value="Pengajuan Beasiswa">Pengajuan Beasiswa</option>
                  <option value="Keperluan Bank">Keperluan Bank</option>
                  <option value="Pengajuan Visa">Pengajuan Visa</option>
                  <option value="Pengajuan Asuransi">Pengajuan Asuransi</option>
                  <option value="Lainnya">Lainnya </option>
                </select>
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
              className="w-1/2 border rounded-lg py-1 hover:bg-gray-100 flex items-center justify-center"
            >
              Batal
            </Link>
            <button
              type="submit"
              disabled={loading}
              className="w-1/2 bg-blue-500 text-white rounded-lg py-1  hover:bg-blue-600 flex items-center justify-center gap-2"
            >
              <PaperAirplaneIcon className="h-4 w-4" /> Kirim Pengajuan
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
