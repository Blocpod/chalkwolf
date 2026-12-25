// Offline retrieval is limited to installed, built-in curriculum. Only practice items are used.
const mixWords = (s) => [
  ...new Set(
    s
      .toLowerCase()
      .split(/[^\p{L}0-9]+/u)
      .filter(
        (w) =>
          w.length > 1 &&
          !'can to from the for this learn build when you it how use they tell are about and that what teach show me want using why make where start with explain please is do or of an into on my like in which would by'
            .split(' ')
            .includes(w),
      )
      .map((w) => (w.length > 4 ? w.replace(/s$/, '') : w)),
  ),
];
export function findMix(catalog, terms, query) {
  const words = mixWords(
    query
      .replace(/neural networks?/gi, 'neural')
      .replace(/machine learning/gi, 'ml supervised')
      .replace(/deep learning/gi, 'neural'),
  );
  const docs = Object.values(catalog).flatMap((p) =>
    p.competencies.map((c) => ({
      p: p.id,
      c: c.id,
      d: c.difficulty,
      exact: query.toLowerCase().includes(p.title.toLowerCase()),
      phrase: c.title.length > 5 && query.toLowerCase().includes(c.title.toLowerCase()),
      title: mixWords(c.title + ' ' + c.id),
      body: mixWords(c.lesson + ' ' + c.key + ' ' + (c.example || '')),
      topic: mixWords(p.id + ' ' + p.title + ' ' + (terms[p.id] || '')),
    })),
  );
  const weight = (w) =>
    Math.log(
      1 + docs.length / (1 + docs.filter((d) => d.title.includes(w) || d.body.includes(w)).length),
    );
  const scores = words.map(weight);
  const scored = docs
    .map((d) => ({
      ...d,
      rank:
        (d.exact ? 42 : 0) +
        (d.phrase ? 55 : 0) +
        words.reduce(
          (sum, w, i) =>
            sum +
            scores[i] * (d.title.includes(w) ? 7 : d.body.includes(w) ? 3 : d.topic.includes(w) ? 1 : 0),
          0,
        ),
    }))
    .filter((d) => d.rank > 0);
  const chosen = [],
    counts = {};
  while (chosen.length < 6 && scored.length) {
    const score = (d) => d.rank / (1 + (counts[d.p] || 0) * 0.24);
    scored.sort((a, b) => score(b) - score(a) || a.d - b.d);
    const d = scored.shift();
    chosen.push(d);
    counts[d.p] = (counts[d.p] || 0) + 1;
  }
  return chosen.sort((a, b) => a.d - b.d).map(({ p, c }) => ({ p, c, pick: -1, tries: 0, done: false }));
}
export function validateMix(d, catalog) {
  if (d.mixes === undefined) return;
  if (
    !Array.isArray(d.mixes) ||
    d.mixes.length > 20 ||
    !d.mixes.every((m) => {
      if (
        !m ||
        typeof m.name !== 'string' ||
        !m.name.trim() ||
        m.name.length > 240 ||
        !Array.isArray(m.list) ||
        !m.list.length ||
        m.list.length > 6 ||
        !Number.isInteger(m.at) ||
        m.at < 0 ||
        m.at >= m.list.length
      )
        return false;
      return m.list.every((t) => {
        if (!t || typeof t.p !== 'string' || !Object.hasOwn(catalog, t.p)) return false;
        const q = catalog[t.p].competencies.find((c) => c.id === t.c)?.practice;
        return (
          q &&
          Number.isInteger(t.tries) &&
          t.tries >= 0 &&
          Number.isInteger(t.pick) &&
          t.pick >= -1 &&
          t.pick < q.choices.length &&
          t.done === (t.pick === q.a)
        );
      });
    })
  )
    throw Error('Invalid study mix');
}
