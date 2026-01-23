import { NextResponse } from "next/server";
import { supabaseServer } from "@/app/lib/supabase";
import { sendStatusEmail } from "@/app/lib/email";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const { jenis, nim, nama, email, data } = body;

    // Validasi dasar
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

    // ===== Validasi per jenis surat =====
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

    // ===== Insert ke database =====
    const { error } = await supabaseServer.from("surat").insert({
      jenis,
      nim,
      nama,
      email,
      data,
      status: "menunggu",
    });

    if (error) {
      console.error("Supabase error", error);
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
    console.error("Server error", err);
    return NextResponse.json(
      { error: "Terjadi kesalahan server" },
      { status: 500 },
    );
  }
}

export async function PUT(request: Request) {
  try {
    const { id, status, reason } = await request.json();

    // Update status & reason
    const { error: updateError } = await supabaseServer
      .from("surat")
      .update({ status, reason: reason || null })
      .eq("id", id);

    if (updateError) {
      console.error("Supabase update error:", updateError);
      return NextResponse.json({ error: updateError.message }, { status: 500 });
    }

    // Ambil data surat terbaru untuk kirim email
    const { data: updatedSurat, error: fetchError } = await supabaseServer
      .from("surat")
      .select("*")
      .eq("id", id)
      .single();

    if (fetchError || !updatedSurat) {
      console.error("Gagal mengambil data surat untuk email:", fetchError);
      // Tetap lanjut, tapi log error
    } else {
      await sendStatusEmail({
        to: updatedSurat.email,
        nama: updatedSurat.nama,
        nim: updatedSurat.nim,
        jenis: updatedSurat.jenis,
        status,
        reason,
      });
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
