export type ServiceIconName =
  | "tires"
  | "maintenance"
  | "oil"
  | "brakes"
  | "battery"
  | "alignment"
  | "climate";

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: ServiceIconName;
}
