import fs from 'node:fs';
import path from 'node:path';
import { XMLParser } from 'fast-xml-parser';
import * as cheerio from 'cheerio';
import TurndownService from 'turndown';
import { consolidateTags } from './theme-map.mjs';

const FEED_PATH = 'C:\\IA\\Blogger\\Blogs\\Faça Pensar\\feed.atom';
const ALBUM_DIR = 'C:\\IA\\Blogger\\Albums\\Faça Pensar';
const FAVICON_SRC = 'C:\\IA\\Blogger\\Blogs\\Faça Pensar\\favicon.ico';

const PROJECT_ROOT = path.resolve(import.meta.dirname, '..');
const POSTS_DIR = path.join(PROJECT_ROOT, 'src', 'content', 'posts');
const PUBLIC_IMAGES_DIR = path.join(PROJECT_ROOT, 'public', 'images', 'blogger');
const PUBLIC_FAVICON = path.join(PROJECT_ROOT, 'public', 'favicon.ico');

// Copy favicon and album images
fs.mkdirSync(PUBLIC_IMAGES_DIR, { recursive: true });
if (fs.existsSync(FAVICON_SRC)) {
  fs.copyFileSync(FAVICON_SRC, PUBLIC_FAVICON);
}

const localImages = new Map();
if (fs.existsSync(ALBUM_DIR)) {
  for (const file of fs.readdirSync(ALBUM_DIR)) {
    if (/\.(jpg|jpeg|png|gif|webp)$/i.test(file) && !file.includes('(1)')) {
      fs.copyFileSync(path.join(ALBUM_DIR, file), path.join(PUBLIC_IMAGES_DIR, file));
      localImages.set(file.toLowerCase(), `/images/blogger/${file}`);
    }
  }
}

const xml = fs.readFileSync(FEED_PATH, 'utf8');
const parser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: '@_',
  textNodeName: '#text',
  parseTagValue: false,
  trimValues: false,
});

const parsed = parser.parse(xml);
const entries = Array.isArray(parsed.feed.entry) ? parsed.feed.entry : [parsed.feed.entry];

function getText(node) {
  if (!node) return '';
  if (typeof node === 'string') return node;
  if (typeof node['#text'] === 'string') return node['#text'];
  return '';
}

function slugify(str) {
  return str
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60) || 'sem-titulo';
}

