// components/SuratCard.tsx
import Link from "next/link";
import { Surat } from "@/app/lib/utils/types"; // pastikan path benar sesuai strukturmu
import { STATUS } from "@/app/lib/utils/constants";

interface SuratCardProps {
  surat: Surat;
}

export default function SuratCard({ surat }: SuratCardProps) {
  // Optional: destructuring untuk kode lebih bersih & mudah dibaca
  const { id, jenis, nama, nim, status, created_at } = surat;

  // Tentukan warna status berdasarkan nilai
  const statusColor =
    status === STATUS.DITERIMA
      ? "text-green-600"
      : status === STATUS.DITOLAK
        ? "text-red-600"
        : "text-yellow-600"; // default untuk Diajukan / Diproses / Ditinjau

  return (
    <div className="bg-white rounded-xl shadow p-5 flex flex-col gap-3 hover:shadow-lg transition-shadow">
      <h3 className="font-semibold text-lg text-gray-800">{jenis}</h3>

      <div className="text-sm text-gray-700 space-y-1">
        <p>
          <span className="font-medium">Nama:</span> {nama}
        </p>
        <p>
          <span className="font-medium">NIM:</span> {nim}
        </p>
      </div>

      <p className={`font-medium ${statusColor}`}>Status: {status}</p>

      <p className="text-sm text-gray-500">
        Diajukan:{" "}
        {new Date(created_at).toLocaleDateString("id-ID", {
          day: "numeric",
          month: "long",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        })}
      </p>

      <Link
        href={`/admin/surat/${id}`}
        className="text-indigo-600 hover:text-indigo-800 hover:underline text-sm font-medium mt-2 inline-block"
      >
        Lihat Detail & Ubah Status →
      </Link>
    </div>
  );
}
