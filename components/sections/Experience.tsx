"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { CheckCircle2, TrendingUp, Shield, BookOpen } from "lucide-react";

const pillars = [
  {
    icon: Shield,
    title: "Defensa estratégica",
    description:
      "Análisis profundo de cada caso para construir estrategias jurídicas sólidas y efectivas.",
  },
  {
    icon: BookOpen,
    title: "Conocimiento legal",
    description:
      "Más de dos décadas estudiando, aplicando y perfeccionando las leyes mexicanas.",
  },
  {
    icon: TrendingUp,
    title: "Resultados comprobados",
    description:
      "Historial consistente de resoluciones favorables en múltiples áreas del derecho.",
  },
];

const milestones = [
  "Más de 20 años de ejercicio profesional continuo",
  "Especialización en 5 ramas del derecho",
  "Atención personalizada en cada caso",
  "Presencia en Aguascalientes y zonas metropolitanas",
  "Red de abogados asociados especializados",
  "Ética profesional y confidencialidad garantizada",
];

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experiencia" className="relative py-24 lg:py-36 bg-[#0B0B0B]">
      {/* Subtle top border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C8A96B]/20 to-transparent" />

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
            Nuestra trayectoria
          </p>
          <h2
            style={{ fontFamily: "var(--font-playfair)" }}
            className="text-4xl sm:text-5xl font-bold text-[#F5F5F5] mb-6"
          >
            Experiencia que
            <span
              className="block"
              style={{
                background: "linear-gradient(135deg, #C8A96B, #DFC08A)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              marca la diferencia
            </span>
          </h2>
          <p className="text-[#A1A1AA] text-lg max-w-2xl mx-auto leading-relaxed">
            Establecido en el año 2003, Defensa Legal Abogados Asociados es un despacho
            prestigioso y dinámico especializado en distintas áreas legales.
          </p>
        </motion.div>

        {/* Pillars */}
        <div className="grid md:grid-cols-3 gap-6 mb-20">
          {pillars.map(({ icon: Icon, title, description }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="glass p-8 rounded-xl group hover:border-[#C8A96B]/20 transition-all duration-500"
            >
              <div className="w-12 h-12 rounded-lg border border-[#C8A96B]/20 bg-[#C8A96B]/[0.06] flex items-center justify-center mb-5 group-hover:border-[#C8A96B]/40 group-hover:bg-[#C8A96B]/[0.1] transition-all duration-300">
                <Icon className="w-6 h-6 text-[#C8A96B]" />
              </div>
              <h3
                style={{ fontFamily: "var(--font-playfair)" }}
                className="text-xl font-semibold text-[#F5F5F5] mb-3"
              >
                {title}
              </h3>
              <p className="text-[#A1A1AA] leading-relaxed text-sm">{description}</p>
            </motion.div>
          ))}
        </div>

        {/* Milestones */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="glass-gold rounded-2xl p-8 lg:p-12"
        >
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {milestones.map((item, i) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, x: -10 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.5 + i * 0.07 }}
                className="flex items-start gap-3"
              >
                <CheckCircle2 className="w-5 h-5 text-[#C8A96B] flex-shrink-0 mt-0.5" />
                <span className="text-[#A1A1AA] text-sm leading-relaxed">{item}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
