// lib/pdf.ts
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";

export async function generateSuratPDF({
  nama,
  nim,
  jenis,
  tanggal,
}: {
  nama: string;
  nim: string;
  jenis: string;
  tanggal: string;
}): Promise<Uint8Array> {
  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage([595, 842]); // A4 size

  const helvetica = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const helveticaBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

  const { width, height } = page.getSize();
  const fontSize = 12;
  const margin = 50;

  // Kop surat (contoh sederhana)
  page.drawText("UNIVERSITAS KYM", {
    x: margin,
    y: height - margin,
    size: 18,
    font: helveticaBold,
    color: rgb(0, 0, 0),
  });

  page.drawText("DIVISI AKADEMIK DAN KEMAHASISWAAN", {
    x: margin,
    y: height - margin - 20,
    size: 10,
    font: helvetica,
    color: rgb(0, 0, 0),
  });

  page.drawLine({
    start: { x: margin, y: height - margin - 35 },
    end: { x: width - margin, y: height - margin - 35 },
    thickness: 1,
    color: rgb(0, 0, 0),
  });

  // Judul surat
  page.drawText(`SURAT ${jenis.toUpperCase()}`, {
    x: width / 2 - 100,
    y: height - margin - 80,
    size: 16,
    font: helveticaBold,
    color: rgb(0, 0, 0),
  });

  // Isi surat
  const lines = [
    `Kepada Yth. ${nama}`,
    `NIM: ${nim}`,
    "",
    `Dengan ini kami menyatakan bahwa pengajuan ${jenis} Anda`,
    `telah ${tanggal === new Date().toISOString() ? "disetujui" : "diproses"}.`,
    "",
    "Terima kasih atas perhatiannya.",
    "",
    "Yogyakarta, " + new Date().toLocaleDateString("id-ID"),
    "",
    "Mengetahui,",
    "Kepala Administrasi",
    "",
    "(Tanda Tangan Digital)",
  ];

  let yPos = height - margin - 140;
  for (const line of lines) {
    page.drawText(line, {
      x: margin,
      y: yPos,
      size: fontSize,
      font: helvetica,
      color: rgb(0, 0, 0),
    });
    yPos -= fontSize + 6;
  }

  const pdfBytes = await pdfDoc.save();
  return pdfBytes;
}
