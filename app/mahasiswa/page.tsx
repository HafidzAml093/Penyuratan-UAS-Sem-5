import Link from "next/link";
import {
  DocumentTextIcon,
  ClipboardIcon,
  BriefcaseIcon,
  ClockIcon,
  BackspaceIcon,
} from "@heroicons/react/24/outline";

const SURAT_LIST = [
  {
    slug: "izin-sakit",
    title: "Surat Izin Sakit",
    description: "Ajukan surat keterangan izin sakit",
    color: "bg-red-500",
    icon: <ClipboardIcon className="h-6 w-6" />,
  },
  {
    slug: "aktif-kuliah",
    title: "Surat Aktif Kuliah",
    description: "Ajukan surat keterangan aktif kuliah",
    color: "bg-blue-500",
    icon: <DocumentTextIcon className="h-6 w-6" />,
  },
  {
    slug: "peminjaman-barang",
    title: "Peminjaman Barang",
    description: "Ajukan surat peminjaman barang",
    color: "bg-green-500",
    icon: <BriefcaseIcon className="h-6 w-6" />,
  },
];

export default function MahasiswaPage() {
  return (
    <main className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100 px-6 py-10">
      <div className="max-w-6xl mx-auto space-y-10">
        {/* ===== Header Halaman ===== */}
        <header className="bg-white rounded-2xl shadow p-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div
              className="w-12 h-12 rounded-full bg-indigo-600 text-white flex items-center justify-center"
              aria-hidden="true"
            >
              <DocumentTextIcon className="h-8 w-8" />
            </div>
            <div>
              <h1 className="text-lg font-semibold text-gray-700">
                Sistem Pengajuan Surat
              </h1>
              <p className="text-sm text-gray-500">
                Selamat datang di portal pengajuan surat
              </p>
            </div>
          </div>

          <div aria-label="Aksi halaman">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm border border-gray-300 rounded-lg px-4 py-2 hover:bg-gray-100 text-gray-500"
            >
              <BackspaceIcon className="h-5 w-5" /> Ganti Peran
            </Link>
          </div>
        </header>

        {/* ===== Section Status Pengajuan ===== */}
        <section
          aria-labelledby="status-pengajuan"
          className="rounded-2xl bg-linear-to-r from-indigo-500 to-purple-600 text-white p-6 shadow"
        >
          <div className="flex items-center gap-4">
            {/* ICON */}
            <div className="relative w-14 h-14 flex items-center justify-center shrink-0">
              <div className="absolute inset-0 rounded-full bg-white/20" />

              <ClockIcon className="w-7 h-7 text-white " />
            </div>

            {/* TEXT */}
            <Link href="/mahasiswa/status">
              <h2 id="status-pengajuan" className="text-lg font-semibold">
                Status Pengajuan
              </h2>
              <p className="text-sm opacity-90">
                Lihat progress pengajuan surat Anda
              </p>
            </Link>
          </div>
        </section>

        {/* ===== Section Jenis Surat ===== */}
        <section
          aria-labelledby="jenis-surat"
          className="space-y-4 text-gray-700"
        >
          <h2 id="jenis-surat" className="text-lg font-semibold">
            Pilih Jenis Surat
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SURAT_LIST.map((surat) => (
              <article
                key={surat.slug}
                className="bg-white rounded-2xl shadow p-6 flex flex-col justify-between"
              >
                <header className="space-y-2">
                  <div
                    className={`w-12 h-12 rounded-xl ${surat.color} text-white flex items-center justify-center`}
                    aria-hidden="true"
                  >
                    {surat.icon}
                  </div>
                  <h3 className="font-semibold">{surat.title}</h3>
                  <p className="text-sm text-gray-500">{surat.description}</p>
                </header>

                <footer className="mt-6">
                  <Link
                    href={`/mahasiswa/ajukan/${surat.slug}`}
                    className={`block text-center text-white rounded-lg py-2 ${surat.color}`}
                  >
                    Buat Pengajuan
                  </Link>
                </footer>
              </article>
            ))}
          </div>

          <aside className="bg-indigo-50 border border-indigo-200 rounded-xl p-4 text-sm text-indigo-800 space-y-1">
            <h3 className="text-indigo-900 mb-2 ">Catatan:</h3>
            <ul className="text-sm text-indigo-800 space-y-1">
              <li>
                Pastikan data yang terisi sudah benar sebelum mengirim kemajuan
              </li>
              <li>
                Status Pengajuan dapat dilihat melalui menu &ldquo;Status
                Pengajuan&ldquo;
              </li>
              <li>Proses Verifikasi membutuhkan waktu kerja 1-3 hari</li>
            </ul>
          </aside>
        </section>
      </div>
    </main>
  );
}
