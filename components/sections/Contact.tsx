"use client";

import { useRef, useState, useTransition } from "react";
import { motion, useInView } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Phone, Mail, MapPin, Clock, CheckCircle2, AlertCircle, MessageCircle } from "lucide-react";
import { contactSchema, type ContactFormData } from "@/lib/validations";
import { submitContact } from "@/actions/contact";

const WA_NUMBER = "524492728415";

function buildWhatsAppMessage(data: ContactFormData): string {
  const area = data.area ? `⚖️ *Área:* ${data.area}\n` : "";
  const text = [
    "🔔 *Nueva consulta — Defensa Legal*",
    "",
    `👤 *Nombre:* ${data.name}`,
    `📱 *Teléfono:* ${data.phone}`,
    `📧 *Correo:* ${data.email}`,
    area.trim(),
    "",
    "📝 *Mensaje:*",
    data.message,
    "",
    "——————————————",
    "_Enviado desde el sitio web defensajuridica.mx_",
  ]
    .filter((l) => l !== undefined)
    .join("\n");
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
}

const contactInfo = [
  {
    icon: Phone,
    label: "Teléfono",
    value: "449 272 8415",
    href: "tel:4492728415",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "449 272 8415",
    href: "https://wa.me/524492728415",
  },
  {
    icon: Mail,
    label: "Correo",
    value: "licsergiovidal@gmail.com",
    href: "mailto:licsergiovidal@gmail.com",
  },
  {
    icon: MapPin,
    label: "Ubicación",
    value: "Aguascalientes, México",
    href: "#",
  },
  {
    icon: Clock,
    label: "Horario",
    value: "Lun – Vie: 9am – 6pm",
    href: "#",
  },
];

