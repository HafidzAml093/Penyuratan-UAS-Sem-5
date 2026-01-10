import {
  UserCircleIcon,
  ShieldCheckIcon,
  DocumentTextIcon,
} from "@heroicons/react/24/outline";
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
            <DocumentTextIcon className="h-8 w-8" />
          </div>

          <h1 className="text-lg font-semibold text-gray-700">
            Sistem Pengajuan Surat
          </h1>

          <p className="text-sm text-gray-500 mt-1">
            Pilih peran Anda untuk melanjutkan
          </p>
        </header>

        {/* ===== Navigasi Pilihan Peran ===== */}
        <nav aria-label="Pilihan peran pengguna" className="space-y-4">
          <Link
            href="/mahasiswa"
            className="flex items-center w-full rounded-xl bg-indigo-600 text-white px-5 py-4 hover:bg-indigo-700 transition gap-2"
          >
            <UserCircleIcon className="h-6 w-6" />
            <div className="space-y-0.5">
              <p className="text-xl font-semibold">Mahasiswa</p>
              <p className="text-sm opacity-90">Untuk mengajukan surat</p>
            </div>
          </Link>

          <Link
            href="/admin/dashboard"
            className="flex items-center w-full rounded-xl border border-indigo-500 text-indigo-600 px-5 py-4 hover:bg-indigo-50 transition gap-2"
          >
            <ShieldCheckIcon className="h-6 w-6" />
            <div>
              <p className="text-xl font-semibold">Petugas Akademik</p>
              <p className="text-sm">Untuk mengelola pengajuan</p>
            </div>
          </Link>
        </nav>
      </article>
    </main>
  );
}
