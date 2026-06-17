import { MapPin, Phone } from "lucide-react";
import Image from "next/image";
import { navigation } from "@/data/navigation";
import { islands } from "@/data/workshops";
import { BRAND } from "@/lib/constants";

const legalLinks = [
  "Contacto",
  "Política de privacidad",
  "Política de cookies",
  "Aviso legal",
  "Canal de denuncias",
  "Transparencia",
];

export function Footer() {
  return (
    <footer className="bg-[var(--aa-black)] pb-24 pt-16 text-white md:pb-10">
      <div className="aa-container grid gap-10 md:grid-cols-[1.25fr_0.8fr_0.8fr_1fr]">
        <div>
          <Image
            alt="Atlántico Autocentros"
            className="h-10 w-auto md:h-12"
            height={75}
            src="/images/brand/atlantico-logo-white.png"
            width={246}
          />
          <p className="mt-5 max-w-sm text-sm leading-6 text-white/66">
            Neumáticos y mantenimiento para vehículos en Canarias.
          </p>
          <div className="mt-6 grid gap-3 text-sm font-semibold text-white/78">
            <a className="aa-focus inline-flex items-center gap-2" href={BRAND.phoneHref}>
              <Phone aria-hidden size={17} />
              Call Center: {BRAND.phoneLabel}
            </a>
            <span className="inline-flex items-center gap-2">
              <MapPin aria-hidden size={17} />
              Red de autocentros en Canarias
            </span>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-black uppercase tracking-[0.16em] text-white/48">
            Enlaces
          </h3>
          <ul className="mt-5 grid gap-3 text-sm font-semibold text-white/72">
            {navigation
              .filter((item) => item.label !== "Transparencia")
              .map((item) => (
                <li key={item.href}>
                  <a className="aa-focus transition hover:text-white" href={item.href}>
                    {item.label}
                  </a>
                </li>
              ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-black uppercase tracking-[0.16em] text-white/48">
            Talleres
          </h3>
          <ul className="mt-5 grid gap-3 text-sm font-semibold text-white/72">
            {islands.map((island) => (
              <li key={island}>
                <a className="aa-focus transition hover:text-white" href="#donde-estamos">
                  {island}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-black uppercase tracking-[0.16em] text-white/48">
            Legal
          </h3>
          <ul className="mt-5 grid gap-3 text-sm font-semibold text-white/72">
            {legalLinks.map((link) => (
              <li key={link}>
                <a className="aa-focus transition hover:text-white" href="#transparencia">
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="aa-container mt-12 border-t border-white/10 pt-6 text-sm text-white/46">
        <p>© Atlántico Autocentros. Todos los derechos reservados.</p>
        <p className="mt-2 text-xs text-white/38">
          Concepto visual no oficial creado como propuesta de rediseño.
        </p>
      </div>
    </footer>
  );
}
