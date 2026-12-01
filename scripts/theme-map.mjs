export const MACRO_THEMES = [
  { name: 'Reflexões & Vida', slug: 'reflexoes-e-vida', icon: '✨' },
  { name: 'Amor & Sentimentos', slug: 'amor-e-sentimentos', icon: '🧡' },
  { name: 'Sabedoria & Cultura', slug: 'sabedoria-e-cultura', icon: '📚' },
  { name: 'Atitude & Superação', slug: 'atitude-e-superacao', icon: '🚀' },
  { name: 'Valores & Fé', slug: 'valores-e-fe', icon: '🕊️' },
  { name: 'Sociedade & Crítica', slug: 'sociedade-e-critica', icon: '⚖️' },
  { name: 'Humor & Ironia', slug: 'humor-e-ironia', icon: '😏' },
];

const RAW_TO_MACRO = {
  // 1. Reflexões & Vida
  'pensamentos': 'Reflexões & Vida',
  'vida e paz': 'Reflexões & Vida',
  'paz': 'Reflexões & Vida',
  'felicidade': 'Reflexões & Vida',
  'simplicidade': 'Reflexões & Vida',
  'sonhos': 'Reflexões & Vida',
  'tempo': 'Reflexões & Vida',
  'rotina': 'Reflexões & Vida',
  'realidade': 'Reflexões & Vida',
  'destino': 'Reflexões & Vida',
  'aventuras': 'Reflexões & Vida',
  'surpresa': 'Reflexões & Vida',
  'épocas': 'Reflexões & Vida',
  'saúde': 'Reflexões & Vida',
  'sustentabilidade': 'Reflexões & Vida',
  'exemplos': 'Reflexões & Vida',
  'limites': 'Reflexões & Vida',
  'possibilidades': 'Reflexões & Vida',
  'expectativas': 'Reflexões & Vida',
  'escolhas': 'Reflexões & Vida',
  'excesso': 'Reflexões & Vida',

  // 2. Amor & Sentimentos
  'sentimentos': 'Amor & Sentimentos',
  'setimentos': 'Amor & Sentimentos',
  'amor': 'Amor & Sentimentos',
  'amor e carinho': 'Amor & Sentimentos',
  'carinho': 'Amor & Sentimentos',
  'ternura': 'Amor & Sentimentos',
  'paixão': 'Amor & Sentimentos',
  'azaração': 'Amor & Sentimentos',
  'amizade': 'Amor & Sentimentos',
  'família': 'Amor & Sentimentos',
  'saudade': 'Amor & Sentimentos',
  'encanto': 'Amor & Sentimentos',
  'beleza': 'Amor & Sentimentos',
  'angústia': 'Amor & Sentimentos',
  'tristeza': 'Amor & Sentimentos',
  'solidão': 'Amor & Sentimentos',
  'decepção': 'Amor & Sentimentos',
  'sofrimento': 'Amor & Sentimentos',
  'ódio': 'Amor & Sentimentos',
  'medo': 'Amor & Sentimentos',

  // 3. Sabedoria & Cultura
  'sabedoria': 'Sabedoria & Cultura',
  'filosofia': 'Sabedoria & Cultura',
  'conhecimento': 'Sabedoria & Cultura',
  'aprendizado': 'Sabedoria & Cultura',
  'educação': 'Sabedoria & Cultura',
  'ciência': 'Sabedoria & Cultura',
  'inteligência': 'Sabedoria & Cultura',
  'ideias': 'Sabedoria & Cultura',
  'ideia': 'Sabedoria & Cultura',
  'interpretação': 'Sabedoria & Cultura',
  'compreensão': 'Sabedoria & Cultura',
  'entendimento': 'Sabedoria & Cultura',
  'prudência': 'Sabedoria & Cultura',
  'bom senso': 'Sabedoria & Cultura',
  'experiência': 'Sabedoria & Cultura',
  'consciência': 'Sabedoria & Cultura',
  'silêncio': 'Sabedoria & Cultura',
  'provérbios': 'Sabedoria & Cultura',
  'ditados': 'Sabedoria & Cultura',
  'literatura': 'Sabedoria & Cultura',
  'poesias': 'Sabedoria & Cultura',
  'letras músicais': 'Sabedoria & Cultura',
  'cultura': 'Sabedoria & Cultura',
  'leitura': 'Sabedoria & Cultura',
  'imaginação': 'Sabedoria & Cultura',
  'invenção': 'Sabedoria & Cultura',
  'criatividade': 'Sabedoria & Cultura',
  'dúvida': 'Sabedoria & Cultura',

  // 4. Atitude & Superação
  'atitude': 'Atitude & Superação',
  'coragem': 'Atitude & Superação',
  'motivação': 'Atitude & Superação',
  'superação': 'Atitude & Superação',
  'persistência': 'Atitude & Superação',
  'determinação': 'Atitude & Superação',
  'ousadia': 'Atitude & Superação',
  'oportunidade': 'Atitude & Superação',
  'oportunidades': 'Atitude & Superação',
  'sucesso': 'Atitude & Superação',
  'vitória': 'Atitude & Superação',
  'conquista': 'Atitude & Superação',
  'capacidade': 'Atitude & Superação',
  'competência': 'Atitude & Superação',
  'objetivo': 'Atitude & Superação',
  'trabalho': 'Atitude & Superação',
  'estratégia': 'Atitude & Superação',
  'organização': 'Atitude & Superação',
  'líder': 'Atitude & Superação',
  'mudança': 'Atitude & Superação',
  'convicção': 'Atitude & Superação',
  'otimismo': 'Atitude & Superação',
  'fracasso': 'Atitude & Superação',
  'desafios': 'Atitude & Superação',

  // 5. Valores & Fé
  'fé': 'Valores & Fé',
  'esperança': 'Valores & Fé',
  'dignidade': 'Valores & Fé',
  'bondade': 'Valores & Fé',
  'humildade': 'Valores & Fé',
  'respeito': 'Valores & Fé',
  'verdade': 'Valores & Fé',
  'sinceridade': 'Valores & Fé',
  'honra': 'Valores & Fé',
  'caráter': 'Valores & Fé',
  'lealdade': 'Valores & Fé',
  'virtude': 'Valores & Fé',
  'generosidade': 'Valores & Fé',
  'gratidão': 'Valores & Fé',
  'perdão': 'Valores & Fé',
  'paciência': 'Valores & Fé',
  'confiança': 'Valores & Fé',
  'tolerância': 'Valores & Fé',
  'solidariedade': 'Valores & Fé',
  'discrição': 'Valores & Fé',
  'compromisso': 'Valores & Fé',

  // 6. Sociedade & Crítica
  'liberdade': 'Sociedade & Crítica',
  'justiça': 'Sociedade & Crítica',
  'política': 'Sociedade & Crítica',
  'igualdade': 'Sociedade & Crítica',
  'poder': 'Sociedade & Crítica',
  'opressão': 'Sociedade & Crítica',
  'preconceito': 'Sociedade & Crítica',
  'revolta': 'Sociedade & Crítica',
  'dinheiro': 'Sociedade & Crítica',
  'ganância': 'Sociedade & Crítica',
  'orgulho': 'Sociedade & Crítica',
  'inveja': 'Sociedade & Crítica',
  'egoísmo': 'Sociedade & Crítica',
  'mentira': 'Sociedade & Crítica',
  'bajulação': 'Sociedade & Crítica',
  'covardia': 'Sociedade & Crítica',
  'preguiça': 'Sociedade & Crítica',
  'ingnorância': 'Sociedade & Crítica',
  'ignorância': 'Sociedade & Crítica',
  'interesse': 'Sociedade & Crítica',
  'interrese': 'Sociedade & Crítica',
  'indecisão': 'Sociedade & Crítica',
  'pessímismo': 'Sociedade & Crítica',
  'ingenuidade': 'Sociedade & Crítica',
  'apologia': 'Sociedade & Crítica',
  'comportamento': 'Sociedade & Crítica',
  'opinião': 'Sociedade & Crítica',
  'expressão': 'Sociedade & Crítica',
  'personalidade': 'Sociedade & Crítica',
  'aparência': 'Sociedade & Crítica',
  'reputação': 'Sociedade & Crítica',
  'influência': 'Sociedade & Crítica',

  // 7. Humor & Ironia
  'ironia': 'Humor & Ironia',
  'piadas': 'Humor & Ironia',
  'bom humor': 'Humor & Ironia',
  'loucura': 'Humor & Ironia',
  'inconveniência': 'Humor & Ironia',
  'incoveniência': 'Humor & Ironia',
};

