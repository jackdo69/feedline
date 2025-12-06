// lib/types.ts

export type AppMode = 'news' | 'articles';

export interface NewsItem {
  id: string;
  title: string;
  url: string;
  source: string;
  publishedAt: string;
  snippet?: string;
  summary?: string;
  type: 'news' | 'article';
}

export interface TerminalLine {
  id: string;
  content: string;
  type: 'output' | 'error' | 'input' | 'system';
  timestamp: Date;
}

export interface TerminalState {
  mode: AppMode;
  lines: TerminalLine[];
  loading: boolean;
  currentInput: string;
}

export interface FetchNewsResponse {
  items: NewsItem[];
  errors?: string[];
  cached?: boolean;
}

export interface GuardianArticle {
  id: string;
  webTitle: string;
  webUrl: string;
  webPublicationDate: string;
  sectionName: string;
  fields?: {
    headline?: string;
    byline?: string;
    thumbnail?: string;
    trailText?: string;
    body?: string;
  };
}

export interface RedditPost {
  data: {
    id: string;
    title: string;
    url: string;
    permalink: string;
    created_utc: number;
    selftext: string;
    subreddit: string;
    score: number;
  };
}

export interface SubstackItem {
  title?: string;
  link?: string;
  pubDate?: string;
  contentSnippet?: string;
  creator?: string;
}

export interface CommandResult {
  success: boolean;
  output: string[];
  error?: string;
}

export type Command = 'fetch' | 'mode' | 'topics' | 'clear' | 'help';

export interface CommandHandler {
  (args: string[]): Promise<CommandResult> | CommandResult;
}
