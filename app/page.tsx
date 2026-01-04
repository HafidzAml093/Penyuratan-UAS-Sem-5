import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-linear-to-br from-blue-50 to-indigo-100 px-4">
      <article className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
        {/* ===== Header / Identitas Sistem ===== */}
        <header className="flex flex-col items-center text-center mb-8">
          <div
            className="w-14 h-14 rounded-full bg-indigo-600 flex items-center justify-center text-white mb-4"
            aria-hidden="true"
          >
            📄
          </div>

          <h1 className="text-xl font-semibold">Sistem Pengajuan Surat</h1>

          <p className="text-sm text-gray-500 mt-1">
            Pilih peran Anda untuk melanjutkan
          </p>
        </header>

        {/* ===== Navigasi Pilihan Peran ===== */}
        <nav aria-label="Pilihan peran pengguna" className="space-y-4">
          <Link
            href="/mahasiswa"
            className="block w-full rounded-xl bg-indigo-600 text-white px-5 py-4 hover:bg-indigo-700 transition"
          >
            <strong className="block font-semibold">Mahasiswa</strong>
            <span className="text-sm opacity-90">Untuk mengajukan surat</span>
          </Link>

          <Link
            href="/admin/login"
            className="block w-full rounded-xl border border-indigo-500 text-indigo-600 px-5 py-4 hover:bg-indigo-50 transition"
          >
            <strong className="block font-semibold">Petugas Akademik</strong>
            <span className="text-sm">Untuk mengelola pengajuan</span>
          </Link>
        </nav>
      </article>
    </main>
  );
}
