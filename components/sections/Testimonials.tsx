"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "María González",
    role: "Caso Laboral",
    content:
      "El Lic. Vidal me apoyó en mi caso de despido injustificado con una estrategia clara y efectiva. Recuperé lo que me correspondía y más. Totalmente recomendable, trato muy profesional y humano.",
    rating: 5,
  },
  {
    name: "Roberto Martínez",
    role: "Derecho Familiar",
    content:
      "En uno de los momentos más difíciles de mi vida, el despacho me dio la orientación y el apoyo legal que necesitaba para mi proceso de divorcio. Siempre estuvo al pendiente y me mantuvo informado en todo momento.",
    rating: 5,
  },
  {
    name: "Ana Lucía Flores",
    role: "Derecho Civil",
    content:
      "Excelente atención y conocimiento jurídico. Resolvieron mi problema en tiempo récord. La comunicación fue impecable y sentí confianza desde la primera consulta. Sin duda los mejor opción en Aguascalientes.",
    rating: 5,
  },
  {
    name: "Carlos Ramírez",
    role: "Derecho Mercantil",
    content:
      "Como empresario, necesitaba un despacho confiable para asesoría mercantil. Defensa Jurídica superó mis expectativas. Conocimiento profundo del tema y siempre disponibles para resolver mis dudas.",
    rating: 5,
  },
  {
    name: "Patricia Sánchez",
    role: "Derecho Penal",
    content:
      "El Lic. Sergio demostró una defensa brillante en mi caso. Siempre estuvo disponible, explicó cada paso del proceso y logró el resultado que necesitábamos. Profesionalismo y dedicación total.",
    rating: 5,
  },
  {
    name: "Eduardo Torres",
    role: "Intestado",
    content:
      "Tramitaron el intestado de mi madre de manera eficiente y con mucha sensibilidad. Entendieron nuestra situación emocional y nos guiaron con paciencia en cada etapa del proceso.",
    rating: 5,
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          className={`w-3.5 h-3.5 ${
            i < rating ? "text-[#C8A96B] fill-[#C8A96B]" : "text-[#A1A1AA]"
          }`}
        />
      ))}
    </div>
  );
}

export default function Testimonials() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="testimonios" className="relative py-24 lg:py-36 bg-[#0B0B0B]">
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
            Testimonios
          </p>
          <h2
            style={{ fontFamily: "var(--font-playfair)" }}
            className="text-4xl sm:text-5xl font-bold text-[#F5F5F5] mb-6"
          >
            Lo que dicen
            <span
              className="block"
              style={{
                background: "linear-gradient(135deg, #C8A96B, #DFC08A)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              nuestros clientes
            </span>
          </h2>
          <p className="text-[#A1A1AA] text-lg max-w-xl mx-auto leading-relaxed">
            La confianza de quienes nos han elegido es nuestro mayor reconocimiento.
          </p>
        </motion.div>

        {/* Masonry-style grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {testimonials.map(({ name, role, content, rating }, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="break-inside-avoid glass rounded-2xl p-6 group hover:border-[#C8A96B]/20 transition-all duration-400"
            >
              {/* Quote icon */}
              <Quote className="w-8 h-8 text-[#C8A96B]/30 mb-4" />

              <StarRating rating={rating} />

              <p className="text-[#A1A1AA] text-sm leading-relaxed mt-4 mb-5">&ldquo;{content}&rdquo;</p>

              <div className="flex items-center gap-3 pt-4 border-t border-white/[0.06]">
                <div className="w-9 h-9 rounded-full bg-[#C8A96B]/[0.12] border border-[#C8A96B]/25 flex items-center justify-center">
                  <span className="text-[#C8A96B] text-sm font-semibold">
                    {name[0]}
                  </span>
                </div>
                <div>
                  <p className="text-[#F5F5F5] text-sm font-medium">{name}</p>
                  <p className="text-[#A1A1AA] text-xs">{role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
