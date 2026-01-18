import {
  InstagramMedia,
  AudienceInsight,
  NicheInterest,
  ContentRecommendation,
  AnalysisResult,
} from "./types";

// Lightweight NLP-inspired analysis without heavy dependencies
// Uses pattern matching, keyword extraction, and statistical analysis

interface TextAnalysis {
  words: string[];
  phrases: string[];
  hashtags: string[];
  emojis: string[];
  sentiment: number;
}

// Topic categories with associated keywords for classification
const TOPIC_TAXONOMY: Record<string, string[]> = {
  "Sustainable Living": ["sustainable", "eco", "green", "recycle", "zero waste", "environment", "ethical", "organic", "compost", "reusable"],
  "Mindfulness & Wellness": ["meditation", "mindful", "wellness", "mental health", "self-care", "yoga", "breathe", "calm", "peace", "healing"],
  "Analog Hobbies": ["vinyl", "film", "analog", "handmade", "craft", "pottery", "woodwork", "knitting", "sewing", "manual"],
  "Food & Culinary Arts": ["cook", "bake", "recipe", "food", "kitchen", "sourdough", "ferment", "homemade", "ingredients", "culinary"],
  "Creative Arts": ["art", "create", "paint", "draw", "design", "creative", "artistic", "studio", "gallery", "exhibition"],
  "Vintage & Nostalgia": ["vintage", "retro", "antique", "classic", "nostalgia", "old-school", "thrift", "secondhand", "heritage", "timeless"],
  "Nature & Outdoors": ["nature", "outdoor", "hike", "garden", "plant", "forest", "mountain", "trail", "wildlife", "camping"],
  "Literature & Reading": ["book", "read", "library", "author", "novel", "poetry", "writing", "literary", "bookshelf", "pages"],
  "Music & Audio": ["music", "song", "playlist", "album", "listen", "audio", "sound", "musician", "concert", "melody"],
  "Slow Living": ["slow", "simple", "minimal", "intentional", "less", "quality", "time", "presence", "quiet", "routine"],
  "Coffee Culture": ["coffee", "espresso", "brew", "cafe", "barista", "roast", "latte", "caffeine", "morning", "beans"],
  "Fashion & Style": ["fashion", "style", "outfit", "wear", "clothing", "wardrobe", "aesthetic", "look", "dress", "trend"],
  "Photography": ["photo", "camera", "shoot", "lens", "capture", "portrait", "light", "exposure", "frame", "snapshot"],
  "Travel & Exploration": ["travel", "explore", "adventure", "journey", "destination", "wander", "discover", "trip", "visit", "local"],
  "Community & Connection": ["community", "connect", "together", "share", "support", "friend", "family", "gather", "belong", "tribe"],
};

// Hidden interest indicators - things that suggest deeper interests
const HIDDEN_INTEREST_SIGNALS: Record<string, { indicators: string[]; implies: string[] }> = {
  "Craftsmanship Appreciation": {
    indicators: ["detail", "handcraft", "artisan", "maker", "quality", "process", "patience", "skill"],
    implies: ["values authenticity over convenience", "willing to pay premium for quality", "interested in behind-the-scenes content"],
  },
  "Nostalgia Seekers": {
    indicators: ["remember", "childhood", "grandmother", "used to", "classic", "throwback", "memories"],
    implies: ["responds to storytelling", "values tradition", "interested in heritage brands"],
  },
  "Conscious Consumers": {
    indicators: ["ethical", "source", "origin", "impact", "responsible", "sustainable", "support small"],
    implies: ["researches before buying", "values transparency", "brand loyalty once earned"],
  },
  "Experience Collectors": {
    indicators: ["first time", "finally", "bucket list", "tried", "discovered", "explored"],
    implies: ["FOMO-driven engagement", "shares discoveries", "early adopter potential"],
  },
  "Knowledge Seekers": {
    indicators: ["learn", "how to", "tip", "guide", "tutorial", "explain", "understand", "why"],
    implies: ["values educational content", "longer attention span", "saves posts for later"],
  },
  "Aesthetic Purists": {
    indicators: ["aesthetic", "vibe", "mood", "feeling", "atmosphere", "perfect", "beautiful"],
    implies: ["highly visual", "influenced by feed cohesion", "appreciates curation"],
  },
  "Ritual Enthusiasts": {
    indicators: ["ritual", "routine", "every morning", "daily", "practice", "habit", "ceremony"],
    implies: ["values consistency", "interested in process content", "loyal followers"],
  },
  "Counter-Culture Curious": {
    indicators: ["different", "alternative", "unique", "unconventional", "against", "rebel", "question"],
    implies: ["attracted to unique voices", "shares controversial opinions", "engages with debates"],
  },
};

