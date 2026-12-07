import fs from 'node:fs';
import path from 'node:path';

const POSTS_DIR = path.resolve(import.meta.dirname, '..', 'src', 'content', 'posts');

const WORD_FIXES = [
  [/\bTalves\b/g, 'Talvez'],
  [/\btalves\b/g, 'talvez'],
  [/\bPesamento\b/g, 'Pensamento'],
  [/\bpesamento\b/g, 'pensamento'],
  [/\bIngnorância\b/g, 'Ignorância'],
  [/\bingnorância\b/g, 'ignorância'],
  [/\bConciência\b/g, 'Consciência'],
  [/\bconciência\b/g, 'consciência'],
  [/\bDiscrisão\b/g, 'Discrição'],
  [/\bdiscrisão\b/g, 'discrição'],
  [/\bExcesivamente\b/g, 'Excessivamente'],
  [/\bexcesivamente\b/g, 'excessivamente'],
  [/\bInfluênciada\b/g, 'Influenciada'],
  [/\binfluênciada\b/g, 'influenciada'],
  [/\bInfluênciado\b/g, 'Influenciado'],
  [/\binfluênciado\b/g, 'influenciado'],
  [/\bSorrisso\b/g, 'Sorriso'],
  [/\bsorrisso\b/g, 'sorriso'],
  [/\bInterresam\b/g, 'Interessam'],
  [/\binterresam\b/g, 'interessam'],
  [/\bInterresante\b/g, 'Interessante'],
  [/\binterresante\b/g, 'interessante'],
  [/\bExpctativas\b/g, 'Expectativas'],
  [/\bexpctativas\b/g, 'expectativas'],
  [/\bTrobone\b/g, 'Trombone'],
  [/\btrobone\b/g, 'trombone'],
  [/\bDemocria\b/g, 'Democracia'],
  [/\bdemocria\b/g, 'democracia'],
  [/\bGuargarta\b/g, 'Garganta'],
  [/\bguargarta\b/g, 'garganta'],
  [/\bResponsálve\b/g, 'Responsável'],
  [/\bresponsálve\b/g, 'responsável'],
  [/\bIsquisofrenia\b/g, 'Esquizofrenia'],
  [/\bisquisofrenia\b/g, 'esquizofrenia'],
  [/\bParabens\b/g, 'Parabéns'],
  [/\bparabens\b/g, 'parabéns'],
  [/\bFrequencia\b/g, 'Frequência'],
  [/\bfrequencia\b/g, 'frequência'],
  [/\bÀ favor\b/g, 'A favor'],
  [/\bà favor\b/g, 'a favor'],
  [/\bAs vezes\b/g, 'Às vezes'],
  [/\bas vezes\b/g, 'às vezes'],
  [/\bmagoa-las\b/g, 'magoá-las'],
  [/\bdoma-lo\b/g, 'domá-lo'],
  [/\brealiza-los\b/g, 'realizá-los'],
  [/\bmantem\b/g, 'mantêm'],
  [/\bMantem\b/g, 'Mantêm'],
  [/\bUse a para\b/g, 'Use-a para'],
  [/\buse a para\b/g, 'use-a para'],
  [/\bsem culturas\b/g, 'sem cultura'],
  [/\bO povo clamam\b/g, 'O povo clama'],
  [/\bo povo clamam\b/g, 'o povo clama'],
  [/\bSe não nos decepcionamos\b/g, 'Para que não nos decepcionemos'],
  [/\bnão nos decepcionamos\b/g, 'não nos decepcionemos'],
  [/\bPor mais que erramos\b/g, 'Por mais que erremos'],
  [/\bnão é nossas atitudes\b/g, 'não são nossas atitudes'],
  [/\bPorque matar um leão\b/g, 'Por que matar um leão'],
  [/\bseja seu próprio critico\b/g, 'seja seu próprio crítico'],
  [/\bde quem esta ao lado\b/g, 'de quem está ao lado'],
  [/\bliberar o craque\b/g, 'liberar o crack'],
  [/\brede globo\b/gi, 'Rede Globo'],
  [/\bavenida Brasil\b/gi, 'Avenida Brasil'],
  [/\bJoão Emanuel Carneiro\b/g, 'João Emanuel Carneiro'],
  [/\bTem pessoas que se esforça tanto\b/g, 'Tem pessoas que se esforçam tanto'],
  [/\bSuO verdadeiro sucesso\b/g, 'O verdadeiro sucesso'],
  [/\bpor:Claudinei\b/g, 'por Claudinei'],
  [/\bby:Claudinei/g, 'por Claudinei'],
  [/\b\(por: Claudinei/g, '(Claudinei'],
];

function extractSmartTitle(plainText) {
  const cleaned = plainText
    .replace(/\s+/g, ' ')
    .replace(/^["“'‘]+/, '')
    .trim();
  if (!cleaned) return 'Pensamento';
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

function cleanBodyText(body) {
  let s = body;

  // Remove Turndown backslash escapes
  s = s.replace(/\\([-.*#!?()])/g, '$1');

  // Clean legacy Orkut/Pensador/BelasMensagens inline prefixes & raw trailing URLs
  s = s.replace(/^\*{0,3}\[[^\]]+\]\(https?:\/\/(?:pensador\.uol\.com\.br|www\.belasmensagens\.com\.br|kdfrases\.com)[^)]*\):?\s*\*{0,3}/gim, '');
  s = s.replace(/\s*\(\[?https?:\/\/(?:www\.)?(?:belasmensagens|pensador|recadosonline|kdfrases)[^\s)]*\]?(?:\([^)]*\))?\)?/gi, '');
  s = s.replace(/^\s*https?:\/\/pensador\.uol\.com\.br\/?\s*$/gim, '');
  s = s.replace(/^\*{1,3}\s*|\s*\*{1,3}$/g, '');

  // Clean doubled quotes: ""text"" or ''text''
  s = s.replace(/""+/g, '"');
  s = s.replace(/''+/g, '"');

  // Unwrap accidental whole-line italic wrappers around long quotes (keep attribution clean)
  s = s.replace(/^\*([^*\n]{25,})\*$/gm, '$1');

  // Fix spaces before punctuation (except inside URLs or markdown)
  s = s.replace(/([a-záéíóúâêôãõç0-9”"')]) +([,.;!?])(?=\s|$)/gi, '$1$2');

  // Add space after sentence-ending punctuation if immediately followed by uppercase letter (preserve URLs & ...)
  s = s.replace(/([a-záéíóúâêôãõç])([.!?])([A-ZÁÉÍÓÚÂÊÔÃÕÇ])/g, '$1$2 $3');

  // Apply Portuguese spelling & grammar fixes
  for (const [pattern, replacement] of WORD_FIXES) {
    s = s.replace(pattern, replacement);
  }

  // Clean stray outer trailing quote after parenthetical attribution (even across line breaks)
  s = s.replace(/^"([\s\S]+?)\s*(\([^)\n]+\))"\s*$/g, '"$1" $2');
  s = s.replace(/(\([^)\n]+\))"$/gm, '$1');

  // Normalize excessive blank lines
  s = s.replace(/\n{3,}/g, '\n\n').trim();
  return s;
}

function toPlainText(markdown) {
  return markdown
    .replace(/<div class="video-embed">[\s\S]*?<\/div>/g, '')
    .replace(/!\[[^\]]*\]\([^)]+\)/g, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[*_`>#]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

let filesChanged = 0;
let totalLive = 0;

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full);
    } else if (entry.name.endsWith('.md')) {
      const raw = fs.readFileSync(full, 'utf8');
      if (/^draft: true$/m.test(raw)) continue;
      totalLive++;

      const fmEnd = raw.indexOf('\n---', 3);
      if (fmEnd === -1) continue;
      let fm = raw.slice(0, fmEnd + 4);
      const oldBody = raw.slice(fmEnd + 4).trim();
      const newBody = cleanBodyText(oldBody);

      const plain = toPlainText(newBody);
      const newExcerpt = plain.length > 160 ? plain.slice(0, 157).replace(/\s+\S*$/, '') + '…' : plain;
      const words = plain ? plain.split(/\s+/).length : 0;
      const readingTime = Math.max(1, Math.ceil(words / 180));

      // Update excerpt & readingTime
      fm = fm.replace(/^excerpt:.*$/m, `excerpt: ${JSON.stringify(newExcerpt)}`);
      fm = fm.replace(/^readingTime:.*$/m, `readingTime: ${readingTime}`);

      // If title was auto-generated, regenerate cleanly; otherwise apply WORD_FIXES to title
      const isGen = /^generatedTitle:\s*true$/m.test(fm);
      const titleMatch = fm.match(/^title:\s*(.+)$/m);
      if (isGen && plain) {
        const smart = extractSmartTitle(plain);
        fm = fm.replace(/^title:.*$/m, `title: ${JSON.stringify(smart)}`);
      } else if (titleMatch) {
        let ttl = JSON.parse(titleMatch[1]);
        for (const [pattern, replacement] of WORD_FIXES) {
          ttl = ttl.replace(pattern, replacement);
        }
        fm = fm.replace(/^title:.*$/m, `title: ${JSON.stringify(ttl)}`);
      }

      const nextContent = `${fm}\n\n${newBody}\n`;
      if (nextContent !== raw) {
        fs.writeFileSync(full, nextContent, 'utf8');
        filesChanged++;
      }
    }
  }
}

walk(POSTS_DIR);
console.log(`Processados ${totalLive} posts publicados. Arquivos aprimorados: ${filesChanged}.`);
