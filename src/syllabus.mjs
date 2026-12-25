// Input rows contain three contrasts with cases, a quantitative model and an applied brief.
export const colleges = {
  ai: 'Artificial intelligence',
  ml: 'Machine learning',
  ee: 'Electrical engineering',
  robot: 'Robotics',
  code: 'Programming',
};
export const tiers = ['Beginner', 'Foundations', 'Intermediate', 'Advanced', 'Specialist', 'Expert'];
const calcRules = {
  gamma: [
    '(a − b) ÷ (a + b)',
    (a, b) => (a - b) / (a + b),
    'Divide the impedance difference by the sum.',
  ],
  '+': ['a + b', (a, b) => a + b, 'Add the two contributions.'],
  '-': ['a − b', (a, b) => a - b, 'Take the removed quantity away from the initial amount.'],
  diff: ['a − b', (a, b) => a - b, 'Compute the difference in the original units.'],
  '*': [
    'a × b',
    (a, b) => a * b,
    'Multiply the size of one group by the number of groups, or multiply the two factors in the model.',
  ],
  '/': [
    'a ÷ b',
    (a, b) => a / b,
    'Divide the total by the reference quantity. Check the units after division.',
  ],
  avg: ['(a + b) ÷ 2', (a, b) => (a + b) / 2, 'Add both quantities and give them equal weight.'],
  pct: [
    '100 × b ÷ a',
    (a, b) => (100 * b) / a,
    'Divide the selected count by the total, then convert to percent.',
  ],
  hyp: [
    '√(a² + b²)',
    Math.hypot,
    'Square the perpendicular components, add, then take the square root.',
  ],
  lin: ['a × b + 2', (a, b) => a * b + 2, 'Apply the slope first, then include the fixed intercept.'],
  mse: ['(a² + b²) ÷ 2', (a, b) => (a * a + b * b) / 2, 'Square each error before taking the mean.'],
  z: [
    '(a − 10) ÷ b',
    (a, b) => (a - 10) / b,
    'Center at the reference mean and divide by the standard deviation.',
  ],
  boost: [
    'a + 0.1 × b',
    (a, b) => a + 0.1 * b,
    'Scale only the correction, then add it to the old prediction.',
  ],
  sq: ['a × b²', (a, b) => a * b * b, 'Square the second factor before applying its multiplier.'],
  dense: [
    '(a + 1) × b',
    (a, b) => (a + 1) * b,
    'Each output has one weight per input and its own bias.',
  ],
  conv: [
    'a − b + 1',
    (a, b) => a - b + 1,
    'Count valid origins from zero through the last position where the window fits.',
  ],
  ratio: [
    'a ÷ (a + b)',
    (a, b) => a / (a + b),
    'Normalize the first contribution by the combined total.',
  ],
  span: [
    '2 × b',
    (a, b) => 2 * b,
    'Subtract the lower endpoint from the upper endpoint. The center cancels.',
  ],
  td: [
    'a + 0.5 × b',
    (a, b) => a + 0.5 * b,
    'Discount the future term before adding the immediate reward.',
  ],
  par: [
    'a × b ÷ (a + b)',
    (a, b) => (a * b) / (a + b),
    'For two parallel resistances use their product divided by their sum.',
  ],
  tau: [
    '1000 ÷ a × b',
    (a, b) => (1000 * b) / a,
    'Convert the time base to milliseconds and scale by the number of periods.',
  ],
  cycle: [
    '1000 ÷ (a × b)',
    (a, b) => 1000 / (a * b),
    'Take the reciprocal of the total rate and convert seconds to milliseconds.',
  ],
  mid: [
    'a + (b ÷ 2)',
    (a, b) => a + b / 2,
    'Move halfway along the second interval from the given start.',
  ],
  half: ['a × b ÷ 2', (a, b) => (a * b) / 2, 'Multiply the two factors and take half of that product.'],
  mod: ['a mod b', (a, b) => a % b, 'Remove as many whole groups as fit. Keep the remainder.'],
  series: [
    'a + (a − 1) × b',
    (a, b) => a + (a - 1) * b,
    'Start with a and make a − 1 equal increments.',
  ],
  pow: ['a × 2ᵇ', (a, b) => a * 2 ** b, 'Each extra binary choice doubles the number of possibilities.'],
  inc: ['a + b + 1', (a, b) => a + b + 1, 'Combine both counts, then include the extra item.'],
  tri: [
    'a + b × (b + 1) ÷ 2',
    (a, b) => a + (b * (b + 1)) / 2,
    'Pair the first and last increments to sum the integers from one through b. Add the starting value.',
  ],
  scale: [
    'a × b ÷ 100',
    (a, b) => (a * b) / 100,
    'Convert a percentage or a hundredth-based unit before multiplying.',
  ],
  milli: [
    'a × b ÷ 1000',
    (a, b) => (a * b) / 1000,
    'Divide the product by one thousand to convert from milli-units.',
  ],
};
const stages = ['diag', 'practice', 'independent', 'transfer', 'review'];
const nice = (x) => Number(x.toFixed(2));
export function worked(line, n) {
  const at = line.indexOf(' '),
    op = line.slice(0, at),
    template = line.slice(at + 1);
  if (!calcRules[op] || !template.includes('@') || !template.includes('#')) throw Error(line);
  const [formula, fn, tip] = calcRules[op],
    b = 2 + (n % 7),
    a = (6 + Math.floor(n / 7) * 2 + (n % 4)) * b + (op === 'mod' ? 1 + (n % (b - 1)) : 0);
  const show = template.replaceAll('@', a).replaceAll('#', b),
    expr = formula.replaceAll('a', a).replaceAll('b', b);
  const y = nice(fn(a, b));
  const choices = [...new Set([y, a + b, a - b, a * b, nice(a / b), y + 1, y - 1].map(String))].slice(
    0,
    3,
  );
  return { a, b, show, expr, tip, y, choices };
}
const sentence = (s) => s + (/[.!?]$/.test(s) ? '' : '.');
export function compileCollege(key, source, notes) {
  const out = {};
  const insights = notes.trim().split(/\r?\n/);
  if (insights.length !== 48) throw Error(key);
  const rows = source.trim().split(/\r?\n/).filter(Boolean);
  if (rows.length !== 48) throw Error('Requires 48 subjects for ' + key);
  rows.forEach((line, n) => {
    const [title, ...cols] = line.split('|'),
      id = 'school-' + key + '-' + String(n + 1).padStart(2, '0'),
      level = Math.floor(n / 8);
    if (cols.length !== 5) throw Error(line);
    const project = cols[4],
      calc = cols[3],
      parts = cols.slice(0, 3).map((s) => {
        const k = s.indexOf(':'),
          [rule, demo, test] = s.slice(k + 1).split('>');
        if (k < 1 || !test || !demo) throw Error(s);
        return { term: s.slice(0, k), rule, demo, test };
      });
    const names = parts.map((t) => t.term),
      rules = parts.map((t) => sentence(t.rule[0].toUpperCase() + t.rule.slice(1))),
      examples = parts.map((t) => sentence(t.demo)),
      cases = parts.map((t) => sentence(t.test));
    const question = (q, choices, a) => ({ q, choices, a });
    const competencies = parts.map(({ term, rule, demo, test }, i) => {
      const peer = parts[(i + 1) % 3],
        keyIdea = sentence(term + ' ' + rule);
      return {
        id: 'concept' + (i + 1),
        title: term,
        desc: keyIdea,
        difficulty: 0.1 + 0.1 * level + i * 0.1,
        lesson:
          keyIdea +
          ' ' +
          sentence(peer.term + ' ' + peer.rule) +
          ' ' +
          (i === 0
            ? insights[n]
            : i === 1
              ? 'Compare two cases. ' +
                sentence('Consider ' + peer.demo) +
                ' This illustrates ' +
                peer.term +
                '.'
              : 'Try the assignment. ' + project),
        example: sentence(demo) + ' This illustrates ' + term + ' because it ' + rule + '.',
        key: keyIdea,
        diag: question(title + ' · Which concept ' + rule + '?', names, i),
        practice: {
          ...question('In ' + title + ', what best illustrates ' + term + '?', examples, i),
          hints: [
            keyIdea,
            'Compare it with ' + peer.term + '. ' + sentence(peer.term + ' ' + peer.rule),
          ],
        },
        independent: question(title + ' · Which description fits ' + term + '?', rules, i),
        transfer: question(
          title + ' · ' + sentence('Case · ' + test) + ' Which concept applies most directly?',
          names,
          i,
        ),
        review: question('Recall ' + title + '. Which new case illustrates ' + term + '?', cases, i),
      };
    });
    const first = worked(calc, 0);
    const arithmetic = {
      id: 'application',
      title: 'Applied calculation',
      desc: calc
        .slice(calc.indexOf(' ') + 1)
        .replaceAll('@', 'a')
        .replaceAll('#', 'b'),
      lesson: first.tip + ' ' + insights[n],
      example: first.show + ' ' + first.expr + ' ≈ ' + first.y + '.',
      key: first.tip,
      difficulty: 0.43 + 0.1 * level,
    };
    stages.forEach((k, j) => {
      const v = worked(calc, j + 1);
      const answer = (n + j) % 3;
      const opts = v.choices.slice();
      opts.splice(answer, 0, opts.shift());
      arithmetic[k] = {
        ...question(title + ' · ' + v.show + ' Round to two decimal places when needed.', opts, answer),
        explanation: v.expr + ' ≈ ' + v.y + '. ' + v.tip,
      };
      if (k === 'practice')
        arithmetic[k].hints = [first.tip, 'Substitute the numbers to obtain ' + v.expr + '.'];
    });
    competencies.push(arithmetic);
    out[id] = {
      id,
      title,
      short: title,
      domain: colleges[key],
      school: key,
      insight: insights[n],
      level: tiers[level],
      rank: n,
      project,
      calc,
      version: '1.0',
      description: project,
      competencies,
    };
  });
  return out;
}
