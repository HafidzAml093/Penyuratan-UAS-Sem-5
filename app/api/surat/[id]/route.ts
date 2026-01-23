// app/api/surat/[id]/route.ts
import { NextResponse } from "next/server";
import { supabaseServer } from "@/app/lib/supabase"; // sesuaikan path

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;

    const { data: surat, error } = await supabaseServer
      .from("surat")
      .select("*")
      .eq("id", id)
      .single();

    if (error || !surat) {
      console.error("Supabase error:", error);
      return NextResponse.json(
        { error: "Surat tidak ditemukan" },
        { status: 404 },
      );
    }

    return NextResponse.json(surat);
  } catch (err: unknown) {
    console.error("Server error:", err);
    return NextResponse.json(
      { error: "Terjadi kesalahan server" },
      { status: 500 },
    );
  }
}
