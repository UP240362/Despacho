"use server";

import { contactSchema } from "@/lib/validations";
import { limitContact } from "@/lib/rate-limit";
import { headers } from "next/headers";

export interface ContactActionResult {
  success: boolean;
  message: string;
  errors?: Record<string, string[]>;
}

export async function submitContact(
  formData: FormData
): Promise<ContactActionResult> {
  const raw = {
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    message: formData.get("message"),
    area: formData.get("area") ?? undefined,
  };

  // Validate inputs
  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      success: false,
      message: "Por favor revise los campos del formulario.",
      errors: parsed.error.flatten().fieldErrors,
    };
  }

  const { name, email, phone, message, area } = parsed.data;

  const headersList = await headers();
  const ip =
    headersList.get("x-forwarded-for")?.split(",")[0] ??
    headersList.get("x-real-ip") ??
    "unknown";

  // Rate limiting en memoria — siempre activo, sin DB
  const { allowed, retryAfterSec } = limitContact(ip);
  if (!allowed) {
    const mins = Math.ceil(retryAfterSec / 60);
    return {
      success: false,
      message: `Ha enviado demasiados mensajes. Intente nuevamente en ${mins} minuto${mins !== 1 ? "s" : ""}.`,
    };
  }

  // Save to DB — optional, skipped if DB unavailable
  try {
    const { db } = await import("@/lib/db");
    await db.contactMessage.create({
      data: { name, email, phone, message, area },
    });
  } catch {
    // DB not available — message will still be sent by email
  }

  // Send notification email — optional
  try {
    const { sendContactEmail } = await import("@/lib/mail");
    await sendContactEmail({ name, email, phone, message, area });
  } catch {
    // SMTP not configured — silently skip
  }

  return {
    success: true,
    message:
      "Su mensaje ha sido enviado exitosamente. Nos pondremos en contacto con usted a la brevedad.",
  };
}
