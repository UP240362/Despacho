/**
 * Rate limiter en memoria — no requiere base de datos.
 * Funciona con sliding window. Ideal para servidor pequeño (single process).
 *
 * Límites configurados:
 *  - Páginas generales : 80 req / minuto  por IP
 *  - Rutas /api/*      : 30 req / minuto  por IP
 *  - Formulario contacto: 3 envíos / hora por IP
 *  - Login admin       : 5 intentos / 15 min por IP
 */

interface Entry {
  count: number;
  resetAt: number; // timestamp ms
}

// Store global (persiste mientras corre el proceso Node.js)
const store = new Map<string, Entry>();

// Limpiar entradas expiradas cada 5 minutos para evitar memory leaks
if (typeof setInterval !== "undefined") {
  setInterval(() => {
    const now = Date.now();
    for (const [key, entry] of store) {
      if (entry.resetAt < now) store.delete(key);
    }
  }, 5 * 60 * 1000);
}

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  resetAt: number; // timestamp ms
  retryAfterSec: number;
}

/**
 * @param key       Identificador único, p.ej. "contact:1.2.3.4"
 * @param max       Máximo de solicitudes permitidas en la ventana
 * @param windowMs  Duración de la ventana en milisegundos
 */
export function rateLimit(
  key: string,
  max: number,
  windowMs: number
): RateLimitResult {
  const now = Date.now();
  const existing = store.get(key);

  // Ventana expirada → reiniciar contador
  if (!existing || existing.resetAt < now) {
    const resetAt = now + windowMs;
    store.set(key, { count: 1, resetAt });
    return { allowed: true, remaining: max - 1, resetAt, retryAfterSec: 0 };
  }

  existing.count++;
  const allowed = existing.count <= max;
  const remaining = Math.max(0, max - existing.count);
  const retryAfterSec = allowed ? 0 : Math.ceil((existing.resetAt - now) / 1000);

  return { allowed, remaining, resetAt: existing.resetAt, retryAfterSec };
}

// ── Helpers con límites predefinidos ────────────────────────────────────────

/** Páginas normales: 80 req/min por IP */
export const limitGeneral = (ip: string) =>
  rateLimit(`general:${ip}`, 80, 60_000);

/** Rutas de API: 30 req/min por IP */
export const limitApi = (ip: string) =>
  rateLimit(`api:${ip}`, 30, 60_000);

/** Formulario de contacto: 3 envíos/hora por IP */
export const limitContact = (ip: string) =>
  rateLimit(`contact:${ip}`, 3, 60 * 60_000);

/** Login admin: 5 intentos en 15 min por IP */
export const limitLogin = (ip: string) =>
  rateLimit(`login:${ip}`, 5, 15 * 60_000);

// Alias para retrocompatibilidad con código anterior
export async function checkRateLimit(
  identifier: string,
  maxRequests = 3,
  windowMs = 60 * 60_000
): Promise<{ allowed: boolean; remaining: number }> {
  const result = rateLimit(identifier, maxRequests, windowMs);
  return { allowed: result.allowed, remaining: result.remaining };
}
