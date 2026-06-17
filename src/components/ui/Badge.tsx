import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export function Badge({ className, ...props }: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-[var(--aa-red)]/20 bg-[var(--aa-red)]/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-[var(--aa-red)]",
        className,
      )}
      {...props}
    />
  );
}
