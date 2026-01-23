import { NextResponse } from "next/server";
import { supabaseServer } from "@/app/lib/supabase";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const nim = searchParams.get("nim");
  if (!nim)
    return NextResponse.json({ error: "NIM required" }, { status: 400 });

  const { data, error } = await supabaseServer
    .from("surat")
    .select("status")
    .eq("nim", nim)
    .single();
  if (error) {
    console.error("Supabase Error:", error);
    return NextResponse.json(
      { error: error.message || "Not Found" },
      { status: 404 },
    );
  }
  if (!data)
    return NextResponse.json({ error: "Not Surat Found" }, { status: 404 });
  return NextResponse.json({ status: data.status });
}
