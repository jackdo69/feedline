# Terminal News Aggregator - Complete Implementation Guide

## Project Overview

A responsive web app with terminal-style UI that aggregates news from Guardian + Reddit (NEWS mode) and articles from Substack (ARTICLES mode), with AI summarization via Claude API.

## Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Terminal UI**: react-terminal-ui
- **APIs**: Guardian, Reddit, Substack RSS, Anthropic Claude
- **Caching**: Redis (optional, in-memory fallback)

## Project Structure

```
feedline/
├── app/
│   ├── api/
│   │   ├── news/
│   │   │   └── route.ts          # NEWS mode endpoint
│   │   ├── articles/
│   │   │   └── route.ts          # ARTICLES mode endpoint
│   │   └── summarize/
│   │       └── route.ts          # Claude summarization
│   ├── page.tsx                  # Main terminal interface
│   ├── layout.tsx
│   └── globals.css
├── components/
│   ├── Terminal.tsx              # Main terminal component
│   ├── TerminalOutput.tsx        # Output formatter
│   └── ModeIndicator.tsx         # NEWS/ARTICLES badge
├── lib/
│   ├── types.ts                  # TypeScript interfaces
│   ├── sources/
│   │   ├── guardian.ts
│   │   ├── reddit.ts
│   │   └── substack.ts
│   ├── cache.ts                  # Simple in-memory cache
│   └── constants.ts              # Topic mappings, Substack lists
├── hooks/
│   └── useTerminal.ts            # Terminal state management
├── .env.local
├── package.json
└── tsconfig.json
```

## Installation Steps

### 1. Initialize Next.js Project

```bash
npx create-next-app@latest feedline --typescript --tailwind --app
cd feedline
```

### 2. Install Dependencies

```bash
npm install rss-parser @anthropic-ai/sdk
npm install --save-dev @types/node
```

### 3. Install Terminal UI

```bash
npm install react-terminal-ui
```

## Implementation Files

See the following files for complete implementation:

- `types.ts` - TypeScript interfaces
- `constants.ts` - Configuration and mappings
- `Terminal.tsx` - Main UI component
- `route.ts` files - API endpoints
- Source adapters - Guardian, Reddit, Substack integrations

## Environment Setup

Create `.env.local`:

```bash
# Guardian API (get from open-platform.theguardian.com)
GUARDIAN_API_KEY=your-key-here

# Reddit (optional OAuth, otherwise just set user agent)
REDDIT_CLIENT_ID=your-client-id
REDDIT_CLIENT_SECRET=your-secret
REDDIT_USER_AGENT=web:NewsAggregator:v1.0 (by /u/yourusername)

# Anthropic Claude
ANTHROPIC_API_KEY=sk-ant-api03-your-key

# Optional: Rate limiting
NEXT_PUBLIC_MAX_REQUESTS_PER_MINUTE=10
```

## Running the App

```bash
npm run dev
```

Open http://localhost:3000

## Testing Individual APIs

### Test Guardian

```bash
curl "https://content.guardianapis.com/search?q=technology&api-key=YOUR_KEY&page-size=5"
```

### Test Reddit

```bash
curl -A "web:TestApp:v1.0 (by /u/test)" "https://www.reddit.com/r/technology/hot.json?limit=5"
```

### Test Substack RSS

```bash
curl "https://platformer.substack.com/feed"
```

## Next Steps

1. Review and customize the Substack source lists in `constants.ts`
2. Adjust styling in `globals.css` for your preferred terminal aesthetic
3. Add error handling and loading states
4. Implement caching strategy (Redis or in-memory)
5. Add rate limiting middleware
6. Deploy to Vercel or similar platform

## Deployment Notes

- All API keys must be set as environment variables in your deployment platform
- Enable Edge Runtime for faster API responses (optional)
- Consider adding Redis for production caching
- Set up monitoring for API rate limits
