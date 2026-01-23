// lib/utils/types.ts
export interface Surat {
  id: string;
  nim: string;
  nama: string;
  email: string;
  jenis: string;
  status: string;
  data: Record<string, unknown>; // atau lebih spesifik jika tahu bentuknya
  created_at: string;
  reason?: string | null;
}
