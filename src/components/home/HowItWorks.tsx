"use client";

import { motion, useReducedMotion } from "framer-motion";
import { CalendarCheck, ClipboardList, MapPinned } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const steps = [
  {
    title: "Elige neumático o servicio",
    text: "Selecciona matrícula, medida o el servicio que necesitas.",
    icon: ClipboardList,
  },
  {
    title: "Selecciona tu taller",
    text: "Escoge el centro más cómodo según tu isla o zona.",
    icon: MapPinned,
  },
  {
    title: "Recibe tu presupuesto y reserva",
    text: "Confirmamos disponibilidad, precio y cita contigo.",
    icon: CalendarCheck,
  },
];

export function HowItWorks() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="overflow-hidden bg-[var(--aa-light)] py-20 md:py-28">
      <div className="aa-container">
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="Proceso"
            title="Así de fácil es pedir tu presupuesto"
          />
        </Reveal>

        <div className="relative mt-12 grid gap-5 md:grid-cols-3">
          <div className="absolute left-[16.5%] right-[16.5%] top-10 hidden h-0.5 overflow-hidden bg-black/10 md:block">
            <motion.span
              className="absolute inset-y-0 left-0 w-24 rounded-full bg-[var(--aa-red)]"
              initial={{ x: "-100%" }}
              transition={{
                duration: reduceMotion ? 0 : 2.6,
                repeat: reduceMotion ? 0 : Infinity,
                repeatDelay: 0.8,
                ease: "easeInOut",
              }}
              whileInView={{ x: "720%" }}
            />
          </div>

          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <Reveal delay={index * 0.08} key={step.title}>
                <div className="relative h-full rounded-[8px] border border-black/10 bg-white p-6 text-center shadow-[0_16px_48px_rgba(11,13,16,0.06)]">
                  <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border-8 border-[var(--aa-light)] bg-[var(--aa-black)] text-white">
                    <Icon aria-hidden size={28} />
                  </div>
                  <span className="mt-5 inline-flex rounded-full bg-[var(--aa-red)]/10 px-3 py-1 text-xs font-black uppercase tracking-[0.12em] text-[var(--aa-red)]">
                    Paso {index + 1}
                  </span>
                  <h3 className="mt-4 text-xl font-black text-[var(--aa-black)]">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-[var(--aa-muted)]">
                    {step.text}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