export function inferMacroThemeFromText(text) {
  const lower = (text || '').toLowerCase();
  if (/\b(amor|amar|coração|paixão|beijo|saudade|carinho|amigo|amizade|namor)\b/.test(lower)) {
    return 'Amor & Sentimentos';
  }
  if (/\b(deus|fé|jesus|oração|salmo|alma|buda|espírito|esperança|perdoar|perdão)\b/.test(lower)) {
    return 'Valores & Fé';
  }
  if (/\b(política|governo|democracia|poder|dinheiro|justiça|liberdade|sociedade|povo|corrupção|lei)\b/.test(lower)) {
    return 'Sociedade & Crítica';
  }
  if (/\b(coragem|sucesso|vencer|vitória|objetivo|luta|esforço|atitude|trabalho|desistir|persist)\b/.test(lower)) {
    return 'Atitude & Superação';
  }
  if (/\b(sabedoria|sábio|filosof|livro|leitura|ciência|conhecimento|aprender|estudar|poesia)\b/.test(lower)) {
    return 'Sabedoria & Cultura';
  }
  if (/\b(piada|riso|rir|engraçad|ironia|louco|loucura)\b/.test(lower)) {
    return 'Humor & Ironia';
  }
  return 'Reflexões & Vida';
}

export function consolidateTags(rawTags, fallbackText = '') {
  const result = new Set();
  for (const raw of rawTags || []) {
    const mapped = RAW_TO_MACRO[String(raw).trim().toLowerCase()];
    if (mapped) result.add(mapped);
  }
  if (result.size === 0) {
    result.add(inferMacroThemeFromText(fallbackText));
  }
  return Array.from(result);
}

