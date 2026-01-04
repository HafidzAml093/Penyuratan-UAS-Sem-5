import Link from "next/link";

const SURAT_LIST = [
  {
    slug: "izin-sakit",
    title: "Surat Izin Sakit",
    description: "Ajukan surat keterangan izin sakit",
    color: "bg-red-500",
  },
  {
    slug: "aktif-kuliah",
    title: "Surat Aktif Kuliah",
    description: "Ajukan surat keterangan aktif kuliah",
    color: "bg-blue-500",
  },
  {
    slug: "peminjaman-barang",
    title: "Peminjaman Barang",
    description: "Ajukan surat peminjaman barang",
    color: "bg-green-500",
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
              📄
            </div>
            <div>
              <h1 className="text-lg font-semibold">Sistem Pengajuan Surat</h1>
              <p className="text-sm text-gray-500">
                Selamat datang di portal pengajuan surat
              </p>
            </div>
          </div>

          <nav aria-label="Aksi halaman">
            <Link
              href="/"
              className="text-sm border rounded-lg px-4 py-2 hover:bg-gray-100"
            >
              ← Ganti Peran
            </Link>
          </nav>
        </header>

        {/* ===== Section Status Pengajuan ===== */}
        <section
          aria-labelledby="status-pengajuan"
          className="rounded-2xl bg-linear-to-r from-indigo-500 to-purple-600 text-white p-6 shadow"
        >
          <div className="flex justify-between items-center">
            <div>
              <h2 id="status-pengajuan" className="text-lg font-semibold">
                Status Pengajuan
              </h2>
              <p className="text-sm opacity-90">
                Lihat progress pengajuan surat Anda
              </p>
            </div>

            <div className="text-right">
              <div className="text-3xl font-bold">0</div>
              <p className="text-sm opacity-90">Total Pengajuan</p>
            </div>
          </div>
        </section>

        {/* ===== Section Jenis Surat ===== */}
        <section aria-labelledby="jenis-surat" className="space-y-4">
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
                    📄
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
        </section>
      </div>
    </main>
  );
}
