import { notFound } from "next/navigation";
import IzinSakitForm from "@/components/forms/IzinSakitForm";
import AktifKuliahForm from "@/components/forms/AktifKuliahForm";
import PeminjamanBarangForm from "@/components/forms/PeminjamanBarangForm";

type Props = {
  params: Promise<{
    jenis: string;
  }>;
};

export default async function AjukanSuratPage({ params }: Props) {
  const { jenis } = await params;

  if (!["izin-sakit", "aktif-kuliah", "peminjaman-barang"].includes(jenis)) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-slate-100 px-6 py-10">
      <section className="max-w-4xl mx-auto">
        {jenis === "izin-sakit" && <IzinSakitForm />}
        {jenis === "aktif-kuliah" && <AktifKuliahForm />}
        {jenis === "peminjaman-barang" && <PeminjamanBarangForm />}
      </section>
    </main>
  );
}
