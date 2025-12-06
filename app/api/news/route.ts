// app/api/news/route.ts

import { NextRequest, NextResponse } from 'next/server';
import { fetchGuardianNews } from '@/lib/sources/guardian';
import { fetchRedditPosts } from '@/lib/sources/reddit';
import { NEWS_TOPICS, MAX_ITEMS } from '@/lib/constants';
import { NewsItem } from '@/lib/types';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const topic = searchParams.get('topic') || 'technology';

  // Validate topic
  if (!(topic in NEWS_TOPICS)) {
    return NextResponse.json(
      { error: `Invalid topic. Available: ${Object.keys(NEWS_TOPICS).join(', ')}` },
      { status: 400 }
    );
  }

  const topicConfig = NEWS_TOPICS[topic as keyof typeof NEWS_TOPICS];
  const errors: string[] = [];
  let allItems: NewsItem[] = [];

  // Fetch Guardian
  try {
    const guardianItems = await fetchGuardianNews(topicConfig.guardian_section, 10);
    allItems.push(...guardianItems);
  } catch (error) {
    console.error('Guardian fetch failed:', error);
    errors.push('Guardian API unavailable');
  }

  // Fetch Reddit
  try {
    const redditItems = await fetchRedditPosts(topicConfig.reddit_subreddit, 10);
    allItems.push(...redditItems);
  } catch (error) {
    console.error('Reddit fetch failed:', error);
    errors.push('Reddit API unavailable');
  }

  // Sort by date, newest first
  allItems.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());

  // Take top items
  const topItems = allItems.slice(0, MAX_ITEMS);

  // Summarize each item
  const itemsWithSummaries = await Promise.all(
    topItems.map(async item => {
      try {
        const summaryResponse = await fetch(
          `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/api/summarize`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              text: item.snippet || item.title,
              id: item.id,
            }),
          }
        );

        if (summaryResponse.ok) {
          const { summary } = await summaryResponse.json();
          return { ...item, summary };
        }
      } catch (error) {
        console.error('Summarization failed for:', item.id);
      }

      return { ...item, summary: item.snippet };
    })
  );

  return NextResponse.json({
    items: itemsWithSummaries,
    errors: errors.length > 0 ? errors : undefined,
    topic: topicConfig.label,
  });
}
