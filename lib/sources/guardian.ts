// lib/sources/guardian.ts

import { NewsItem, GuardianArticle } from '../types';

export async function fetchGuardianNews(topic: string, count: number = 5): Promise<NewsItem[]> {
  const apiKey = process.env.GUARDIAN_API_KEY;

  if (!apiKey) {
    throw new Error('GUARDIAN_API_KEY not configured');
  }

  const params = new URLSearchParams({
    'api-key': apiKey,
    'show-fields': 'headline,trailText,thumbnail',
    'page-size': count.toString(),
    'order-by': 'newest',
    section: topic,
  });

  const response = await fetch(
    `https://content.guardianapis.com/search?${params}`,
    { next: { revalidate: 300 } } // Cache for 5 minutes
  );

  if (!response.ok) {
    if (response.status === 429) {
      throw new Error('Guardian API rate limit exceeded');
    }
    throw new Error(`Guardian API error: ${response.status}`);
  }

  const data = await response.json();

  return data.response.results.map((article: GuardianArticle) => ({
    id: article.id,
    title: article.webTitle,
    url: article.webUrl,
    source: 'The Guardian',
    publishedAt: article.webPublicationDate,
    snippet: article.fields?.trailText || '',
    type: 'news' as const,
  }));
}