const areas = [
  "Derecho Laboral",
  "Derecho Familiar",
  "Derecho Mercantil",
  "Derecho Penal",
  "Derecho Civil",
  "Otro",
];

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [isPending, startTransition] = useTransition();
  const [result, setResult] = useState<{ success: boolean; message: string } | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = (data: ContactFormData) => {
    // Abrir WhatsApp inmediatamente con el mensaje formateado
    const waUrl = buildWhatsAppMessage(data);
    window.open(waUrl, "_blank", "noopener,noreferrer");

    // Guardar en BD / enviar email en segundo plano (sin bloquear)
    const fd = new FormData();
    Object.entries(data).forEach(([k, v]) => { if (v) fd.append(k, v); });

    startTransition(async () => {
      const res = await submitContact(fd);
      setResult(res);
      if (res.success) reset();
    });
  };

  return (
    <section id="contacto" className="relative py-24 lg:py-36 bg-[#121212]">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C8A96B]/15 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-20"
        >
          <p className="text-[#C8A96B] text-xs tracking-[0.35em] uppercase mb-4">
            Contáctenos
          </p>
          <h2
            style={{ fontFamily: "var(--font-playfair)" }}
            className="text-4xl sm:text-5xl font-bold text-[#F5F5F5] mb-6"
          >
            Hablemos de
            <span
              className="block"
              style={{
                background: "linear-gradient(135deg, #C8A96B, #DFC08A)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              su caso
            </span>
          </h2>
          <p className="text-[#A1A1AA] text-lg max-w-xl mx-auto leading-relaxed">
            Estamos listos para escucharle. Cuéntenos su situación y le brindaremos la asesoría
            que necesita.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Contact info sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-2 space-y-4"
          >
            {contactInfo.map(({ icon: Icon, label, value, href }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="flex items-center gap-4 glass rounded-xl px-5 py-4 hover:border-[#C8A96B]/25 transition-all duration-300 group"
              >
                <div className="w-10 h-10 rounded-lg border border-[#C8A96B]/20 bg-[#C8A96B]/[0.06] flex items-center justify-center flex-shrink-0 group-hover:border-[#C8A96B]/40 transition-all duration-200">
                  <Icon className="w-5 h-5 text-[#C8A96B]" />
                </div>
                <div>
                  <p className="text-[#A1A1AA] text-xs uppercase tracking-wider">{label}</p>
                  <p className="text-[#F5F5F5] text-sm font-medium mt-0.5">{value}</p>
                </div>
              </a>
            ))}

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/524492728415"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 w-full py-4 bg-[#25D366]/10 border border-[#25D366]/25 text-[#25D366] rounded-xl hover:bg-[#25D366]/20 hover:border-[#25D366]/50 transition-all duration-200 font-medium text-sm mt-2"
            >
              <MessageCircle className="w-5 h-5 fill-[#25D366]" />
              Contactar por WhatsApp ahora
            </a>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-3"
          >
            <div className="glass-gold rounded-2xl p-8">
              {result ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className={`flex flex-col items-center text-center py-12 gap-4 ${
                    result.success ? "text-[#C8A96B]" : "text-red-400"
                  }`}
                >
                  {result.success ? (
                    <CheckCircle2 className="w-16 h-16" />
                  ) : (
                    <AlertCircle className="w-16 h-16" />
                  )}
                  <h3 className="text-xl font-semibold text-[#F5F5F5]" style={{ fontFamily: "var(--font-playfair)" }}>
                    {result.success ? "¡WhatsApp abierto!" : "Error al enviar"}
                  </h3>
                  <p className="text-[#A1A1AA] max-w-sm">
                    {result.success
                      ? "Se abrió WhatsApp con su mensaje listo. Si no se abrió automáticamente, revise las ventanas emergentes del navegador."
                      : result.message}
                  </p>
                  {!result.success && (
                    <button
                      onClick={() => setResult(null)}
                      className="mt-4 px-6 py-2.5 border border-[#C8A96B]/30 text-[#C8A96B] text-sm hover:bg-[#C8A96B]/10 transition-colors rounded"
                    >
                      Intentar nuevamente
                    </button>
                  )}
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
                  {/* Name + Phone */}
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs text-[#A1A1AA] uppercase tracking-wider mb-2">
                        Nombre completo *
                      </label>
                      <input
                        {...register("name")}
                        placeholder="Su nombre"
                        className="w-full bg-white/[0.03] border border-white/[0.08] focus:border-[#C8A96B]/50 rounded-lg px-4 py-3 text-[#F5F5F5] text-sm placeholder:text-[#A1A1AA]/50 outline-none transition-colors duration-200"
                      />
                      {errors.name && (
                        <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-xs text-[#A1A1AA] uppercase tracking-wider mb-2">
                        Teléfono *
                      </label>
                      <input
                        {...register("phone")}
                        placeholder="10 dígitos"
                        type="tel"
                        className="w-full bg-white/[0.03] border border-white/[0.08] focus:border-[#C8A96B]/50 rounded-lg px-4 py-3 text-[#F5F5F5] text-sm placeholder:text-[#A1A1AA]/50 outline-none transition-colors duration-200"
                      />
                      {errors.phone && (
                        <p className="text-red-400 text-xs mt-1">{errors.phone.message}</p>
                      )}
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-xs text-[#A1A1AA] uppercase tracking-wider mb-2">
                      Correo electrónico *
                    </label>
                    <input
                      {...register("email")}
                      type="email"
                      placeholder="correo@ejemplo.com"
                      className="w-full bg-white/[0.03] border border-white/[0.08] focus:border-[#C8A96B]/50 rounded-lg px-4 py-3 text-[#F5F5F5] text-sm placeholder:text-[#A1A1AA]/50 outline-none transition-colors duration-200"
                    />
                    {errors.email && (
                      <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>
                    )}
                  </div>

                  {/* Area */}
                  <div>
                    <label className="block text-xs text-[#A1A1AA] uppercase tracking-wider mb-2">
                      Área de interés
                    </label>
                    <select
                      {...register("area")}
                      className="w-full bg-[#0B0B0B] border border-white/[0.08] focus:border-[#C8A96B]/50 rounded-lg px-4 py-3 text-[#F5F5F5] text-sm outline-none transition-colors duration-200"
                    >
                      <option value="">Seleccione un área (opcional)</option>
                      {areas.map((a) => (
                        <option key={a} value={a}>{a}</option>
                      ))}
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs text-[#A1A1AA] uppercase tracking-wider mb-2">
                      Mensaje *
                    </label>
                    <textarea
                      {...register("message")}
                      rows={5}
                      placeholder="Cuéntenos brevemente sobre su situación..."
                      className="w-full bg-white/[0.03] border border-white/[0.08] focus:border-[#C8A96B]/50 rounded-lg px-4 py-3 text-[#F5F5F5] text-sm placeholder:text-[#A1A1AA]/50 outline-none transition-colors duration-200 resize-none"
                    />
                    {errors.message && (
                      <p className="text-red-400 text-xs mt-1">{errors.message.message}</p>
                    )}
                  </div>

                  {/* Privacy note */}
                  <p className="text-[#A1A1AA] text-xs leading-relaxed">
                    Su información es confidencial y será utilizada únicamente para responder a
                    su consulta. Consulte nuestro{" "}
                    <a href="#" className="text-[#C8A96B] hover:underline">
                      aviso de privacidad
                    </a>
                    .
                  </p>

                  {/* Submit → WhatsApp */}
                  <button
                    type="submit"
                    disabled={isPending}
                    className="w-full flex items-center justify-center gap-3 py-4 bg-[#25D366] hover:bg-[#1ebe5d] disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold tracking-wide rounded-lg transition-all duration-200 shadow-lg shadow-[#25D366]/20"
                  >
                    {isPending ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Abriendo WhatsApp…
                      </>
                    ) : (
                      <>
                        <MessageCircle className="w-5 h-5 fill-white" />
                        Enviar por WhatsApp
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
