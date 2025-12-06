# Project Context

## Purpose

Feedline is a responsive terminal-style news aggregator that provides a CLI-inspired interface for consuming news and articles. It operates in two modes:

- **NEWS mode**: Fetches current news from The Guardian API and Reddit
- **ARTICLES mode**: Fetches long-form articles from curated Substack newsletters

All content is enhanced with AI-powered summarization using Claude AI to provide concise, readable summaries of articles.

## Tech Stack

- **Frontend**: React 18, Next.js 14 (App Router), TypeScript 5
- **Styling**: Tailwind CSS 3, PostCSS, Autoprefixer
- **APIs**: Anthropic Claude SDK, RSS Parser
- **Code Quality**: ESLint 9, Prettier 3, Husky 8, lint-staged
- **Runtime**: Node.js 20+

## Project Conventions

### Code Style

- **Formatting**: Prettier with the following rules:
  - Single quotes, semicolons enabled
  - 2-space indentation (no tabs)
  - 100 character line width
  - Arrow function params without parens (avoid)
  - ES5 trailing commas, LF line endings
- **Linting**: ESLint with:
  - Console statements produce warnings (except `console.warn` and `console.error`)
  - `prefer-const` enforced
  - Unused variables/args allowed with `_` prefix
- **TypeScript**: Strict mode enabled with all type checking rules
- **Path Aliases**: Use `@/*` for imports from project root
- **Pre-commit**: Automatic linting and formatting via Husky + lint-staged

### Architecture Patterns

- **Next.js App Router**: Uses the new App Router architecture (not Pages Router)
- **API Routes**: All external API calls and RSS fetching happen server-side via Next.js API routes (`/api/news`, `/api/articles`, `/api/summarize`) to avoid CORS issues
- **Component Structure**:
  - `app/`: Next.js app router pages and API routes
  - `components/`: Reusable React components (e.g., Terminal.tsx)
  - `hooks/`: Custom React hooks (e.g., useTerminal.ts)
  - `lib/`: Shared utilities, types, constants, and integrations
    - `lib/types.ts`: TypeScript type definitions
    - `lib/constants.ts`: Configuration constants
    - `lib/sources/`: External API integration modules (Guardian, Reddit, Substack)
- **State Management**: Custom hooks with React state (no external state library)
- **Data Flow**: User input → Terminal component → API routes → External APIs → Claude summarization → Terminal display

### Testing Strategy

- No testing framework currently configured
- Future testing should consider:
  - Unit tests for utility functions and API integrations
  - Component tests for Terminal UI
  - Integration tests for API routes
  - E2E tests for full user workflows

### Git Workflow

- **Commit Convention**: Conventional Commits format (e.g., `feat:`, `fix:`, `docs:`)
- **Branch Strategy**: Feature branches (e.g., `feat/openspec`)
- **Pre-commit Hooks**: Automatic linting and formatting via Husky
- **Code Review**: All TypeScript/JavaScript files are auto-formatted and linted before commit

## Domain Context

- **News Aggregation**: Combines multiple news sources (Guardian, Reddit) for NEWS mode and curated Substack newsletters for ARTICLES mode
- **RSS Parsing**: Uses RSS feeds for Substack content, with fallback handling for various feed formats
- **AI Summarization**: Claude AI (Haiku model) generates concise summaries of article snippets
- **Terminal Aesthetics**: UI designed to mimic a classic terminal with green monospace text, scanlines, and glow effects
- **Command Interface**: Users interact via commands like `fetch <topic>`, `mode <articles|news>`, `topics`, `clear`, `help`
- **Topics**: Available topics include finance, technology, health, science, business, politics, world

## Important Constraints

- **Rate Limits**:
  - Guardian API: 12 requests/second, 5,000 requests/day
  - Reddit API: 10 requests/minute (unauthenticated), 100 requests/minute (with OAuth)
  - Claude API: Token-based usage limits
- **API Keys Required**:
  - `GUARDIAN_API_KEY`: Required for news fetching
  - `ANTHROPIC_API_KEY`: Required for AI summarization
  - `REDDIT_CLIENT_ID`, `REDDIT_CLIENT_SECRET`, `REDDIT_USER_AGENT`: Optional for better Reddit rate limits
- **CORS**: All external API calls must go through Next.js API routes (server-side only)
- **Environment Variables**: Must be in `.env.local` (not committed to git)
- **Cost**: Claude API usage costs ~$1.50-6/month depending on usage volume

## External Dependencies

- **The Guardian Open Platform API**: Primary news source, provides articles with metadata
  - Docs: https://open-platform.theguardian.com/documentation/
- **Reddit API**: Community-driven news and discussions
  - Docs: https://www.reddit.com/dev/api/
- **Substack RSS Feeds**: Long-form articles from curated newsletters
  - No official API, uses RSS feeds directly
- **Anthropic Claude API**: AI summarization service (Claude Haiku model)
  - Docs: https://docs.anthropic.com/
