import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { Scale, ArrowLeft, MessageSquare, Mail, Phone, Clock } from "lucide-react";
import Link from "next/link";
import { formatDate } from "@/lib/utils";
import { markMessageRead } from "@/actions/admin";

export default async function MessagesPage({
  searchParams,
}: {
  searchParams: Promise<{ id?: string }>;
}) {
  const session = await auth();
  if (!session?.user) redirect("/admin/login");

  const { id: selectedId } = await searchParams;

  const messages = await db.contactMessage.findMany({
    orderBy: { createdAt: "desc" },
  });

  const selected = selectedId
    ? messages.find((m) => m.id === selectedId)
    : messages[0];

  // Mark as read if not already
  if (selected && !selected.read) {
    await markMessageRead(selected.id);
  }

  return (
    <div className="min-h-screen bg-[#0B0B0B] flex flex-col">
      {/* Header */}
      <header className="border-b border-white/[0.06] px-6 py-4 flex-shrink-0">
        <div className="max-w-7xl mx-auto flex items-center gap-4">
          <Link
            href="/admin"
            className="flex items-center gap-2 text-[#A1A1AA] hover:text-[#F5F5F5] transition-colors text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            Dashboard
          </Link>
          <span className="text-white/[0.1]">/</span>
          <div className="flex items-center gap-2">
            <Scale className="w-4 h-4 text-[#C8A96B]" />
            <span className="text-[#F5F5F5] text-sm font-medium">Mensajes</span>
          </div>
        </div>
      </header>

      <div className="flex flex-1 max-w-7xl mx-auto w-full px-6 py-8 gap-6">
        {/* Message list */}
        <div className="w-80 flex-shrink-0 glass rounded-2xl overflow-hidden h-fit">
          <div className="px-4 py-3 border-b border-white/[0.06]">
            <p className="text-[#F5F5F5] text-sm font-semibold flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-[#C8A96B]" />
              {messages.length} mensajes
            </p>
          </div>
          <div className="divide-y divide-white/[0.04] max-h-[600px] overflow-y-auto">
            {messages.length === 0 ? (
              <div className="py-10 text-center text-[#A1A1AA] text-sm">
                Sin mensajes
              </div>
            ) : (
              messages.map((msg) => (
                <Link
                  key={msg.id}
                  href={`/admin/messages?id=${msg.id}`}
                  className={`flex items-start gap-3 px-4 py-3 hover:bg-white/[0.02] transition-colors ${
                    selected?.id === msg.id ? "bg-[#C8A96B]/[0.06] border-l-2 border-[#C8A96B]" : ""
                  }`}
                >
                  <div className="w-8 h-8 rounded-full bg-[#C8A96B]/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-[#C8A96B] text-xs font-semibold">
                      {msg.name[0].toUpperCase()}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <p className="text-[#F5F5F5] text-xs font-medium truncate">{msg.name}</p>
                      {!msg.read && (
                        <span className="w-1.5 h-1.5 rounded-full bg-[#C8A96B] flex-shrink-0" />
                      )}
                    </div>
                    <p className="text-[#A1A1AA] text-[11px] truncate">{msg.message}</p>
                    <p className="text-[#A1A1AA]/60 text-[10px] mt-0.5">
                      {formatDate(msg.createdAt)}
                    </p>
                  </div>
                </Link>
              ))
            )}
          </div>
        </div>

        {/* Message detail */}
        {selected ? (
          <div className="flex-1 glass rounded-2xl p-8">
            <div className="flex items-start gap-4 mb-8 pb-8 border-b border-white/[0.06]">
              <div className="w-12 h-12 rounded-full bg-[#C8A96B]/10 border border-[#C8A96B]/20 flex items-center justify-center">
                <span className="text-[#C8A96B] font-bold">{selected.name[0].toUpperCase()}</span>
              </div>
              <div className="flex-1">
                <h2
                  style={{ fontFamily: "var(--font-playfair)" }}
                  className="text-2xl font-bold text-[#F5F5F5]"
                >
                  {selected.name}
                </h2>
                {selected.area && (
                  <span className="text-xs text-[#C8A96B] border border-[#C8A96B]/20 rounded px-2 py-0.5 mt-1 inline-block">
                    {selected.area}
                  </span>
                )}
              </div>
              <p className="text-[#A1A1AA] text-xs flex items-center gap-1.5">
                <Clock className="w-3 h-3" />
                {formatDate(selected.createdAt)}
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              <a
                href={`mailto:${selected.email}`}
                className="flex items-center gap-3 glass rounded-xl px-4 py-3 hover:border-[#C8A96B]/20 transition-colors group"
              >
                <Mail className="w-4 h-4 text-[#C8A96B]" />
                <div>
                  <p className="text-[#A1A1AA] text-[10px] uppercase tracking-wider">Email</p>
                  <p className="text-[#F5F5F5] text-sm group-hover:text-[#C8A96B] transition-colors">
                    {selected.email}
                  </p>
                </div>
              </a>
              <a
                href={`tel:${selected.phone}`}
                className="flex items-center gap-3 glass rounded-xl px-4 py-3 hover:border-[#C8A96B]/20 transition-colors group"
              >
                <Phone className="w-4 h-4 text-[#C8A96B]" />
                <div>
                  <p className="text-[#A1A1AA] text-[10px] uppercase tracking-wider">Teléfono</p>
                  <p className="text-[#F5F5F5] text-sm group-hover:text-[#C8A96B] transition-colors">
                    {selected.phone}
                  </p>
                </div>
              </a>
            </div>

            <div className="glass-gold rounded-xl p-6">
              <p className="text-[#A1A1AA] text-xs uppercase tracking-wider mb-3">Mensaje</p>
              <p className="text-[#F5F5F5] leading-relaxed whitespace-pre-wrap">{selected.message}</p>
            </div>
          </div>
        ) : (
          <div className="flex-1 glass rounded-2xl flex items-center justify-center">
            <div className="text-center text-[#A1A1AA]">
              <MessageSquare className="w-12 h-12 mx-auto mb-3 opacity-30" />
              <p>Seleccione un mensaje</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
