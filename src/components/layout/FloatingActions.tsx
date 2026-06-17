import { CalendarCheck, MessageCircle, Phone } from "lucide-react";
import { BRAND, SITE_SECTIONS } from "@/lib/constants";

export function FloatingActions() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-black/10 bg-white/94 px-3 py-2 shadow-[0_-16px_34px_rgba(11,13,16,0.12)] backdrop-blur-xl md:hidden">
      <div className="grid grid-cols-3 gap-2">
        <a
          className="aa-focus inline-flex min-h-12 flex-col items-center justify-center gap-1 rounded-[8px] bg-[var(--aa-graphite)] px-2 text-[11px] font-black text-white"
          href={BRAND.phoneHref}
        >
          <Phone aria-hidden size={17} />
          Llamar
        </a>
        <a
          className="aa-focus inline-flex min-h-12 flex-col items-center justify-center gap-1 rounded-[8px] bg-[var(--whatsapp)] px-2 text-[11px] font-black text-white"
          href={BRAND.whatsappHref}
        >
          <MessageCircle aria-hidden size={17} />
          WhatsApp
        </a>
        <a
          className="aa-focus inline-flex min-h-12 flex-col items-center justify-center gap-1 rounded-[8px] bg-[var(--aa-red)] px-2 text-[11px] font-black text-white"
          href={SITE_SECTIONS.presupuesto}
        >
          <CalendarCheck aria-hidden size={17} />
          Presupuesto
        </a>
      </div>
    </div>
  );
}
