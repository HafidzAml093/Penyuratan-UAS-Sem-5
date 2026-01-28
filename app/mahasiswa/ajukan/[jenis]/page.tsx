// app/mahasiswa/ajukan/[jenis]/page.tsx
import { notFound } from "next/navigation";
import IzinSakitForm from "@/components/forms/IzinSakitForm";
import AktifKuliahForm from "@/components/forms/AktifKuliahForm";
import PeminjamanBarangForm from "@/components/forms/PeminjamanBarangForm";

const validJenis = ["izin-sakit", "aktif-kuliah", "peminjaman-barang"] as const;

type JenisSurat = (typeof validJenis)[number];

type Props = {
  params: Promise<{
    jenis: string;
  }>;
};

export default async function AjukanSuratPage({ params }: Props) {
  const { jenis } = await params;

  // Validasi jenis surat yang diizinkan (bisa ditambah di constants.ts nanti)

  if (!validJenis.includes(jenis as JenisSurat)) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-slate-100 px-6 py-10">
      <section className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl p-8">
        <h1 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          Pengajuan Surat{" "}
          {jenis
            .split("-")
            .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
            .join(" ")}
        </h1>

        {jenis === "izin-sakit" && <IzinSakitForm />}
        {jenis === "aktif-kuliah" && <AktifKuliahForm />}
        {jenis === "peminjaman-barang" && <PeminjamanBarangForm />}
      </section>
    </main>
  );
}
