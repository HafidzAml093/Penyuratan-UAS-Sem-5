export default function PeminjamanBarangForm() {
  return (
    <article className="bg-white rounded-2xl shadow p-8">
      <header className="mb-6">
        <h1 className="text-xl font-semibold">Peminjaman Barang</h1>
        <p className="text-sm text-gray-500">
          Formulir pengajuan peminjaman barang
        </p>
      </header>

      <form className="space-y-6">
        <fieldset className="grid md:grid-cols-2 gap-4">
          <label>
            <span>Nama Lengkap</span>
            <input className="input" required />
          </label>

          <label>
            <span>NIM</span>
            <input className="input" required />
          </label>
        </fieldset>

        <fieldset className="grid md:grid-cols-2 gap-4">
          <label>
            <span>Nama Barang</span>
            <input className="input" />
          </label>

          <label>
            <span>Jumlah</span>
            <input type="number" className="input" />
          </label>
        </fieldset>

        <footer className="flex justify-end gap-3">
          <button className="btn-secondary">Batal</button>
          <button className="btn-primary">Kirim Pengajuan</button>
        </footer>
      </form>
    </article>
  );
}
