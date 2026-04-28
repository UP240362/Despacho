"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Search, MessageSquare, Zap, CheckCircle2 } from "lucide-react";

const services = [
  {
    icon: Search,
    title: "Análisis Integral",
    subtitle: "Evaluación completa de su caso",
    description:
      "Realizamos un estudio exhaustivo de su situación jurídica, identificamos riesgos y oportunidades, y diseñamos una estrategia personalizada.",
    features: [
      "Revisión documental completa",
      "Análisis de viabilidad jurídica",
      "Identificación de riesgos",
      "Propuesta estratégica detallada",
    ],
    badge: "Más completo",
  },
  {
    icon: MessageSquare,
    title: "Sesión Introductoria",
    subtitle: "Primera consulta personalizada",
    description:
      "Una reunión inicial con el Lic. Sergio Vidal para conocer su caso, resolver dudas y establecer los pasos a seguir.",
    features: [
      "Evaluación inicial del caso",
      "Orientación jurídica básica",
      "Respuesta a sus preguntas",
      "Plan de acción preliminar",
    ],
    badge: "Recomendado",
    highlighted: true,
  },
  {
    icon: Zap,
    title: "Consulta Rápida",
    subtitle: "Respuesta ágil a consultas urgentes",
    description:
      "Para situaciones que requieren orientación jurídica inmediata. Respuesta en el menor tiempo posible.",
    features: [
      "Respuesta prioritaria",
      "Orientación específica",
      "Recomendación de pasos urgentes",
      "Disponibilidad preferencial",
    ],
    badge: "Urgente",
  },
];

export default function Services() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="servicios" className="relative py-24 lg:py-36 bg-[#0B0B0B]">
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
            Nuestros servicios
          </p>
          <h2
            style={{ fontFamily: "var(--font-playfair)" }}
            className="text-4xl sm:text-5xl font-bold text-[#F5F5F5] mb-6"
          >
            Servicios
            <span
              className="block"
              style={{
                background: "linear-gradient(135deg, #C8A96B, #DFC08A)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Legales
            </span>
          </h2>
          <p className="text-[#A1A1AA] text-lg max-w-2xl mx-auto leading-relaxed">
            Soluciones jurídicas diseñadas para cada necesidad, con la atención y dedicación
            que su caso merece.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {services.map(
            ({ icon: Icon, title, subtitle, description, features, badge, highlighted }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                className={`relative rounded-2xl p-8 flex flex-col transition-all duration-500 group hover:scale-[1.02] ${
                  highlighted
                    ? "border border-[#C8A96B]/30 bg-[#C8A96B]/[0.04] shadow-2xl shadow-[#C8A96B]/5"
                    : "glass hover:border-[#C8A96B]/20"
                }`}
              >
                {/* Badge */}
                <div className="absolute -top-3.5 left-8">
                  <span
                    className={`px-4 py-1 text-xs font-semibold tracking-wider uppercase rounded-full ${
                      highlighted
                        ? "bg-[#C8A96B] text-[#0B0B0B]"
                        : "bg-[#1A1A1A] border border-[#C8A96B]/20 text-[#C8A96B]"
                    }`}
                  >
                    {badge}
                  </span>
                </div>

                {/* Icon */}
                <div
                  className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-all duration-300 ${
                    highlighted
                      ? "bg-[#C8A96B]/15 border border-[#C8A96B]/40 group-hover:bg-[#C8A96B]/25"
                      : "bg-[#C8A96B]/[0.06] border border-[#C8A96B]/20 group-hover:border-[#C8A96B]/40"
                  }`}
                >
                  <Icon className="w-7 h-7 text-[#C8A96B]" />
                </div>

                {/* Text */}
                <p className="text-[#C8A96B] text-xs tracking-[0.25em] uppercase mb-2">
                  {subtitle}
                </p>
                <h3
                  style={{ fontFamily: "var(--font-playfair)" }}
                  className="text-2xl font-bold text-[#F5F5F5] mb-4"
                >
                  {title}
                </h3>
                <p className="text-[#A1A1AA] text-sm leading-relaxed mb-8">{description}</p>

                {/* Features */}
                <ul className="space-y-3 mt-auto">
                  {features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm text-[#A1A1AA]">
                      <CheckCircle2
                        className={`w-4 h-4 flex-shrink-0 mt-0.5 ${
                          highlighted ? "text-[#C8A96B]" : "text-[#C8A96B]/60"
                        }`}
                      />
                      {f}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <button
                  onClick={() =>
                    document.getElementById("contacto")?.scrollIntoView({ behavior: "smooth" })
                  }
                  className={`mt-8 w-full py-3.5 text-sm font-semibold tracking-wide rounded transition-all duration-200 ${
                    highlighted
                      ? "bg-[#C8A96B] text-[#0B0B0B] hover:bg-[#DFC08A]"
                      : "border border-[#C8A96B]/30 text-[#C8A96B] hover:bg-[#C8A96B]/10 hover:border-[#C8A96B]/60"
                  }`}
                >
                  Solicitar este servicio
                </button>
              </motion.div>
            )
          )}
        </div>
      </div>
    </section>
  );
}
