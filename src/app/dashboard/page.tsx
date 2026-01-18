"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Header } from "@/components/dashboard/header";
import { SummarySection } from "@/components/dashboard/summary-section";
import { InsightsSection } from "@/components/dashboard/insights-section";
import { RecommendationsSection } from "@/components/dashboard/recommendations-section";
import { EngagementChart } from "@/components/dashboard/engagement-chart";
import { OracleIcon, Sparkles } from "@/components/icons";
import type { AnalysisResult } from "@/types";

export default function DashboardPage() {
  const [data, setData] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchAnalysis = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("http://localhost:8080/api/analyze/demo");
      const result = await response.json();

      if (result.success && result.data) {
        setData(result.data);
      } else {
        setError(result.error || "Failed to fetch analysis");
      }
    } catch (err) {
      // If API is not running, use mock data
      console.warn("API not available, using mock data:", err);
      setData(generateMockData());
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnalysis();
  }, []);

  if (loading) {
    return <LoadingState />;
  }

  if (error && !data) {
    return <ErrorState error={error} onRetry={fetchAnalysis} />;
  }

  if (!data) {
    return <ErrorState error="No data available" onRetry={fetchAnalysis} />;
  }

  return (
    <div className="min-h-screen bg-oracle-deep bg-grid-pattern">
      <div className="bg-radial-accent fixed inset-0 pointer-events-none" />
      <div className="bg-radial-teal fixed inset-0 pointer-events-none" />

      <Header
        username={data.userId}
        onRefresh={fetchAnalysis}
        loading={loading}
      />

      <main className="relative z-10 max-w-7xl mx-auto px-6 py-8">
        <SummarySection data={data} />
        <InsightsSection
          insights={data.hiddenInsights}
          nicheInterests={data.nicheInterests}
        />
        <EngagementChart
          bestDays={data.engagementPatterns.bestDays}
          bestTimes={data.engagementPatterns.bestTimes}
          optimalFrequency={data.engagementPatterns.optimalPostFrequency}
        />
        <RecommendationsSection recommendations={data.recommendations} />
      </main>
    </div>
  );
}

