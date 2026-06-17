export type Island =
  | "Tenerife"
  | "Gran Canaria"
  | "Lanzarote"
  | "Fuerteventura"
  | "La Palma";

export interface Workshop {
  id: string;
  name: string;
  island: Island;
  zone?: string;
  isNew?: boolean;
}
