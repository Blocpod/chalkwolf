function netDiagram(cfg, d) {
  const { width } = cfg;
  const y = (i) => 150 + (i - (width - 1) / 2) * 43;
  const link = (x, y, u, v, w) =>
    `<path d="M${x} ${y}L${u} ${v}" stroke="${w < 0 ? '#ffac70' : '#75e8dc'}" stroke-width="${Math.min(8, 1 + Math.abs(w) * 1.5)}" opacity=".82"><title>Weight ${w.toFixed(3)}</title></path>`;
  const node = (x, y, label) =>
    `<circle cx="${x}" cy="${y}" r="17" stroke="#dde8ff" stroke-width="1.3" fill="#192f4b"/><text x="${x}" y="${y + 5}" text-anchor="middle" fill="#fff" font-size="14">${label}</text>`;
  const max = Math.max(1, ...d.history);
  const trace = d.history
    .map(
      (loss, i) =>
        `${i ? 'L' : 'M'}${(42 + (i * 456) / (cfg.epochs || 1)).toFixed(2)} ${(439 - (90 * loss) / max).toFixed(2)}`,
    )
    .join(' ');
  return `<svg viewBox="0 0 540 480" class="canvas" role="img" aria-label="${width} hidden units. Loss changed from ${d.history[0].toFixed(4)} to ${d.history.at(-1).toFixed(4)} in ${cfg.epochs} updates."><rect width="540" height="480" rx="20" fill="#0d1930"/>
 ${d.hidden.map(([a, b], i) => link(73, 95, 270, y(i), a) + link(73, 205, 270, y(i), b) + link(270, y(i), 464, 150, d.weights[i])).join('')}
 ${!width ? link(73, 95, 464, 150, d.weights[0]) + link(73, 205, 464, 150, d.weights[1]) : ''}
 ${node(73, 95, 'A') + node(73, 205, 'B') + node(464, 150, 'ŷ') + d.hidden.map((_, i) => node(270, y(i), i + 1)).join('')}
 <g fill="#e0eaff" font-size="16"><text x="42" y="305" fill="#75e8dc">+ Positive</text><text x="498" text-anchor="end" y="305" fill="#ffac70">− Negative</text>
 <text x="42" y="338">Loss</text><text x="498" y="338" text-anchor="end">${d.history.at(-1).toFixed(5)}</text><text x="42" y="461">Start</text><text x="498" y="461" text-anchor="end">Epoch ${cfg.epochs}</text></g>
 <path d="M42 349V439H498" fill="none" stroke="#425475"/><path d="${trace}" fill="none" stroke="#7be7ea" stroke-width="3"/><circle cx="${cfg.epochs ? 498 : 42}" cy="${439 - (90 * d.history.at(-1)) / max}" r="5" fill="#ffcb86"/></svg>`;
}
function networkPage() {
  const c = db.net,
    d = trainNet(c);
  const opts = (title, key, choices, labels = choices) =>
    `<div class="stack"><b>${title}</b><div class="actions">${choices.map((x, i) => btn(labels[i], key + ':' + x, 'chip ' + (c[key] === x ? 'active' : ''), 'aria-pressed="' + (c[key] === x) + '"')).join('')}</div></div>`;
  return `<section class="campus stack title"><div class="row">${btn('← All labs', 'Labs', 'link')}${btn('Classifier lab ' + icon('arrow'), 'Vision', 'link')}</div><h2>Neural playground</h2><p class="leadin">Can a model learn XOR? Try 500 updates with no hidden layer. Switch to four hidden units and run the same experiment.</p>
 <div class="fieldSplit"><div class="stack">${netDiagram(c, d)}<p>Thicker connections have larger absolute weights. Blue-green increases a unit’s input for a positive signal. Orange decreases it. Bias terms are omitted from the drawing.</p>
 <details class="panel"><summary>How training changes the network</summary><p>A hidden unit applies tanh to a weighted sum plus bias. The output uses a sigmoid. Each epoch evaluates all four input pairs, computes average binary cross-entropy loss and updates every weight and bias by backpropagation.</p><p>With no hidden units, one line must separate the classes. Opposite corners in XOR share a label, so a straight line cannot separate them. Hidden units can create bends in the boundary.</p>
 <p>The table scores the four training examples. It demonstrates fitting a truth table. It cannot measure performance on new data.</p>${btn('Neural networks course', 'pick:neural', 'link')}</details></div>
 <div class="panel stack">${opts('Target', 'gate', [0, 1, 2], gates) + opts('Hidden units', 'width', [0, 2, 4, 6], ['None', 2, 4, 6]) + opts('Learning rate', 'rate', [0.03, 0.3, 1, 3])}
 <small>Changing an option restarts from fixed initial weights.</small>
 <div class="actions">${[1, 50, 500].map((n) => btn('+' + n, 'epochs:' + n, n === 500 ? 'primary' : 'secondary', c.epochs === 3000 ? 'disabled' : '')).join('')}${btn('Reset', 'epochs:0', 'link')}</div>
 <div role="status"><b>${d.correct} / 4 correct · ${c.epochs} of 3,000 epochs</b></div>
 <table class="numbers"><thead><tr><th>A, B</th><th>Target</th><th>P(1)</th><th>Class</th></tr></thead><tbody>${d.results.map((r) => `<tr><td>${r.x}, ${r.y}</td><td>${r.target}</td><td>${r.prob.toFixed(4)}</td><td>${Number(r.prob >= 0.5)} ${r.target === Number(r.prob >= 0.5) ? '✓' : '×'}</td></tr>`).join('')}</tbody></table>
 <small>Class 1 starts at 0.5 before rounding.</small>
 ${db.netSaved ? `<div class="info">Last save · ${gates[db.netSaved.gate]} · ${db.netSaved.width} hidden · ${db.netSaved.epochs} epochs · ${trainNet(db.netSaved).correct}/4 ${btn('Load', 'loadNet', 'link')}</div>` : ''}
 ${btn(db.netSaved ? 'Replace saved network' : 'Save network to portfolio', 'saveNet')}</div></div></section>`;
}
function netAction(a, id) {
  if (a === 'Network' || a === 'loadNet') {
    if (a === 'loadNet') db.net = structuredClone(db.netSaved);
    db.net ??= initialNet();
    save();
    show('Network');
    return true;
  }
  if (page !== 'Network') return false;
  if (a === 'saveNet') {
    db.netSaved = structuredClone(db.net);
    toast('Network saved');
  } else if (a === 'epochs') db.net.epochs = +id ? Math.min(3000, db.net.epochs + Number(id)) : 0;
  else if (['gate', 'width', 'rate'].includes(a)) {
    if (db.net[a] !== Number(id)) {
      db.net[a] = Number(id);
      db.net.epochs = 0;
    }
  } else return false;
  save();
  show('Network', false);
  return true;
}
