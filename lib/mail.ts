import nodemailer from "nodemailer";
import { sanitizeString } from "@/lib/utils";

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT ?? 587),
  secure: process.env.SMTP_SECURE === "true",
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

interface ContactEmailParams {
  name: string;
  email: string;
  phone: string;
  message: string;
  area?: string;
}

export async function sendContactEmail(params: ContactEmailParams) {
  const safeName = sanitizeString(params.name);
  const safeMessage = sanitizeString(params.message);
  const safeArea = params.area ? sanitizeString(params.area) : "No especificada";

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #0B0B0B; color: #F5F5F5; padding: 32px; border-radius: 8px;">
      <h1 style="color: #C8A96B; font-size: 24px; margin-bottom: 24px;">Nuevo mensaje de contacto</h1>
      <table style="width: 100%; border-collapse: collapse;">
        <tr><td style="padding: 8px 0; color: #A1A1AA;">Nombre:</td><td style="padding: 8px 0;">${safeName}</td></tr>
        <tr><td style="padding: 8px 0; color: #A1A1AA;">Email:</td><td style="padding: 8px 0;">${params.email}</td></tr>
        <tr><td style="padding: 8px 0; color: #A1A1AA;">Teléfono:</td><td style="padding: 8px 0;">${params.phone}</td></tr>
        <tr><td style="padding: 8px 0; color: #A1A1AA;">Área:</td><td style="padding: 8px 0;">${safeArea}</td></tr>
      </table>
      <div style="margin-top: 24px; padding: 16px; background: #121212; border-radius: 8px; border-left: 3px solid #C8A96B;">
        <p style="color: #A1A1AA; margin-bottom: 8px;">Mensaje:</p>
        <p style="white-space: pre-wrap;">${safeMessage}</p>
      </div>
      <p style="margin-top: 24px; color: #A1A1AA; font-size: 12px;">Defensa Jurídica — Sistema de contacto automatizado</p>
    </div>
  `;

  await transporter.sendMail({
    from: `"Defensa Jurídica" <${process.env.SMTP_FROM}>`,
    to: process.env.CONTACT_EMAIL,
    subject: `Nuevo contacto de ${safeName} — Defensa Jurídica`,
    html,
    replyTo: params.email,
  });
}
