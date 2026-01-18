import express from "express";
import cors from "cors";
import { InstagramFetcher, generateDemoData } from "./instagram-fetcher";
import { analyzeAudience } from "./ai-analyzer";
import { ApiResponse, AnalysisResult } from "./types";

const app = express();
const PORT = process.env.PORT || 8080;

app.use(cors());
app.use(express.json());

// Health check endpoint
app.get("/health", (_, res) => {
  res.json({ status: "healthy", timestamp: new Date().toISOString() });
});

// Demo analysis endpoint (no auth required)
app.get("/api/analyze/demo", async (_, res) => {
  try {
    const demoData = generateDemoData();
    const analysis = analyzeAudience(demoData.profile, demoData.media);
    
    const response: ApiResponse<AnalysisResult> = {
      success: true,
      data: analysis,
    };
    
    res.json(response);
  } catch (error) {
    const response: ApiResponse<never> = {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error occurred",
    };
    res.status(500).json(response);
  }
});

// Real Instagram analysis endpoint
app.post("/api/analyze", async (req, res) => {
  const { accessToken, mediaLimit = 30 } = req.body;
  
  if (!accessToken) {
    const response: ApiResponse<never> = {
      success: false,
      error: "Access token is required",
    };
    return res.status(400).json(response);
  }
  
  try {
    const fetcher = new InstagramFetcher(accessToken);
    const data = await fetcher.fetchCompleteData(mediaLimit);
    const analysis = analyzeAudience(data.profile, data.media);
    
    const response: ApiResponse<AnalysisResult> = {
      success: true,
      data: analysis,
    };
    
    res.json(response);
  } catch (error) {
    const response: ApiResponse<never> = {
      success: false,
      error: error instanceof Error ? error.message : "Failed to analyze Instagram data",
    };
    res.status(500).json(response);
  }
});

// OAuth callback handler
app.get("/auth/callback", async (req, res) => {
  const { code } = req.query;
  
  if (!code) {
    return res.status(400).json({ error: "Authorization code is required" });
  }
  
  // In production, exchange code for access token
  // For now, redirect to frontend with code
  res.redirect(`http://localhost:3000/dashboard?code=${code}`);
});

// Get Instagram auth URL
app.get("/api/auth/instagram", (_, res) => {
  const appId = process.env.INSTAGRAM_APP_ID;
  const redirectUri = process.env.INSTAGRAM_REDIRECT_URI || "http://localhost:8080/auth/callback";
  
  if (!appId) {
    return res.status(500).json({ error: "Instagram App ID not configured" });
  }
  
  const authUrl = `https://api.instagram.com/oauth/authorize?client_id=${appId}&redirect_uri=${encodeURIComponent(redirectUri)}&scope=user_profile,user_media&response_type=code`;
  
  res.json({ authUrl });
});

app.listen(PORT, () => {
  console.log(`🔮 Audience Oracle API running on port ${PORT}`);
  console.log(`   Demo analysis: http://localhost:${PORT}/api/analyze/demo`);
});
