import { getCollection, type CollectionEntry } from 'astro:content';

export type PostEntry = CollectionEntry<'posts'>;

export interface TagStat {
  name: string;
  slug: string;
  count: number;
  icon: string;
}

export const BASE_URL = import.meta.env.BASE_URL.replace(/\/$/, '');

export function withBase(path: string): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${BASE_URL}${clean}` || '/';
}

const THEME_ORDER: Record<string, { order: number; icon: string }> = {
  'reflexoes-vida': { order: 1, icon: '✨' },
  'amor-sentimentos': { order: 2, icon: '🧡' },
  'sabedoria-cultura': { order: 3, icon: '📚' },
  'atitude-superacao': { order: 4, icon: '🚀' },
  'valores-fe': { order: 5, icon: '🕊️' },
  'sociedade-critica': { order: 6, icon: '⚖️' },
  'humor-ironia': { order: 7, icon: '😏' },
};

export function slugifyTag(tag: string): string {
  return tag
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'geral';
}

export async function getPublishedPosts(): Promise<PostEntry[]> {
  const all = await getCollection('posts', ({ data }) => !data.draft);
  return all.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export function getPostUrl(post: PostEntry): string {
  const clean = post.data.bloggerPath.replace(/^\/+/, '').replace(/\.html$/i, '');
  return withBase(`/${clean}`);
}

export function formatDatePtBr(date: Date, long = false): string {
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: long ? 'long' : 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

export function formatDateNumericPtBr(date: Date): string {
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

export function getTagStats(posts: PostEntry[]): TagStat[] {
  const map = new Map<string, TagStat>();
  for (const post of posts) {
    for (const rawTag of post.data.tags) {
      const slug = slugifyTag(rawTag);
      const existing = map.get(slug);
      if (existing) {
        existing.count += 1;
      } else {
        const meta = THEME_ORDER[slug] ?? { order: 99, icon: '•' };
        map.set(slug, { name: rawTag, slug, count: 1, icon: meta.icon });
      }
    }
  }
  return Array.from(map.values()).sort((a, b) => {
    const oa = THEME_ORDER[a.slug]?.order ?? 99;
    const ob = THEME_ORDER[b.slug]?.order ?? 99;
    if (oa !== ob) return oa - ob;
    return b.count - a.count;
  });
}
