import { ArrowRight, Tag } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { promotions } from "@/data/promotions";
import { cn } from "@/lib/utils";

export function PromotionsSection() {
  return (
    <section className="bg-[var(--aa-light)] py-20 md:py-28" id="promociones">
      <div className="aa-container">
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="Promociones"
            subtitle="Ofertas destacadas en neumáticos y servicios para cuidar tu vehículo al mejor precio."
            title="Promociones activas"
          />
        </Reveal>

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {promotions.map((promotion, index) => (
            <Reveal delay={index * 0.05} key={promotion.id}>
              <article
                className={cn(
                  "group flex h-full min-h-[300px] flex-col rounded-[8px] border bg-white p-5 shadow-[0_18px_54px_rgba(11,13,16,0.07)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_72px_rgba(11,13,16,0.12)]",
                  promotion.highlight
                    ? "border-[var(--aa-red)]/35"
                    : "border-black/10",
                )}
              >
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={cn(
                      "inline-flex rounded-full px-3 py-1 text-xs font-black",
                      promotion.highlight
                        ? "bg-[var(--aa-red)] text-white"
                        : "bg-[var(--aa-red)]/10 text-[var(--aa-red)]",
                    )}
                  >
                    {promotion.badge}
                  </span>
                  <Tag
                    aria-hidden
                    className="text-[var(--aa-red)] opacity-80"
                    size={19}
                  />
                </div>
                <h3 className="mt-5 text-xl font-black leading-tight text-[var(--aa-black)]">
                  {promotion.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-6 text-[var(--aa-muted)]">
                  {promotion.description}
                </p>
                <p className="mt-5 text-xs font-bold text-[var(--aa-muted)]">
                  Oferta sujeta a disponibilidad.
                </p>
                <Button
                  className="mt-5 w-full"
                  href="#presupuesto"
                  icon={<ArrowRight aria-hidden size={17} />}
                  iconPosition="right"
                  variant={promotion.highlight ? "primary" : "secondary"}
                >
                  Ver promoción
                </Button>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
