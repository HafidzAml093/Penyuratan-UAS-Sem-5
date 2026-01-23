import { supabaseServer } from "@/app/lib/supabase";
export async function cleanupOldSurat() {
  const sevenDaysAgo = new Date(
    Date.now() - 7 * 24 * 60 * 60 * 1000,
  ).toISOString();
  await supabaseServer
    .from("surat")
    .delete()
    .lt("created_at", sevenDaysAgo)
    .in("status", ["Diterima", "Ditolak"]);
}
