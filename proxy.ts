import { NextRequest, NextResponse } from "next/server";

/**
 * proxy.ts — Rate limiting para servidor pequeño.
 * (Next.js 16: middleware.ts fue renombrado a proxy.ts)
 *
 * Límites por IP:
 *  - Páginas generales : 80 req / minuto
 *  - Rutas /api/*      : 30 req / minuto
 *  - Login admin       : 5 intentos / 15 min
 */

interface Entry {
  count: number;
  resetAt: number;
}

const store = new Map<string, Entry>();

function rl(key: string, max: number, winMs: number) {
  const now = Date.now();
  const e = store.get(key);

  if (!e || e.resetAt < now) {
    store.set(key, { count: 1, resetAt: now + winMs });
    return { allowed: true, remaining: max - 1, resetAt: now + winMs };
  }

  e.count++;
  return {
    allowed: e.count <= max,
    remaining: Math.max(0, max - e.count),
    resetAt: e.resetAt,
  };
}

function getIp(req: NextRequest): string {
  return (
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    req.headers.get("x-real-ip") ??
    "unknown"
  );
}

function tooMany(resetAt: number, msg: string) {
  const retry = Math.ceil((resetAt - Date.now()) / 1000);
  return new NextResponse(JSON.stringify({ error: msg }), {
    status: 429,
    headers: {
      "Content-Type": "application/json",
      "Retry-After": String(retry),
    },
  });
}

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const ip = getIp(req);

  // 1. Login admin — 5 intentos / 15 min
  if (
    pathname.startsWith("/admin/login") ||
    pathname === "/api/auth/callback/credentials"
  ) {
    const { allowed, resetAt } = rl(`login:${ip}`, 5, 15 * 60_000);
    if (!allowed)
      return tooMany(resetAt, "Demasiados intentos. Espere 15 minutos.");
  }

  // 2. Rutas API — 30 req / minuto
  if (pathname.startsWith("/api/")) {
    const { allowed, resetAt } = rl(`api:${ip}`, 30, 60_000);
    if (!allowed)
      return tooMany(resetAt, "Demasiadas solicitudes. Intente en un momento.");
  }

  // 3. Trafico general — 80 req / minuto
  const { allowed, remaining, resetAt } = rl(`gen:${ip}`, 80, 60_000);
  if (!allowed)
    return tooMany(resetAt, "Ha superado el limite de solicitudes. Espere un momento.");

  const res = NextResponse.next();
  res.headers.set("X-RateLimit-Remaining", String(remaining));
  return res;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|logo|.*\.(?:svg|png|jpg|jpeg|gif|webp|ico)).*)",
  ],
};
