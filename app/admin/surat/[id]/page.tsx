// app/admin/surat/[id]/page.tsx
"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { Surat } from "@/app/lib/utils/types"; // sesuaikan path
import {
  DocumentTextIcon,
  UserIcon,
  EnvelopeIcon,
  CalendarIcon,
  InformationCircleIcon,
} from "@heroicons/react/24/outline";
import Link from "next/link";
import ButtonApproveReject from "@/components/ButtonApproveReject";

export default function SuratDetailPage() {
  const params = useParams();
  const router = useRouter();

  const [surat, setSurat] = useState<Surat | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchSurat = async () => {
      const id = params?.id;

      // Validasi super ketat
      if (
        !id ||
        typeof id !== "string" ||
        id.trim() === "" ||
        id === "undefined"
      ) {
        setError("ID surat tidak valid atau tidak ditemukan di URL");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const res = await fetch(`/api/surat/${id}`, {
          method: "GET",
          headers: { "Content-Type": "application/json" },
          cache: "no-store",
        });

        if (!res.ok) {
          const errData = await res.json();
          throw new Error(errData.error || "Gagal memuat detail surat");
        }

        const data: Surat = await res.json();
        setSurat(data);
      } catch (err: unknown) {
        const errorMessage =
          err instanceof Error
            ? err.message
            : "Terjadi kesalahan tidak diketahui";
        setError(errorMessage);
      } finally {
        setLoading(false);
      }
    };

    // Jalankan fetch hanya jika id sudah valid
    if (
      params?.id &&
      typeof params.id === "string" &&
      params.id.trim() !== ""
    ) {
      fetchSurat();
    } else {
      // Retry setelah 300ms jika id belum siap (race condition fix)
      const timer = setTimeout(() => {
        if (
          params?.id &&
          typeof params.id === "string" &&
          params.id.trim() !== ""
        ) {
          fetchSurat();
        }
      }, 300);

      return () => clearTimeout(timer);
    }
  }, [params?.id]);

  const handleApprove = async () => {
    const id = params?.id;
    if (!id || typeof id !== "string" || id.trim() === "")
      return alert("ID surat tidak tersedia");

    if (!confirm("Yakin ingin MENYETUJUI surat ini?")) return;

    try {
      const res = await fetch("/api/surat", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id,
          status: "Diterima",
        }),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || "Gagal menyetujui");
      }

      alert("Surat berhasil disetujui");
      router.refresh();
      router.push("/admin/dashboard");
    } catch (err: unknown) {
      const errorMessage =
        err instanceof Error ? err.message : "Gagal menyetujui";
      alert(errorMessage);
    }
  };

  const handleReject = async () => {
    const id = params?.id;
    if (!id || typeof id !== "string" || id.trim() === "")
      return alert("ID surat tidak tersedia");

    const reason = prompt("Masukkan alasan penolakan (wajib diisi):");

    if (!reason?.trim()) {
      alert("Alasan penolakan wajib diisi");
      return;
    }

    if (!confirm("Yakin ingin MENOLAK surat ini?")) return;

    try {
      const res = await fetch("/api/surat", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id,
          status: "Ditolak",
          reason: reason.trim(),
        }),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || "Gagal menolak");
      }

      alert("Surat berhasil ditolak");
      router.refresh();
      router.push("/admin/dashboard");
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : "Gagal menolak";
      alert(errorMessage);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (error || !surat) {
    return (
      <div className="min-h-screen flex items-center justify-center p-8">
        <div className="text-center text-red-600">
          <InformationCircleIcon className="h-16 w-16 mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-2">Gagal memuat data</h2>
          <p>{error || "Surat tidak ditemukan"}</p>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
        {/* Header */}
        <div className="bg-linear-to-r from-indigo-600 to-purple-600 px-8 py-6 text-white flex items-center justify-between">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold">{surat.jenis}</h1>
            <p className="mt-2 opacity-90">
              Diajukan pada {new Date(surat.created_at).toLocaleString("id-ID")}
            </p>
          </div>

          <div>
            <div>
              <Link
                href="/admin/dashboard"
                className="text-sm border border-white/30 rounded-lg px-4 py-2 hover:bg-white/10 transition"
              >
                ← Kembali
              </Link>
            </div>
          </div>
        </div>

        {/* Info Utama */}
        <div className="p-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-start gap-4">
              <UserIcon className="h-7 w-7 text-indigo-600 mt-1 shrink-0" />
              <div>
                <p className="text-sm text-gray-500 font-medium">
                  Nama Mahasiswa
                </p>
                <p className="text-lg text-gray-700  font-semibold">
                  {surat.nama}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <DocumentTextIcon className="h-7 w-7 text-indigo-600 mt-1 shrink-0" />
              <div>
                <p className="text-sm text-gray-500 font-medium">NIM</p>
                <p className="text-lg text-gray-700  font-semibold">
                  {surat.nim}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <EnvelopeIcon className="h-7 w-7 text-indigo-600 mt-1 shrink-0" />
              <div>
                <p className="text-sm text-gray-500 font-medium">Email</p>
                <p className="text-lg text-gray-700 font-semibold">
                  {surat.email}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <CalendarIcon className="h-7 w-7 text-indigo-600 mt-1 shrink-0" />
              <div>
                <p className="text-sm text-gray-500 font-medium">
                  Status Saat Ini
                </p>
                <p
                  className={`text-lg font-bold ${
                    surat.status === "Diterima"
                      ? "text-green-600"
                      : surat.status === "Ditolak"
                        ? "text-red-600"
                        : "text-amber-600"
                  }`}
                >
                  {surat.status}
                  {surat.reason && (
                    <span className="block text-sm font-normal">
                      ({surat.reason})
                    </span>
                  )}
                </p>
              </div>
            </div>
          </div>

          {/* Detail Formulir (JSON) */}
          <div className="border-t pt-8">
            <h3 className="text-xl font-semibold mb-4 text-gray-500 ">
              Detail Pengajuan
            </h3>
            <div className="bg-gray-50 p-6 rounded-xl overflow-auto max-h-96">
              <pre className="text-sm text-gray-800 whitespace-pre-wrap font-mono">
                {JSON.stringify(surat.data, null, 2)}
              </pre>
            </div>
          </div>

          {/* Tombol Aksi */}
          {(surat.status === "Diajukan" || surat.status === "Ditinjau") && (
            <div className="pt-8 border-t flex justify-center gap-6">
              <ButtonApproveReject
                onApprove={handleApprove}
                onReject={handleReject}
              />
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
