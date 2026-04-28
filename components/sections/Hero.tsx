"use client";

import { motion } from "framer-motion";
import { ArrowRight, MessageCircle, ChevronDown, Award, Users, Clock } from "lucide-react";

const stats = [
  { icon: Clock, value: "20+", label: "Años de experiencia" },
  { icon: Users, value: "500+", label: "Casos resueltos" },
  { icon: Award, value: "100%", label: "Compromiso legal" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay, ease: "easeOut" as const },
  }),
};

export default function Hero() {
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-[#0B0B0B]">
        {/* Radial glow top-right */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#C8A96B]/[0.04] rounded-full blur-[120px] translate-x-1/3 -translate-y-1/3" />
        {/* Radial glow bottom-left */}
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#C8A96B]/[0.03] rounded-full blur-[100px] -translate-x-1/4 translate-y-1/4" />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(200,169,107,1) 1px, transparent 1px), linear-gradient(90deg, rgba(200,169,107,1) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />
        {/* Vignette */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B0B0B]/60 via-transparent to-[#0B0B0B]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.2}
            className="inline-flex items-center gap-2 px-4 py-2 mb-8 border border-[#C8A96B]/20 rounded-full bg-[#C8A96B]/[0.05]"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#C8A96B] animate-pulse" />
            <span className="text-[#C8A96B] text-xs tracking-[0.25em] uppercase font-medium">
              Establecido desde 2003
            </span>
          </motion.div>

          {/* Main title */}
          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.35}
            style={{ fontFamily: "var(--font-playfair)" }}
            className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold mb-6 leading-[1.05] tracking-tight"
          >
            <span className="text-[#F5F5F5]">Defensa</span>{" "}
            <span
              className="inline-block"
              style={{
                background: "linear-gradient(135deg, #C8A96B 0%, #DFC08A 50%, #A8893B 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Jurídica
            </span>
          </motion.h1>

          {/* Divider */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.45}
            className="flex items-center justify-center gap-4 mb-8"
          >
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-[#C8A96B]/50" />
            <div className="w-1.5 h-1.5 rounded-full bg-[#C8A96B]/50" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#C8A96B]/50" />
          </motion.div>

          {/* Subtitle */}
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.5}
            className="text-[#A1A1AA] text-lg sm:text-xl lg:text-2xl leading-relaxed mb-12 max-w-2xl mx-auto font-light"
          >
            Defendemos sus derechos con experiencia, estrategia y compromiso legal.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.65}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20"
          >
            <button
              onClick={() => scrollTo("contacto")}
              className="group flex items-center gap-3 px-8 py-4 bg-[#C8A96B] hover:bg-[#DFC08A] text-[#0B0B0B] font-semibold tracking-wide transition-all duration-300 rounded hover:shadow-lg hover:shadow-[#C8A96B]/20"
            >
              Agendar Consulta
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
            </button>
            <a
              href="https://wa.me/524492728415"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 px-8 py-4 border border-[#C8A96B]/30 hover:border-[#C8A96B]/60 text-[#F5F5F5] font-medium tracking-wide transition-all duration-300 rounded hover:bg-[#C8A96B]/[0.05]"
            >
              <MessageCircle className="w-5 h-5 text-[#25D366]" />
              WhatsApp
            </a>
          </motion.div>

          {/* Stats row */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.8}
            className="grid grid-cols-3 gap-4 sm:gap-8 max-w-lg mx-auto"
          >
            {stats.map(({ icon: Icon, value, label }) => (
              <div key={label} className="text-center">
                <div className="inline-flex items-center justify-center w-10 h-10 mb-2 border border-[#C8A96B]/20 rounded-full bg-[#C8A96B]/[0.05]">
                  <Icon className="w-4 h-4 text-[#C8A96B]" />
                </div>
                <p
                  className="text-2xl sm:text-3xl font-bold text-[#F5F5F5]"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  {value}
                </p>
                <p className="text-[10px] sm:text-xs text-[#A1A1AA] tracking-wider uppercase mt-0.5">
                  {label}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.6 }}
        onClick={() => scrollTo("especialidades")}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-[#A1A1AA]/60 hover:text-[#C8A96B] transition-colors duration-300"
        aria-label="Desplazarse hacia abajo"
      >
        <span className="text-[10px] tracking-[0.3em] uppercase">Explorar</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </motion.button>
    </section>
  );
}
