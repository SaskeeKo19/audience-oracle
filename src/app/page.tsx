"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import {
  OracleIcon,
  Instagram,
  Sparkles,
  Brain,
  Target,
  Zap,
  ArrowRight,
} from "@/components/icons";
import { Button } from "@/components/ui/button";

export default function LandingPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const handleDemoClick = () => {
    setIsLoading(true);
    router.push("/dashboard");
  };

  const features = [
    {
      icon: <Brain className="w-6 h-6" />,
      title: "Hidden Interest Detection",
      description:
        "Uncover niche interests your audience signals through engagement patterns, not obvious from surface analytics.",
      color: "teal",
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: "Deep Audience Insights",
      description:
        "Go beyond demographics. Understand the behavioral psychology and content preferences of your followers.",
      color: "accent",
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Smart Recommendations",
      description:
        "Get personalized content strategies based on AI analysis of what resonates with your specific audience.",
      color: "violet",
    },
  ];

  return (
    <div className="min-h-screen bg-oracle-deep bg-grid-pattern relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-radial-accent pointer-events-none" />
      <div className="absolute inset-0 bg-radial-teal pointer-events-none" />
      <div className="bg-noise" />

      {/* Floating orbs */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-oracle-accent/5 blur-3xl"
        animate={{
          x: [0, 50, 0],
          y: [0, 30, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-oracle-teal/5 blur-3xl"
        animate={{
          x: [0, -30, 0],
          y: [0, 50, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Header */}
      <header className="relative z-10 px-6 py-6">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <OracleIcon className="w-10 h-10" />
            <span className="font-display text-xl font-bold text-white">
              Audience Oracle
            </span>
          </div>
          <Button
            variant="outline"
            size="sm"
            icon={<Instagram className="w-4 h-4" />}
          >
            Connect Instagram
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <main className="relative z-10 px-6 pt-20 pb-32">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8"
            >
              <Sparkles className="w-4 h-4 text-oracle-accent" />
              <span className="text-sm text-zinc-300">
                AI-Powered Audience Intelligence
              </span>
            </motion.div>

            <h1 className="font-display text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Discover the{" "}
              <span className="gradient-text">Hidden Interests</span> of Your
              Instagram Audience
            </h1>

            <p className="text-xl text-zinc-400 mb-10 leading-relaxed">
              Standard analytics tell you <em>what</em> happened. Audience Oracle
              reveals <em>why</em>—uncovering the niche interests and behavioral
              patterns that drive engagement.
            </p>

            <div className="flex items-center justify-center gap-4 flex-wrap">
              <Button
                size="lg"
                onClick={handleDemoClick}
                loading={isLoading}
                icon={<ArrowRight className="w-5 h-5" />}
                iconPosition="right"
                className="glow-accent"
              >
                Try Demo Analysis
              </Button>
              <Button
                variant="secondary"
                size="lg"
                icon={<Instagram className="w-5 h-5" />}
              >
                Connect Your Account
              </Button>
            </div>
          </motion.div>

          {/* Features */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="glass rounded-2xl p-6 group hover:bg-oracle-slate/80 transition-all"
              >
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110 ${
                    feature.color === "accent"
                      ? "bg-oracle-accent/10 text-oracle-accent"
                      : feature.color === "teal"
                      ? "bg-oracle-teal/10 text-oracle-teal"
                      : "bg-oracle-violet/10 text-oracle-violet"
                  }`}
                >
                  {feature.icon}
                </div>
                <h3 className="font-display text-lg font-semibold text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </motion.div>

          {/* Preview */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="mt-20 relative"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-oracle-deep via-transparent to-transparent z-10 pointer-events-none" />
            <div className="glass-strong rounded-3xl p-8 border border-white/10">
              <div className="flex items-center gap-3 mb-6">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-oracle-rose" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-oracle-teal" />
                </div>
                <span className="text-xs text-zinc-500 font-mono">
                  audience-oracle.app/dashboard
                </span>
              </div>

              <div className="grid grid-cols-4 gap-4 opacity-60">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div
                    key={i}
                    className="glass rounded-xl p-4 h-24 skeleton"
                  />
                ))}
              </div>

              <div className="grid grid-cols-3 gap-4 mt-4 opacity-60">
                <div className="col-span-2 glass rounded-xl p-4 h-48 skeleton" />
                <div className="glass rounded-xl p-4 h-48 skeleton" />
              </div>
            </div>
          </motion.div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/5 py-8 px-6">
        <div className="max-w-6xl mx-auto flex items-center justify-between text-sm text-zinc-500">
          <span>© 2026 Audience Oracle. Built for content creators.</span>
          <span>
            Powered by lightweight AI · No data stored · Privacy first
          </span>
        </div>
      </footer>
    </div>
  );
}
