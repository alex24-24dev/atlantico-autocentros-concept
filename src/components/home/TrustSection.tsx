import { BadgeCheck, Clock3, MapPinned, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";

const trustItems = [
  {
    title: "Red de autocentros en Canarias",
    text: "Autocentros repartidos por las islas para atenderte cerca de ti.",
    icon: MapPinned,
  },
  {
    title: "Especialistas en neumáticos",
    text: "Te ayudamos a elegir la medida, la marca y la opción adecuada para tu vehículo.",
    icon: BadgeCheck,
  },
  {
    title: "Primeras marcas",
    text: "Trabajamos con marcas reconocidas para que conduzcas con seguridad.",
    icon: ShieldCheck,
  },
  {
    title: "Atención rápida y cercana",
    text: "Canales directos para pedir presupuesto, llamar o escribir por WhatsApp.",
    icon: Clock3,
  },
];

const brandPills = ["Pirelli", "Bridgestone", "First Stop"];

export function TrustSection() {
  return (
    <section
      className="border-y border-white/10 bg-[var(--aa-black)] py-16 text-white md:py-20"
      id="transparencia"
    >
      <div className="aa-container">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <Reveal>
            <div>
              <span className="inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-black uppercase tracking-[0.14em] text-white/64">
                Confianza
              </span>
              <h2 className="mt-5 text-3xl font-black leading-tight md:text-5xl">
                Confianza, cercanía y primeras marcas
              </h2>
              <div className="mt-6 flex flex-wrap gap-2">
                {brandPills.map((brand) => (
                  <span
                    className="rounded-full border border-white/12 bg-white/[0.06] px-4 py-2 text-sm font-black text-white/78"
                    key={brand}
                  >
                    {brand}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2">
            {trustItems.map((item, index) => {
              const Icon = item.icon;

              return (
                <Reveal delay={index * 0.05} key={item.title}>
                  <div className="h-full rounded-[8px] border border-white/10 bg-white/[0.06] p-5 backdrop-blur">
                    <Icon aria-hidden className="text-[var(--aa-red)]" size={26} />
                    <h3 className="mt-4 text-lg font-black">{item.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-white/62">
                      {item.text}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
