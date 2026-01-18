"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge, HiddenLevelBadge } from "@/components/ui/badge";
import { ProgressBar, ScoreRing } from "@/components/ui/progress";
import {
  Brain,
  Eye,
  TrendIcon,
  ChevronDown,
  ChevronUp,
} from "@/components/icons";
import type { AudienceInsight, NicheInterest } from "@/types";

interface InsightsSectionProps {
  insights: AudienceInsight[];
  nicheInterests: NicheInterest[];
}

export function InsightsSection({
  insights,
  nicheInterests,
}: InsightsSectionProps) {
  const [expandedInsight, setExpandedInsight] = useState<string | null>(null);
  const [showAllInsights, setShowAllInsights] = useState(false);

  const sortedInsights = [...insights].sort(
    (a, b) => b.hiddenScore * b.confidence - a.hiddenScore * a.confidence
  );

  const displayedInsights = showAllInsights
    ? sortedInsights
    : sortedInsights.slice(0, 6);

  return (
    <section className="mb-12">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="mb-6"
      >
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 rounded-lg bg-oracle-teal/10">
            <Brain className="w-5 h-5 text-oracle-teal" />
          </div>
          <h2 className="font-display text-2xl font-bold text-white">
            Hidden Audience Insights
          </h2>
        </div>
        <p className="text-zinc-400">
          Interests and behaviors your audience doesn&apos;t explicitly show, but
          signals through engagement patterns
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Insights Grid */}
        <div className="lg:col-span-2 space-y-4">
          <AnimatePresence mode="popLayout">
            {displayedInsights.map((insight, index) => (
              <InsightCard
                key={insight.id}
                insight={insight}
                index={index}
                isExpanded={expandedInsight === insight.id}
                onToggle={() =>
                  setExpandedInsight(
                    expandedInsight === insight.id ? null : insight.id
                  )
                }
              />
            ))}
          </AnimatePresence>

          {insights.length > 6 && (
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              onClick={() => setShowAllInsights(!showAllInsights)}
              className="w-full py-3 text-sm text-zinc-400 hover:text-white transition-colors flex items-center justify-center gap-2"
            >
              {showAllInsights ? (
                <>
                  Show Less <ChevronUp className="w-4 h-4" />
                </>
              ) : (
                <>
                  Show {insights.length - 6} More Insights{" "}
                  <ChevronDown className="w-4 h-4" />
                </>
              )}
            </motion.button>
          )}
        </div>

        {/* Niche Interests Sidebar */}
        <div className="space-y-4">
          <Card className="animated-border" animated={true} delay={0.4}>
            <CardHeader>
              <CardTitle>
                <span className="flex items-center gap-2">
                  <Eye className="w-5 h-5 text-oracle-violet" />
                  Niche Interests
                </span>
              </CardTitle>
            </CardHeader>

            <div className="space-y-4">
              {nicheInterests.slice(0, 5).map((interest) => (
                <NicheInterestItem key={interest.id} interest={interest} />
              ))}
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}

function InsightCard({
  insight,
  index,
  isExpanded,
  onToggle,
}: {
  insight: AudienceInsight;
  index: number;
  isExpanded: boolean;
  onToggle: () => void;
}) {
  const hiddenLevel =
    insight.hiddenScore > 0.75
      ? "deep"
      : insight.hiddenScore > 0.5
      ? "moderate"
      : "surface";

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ delay: index * 0.05 }}
      className="insight-card glass rounded-2xl overflow-hidden"
    >
      <button
        onClick={onToggle}
        className="w-full p-5 text-left flex items-center gap-4"
      >
        <ScoreRing
          value={Math.round(insight.hiddenScore * 100)}
          size={56}
          strokeWidth={4}
          color={hiddenLevel === "deep" ? "accent" : hiddenLevel === "moderate" ? "violet" : "teal"}
        />

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h4 className="font-display font-semibold text-white truncate">
              {insight.topic}
            </h4>
            <HiddenLevelBadge level={hiddenLevel} />
          </div>
          <div className="flex items-center gap-3 text-sm">
            <span className="text-zinc-500">{insight.category}</span>
            <span className="flex items-center gap-1">
              <TrendIcon trend={insight.trend} />
              <span className="text-zinc-400 capitalize">{insight.trend}</span>
            </span>
          </div>
        </div>

        <motion.div
          animate={{ rotate: isExpanded ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDown className="w-5 h-5 text-zinc-400" />
        </motion.div>
      </button>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5 pt-0 border-t border-white/5">
              <div className="pt-4 space-y-4">
                <div>
                  <p className="text-xs text-zinc-500 uppercase tracking-wider mb-2">
                    Confidence Level
                  </p>
                  <ProgressBar
                    value={insight.confidence * 100}
                    color="teal"
                    size="sm"
                    showLabel
                  />
                </div>

                <div>
                  <p className="text-xs text-zinc-500 uppercase tracking-wider mb-2">
                    Audience Affinity
                  </p>
                  <ProgressBar
                    value={insight.affinity * 100}
                    color="violet"
                    size="sm"
                    showLabel
                  />
                </div>

                <div>
                  <p className="text-xs text-zinc-500 uppercase tracking-wider mb-2">
                    Evidence Keywords
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {insight.evidence.map((kw) => (
                      <Badge key={kw} variant="outline" size="sm">
                        {kw}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function NicheInterestItem({ interest }: { interest: NicheInterest }) {
  return (
    <div className="group">
      <div className="flex items-start justify-between mb-2">
        <div>
          <h5 className="font-medium text-white group-hover:text-oracle-accent transition-colors">
            {interest.name}
          </h5>
          <p className="text-xs text-zinc-500">{interest.audiencePercentage}% audience affinity</p>
        </div>
        <Badge
          variant={
            interest.engagementMultiplier > 2
              ? "accent"
              : interest.engagementMultiplier > 1.5
              ? "teal"
              : "outline"
          }
          size="sm"
        >
          {interest.engagementMultiplier.toFixed(1)}x
        </Badge>
      </div>
      <ProgressBar
        value={interest.audiencePercentage}
        color={interest.hiddenLevel === "deep" ? "accent" : "violet"}
        size="sm"
      />
    </div>
  );
}
