import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { getPostUrl, getPublishedPosts } from '../lib/posts';

export const GET: APIRoute = async (context) => {
  const posts = (await getPublishedPosts()).slice(0, 50);
  return rss({
    title: 'Faça Pensar',
    description: 'Ideias, pensamentos, citações, conhecimentos e sonhos.',
    site: context.site ?? 'https://facapensar.blogspot.com',
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.pubDate,
      description: post.data.excerpt,
      link: getPostUrl(post),
    })),
  });
};

