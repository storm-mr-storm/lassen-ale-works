import { ReactNode } from "react";

type Variant = "primary" | "outline-light" | "outline-dark";

interface ButtonProps {
  children: ReactNode;
  variant?: Variant;
  href?: string;
  className?: string;
}

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-brand-orange border border-brand-orange text-white hover:bg-brand-orange/90",
  "outline-light":
    "border border-white/20 text-white hover:bg-white/10",
  "outline-dark":
    "border border-black/15 text-brand-dark hover:bg-black/5",
};

export default function Button({
  children,
  variant = "primary",
  href,
  className = "",
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center px-3 py-1.5 rounded-xl font-medium text-base leading-relaxed transition-colors whitespace-nowrap";

  if (href) {
    return (
      <a href={href} className={`${base} ${variantClasses[variant]} ${className}`}>
        {children}
      </a>
    );
  }

  return (
    <button className={`${base} ${variantClasses[variant]} ${className}`}>
      {children}
    </button>
  );
}
