"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, BadgeCheck, MessageCircle, MapPinned, ShieldCheck } from "lucide-react";
import Image from "next/image";
import { BudgetWizard } from "@/components/home/BudgetWizard";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { BRAND, SITE_SECTIONS } from "@/lib/constants";

const trustBadges = [
  { label: "Primeras marcas", icon: ShieldCheck },
  { label: "Autocentros en Canarias", icon: MapPinned },
  { label: "WhatsApp directo", icon: MessageCircle },
  { label: "Solicitud online", icon: BadgeCheck },
];

export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      className="relative isolate overflow-hidden bg-[var(--aa-black)] pb-6 pt-8 text-white md:pb-8 md:pt-8"
      id="inicio"
    >
      <div className="aa-hero-grid absolute inset-0 opacity-70" />
      <Image
        alt="Coche moderno con neumático destacado en un estudio oscuro"
        className="absolute inset-0 -z-10 h-full w-full object-cover object-[62%_center] opacity-46"
        fill
        priority
        sizes="100vw"
        src="/images/hero-automotive.png"
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#0b0d10_0%,rgba(11,13,16,0.92)_34%,rgba(11,13,16,0.48)_72%,rgba(11,13,16,0.72)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[var(--aa-black)] to-transparent" />

      <div className="aa-container relative grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="max-w-3xl pt-2">
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <Badge className="border-white/20 bg-white/10 text-white">
              Neumáticos y mantenimiento en Canarias
            </Badge>
            <h1 className="mt-6 max-w-4xl text-[2.65rem] font-black leading-[1.02] text-white md:text-6xl md:leading-[0.96] xl:text-[4.35rem]">
              Solicita tu presupuesto online sin esperas
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/76 md:text-xl">
              Indícanos tu matrícula, la medida del neumático o el servicio que
              necesitas. Elige tu taller más cercano y te ayudamos a encontrar
              la mejor opción.
            </p>
          </motion.div>

          <motion.div
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 flex flex-col gap-3 sm:flex-row"
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <MagneticButton href={SITE_SECTIONS.presupuesto}>
              Pedir presupuesto
              <ArrowRight aria-hidden className="ml-2" size={20} />
            </MagneticButton>
            <Button
              className="border-white/18 bg-white/10 text-white hover:border-white/50 hover:text-white"
              href={SITE_SECTIONS.talleres}
              variant="secondary"
            >
              Encontrar taller
            </Button>
          </motion.div>

          <motion.div
            animate="visible"
            className="mt-8 hidden grid-cols-2 gap-3 md:grid lg:grid-cols-4"
            initial="hidden"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: reduceMotion ? 0 : 0.08 } },
            }}
          >
            {trustBadges.map(({ icon: Icon, label }) => (
              <motion.div
                className="rounded-[8px] border border-white/12 bg-white/[0.08] p-3 text-sm font-bold text-white/86 backdrop-blur"
                key={label}
                variants={{
                  hidden: { opacity: 0, y: 12 },
                  visible: { opacity: 1, y: 0 },
                }}
              >
                <Icon aria-hidden className="mb-2 text-[var(--aa-red)]" size={18} />
                {label}
              </motion.div>
            ))}
          </motion.div>

          <div className="mt-8 hidden flex-wrap gap-3 text-sm font-semibold text-white/62 md:flex">
            <a className="aa-focus hover:text-white" href={BRAND.phoneHref}>
              Call Center: {BRAND.phoneLabel}
            </a>
            <span aria-hidden>•</span>
            <a className="aa-focus hover:text-white" href={BRAND.whatsappHref}>
              Escribir por WhatsApp
            </a>
          </div>
        </div>

        <motion.div
          animate={reduceMotion ? undefined : { y: [0, -8, 0] }}
          className="relative"
          transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <BudgetWizard />
        </motion.div>
      </div>
    </section>
  );
}
