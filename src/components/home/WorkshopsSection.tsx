"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CalendarCheck, MapPin, Navigation } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getWorkshopsByIsland, islands } from "@/data/workshops";
import type { Island } from "@/types/workshop";
import { cn } from "@/lib/utils";
import { useState } from "react";

export function WorkshopsSection() {
  const [activeIsland, setActiveIsland] = useState<Island>("Tenerife");
  const reduceMotion = useReducedMotion();
  const activeWorkshops = getWorkshopsByIsland(activeIsland);
  const workshopCountLabel =
    activeWorkshops.length === 1 ? "1 taller" : `${activeWorkshops.length} talleres`;

  return (
    <section className="bg-white py-20 md:py-28" id="donde-estamos">
      <div className="aa-container">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
          <SectionHeading
            eyebrow="Talleres"
            subtitle="Filtra por isla y elige el centro más cómodo para solicitar presupuesto, cita o información."
            title="Encuentra tu autocentro Atlántico más cercano"
          />

          <div
            aria-label="Filtrar por isla"
            className="aa-no-scrollbar flex gap-2 overflow-x-auto lg:justify-end"
          >
            {islands.map((island) => {
              const isActive = activeIsland === island;

              return (
                <button
                  aria-pressed={isActive}
                  className={cn(
                    "aa-focus min-h-11 shrink-0 rounded-full border px-4 text-sm font-black transition",
                    isActive
                      ? "border-[var(--aa-red)] bg-[var(--aa-red)] text-white shadow-[0_14px_28px_rgba(226,38,48,0.22)]"
                      : "border-black/10 bg-white text-[var(--aa-graphite)] hover:border-[var(--aa-red)] hover:text-[var(--aa-red)]",
                  )}
                  key={island}
                  onClick={() => setActiveIsland(island)}
                  type="button"
                >
                  {island}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[0.72fr_1.28fr]">
          <div className="relative overflow-hidden rounded-[8px] bg-[var(--aa-graphite)] p-6 text-white shadow-[0_24px_70px_rgba(11,13,16,0.18)]">
            <div className="absolute inset-0 bg-[linear-gradient(145deg,rgba(226,38,48,0.28),transparent_44%)]" />
            <div className="relative">
              <span className="inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-black uppercase tracking-[0.14em] text-white/70">
                Canarias
              </span>
              <h3 className="mt-5 text-3xl font-black">
                {workshopCountLabel} en {activeIsland}
              </h3>
              <p className="mt-4 text-sm leading-6 text-white/68">
                Filtra por isla y elige el centro más cómodo para solicitar
                presupuesto, cita o información.
              </p>
              <div className="mt-8 grid gap-3 text-sm font-bold text-white/76">
                <span className="inline-flex items-center gap-2">
                  <MapPin aria-hidden size={17} />
                  Red local de autocentros
                </span>
                <span className="inline-flex items-center gap-2">
                  <Navigation aria-hidden size={17} />
                  Autocentro cercano y respuesta rápida
                </span>
              </div>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              animate={{ opacity: 1, y: 0 }}
              className="grid gap-4 sm:grid-cols-2"
              exit={reduceMotion ? undefined : { opacity: 0, y: 12 }}
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              key={activeIsland}
              transition={{ duration: 0.22 }}
            >
              {activeWorkshops.map((workshop) => (
                <article
                  className="rounded-[8px] border border-black/10 bg-white p-5 shadow-[0_16px_44px_rgba(11,13,16,0.06)] transition hover:-translate-y-1 hover:border-[var(--aa-red)]/35 hover:shadow-[0_24px_64px_rgba(11,13,16,0.1)]"
                  key={workshop.id}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-black uppercase tracking-[0.14em] text-[var(--aa-red)]">
                        {workshop.island}
                      </p>
                      <h3 className="mt-2 text-xl font-black text-[var(--aa-black)]">
                        {workshop.name}
                      </h3>
                    </div>
                    {workshop.isNew ? (
                      <span className="rounded-full bg-[var(--aa-red)]/10 px-3 py-1 text-xs font-black text-[var(--aa-red)]">
                        Nueva apertura
                      </span>
                    ) : null}
                  </div>
                  <div className="mt-5 flex flex-col gap-2 sm:flex-row">
                    <Button className="flex-1" href="#donde-estamos" variant="secondary">
                      Ver taller
                    </Button>
                    <Button
                      className="flex-1"
                      href="#presupuesto"
                      icon={<CalendarCheck aria-hidden size={17} />}
                    >
                      Pedir cita
                    </Button>
                  </div>
                </article>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
