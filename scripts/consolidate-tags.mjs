import fs from 'node:fs';
import path from 'node:path';
import { consolidateTags } from './theme-map.mjs';

const POSTS_DIR = path.resolve(import.meta.dirname, '..', 'src', 'content', 'posts');

let updated = 0;
const themeCounts = {};

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full);
    } else if (entry.name.endsWith('.md')) {
      const content = fs.readFileSync(full, 'utf8');
      const tagMatch = content.match(/^tags:\s*(\[.*\])\r?$/m);
      const titleMatch = content.match(/^title:\s*(.+)\r?$/m);
      const bodyStart = content.indexOf('\n---', 3);
      const body = bodyStart !== -1 ? content.slice(bodyStart + 4) : '';
      const rawTags = tagMatch ? JSON.parse(tagMatch[1]) : [];
      const fallbackText = `${titleMatch ? titleMatch[1] : ''} ${body}`;

      const nextTags = consolidateTags(rawTags, fallbackText);
      const nextLine = `tags: ${JSON.stringify(nextTags)}`;
      const replaced = tagMatch
        ? content.replace(/^tags:\s*\[.*\]\r?$/m, nextLine)
        : content;

      if (replaced !== content) {
        fs.writeFileSync(full, replaced, 'utf8');
        updated++;
      }
      if (!/^draft: true$/m.test(replaced)) {
        for (const t of nextTags) {
          themeCounts[t] = (themeCounts[t] || 0) + 1;
        }
      }
    }
  }
}

walk(POSTS_DIR);
console.log(`Arquivos atualizados: ${updated}`);
console.log('Distribuicao final dos 7 macro-temas:');
for (const [k, v] of Object.entries(themeCounts).sort((a, b) => b[1] - a[1])) {
  console.log(`  ${k}: ${v}`);
}

