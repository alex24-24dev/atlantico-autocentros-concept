import type { InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  helper?: string;
};

export function Input({ className, helper, id, label, name, ...props }: InputProps) {
  const inputId = id ?? name;

  return (
    <label className="block text-sm font-semibold text-[var(--aa-graphite)]">
      <span>{label}</span>
      <input
        className={cn(
          "aa-focus mt-2 h-12 w-full rounded-[8px] border border-black/10 bg-white px-3 text-base text-[var(--aa-graphite)] shadow-sm transition placeholder:text-slate-400 focus:border-[var(--aa-red)]",
          className,
        )}
        id={inputId}
        name={name}
        {...props}
      />
      {helper ? (
        <span className="mt-1 block text-xs font-medium text-[var(--aa-muted)]">
          {helper}
        </span>
      ) : null}
    </label>
  );
}
