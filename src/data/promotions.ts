import type { Promotion } from "@/types/promotion";

export const promotions: Promotion[] = [
  {
    id: "pirelli-verano",
    title: "Promoción Pirelli verano",
    description:
      "Ventajas destacadas en neumáticos seleccionados. Consulta las condiciones en tu taller más cercano.",
    badge: "Oferta destacada",
    highlight: true,
  },
  {
    id: "bridgestone-verano",
    title: "Promoción Bridgestone verano",
    description:
      "Ahorra en el cambio de neumáticos con disponibilidad según medida y taller.",
    badge: "Neumáticos",
  },
  {
    id: "ofertas-neumaticos",
    title: "Ofertas en neumáticos",
    description:
      "Opciones para distintas medidas y necesidades. Oferta sujeta a disponibilidad.",
    badge: "Ahorro",
  },
  {
    id: "revision-mantenimiento",
    title: "Revisión y mantenimiento",
    description:
      "Servicios rápidos para preparar tu vehículo antes de viajar o pasar revisión.",
    badge: "Mantenimiento",
  },
];
