import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "dark" | "ghost" | "whatsapp";
type ButtonSize = "sm" | "md" | "lg";

type ButtonBaseProps = {
  children: ReactNode;
  className?: string;
  href?: string;
  icon?: ReactNode;
  iconPosition?: "left" | "right";
  variant?: ButtonVariant;
  size?: ButtonSize;
};

type ButtonProps = ButtonBaseProps &
  (
    | ({ href: string } & AnchorHTMLAttributes<HTMLAnchorElement>)
    | ({ href?: undefined } & ButtonHTMLAttributes<HTMLButtonElement>)
  );

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-[var(--aa-red)] text-white shadow-[0_18px_34px_rgba(226,38,48,0.28)] hover:bg-[var(--aa-red-dark)]",
  secondary:
    "border border-black/10 bg-white text-[var(--aa-graphite)] shadow-sm hover:border-[var(--aa-red)] hover:text-[var(--aa-red)]",
  dark: "bg-[var(--aa-graphite)] text-white shadow-[0_16px_30px_rgba(11,13,16,0.22)] hover:bg-black",
  ghost:
    "bg-transparent text-[var(--aa-graphite)] hover:bg-black/[0.04] hover:text-[var(--aa-red)]",
  whatsapp:
    "bg-[var(--whatsapp)] text-white shadow-[0_16px_30px_rgba(37,211,102,0.22)] hover:brightness-95",
};

const sizes: Record<ButtonSize, string> = {
  sm: "min-h-10 px-4 text-sm",
  md: "min-h-11 px-5 text-sm",
  lg: "min-h-12 px-6 text-base",
};

export function Button({
  children,
  className,
  href,
  icon,
  iconPosition = "left",
  size = "md",
  variant = "primary",
  ...props
}: ButtonProps) {
  const classes = cn(
    "aa-focus inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold transition duration-200 disabled:pointer-events-none disabled:opacity-50",
    sizes[size],
    variants[variant],
    className,
  );

  const content = (
    <>
      {icon && iconPosition === "left" ? icon : null}
      <span>{children}</span>
      {icon && iconPosition === "right" ? icon : null}
    </>
  );

  if (href) {
    return (
      <a
        className={classes}
        href={href}
        {...(props as AnchorHTMLAttributes<HTMLAnchorElement>)}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      className={classes}
      {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {content}
    </button>
  );
}
