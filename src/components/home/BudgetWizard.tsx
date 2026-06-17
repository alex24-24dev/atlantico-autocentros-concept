"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CheckCircle2, ChevronRight, RotateCcw } from "lucide-react";
import { FormEvent, useMemo, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import {
  budgetTabs,
  loadIndexes,
  requestSteps,
  rimSizes,
  speedIndexes,
  tireRatios,
  tireWidths,
  vehicleTypes,
} from "@/data/formOptions";
import { services } from "@/data/services";
import { getWorkshopsByIsland, islands } from "@/data/workshops";
import type { BudgetFormState, BudgetMode } from "@/types/budget";
import type { Island } from "@/types/workshop";
import { cn } from "@/lib/utils";

const initialForm: BudgetFormState = {
  mode: "matricula",
  plate: "",
  width: "225",
  ratio: "45",
  rim: "17",
  loadIndex: "91",
  speedIndex: "V",
  vehicleType: "Turismo",
  runFlat: "No",
  quantity: "4",
  serviceId: "neumaticos",
  island: "Tenerife",
  workshop: "Los Majuelos",
  name: "",
  phone: "",
  email: "",
  message: "",
  privacy: false,
  commercial: false,
};

function toOptions(values: string[]) {
  return values.map((value) => ({ label: value, value }));
}

export function BudgetWizard() {
  const [form, setForm] = useState<BudgetFormState>(initialForm);
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [privacyError, setPrivacyError] = useState(false);
  const reduceMotion = useReducedMotion();

  const workshopOptions = useMemo(
    () =>
      getWorkshopsByIsland(form.island).map((workshop) => ({
        label: workshop.name,
        value: workshop.name,
      })),
    [form.island],
  );

  const update = <K extends keyof BudgetFormState>(
    key: K,
    value: BudgetFormState[K],
  ) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  const updateIsland = (island: Island) => {
    const nextWorkshop = getWorkshopsByIsland(island)[0]?.name ?? "";
    setForm((current) => ({ ...current, island, workshop: nextWorkshop }));
  };

  const updateMode = (mode: BudgetMode) => {
    setForm((current) => ({ ...current, mode }));
    setStep(0);
    setSubmitted(false);
    setPrivacyError(false);
  };

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!form.privacy) {
      setPrivacyError(true);
      return;
    }

    setPrivacyError(false);
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div
        className="rounded-[8px] border border-white/18 bg-white/96 p-5 text-[var(--aa-graphite)] shadow-[0_28px_80px_rgba(0,0,0,0.28)] backdrop-blur-xl md:p-6"
        id="presupuesto"
      >
        <div className="flex min-h-[460px] flex-col items-center justify-center text-center">
          <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-[var(--aa-red)]/10 text-[var(--aa-red)]">
            <CheckCircle2 aria-hidden size={34} />
          </span>
          <h2 className="mt-5 text-3xl font-black text-[var(--aa-black)]">
            Solicitud preparada
          </h2>
          <p className="mt-3 max-w-sm text-sm leading-6 text-[var(--aa-muted)]">
            En una versión real, esta solicitud se enviaría directamente al
            equipo comercial de Atlántico Autocentros.
          </p>
          <Button
            className="mt-6"
            icon={<RotateCcw aria-hidden size={17} />}
            onClick={() => {
              setSubmitted(false);
              setForm(initialForm);
              setStep(0);
            }}
            type="button"
            variant="dark"
          >
            Preparar otra solicitud
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      className="rounded-[8px] border border-white/18 bg-white/96 p-4 text-[var(--aa-graphite)] shadow-[0_28px_80px_rgba(0,0,0,0.28)] backdrop-blur-xl md:p-5"
      id="presupuesto"
      onSubmit={handleSubmit}
    >
      <div className="flex flex-col gap-2 border-b border-black/10 pb-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.16em] text-[var(--aa-red)]">
              Presupuesto online
            </p>
            <h2 className="mt-1 text-2xl font-black text-[var(--aa-black)]">
              Elige cómo quieres empezar y te ayudamos a encontrar la mejor
              opción para tu vehículo.
            </h2>
          </div>
          <span className="hidden rounded-full bg-[var(--aa-light)] px-3 py-1 text-xs font-black text-[var(--aa-muted)] sm:inline-flex">
            Online
          </span>
        </div>

        <div
          aria-label="Tipo de solicitud"
          className="aa-no-scrollbar mt-4 flex gap-1 overflow-x-auto rounded-full bg-[var(--aa-light)] p-1 sm:gap-2"
          role="tablist"
        >
          {budgetTabs.map((tab) => {
            const isActive = form.mode === tab.id;

            return (
              <button
                aria-selected={isActive}
                className={cn(
                  "aa-focus relative min-h-10 flex-1 shrink-0 whitespace-nowrap rounded-full px-2 text-[12px] font-black transition sm:px-4 sm:text-sm",
                  isActive
                    ? "text-white"
                    : "text-[var(--aa-muted)] hover:text-[var(--aa-red)]",
                )}
                key={tab.id}
                onClick={() => updateMode(tab.id)}
                role="tab"
                type="button"
              >
                {isActive ? (
                  <motion.span
                    className="absolute inset-0 rounded-full bg-[var(--aa-red)]"
                    layoutId="budget-tab"
                    transition={{ duration: reduceMotion ? 0 : 0.22 }}
                  />
                ) : null}
                <span className="relative">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-5 grid grid-cols-3 gap-2">
        {requestSteps.map((item, index) => (
          <button
            className="aa-focus text-left"
            key={item.label}
            onClick={() => setStep(index)}
            type="button"
          >
            <span
              className={cn(
                "block h-1.5 rounded-full transition",
                index <= step ? "bg-[var(--aa-red)]" : "bg-black/10",
              )}
            />
            <span className="mt-2 block text-[11px] font-black uppercase tracking-[0.12em] text-[var(--aa-muted)]">
              {item.title}
            </span>
            <span className="block text-sm font-black text-[var(--aa-black)]">
              {item.label}
            </span>
          </button>
        ))}
      </div>

      <div className="min-h-[220px] py-3">
        <AnimatePresence mode="wait">
          <motion.div
            animate={{ opacity: 1, x: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, x: -14 }}
            initial={reduceMotion ? false : { opacity: 0, x: 14 }}
            key={`${form.mode}-${step}`}
            transition={{ duration: 0.24 }}
          >
            {step === 0 ? (
              <RequestFields form={form} update={update} />
            ) : null}
            {step === 1 ? (
              <WorkshopFields
                form={form}
                update={update}
                updateIsland={updateIsland}
                workshopOptions={workshopOptions}
              />
            ) : null}
            {step === 2 ? (
              <ContactFields
                form={form}
                privacyError={privacyError}
                update={update}
              />
            ) : null}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex flex-col gap-3 border-t border-black/10 pt-4 sm:flex-row">
        <Button
          className="sm:flex-1"
          disabled={step === 0}
          onClick={() => setStep((current) => Math.max(0, current - 1))}
          type="button"
          variant="secondary"
        >
          Atrás
        </Button>
        {step < 2 ? (
          <Button
            className="sm:flex-[1.4]"
            icon={<ChevronRight aria-hidden size={18} />}
            iconPosition="right"
            onClick={() => setStep((current) => Math.min(2, current + 1))}
            type="button"
          >
            Continuar
          </Button>
        ) : (
          <Button className="sm:flex-[1.4]" type="submit">
            Solicitar presupuesto
          </Button>
        )}
      </div>
    </form>
  );
}

type FieldProps = {
  form: BudgetFormState;
  update: <K extends keyof BudgetFormState>(
    key: K,
    value: BudgetFormState[K],
  ) => void;
};

function RequestFields({ form, update }: FieldProps) {
  if (form.mode === "matricula") {
    return (
      <div className="grid gap-4">
        <Input
          autoComplete="off"
          helper="Puedes dejarla en blanco si prefieres buscar por medida."
          label="Matrícula"
          name="plate"
          onChange={(event) => update("plate", event.target.value.toUpperCase())}
          placeholder="1234 ABC"
          value={form.plate}
        />
        <div className="rounded-[8px] border border-[var(--aa-red)]/15 bg-[var(--aa-red)]/5 p-4">
          <p className="text-sm font-bold leading-6 text-[var(--aa-graphite)]">
            Para darte una respuesta rápida y clara, elige cómo quieres empezar
            y selecciona el taller que te resulte más cómodo.
          </p>
        </div>
      </div>
    );
  }

  if (form.mode === "servicio") {
    return (
      <div className="grid gap-4">
        <Select
          label="Servicio"
          name="serviceId"
          onChange={(event) => update("serviceId", event.target.value)}
          options={services.map((service) => ({
            label: service.title,
            value: service.id,
          }))}
          value={form.serviceId}
        />
        <div className="rounded-[8px] bg-[var(--aa-light)] p-4">
          <p className="text-sm font-bold leading-6 text-[var(--aa-muted)]">
            Describe cualquier detalle en el mensaje final y te orientaremos
            desde el centro seleccionado.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-4">
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
        <Select
          label="Ancho"
          name="width"
          onChange={(event) => update("width", event.target.value)}
          options={toOptions(tireWidths)}
          value={form.width}
        />
        <Select
          label="Serie"
          name="ratio"
          onChange={(event) => update("ratio", event.target.value)}
          options={toOptions(tireRatios)}
          value={form.ratio}
        />
        <Select
          label="Llanta"
          name="rim"
          onChange={(event) => update("rim", event.target.value)}
          options={toOptions(rimSizes)}
          value={form.rim}
        />
        <Select
          label="Índice de carga"
          name="loadIndex"
          onChange={(event) => update("loadIndex", event.target.value)}
          options={toOptions(loadIndexes)}
          value={form.loadIndex}
        />
        <Select
          label="Código de velocidad"
          name="speedIndex"
          onChange={(event) => update("speedIndex", event.target.value)}
          options={toOptions(speedIndexes)}
          value={form.speedIndex}
        />
        <Select
          label="Tipo de vehículo"
          name="vehicleType"
          onChange={(event) => update("vehicleType", event.target.value)}
          options={toOptions(vehicleTypes)}
          value={form.vehicleType}
        />
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <SegmentedControl
          label="¿Antipinchazos?"
          onChange={(value) => update("runFlat", value as "Sí" | "No")}
          options={["No", "Sí"]}
          value={form.runFlat}
        />
        <SegmentedControl
          label="Cantidad"
          onChange={(value) => update("quantity", value as "2" | "4")}
          options={["2", "4"]}
          value={form.quantity}
        />
      </div>
    </div>
  );
}

type WorkshopFieldsProps = FieldProps & {
  updateIsland: (island: Island) => void;
  workshopOptions: Array<{ label: string; value: string }>;
};

function WorkshopFields({
  form,
  update,
  updateIsland,
  workshopOptions,
}: WorkshopFieldsProps) {
  return (
    <div className="grid gap-4">
      <Select
        label="Isla"
        name="island"
        onChange={(event) => updateIsland(event.target.value as Island)}
        options={islands.map((island) => ({ label: island, value: island }))}
        value={form.island}
      />
      <Select
        label="Taller"
        name="workshop"
        onChange={(event) => update("workshop", event.target.value)}
        options={workshopOptions}
        value={form.workshop}
      />
      <div className="grid gap-2 rounded-[8px] border border-black/10 bg-[var(--aa-light)] p-4 text-sm">
        <span className="font-black text-[var(--aa-black)]">
          Taller seleccionado
        </span>
        <span className="font-semibold text-[var(--aa-muted)]">
          {form.workshop}, {form.island}
        </span>
      </div>
    </div>
  );
}

type ContactFieldsProps = FieldProps & {
  privacyError: boolean;
};

function ContactFields({ form, privacyError, update }: ContactFieldsProps) {
  return (
    <div className="grid gap-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <Input
          autoComplete="name"
          label="Nombre y apellidos"
          name="name"
          onChange={(event) => update("name", event.target.value)}
          required
          value={form.name}
        />
        <Input
          autoComplete="tel"
          label="Teléfono"
          name="phone"
          onChange={(event) => update("phone", event.target.value)}
          required
          type="tel"
          value={form.phone}
        />
      </div>
      <Input
        autoComplete="email"
        label="Email"
        name="email"
        onChange={(event) => update("email", event.target.value)}
        required
        type="email"
        value={form.email}
      />
      <label className="block text-sm font-semibold text-[var(--aa-graphite)]">
        <span>Mensaje opcional</span>
        <textarea
          className="aa-focus mt-2 min-h-24 w-full resize-none rounded-[8px] border border-black/10 bg-white px-3 py-3 text-base shadow-sm transition focus:border-[var(--aa-red)]"
          name="message"
          onChange={(event) => update("message", event.target.value)}
          placeholder="Cuéntanos cualquier detalle útil para preparar la respuesta."
          value={form.message}
        />
      </label>

      <Checkbox
        checked={form.privacy}
        error={privacyError}
        label="Acepto la política de privacidad"
        onChange={(checked) => update("privacy", checked)}
      />
      <Checkbox
        checked={form.commercial}
        label="Acepto recibir comunicaciones relacionadas con mi solicitud"
        onChange={(checked) => update("commercial", checked)}
      />
    </div>
  );
}

type SegmentedControlProps = {
  label: string;
  onChange: (value: string) => void;
  options: string[];
  value: string;
};

function SegmentedControl({
  label,
  onChange,
  options,
  value,
}: SegmentedControlProps) {
  return (
    <div>
      <span className="text-sm font-semibold text-[var(--aa-graphite)]">
        {label}
      </span>
      <div className="mt-2 grid grid-cols-2 gap-2 rounded-full bg-[var(--aa-light)] p-1">
        {options.map((option) => {
          const isActive = option === value;

          return (
            <button
              aria-pressed={isActive}
              className={cn(
                "aa-focus min-h-10 rounded-full text-sm font-black transition",
                isActive
                  ? "bg-[var(--aa-graphite)] text-white shadow-sm"
                  : "text-[var(--aa-muted)] hover:text-[var(--aa-red)]",
              )}
              key={option}
              onClick={() => onChange(option)}
              type="button"
            >
              {option}
            </button>
          );
        })}
      </div>
    </div>
  );
}

type CheckboxProps = {
  checked: boolean;
  error?: boolean;
  label: string;
  onChange: (checked: boolean) => void;
};

function Checkbox({ checked, error, label, onChange }: CheckboxProps) {
  return (
    <label
      className={cn(
        "flex items-start gap-3 rounded-[8px] border p-3 text-sm font-semibold leading-5 transition",
        error
          ? "border-[var(--aa-red)] bg-[var(--aa-red)]/5 text-[var(--aa-red)]"
          : "border-black/10 bg-white text-[var(--aa-graphite)]",
      )}
    >
      <input
        checked={checked}
        className="mt-1 h-4 w-4 accent-[var(--aa-red)]"
        onChange={(event) => onChange(event.target.checked)}
        type="checkbox"
      />
      <span>{label}</span>
    </label>
  );
}
