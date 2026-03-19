import type { NewsItem } from '../types.js';

// Hacker News Firebase API - free, no auth required
const NEWS_URLS = [
  {
    url: 'https://hacker-news.firebaseio.com/v0/topstories.json',
    source: 'Hacker News',
  },
];

const HN_ITEM_URL = 'https://hacker-news.firebaseio.com/v0/item';

interface HnItem {
  title?: string;
  url?: string;
  id: number;
}

export async function fetchNews(limit = 5): Promise<NewsItem[]> {
  const res = await fetch(NEWS_URLS[0].url, { signal: AbortSignal.timeout(10_000) });
  if (!res.ok) throw new Error(`News API error: ${res.status}`);
  const ids: number[] = await res.json();

  const topIds = ids.slice(0, limit);
  const items = await Promise.all(
    topIds.map(async (id): Promise<NewsItem | null> => {
      try {
        const itemRes = await fetch(`${HN_ITEM_URL}/${id}.json`);
        if (!itemRes.ok) return null;
        const item: HnItem = await itemRes.json();
        return {
          title: item.title ?? 'Untitled',
          link: item.url ?? `https://news.ycombinator.com/item?id=${item.id}`,
          source: 'Hacker News',
        };
      } catch {
        return null;
      }
    }),
  );

  return items.filter((item): item is NewsItem => item !== null);
}
