"use client";

import { motion } from "framer-motion";
import { clsx } from "clsx";

interface ProgressBarProps {
  value: number;
  max?: number;
  color?: "accent" | "teal" | "violet" | "rose";
  size?: "sm" | "md" | "lg";
  showLabel?: boolean;
  label?: string;
  className?: string;
  animate?: boolean;
}

export function ProgressBar({
  value,
  max = 100,
  color = "accent",
  size = "md",
  showLabel = false,
  label,
  className,
  animate = true,
}: ProgressBarProps) {
  const percentage = Math.min(100, (value / max) * 100);

  const colorClasses = {
    accent: "bg-gradient-to-r from-oracle-accent to-oracle-glow",
    teal: "bg-gradient-to-r from-oracle-teal to-emerald-400",
    violet: "bg-gradient-to-r from-oracle-violet to-purple-400",
    rose: "bg-gradient-to-r from-oracle-rose to-pink-400",
  };

  const sizeClasses = {
    sm: "h-1",
    md: "h-2",
    lg: "h-3",
  };

  return (
    <div className={clsx("w-full", className)}>
      {(showLabel || label) && (
        <div className="flex justify-between mb-1.5">
          {label && (
            <span className="text-xs text-zinc-400">{label}</span>
          )}
          {showLabel && (
            <span className="text-xs font-mono text-zinc-500">
              {Math.round(percentage)}%
            </span>
          )}
        </div>
      )}
      <div
        className={clsx(
          "w-full bg-oracle-muted/50 rounded-full overflow-hidden",
          sizeClasses[size]
        )}
      >
        <motion.div
          className={clsx("h-full rounded-full", colorClasses[color])}
          initial={animate ? { width: 0 } : false}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}

interface ScoreRingProps {
  value: number;
  max?: number;
  size?: number;
  strokeWidth?: number;
  color?: "accent" | "teal" | "violet" | "rose";
  showValue?: boolean;
  label?: string;
  className?: string;
}

export function ScoreRing({
  value,
  max = 100,
  size = 80,
  strokeWidth = 6,
  color = "accent",
  showValue = true,
  label,
  className,
}: ScoreRingProps) {
  const percentage = Math.min(100, (value / max) * 100);
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (percentage / 100) * circumference;

  const colorValues = {
    accent: "#ff6b35",
    teal: "#00d4aa",
    violet: "#8b5cf6",
    rose: "#f43f5e",
  };

  return (
    <div className={clsx("relative inline-flex flex-col items-center", className)}>
      <svg width={size} height={size} className="transform -rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          className="text-oracle-muted/30"
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={colorValues[color]}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1, ease: "easeOut" }}
          style={{
            filter: `drop-shadow(0 0 8px ${colorValues[color]}40)`,
          }}
        />
      </svg>
      {showValue && (
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-display font-bold text-white" style={{ fontSize: size / 4 }}>
            {Math.round(value)}
          </span>
        </div>
      )}
      {label && (
        <span className="text-xs text-zinc-500 mt-2">{label}</span>
      )}
    </div>
  );
}
