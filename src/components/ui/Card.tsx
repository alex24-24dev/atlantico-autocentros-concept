import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-[8px] border border-black/[0.08] bg-white shadow-[0_18px_54px_rgba(11,13,16,0.08)]",
        className,
      )}
      {...props}
    />
  );
}
