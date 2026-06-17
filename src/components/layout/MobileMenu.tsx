"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { MessageCircle, Phone, X } from "lucide-react";
import Image from "next/image";
import { navigation } from "@/data/navigation";
import { BRAND, SITE_SECTIONS } from "@/lib/constants";
import { cn } from "@/lib/utils";

type MobileMenuProps = {
  isOpen: boolean;
  onClose: () => void;
};

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const reduceMotion = useReducedMotion();

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          className="fixed inset-0 z-[80] bg-black/42 backdrop-blur-sm lg:hidden"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduceMotion ? undefined : { opacity: 0 }}
        >
          <motion.aside
            className="ml-auto flex h-full w-[min(88vw,390px)] flex-col bg-white px-5 py-5 shadow-2xl"
            initial={reduceMotion ? false : { x: 48, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={reduceMotion ? undefined : { x: 48, opacity: 0 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center justify-between gap-4">
              <Image
                alt="Atlántico Autocentros"
                className="h-10 w-auto"
                height={75}
                src="/images/brand/atlantico-logo-primary.png"
                width={246}
              />
              <button
                aria-label="Cerrar menú"
                className="aa-focus inline-flex h-11 w-11 items-center justify-center rounded-full border border-black/10 bg-white text-[var(--aa-graphite)]"
                onClick={onClose}
                type="button"
              >
                <X aria-hidden size={22} />
              </button>
            </div>

            <nav aria-label="Navegación móvil" className="mt-10 grid gap-2">
              {navigation.map((item) => (
                <a
                  className="aa-focus rounded-[8px] px-3 py-3 text-lg font-bold text-[var(--aa-graphite)] transition hover:bg-[var(--aa-light)] hover:text-[var(--aa-red)]"
                  href={item.href}
                  key={item.href}
                  onClick={onClose}
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="mt-auto grid gap-3 border-t border-black/10 pt-5">
              <a
                className={cn(
                  "aa-focus inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[var(--aa-graphite)] px-4 text-sm font-black text-white",
                )}
                href={BRAND.phoneHref}
              >
                <Phone aria-hidden size={18} />
                Llamar
              </a>
              <a
                className="aa-focus inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[var(--whatsapp)] px-4 text-sm font-black text-white"
                href={BRAND.whatsappHref}
              >
                <MessageCircle aria-hidden size={18} />
                WhatsApp
              </a>
              <a
                className="aa-focus inline-flex min-h-12 items-center justify-center rounded-full bg-[var(--aa-red)] px-4 text-sm font-black text-white"
                href={SITE_SECTIONS.presupuesto}
                onClick={onClose}
              >
                Presupuesto
              </a>
            </div>
          </motion.aside>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
