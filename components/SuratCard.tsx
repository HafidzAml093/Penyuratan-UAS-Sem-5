// components/SuratCard.tsx
"use client";

import { useRouter } from "next/navigation";
import { Surat } from "@/app/lib/utils/types";
import { STATUS } from "@/app/lib/utils/constants";

interface SuratCardProps {
  surat: Surat;
}

export default function SuratCard({ surat }: SuratCardProps) {
  const router = useRouter();

  const handleClickDetail = async () => {
    // Jika status masih "Diajukan", ubah ke "Ditinjau" otomatis
    if (surat.status === STATUS.DIAJUKAN) {
      try {
        const res = await fetch("/api/surat", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            id: surat.id,
            status: "Ditinjau",
          }),
        });

        if (!res.ok) throw new Error("Gagal update status");

        // Optimistic update: ubah status di UI dulu
        surat.status = "Ditinjau";
      } catch (err) {
        console.error("Gagal update status otomatis:", err);
        // Tidak perlu alert, biarkan user tetap masuk detail
      }
    }

    // Navigasi ke halaman detail
    router.push(`/admin/surat/${surat.id}`);
  };

  const { jenis, nama, nim, status, created_at } = surat;

  const statusColor =
    status === STATUS.DITERIMA
      ? "text-green-600"
      : status === STATUS.DITOLAK
        ? "text-red-600"
        : status === "Ditinjau"
          ? "text-purple-600"
          : "text-yellow-600";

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

      <button
        onClick={handleClickDetail}
        className="text-indigo-600 hover:text-indigo-800 hover:underline text-sm font-medium mt-2 inline-block text-left"
      >
        Lihat Detail & Ubah Status →
      </button>
    </div>
  );
}
