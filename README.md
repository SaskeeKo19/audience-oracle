# Audience Oracle 🔮

**Discover Hidden Audience Insights for Instagram Content Creators**

Audience Oracle is a SaaS tool that analyzes Instagram followers' behavior to identify niche interests that aren't obvious from standard analytics, then provides personalized content recommendations based on those hidden insights.

![Audience Oracle](https://img.shields.io/badge/Next.js-14-black?style=flat-square)
![TypeScript](https://img.shields.io/badge/TypeScript-5.4-blue?style=flat-square)
![Tailwind](https://img.shields.io/badge/Tailwind-3.4-38bdf8?style=flat-square)

## ✨ Features

### 🧠 Hidden Interest Detection
- Uncover niche interests your audience signals through engagement patterns
- Analyze comments and interactions for behavioral signals
- Identify topics your audience cares about but doesn't explicitly mention

### 🎯 Deep Audience Insights
- Go beyond demographics to understand behavioral psychology
- Track content themes and their hidden appeal
- Discover "craftsmanship appreciation" and "nostalgia seekers" among your followers

### ⚡ Smart Recommendations
- Get personalized content strategies based on AI analysis
- Receive topic, format, timing, hashtag, and collaboration suggestions
- Impact scores help prioritize which recommendations to act on first

### 📊 Engagement Patterns
- Discover optimal posting days and times
- Understand weekly engagement distribution
- Get recommended posting frequency

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone and install frontend dependencies:**
```bash
cd saas
npm install
```

2. **Install backend dependencies:**
```bash
cd functions
npm install
```

3. **Set up environment variables (optional for real Instagram API):**
```bash
cp functions/.env.example functions/.env
# Edit .env with your Instagram App credentials
```

### Running the Application

1. **Start the backend API server:**
```bash
cd functions
npm run dev
```
The API will be available at `http://localhost:8080`

2. **Start the frontend (in a new terminal):**
```bash
npm run dev
```
The app will be available at `http://localhost:3000`

3. **View the demo:**
- Visit `http://localhost:3000` for the landing page
- Click "Try Demo Analysis" to see the dashboard with sample data

## 📁 Project Structure

```
saas/
├── src/
│   ├── app/
│   │   ├── page.tsx              # Landing page
│   │   ├── dashboard/
│   │   │   └── page.tsx          # Main dashboard
│   │   ├── layout.tsx            # Root layout
│   │   └── globals.css           # Global styles
│   ├── components/
│   │   ├── dashboard/
│   │   │   ├── header.tsx        # Dashboard header
│   │   │   ├── summary-section.tsx
│   │   │   ├── insights-section.tsx
│   │   │   ├── recommendations-section.tsx
│   │   │   └── engagement-chart.tsx
│   │   ├── ui/
│   │   │   ├── badge.tsx
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   └── progress.tsx
│   │   └── icons.tsx
│   └── types/
│       └── index.ts              # TypeScript types
├── functions/
│   └── src/
│       ├── server.ts             # Express API server
│       ├── instagram-fetcher.ts  # Instagram API integration
│       ├── ai-analyzer.ts        # AI analysis engine
│       └── types.ts              # Backend types
├── package.json
├── tailwind.config.ts
└── README.md
```

## 🔧 API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/health` | GET | Health check |
| `/api/analyze/demo` | GET | Get demo analysis with sample data |
| `/api/analyze` | POST | Analyze real Instagram account (requires access token) |
| `/api/auth/instagram` | GET | Get Instagram OAuth URL |
| `/auth/callback` | GET | OAuth callback handler |

## 🧪 How the AI Analysis Works

The analysis engine uses a lightweight NLP-inspired approach:

1. **Text Extraction**: Captions, comments, and hashtags are extracted from posts
2. **Topic Classification**: Content is categorized using a taxonomy of topics (Sustainable Living, Coffee Culture, Analog Hobbies, etc.)
3. **Hidden Signal Detection**: Comments and engagement patterns are analyzed for behavioral signals that indicate deeper interests
4. **Engagement Pattern Analysis**: Posting times and days are correlated with engagement rates
5. **Recommendation Generation**: Based on hidden insights, personalized recommendations are generated

### Topic Taxonomy
- Sustainable Living
- Mindfulness & Wellness
- Analog Hobbies
- Food & Culinary Arts
- Creative Arts
- Vintage & Nostalgia
- Nature & Outdoors
- Literature & Reading
- And more...

### Hidden Interest Signals
- Craftsmanship Appreciation
- Nostalgia Seekers
- Conscious Consumers
- Experience Collectors
- Knowledge Seekers
- Aesthetic Purists
- Ritual Enthusiasts
- Counter-Culture Curious

## 🎨 Design System

The UI uses a custom design system with:

- **Colors**: Deep midnight backgrounds with accent orange, teal, and violet
- **Typography**: Space Grotesk (display) + DM Sans (body) + JetBrains Mono (code)
- **Components**: Glass morphism cards, animated progress rings, and gradient effects
- **Animations**: Framer Motion for smooth transitions and interactions

## 🔐 Connecting Real Instagram Account

To use with a real Instagram account:

1. Create a Facebook App with Instagram Basic Display API
2. Configure OAuth redirect URIs
3. Add your App ID and Secret to `.env`
4. Use the "Connect Instagram" button to authenticate

## 📝 License

MIT License - feel free to use this for your own projects!

---

Built with ❤️ for content creators who want to truly understand their audience.
