import type { SelectHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export type SelectOption = {
  label: string;
  value: string;
};

type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
  label: string;
  options: SelectOption[];
};

export function Select({
  className,
  id,
  label,
  name,
  options,
  ...props
}: SelectProps) {
  const selectId = id ?? name;

  return (
    <label className="block text-sm font-semibold text-[var(--aa-graphite)]">
      <span>{label}</span>
      <select
        className={cn(
          "aa-focus mt-2 h-12 w-full rounded-[8px] border border-black/10 bg-white px-3 text-base text-[var(--aa-graphite)] shadow-sm transition focus:border-[var(--aa-red)]",
          className,
        )}
        id={selectId}
        name={name}
        {...props}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}
