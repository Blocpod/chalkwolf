let currentTrack = 'ai';
const tracks = {
  ai: {
    name: 'AI & machine learning',
    ids: technicalIDs.slice(0, 6),
    image: 'ml',
    summary: 'Find a route, train a model and design an agent that checks its work.',
  },
  ee: {
    name: 'Electrical engineering',
    ids: technicalIDs.slice(6),
    image: 'circuits',
    summary: 'Follow a signal from a simple circuit to a robot that corrects its course.',
  },
};
const trackOf = (id) => (tracks.ai.ids.includes(id) ? 'ai' : 'ee');
function trackLinks() {
  return `<div class="actions">${Object.entries(tracks)
    .map(([k, t]) => btn(t.name + icon('arrow'), 'track:' + k, 'chip'))
    .join('')}</div>`;
}
function courseLink(id) {
  if (!technicalIDs.includes(id)) return '';
  const k = trackOf(id);
  return `<div class="actions">${btn(tracks[k].name + icon('arrow'), 'track:' + k, 'link')}</div>`;
}
function relatedTrack(words) {
  const t = words.some((x) =>
    ['electrical', 'circuits', 'electronics', 'electricity', 'robotics', 'engineering'].includes(x),
  )
    ? 'ee'
    : words.some((x) =>
          ['ai', 'ml', 'artificial', 'agents', 'machine', 'neural', 'llm', 'rag'].includes(x),
        )
      ? 'ai'
      : null;
  return t
    ? `<div class="row info">${tracks[t].name} ${btn('Open track ' + icon('arrow'), 'track:' + t, 'secondary')}</div>`
    : '';
}
function trackDoors() {
  return `<div class="row topline"><h2>Introductory tracks</h2>${btn('All 264 subjects ' + icon('arrow'), 'Subjects', '')}</div><div class="doors">${Object.entries(
    tracks,
  )
    .map(([k, t]) =>
      btn(
        cover(t.image) +
          `<span><small>6 subjects · 18 challenges</small><strong>${t.name}</strong>Explore track ${icon('arrow')}</span>`,
        'track:' + k,
        'door',
      ),
    )
    .join('')}</div>`;
}
function trackPage() {
  const t = tracks[currentTrack],
    other = currentTrack === 'ai' ? 'ee' : 'ai';
  const count = (id) => db.paths[id]?.done.length || 0;
  const solved = (id) => new Set((db.gallery || []).filter((x) => x.id === id).map((x) => x.level)).size;
  const next = t.ids.find((id) => count(id) < 6);
  const lab = t.ids.find((id) => solved(id) < 3);
  const total = (f) => t.ids.reduce((n, id) => n + f(id), 0);
  return `<section class="curriculum stack">
 <div class="row">${btn('← Discover', 'Discover', 'link')}${btn(tracks[other].name + icon('arrow'), 'track:' + other, 'chip')}</div>
 <div class="trackintro">
 <div><span class="eyebrow">Engineering track &nbsp; / &nbsp; ${currentTrack === 'ai' ? '01' : '02'}</span><h1>${t.name}</h1><p>${t.summary}</p></div>
 <div class="progressbox">
 <div class="row"><b>${total(count)} / 36 skills</b><b>${total(solved)} / 18 challenges</b></div>
 <progress aria-label="Skills and challenges completed" max="54" value="${total(count) + total(solved)}"></progress>
 ${next ? primary((count(next) || db.paths[next] ? 'Resume ' : 'Start ') + title(packs[next]), 'pick:' + next) : lab ? primary('Next lab', 'project:' + lab) : primary('View portfolio', 'Portfolio')}
 </div></div>
 <div class="tiles">${t.ids
   .map((id, i) => {
     const p = packs[id];
     return `<article class="subjectBlock">
 ${btn(cover(id) + `<span class="ord">${pad(i + 1)}</span>`, 'pick:' + id, 'picture', 'aria-label="Open ' + p.title + '"')}
 <div class="description"><div class="row"><h2>${p.title}</h2><small>${count(id)}/6</small></div><p>${p.description}</p>
 <details><summary>Explore six skills</summary><div class="stack">${p.competencies.map((c) => btn((db.paths[id]?.done.includes(c.id) ? '✓ ' : '') + esc(c.title), 'peek:' + id + ':' + c.id, 'link')).join('')}</div></details>
 <div class="row">${btn(!db.paths[id] ? 'Start subject' : count(id) === 6 ? 'Revisit' : 'Resume', 'pick:' + id, 'secondary')}${btn('Lab · ' + solved(id) + '/3 ' + icon('arrow'), 'project:' + id, '')}</div></div></article>`;
   })
   .join('')}</div>
 <div class="info">${currentTrack === 'ai' ? 'New to AI? Start with everyday examples.' : 'Circuit models are idealized simulations for study. For a refresher, review linear equations.'} ${currentTrack === 'ai' ? btn('AI literacy', 'pick:ailit', 'link') : btn('Algebra', 'pick:algebra', 'link')}</div>
 </section>`;
}

