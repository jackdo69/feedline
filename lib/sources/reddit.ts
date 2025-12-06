// lib/sources/reddit.ts

import { NewsItem, RedditPost } from '../types';

export async function fetchRedditPosts(subreddit: string, count: number = 5): Promise<NewsItem[]> {
  const userAgent = process.env.REDDIT_USER_AGENT || 'web:NewsAggregator:v1.0';

  const response = await fetch(`https://www.reddit.com/r/${subreddit}/hot.json?limit=${count}`, {
    headers: {
      'User-Agent': userAgent,
    },
    next: { revalidate: 300 }, // Cache for 5 minutes
  });

  if (!response.ok) {
    if (response.status === 429) {
      throw new Error('Reddit API rate limit exceeded');
    }
    throw new Error(`Reddit API error: ${response.status}`);
  }

  const data = await response.json();

  return data.data.children.map((post: RedditPost) => ({
    id: post.data.id,
    title: post.data.title,
    url: `https://reddit.com${post.data.permalink}`,
    source: `Reddit r/${subreddit}`,
    publishedAt: new Date(post.data.created_utc * 1000).toISOString(),
    snippet: post.data.selftext?.substring(0, 200) || '',
    type: 'news' as const,
  }));
}

// Optional: OAuth version for higher rate limits
export async function fetchRedditWithOAuth(
  subreddit: string,
  count: number = 5
): Promise<NewsItem[]> {
  const clientId = process.env.REDDIT_CLIENT_ID;
  const clientSecret = process.env.REDDIT_CLIENT_SECRET;
  const userAgent = process.env.REDDIT_USER_AGENT;

  if (!clientId || !clientSecret) {
    // Fall back to unauthenticated
    return fetchRedditPosts(subreddit, count);
  }

  // Get OAuth token
  const auth = Buffer.from(`${clientId}:${clientSecret}`).toString('base64');

  const tokenResponse = await fetch('https://www.reddit.com/api/v1/access_token', {
    method: 'POST',
    headers: {
      Authorization: `Basic ${auth}`,
      'Content-Type': 'application/x-www-form-urlencoded',
      'User-Agent': userAgent || 'web:NewsAggregator:v1.0',
    },
    body: 'grant_type=client_credentials',
  });

  const tokenData = await tokenResponse.json();
  const accessToken = tokenData.access_token;

  // Fetch with OAuth
  const response = await fetch(`https://oauth.reddit.com/r/${subreddit}/hot?limit=${count}`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'User-Agent': userAgent || 'web:NewsAggregator:v1.0',
    },
    next: { revalidate: 300 },
  });

  if (!response.ok) {
    throw new Error(`Reddit OAuth error: ${response.status}`);
  }

  const data = await response.json();

  return data.data.children.map((post: RedditPost) => ({
    id: post.data.id,
    title: post.data.title,
    url: `https://reddit.com${post.data.permalink}`,
    source: `Reddit r/${subreddit}`,
    publishedAt: new Date(post.data.created_utc * 1000).toISOString(),
    snippet: post.data.selftext?.substring(0, 200) || '',
    type: 'news' as const,
  }));
}
