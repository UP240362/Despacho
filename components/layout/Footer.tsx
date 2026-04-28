import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const practiceLinks = [
  "Derecho Laboral",
  "Derecho Familiar",
  "Derecho Mercantil",
  "Derecho Penal",
  "Derecho Civil",
];

const legalLinks = [
  { label: "Aviso de Privacidad", href: "#" },
  { label: "Términos de Uso", href: "#" },
  { label: "Política de Cookies", href: "#" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-[#070707] border-t border-white/[0.06]">
      {/* Top gradient line */}
      <div className="h-px bg-gradient-to-r from-transparent via-[#C8A96B]/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-16">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="mb-5">
              <Image
                src="/logo.svg"
                alt="Defensa Legal — Abogados Asociados"
                width={200}
                height={50}
                className="h-10 w-auto object-contain opacity-80 hover:opacity-100 transition-opacity duration-300"
              />
            </div>
            <p className="text-[#A1A1AA] text-sm leading-relaxed mb-6">
              Más de 20 años defendiendo sus derechos con experiencia, ética y compromiso legal
              en Aguascalientes, México.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://wa.me/524492728415"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-9 h-9 rounded-full border border-white/[0.08] flex items-center justify-center text-[#A1A1AA] hover:text-[#C8A96B] hover:border-[#C8A96B]/30 transition-all duration-200"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href="tel:4492728415"
                aria-label="Teléfono"
                className="w-9 h-9 rounded-full border border-white/[0.08] flex items-center justify-center text-[#A1A1AA] hover:text-[#C8A96B] hover:border-[#C8A96B]/30 transition-all duration-200"
              >
                <Phone className="w-4 h-4" />
              </a>
              <a
                href="mailto:licsergiovidal@gmail.com"
                aria-label="Email"
                className="w-9 h-9 rounded-full border border-white/[0.08] flex items-center justify-center text-[#A1A1AA] hover:text-[#C8A96B] hover:border-[#C8A96B]/30 transition-all duration-200"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Practice Areas */}
          <div>
            <h4 className="text-[#F5F5F5] text-sm font-semibold tracking-wider uppercase mb-5">
              Especialidades
            </h4>
            <ul className="space-y-3">
              {practiceLinks.map((item) => (
                <li key={item}>
                  <Link
                    href="#especialidades"
                    className="text-[#A1A1AA] text-sm hover:text-[#C8A96B] transition-colors duration-200"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-[#F5F5F5] text-sm font-semibold tracking-wider uppercase mb-5">
              Servicios
            </h4>
            <ul className="space-y-3">
              {["Análisis Integral", "Sesión Introductoria", "Consulta Rápida", "Representación Legal", "Defensa Penal"].map(
                (item) => (
                  <li key={item}>
                    <Link
                      href="#servicios"
                      className="text-[#A1A1AA] text-sm hover:text-[#C8A96B] transition-colors duration-200"
                    >
                      {item}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-[#F5F5F5] text-sm font-semibold tracking-wider uppercase mb-5">
              Contacto
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#C8A96B] flex-shrink-0 mt-0.5" />
                <span className="text-[#A1A1AA] text-sm leading-relaxed">
                  Aguascalientes, Ags.
                  <br />
                  México
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#C8A96B] flex-shrink-0" />
                <a href="tel:4492728415" className="text-[#A1A1AA] text-sm hover:text-[#C8A96B] transition-colors">
                  449 272 8415
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MessageCircle className="w-4 h-4 text-[#C8A96B] flex-shrink-0" />
                <a
                  href="https://wa.me/524492728415"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#A1A1AA] text-sm hover:text-[#C8A96B] transition-colors"
                >
                  WhatsApp: 449 272 8415
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#C8A96B] flex-shrink-0" />
                <a
                  href="mailto:licsergiovidal@gmail.com"
                  className="text-[#A1A1AA] text-sm hover:text-[#C8A96B] transition-colors"
                >
                  licsergiovidal@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[#A1A1AA] text-xs text-center sm:text-left">
            © {year} Defensa Jurídica — Abogados Asociados. Todos los derechos reservados.
          </p>
          <div className="flex items-center gap-6">
            {legalLinks.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                className="text-[#A1A1AA] text-xs hover:text-[#C8A96B] transition-colors duration-200"
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
