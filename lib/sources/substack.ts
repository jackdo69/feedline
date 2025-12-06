// lib/sources/substack.ts

import Parser from 'rss-parser';
import { NewsItem, SubstackItem } from '../types';

const parser = new Parser({
  timeout: 10000,
  customFields: {
    item: [['content:encoded', 'fullContent']],
  },
});

export async function fetchSubstackArticles(
  publications: string[],
  maxPerPublication: number = 2
): Promise<NewsItem[]> {
  const results = await Promise.allSettled(
    publications.map(async pubName => {
      try {
        const feed = await parser.parseURL(`https://${pubName}.substack.com/feed`);

        return feed.items.slice(0, maxPerPublication).map((item: SubstackItem) => ({
          id: item.link || `${pubName}-${Date.now()}`,
          title: item.title || 'Untitled',
          url: item.link || '',
          source: feed.title || pubName,
          publishedAt: item.pubDate || new Date().toISOString(),
          snippet: item.contentSnippet?.substring(0, 250) || '',
          type: 'article' as const,
        }));
      } catch (error) {
        console.error(`Failed to fetch ${pubName}:`, error);
        return [];
      }
    })
  );

  // Flatten and filter successful results
  const articles = results
    .filter((result): result is PromiseFulfilledResult<NewsItem[]> => result.status === 'fulfilled')
    .flatMap(result => result.value);

  // Sort by date, newest first
  return articles.sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

export async function fetchSingleSubstack(
  publication: string,
  count: number = 5
): Promise<NewsItem[]> {
  try {
    const feed = await parser.parseURL(`https://${publication}.substack.com/feed`);

    return feed.items.slice(0, count).map((item: SubstackItem) => ({
      id: item.link || `${publication}-${Date.now()}`,
      title: item.title || 'Untitled',
      url: item.link || '',
      source: feed.title || publication,
      publishedAt: item.pubDate || new Date().toISOString(),
      snippet: item.contentSnippet?.substring(0, 250) || '',
      type: 'article' as const,
    }));
  } catch (error) {
    console.error(`Failed to fetch ${publication}:`, error);
    throw error;
  }
}
