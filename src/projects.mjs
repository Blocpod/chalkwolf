// All simulations use bounded local values. No model can award a project.
import { technical, technicalIDs, techMeasure } from './technical.mjs';
export const missions = {
  ...technical,
  space: {
    name: 'Shape an orbit',
    skill: 'orbit',
    type: 'Simulation',
    controls: [['Sideways speed', 72, 110, 81, 1, '%']],
    hint: 'A moon falls inward while moving sideways. Below circular speed, the opposite side of its orbit moves closer to the planet.',
    tasks: [
      'Make the orbit circular. The distance from the center should stay at 100 units.',
      'Make an ellipse whose nearest point is between 62 and 66 units from the center.',
      'Keep the nearest point at 100 and move the farthest point between 137 and 143.',
    ],
  },
  color: {
    name: 'Mix the light',
    skill: 'mix',
    type: 'Color studio',
    controls: ['Red', 'Green', 'Blue'].map((t, i) => [t, 0, 255, [188, 86, 57][i], 1, '']),
    hint: 'The three numbers describe red, green and blue light in that order. Adjust the channel with the largest difference first.',
    tasks: [
      'Match deep lagoon. Bring each channel within 5 of the sample.',
      'Mix a shade of apricot. Stay within 5 per channel.',
      'Create a soft violet. Stay within 5 per channel.',
    ],
  },
  geometry: {
    name: 'Design a courtyard',
    skill: 'area',
    type: 'Design',
    controls: [
      ['Width', 1, 12, 4, 1, ' m'],
      ['Length', 1, 10, 3, 1, ' m'],
    ],
    hint: 'Multiply the sides to find the floor area. Add all four edges to calculate the fence length. Try different factor pairs.',
    tasks: [
      'Build a courtyard of 24 m² with exactly 20 m of fencing.',
      'Cover 36 m² with the least possible fencing.',
      'Design a 48 m² garden with exactly 28 m of fencing.',
    ],
  },
  motion: {
    name: 'Run the relay',
    skill: 'travel',
    type: 'Motion graph',
    controls: [
      ['First runner', 1, 10, 3, 1, ' m/s'],
      ['Second runner', 1, 10, 6, 1, ' m/s'],
    ],
    hint: 'The first runner moves for 4 seconds and the second for 6. Reach the handoff marker first, then work out the remaining distance.',
    tasks: [
      'Hand off at 20 m after 4 s. Finish at 62 m after 10 s.',
      'Reach 32 m after 4 s and finish at 50 m after 10 s.',
      'Hand off at 16 m after 4 s. Finish at 70 m after 10 s.',
    ],
  },
  geo: {
    name: 'Plot the expedition',
    skill: 'coords',
    type: 'Coordinate grid',
    controls: [
      ['Latitude', -80, 80, 0, 10, '°'],
      ['Longitude', -180, 180, 0, 10, '°'],
    ],
    hint: 'Latitude comes first. Move north or east with positive numbers and south or west with negative ones.',
    tasks: [
      'Locate the first camp at 30° N, 50° W.',
      'Travel 50° south and 90° east from 30° N, 50° W.',
      'Reflect the point 40° N, 120° E across both the equator and prime meridian.',
    ],
  },
  webdev: {
    name: 'Build a flexible gallery',
    skill: 'css',
    type: 'Layout lab',
    controls: [
      ['Minimum card width', 90, 240, 110, 5, ' px'],
      ['Gap', 0, 32, 8, 4, ' px'],
    ],
    hint: 'For n cards, allow n widths and n − 1 gaps. One flexible grid changes its column count as space runs out.',
    tasks: [
      'Fit 3 columns at 600 px and 1 at 320 px. Leave 16 px gaps.',
      'Fit 4 columns at 600 px and 2 at 320 px. Use 12 px gaps.',
      'Fit 2 columns at 600 px and 1 at 320 px. Use 24 px gaps.',
    ],
  },
  algebra: {
    name: 'Find the hidden rule',
    skill: 'func',
    type: 'Graph lab',
    controls: [
      ['Slope', -4, 4, 1, 1, ''],
      ['Starting value', -5, 5, 1, 1, ''],
    ],
    hint: 'The value when x is zero is your starting value. The difference between consecutive outputs gives the slope.',
    tasks: [
      'Make a line through (0, 2) and (2, 6).',
      'Pass through (0, 4) and (2, −2).',
      'Match the rule for x = 1, 2, 3 giving −1, 2, 5.',
    ],
  },
  numbers: {
    name: 'Pack the trays',
    skill: 'groups',
    type: 'Number lab',
    controls: [
      ['Trays', 1, 6, 2, 1, ''],
      ['Pieces per tray', 1, 10, 3, 1, ''],
    ],
    hint: 'Each row is one tray. Give every tray the same number of pieces and count in equal jumps.',
    tasks: [
      'Put 20 pieces into 4 equal trays.',
      'Use 6 equal trays for 42 pieces.',
      'Fit 45 pieces into equal trays. Use at most 10 pieces per tray.',
    ],
  },
  spanish: {
    name: 'A café in Madrid',
    skill: 'object',
    type: 'Conversation',
    hint: 'Me gustaría is a polite way to request something. La cuenta is the bill. Por favor means please.',
    tasks: [
      'Greet the server in the morning and ask politely for water.',
      'Ask politely for a coffee with milk.',
      'Ask for the bill, then thank the server.',
    ],
    words: [
      ['Buenos días.', 'Me gustaría', 'agua,', 'por favor.'],
      ['Me gustaría', 'un café', 'con leche,', 'por favor.'],
      ['La cuenta,', 'por favor.', 'Muchas gracias.'],
    ],
  },
  reading: {
    name: 'Put the story in order',
    skill: 'sequence',
    type: 'Story workshop',
    hint: 'Think about what needs to happen first. Look for words that connect one event to the next.',
    tasks: [
      'Retell the seed’s journey.',
      'Start with a blank sheet and finish with a letter in the mail.',
      'Arrange a morning from bed to class.',
    ],
    words: [
      ['I plant a seed.', 'The seed sprouts.', 'The plant blooms.', 'A bee visits the flower.'],
      [
        'I write a letter.',
        'I fold the finished letter.',
        'I seal it in an envelope.',
        'I mail the envelope.',
      ],
      ['I wake up.', 'I dress for school.', 'I ride the school bus.', 'I enter my classroom.'],
    ],
  },
  ecology: {
    name: 'Connect a food web',
    skill: 'chain',
    type: 'Ecology',
    hint: 'Start at the source of energy. Each link should be food for the next organism.',
    tasks: [
      'Trace energy through a meadow.',
      'Connect the feeding chain in a pond.',
      'Rebuild the chain at the edge of a forest.',
    ],
    words: [
      ['Grass', 'Grasshopper', 'Frog', 'Snake'],
      ['Algae', 'Water flea', 'Small fish', 'Heron'],
      ['Oak leaf', 'Caterpillar', 'Songbird', 'Hawk'],
    ],
  },
  ailit: {
    name: 'Audit a prediction',
    skill: 'bias',
    type: 'Data lab',
    controls: [
      ['Group A correct', 0, 90, 78, 1, ' / 90'],
      ['Group B correct', 0, 10, 2, 1, ' / 10'],
    ],
    hint: 'Group A has 90 examples. Group B has only 10. The same overall result can hide very different group scores.',
    tasks: [
      'Construct a 90% overall result where group B only scores 50%.',
      'Keep the 90% overall result, but make both group scores equal.',
      'Set both groups to exactly 80% correct.',
    ],
  },
};
export const targets = {
  color: [
    [18, 145, 159],
    [249, 161, 98],
    [166, 129, 232],
  ],
  geometry: [
    [24, 20],
    [36, 24],
    [48, 28],
  ],
  motion: [
    [20, 62],
    [32, 50],
    [16, 70],
  ],
  geo: [
    [30, -50],
    [-20, 40],
    [-40, -120],
  ],
  webdev: [
    [3, 1, 16],
    [4, 2, 12],
    [2, 1, 24],
  ],
  algebra: [
    [2, 2],
    [-3, 4],
    [3, -4],
  ],
  numbers: [
    [4, 5],
    [6, 7],
    [5, 9],
  ],
  ailit: [
    [85, 5],
    [81, 9],
    [72, 8],
  ],
};
export const startValues = (id) => missions[id].controls?.map((c) => c[3]) || [];
export function validProject(id, level, values) {
  if (
    !Object.hasOwn(missions, id) ||
    !Number.isInteger(level) ||
    level < 0 ||
    level > 2 ||
    !Array.isArray(values)
  )
    return false;
  const m = missions[id];
  if (m.words)
    return (
      new Set(values).size === values.length &&
      values.every((i) => Number.isInteger(i) && i >= 0 && i < m.words[level].length)
    );
  return (
    values.length === m.controls.length &&
    values.every(
      (x, i) =>
        Number.isInteger(x) &&
        x >= m.controls[i][1] &&
        x <= m.controls[i][2] &&
        (x - m.controls[i][1]) % m.controls[i][4] === 0,
    )
  );
}
export function measure(id, level, v) {
  if (!validProject(id, level, v)) throw Error('Invalid experiment');
  if (technicalIDs.includes(id) && !missions[id].words) return techMeasure(id, level, v);
  const m = missions[id],
    t = targets[id]?.[level],
    [a, b] = v;
  let output = v,
    summary = '',
    advice = '',
    ok;
  const fmt = (n) => Number(n.toFixed(1));
  if (m.words) {
    const n = m.words[level].length,
      first = v.findIndex((x, i) => x !== i);
    ok = v.length === n && first === -1;
    summary = v.map((i) => m.words[level][i]).join(['ecology', 'agents'].includes(id) ? ' → ' : ' ');
    advice =
      first < 0
        ? 'Keep building. You have ' + v.length + ' of ' + n + ' parts.'
        : 'Look again at position ' + (first + 1) + '. ' + m.hint;
  } else
    switch (id) {
      case 'space': {
        const other = (100 * (a / 100) ** 2) / (2 - (a / 100) ** 2),
          near = Math.min(100, other),
          far = Math.max(100, other);
        output = [near, far];
        summary = 'Nearest ' + fmt(near) + ' · Farthest ' + fmt(far) + ' units';
        ok = [a === 100, near >= 62 && near <= 66, far >= 137 && far <= 143][level];
        advice =
          (other < [100, 64, 140][level] ? 'Increase' : 'Reduce') +
          ' the sideways speed. Watch the distance on the opposite side.';
        break;
      }
      case 'color':
        ok = v.every((n, i) => Math.abs(n - t[i]) <= 5);
        summary = 'RGB ' + v.join(' · ');
        {
          const dif = v.map((x, i) => Math.abs(x - t[i])),
            i = dif.indexOf(Math.max(...dif));
          advice =
            (v[i] > t[i] ? 'Reduce ' : 'Raise ') +
            m.controls[i][0].toLowerCase() +
            ' first. It is furthest from the sample.';
        }
        break;
      case 'motion':
        output = [4 * a, 4 * a + 6 * b];
        summary = `Handoff ${output[0]} m · Finish ${output[1]} m`;
        advice =
          output[0] !== t[0]
            ? 'Adjust the first leg. Divide the handoff distance by four.'
            : 'The handoff works. Divide the remaining distance by six.';
        break;
      case 'geometry':
        output = [a * b, 2 * (a + b)];
        summary = `Floor ${output[0]} m² · Fence ${output[1]} m`;
        advice =
          output[0] !== t[0]
            ? 'The area is ' +
              (output[0] > t[0] ? 'too large.' : 'too small.') +
              ' Try a different product.'
            : 'The area works. Move the sides closer together to reduce fencing, or farther apart to increase it.';
        break;
      case 'geo':
        summary = `${a}° latitude · ${b}° longitude`;
        advice =
          a !== t[0]
            ? 'Move ' + (a < t[0] ? 'north.' : 'south.')
            : 'Latitude matches. Move ' + (b < t[1] ? 'east.' : 'west.');
        break;
      case 'webdev':
        output = [600, 320].map((w) => Math.floor((w + b) / (a + b))).concat(b);
        summary = `Wide ${output[0]} · Narrow ${output[1]} · Gap ${b} px`;
        advice =
          b !== t[2]
            ? 'Set the requested gap first.'
            : output.some((x, i) => x > t[i])
              ? 'Too many columns. Increase the minimum width.'
              : 'Reduce the minimum width to fit another column.';
        break;
      case 'algebra':
        summary = `y = ${a}x ${b < 0 ? '−' : '+'} ${Math.abs(b)}`;
        advice =
          b !== t[1]
            ? 'Follow the dotted line to x = 0 and adjust the starting value.'
            : 'The intercept works. Compare the rise over one step.';
        break;
      case 'numbers':
        summary = `${a} trays × ${b} = ${a * b} pieces`;
        advice =
          a !== t[0]
            ? 'Try changing the number of trays.'
            : 'The trays are right. Now adjust how many go in each.';
        break;
      case 'ailit':
        summary = `A ${fmt((a / 90) * 100)}% · B ${b * 10}% · Overall ${a + b}%`;
        advice =
          b !== t[1]
            ? 'Change group B first. Each correct answer is worth ten percentage points in B.'
            : 'Group B matches. Now adjust the larger group.';
        break;
    }
  if (ok === undefined) ok = output.every((x, i) => x === t[i]);
  return { ok, output, summary, advice: ok ? 'All requirements met.' : advice };
}
export function validWork(data) {
  for (const [id, w] of Object.entries(data.experiments || {})) {
    if (
      !validProject(id, w.level, w.v) ||
      !Number.isInteger(w.tries) ||
      w.tries < 0 ||
      typeof w.hint !== 'boolean' ||
      typeof w.checked !== 'boolean' ||
      typeof w.note !== 'string'
    )
      throw Error('Invalid project');
  }
  for (const a of data.gallery || []) {
    if (
      !measure(a.id, a.level, a.v).ok ||
      typeof a.note !== 'string' ||
      !Number.isFinite(a.time) ||
      typeof a.hint !== 'boolean' ||
      !Number.isInteger(a.tries)
    )
      throw Error('Invalid portfolio');
  }
  if (
    (data.gallery !== undefined && !Array.isArray(data.gallery)) ||
    (data.experiments !== undefined &&
      (!data.experiments || typeof data.experiments !== 'object' || Array.isArray(data.experiments)))
  )
    throw Error('Invalid project backup');
  if (data.minutes !== undefined && ![5, 10, 20, 30].includes(data.minutes))
    throw Error('Invalid plan length');
}
export function makePlan(data, registry, now = Date.now()) {
  const pending = [],
    resume = [],
    labs = [];
  const records = Object.entries(data.paths).sort(
    ([x], [y]) => Number(y === data.active) - Number(x === data.active),
  );
  for (const [id, r] of records) {
    const p = registry[id],
      current = p.competencies.find((z) => z.id === r.skill);
    if (!r.paused && !r.pending && r.step !== 'diag')
      for (const [k, m] of Object.entries(r.reviews)) {
        if (m.due <= now)
          pending.push({
            id,
            title: p.competencies.find((z) => z.id === k).title,
            reason: 'Due for recall. Try it without notes.',
            time: 2,
            action: 'review:' + id + ':' + k,
            due: m.due,
          });
      }
    const missed = r.history[0]?.ok === false && r.history[0].id === r.skill;
    if (r.step !== 'complete')
      resume.push({
        id,
        title: current.title,
        reason: r.pending
          ? 'Finish reviewing your last response.'
          : missed
            ? 'Your last attempt was difficult. Try a different explanation.'
            : r.step === 'diag'
              ? 'Finish finding your starting point.'
              : 'Continue where you left off.',
        time: r.pending ? 1 : 5,
        action: 'resume:' + id,
      });
  }
  for (const id of new Set([...Object.keys(data.experiments || {}), ...records.map((x) => x[0])])) {
    if (!Object.hasOwn(missions, id)) continue;
    const level = data.experiments?.[id]?.level || 0;
    if (!data.gallery?.some((a) => a.id === id && a.level === level))
      labs.push({
        id,
        title: missions[id].name,
        reason: data.experiments?.[id]
          ? 'Continue your saved experiment.'
          : 'Apply this subject in a hands-on challenge.',
        time: 5,
        action: 'project:' + id,
      });
  }
  const candidates = [
    ...pending.sort((a, b) => a.due - b.due),
    ...resume.slice(0, 1),
    ...labs,
    ...resume.slice(1),
  ];
  const sessions = [];
  let remaining = data.minutes || 10;
  for (const c of candidates)
    if (c.time <= remaining) {
      sessions.push(c);
      remaining -= c.time;
    }
  return sessions;
}
