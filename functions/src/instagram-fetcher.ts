import axios from "axios";
import {
  InstagramUser,
  InstagramMedia,
  InstagramComment,
} from "./types";

const INSTAGRAM_GRAPH_API = "https://graph.instagram.com";

export class InstagramFetcher {
  private accessToken: string;

  constructor(accessToken: string) {
    this.accessToken = accessToken;
  }

  async fetchUserProfile(): Promise<InstagramUser> {
    const response = await axios.get(`${INSTAGRAM_GRAPH_API}/me`, {
      params: {
        fields: "id,username,account_type,media_count,followers_count,follows_count,biography,profile_picture_url",
        access_token: this.accessToken,
      },
    });
    return response.data;
  }

  async fetchUserMedia(limit: number = 50): Promise<InstagramMedia[]> {
    const allMedia: InstagramMedia[] = [];
    let nextUrl = `${INSTAGRAM_GRAPH_API}/me/media`;
    let params: Record<string, string | number> = {
      fields: "id,caption,media_type,media_url,permalink,timestamp,like_count,comments_count",
      limit: Math.min(limit, 100),
      access_token: this.accessToken,
    };

    while (allMedia.length < limit && nextUrl) {
      const response = await axios.get(nextUrl, { params });
      allMedia.push(...response.data.data);

      if (response.data.paging?.next) {
        nextUrl = response.data.paging.next;
        params = {}; // Next URL includes all params
      } else {
        break;
      }
    }

    return allMedia.slice(0, limit);
  }

  async fetchMediaComments(mediaId: string): Promise<InstagramComment[]> {
    try {
      const response = await axios.get(`${INSTAGRAM_GRAPH_API}/${mediaId}/comments`, {
        params: {
          fields: "id,text,timestamp,username,like_count,replies{id,text,timestamp,username,like_count}",
          access_token: this.accessToken,
        },
      });
      return response.data.data || [];
    } catch {
      return [];
    }
  }

  async fetchMediaInsights(mediaId: string) {
    try {
      const response = await axios.get(`${INSTAGRAM_GRAPH_API}/${mediaId}/insights`, {
        params: {
          metric: "engagement,impressions,reach,saved",
          access_token: this.accessToken,
        },
      });
      
      const insights: Record<string, number> = {};
      for (const metric of response.data.data) {
        insights[metric.name] = metric.values[0].value;
      }
      
      return {
        engagement: insights.engagement || 0,
        impressions: insights.impressions || 0,
        reach: insights.reach || 0,
        saved: insights.saved || 0,
      };
    } catch {
      return null;
    }
  }

  async fetchCompleteData(mediaLimit: number = 30) {
    const [profile, media] = await Promise.all([
      this.fetchUserProfile(),
      this.fetchUserMedia(mediaLimit),
    ]);

    // Fetch comments for each post (in parallel batches)
    const mediaWithComments = await Promise.all(
      media.map(async (post) => {
        const [comments, insights] = await Promise.all([
          this.fetchMediaComments(post.id),
          this.fetchMediaInsights(post.id),
        ]);
        return {
          ...post,
          comments,
          insights,
        };
      })
    );

    return {
      profile,
      media: mediaWithComments,
      fetchedAt: new Date().toISOString(),
    };
  }
}

// Demo data generator for testing without real Instagram API
export function generateDemoData() {
  const demoTopics = [
    "sustainable fashion", "minimalist living", "coffee culture", "urban gardening",
    "vinyl records", "film photography", "pottery", "sourdough baking",
    "vintage watches", "book collecting", "meditation", "cycling commuting",
    "zero waste", "journaling", "plant-based cooking", "analog hobbies"
  ];

  const generateCaption = () => {
    const templates = [
      "Love exploring {topic} lately! What's your take? 🌿",
      "Found this gem while diving into {topic}. The community here is amazing 💫",
      "Morning rituals are everything. {topic} has changed my perspective completely",
      "Anyone else obsessed with {topic}? Drop your favorites below 👇",
      "The intersection of {topic} and creativity never fails to inspire me",
    ];
    const topic = demoTopics[Math.floor(Math.random() * demoTopics.length)];
    return templates[Math.floor(Math.random() * templates.length)].replace("{topic}", topic);
  };

  const generateComments = (count: number) => {
    const commentTemplates = [
      "This is exactly what I needed to see today! 🙌",
      "Where did you find this? I've been searching forever",
      "The attention to detail is incredible",
      "This reminds me of {topic}",
      "Obsessed with this aesthetic",
      "My grandmother used to do something similar!",
      "Have you tried the one from {topic}?",
      "This is giving major {topic} vibes",
      "I started this journey last month and I'm hooked",
      "The craftsmanship here is unreal",
    ];

    return Array.from({ length: count }, (_, i) => ({
      id: `comment_${i}`,
      text: commentTemplates[Math.floor(Math.random() * commentTemplates.length)]
        .replace("{topic}", demoTopics[Math.floor(Math.random() * demoTopics.length)]),
      timestamp: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
      username: `user_${Math.floor(Math.random() * 10000)}`,
      like_count: Math.floor(Math.random() * 50),
    }));
  };

  const media = Array.from({ length: 30 }, (_, i) => ({
    id: `media_${i}`,
    caption: generateCaption(),
    media_type: "IMAGE" as const,
    media_url: `https://picsum.photos/seed/${i}/800/800`,
    permalink: `https://instagram.com/p/${i}`,
    timestamp: new Date(Date.now() - i * 2 * 24 * 60 * 60 * 1000).toISOString(),
    like_count: Math.floor(Math.random() * 2000) + 100,
    comments_count: Math.floor(Math.random() * 100) + 5,
    comments: generateComments(Math.floor(Math.random() * 20) + 5),
    insights: {
      engagement: Math.floor(Math.random() * 500) + 50,
      impressions: Math.floor(Math.random() * 10000) + 1000,
      reach: Math.floor(Math.random() * 8000) + 800,
      saved: Math.floor(Math.random() * 200) + 10,
    },
  }));

  return {
    profile: {
      id: "demo_user",
      username: "creative_soul",
      account_type: "MEDIA_CREATOR" as const,
      media_count: 156,
      followers_count: 12400,
      follows_count: 892,
      biography: "✨ Creating moments that matter | Slow living advocate | Coffee & vinyl enthusiast",
      profile_picture_url: "https://picsum.photos/seed/profile/200/200",
    },
    media,
    fetchedAt: new Date().toISOString(),
  };
}
