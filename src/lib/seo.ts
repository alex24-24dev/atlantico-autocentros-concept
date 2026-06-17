import { BRAND } from "@/lib/constants";

export const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "AutoRepair"],
  name: BRAND.name,
  description:
    "Red de autocentros para neumáticos y mantenimiento de vehículos en Canarias.",
  telephone: BRAND.phoneLabel,
  areaServed: "Canarias, España",
  url: "https://www.atlanticoautocentros.example",
  image: "https://www.atlanticoautocentros.example/images/hero-automotive.png",
  brand: {
    "@type": "Brand",
    name: BRAND.name,
  },
  serviceType: [
    "Neumáticos",
    "Cambio de aceite y filtros",
    "Frenos",
    "Aire acondicionado",
    "Planes de mantenimiento",
  ],
};
