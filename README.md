# Terminal News Aggregator - Setup & Usage Guide

A responsive terminal-style news aggregator that fetches news from Guardian + Reddit (NEWS mode) and articles from Substack (ARTICLES mode), powered by Claude AI for summarization.

## Quick Start

### 1. Clone or Create Project

```bash
npx create-next-app@latest feedline --typescript --tailwind --app
cd feedline
```

### 2. Install Dependencies

```bash
npm install rss-parser @anthropic-ai/sdk
```

### 3. Copy Implementation Files

Copy all the generated files to your project:

```
lib/
  ├── types.ts
  ├── constants.ts
  └── sources/
      ├── guardian.ts
      ├── reddit.ts
      └── substack.ts

app/
  ├── page.tsx
  ├── layout.tsx
  ├── globals.css
  └── api/
      ├── news/route.ts
      ├── articles/route.ts
      └── summarize/route.ts

components/
  └── Terminal.tsx

hooks/
  └── useTerminal.ts
```

### 4. Setup Environment Variables

Create `.env.local` in project root:

```bash
# Guardian API (Required)
# Get from: https://open-platform.theguardian.com/access/
GUARDIAN_API_KEY=your-guardian-api-key

# Reddit (Optional - better with OAuth)
# Get from: https://www.reddit.com/prefs/apps
REDDIT_CLIENT_ID=your-client-id
REDDIT_CLIENT_SECRET=your-client-secret
REDDIT_USER_AGENT=web:NewsAggregator:v1.0 (by /u/yourusername)

# Anthropic Claude API (Required)
# Get from: https://console.anthropic.com
ANTHROPIC_API_KEY=sk-ant-api03-xxxxxxxxxxxxx

# Optional
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

### 5. Run Development Server

```bash
npm run dev
```

Open http://localhost:3000

## Getting API Keys

### Guardian API (Free)

1. Go to https://open-platform.theguardian.com/access/
2. Fill in name, email, purpose (select "Personal project")
3. Instant approval - key arrives by email
4. No credit card required
5. Limits: 12 req/sec, 5,000 req/day

### Reddit API (Optional OAuth)

1. Go to https://www.reddit.com/prefs/apps
2. Click "create another app" (bottom)
3. Select "script" type
4. Enter redirect URI: `http://localhost:8080`
5. Note your client_id (14 chars) and client_secret (27 chars)
6. Without OAuth: 10 req/min. With OAuth: 100 req/min

### Anthropic Claude API

1. Go to https://console.anthropic.com
2. Sign up with email (magic link)
3. New accounts get ~$5 free credits
4. Settings → API Keys → Create Key
5. Cost: ~$1.50-3/month for typical usage (Claude Haiku)

## Usage

### Commands

**NEWS Mode** (Guardian + Reddit):

```
fetch <topic>      Fetch latest news for topic
mode articles      Switch to ARTICLES mode
topics             Show available topics
clear              Clear terminal
help               Show commands
```

**ARTICLES Mode** (Substack):

```
fetch <topic>      Fetch latest articles for topic
mode news          Switch to NEWS mode
topics             Show available topics
clear              Clear terminal
help               Show commands
```

### Available Topics

**NEWS Mode:**

- finance, technology, health, science, business, politics, world

**ARTICLES Mode:**

- finance, technology, health, science, business, politics, world

### Example Session

```
> fetch finance
Fetching latest news about finance...

[NEWS] The Guardian - Fed Signals Rate Changes
  └─ Federal Reserve officials indicated potential...
  └─ https://theguardian.com/...

[NEWS] Reddit r/finance - Market Volatility Discussion
  └─ Users debate the impact of tech earnings...
  └─ https://reddit.com/...

> mode articles
Switched to ARTICLES mode

> fetch finance
Fetching articles about finance...

[ARTICLE] Stratechery - Future of FinTech Regulation
  └─ An analysis of evolving regulatory frameworks...
  └─ https://stratechery.substack.com/...
```

## Customization

### Add/Remove Substack Sources

Edit `lib/constants.ts`:

```typescript
export const SUBSTACK_SOURCES = {
  finance: [
    { name: 'your-newsletter', label: 'Your Newsletter' },
    // Add more...
  ],
  // Add new topics...
};
```

### Change Terminal Colors

Edit `app/globals.css`:

```css
.terminal-body {
  @apply text-green-400; /* Change to text-cyan-400, text-amber-400, etc. */
  text-shadow: 0 0 5px rgba(0, 255, 0, 0.5); /* Match shadow color */
}
```

### Adjust Number of Results

Edit `lib/constants.ts`:

```typescript
export const MAX_ITEMS = 5; // Change to 3, 7, 10, etc.
```

### Customize Summarization

Edit `app/api/summarize/route.ts`:

```typescript
messages: [
  {
    role: 'user',
    content: `Your custom prompt here:\n\n${text}`,
  },
];
```

## Troubleshooting

### Guardian API 429 Error

- You're exceeding 12 req/sec or 5,000/day
- Solution: Implement caching or reduce frequency

### Reddit 429 Immediately

- Missing or invalid User-Agent header
- Solution: Set `REDDIT_USER_AGENT` in `.env.local`

### Substack CORS Errors

- Attempting client-side fetch
- Solution: Already handled by API routes (server-side)

### Claude API 401 Error

- Invalid API key
- Solution: Verify key starts with `sk-ant-api` and is active

### "Module not found" Errors

- Missing dependencies
- Solution: Run `npm install` again

### Environment Variables Not Loading

- `.env.local` not in project root
- Solution: Restart dev server after changes

## Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Connect to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

### Environment Variables for Production

Set these in your deployment platform:

- `GUARDIAN_API_KEY`
- `REDDIT_CLIENT_ID` (optional)
- `REDDIT_CLIENT_SECRET` (optional)
- `REDDIT_USER_AGENT`
- `ANTHROPIC_API_KEY`
- `NEXT_PUBLIC_BASE_URL` (your production URL)

## Cost Estimates

### API Costs (Monthly)

**Guardian API:** Free (5,000/day)

**Reddit API:** Free (unauthenticated 10 req/min, OAuth 100 req/min)

**Substack RSS:** Free (unlimited)

**Claude API (Haiku 3.5):**

- ~50 articles/day = ~$1.50/month
- ~100 articles/day = ~$3/month
- ~200 articles/day = ~$6/month

**Total:** ~$1.50-6/month depending on usage

## License

MIT

## Support

For issues or questions, check:

- Guardian API: https://open-platform.theguardian.com/documentation/
- Reddit API: https://www.reddit.com/dev/api/
- Claude API: https://docs.anthropic.com/
