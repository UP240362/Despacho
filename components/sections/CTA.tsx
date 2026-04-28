"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";

export default function CTA() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section className="relative py-24 lg:py-32 bg-[#0B0B0B] overflow-hidden">
      {/* Glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] bg-[#C8A96B]/[0.05] rounded-full blur-[80px]" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-[#C8A96B] text-xs tracking-[0.35em] uppercase mb-6">
            ¿Listo para defender sus derechos?
          </p>

          <h2
            style={{ fontFamily: "var(--font-playfair)" }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#F5F5F5] mb-8 leading-tight"
          >
            Su mejor defensa
            <span
              className="block"
              style={{
                background: "linear-gradient(135deg, #C8A96B 0%, #DFC08A 50%, #A8893B 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              comienza hoy
            </span>
          </h2>

          <p className="text-[#A1A1AA] text-lg leading-relaxed mb-12 max-w-xl mx-auto">
            No deje pasar el tiempo. Cada día cuenta en materia legal. Contáctenos hoy y
            comencemos a trabajar en su caso.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => scrollTo("contacto")}
              className="group flex items-center gap-3 px-8 py-4 bg-[#C8A96B] hover:bg-[#DFC08A] text-[#0B0B0B] font-semibold tracking-wide rounded transition-all duration-300 hover:shadow-lg hover:shadow-[#C8A96B]/20"
            >
              Agendar consulta gratuita
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
            </button>
            <div className="flex items-center gap-3">
              <a
                href="https://wa.me/524492728415"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-4 border border-white/[0.08] hover:border-[#25D366]/40 text-[#A1A1AA] hover:text-[#25D366] font-medium tracking-wide rounded transition-all duration-200"
              >
                <MessageCircle className="w-5 h-5" />
                WhatsApp
              </a>
              <a
                href="tel:4492728415"
                className="flex items-center gap-2 px-6 py-4 border border-white/[0.08] hover:border-[#C8A96B]/40 text-[#A1A1AA] hover:text-[#C8A96B] font-medium tracking-wide rounded transition-all duration-200"
              >
                <Phone className="w-5 h-5" />
                Llamar
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