function LoadingState() {
  return (
    <div className="min-h-screen bg-oracle-deep flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="inline-block mb-6"
        >
          <OracleIcon className="w-16 h-16" />
        </motion.div>
        <h2 className="font-display text-2xl font-bold text-white mb-2">
          Analyzing Your Audience
        </h2>
        <p className="text-zinc-400">
          Discovering hidden patterns and insights...
        </p>

        <div className="mt-8 flex items-center justify-center gap-2">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="w-2 h-2 rounded-full bg-oracle-accent"
              animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
              transition={{
                duration: 1,
                repeat: Infinity,
                delay: i * 0.2,
              }}
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
}

function ErrorState({
  error,
  onRetry,
}: {
  error: string;
  onRetry: () => void;
}) {
  return (
    <div className="min-h-screen bg-oracle-deep flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-md"
      >
        <div className="w-16 h-16 rounded-full bg-oracle-rose/10 flex items-center justify-center mx-auto mb-6">
          <Sparkles className="w-8 h-8 text-oracle-rose" />
        </div>
        <h2 className="font-display text-2xl font-bold text-white mb-2">
          Something went wrong
        </h2>
        <p className="text-zinc-400 mb-6">{error}</p>
        <button
          onClick={onRetry}
          className="px-6 py-3 bg-oracle-accent text-white rounded-xl font-medium hover:bg-oracle-glow transition-colors"
        >
          Try Again
        </button>
      </motion.div>
    </div>
  );
}

// Mock data generator for when API is not available
function generateMockData(): AnalysisResult {
  return {
    userId: "creative_soul",
    analyzedAt: new Date().toISOString(),
    summary: {
      totalPosts: 156,
      avgEngagement: 847,
      topPerformingThemes: ["Sustainable Living", "Coffee Culture", "Analog Hobbies"],
      audiencePersonality: "Thoughtful Curators",
    },
    hiddenInsights: [
      {
        id: "insight_1",
        category: "Behavioral Signal",
        topic: "Craftsmanship Appreciation",
        confidence: 0.89,
        evidence: ["handmade", "artisan", "process", "detail", "quality"],
        hiddenScore: 0.85,
        affinity: 0.78,
        trend: "rising",
      },
      {
        id: "insight_2",
        category: "Content Theme",
        topic: "Slow Living",
        confidence: 0.82,
        evidence: ["intentional", "simple", "minimal", "quality", "time"],
        hiddenScore: 0.72,
        affinity: 0.85,
        trend: "stable",
      },
      {
        id: "insight_3",
        category: "Behavioral Signal",
        topic: "Nostalgia Seekers",
        confidence: 0.76,
        evidence: ["remember", "classic", "vintage", "heritage", "timeless"],
        hiddenScore: 0.78,
        affinity: 0.71,
        trend: "rising",
      },
      {
        id: "insight_4",
        category: "Content Theme",
        topic: "Coffee Culture",
        confidence: 0.91,
        evidence: ["coffee", "brew", "morning", "ritual", "cafe"],
        hiddenScore: 0.45,
        affinity: 0.92,
        trend: "stable",
      },
      {
        id: "insight_5",
        category: "Behavioral Signal",
        topic: "Knowledge Seekers",
        confidence: 0.68,
        evidence: ["learn", "how to", "guide", "understand", "tip"],
        hiddenScore: 0.81,
        affinity: 0.65,
        trend: "rising",
      },
      {
        id: "insight_6",
        category: "Content Theme",
        topic: "Analog Hobbies",
        confidence: 0.74,
        evidence: ["vinyl", "film", "handmade", "craft", "manual"],
        hiddenScore: 0.68,
        affinity: 0.79,
        trend: "rising",
      },
      {
        id: "insight_7",
        category: "Behavioral Signal",
        topic: "Ritual Enthusiasts",
        confidence: 0.72,
        evidence: ["ritual", "routine", "daily", "morning", "practice"],
        hiddenScore: 0.75,
        affinity: 0.69,
        trend: "stable",
      },
      {
        id: "insight_8",
        category: "Content Theme",
        topic: "Sustainable Living",
        confidence: 0.87,
        evidence: ["sustainable", "eco", "ethical", "organic", "conscious"],
        hiddenScore: 0.52,
        affinity: 0.88,
        trend: "rising",
      },
    ],
    nicheInterests: [
      {
        id: "niche_1",
        name: "Craftsmanship Appreciation",
        description: "Values authenticity over convenience, willing to pay premium for quality",
        keywords: ["handmade", "artisan", "quality"],
        relatedTopics: ["The art of handmade", "The art of artisan", "The art of quality"],
        engagementMultiplier: 2.4,
        audiencePercentage: 42,
        hiddenLevel: "deep",
      },
      {
        id: "niche_2",
        name: "Slow Living",
        description: "Responds to intentional, mindful content about quality of life",
        keywords: ["minimal", "intentional", "simple"],
        relatedTopics: ["The art of minimal", "The art of intentional", "The art of simple"],
        engagementMultiplier: 2.1,
        audiencePercentage: 38,
        hiddenLevel: "deep",
      },
      {
        id: "niche_3",
        name: "Nostalgia Seekers",
        description: "Responds to storytelling and heritage brands",
        keywords: ["vintage", "classic", "heritage"],
        relatedTopics: ["The art of vintage", "The art of classic", "The art of heritage"],
        engagementMultiplier: 1.9,
        audiencePercentage: 35,
        hiddenLevel: "moderate",
      },
      {
        id: "niche_4",
        name: "Knowledge Seekers",
        description: "Values educational content with longer attention span",
        keywords: ["learn", "guide", "tutorial"],
        relatedTopics: ["The art of learn", "The art of guide", "The art of tutorial"],
        engagementMultiplier: 1.7,
        audiencePercentage: 31,
        hiddenLevel: "moderate",
      },
      {
        id: "niche_5",
        name: "Ritual Enthusiasts",
        description: "Values consistency and process-focused content",
        keywords: ["ritual", "routine", "practice"],
        relatedTopics: ["The art of ritual", "The art of routine", "The art of practice"],
        engagementMultiplier: 1.6,
        audiencePercentage: 28,
        hiddenLevel: "moderate",
      },
    ],
    recommendations: [
      {
        id: "rec_1",
        type: "topic",
        title: "Deep-dive into Craftsmanship Appreciation",
        description: "Your audience shows hidden interest in craftsmanship. Create content that explores this theme more explicitly.",
        reasoning: "This insight has a 85% hidden score, meaning it's not being directly addressed in your content but your audience is signaling interest through comments and saves.",
        impactScore: 92,
        effort: "medium",
        basedOnInsights: ["insight_1"],
        suggestedContent: [
          "Behind-the-scenes of your craftsmanship journey",
          "\"Why I appreciate handmade\" story post",
          "Tutorial or guide on quality craftsmanship",
        ],
      },
      {
        id: "rec_2",
        type: "format",
        title: "Create Slow Living Series",
        description: "Launch a recurring content series around slow living. Your audience has 38% affinity for this topic.",
        reasoning: "Deep niche interests like this create loyal superfans. The engagement multiplier of 2.1x suggests this content will outperform your average.",
        impactScore: 85,
        effort: "high",
        basedOnInsights: ["niche_2"],
        suggestedContent: [
          "Episode: The art of minimal",
          "Episode: The art of intentional",
          "Episode: The art of simple",
        ],
      },
      {
        id: "rec_3",
        type: "timing",
        title: "Optimize Your Posting Schedule",
        description: "Your audience is most active on Sunday and Saturday at 10:00 AM.",
        reasoning: "Posts during peak engagement windows receive 40-60% more initial engagement, which signals the algorithm to boost distribution.",
        impactScore: 75,
        effort: "low",
        basedOnInsights: [],
      },
      {
        id: "rec_4",
        type: "hashtag",
        title: "Use Niche-Specific Hashtags",
        description: "Based on your hidden audience interests, these niche hashtags could attract highly engaged followers.",
        reasoning: "Niche hashtags have lower competition but higher intent. Users following these are more likely to become loyal followers.",
        impactScore: 65,
        effort: "low",
        basedOnInsights: ["niche_1", "niche_2", "niche_3"],
        suggestedContent: [
          "#handmade",
          "#artisan",
          "#slowliving",
          "#intentionalliving",
          "#vintagestyle",
          "#heritagecraft",
        ],
      },
      {
        id: "rec_5",
        type: "collaboration",
        title: "Collaborate with Niche Creators",
        description: "Find creators in the Craftsmanship Appreciation space for collaboration. Your audiences likely overlap on hidden interests.",
        reasoning: "Collaborations that tap into shared hidden interests create stronger audience connections than surface-level partnerships.",
        impactScore: 88,
        effort: "high",
        basedOnInsights: ["insight_1"],
      },
      {
        id: "rec_6",
        type: "topic",
        title: "Explore Nostalgia-Driven Content",
        description: "Your audience has an underlying affinity for nostalgic, heritage-focused content. This isn't always obvious but shows up in their engagement.",
        reasoning: "Nostalgia Seekers represent 35% of your engaged audience. Content that taps into memory and heritage performs exceptionally well.",
        impactScore: 78,
        effort: "medium",
        basedOnInsights: ["insight_3"],
        suggestedContent: [
          "Share childhood memories related to your niche",
          "Feature heritage techniques or traditional methods",
          "\"Things they don't make like they used to\" series",
        ],
      },
    ],
    engagementPatterns: {
      bestDays: ["Sunday", "Saturday", "Thursday"],
      bestTimes: ["10:00 AM", "7:00 PM", "2:00 PM"],
      optimalPostFrequency: 4,
    },
  };
}
