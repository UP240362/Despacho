"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const navItems = [
  { label: "Inicio", href: "#inicio" },
  { label: "Especialidades", href: "#especialidades" },
  { label: "Servicios", href: "#servicios" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Testimonios", href: "#testimonios" },
  { label: "Contacto", href: "#contacto" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("inicio");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveSection(e.target.id);
        });
      },
      { rootMargin: "-50% 0px -50% 0px" }
    );

    navItems.forEach(({ href }) => {
      const el = document.getElementById(href.replace("#", ""));
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleNav = (href: string) => {
    setMobileOpen(false);
    const id = href.replace("#", "");
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#0B0B0B]/95 backdrop-blur-xl border-b border-white/[0.06] shadow-2xl shadow-black/50"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link
              href="/"
              onClick={() => handleNav("#inicio")}
              className="flex items-center group"
            >
              <Image
                src="/logo.svg"
                alt="Defensa Legal — Abogados Asociados"
                width={200}
                height={50}
                className="h-10 w-auto object-contain opacity-90 group-hover:opacity-100 transition-opacity duration-300"
                priority
              />
            </Link>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {navItems.map(({ label, href }) => {
                const isActive = activeSection === href.replace("#", "");
                return (
                  <button
                    key={href}
                    onClick={() => handleNav(href)}
                    className={`relative px-4 py-2 text-sm tracking-wide transition-colors duration-200 ${
                      isActive
                        ? "text-[#C8A96B]"
                        : "text-[#A1A1AA] hover:text-[#F5F5F5]"
                    }`}
                  >
                    {label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-indicator"
                        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-px bg-[#C8A96B]"
                      />
                    )}
                  </button>
                );
              })}
            </nav>

            {/* CTA */}
            <div className="hidden lg:flex items-center gap-4">
              <a
                href="tel:4492728415"
                className="flex items-center gap-2 text-sm text-[#A1A1AA] hover:text-[#C8A96B] transition-colors duration-200"
              >
                <Phone className="w-4 h-4" />
                <span>449 272 8415</span>
              </a>
              <button
                onClick={() => handleNav("#contacto")}
                className="px-5 py-2.5 text-sm font-medium text-[#0B0B0B] bg-[#C8A96B] hover:bg-[#DFC08A] rounded transition-all duration-200 tracking-wide"
              >
                Consulta Gratis
              </button>
            </div>

            {/* Mobile toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden w-10 h-10 flex items-center justify-center text-[#A1A1AA] hover:text-[#F5F5F5] transition-colors"
              aria-label="Menú"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 bg-[#0B0B0B]/98 backdrop-blur-xl flex flex-col"
          >
            <div className="flex flex-col items-center justify-center h-full gap-8">
              {navItems.map(({ label, href }, i) => (
                <motion.button
                  key={href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07 + 0.1 }}
                  onClick={() => handleNav(href)}
                  className="text-2xl font-light tracking-widest text-[#F5F5F5] hover:text-[#C8A96B] transition-colors duration-200"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  {label}
                </motion.button>
              ))}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-8 flex flex-col items-center gap-4"
              >
                <a
                  href="tel:4492728415"
                  className="flex items-center gap-2 text-[#A1A1AA] hover:text-[#C8A96B] transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>449 272 8415</span>
                </a>
                <button
                  onClick={() => handleNav("#contacto")}
                  className="px-8 py-3 bg-[#C8A96B] text-[#0B0B0B] font-medium tracking-wider hover:bg-[#DFC08A] transition-colors duration-200"
                >
                  Consulta Gratis
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
