// Instagram API Types
export interface InstagramUser {
  id: string;
  username: string;
  account_type: "PERSONAL" | "BUSINESS" | "MEDIA_CREATOR";
  media_count: number;
  followers_count?: number;
  follows_count?: number;
  biography?: string;
  profile_picture_url?: string;
}

export interface InstagramMedia {
  id: string;
  caption?: string;
  media_type: "IMAGE" | "VIDEO" | "CAROUSEL_ALBUM";
  media_url: string;
  permalink: string;
  timestamp: string;
  like_count?: number;
  comments_count?: number;
  insights?: MediaInsights;
}

export interface MediaInsights {
  engagement: number;
  impressions: number;
  reach: number;
  saved: number;
  shares?: number;
}

export interface InstagramComment {
  id: string;
  text: string;
  timestamp: string;
  username: string;
  like_count: number;
  replies?: InstagramComment[];
}

// Analysis Types
export interface AudienceInsight {
  id: string;
  category: string;
  topic: string;
  confidence: number;
  evidence: string[];
  hiddenScore: number; // How "hidden" this insight is (not obvious from surface data)
  affinity: number; // How strongly the audience relates to this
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
  impactScore: number; // 1-100
  effort: "low" | "medium" | "high";
  basedOnInsights: string[]; // IDs of insights this is based on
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

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}
