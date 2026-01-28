import { NextResponse } from "next/server";
import { supabaseServer } from "@/app/lib/supabase";
import { sendStatusEmail } from "@/app/lib/email";
import { STATUS } from "@/app/lib/utils/constants";

export async function GET() {
  try {
    const { data: surats, error } = await supabaseServer
      .from("surat")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Supabase GET error:", error);
      return NextResponse.json(
        { error: "Gagal memuat pengajuan" },
        { status: 500 },
      );
    }

    return NextResponse.json(surats || []);
  } catch (err: unknown) {
    console.error("GET handler error:", err);
    return NextResponse.json(
      { error: "Terjadi kesalahan server" },
      { status: 500 },
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { jenis, nim, nama, email, data } = body;

    // 1. Validasi dasar
    if (
      !jenis ||
      !nim ||
      !nama ||
      !email ||
      !data ||
      typeof data !== "object"
    ) {
      return NextResponse.json(
        { message: "Data wajib tidak lengkap atau invalid" },
        { status: 400 },
      );
    }

    // 2. Validasi per jenis surat (kode lama tetap)
    switch (jenis) {
      case "izin-sakit": {
        const { tanggalMulaiSakit, tanggalSelesaiSakit } = data;
        if (!tanggalMulaiSakit || !tanggalSelesaiSakit) {
          return NextResponse.json(
            { message: "Tanggal sakit wajib diisi" },
            { status: 400 },
          );
        }
        const startDate = new Date(tanggalMulaiSakit);
        const endDate = new Date(tanggalSelesaiSakit);
        if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())) {
          return NextResponse.json(
            { message: "Format tanggal invalid" },
            { status: 400 },
          );
        }
        if (startDate > endDate) {
          return NextResponse.json(
            { message: "Rentang tanggal sakit tidak valid" },
            { status: 400 },
          );
        }
        break;
      }

      case "aktif-kuliah": {
        const { semester, tahunAjaran, keperluan } = data;
        if (!semester || !tahunAjaran || !keperluan) {
          return NextResponse.json(
            { message: "Data Akademik wajib diisi" },
            { status: 400 },
          );
        }
        break;
      }

      case "peminjaman-barang": {
        const { items, tanggalPinjam, tanggalKembali } = data;
        if (!Array.isArray(items) || items.length === 0) {
          return NextResponse.json(
            { message: "Minimal satu barang harus dipinjam" },
            { status: 400 },
          );
        }
        const invalidItem = items.some((item) => !item.name || item.qty < 1);
        if (invalidItem) {
          return NextResponse.json(
            { error: "Data barang tidak valid" },
            { status: 400 },
          );
        }
        if (!tanggalPinjam || !tanggalKembali) {
          return NextResponse.json(
            { message: "Tanggal pinjam & kembali wajib diisi" },
            { status: 400 },
          );
        }
        if (tanggalPinjam > tanggalKembali) {
          return NextResponse.json(
            { error: "Tanggal kembali tidak boleh sebelum tanggal pinjam" },
            { status: 400 },
          );
        }
        break;
      }

      default:
        return NextResponse.json(
          { message: "Jenis surat tidak valid" },
          { status: 400 },
        );
    }

    // 3. VALIDASI UNIK: Satu NIM hanya boleh punya satu pengajuan aktif per jenis
    const activeStatuses = ["Diajukan", "Diproses", "Ditinjau"];

    const { data: existing, error: checkError } = await supabaseServer
      .from("surat")
      .select("id, status, created_at")
      .eq("nim", nim)
      .eq("jenis", jenis)
      .in("status", activeStatuses)
      .order("created_at", { ascending: false })
      .limit(1);

    if (checkError) {
      console.error("Check existing error:", checkError);
      return NextResponse.json(
        { message: "Gagal memeriksa pengajuan sebelumnya" },
        { status: 500 },
      );
    }

    if (existing && existing.length > 0) {
      const existingSurat = existing[0];
      return NextResponse.json(
        {
          message: `Anda sudah memiliki pengajuan ${jenis} yang masih ${existingSurat.status} (diajukan pada ${new Date(existingSurat.created_at).toLocaleString("id-ID")}). Silakan tunggu sampai selesai atau hubungi admin.`,
        },
        { status: 409 }, // Conflict
      );
    }

    // 4. Jika lolos semua validasi → insert baru
    const { error: insertError } = await supabaseServer.from("surat").insert({
      jenis,
      nim,
      nama,
      email,
      data,
      status: "Diajukan",
    });

    if (insertError) {
      console.error("Insert error:", insertError);
      return NextResponse.json(
        { message: "Gagal menyimpan data" },
        { status: 500 },
      );
    }

    return NextResponse.json(
      { message: "Pengajuan berhasil dikirim" },
      { status: 201 },
    );
  } catch (err) {
    console.error("Server error:", err);
    return NextResponse.json(
      { error: "Terjadi kesalahan server" },
      { status: 500 },
    );
  }
}

export async function PUT(request: Request) {
  try {
    const { id, status, reason } = await request.json();

    if (!id || !status) {
      return NextResponse.json(
        { error: "ID dan status wajib diisi" },
        { status: 400 },
      );
    }

    // Update status & reason
    const { error: updateError } = await supabaseServer
      .from("surat")
      .update({ status })
      .eq("id", id);

    if (updateError) {
      console.error("Supabase update error:", updateError);
      return NextResponse.json({ error: updateError.message }, { status: 500 });
    }

    // Ambil data surat terbaru untuk kirim email
    if (status === STATUS.DITERIMA || status === STATUS.DITOLAK) {
      const { data: surat } = await supabaseServer
        .from("surat")
        .select("*")
        .eq("id", id)
        .single();

      if (surat) {
        await sendStatusEmail({
          to: surat.email,
          nama: surat.nama,
          nim: surat.nim,
          jenis: surat.jenis,
          status,
          reason,
        });
      }
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("PUT handler error:", err);
    return NextResponse.json(
      { error: "Terjadi kesalahan server" },
      { status: 500 },
    );
  }
}
