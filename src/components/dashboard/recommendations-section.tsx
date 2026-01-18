"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge, EffortBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScoreRing } from "@/components/ui/progress";
import {
  Lightbulb,
  RecommendationTypeIcon,
  ArrowRight,
  ChevronDown,
  Check,
} from "@/components/icons";
import type { ContentRecommendation } from "@/types";

interface RecommendationsSectionProps {
  recommendations: ContentRecommendation[];
}

type FilterType = "all" | "topic" | "format" | "timing" | "hashtag" | "collaboration";

export function RecommendationsSection({
  recommendations,
}: RecommendationsSectionProps) {
  const [filter, setFilter] = useState<FilterType>("all");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [completedIds, setCompletedIds] = useState<Set<string>>(new Set());

  const filteredRecs =
    filter === "all"
      ? recommendations
      : recommendations.filter((r) => r.type === filter);

  const toggleComplete = (id: string) => {
    const newCompleted = new Set(completedIds);
    if (newCompleted.has(id)) {
      newCompleted.delete(id);
    } else {
      newCompleted.add(id);
    }
    setCompletedIds(newCompleted);
  };

  const filterOptions: { value: FilterType; label: string }[] = [
    { value: "all", label: "All" },
    { value: "topic", label: "Topics" },
    { value: "format", label: "Formats" },
    { value: "timing", label: "Timing" },
    { value: "hashtag", label: "Hashtags" },
    { value: "collaboration", label: "Collabs" },
  ];

  return (
    <section className="mb-12">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="mb-6"
      >
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-lg bg-oracle-accent/10">
                <Lightbulb className="w-5 h-5 text-oracle-accent" />
              </div>
              <h2 className="font-display text-2xl font-bold text-white">
                Personalized Recommendations
              </h2>
            </div>
            <p className="text-zinc-400">
              Actionable strategies based on your hidden audience insights
            </p>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {filterOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => setFilter(option.value)}
                className={`px-3 py-1.5 text-sm rounded-lg transition-all ${
                  filter === option.value
                    ? "bg-oracle-accent text-white"
                    : "bg-oracle-slate/50 text-zinc-400 hover:text-white hover:bg-oracle-slate"
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <AnimatePresence mode="popLayout">
          {filteredRecs.map((rec, index) => (
            <RecommendationCard
              key={rec.id}
              recommendation={rec}
              index={index}
              isExpanded={expandedId === rec.id}
              isCompleted={completedIds.has(rec.id)}
              onToggleExpand={() =>
                setExpandedId(expandedId === rec.id ? null : rec.id)
              }
              onToggleComplete={() => toggleComplete(rec.id)}
            />
          ))}
        </AnimatePresence>
      </div>

      {filteredRecs.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12 text-zinc-500"
        >
          No recommendations in this category yet.
        </motion.div>
      )}
    </section>
  );
}

function RecommendationCard({
  recommendation,
  index,
  isExpanded,
  isCompleted,
  onToggleExpand,
  onToggleComplete,
}: {
  recommendation: ContentRecommendation;
  index: number;
  isExpanded: boolean;
  isCompleted: boolean;
  onToggleExpand: () => void;
  onToggleComplete: () => void;
}) {
  const typeColors: Record<string, "accent" | "teal" | "violet" | "rose"> = {
    topic: "accent",
    format: "violet",
    timing: "teal",
    hashtag: "rose",
    collaboration: "accent",
  };

  const color = typeColors[recommendation.type] || "accent";

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{
        opacity: isCompleted ? 0.5 : 1,
        scale: 1,
      }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ delay: index * 0.05 }}
      className={`glass rounded-2xl overflow-hidden transition-all ${
        isCompleted ? "opacity-50" : ""
      }`}
    >
      <div className="p-5">
        <div className="flex items-start gap-4">
          <ScoreRing
            value={recommendation.impactScore}
            size={60}
            strokeWidth={4}
            color={color}
            label="Impact"
          />

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <Badge
                variant={color}
                size="sm"
                className="flex items-center gap-1"
              >
                <RecommendationTypeIcon type={recommendation.type} />
                <span className="capitalize">{recommendation.type}</span>
              </Badge>
              <EffortBadge effort={recommendation.effort} />
            </div>

            <h4 className="font-display font-semibold text-white mb-1">
              {recommendation.title}
            </h4>
            <p className="text-sm text-zinc-400 line-clamp-2">
              {recommendation.description}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between mt-4 pt-4 border-t border-white/5">
          <Button
            variant="ghost"
            size="sm"
            onClick={onToggleExpand}
            icon={
              <motion.div
                animate={{ rotate: isExpanded ? 180 : 0 }}
                transition={{ duration: 0.2 }}
              >
                <ChevronDown className="w-4 h-4" />
              </motion.div>
            }
            iconPosition="right"
          >
            {isExpanded ? "Less" : "Details"}
          </Button>

          <Button
            variant={isCompleted ? "secondary" : "primary"}
            size="sm"
            onClick={onToggleComplete}
            icon={isCompleted ? <Check className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
            iconPosition="right"
          >
            {isCompleted ? "Done" : "Try This"}
          </Button>
        </div>
      </div>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5 border-t border-white/5">
              <div className="pt-4 space-y-4">
                <div>
                  <p className="text-xs text-zinc-500 uppercase tracking-wider mb-2">
                    Why This Works
                  </p>
                  <p className="text-sm text-zinc-300 leading-relaxed">
                    {recommendation.reasoning}
                  </p>
                </div>

                {recommendation.suggestedContent &&
                  recommendation.suggestedContent.length > 0 && (
                    <div>
                      <p className="text-xs text-zinc-500 uppercase tracking-wider mb-2">
                        Suggested Content Ideas
                      </p>
                      <ul className="space-y-2">
                        {recommendation.suggestedContent.map((content, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2 text-sm text-zinc-400"
                          >
                            <span className="text-oracle-accent mt-0.5">→</span>
                            <span>{content}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
