export default function AktifKuliahForm() {
  return (
    <article className="bg-white rounded-2xl shadow p-8">
      <header className="mb-6">
        <h1 className="text-xl font-semibold">Surat Aktif Kuliah</h1>
        <p className="text-sm text-gray-500">
          Formulir pengajuan surat keterangan aktif kuliah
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

          <label>
            <span>Fakultas</span>
            <input className="input" />
          </label>

          <label>
            <span>Program Studi</span>
            <input className="input" />
          </label>
        </fieldset>

        <label>
          <span>Keterangan Tambahan</span>
          <textarea className="input" />
        </label>

        <footer className="flex justify-end gap-3">
          <button className="btn-secondary">Batal</button>
          <button className="btn-primary">Kirim Pengajuan</button>
        </footer>
      </form>
    </article>
  );
}
