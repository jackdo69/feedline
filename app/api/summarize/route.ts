// app/api/summarize/route.ts

import { NextRequest, NextResponse } from 'next/server';
import Anthropic from '@anthropic-ai/sdk';

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

// Simple in-memory cache
const summaryCache = new Map<string, { summary: string; timestamp: number }>();
const CACHE_TTL = 24 * 60 * 60 * 1000; // 24 hours

export async function POST(request: NextRequest) {
  try {
    const { text, id } = await request.json();

    if (!text) {
      return NextResponse.json({ error: 'Missing text field' }, { status: 400 });
    }

    // Check cache
    const cached = summaryCache.get(id);
    if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
      return NextResponse.json({
        summary: cached.summary,
        cached: true,
      });
    }

    // Generate summary with Claude
    const message = await client.messages.create({
      model: 'claude-3-5-haiku-20241022',
      max_tokens: 300,
      messages: [
        {
          role: 'user',
          content: `Summarize this news article or post in 2-3 concise sentences. Focus on the key points:\n\n${text}`,
        },
      ],
    });

    const textContent = message.content.find(c => c.type === 'text');
    const summary = textContent && textContent.type === 'text' ? textContent.text : text;

    // Cache the result
    if (id) {
      summaryCache.set(id, { summary, timestamp: Date.now() });
    }

    return NextResponse.json({
      summary,
      usage: message.usage,
      cached: false,
    });
  } catch (error) {
    console.error('Summarization error:', error);

    if (error instanceof Anthropic.APIError) {
      return NextResponse.json(
        { error: `Claude API error: ${error.message}` },
        { status: error.status || 500 }
      );
    }

    return NextResponse.json({ error: 'Summarization failed' }, { status: 500 });
  }
}

// Clear old cache entries periodically
setInterval(
  () => {
    const now = Date.now();
    for (const [key, value] of summaryCache.entries()) {
      if (now - value.timestamp > CACHE_TTL) {
        summaryCache.delete(key);
      }
    }
  },
  60 * 60 * 1000
); // Clean up every hour
