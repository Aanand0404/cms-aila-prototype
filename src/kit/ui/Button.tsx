import Link from "next/link";
import type { LucideIcon } from "lucide-react";

type Variant = "primary" | "secondary" | "ghost" | "danger";

const base =
  "inline-flex items-center justify-center gap-2 h-[42px] px-4 rounded-[6px] text-[14px] font-semibold whitespace-nowrap transition-colors disabled:opacity-60 disabled:cursor-not-allowed";
const variants: Record<Variant, string> = {
  primary: "bg-primary text-on-primary hover:bg-primary-hover",
  secondary: "bg-surface text-heading border border-line hover:bg-surface-2",
  ghost: "text-heading hover:bg-surface-2",
  // Quiet on purpose: the only solid button on any screen is the primary.
  danger: "bg-surface text-danger border border-line hover:border-danger hover:bg-danger-tint",
};

type Common = { variant?: Variant; icon?: LucideIcon; children: React.ReactNode; className?: string };

export function Button({ variant = "primary", icon: Icon, children, className = "", ...rest }: Common & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...rest}>
      {Icon && <Icon size={18} aria-hidden />}
      {children}
    </button>
  );
}

export function ButtonLink({ variant = "primary", icon: Icon, children, className = "", href }: Common & { href: string }) {
  return (
    <Link href={href} className={`${base} ${variants[variant]} ${className}`}>
      {Icon && <Icon size={18} aria-hidden />}
      {children}
    </Link>
  );
}

/** Square icon-only button with tooltip and aria-label. */
export function IconButton({ icon: Icon, label, className = "", ...rest }: { icon: LucideIcon; label: string } & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      aria-label={label}
      title={label}
      className={`inline-flex items-center justify-center w-9 h-9 rounded-[6px] border border-line bg-surface text-heading hover:bg-surface-2 ${className}`}
      {...rest}
    >
      <Icon size={18} aria-hidden />
    </button>
  );
}