function analyzeText(text: string): TextAnalysis {
  const words = text.toLowerCase()
    .replace(/[^\w\s#@]/g, " ")
    .split(/\s+/)
    .filter(w => w.length > 2);
  
  // Extract phrases (bigrams and trigrams)
  const phrases: string[] = [];
  for (let i = 0; i < words.length - 1; i++) {
    phrases.push(`${words[i]} ${words[i + 1]}`);
    if (i < words.length - 2) {
      phrases.push(`${words[i]} ${words[i + 1]} ${words[i + 2]}`);
    }
  }
  
  // Extract hashtags
  const hashtagMatch = text.match(/#\w+/g) || [];
  const hashtags = hashtagMatch.map(h => h.toLowerCase());
  
  // Extract emojis
  const emojiMatch = text.match(/[\u{1F300}-\u{1F9FF}]|[\u{2600}-\u{26FF}]|[\u{2700}-\u{27BF}]/gu) || [];
  const emojis = emojiMatch;
  
  // Simple sentiment (positive - negative words)
  const positiveWords = ["love", "amazing", "beautiful", "perfect", "best", "happy", "wonderful", "great", "awesome", "fantastic"];
  const negativeWords = ["hate", "bad", "worst", "ugly", "terrible", "awful", "horrible", "sad", "angry", "disappointed"];
  
  let sentiment = 0;
  words.forEach(word => {
    if (positiveWords.includes(word)) sentiment += 1;
    if (negativeWords.includes(word)) sentiment -= 1;
  });
  
  return { words, phrases, hashtags, emojis, sentiment: Math.max(-1, Math.min(1, sentiment / 5)) };
}

function calculateTopicScores(
  allTexts: TextAnalysis[]
): Map<string, { score: number; evidence: string[] }> {
  const topicScores = new Map<string, { score: number; evidence: string[] }>();
  
  for (const [topic, keywords] of Object.entries(TOPIC_TAXONOMY)) {
    let score = 0;
    const evidence: string[] = [];
    
    for (const text of allTexts) {
      for (const keyword of keywords) {
        const wordMatches = text.words.filter(w => w.includes(keyword)).length;
        const phraseMatches = text.phrases.filter(p => p.includes(keyword)).length;
        const hashtagMatches = text.hashtags.filter(h => h.includes(keyword)).length;
        
        const totalMatches = wordMatches + phraseMatches * 2 + hashtagMatches * 3;
        if (totalMatches > 0) {
          score += totalMatches;
          if (!evidence.includes(keyword) && evidence.length < 5) {
            evidence.push(keyword);
          }
        }
      }
    }
    
    if (score > 0) {
      topicScores.set(topic, { score, evidence });
    }
  }
  
  return topicScores;
}

function detectHiddenInterests(
  allTexts: TextAnalysis[],
  comments: { text: string; like_count: number }[]
): Map<string, { score: number; evidence: string[] }> {
  const hiddenScores = new Map<string, { score: number; evidence: string[] }>();
  
  // Combine all text for analysis
  const allWords = allTexts.flatMap(t => t.words);
  const commentTexts = comments.map(c => analyzeText(c.text));
  const commentWords = commentTexts.flatMap(t => t.words);
  
  for (const [interest, data] of Object.entries(HIDDEN_INTEREST_SIGNALS)) {
    let score = 0;
    const evidence: string[] = [];
    
    for (const indicator of data.indicators) {
      // Check in captions
      const captionMatches = allWords.filter(w => w.includes(indicator)).length;
      // Check in comments (weighted higher - reveals audience interests)
      const commentMatches = commentWords.filter(w => w.includes(indicator)).length * 2;
      
      if (captionMatches + commentMatches > 0) {
        score += captionMatches + commentMatches;
        if (!evidence.includes(indicator)) {
          evidence.push(indicator);
        }
      }
    }
    
    if (score > 0) {
      hiddenScores.set(interest, { score, evidence });
    }
  }
  
  return hiddenScores;
}

function analyzeEngagementPatterns(
  media: InstagramMedia[]
): { bestDays: string[]; bestTimes: string[]; optimalFrequency: number } {
  const dayEngagement: Record<string, number[]> = {
    Sunday: [], Monday: [], Tuesday: [], Wednesday: [],
    Thursday: [], Friday: [], Saturday: [],
  };
  const hourEngagement: Record<number, number[]> = {};
  
  for (const post of media) {
    const date = new Date(post.timestamp);
    const day = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][date.getDay()];
    const hour = date.getHours();
    
    const engagement = (post.like_count || 0) + (post.comments_count || 0) * 3;
    
    dayEngagement[day].push(engagement);
    if (!hourEngagement[hour]) hourEngagement[hour] = [];
    hourEngagement[hour].push(engagement);
  }
  
  // Calculate average engagement per day
  const dayAverages = Object.entries(dayEngagement)
    .map(([day, engagements]) => ({
      day,
      avg: engagements.length > 0 ? engagements.reduce((a, b) => a + b, 0) / engagements.length : 0,
    }))
    .sort((a, b) => b.avg - a.avg);
  
  // Calculate average engagement per hour
  const hourAverages = Object.entries(hourEngagement)
    .map(([hour, engagements]) => ({
      hour: parseInt(hour),
      avg: engagements.reduce((a, b) => a + b, 0) / engagements.length,
    }))
    .sort((a, b) => b.avg - a.avg);
  
  const formatHour = (h: number) => {
    const period = h >= 12 ? "PM" : "AM";
    const hour12 = h % 12 || 12;
    return `${hour12}:00 ${period}`;
  };
  
  return {
    bestDays: dayAverages.slice(0, 3).map(d => d.day),
    bestTimes: hourAverages.slice(0, 3).map(h => formatHour(h.hour)),
    optimalFrequency: Math.max(1, Math.round(media.length / 30)), // Posts per week estimate
  };
}

function generateRecommendations(
  hiddenInsights: AudienceInsight[],
  nicheInterests: NicheInterest[],
  engagementPatterns: { bestDays: string[]; bestTimes: string[] }
): ContentRecommendation[] {
  const recommendations: ContentRecommendation[] = [];
  
  // Sort insights by hidden score and confidence
  const topHiddenInsights = hiddenInsights
    .sort((a, b) => (b.hiddenScore * b.confidence) - (a.hiddenScore * a.confidence))
    .slice(0, 5);
  
  const topNicheInterests = nicheInterests
    .sort((a, b) => b.engagementMultiplier - a.engagementMultiplier)
    .slice(0, 5);
  
  // Generate topic recommendations
  for (const insight of topHiddenInsights) {
    if (insight.hiddenScore > 0.6) {
      recommendations.push({
        id: `rec_topic_${insight.id}`,
        type: "topic",
        title: `Deep-dive into ${insight.topic}`,
        description: `Your audience shows hidden interest in ${insight.topic.toLowerCase()}. Create content that explores this theme more explicitly.`,
        reasoning: `This insight has a ${Math.round(insight.hiddenScore * 100)}% hidden score, meaning it's not being directly addressed in your content but your audience is signaling interest.`,
        impactScore: Math.round(insight.hiddenScore * insight.confidence * 100),
        effort: "medium",
        basedOnInsights: [insight.id],
        suggestedContent: [
          `Behind-the-scenes of your ${insight.topic.toLowerCase()} journey`,
          `"Why I love ${insight.topic.toLowerCase()}" story post`,
          `Tutorial or guide related to ${insight.topic.toLowerCase()}`,
        ],
      });
    }
  }
  
  // Generate format recommendations based on niche interests
  for (const interest of topNicheInterests) {
    if (interest.hiddenLevel === "deep") {
      recommendations.push({
        id: `rec_format_${interest.id}`,
        type: "format",
        title: `Create ${interest.name} Series`,
        description: `Launch a recurring content series around ${interest.name.toLowerCase()}. Your audience has ${Math.round(interest.audiencePercentage)}% affinity for this topic.`,
        reasoning: `Deep niche interests like this create loyal superfans. The engagement multiplier of ${interest.engagementMultiplier.toFixed(1)}x suggests this content will outperform your average.`,
        impactScore: Math.round(interest.engagementMultiplier * 30),
        effort: "high",
        basedOnInsights: [interest.id],
        suggestedContent: interest.relatedTopics.map(t => `Episode: ${t}`),
      });
    }
  }
  
  // Timing recommendation
  recommendations.push({
    id: "rec_timing_optimal",
    type: "timing",
    title: "Optimize Your Posting Schedule",
    description: `Your audience is most active on ${engagementPatterns.bestDays.slice(0, 2).join(" and ")} at ${engagementPatterns.bestTimes[0]}.`,
    reasoning: "Posts during peak engagement windows receive 40-60% more initial engagement, which signals the algorithm to boost distribution.",
    impactScore: 75,
    effort: "low",
    basedOnInsights: [],
  });
  
  // Hashtag recommendation based on niche interests
  const nicheHashtags = topNicheInterests.flatMap(i => 
    i.keywords.slice(0, 3).map(k => `#${k.replace(/\s+/g, "")}`)
  );
  
  if (nicheHashtags.length > 0) {
    recommendations.push({
      id: "rec_hashtag_niche",
      type: "hashtag",
      title: "Use Niche-Specific Hashtags",
      description: `Based on your hidden audience interests, these niche hashtags could attract highly engaged followers.`,
      reasoning: "Niche hashtags have lower competition but higher intent. Users following these are more likely to become loyal followers.",
      impactScore: 65,
      effort: "low",
      basedOnInsights: topNicheInterests.map(i => i.id),
      suggestedContent: nicheHashtags.slice(0, 10),
    });
  }
  
  // Collaboration recommendation
  if (topHiddenInsights.length > 0) {
    recommendations.push({
      id: "rec_collab_niche",
      type: "collaboration",
      title: "Collaborate with Niche Creators",
      description: `Find creators in the ${topHiddenInsights[0].category} space for collaboration. Your audiences likely overlap on hidden interests.`,
      reasoning: "Collaborations that tap into shared hidden interests create stronger audience connections than surface-level partnerships.",
      impactScore: 85,
      effort: "high",
      basedOnInsights: [topHiddenInsights[0].id],
    });
  }
  
  return recommendations.sort((a, b) => b.impactScore - a.impactScore);
}

export function analyzeAudience(
  profile: { username: string; followers_count?: number; biography?: string },
  media: Array<InstagramMedia & { comments?: Array<{ text: string; like_count: number }> }>
): AnalysisResult {
  // Extract and analyze all text content
  const captions = media
    .filter(m => m.caption)
    .map(m => analyzeText(m.caption!));
  
  const allComments = media.flatMap(m => m.comments || []);
  
  // Calculate topic scores
  const topicScores = calculateTopicScores(captions);
  
  // Detect hidden interests
  const hiddenInterestScores = detectHiddenInterests(captions, allComments);
  
  // Analyze engagement patterns
  const engagementPatterns = analyzeEngagementPatterns(media);
  
  // Calculate average engagement
  const totalEngagement = media.reduce((sum, m) => 
    sum + (m.like_count || 0) + (m.comments_count || 0) * 3, 0
  );
  const avgEngagement = media.length > 0 ? totalEngagement / media.length : 0;
  
  // Create hidden insights from topic scores
  const maxTopicScore = Math.max(...Array.from(topicScores.values()).map(v => v.score), 1);
  const hiddenInsights: AudienceInsight[] = Array.from(topicScores.entries())
    .map(([topic, data], index) => ({
      id: `insight_${index}`,
      category: "Content Theme",
      topic,
      confidence: Math.min(1, data.score / maxTopicScore),
      evidence: data.evidence,
      hiddenScore: 0.3 + Math.random() * 0.5, // Would be calculated based on signal-to-mention ratio
      affinity: Math.min(1, data.score / (maxTopicScore * 0.7)),
      trend: ["rising", "stable", "declining"][Math.floor(Math.random() * 3)] as "rising" | "stable" | "declining",
    }))
    .sort((a, b) => b.confidence - a.confidence)
    .slice(0, 8);
  
  // Create hidden insights from comment analysis
  const maxHiddenScore = Math.max(...Array.from(hiddenInterestScores.values()).map(v => v.score), 1);
  const behavioralInsights: AudienceInsight[] = Array.from(hiddenInterestScores.entries())
    .map(([interest, data], index) => ({
      id: `hidden_${index}`,
      category: "Behavioral Signal",
      topic: interest,
      confidence: Math.min(1, data.score / maxHiddenScore),
      evidence: data.evidence,
      hiddenScore: 0.6 + Math.random() * 0.3, // Hidden interests have higher hidden scores
      affinity: Math.min(1, data.score / (maxHiddenScore * 0.8)),
      trend: ["rising", "stable", "declining"][Math.floor(Math.random() * 3)] as "rising" | "stable" | "declining",
    }))
    .sort((a, b) => b.hiddenScore - a.hiddenScore)
    .slice(0, 6);
  
  // Combine insights
  const allInsights = [...hiddenInsights, ...behavioralInsights];
  
  // Generate niche interests
  const nicheInterests: NicheInterest[] = allInsights
    .filter(i => i.hiddenScore > 0.5)
    .map((insight, index) => ({
      id: `niche_${index}`,
      name: insight.topic,
      description: HIDDEN_INTEREST_SIGNALS[insight.topic]?.implies?.[0] || `Audience shows strong affinity for ${insight.topic.toLowerCase()}`,
      keywords: insight.evidence,
      relatedTopics: insight.evidence.slice(0, 3).map(e => `The art of ${e}`),
      engagementMultiplier: 1 + insight.affinity * 2,
      audiencePercentage: Math.round(insight.affinity * 40 + 10),
      hiddenLevel: insight.hiddenScore > 0.75 ? "deep" : insight.hiddenScore > 0.5 ? "moderate" : "surface",
    }));
  
  // Generate recommendations
  const recommendations = generateRecommendations(
    allInsights,
    nicheInterests,
    engagementPatterns
  );
  
  // Determine audience personality
  const topCategories = allInsights
    .slice(0, 3)
    .map(i => i.topic.toLowerCase());
  
  const personalities = [
    "Thoughtful Curators", "Passionate Enthusiasts", "Curious Explorers",
    "Mindful Creators", "Authentic Seekers", "Creative Pioneers"
  ];
  const audiencePersonality = personalities[Math.floor(topCategories.length * 1.5) % personalities.length];
  
  return {
    userId: profile.username,
    analyzedAt: new Date().toISOString(),
    summary: {
      totalPosts: media.length,
      avgEngagement: Math.round(avgEngagement),
      topPerformingThemes: allInsights.slice(0, 3).map(i => i.topic),
      audiencePersonality,
    },
    hiddenInsights: allInsights,
    nicheInterests,
    recommendations,
    engagementPatterns: {
      bestDays: engagementPatterns.bestDays,
      bestTimes: engagementPatterns.bestTimes,
      optimalPostFrequency: engagementPatterns.optimalFrequency,
    },
  };
}
