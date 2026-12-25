import Link from "next/link";
import type { ReactNode } from "react";

type BaseProps = {
  children: ReactNode;
  className?: string;
  variant?: "primary" | "outline" | "ghost";
};

const variantClasses: Record<NonNullable<BaseProps["variant"]>, string> = {
  primary:
    "gold-gradient text-charcoal font-semibold shadow-sm hover:scale-105 hover:shadow-lg",
  outline:
    "border border-gold text-foreground font-semibold hover:bg-gold hover:text-charcoal",
  ghost: "text-foreground font-semibold hover:text-gold",
};

const baseClasses =
  "gold-outline-focus inline-flex items-center justify-center gap-2 rounded-full px-7 py-3 text-sm transition-all duration-200";

export function ButtonLink({
  href,
  children,
  className = "",
  variant = "primary",
}: BaseProps & { href: string }) {
  return (
    <Link href={href} className={`${baseClasses} ${variantClasses[variant]} ${className}`}>
      {children}
    </Link>
  );
}

export function ButtonAnchor({
  href,
  children,
  className = "",
  variant = "primary",
}: BaseProps & { href: string }) {
  return (
    <a href={href} className={`${baseClasses} ${variantClasses[variant]} ${className}`}>
      {children}
    </a>
  );
}
