// lib/constants.ts

export const NEWS_TOPICS = {
  finance: {
    guardian_section: 'business',
    reddit_subreddit: 'finance',
    label: 'Finance',
  },
  technology: {
    guardian_section: 'technology',
    reddit_subreddit: 'technology',
    label: 'Technology',
  },
  health: {
    guardian_section: 'society',
    reddit_subreddit: 'health',
    label: 'Health',
  },
  science: {
    guardian_section: 'science',
    reddit_subreddit: 'science',
    label: 'Science',
  },
  business: {
    guardian_section: 'business',
    reddit_subreddit: 'business',
    label: 'Business',
  },
  politics: {
    guardian_section: 'politics',
    reddit_subreddit: 'politics',
    label: 'Politics',
  },
  world: {
    guardian_section: 'world',
    reddit_subreddit: 'worldnews',
    label: 'World News',
  },
} as const;

export const SUBSTACK_SOURCES = {
  finance: [
    { name: 'stratechery', label: 'Stratechery' },
    { name: 'diff', label: 'The Diff' },
    { name: 'netinterest', label: 'Net Interest' },
    { name: 'fintechtakes', label: 'Fintech Takes' },
    { name: 'bigtechnology', label: 'Big Technology' },
  ],
  technology: [
    { name: 'platformer', label: 'Platformer' },
    { name: 'stratechery', label: 'Stratechery' },
    { name: 'thealgorithmicbridge', label: 'The Algorithmic Bridge' },
    { name: 'importantnotimportant', label: 'Important, Not Important' },
    { name: 'bigtechnology', label: 'Big Technology' },
  ],
  health: [
    { name: 'yourlocalepidemologist', label: 'Your Local Epidemiologist' },
    { name: 'insidehealth', label: 'Inside Health' },
    { name: 'evidencebasedmedicine', label: 'Evidence Based Medicine' },
  ],
  science: [
    { name: 'experimental-history', label: 'Experimental History' },
    { name: 'astralcodexten', label: 'Astral Codex Ten' },
    { name: 'theintrinsicperspective', label: 'The Intrinsic Perspective' },
  ],
  business: [
    { name: 'lennysnewsletter', label: "Lenny's Newsletter" },
    { name: 'thegeneralist', label: 'The Generalist' },
    { name: 'notboring', label: 'Not Boring' },
    { name: 'diff', label: 'The Diff' },
  ],
  politics: [
    { name: 'heathercoxrichardson', label: 'Letters from an American' },
    { name: 'thedispatch', label: 'The Dispatch' },
    { name: 'popularinformation', label: 'Popular Information' },
  ],
  world: [
    { name: 'noahpinion', label: 'Noahpinion' },
    { name: 'zeihan', label: 'Zeihan on Geopolitics' },
    { name: 'theglobalprism', label: 'The Global Prism' },
  ],
} as const;

export const HELP_TEXT = {
  news: `
Available Commands:
  fetch <topic>     Fetch latest news for topic
  mode articles     Switch to ARTICLES mode
  topics            Show available topics
  clear             Clear terminal
  help              Show this help message

Available Topics: ${Object.keys(NEWS_TOPICS).join(', ')}
`,
  articles: `
Available Commands:
  fetch <topic>     Fetch latest articles for topic
  mode news         Switch to NEWS mode
  topics            Show available topics
  clear             Clear terminal
  help              Show this help message

Available Topics: ${Object.keys(SUBSTACK_SOURCES).join(', ')}
`,
};

export const WELCOME_MESSAGE = `
╔════════════════════════════════════════════════════════╗
║         NewsReader v1.0 - Terminal Interface           ║
╚════════════════════════════════════════════════════════╝

Type 'help' for commands or 'fetch <topic>' to begin
Example: fetch finance

Current mode: NEWS (Guardian + Reddit)
Type 'mode articles' to switch to Substack articles
`;

export const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes
export const MAX_ITEMS = 5;
export const SUMMARY_MAX_TOKENS = 300;
