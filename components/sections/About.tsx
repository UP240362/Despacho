"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Scale, Star, Award, Users, GraduationCap, BookOpen } from "lucide-react";

const highlights = [
  { icon: Scale, label: "Fundado en 2003" },
  { icon: Award, label: "Abogados certificados" },
  { icon: Users, label: "Atención personalizada" },
  { icon: Star, label: "Clientes satisfechos" },
];

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="nosotros" className="relative py-24 lg:py-36 bg-[#121212] overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C8A96B]/15 to-transparent" />

      {/* Background accent */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#C8A96B]/[0.025] rounded-full blur-[100px] translate-x-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left: visual block */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="relative aspect-square max-w-sm mx-auto lg:mx-0">
              {/* Outer ring */}
              <div className="absolute inset-0 rounded-full border border-[#C8A96B]/10" />
              {/* Mid ring */}
              <div className="absolute inset-8 rounded-full border border-[#C8A96B]/15" />
              {/* Inner circle */}
              <div className="absolute inset-16 rounded-full bg-[#C8A96B]/[0.04] flex items-center justify-center border border-[#C8A96B]/20">
                <Scale className="w-24 h-24 text-[#C8A96B]/40" />
              </div>

              {/* Rotating orbit dot */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0"
              >
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1 w-3 h-3 rounded-full bg-[#C8A96B]/60 shadow-lg shadow-[#C8A96B]/40" />
              </motion.div>

              {/* Stat cards */}
              <div className="absolute -left-4 top-1/4 glass-gold rounded-xl px-4 py-3">
                <p className="text-[#C8A96B] text-2xl font-bold" style={{ fontFamily: "var(--font-playfair)" }}>20+</p>
                <p className="text-[#A1A1AA] text-xs">Años de práctica</p>
              </div>
              <div className="absolute -right-4 bottom-1/4 glass-gold rounded-xl px-4 py-3">
                <p className="text-[#C8A96B] text-2xl font-bold" style={{ fontFamily: "var(--font-playfair)" }}>5</p>
                <p className="text-[#A1A1AA] text-xs">Especialidades</p>
              </div>
            </div>

            {/* Highlights grid */}
            <div className="grid grid-cols-2 gap-3 mt-8 max-w-sm mx-auto lg:mx-0">
              {highlights.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="glass flex items-center gap-3 px-4 py-3 rounded-xl"
                >
                  <Icon className="w-4 h-4 text-[#C8A96B] flex-shrink-0" />
                  <span className="text-xs text-[#A1A1AA]">{label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: text */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-[#C8A96B] text-xs tracking-[0.35em] uppercase mb-5">
              Sobre el despacho
            </p>
            <h2
              style={{ fontFamily: "var(--font-playfair)" }}
              className="text-4xl sm:text-5xl font-bold text-[#F5F5F5] mb-8 leading-tight"
            >
              Lic. Sergio
              <span
                className="block"
                style={{
                  background: "linear-gradient(135deg, #C8A96B, #DFC08A)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Vidal Galicia
              </span>
            </h2>

            {/* Credenciales académicas */}
            <div className="flex flex-col sm:flex-row gap-3 mb-8">
              <div className="flex items-center gap-3 glass-gold rounded-xl px-4 py-3 flex-1">
                <div className="w-8 h-8 rounded-lg bg-[#C8A96B]/10 border border-[#C8A96B]/20 flex items-center justify-center flex-shrink-0">
                  <GraduationCap className="w-4 h-4 text-[#C8A96B]" />
                </div>
                <div>
                  <p className="text-[10px] text-[#A1A1AA] uppercase tracking-wider">Maestría</p>
                  <p className="text-[#F5F5F5] text-xs font-medium leading-snug">Derecho Procesal Laboral</p>
                </div>
              </div>
              <div className="flex items-center gap-3 glass-gold rounded-xl px-4 py-3 flex-1">
                <div className="w-8 h-8 rounded-lg bg-[#C8A96B]/10 border border-[#C8A96B]/20 flex items-center justify-center flex-shrink-0">
                  <BookOpen className="w-4 h-4 text-[#C8A96B]" />
                </div>
                <div>
                  <p className="text-[10px] text-[#A1A1AA] uppercase tracking-wider">Especialidad</p>
                  <p className="text-[#F5F5F5] text-xs font-medium leading-snug">Derecho Familiar</p>
                </div>
              </div>
            </div>

            <div className="space-y-5 text-[#A1A1AA] leading-relaxed">
              <p>
                Establecido en el año 2003, <span className="text-[#F5F5F5] font-medium">Defensa Legal Abogados Asociados</span> es un despacho
                prestigioso y dinámico especializado en distintas áreas legales, que ha construido
                una reputación sólida basada en la excelencia profesional y el compromiso con cada cliente.
              </p>
              <p>
                El Lic. Sergio Vidal Galicia cuenta con amplia trayectoria en el litigio y la asesoría jurídica,
                brindando a sus clientes no solo conocimiento legal sino también estrategia, empatía y
                dedicación total a cada caso.
              </p>
              <p>
                Nuestro enfoque es claro: <span className="text-[#F5F5F5]">cada cliente merece atención personalizada</span>,
                soluciones creativas y resultados concretos. No somos un despacho más — somos sus aliados
                legales de confianza.
              </p>
            </div>

            <div className="mt-10 pt-8 border-t border-white/[0.06]">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full border border-[#C8A96B]/30 bg-[#C8A96B]/[0.07] flex items-center justify-center">
                  <Scale className="w-7 h-7 text-[#C8A96B]" />
                </div>
                <div>
                  <p className="text-[#F5F5F5] font-semibold">Lic. Sergio Vidal Galicia</p>
                  <p className="text-[#A1A1AA] text-sm">Director General — Defensa Jurídica</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
