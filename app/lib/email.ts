// Alasan: Fungsi reusable kirim email. Pakai Nodemailer (install: npm i nodemailer)
import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST, // smtp.gmail.com
  port: 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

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
  const text = `
    Halo ${nama} (NIM: ${nim}),
    
    Pengajuan ${jenis} Anda telah ${status.toLowerCase()}.
    ${reason ? `Alasan: ${reason}` : ""}
    
    Terima kasih.
  `;

  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to,
    subject,
    text,
  });
}
