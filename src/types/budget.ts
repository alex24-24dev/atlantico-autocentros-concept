import type { Island } from "@/types/workshop";

export type BudgetMode = "matricula" | "medida" | "servicio";

export interface BudgetFormState {
  mode: BudgetMode;
  plate: string;
  width: string;
  ratio: string;
  rim: string;
  loadIndex: string;
  speedIndex: string;
  vehicleType: string;
  runFlat: "Sí" | "No";
  quantity: "2" | "4";
  serviceId: string;
  island: Island;
  workshop: string;
  name: string;
  phone: string;
  email: string;
  message: string;
  privacy: boolean;
  commercial: boolean;
}
