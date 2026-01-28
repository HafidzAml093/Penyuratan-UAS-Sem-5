import { NextResponse } from "next/server";
import { supabaseServer } from "@/app/lib/supabase";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const nim = searchParams.get("nim");
  const jenis = searchParams.get("jenis");

  if (!nim || !jenis) {
    return NextResponse.json(
      { error: "NIM dan jenis surat wajib diisi" },
      { status: 400 },
    );
  }

  try {
    const { data, error } = await supabaseServer
      .from("surat")
      .select("status, created_at")
      .eq("nim", nim)
      .eq("jenis", jenis)
      .order("created_at", { ascending: false }) // ambil yang terbaru jika ada duplikat
      .limit(1)
      .single();

    if (error || !data) {
      console.error("Supabase error:", error);
      return NextResponse.json(
        { error: "Pengajuan tidak ditemukan untuk NIM dan jenis surat ini" },
        { status: 404 },
      );
    }

    return NextResponse.json({
      status: data.status,
      created_at: data.created_at,
    });
  } catch (err: unknown) {
    console.error("Server error:", err);
    return NextResponse.json(
      { error: "Terjadi kesalahan server" },
      { status: 500 },
    );
  }
}
