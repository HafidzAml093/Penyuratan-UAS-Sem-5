import {
  DocumentTextIcon,
  HomeIcon,
  PaperAirplaneIcon,
} from "@heroicons/react/24/outline";
import Link from "next/link";

export default function AktifKuliahForm() {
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
            className="flex items-center gap-2 text-sm border rounded-lg px-4 py-2 hver:bg-gray-100"
          >
            <HomeIcon className="h-5 w-5" />
            Menu Utama
          </Link>
        </header>

        {/* ======= Form ======= */}
        <form action="" className="bg-white rounded-2xl shadow p-6 space-y-6">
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
                  placeholder="Masukkan Nama Lengkap"
                  className="mt-1 w-full rounded-lg bg-gray-100 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-400"
                />
              </div>

              <div>
                <label className="text-sm font-Bold">NIM</label>
                <input
                  type="text"
                  placeholder="Masukkan NIM"
                  className="mt-1 w-full rounded-lg bg-gray-100 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-400"
                />
              </div>

              <div>
                <label className="text-sm font-bold">Fakultas</label>
                <input
                  type="text"
                  placeholder="Contoh: Teknik"
                  className="mt-1 w-full rounded-lg bg-gray-100 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-400"
                />
              </div>

              <div>
                <label className="text-sm font-bold">Program Studi</label>
                <input
                  type="text"
                  placeholder="Contoh: Teknik Informatika"
                  className="mt-1 w-full rounded-lg bg-gray-100 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-400"
                />
              </div>

              <div>
                <label htmlFor="Semester" className="text-sm font-bold">
                  Semester Saat ini
                </label>

                <select
                  name="semester"
                  id="Semester"
                  className="mt-1 w-full rounded-lg bg-gray-100 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-400"
                >
                  <option value="">Pilih Semester</option>
                  <option value="Semester 1">Semester 1</option>
                  <option value="Semester 2">Semester 2</option>
                  <option value="Semester 3">Semester 3</option>
                  <option value="Semester 4">Semester 4</option>
                  <option value="Semester 5">Semester 5</option>
                  <option value="Semester 6">Semester 6</option>
                  <option value="Semester 7">Semester 7</option>
                  <option value="Semester 8">Semester 8</option>
                </select>
              </div>

              <div>
                <label className="text-sm font-bold">Tahun Akademik</label>
                <input
                  type="text"
                  placeholder="Contoh: 2024/2025"
                  className="mt-1 w-full rounded-lg bg-gray-100 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-400"
                />
              </div>

              <div className="md:col-span-2">
                <label htmlFor="Keperluan" className="text-sm font-bold">
                  Semester Saat ini
                </label>

                <select
                  name="need"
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
                  placeholder="Informasi Tambahan Jika diperlukan"
                  className="mt-1 w-full rounded-lg bg-gray-100 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-400 "
                />
              </div>
            </div>
          </fieldset>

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
