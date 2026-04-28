"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Briefcase,
  Heart,
  BarChart3,
  Shield,
  Gavel,
  ArrowRight,
} from "lucide-react";

const areas = [
  {
    icon: Briefcase,
    title: "Derecho Laboral Patronal y Trabajador",
    description:
      "Asesoría y defensa integral para patrones y trabajadores en todas las etapas de la relación laboral.",
    items: ["Conciliación laboral", "Despidos injustificados", "Reglamentos", "Contratos", "Regularización"],
    color: "#C8A96B",
  },
  {
    icon: Heart,
    title: "Derecho Familiar",
    description:
      "Acompañamiento legal sensible y estratégico en los asuntos más importantes de su vida.",
    items: ["Divorcios", "Pensión alimenticia", "Intestados", "Custodia y patria potestad"],
    color: "#C8A96B",
  },
  {
    icon: BarChart3,
    title: "Derecho Mercantil",
    description:
      "Soluciones jurídicas para empresas y comerciantes que buscan seguridad y crecimiento.",
    items: ["Asesoría mercantil", "Litigios comerciales", "Contratos", "Sociedades mercantiles"],
    color: "#C8A96B",
  },
  {
    icon: Shield,
    title: "Derecho Penal",
    description:
      "Defensa especializada que garantiza el pleno respeto de sus garantías constitucionales.",
    items: ["Defensa penal", "Asesoría jurídica", "Amparos", "Delitos patrimoniales"],
    color: "#C8A96B",
  },
  {
    icon: Gavel,
    title: "Derecho Civil",
    description:
      "Representación legal completa en controversias civiles con enfoque en resultados.",
    items: ["Litigios civiles", "Representación legal", "Contratos civiles", "Daños y perjuicios"],
    color: "#C8A96B",
  },
];

export default function PracticeAreas() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="especialidades" className="relative py-24 lg:py-36 bg-[#121212]">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C8A96B]/15 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C8A96B]/15 to-transparent" />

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
            Áreas de práctica
          </p>
          <h2
            style={{ fontFamily: "var(--font-playfair)" }}
            className="text-4xl sm:text-5xl font-bold text-[#F5F5F5] mb-6"
          >
            Especialidades
            <span
              className="block"
              style={{
                background: "linear-gradient(135deg, #C8A96B, #DFC08A)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Jurídicas
            </span>
          </h2>
          <p className="text-[#A1A1AA] text-lg max-w-2xl mx-auto leading-relaxed">
            Contamos con especialistas en cada área del derecho para brindarle la mejor defensa
            y representación posible.
          </p>
        </motion.div>

        {/* Cards grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {areas.map(({ icon: Icon, title, description, items }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="group relative glass rounded-2xl p-8 overflow-hidden cursor-default hover:border-[#C8A96B]/25 transition-all duration-500"
            >
              {/* Background glow on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#C8A96B]/0 to-[#C8A96B]/0 group-hover:from-[#C8A96B]/[0.03] group-hover:to-transparent transition-all duration-500 rounded-2xl" />

              {/* Gold accent line */}
              <div className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-[#C8A96B]/0 to-transparent group-hover:via-[#C8A96B]/40 transition-all duration-500" />

              <div className="relative">
                {/* Icon */}
                <div className="w-14 h-14 rounded-xl border border-[#C8A96B]/20 bg-[#C8A96B]/[0.06] flex items-center justify-center mb-6 group-hover:border-[#C8A96B]/50 group-hover:bg-[#C8A96B]/[0.12] transition-all duration-300">
                  <Icon className="w-7 h-7 text-[#C8A96B]" />
                </div>

                {/* Title */}
                <h3
                  style={{ fontFamily: "var(--font-playfair)" }}
                  className="text-xl font-semibold text-[#F5F5F5] mb-3 group-hover:text-[#C8A96B] transition-colors duration-300"
                >
                  {title}
                </h3>

                {/* Description */}
                <p className="text-[#A1A1AA] text-sm leading-relaxed mb-6">{description}</p>

                {/* Services list */}
                <ul className="space-y-2">
                  {items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-[#A1A1AA]">
                      <ArrowRight className="w-3 h-3 text-[#C8A96B] flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}

          {/* CTA card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="glass-gold rounded-2xl p-8 flex flex-col items-center justify-center text-center cursor-pointer group hover:scale-[1.01] transition-transform duration-300"
            onClick={() =>
              document.getElementById("contacto")?.scrollIntoView({ behavior: "smooth" })
            }
          >
            <div className="w-16 h-16 rounded-full border border-[#C8A96B]/30 flex items-center justify-center mb-5 group-hover:border-[#C8A96B]/60 transition-colors duration-300">
              <Gavel className="w-8 h-8 text-[#C8A96B]" />
            </div>
            <h3
              style={{ fontFamily: "var(--font-playfair)" }}
              className="text-xl font-semibold text-[#F5F5F5] mb-3"
            >
              ¿Necesita asesoría?
            </h3>
            <p className="text-[#A1A1AA] text-sm leading-relaxed mb-6">
              Contáctenos para una consulta inicial y evaluar su caso sin compromiso.
            </p>
            <div className="flex items-center gap-2 text-[#C8A96B] font-medium text-sm group-hover:gap-3 transition-all duration-200">
              Agendar consulta
              <ArrowRight className="w-4 h-4" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
