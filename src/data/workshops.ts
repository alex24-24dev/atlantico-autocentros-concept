import type { Island, Workshop } from "@/types/workshop";

export const islands: Island[] = [
  "Tenerife",
  "Gran Canaria",
  "Lanzarote",
  "Fuerteventura",
  "La Palma",
];

export const workshops: Workshop[] = [
  { id: "los-majuelos", name: "Los Majuelos", island: "Tenerife" },
  { id: "el-rosario", name: "El Rosario", island: "Tenerife" },
  { id: "la-laguna", name: "La Laguna", island: "Tenerife" },
  {
    id: "poligono-costa-sur",
    name: "Polígono Costa Sur",
    island: "Tenerife",
  },
  { id: "santa-cruz", name: "Santa Cruz", island: "Tenerife" },
  { id: "la-orotava", name: "La Orotava", island: "Tenerife" },
  {
    id: "valle-san-lorenzo",
    name: "Valle San Lorenzo",
    island: "Tenerife",
  },
  { id: "adeje", name: "Adeje", island: "Tenerife" },
  {
    id: "las-chafiras",
    name: "Las Chafiras",
    island: "Tenerife",
    isNew: true,
  },
  { id: "icod", name: "Icod", island: "Tenerife" },
  { id: "industrial", name: "Industrial", island: "Tenerife" },
  { id: "el-sebadal", name: "El Sebadal", island: "Gran Canaria" },
  { id: "las-torres", name: "Las Torres", island: "Gran Canaria" },
  { id: "melenara", name: "Melenara", island: "Gran Canaria" },
  { id: "arinaga", name: "Arinaga", island: "Gran Canaria" },
  { id: "playa-honda", name: "Playa Honda", island: "Lanzarote" },
  { id: "la-hondura", name: "La Hondura", island: "Fuerteventura" },
  { id: "el-paso", name: "El Paso", island: "La Palma" },
];

export function getWorkshopsByIsland(island: Island) {
  return workshops.filter((workshop) => workshop.island === island);
}
