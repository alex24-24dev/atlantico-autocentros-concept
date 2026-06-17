"use client";

import { Menu, Phone } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { navigation } from "@/data/navigation";
import { BRAND, SITE_SECTIONS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const update = () => setIsScrolled(window.scrollY > 16);
    update();
    window.addEventListener("scroll", update, { passive: true });

    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 border-b transition duration-300",
          isScrolled
            ? "border-black/10 bg-white/92 shadow-[0_12px_40px_rgba(11,13,16,0.08)] backdrop-blur-xl"
            : "border-white/10 bg-white/86 backdrop-blur-xl",
        )}
      >
        <div className="aa-container flex h-20 items-center justify-between gap-3">
          <a className="aa-focus shrink-0" href="#inicio" aria-label="Inicio">
            <Image
              alt="Atlántico Autocentros"
              className="h-10 w-auto md:h-12"
              height={75}
              priority
              src="/images/brand/atlantico-logo-primary.png"
              width={246}
            />
          </a>

          <nav
            aria-label="Navegación principal"
            className="hidden items-center gap-1 lg:flex"
          >
            {navigation.map((item) => (
              <a
                className="aa-focus group relative whitespace-nowrap rounded-full px-3 py-3 text-[13px] font-bold text-[var(--aa-graphite)] transition hover:text-[var(--aa-red)]"
                href={item.href}
                key={item.href}
              >
                {item.label}
                <span className="absolute inset-x-4 bottom-2 h-0.5 origin-left scale-x-0 rounded-full bg-[var(--aa-red)] transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              className="aa-focus inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-full border border-black/10 bg-white px-3 text-[13px] font-black text-[var(--aa-graphite)] shadow-sm transition hover:border-[var(--aa-red)] hover:text-[var(--aa-red)]"
              href={BRAND.phoneHref}
            >
              <Phone aria-hidden size={17} />
              <span>Call Center: {BRAND.phoneLabel}</span>
            </a>
            <Button href={SITE_SECTIONS.presupuesto}>Pedir presupuesto</Button>
          </div>

          <button
            aria-label="Abrir menú"
            className="aa-focus inline-flex h-11 w-11 items-center justify-center rounded-full border border-black/10 bg-white text-[var(--aa-graphite)] lg:hidden"
            onClick={() => setIsMenuOpen(true)}
            type="button"
          >
            <Menu aria-hidden size={24} />
          </button>
        </div>
      </header>
      <MobileMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </>
  );
}
