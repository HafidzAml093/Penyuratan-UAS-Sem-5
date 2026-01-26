// Alasan: Enum untuk hindari typo status/jenis. Efisien & scalable.
export const STATUS = {
  DIAJUKAN: "Diajukan",
  DITINJAU: "Ditinjau",
  DITERIMA: "Diterima",
  DITOLAK: "Ditolak",
} as const;

export const JENIS_SURAT = {
  AKTIF_KULIAH: "Surat Keterangan Aktif Kuliah",
  IZIN_SAKIT: "Surat Izin Sakit",
  PEMINJAMAN_BARANG: "Surat Peminjaman Barang",
} as const;

// export const JENIS_SURAT_SLUG = {
//   AKTIF_KULIAH: "aktif-kuliah",
//   IZIN_SAKIT: "izin-sakit",
//   PEMINJAMAN_BARANG: "peminjaman-barang",
// } as const;
