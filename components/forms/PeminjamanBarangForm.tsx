"use client";

import {
  DocumentTextIcon,
  HomeIcon,
  PaperAirplaneIcon,
} from "@heroicons/react/24/outline";
import Link from "next/link";
import { useState } from "react";

export default function PeminjamanBarangForm() {
  const [items, setItems] = useState([{ name: "", qty: 1 }]);
  const addItem = () => {
    setItems([...items, { name: "", qty: 1 }]);
  };
  const removeItem = (index: number) => {
    setItems(items.filter((_, i) => i !== index));
  };
  const [nama, setNama] = useState("");
  const [nim, setNim] = useState("");
  const [email, setEmail] = useState("");
  const [tanggalPinjam, setTanggalPinjam] = useState("");
  const [tanggalKembali, setTanggalKembali] = useState("");
  const [keperluan, setKeperluan] = useState("");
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

    if (items.length === 0) {
      setError("Minimal Satu barang harus dipinjam");
      setLoading(false);
      return;
    }

    const invalid = items.some((i) => !i.name.trim() || i.qty < 1);
    if (invalid) {
      setError("Lengkapi nama barang dan jumlah barang minimal 1");
      setLoading(false);
      return;
    }

    if (!tanggalPinjam || !tanggalKembali) {
      setError("Lengkapi tanggal pinjam dan kembali");
      setLoading(false);
      return;
    }

    if (new Date(tanggalPinjam) > new Date(tanggalKembali)) {
      setError("Tanggal kembali harus setelah tanggal pinjam");
      setLoading(false);
      return;
    }
    try {
      const res = await fetch("/api/surat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          jenis: "peminjaman-barang",
          nim,
          nama,
          email,
          data: {
            tanggalPinjam,
            tanggalKembali,
            keperluan,
            lokasi,
            keterangan,
            items,
          },
        }),
      });

      if (!res.ok) {
        setError("Gagal mengirim pengajuan");
      } else {
        setSuccess(true);
      }
    } catch (err) {
      setError("kesalan Jaringan. Coba lagi nanti");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-100 px-6 py-10">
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
              <span className="w-10 h-10 flex items-center justify-center rounded-full bg-green-500 text-white">
                <DocumentTextIcon className="h-6 w-6" />
              </span>
              <div>
                <h1 className="font-semibold">Peminjaman Barang</h1>
                <p className="text-sm text-gray-500">
                  Formulir pengajuan surat Peminjaman Barang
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
            <legend className="font-semibold text-lg">Data Pengajuan</legend>
            <p className="text-sm text-gray-500">
              Lengkapi formulir berikut untuk mengajukan surat Peminjaman Barang
            </p>

            {/* grid input */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium">Nama Lengkap</label>
                <input
                  type="text"
                  value={nama}
                  onChange={(e) => setNama(e.target.value)}
                  placeholder="Masukkan Nama Lengkap"
                  className="mt-1 w-full rounded-lg bg-gray-100 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-400"
                />
              </div>

              <div>
                <label className="text-sm font-medium">NIM</label>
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

              <section className="space-y-3 md:col-span-2">
                <header className="flex items-center justify-between">
                  <h3 className="font-semibold text-sm">
                    Daftar Barang yang Dipinjam
                  </h3>

                  <button
                    type="button"
                    onClick={addItem}
                    className="text-sm border border-green-400 text-green-600 px-3 py-1 rounded-lg hover:bg-green-50"
                  >
                    ＋ Tambah Barang
                  </button>
                </header>

                {items.map((item, index) => (
                  <div
                    key={index}
                    className="grid grid-cols-12 gap-3 bg-gray-50 p-4 rounded-lg items-end"
                  >
                    {/* ===== Nama Barang ===== */}
                    <div className="col-span-7 flex flex-col">
                      <label className="text-sm font-medium mb-1">
                        Nama Barang
                      </label>
                      <input
                        type="text"
                        value={item.name}
                        onChange={(e) => {
                          const newItems = [...items];
                          newItems[index].name = e.target.value;
                          setItems(newItems);
                        }}
                        placeholder="Contoh: Proyektor LCD"
                        className="rounded-lg bg-gray-100 px-3 py-2 focus:ring-2 focus:ring-green-400 outline-none"
                      />
                    </div>

                    {/* ===== Jumlah ===== */}
                    <div className="col-span-3 flex flex-col">
                      <label className="text-sm font-medium mb-1">Jumlah</label>
                      <input
                        type="number"
                        value={item.qty}
                        onChange={(e) => {
                          const newItems = [...items];
                          newItems[index].qty = Number(e.target.value);
                          setItems(newItems);
                        }}
                        min={1}
                        className="rounded-lg bg-gray-100 px-3 py-2 focus:ring-2 focus:ring-green-400 outline-none"
                      />
                    </div>

                    {/* ===== Tombol Hapus ===== */}
                    <div className="col-span-1 flex items-end">
                      {items.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeItem(index)}
                          className="w-full h-10.5 flex items-center justify-center rounded-lg border border-red-400 text-red-500 hover:bg-red-50"
                          aria-label="Hapus barang"
                        >
                          ✕
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </section>

              <div>
                <label className="text-sm font-medium">Tanggal Pinjam</label>
                <input
                  type="date"
                  value={tanggalPinjam}
                  onChange={(e) => setTanggalPinjam(e.target.value)}
                  className="mt-1 w-full rounded-lg bg-gray-100 px-4 py-2 text-gray-400 focus:text-gray-900 focus:outline-none focus:ring-2 focus:ring-red-400"
                />
              </div>

              <div>
                <label className="text-sm font-medium">Tanggal Kembali</label>
                <input
                  type="date"
                  value={tanggalKembali}
                  onChange={(e) => setTanggalKembali(e.target.value)}
                  className="mt-1 w-full rounded-lg bg-gray-100 px-4 py-2 text-gray-400 focus:text-gray-900 focus:outline-none focus:ring-2 focus:ring-red-400"
                />
              </div>

              <div className="md:col-span-2">
                <label htmlFor="Keperluan" className="text-sm font-bold">
                  Keperluan
                </label>

                <select
                  name="need"
                  id="Keperluan"
                  value={keperluan}
                  onChange={(e) => setKeperluan(e.target.value)}
                  className="mt-1 w-full rounded-lg bg-gray-100 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-400 text-gray-400 focus:text-gray-900"
                >
                  <option value="">Pilih Keperluan</option>
                  <option value="Keperluan Kuliah">Keperluan Kuliah</option>
                  <option value="Pratikum">Pratikum</option>
                  <option value="Acara/Event">Acara/Event</option>
                  <option value="Kegiatan Organisasi">
                    Kegiatan Organisasi
                  </option>
                  <option value="Penelitian">Penelitian</option>
                  <option value="Lainnya">Lainnya </option>
                </select>
              </div>

              <div className="md:col-span-2">
                <label className="text-sm font-medium">Lokasi Penggunaan</label>
                <input
                  type="text"
                  value={lokasi}
                  onChange={(e) => setLokasi(e.target.value)}
                  placeholder="Contoh: Ruang Aula lt.3"
                  className="mt-1 w-full rounded-lg bg-gray-100 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-400"
                />
              </div>

              <div className="md:col-span-2">
                <label className="text-sm font-medium">
                  Keterangan Tambahan (Opsional)
                </label>
                <input
                  type="text"
                  value={keterangan}
                  onChange={(e) => setKeterangan(e.target.value)}
                  placeholder="Informasi tambahan jika diperlukan"
                  className="mt-1 w-full rounded-lg bg-gray-100 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-400"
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
              className="w-1/2 bg-green-500 text-white rounded-lg py-1  hover:bg-green-600 flex items-center justify-center gap-2"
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