function engineeringScene(id, w) {
  const { output: o, summary } = measure(id, w.level, w.v),
    [a, b, c] = w.v;
  const navy = '#0b132b',
    frost = '#dbe9ff',
    blue = '#72e5ee',
    gold = '#ffc166',
    grid = '#2d3d5d',
    light = '#a7bbdc';
  const rep = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const box = (x, y, dx, dy, color, r = 0) =>
    `<rect x="${x}" y="${y}" width="${dx}" height="${dy}" fill="${color}" rx="${r}"/>`;
  const txt = (x, y, t, color = frost, size = 19, anchor = 'middle') =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" fill="${color}" font-weight="500" font-size="${size}">${esc(String(t))}</text>`;
  const line = (s, color = grid, width = 1, dash = 'none') =>
    `<path d="${s}" fill="none" stroke="${color}" stroke-width="${width}" stroke-dasharray="${dash}"/>`;
  const dot = (x, y, color = blue, r = 6) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`;
  const curve = (n, fx, fy, color = blue) =>
    line(
      rep(n + 1, (i) => (i ? ' L' : 'M') + fx(i) + ' ' + fy(i)),
      color,
      3.5,
    );
  const graph = (xs, ys) =>
    rep(xs.length, (i) => {
      const x = 62 + (i * 476) / (xs.length - 1);
      return line('M' + x + ' 69V295') + txt(x, 323, xs[i], light, 17);
    }) +
    rep(ys.length, (i) => {
      const y = 295 - (i * 226) / (ys.length - 1);
      return line('M62 ' + y + 'H538') + txt(48, y + 6, ys[i], light, 17, 'end');
    });
  const header = (left, right) =>
    txt(29, 37, left, frost, 19, 'start') + txt(571, 37, right, gold, 18, 'end');
  let s = '',
    alt = '';
  const r = techRound;
  switch (id) {
    case 'ml': {
      const X = (x) => 300 + x * 119,
        Y = (y) => 182 - (y * 113) / 6;
      const mid = ++figure;
      const eq = 'ŷ = ' + r(o.weight, 3) + 'x ' + (o.bias < 0 ? '− ' : '+ ') + Math.abs(r(o.bias, 3));
      s =
        header(eq, 'Step ' + b) +
        graph([-2, -1, 0, 1, 2], [-6, -3, 0, 3, 6]) +
        line('M62 182H538 M300 69V295', '#55698a', 1.6) +
        `<defs><clipPath id="clip${mid}"><rect x="60" y="67" width="480" height="230"/></clipPath></defs><g clip-path="url(#clip${mid})">` +
        line(`M62 ${Y(o.bias - 2 * o.weight)} L538 ${Y(o.bias + 2 * o.weight)}`, blue, 3) +
        o.hold
          .map(
            ([x, y]) =>
              line(`M${X(x)} ${Y(y)}V${Y(x * o.weight + o.bias)}`, gold, 2, '4 5') +
              box(X(x) - 7, Y(y) - 7, 14, 14, gold, 2),
          )
          .join('') +
        '</g>' +
        o.train.map(([x, y]) => dot(X(x), Y(y), navy, 10) + dot(X(x), Y(y), frost, 6.5)).join('') +
        txt(300, 350, '● Training points      ■ Validation      x = input', light, 16);
      alt =
        eq +
        '. Training data ' +
        o.train.map((pair) => pair.join(', ')).join('. ') +
        '. Validation data ' +
        o.hold.map((pair) => pair.join(', ')).join('. ');
      break;
    }
    case 'reasoning': {
      const nodes = [
        [56, 179],
        [217, 93],
        [217, 265],
        [383, 93],
        [383, 265],
        [544, 179],
      ];
      const selected = [a, 2 + 2 * a + b, 6 + b];
      s = header('Weighted routes', 'Cost ' + o.cost);
      const edges = [
        [0, 1],
        [0, 2],
        [1, 3],
        [1, 4],
        [2, 3],
        [2, 4],
        [3, 5],
        [4, 5],
      ];
      let tags = '';
      edges.forEach(([i, j], k) => {
        const [x, y] = nodes[i],
          [u, v] = nodes[j],
          on = selected.includes(k),
          col = on ? gold : light,
          h = k === 3 || k === 4 ? 0.29 : 0.5;
        s += line(`M${x} ${y} L${u} ${v}`, on ? gold : '#4a6080', on ? 5 : 2);
        tags +=
          dot(x + (u - x) * h, y + (v - y) * h, navy, 15) +
          txt(x + (u - x) * h, y + (v - y) * h + 7, o.edges[k], col, 21);
        alt += 'SABCDG'[i] + ' to ' + 'SABCDG'[j] + ' costs ' + o.edges[k] + '. ';
      });
      s +=
        tags +
        nodes
          .map(
            ([x, y], i) =>
              dot(x, y, [0, a + 1, b + 3, 5].includes(i) ? gold : light, 23) +
              txt(x, y + 7, 'SABCDG'[i], navy, 21),
          )
          .join('') +
        txt(300, 334, 'S   →   ' + 'AB'[a] + '   →   ' + 'CD'[b] + '   →   G', gold, 22);
      break;
    }
    case 'data': {
      const x = (u) => 50 + 5 * u;
      s =
        header('Validation scores', 'Cutoff ' + a + '%') +
        box(x(a), 80, 550 - x(a), 151, '#233859') +
        line(`M${x(a)} 76V234`, gold, 3) +
        rep(6, (i) => txt(x(20 * i), 257, i * 20, light, 18)) +
        cases
          .map(([t, y]) => (y ? dot(x(t), 124, blue, 10) : box(x(t) - 9, 181, 18, 18, frost, 2)))
          .join('') +
        txt(156, 67, '● Real match', blue, 17) +
        txt(423, 67, '■ Other case', frost, 17) +
        txt(300, 314, 'Hits ' + o.tp + '     False alarms ' + o.fp + '     Missed ' + o.fn);
      alt = 'Score and label ' + cases.map(([x, y]) => x + (y ? ' match' : ' other')).join(', ');
      break;
    }
    case 'digital':
    case 'neural': {
      const net = id === 'neural',
        formula = net
          ? `${a} × OR + ${b} × AND + ${c} ≥ 1`
          : (b ? 'Invert ' : '') + ['AND', 'OR', 'XOR'][a];
      s = header(formula, 'Target ' + (net ? ['OR', 'XOR', 'NAND'] : ['XOR', 'XNOR', 'NOR'])[w.level]);
      const xs = [57, 132, 229, 322, 420, 526];
      s += ['A', 'B', net ? 'OR' : 'Base', net ? 'AND' : 'Invert', 'Out', 'Goal']
        .map((t, i) => txt(xs[i], 87, t, light))
        .join('');
      gateTable.forEach(([x, y], i) => {
        const top = 102 + i * 58,
          match = o.actual[i] === o.goal[i];
        s += box(18, top, 564, 51, i % 2 ? '#182640' : '#121f39', 9);
        s +=
          [x, y, net ? x | y : [x & y, x | y, x ^ y][a], net ? x & y : b, o.actual[i], o.goal[i]]
            .map((t, j) => txt(xs[j], top + 34, t, j === 4 ? (match ? blue : gold) : frost, 23))
            .join('') + txt(562, top + 32, match ? '✓' : '×', match ? blue : gold);
        alt += x + ', ' + y + ' yields ' + o.actual[i] + ' with goal ' + o.goal[i] + '. ';
      });
      break;
    }
    case 'language': {
      s = header('Scaled dot-product attention', `Query (${a}, ${b})`);
      o.forEach((v, i) => {
        const y = 91 + i * 81;
        s +=
          txt(34, y + 7, 'ABC'[i], frost, 23, 'start') +
          txt(91, y + 6, [a, b, -a - b][i], light) +
          box(130, y - 15, 332, 30, grid, 7) +
          box(130, y - 15, 332 * v, 30, i === w.level ? gold : blue, 7) +
          txt(568, y + 6, r(v * 100, 1) + '%', frost, 20, 'end');
      });
      s += txt(300, 327, 'Key      Dot product      →      Softmax weight', light);
      break;
    }
    case 'circuits':
    case 'networks': {
      const div = id === 'networks',
        v = div ? 12 : a;
      const resistor = (y) => line(`M369 ${y} l-12 6 24 12 -24 12 24 12 -24 12 12 6`, gold, 3);
      s =
        header(div ? 'Unloaded divider' : 'Resistive load', r(o.current) + ' mA') +
        line('M142 145V76H369V110 M142 215V294H369V260 M212 76h42 l-10 -7 M254 76l-10 7', blue, 3) +
        dot(142, 180, blue, 37) +
        dot(142, 180, navy, 34) +
        txt(142, 177, '+', blue, 24) +
        txt(142, 208, '−', blue, 24) +
        txt(64, 187, v + ' V', frost, 21);
      if (div)
        s +=
          resistor(110) +
          resistor(200) +
          line('M369 170V200 M369 185H437', blue, 3) +
          dot(369, 185) +
          dot(437, 185) +
          txt(416, 146, a + ' kΩ', gold, 20, 'start') +
          txt(416, 239, b + ' kΩ', gold, 20, 'start') +
          txt(452, 192, r(o.voltage) + ' V', blue, 19, 'start');
      else
        s +=
          line('M369 110V155 M369 215V260', blue, 3) +
          resistor(155) +
          txt(415, 191, b + ' Ω', gold, 22, 'start');
      s += txt(
        300,
        338,
        div
          ? `12 × ${b} / (${a} + ${b}) = ${r(o.voltage)} V`
          : `${a} V × ${r(o.current)} mA ≈ ${r(o.power)} mW`,
        frost,
        20,
      );
      break;
    }
    case 'electronics': {
      const end = Math.max(100, o.tau * 4),
        X = (t) => 62 + (t * 476) / end,
        Y = (t) => 295 - 226 * (1 - Math.exp(-t / o.tau));
      s =
        header('Capacitor voltage (V)', 'Time (ms)') +
        graph([0, end / 4, end / 2, (3 * end) / 4, end], [0, 1, 2, 3, 4, 5]) +
        curve(
          151,
          (i) => X((i * end) / 151),
          (i) => Y((i * end) / 151),
        ) +
        line(`M62 ${Y(o.tau)}H${X(o.tau)}V295`, gold, 2, '4 5') +
        dot(X(o.tau), Y(o.tau), gold, 7) +
        txt(300, 349, 'At τ = ' + o.tau + ' ms, the voltage reaches 3.16 V', gold, 17);
      break;
    }
    case 'signals': {
      const X = (f) => 62 + 119 * Math.log10(f / 10),
        Y = (f) => 295 - 226 / Math.sqrt(1 + (f / o.fc) ** 2);
      s =
        header('Voltage gain', 'Frequency (Hz)') +
        graph(['10', '100', '1k', '10k', '100k'], [0, 0.25, 0.5, 0.75, 1]) +
        curve(
          161,
          (i) => X(10 ** (1 + (4 * i) / 161)),
          (i) => Y(10 ** (1 + (4 * i) / 161)),
        ) +
        line(`M62 ${Y(o.fc)}H${X(o.fc)}V295`, gold, 2, '5 6') +
        dot(X(o.fc), Y(o.fc), gold, 7) +
        txt(300, 349, 'Cutoff at ' + r(o.fc, 1) + ' Hz  ·  Gain ≈ 0.707', gold, 17);
      break;
    }
    case 'control': {
      const x = (i) => 62 + (i * 476) / 12,
        y = (i) => 295 - o[i] * 11.3;
      s =
        header('Rover position', 'Target = 10') +
        graph([0, 2, 4, 6, 8, 10, 12], [0, 5, 10, 15, 20]) +
        line('M62 182H538', gold, 2, '6 7') +
        curve(12, x, y) +
        rep(13, (i) => dot(x(i), y(i), blue, 5)) +
        txt(300, 349, 'Control update', light, 17);
      alt = 'Positions ' + o.map((n) => r(n, 3)).join(', ');
      break;
    }
  }
  return `<svg class="canvas" role="img" aria-label="${esc(summary + '. ' + alt)}" viewBox="0 0 600 360">${box(0, 0, 600, 360, navy)}${s}</svg>`;
}

function technicalSteps(id, w) {
  const { output: o } = measure(id, w.level, w.v),
    [a, b, c] = w.v;
  const r = (n) => Number(n.toPrecision(5));
  const steps = (...rows) => '<ol>' + rows.map((t) => '<li>' + esc(t) + '</li>').join('') + '</ol>';
  const table = (labels, rows) =>
    `<table class="numbers"><thead><tr>${labels.map((l) => '<th scope="col">' + esc(l) + '</th>').join('')}</tr></thead><tbody>${rows.map((row) => '<tr>' + row.map((x) => '<td>' + esc(x) + '</td>').join('') + '</tr>').join('')}</tbody></table>`;
  switch (id) {
    case 'ml': {
      const [x, y] = o.hold[0],
        guess = x * o.weight + o.bias,
        first = b ? b - 1 : 0;
      const d = trainLine(w.level, a / 100, first);
      const dw = d.train.reduce((s, [x, y]) => s + 2 * (d.weight * x + d.bias - y) * x, 0) / 5;
      const dbias = d.train.reduce((s, [x, y]) => s + 2 * (d.weight * x + d.bias - y), 0) / 5;
      return (
        steps(
          b
            ? `Update ${b} starts with weight ${r(d.weight)} and bias ${r(d.bias)}.`
            : 'Step zero starts with both parameters at zero. Advance one step to apply the gradients.',
          `Average the five training gradients. The weight gradient is ${r(dw)}. The bias gradient is ${r(dbias)}.`,
          `Subtract rate × gradient. Weight ≈ ${r(d.weight)} − ${a / 100} × (${r(dw)}) ≈ ${r(d.weight - (a / 100) * dw)}. Bias ≈ ${r(d.bias)} − ${a / 100} × (${r(dbias)}) ≈ ${r(d.bias - (a / 100) * dbias)}.`,
          `At step ${b}, the held-out input ${x} gives ${r(guess)}. Its target is ${y}, so its squared error is ${r((guess - y) ** 2)}. Average both held-out errors to get a validation MSE of ${r(o.validation)}.`,
        ) +
        table(
          ['Input', 'Target', 'Prediction', 'Set'],
          [...o.train, ...o.hold].map(([x, y], i) => [
            x,
            y,
            r(o.weight * x + o.bias),
            i < 5 ? 'Train' : 'Validation',
          ]),
        ) +
        `<p>Training mean squared error</p>` +
        table(
          ['Step', 'MSE'],
          o.history.map((v, i) => [i, r(v)]),
        )
      );
    }
    case 'data':
      return (
        steps(
          `At ${a}%, flag ${o.tp + o.fp} examples out of 10.`,
          o.tp + o.fp
            ? `Precision = ${o.tp} / ${o.tp + o.fp} ≈ ${r(o.precision)}.`
            : 'Precision is undefined with no flags.',
          `Recall = ${o.tp} / 5 = ${o.recall}.`,
        ) +
        table(
          ['Score', 'Truth', 'Decision'],
          cases.map(([x, y]) => [x + '%', y ? 'Match' : 'Other', x >= a ? 'Flag' : 'Skip']),
        )
      );
    case 'reasoning':
      return steps(
        'A fork value of 0 selects the upper node. A value of 1 selects the lower node.',
        `Add the selected edge costs. ${o.edges[a]} + ${o.edges[2 + 2 * a + b]} + ${o.edges[6 + b]} = ${o.cost}.`,
      );
    case 'language': {
      const dots = [a, b, -a - b],
        exp = dots.map((x) => Math.exp(x / Math.SQRT2)),
        sum = exp.reduce((x, y) => x + y);
      return (
        steps(
          'Compute a dot product for each key and divide by √2.',
          `Exponentiate and add the results. The sum is approximately ${r(sum)}. Divide each exponential by this sum.`,
        ) +
        table(
          ['Key', 'Scaled', 'Exp', 'Weight'],
          dots.map((x, i) => ['ABC'[i], r(x / Math.SQRT2), r(exp[i]), r(o[i])]),
        )
      );
    }
    case 'digital':
    case 'neural':
      return table(
        ['Inputs', id === 'neural' ? 'Weighted sum' : 'Base', 'Out', 'Goal'],
        gateTable.map(([x, y], i) => [
          x + ' ' + y,
          id === 'neural' ? a * (x | y) + b * (x & y) + c : [x & y, x | y, x ^ y][a],
          o.actual[i],
          o.goal[i],
        ]),
      );
    case 'circuits':
      return steps(
        `Current = 1,000 × ${a} / ${b} ≈ ${r(o.current)} mA.`,
        `Power = voltage × current ≈ ${a} × ${r(o.current)} ≈ ${r(o.power)} mW.`,
      );
    case 'networks':
      return steps(
        `Total resistance = ${a} + ${b} = ${a + b} kΩ.`,
        `Current = 12 / ${a + b} ≈ ${r(o.current)} mA.`,
        `Output ≈ ${r(o.current)} × ${b} ≈ ${r(o.voltage)} V.`,
      );
    case 'electronics':
      return steps(
        `τ = ${a} × ${b} = ${o.tau} ms.`,
        `At the start, current = 5 / ${a} ≈ ${r(o.initial)} mA.`,
        `After 80 ms, voltage = 5 × (1 − exp(−80 / ${o.tau})) ≈ ${r(o.at80)} V.`,
      );
    case 'signals':
      return steps(
        `RC = ${a * b} μs, so cutoff = 1,000,000 / (2π × ${a * b}) ≈ ${r(o.fc)} Hz.`,
        'At frequency f, gain = 1 / √(1 + (f / cutoff)²).',
        `At 100 Hz, gain ≈ ${r(o.lo)}. At 1,000 Hz, gain ≈ ${r(o.hi)}.`,
      );
    case 'control':
      return (
        steps(
          `Correction = ${a / 100} × (10 − position). Add it to the current position to get the next one.`,
        ) +
        table(
          ['Step', 'Position', 'Error'],
          o.map((x, i) => [i, r(x), r(10 - x)]),
        )
      );
  }
  return '';
}
function meterValue(id, i, n) {
  return i === 0 && ['ml', 'control'].includes(id) ? String(n / 100) : n + missions[id].controls[i][5];
}
