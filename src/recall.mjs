export const cleanRecall = (s) =>
  s
    .normalize('NFKC')
    .trim()
    .toLocaleLowerCase()
    .replace(/\s+/gu, ' ')
    .replace(/[.!?。！？]+$/u, '');
export function makeCards(text) {
  const cards = [],
    seen = new Set();
  for (const row of text.trim().split(/\n+/u)) {
    const raw = row.trim().replace(/^[•*-]\s+/u, '');
    if (!raw) continue;
    const pieces = raw.split(/\s*(?:::|→|\t|\s+—\s+|:\s+)\s*/u);
    const explicit = pieces.length === 2 && pieces.every((x) => x.trim());
    const sentences = explicit ? [raw] : raw.split(/(?<=[.!?。！？])\s+/u);
    for (const phrase of sentences) {
      let q, a;
      if (explicit) [q, a] = pieces;
      else {
        const words = Array.from(phrase.matchAll(/[\p{L}\p{N}]+(?:['’_-][\p{L}\p{N}]+)*/gu));
        if (words.length < 3) continue;
        const term = words.slice(1).sort((x, y) => y[0].length - x[0].length)[0];
        a = term[0];
        q = phrase.slice(0, term.index) + '____' + phrase.slice(term.index + a.length);
      }
      if (!cleanRecall(q) || !cleanRecall(a) || seen.has(q) || q.length > 480 || a.length > 240)
        continue;
      seen.add(q);
      cards.push({ q, a, days: 0, due: 0, tries: 0 });
      if (cards.length === 30) return cards;
    }
  }
  return cards;
}
export function gradeCard(card, answer, now = Date.now()) {
  if (now < card.due) return null;
  const ok = !!cleanRecall(answer) && cleanRecall(answer) === cleanRecall(card.a);
  card.days = ok ? Math.min(60, Math.max(1, card.days * 2)) : 0;
  card.due = now + (ok ? card.days * 86400000 : 600000);
  card.tries++;
  card.last = now;
  return ok;
}
export function checkDecks(data) {
  if (!data.decks) return;
  if (
    !Array.isArray(data.decks) ||
    data.decks.length > 60 ||
    !data.decks.every(
      (d) =>
        typeof d.name === 'string' &&
        d.name.length <= 100 &&
        Array.isArray(d.cards) &&
        d.cards.length > 0 &&
        d.cards.length <= 30 &&
        d.cards.every(
          (c) =>
            typeof c.q === 'string' &&
            typeof c.a === 'string' &&
            cleanRecall(c.q) &&
            cleanRecall(c.a) &&
            c.q.length <= 480 &&
            c.a.length <= 240 &&
            Number.isSafeInteger(c.days) &&
            c.days >= 0 &&
            c.days <= 60 &&
            Number.isSafeInteger(c.due) &&
            Number.isSafeInteger(c.tries) &&
            c.tries >= 0,
        ),
    )
  )
    throw Error('Invalid study deck');
}
