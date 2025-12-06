// app/api/articles/route.ts

import { NextRequest, NextResponse } from 'next/server';
import { fetchSubstackArticles } from '@/lib/sources/substack';
import { SUBSTACK_SOURCES, MAX_ITEMS } from '@/lib/constants';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const topic = searchParams.get('topic') || 'technology';

  // Validate topic
  if (!(topic in SUBSTACK_SOURCES)) {
    return NextResponse.json(
      { error: `Invalid topic. Available: ${Object.keys(SUBSTACK_SOURCES).join(', ')}` },
      { status: 400 }
    );
  }

  const publications = SUBSTACK_SOURCES[topic as keyof typeof SUBSTACK_SOURCES];
  const pubNames = publications.map(p => p.name);

  try {
    const articles = await fetchSubstackArticles(pubNames, 2);
    const topArticles = articles.slice(0, MAX_ITEMS);

    // Summarize each article
    const articlesWithSummaries = await Promise.all(
      topArticles.map(async article => {
        try {
          const summaryResponse = await fetch(
            `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/api/summarize`,
            {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                text: article.snippet || article.title,
                id: article.id,
              }),
            }
          );

          if (summaryResponse.ok) {
            const { summary } = await summaryResponse.json();
            return { ...article, summary };
          }
        } catch (error) {
          console.error('Summarization failed for:', article.id);
        }

        return { ...article, summary: article.snippet };
      })
    );

    return NextResponse.json({
      items: articlesWithSummaries,
      topic: topic,
    });
  } catch (error) {
    console.error('Substack fetch failed:', error);
    return NextResponse.json({ error: 'Failed to fetch articles', items: [] }, { status: 500 });
  }
}
