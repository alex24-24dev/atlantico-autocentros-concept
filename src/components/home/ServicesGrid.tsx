import {
  ArrowRight,
  BatteryCharging,
  CircleDot,
  ClipboardCheck,
  Disc3,
  Droplets,
  Gauge,
  Wind,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services } from "@/data/services";
import type { ServiceIconName } from "@/types/service";

const serviceIcons: Record<ServiceIconName, LucideIcon> = {
  alignment: Gauge,
  battery: BatteryCharging,
  brakes: Disc3,
  climate: Wind,
  maintenance: ClipboardCheck,
  oil: Droplets,
  tires: CircleDot,
};

export function ServicesGrid() {
  return (
    <section className="bg-white py-20 md:py-28" id="servicios">
      <div className="aa-container">
        <Reveal>
          <SectionHeading
            eyebrow="Servicios"
            subtitle="Neumáticos, mantenimiento y soluciones rápidas para tu vehículo en nuestra red de autocentros en Canarias."
            title="Servicios para mantener tu vehículo siempre a punto"
          />
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = serviceIcons[service.icon];

            return (
              <Reveal delay={index * 0.04} key={service.id}>
                <Card className="group flex h-full min-h-[238px] flex-col p-6 transition duration-300 hover:-translate-y-1 hover:border-[var(--aa-red)]/30 hover:shadow-[0_24px_70px_rgba(11,13,16,0.12)]">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-[8px] bg-[var(--aa-red)]/10 text-[var(--aa-red)] transition group-hover:bg-[var(--aa-red)] group-hover:text-white">
                    <Icon aria-hidden size={24} />
                  </div>
                  <h3 className="mt-5 text-xl font-black text-[var(--aa-black)]">
                    {service.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-6 text-[var(--aa-muted)]">
                    {service.description}
                  </p>
                  <Button
                    className="mt-6 w-fit px-0 text-[var(--aa-red)] hover:bg-transparent"
                    href="#presupuesto"
                    icon={<ArrowRight aria-hidden size={17} />}
                    iconPosition="right"
                    variant="ghost"
                  >
                    Ver servicio
                  </Button>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
