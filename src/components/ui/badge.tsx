"use client";

import { clsx } from "clsx";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "accent" | "teal" | "violet" | "rose" | "outline";
  size?: "sm" | "md";
  className?: string;
}

export function Badge({
  children,
  variant = "default",
  size = "sm",
  className,
}: BadgeProps) {
  const variantClasses = {
    default: "bg-zinc-800 text-zinc-300",
    accent: "bg-oracle-accent/20 text-oracle-glow",
    teal: "bg-oracle-teal/20 text-oracle-teal",
    violet: "bg-oracle-violet/20 text-oracle-violet",
    rose: "bg-oracle-rose/20 text-oracle-rose",
    outline: "bg-transparent border border-zinc-700 text-zinc-400",
  };

  const sizeClasses = {
    sm: "px-2 py-0.5 text-xs",
    md: "px-3 py-1 text-sm",
  };

  return (
    <span
      className={clsx(
        "inline-flex items-center font-medium rounded-full",
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
    >
      {children}
    </span>
  );
}

export function HiddenLevelBadge({
  level,
}: {
  level: "deep" | "moderate" | "surface";
}) {
  const config = {
    deep: { label: "Deep Insight", variant: "accent" as const },
    moderate: { label: "Moderate", variant: "violet" as const },
    surface: { label: "Surface", variant: "outline" as const },
  };

  const { label, variant } = config[level];

  return <Badge variant={variant}>{label}</Badge>;
}

export function EffortBadge({ effort }: { effort: "low" | "medium" | "high" }) {
  const config = {
    low: { label: "Quick Win", variant: "teal" as const },
    medium: { label: "Medium Effort", variant: "violet" as const },
    high: { label: "Major Project", variant: "rose" as const },
  };

  const { label, variant } = config[effort];

  return <Badge variant={variant}>{label}</Badge>;
}
