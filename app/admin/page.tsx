import { auth, signOut } from "@/lib/auth";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { Scale, MessageSquare, LogOut, Eye } from "lucide-react";
import Link from "next/link";
import { formatDate } from "@/lib/utils";

export default async function AdminPage() {
  const session = await auth();
  if (!session?.user) redirect("/admin/login");

  const [totalMessages, unreadMessages, recentMessages] = await Promise.all([
    db.contactMessage.count(),
    db.contactMessage.count({ where: { read: false } }),
    db.contactMessage.findMany({
      orderBy: { createdAt: "desc" },
      take: 10,
    }),
  ]);

  return (
    <div className="min-h-screen bg-[#0B0B0B]">
      {/* Top bar */}
      <header className="border-b border-white/[0.06] px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Scale className="w-6 h-6 text-[#C8A96B]" />
            <span
              style={{ fontFamily: "var(--font-playfair)" }}
              className="text-[#F5F5F5] font-semibold"
            >
              Defensa Jurídica — Admin
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-[#A1A1AA] text-sm">{session.user.email}</span>
            <form
              action={async () => {
                "use server";
                await signOut({ redirectTo: "/admin/login" });
              }}
            >
              <button
                type="submit"
                className="flex items-center gap-2 text-[#A1A1AA] hover:text-[#F5F5F5] text-sm transition-colors"
              >
                <LogOut className="w-4 h-4" />
                Cerrar sesión
              </button>
            </form>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-10">
        <h1
          style={{ fontFamily: "var(--font-playfair)" }}
          className="text-3xl font-bold text-[#F5F5F5] mb-8"
        >
          Dashboard
        </h1>

        {/* Stats */}
        <div className="grid sm:grid-cols-3 gap-4 mb-10">
          <div className="glass rounded-xl p-6">
            <p className="text-[#A1A1AA] text-xs uppercase tracking-wider mb-3">Total mensajes</p>
            <p
              style={{ fontFamily: "var(--font-playfair)" }}
              className="text-4xl font-bold text-[#F5F5F5]"
            >
              {totalMessages}
            </p>
          </div>
          <div className="glass-gold rounded-xl p-6">
            <p className="text-[#A1A1AA] text-xs uppercase tracking-wider mb-3">Sin leer</p>
            <p
              style={{ fontFamily: "var(--font-playfair)" }}
              className="text-4xl font-bold text-[#C8A96B]"
            >
              {unreadMessages}
            </p>
          </div>
          <div className="glass rounded-xl p-6">
            <p className="text-[#A1A1AA] text-xs uppercase tracking-wider mb-3">Leídos</p>
            <p
              style={{ fontFamily: "var(--font-playfair)" }}
              className="text-4xl font-bold text-[#F5F5F5]"
            >
              {totalMessages - unreadMessages}
            </p>
          </div>
        </div>

        {/* Recent messages */}
        <div className="glass rounded-2xl overflow-hidden">
          <div className="flex items-center justify-between px-6 py-4 border-b border-white/[0.06]">
            <h2 className="text-[#F5F5F5] font-semibold flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-[#C8A96B]" />
              Mensajes recientes
            </h2>
            <Link
              href="/admin/messages"
              className="text-[#C8A96B] text-sm hover:text-[#DFC08A] transition-colors"
            >
              Ver todos →
            </Link>
          </div>

          {recentMessages.length === 0 ? (
            <div className="py-16 text-center text-[#A1A1AA]">
              <MessageSquare className="w-12 h-12 mx-auto mb-3 opacity-30" />
              <p>No hay mensajes todavía</p>
            </div>
          ) : (
            <div className="divide-y divide-white/[0.04]">
              {recentMessages.map((msg) => (
                <Link
                  key={msg.id}
                  href={`/admin/messages?id=${msg.id}`}
                  className="flex items-center gap-4 px-6 py-4 hover:bg-white/[0.02] transition-colors group"
                >
                  <div className="w-9 h-9 rounded-full bg-[#C8A96B]/[0.1] flex items-center justify-center flex-shrink-0">
                    <span className="text-[#C8A96B] text-sm font-semibold">
                      {msg.name[0].toUpperCase()}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-[#F5F5F5] text-sm font-medium truncate">{msg.name}</p>
                      {!msg.read && (
                        <span className="w-2 h-2 rounded-full bg-[#C8A96B] flex-shrink-0" />
                      )}
                    </div>
                    <p className="text-[#A1A1AA] text-xs truncate mt-0.5">{msg.message}</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-[#A1A1AA] text-xs">{formatDate(msg.createdAt)}</p>
                    {msg.area && (
                      <span className="text-[10px] text-[#C8A96B] border border-[#C8A96B]/20 rounded px-2 py-0.5 mt-1 inline-block">
                        {msg.area}
                      </span>
                    )}
                  </div>
                  <Eye className="w-4 h-4 text-[#A1A1AA] opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
                </Link>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
