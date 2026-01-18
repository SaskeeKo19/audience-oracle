"use client";

import { motion } from "framer-motion";
import { clsx } from "clsx";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  glow?: "accent" | "teal" | "violet" | "none";
  animated?: boolean;
  delay?: number;
}

export function Card({
  children,
  className,
  hover = true,
  glow = "none",
  animated = true,
  delay = 0,
}: CardProps) {
  const glowClass = {
    accent: "hover:glow-accent",
    teal: "hover:glow-teal",
    violet: "hover:glow-violet",
    none: "",
  }[glow];

  const Component = animated ? motion.div : "div";
  const animationProps = animated
    ? {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.5, delay },
      }
    : {};

  return (
    <Component
      className={clsx(
        "glass rounded-2xl p-6",
        hover && "transition-all duration-300 hover:bg-oracle-slate/80",
        glowClass,
        className
      )}
      {...animationProps}
    >
      {children}
    </Component>
  );
}

export function CardHeader({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={clsx("flex items-center justify-between mb-4", className)}>
      {children}
    </div>
  );
}

export function CardTitle({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <h3
      className={clsx(
        "font-display text-lg font-semibold text-white",
        className
      )}
    >
      {children}
    </h3>
  );
}

export function CardDescription({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p className={clsx("text-sm text-zinc-400 mt-1", className)}>{children}</p>
  );
}

export function StatCard({
  label,
  value,
  subValue,
  icon,
  trend,
  color = "accent",
  delay = 0,
}: {
  label: string;
  value: string | number;
  subValue?: string;
  icon: React.ReactNode;
  trend?: "up" | "down" | "neutral";
  color?: "accent" | "teal" | "violet" | "rose";
  delay?: number;
}) {
  const colorClasses = {
    accent: "text-oracle-accent",
    teal: "text-oracle-teal",
    violet: "text-oracle-violet",
    rose: "text-oracle-rose",
  };

  const bgClasses = {
    accent: "bg-oracle-accent/10",
    teal: "bg-oracle-teal/10",
    violet: "bg-oracle-violet/10",
    rose: "bg-oracle-rose/10",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="stat-card glass rounded-2xl p-5 group"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium text-zinc-500 uppercase tracking-wider">
            {label}
          </p>
          <p
            className={clsx(
              "font-display text-3xl font-bold mt-1",
              colorClasses[color]
            )}
          >
            {value}
          </p>
          {subValue && (
            <p className="text-sm text-zinc-400 mt-1">{subValue}</p>
          )}
        </div>
        <div
          className={clsx(
            "p-3 rounded-xl transition-transform group-hover:scale-110",
            bgClasses[color]
          )}
        >
          <div className={colorClasses[color]}>{icon}</div>
        </div>
      </div>
      {trend && (
        <div className="mt-3 flex items-center gap-1">
          {trend === "up" && (
            <span className="text-emerald-400 text-xs">↑ Trending up</span>
          )}
          {trend === "down" && (
            <span className="text-rose-400 text-xs">↓ Declining</span>
          )}
          {trend === "neutral" && (
            <span className="text-zinc-400 text-xs">→ Stable</span>
          )}
        </div>
      )}
    </motion.div>
  );
}
