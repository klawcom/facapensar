import type { APIRoute } from 'astro';
import { formatDatePtBr, getPostUrl, getPublishedPosts } from '../lib/posts';

export const GET: APIRoute = async () => {
  const posts = await getPublishedPosts();
  const payload = posts.map((post) => ({
    title: post.data.title,
    excerpt: post.data.excerpt,
    kind: post.data.kind,
    tags: post.data.tags,
    url: getPostUrl(post),
    date: post.data.pubDate.toISOString(),
    dateLabel: formatDatePtBr(post.data.pubDate),
  }));

  return new Response(JSON.stringify(payload), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
};

