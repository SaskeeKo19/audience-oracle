"use client";

import { motion } from "framer-motion";
import { StatCard } from "@/components/ui/card";
import { Users, Heart, Sparkles, Clock } from "@/components/icons";
import type { AnalysisResult } from "@/types";

interface SummarySectionProps {
  data: AnalysisResult;
}

export function SummarySection({ data }: SummarySectionProps) {
  const { summary, engagementPatterns, hiddenInsights } = data;

  const deepInsightsCount = hiddenInsights.filter(
    (i) => i.hiddenScore > 0.6
  ).length;

  return (
    <section className="mb-12">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="mb-6"
      >
        <h2 className="font-display text-2xl font-bold text-white mb-2">
          Your Audience at a Glance
        </h2>
        <p className="text-zinc-400">
          Based on analysis of {summary.totalPosts} posts and engagement patterns
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Audience Personality"
          value={summary.audiencePersonality}
          icon={<Users className="w-5 h-5" />}
          color="accent"
          delay={0.1}
        />
        <StatCard
          label="Avg. Engagement"
          value={summary.avgEngagement.toLocaleString()}
          subValue="interactions per post"
          icon={<Heart className="w-5 h-5" />}
          color="rose"
          delay={0.2}
        />
        <StatCard
          label="Hidden Insights"
          value={deepInsightsCount}
          subValue="deep audience signals"
          icon={<Sparkles className="w-5 h-5" />}
          color="teal"
          delay={0.3}
        />
        <StatCard
          label="Best Time to Post"
          value={engagementPatterns.bestTimes[0] || "N/A"}
          subValue={`on ${engagementPatterns.bestDays[0] || "weekdays"}`}
          icon={<Clock className="w-5 h-5" />}
          color="violet"
          delay={0.4}
        />
      </div>

      {/* Audience Personality Insight */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mt-6 glass rounded-2xl p-6 bg-gradient-to-r from-oracle-accent/5 to-transparent border-l-2 border-oracle-accent"
      >
        <div className="flex items-start gap-4">
          <div className="p-3 rounded-xl bg-oracle-accent/10">
            <Sparkles className="w-6 h-6 text-oracle-accent" />
          </div>
          <div>
            <h3 className="font-display text-lg font-semibold text-white mb-2">
              Your Audience: {summary.audiencePersonality}
            </h3>
            <p className="text-zinc-400 leading-relaxed">
              Your followers resonate most with content around{" "}
              <span className="text-oracle-teal font-medium">
                {summary.topPerformingThemes.slice(0, 2).join(" and ")}
              </span>
              . They&apos;re not just passive scrollers—they engage deeply with
              content that feels authentic and intentional. Focus on quality
              over quantity to keep them engaged.
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
