export interface AudienceInsight {
  id: string;
  category: string;
  topic: string;
  confidence: number;
  evidence: string[];
  hiddenScore: number;
  affinity: number;
  trend: "rising" | "stable" | "declining";
}

export interface NicheInterest {
  id: string;
  name: string;
  description: string;
  keywords: string[];
  relatedTopics: string[];
  engagementMultiplier: number;
  audiencePercentage: number;
  hiddenLevel: "deep" | "moderate" | "surface";
}

export interface ContentRecommendation {
  id: string;
  type: "topic" | "format" | "timing" | "hashtag" | "collaboration";
  title: string;
  description: string;
  reasoning: string;
  impactScore: number;
  effort: "low" | "medium" | "high";
  basedOnInsights: string[];
  suggestedContent?: string[];
}

export interface AnalysisResult {
  userId: string;
  analyzedAt: string;
  summary: {
    totalPosts: number;
    avgEngagement: number;
    topPerformingThemes: string[];
    audiencePersonality: string;
  };
  hiddenInsights: AudienceInsight[];
  nicheInterests: NicheInterest[];
  recommendations: ContentRecommendation[];
  engagementPatterns: {
    bestDays: string[];
    bestTimes: string[];
    optimalPostFrequency: number;
  };
}
