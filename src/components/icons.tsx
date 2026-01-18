"use client";

import {
  Eye,
  TrendingUp,
  TrendingDown,
  Minus,
  Sparkles,
  Target,
  Users,
  Lightbulb,
  Clock,
  Hash,
  Handshake,
  Layers,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  RefreshCw,
  Zap,
  Brain,
  Compass,
  Heart,
  MessageCircle,
  Bookmark,
  Share2,
  Instagram,
  ExternalLink,
  Check,
  X,
  AlertCircle,
  Info,
} from "lucide-react";

export {
  Eye,
  TrendingUp,
  TrendingDown,
  Minus,
  Sparkles,
  Target,
  Users,
  Lightbulb,
  Clock,
  Hash,
  Handshake,
  Layers,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  RefreshCw,
  Zap,
  Brain,
  Compass,
  Heart,
  MessageCircle,
  Bookmark,
  Share2,
  Instagram,
  ExternalLink,
  Check,
  X,
  AlertCircle,
  Info,
};

export function OracleIcon({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <circle cx="24" cy="24" r="20" fill="url(#oracle-gradient)" />
      <circle cx="24" cy="24" r="12" fill="#0a0a0f" />
      <circle cx="24" cy="24" r="6" fill="url(#oracle-inner)" />
      <circle cx="26" cy="22" r="2" fill="#fff" fillOpacity="0.8" />
      <defs>
        <radialGradient
          id="oracle-gradient"
          cx="0"
          cy="0"
          r="1"
          gradientUnits="userSpaceOnUse"
          gradientTransform="translate(24 24) rotate(90) scale(20)"
        >
          <stop stopColor="#ff8c5a" />
          <stop offset="1" stopColor="#ff6b35" />
        </radialGradient>
        <radialGradient
          id="oracle-inner"
          cx="0"
          cy="0"
          r="1"
          gradientUnits="userSpaceOnUse"
          gradientTransform="translate(24 24) rotate(90) scale(6)"
        >
          <stop stopColor="#00d4aa" />
          <stop offset="1" stopColor="#00a88a" />
        </radialGradient>
      </defs>
    </svg>
  );
}

export function TrendIcon({ trend }: { trend: "rising" | "stable" | "declining" }) {
  if (trend === "rising") {
    return <TrendingUp className="w-4 h-4 text-emerald-400" />;
  }
  if (trend === "declining") {
    return <TrendingDown className="w-4 h-4 text-rose-400" />;
  }
  return <Minus className="w-4 h-4 text-zinc-400" />;
}

export function RecommendationTypeIcon({ type }: { type: string }) {
  const iconClass = "w-5 h-5";
  
  switch (type) {
    case "topic":
      return <Lightbulb className={iconClass} />;
    case "format":
      return <Layers className={iconClass} />;
    case "timing":
      return <Clock className={iconClass} />;
    case "hashtag":
      return <Hash className={iconClass} />;
    case "collaboration":
      return <Handshake className={iconClass} />;
    default:
      return <Sparkles className={iconClass} />;
  }
}
