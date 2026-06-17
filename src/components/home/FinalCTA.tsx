import { ArrowRight, Phone } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { BRAND, SITE_SECTIONS } from "@/lib/constants";

export function FinalCTA() {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="aa-container">
        <Reveal>
          <div className="relative overflow-hidden rounded-[8px] bg-[var(--aa-graphite)] p-6 text-white shadow-[0_28px_80px_rgba(11,13,16,0.22)] md:p-10 lg:p-12">
            <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(226,38,48,0.35),transparent_42%,rgba(255,255,255,0.08))]" />
            <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
              <div className="max-w-3xl">
                <span className="inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-black uppercase tracking-[0.14em] text-white/66">
                  Presupuesto, cita y taller cercano
                </span>
                <h2 className="mt-5 text-4xl font-black leading-tight md:text-6xl">
                  ¿Listo para recibir tu presupuesto?
                </h2>
                <p className="mt-5 text-base leading-7 text-white/70 md:text-lg">
                  Solicita un presupuesto para tus neumáticos o elige el
                  servicio que necesitas. Te ayudamos a encontrar la mejor
                  opción en tu taller más cercano.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                <Button
                  href={SITE_SECTIONS.presupuesto}
                  icon={<ArrowRight aria-hidden size={18} />}
                  iconPosition="right"
                  size="lg"
                >
                  Pedir presupuesto
                </Button>
                <Button
                  className="border-white/14 bg-white/10 text-white hover:border-white/40 hover:text-white"
                  href={BRAND.phoneHref}
                  icon={<Phone aria-hidden size={18} />}
                  size="lg"
                  variant="secondary"
                >
                  Llamar al Call Center
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
