// lib/email.ts
import nodemailer from "nodemailer";
import { generateSuratPDF } from "./pdf";

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: Number(process.env.EMAIL_PORT),
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

interface EmailAttachment {
  filename: string;
  content: Buffer | string;
  contentType: string;
}

export async function sendStatusEmail({
  to,
  nama,
  nim,
  jenis,
  status,
  reason = "",
}: {
  to: string;
  nama: string;
  nim: string;
  jenis: string;
  status: string;
  reason?: string;
}) {
  const subject = `Status Pengajuan ${jenis}: ${status}`;

  let text = `
Halo ${nama} (NIM: ${nim}),

Pengajuan ${jenis} Anda telah ${status.toLowerCase()}.
${reason ? `Alasan: ${reason}` : ""}

Terima kasih.
  `;

  const attachments: EmailAttachment[] = [];

  // Jika status "Diterima", attach PDF
  if (status === "Diterima") {
    const pdfBuffer = await generateSuratPDF({
      nama,
      nim,
      jenis,
      tanggal: new Date().toISOString(),
    });

    attachments.push({
      filename: `Surat_${jenis.replace(/-/g, "_")}_${nim}.pdf`,
      content: Buffer.from(pdfBuffer),
      contentType: "application/pdf",
    });

    text += "\n\nLampiran: Surat resmi dalam format PDF telah terlampir.";
  }

  await transporter.sendMail({
    from: `"Admin Penyuratan" <${process.env.EMAIL_USER}>`,
    to,
    subject,
    text,
    attachments,
  });
}
