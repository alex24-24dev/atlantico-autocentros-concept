import type { BudgetMode } from "@/types/budget";

export const budgetTabs: Array<{ id: BudgetMode; label: string }> = [
  { id: "matricula", label: "Por matrícula" },
  { id: "medida", label: "Por medida" },
  { id: "servicio", label: "Por servicio" },
];

export const tireWidths = ["185", "195", "205", "215", "225", "235", "245"];
export const tireRatios = ["35", "40", "45", "50", "55", "60", "65"];
export const rimSizes = ["15", "16", "17", "18", "19", "20", "21"];
export const loadIndexes = ["88", "91", "94", "98", "102", "106"];
export const speedIndexes = ["H", "V", "W", "Y"];

export const vehicleTypes = ["Turismo", "Comercial", "4x4", "SUV"];

export const requestSteps = [
  {
    title: "Paso 1",
    label: "Vehículo",
  },
  {
    title: "Paso 2",
    label: "Taller",
  },
  {
    title: "Paso 3",
    label: "Contacto",
  },
];