function extractSmartTitle(plainText) {
  const cleaned = plainText
    .replace(/\s+/g, ' ')
    .replace(/^["“'‘]+/, '')
    .trim();
  if (!cleaned) return 'Pensamento';
  // Try first sentence/line break before punctuation if reasonable
  const sentenceMatch = cleaned.match(/^(.{12,70}?)[.!?;:](?:\s|$)/);
  if (sentenceMatch) {
    return sentenceMatch[1].replace(/["”'’]+$/, '').trim();
  }
  if (cleaned.length <= 65) {
    return cleaned.replace(/["”'’]+$/, '').trim();
  }
  const slice = cleaned.slice(0, 65);
  const lastSpace = slice.lastIndexOf(' ');
  return (lastSpace > 20 ? slice.slice(0, lastSpace) : slice).replace(/[,"\s]+$/, '') + '…';
}

// Collect live comments by parent post ID
const commentsByPost = new Map();
for (const entry of entries) {
  if (entry['blogger:type'] === 'COMMENT' && entry['blogger:status'] === 'LIVE') {
    const parentId = getText(entry['blogger:parent']);
    if (!parentId) continue;
    const list = commentsByPost.get(parentId) || [];
    list.push({
      author: getText(entry.author?.name) || 'Leitor',
      date: getText(entry.published),
      body: cheerio.load(getText(entry.content)).text().replace(/\s+/g, ' ').trim(),
    });
    commentsByPost.set(parentId, list);
  }
}

const turndown = new TurndownService({
  headingStyle: 'atx',
  bulletListMarker: '-',
  emDelimiter: '*',
});

// Keep responsive video embed divs raw
turndown.addRule('videoEmbed', {
  filter: (node) =>
    node.nodeName === 'DIV' &&
    node.getAttribute &&
    node.getAttribute('class') === 'video-embed',
  replacement: (_content, node) => {
    const iframe = node.querySelector('iframe');
    if (!iframe) return '';
    const src = iframe.getAttribute('src') || '';
    return `\n\n<div class="video-embed"><iframe src="${src}" title="Vídeo incorporado" loading="lazy" allowfullscreen></iframe></div>\n\n`;
  },
});

function cleanHtmlToMarkdown(rawHtml) {
  if (!rawHtml) return { markdown: '', plainText: '', hasMedia: false };

  const $ = cheerio.load(`<div id="root">${rawHtml}</div>`, { decodeEntities: true });
  const root = $('#root');
  let hasMedia = false;

  // Convert legacy Flash YouTube <object>/<embed> to iframe
  root.find('object').each((_, el) => {
    const $el = $(el);
    const paramVal = $el.find('param[name="movie"]').attr('value') || '';
    const embedSrc = $el.find('embed').attr('src') || '';
    const rawUrl = paramVal || embedSrc;
    const ytMatch = rawUrl.match(/youtube\.com\/v\/([a-zA-Z0-9_-]+)/);
    if (ytMatch) {
      hasMedia = true;
      $el.replaceWith(`<div class="video-embed"><iframe src="https://www.youtube.com/embed/${ytMatch[1]}"></iframe></div>`);
    } else {
      $el.remove();
    }
  });

  // Upgrade YouTube iframes to https and wrap
  root.find('iframe').each((_, el) => {
    const $el = $(el);
    let src = $el.attr('src') || '';
    if (src.startsWith('http://www.youtube.com') || src.startsWith('http://youtube.com')) {
      src = src.replace('http://', 'https://');
    }
    if ($el.parent().attr('class') !== 'video-embed') {
      hasMedia = true;
      $el.replaceWith(`<div class="video-embed"><iframe src="${src}"></iframe></div>`);
    }
  });

  // Clean images & map local backups if present
  root.find('img').each((_, el) => {
    hasMedia = true;
    const $el = $(el);
    let src = $el.attr('src') || '';
    const alt = ($el.attr('alt') || '').trim();
    if (src.startsWith('http://3.bp.blogspot.com') || src.startsWith('http://4.bp.blogspot.com') || src.startsWith('http://2.bp.blogspot.com') || src.startsWith('http://1.bp.blogspot.com') || src.startsWith('http://blogger.googleusercontent.com')) {
      src = src.replace('http://', 'https://');
    }
    const fileName = decodeURIComponent(src.split('/').pop()?.split('?')[0] || '').toLowerCase();
    if (localImages.has(fileName)) {
      src = localImages.get(fileName);
    }
    const cleanImg = `<img src="${src}" alt="${alt.replace(/"/g, '&quot;')}" />`;
    const parentA = $el.parent('a');
    if (parentA.length && /blogspot\.com|googleusercontent\.com/.test(parentA.attr('href') || '')) {
      parentA.replaceWith(cleanImg);
    } else {
      $el.replaceWith(cleanImg);
    }
  });

  // Strip inline styles and Blogger cruft
  root.find('*').each((_, el) => {
    const $el = $(el);
    if ($el.attr('class') === 'video-embed') return;
    $el.removeAttr('style');
    $el.removeAttr('trbidi');
    $el.removeAttr('dir');
    $el.removeAttr('class');
    $el.removeAttr('face');
    $el.removeAttr('size');
    $el.removeAttr('color');
    $el.removeAttr('border');
    $el.removeAttr('imageanchor');
  });

  // Unwrap <font> and <span>
  root.find('font, span').each((_, el) => {
    $(el).replaceWith($(el).html() || '');
  });

  // Unwrap outer Blogger divs that have no semantic role
  root.find('div').each((_, el) => {
    const $el = $(el);
    if ($el.attr('class') === 'video-embed') return;
    $el.replaceWith(`<p>${$el.html() || ''}</p>`);
  });

  // Normalize non-breaking spaces
  let cleanedHtml = (root.html() || '')
    .replace(/\u00a0/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/<!--more-->/gi, '');

  let markdown = turndown.turndown(cleanedHtml)
    .replace(/\n{3,}/g, '\n\n')
    .trim();

  // Remove empty markdown lines with just whitespace or backslashes
  markdown = markdown
    .split('\n')
    .map((line) => line.trimEnd())
    .join('\n')
    .replace(/^\\\s*$/gm, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

  const plainHtml = cleanedHtml
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/<\/(p|div|li|h[1-6]|blockquote)>/gi, ' </$1>');
  const plainText = cheerio.load(`<div>${plainHtml}</div>`).text().replace(/\s+/g, ' ').trim();
  return { markdown, plainText, hasMedia };
}

// Clear existing generated posts directory
fs.rmSync(POSTS_DIR, { recursive: true, force: true });
fs.mkdirSync(POSTS_DIR, { recursive: true });

let countLive = 0;
let countDraft = 0;
let countAutoTitle = 0;
const usedPaths = new Set();

for (const entry of entries) {
  if (entry['blogger:type'] !== 'POST') continue;
  const status = entry['blogger:status'];
  const isDraft = status !== 'LIVE';

  const id = getText(entry.id);
  const published = getText(entry.published) || getText(entry['blogger:created']) || '2012-01-01T00:00:00Z';
  const updated = getText(entry.updated) || published;
  const rawTitle = getText(entry.title).replace(/\s+/g, ' ').trim();
  const rawHtml = getText(entry.content);

  const { markdown, plainText, hasMedia } = cleanHtmlToMarkdown(rawHtml);
  if (!markdown && !rawTitle) continue;

  const generatedTitle = !rawTitle;
  const title = rawTitle || extractSmartTitle(plainText);
  if (generatedTitle) countAutoTitle++;

  let bloggerPath = getText(entry['blogger:filename']).replace(/^\/+/, '');
  if (!bloggerPath) {
    const d = new Date(published);
    const yyyy = d.getUTCFullYear();
    const mm = String(d.getUTCMonth() + 1).padStart(2, '0');
    bloggerPath = `${yyyy}/${mm}/${slugify(title)}.html`;
  }
  while (usedPaths.has(bloggerPath)) {
    bloggerPath = bloggerPath.replace(/\.html$/, '-2.html');
  }
  usedPaths.add(bloggerPath);

  // Extract tags
  const rawCats = entry.category
    ? Array.isArray(entry.category)
      ? entry.category
      : [entry.category]
    : [];
  const tagSet = new Map();
  for (const cat of rawCats) {
    const term = cat?.['@_term'];
    const scheme = cat?.['@_scheme'] || '';
    if (term && !scheme.includes('kind#')) {
      const cleanTag = term.replace(/\s+/g, ' ').trim();
      const key = cleanTag.toLowerCase();
      if (cleanTag && !tagSet.has(key)) {
        tagSet.set(key, cleanTag);
      }
    }
  }
  const rawTagList = Array.from(tagSet.values());
  const tags = consolidateTags(rawTagList, `${title} ${plainText}`);

  const wordCount = plainText ? plainText.split(/\s+/).length : 0;
  const readingTime = Math.max(1, Math.ceil(wordCount / 180));
  const kind = plainText.length >= 300 || hasMedia ? 'ensaio' : 'pensamento';
  const isAuthor = /claudinei/i.test(plainText);
  const excerpt =
    plainText.length > 160
      ? plainText.slice(0, 157).replace(/\s+\S*$/, '') + '…'
      : plainText;

  const comments = commentsByPost.get(id) || [];

  const frontmatter = {
    title,
    generatedTitle,
    pubDate: published,
    updatedDate: updated,
    bloggerPath,
    kind,
    tags,
    excerpt,
    readingTime,
    draft: isDraft,
    ...(comments.length > 0 ? { comments } : {}),
  };

  const mdRelPath = bloggerPath.replace(/\.html$/i, '.md');
  const outPath = path.join(POSTS_DIR, mdRelPath);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });

  const yamlLines = [
    '---',
    `title: ${JSON.stringify(frontmatter.title)}`,
    `generatedTitle: ${frontmatter.generatedTitle}`,
    `pubDate: ${JSON.stringify(frontmatter.pubDate)}`,
    `updatedDate: ${JSON.stringify(frontmatter.updatedDate)}`,
    `bloggerPath: ${JSON.stringify(frontmatter.bloggerPath)}`,
    `kind: ${JSON.stringify(frontmatter.kind)}`,
    `tags: ${JSON.stringify(frontmatter.tags)}`,
    `excerpt: ${JSON.stringify(frontmatter.excerpt)}`,
    `readingTime: ${frontmatter.readingTime}`,
    `draft: ${frontmatter.draft}`,
    `isAuthor: ${isAuthor}`,
  ];
  if (comments.length > 0) {
    yamlLines.push(`comments: ${JSON.stringify(comments)}`);
  }
  yamlLines.push('---', '', markdown || title, '');

  fs.writeFileSync(outPath, yamlLines.join('\n'), 'utf8');
  if (isDraft) countDraft++;
  else countLive++;
}

console.log(`Importacao concluida: ${countLive} posts publicados, ${countDraft} rascunhos, ${countAutoTitle} titulos gerados.`);
