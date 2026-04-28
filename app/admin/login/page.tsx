"use client";

import { useState, useTransition } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Scale, Eye, EyeOff, AlertCircle } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    startTransition(async () => {
      const res = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (res?.error) {
        setError("Credenciales incorrectas. Intente de nuevo.");
      } else {
        router.replace("/admin");
      }
    });
  };

  return (
    <div className="min-h-screen bg-[#0B0B0B] flex items-center justify-center px-4">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-[#C8A96B]/[0.04] rounded-full blur-[80px] pointer-events-none" />

      <div className="w-full max-w-md relative">
        {/* Logo */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full border border-[#C8A96B]/25 bg-[#C8A96B]/[0.05] mb-5">
            <Scale className="w-8 h-8 text-[#C8A96B]" />
          </div>
          <h1
            style={{ fontFamily: "var(--font-playfair)" }}
            className="text-2xl font-bold text-[#F5F5F5]"
          >
            Panel Administrativo
          </h1>
          <p className="text-[#A1A1AA] text-sm mt-1">Defensa Jurídica</p>
        </div>

        {/* Form */}
        <div className="glass-gold rounded-2xl p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs text-[#A1A1AA] uppercase tracking-wider mb-2">
                Correo electrónico
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
                className="w-full bg-white/[0.03] border border-white/[0.08] focus:border-[#C8A96B]/50 rounded-lg px-4 py-3 text-[#F5F5F5] text-sm placeholder:text-[#A1A1AA]/50 outline-none transition-colors"
                placeholder="admin@defensajuridica.mx"
              />
            </div>

            <div>
              <label className="block text-xs text-[#A1A1AA] uppercase tracking-wider mb-2">
                Contraseña
              </label>
              <div className="relative">
                <input
                  type={showPass ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoComplete="current-password"
                  className="w-full bg-white/[0.03] border border-white/[0.08] focus:border-[#C8A96B]/50 rounded-lg px-4 py-3 pr-12 text-[#F5F5F5] text-sm placeholder:text-[#A1A1AA]/50 outline-none transition-colors"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#A1A1AA] hover:text-[#F5F5F5] transition-colors"
                  aria-label={showPass ? "Ocultar contraseña" : "Mostrar contraseña"}
                >
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {error && (
              <div className="flex items-center gap-2 text-red-400 text-sm bg-red-400/10 border border-red-400/20 rounded-lg px-4 py-3">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={isPending}
              className="w-full py-3.5 bg-[#C8A96B] hover:bg-[#DFC08A] disabled:opacity-60 text-[#0B0B0B] font-semibold rounded-lg transition-all duration-200"
            >
              {isPending ? "Ingresando..." : "Ingresar"}
            </button>
          </form>
        </div>

        <p className="text-center text-[#A1A1AA] text-xs mt-6">
          Acceso restringido — Solo personal autorizado
        </p>
      </div>
    </div>
  );
}
