export const gates = ['XOR', 'AND', 'OR'];
export const initialNet = () => ({ gate: 0, width: 4, rate: 0.3, epochs: 0 });
export function checkNet(cfg) {
  if (cfg === undefined) return;
  if (
    !cfg ||
    Array.isArray(cfg) ||
    ![0, 1, 2].includes(cfg.gate) ||
    ![0, 2, 4, 6].includes(cfg.width) ||
    ![0.03, 0.3, 1, 3].includes(cfg.rate) ||
    !Number.isInteger(cfg.epochs) ||
    cfg.epochs < 0 ||
    cfg.epochs > 3000
  )
    throw Error('Bad network configuration');
}
export function trainNet(cfg) {
  checkNet(cfg);
  const { gate, width, rate, epochs } = cfg;
  const rows = [
    [0, 0],
    [0, 1],
    [1, 0],
    [1, 1],
  ].map(([x, y]) => ({ x, y, target: [x ^ y, x & y, x | y][gate] }));
  const hidden = Array.from({ length: width }, (_, i) => [
    0.8 * Math.sin(4 * i + 1),
    0.9 * Math.cos(7 * i + 2),
    0.3 * Math.sin(3 * i + 7),
  ]);
  const weights = Array.from({ length: width || 2 }, (_, i) => 0.7 * Math.cos(i * 5 + 3));
  let bias = 0.1;
  const history = [];
  function forward(x, y) {
    const values = width ? hidden.map(([a, b, c]) => Math.tanh(a * x + b * y + c)) : [x, y];
    const z = values.reduce((n, t, i) => n + t * weights[i], bias);
    const prob = 1 / (1 + Math.exp(-z));
    return { values, prob, z };
  }
  for (let n = 0; n <= epochs; n++) {
    const dh = hidden.map(() => [0, 0, 0]),
      dw = weights.map(() => 0);
    let loss = 0,
      db = 0;
    for (const { x, y, target } of rows) {
      const { values, prob, z } = forward(x, y);
      loss += (Math.max(z, 0) - z * target + Math.log1p(Math.exp(-Math.abs(z)))) / 4;
      const dz = (prob - target) / 4;
      db += dz;
      for (let i = 0; i < values.length; i++) {
        dw[i] += values[i] * dz;
        if (width) {
          const delta = dz * weights[i] * (1 - values[i] ** 2);
          dh[i][0] += delta * x;
          dh[i][1] += delta * y;
          dh[i][2] += delta;
        }
      }
    }
    history.push(loss);
    if (n === epochs) break;
    bias -= rate * db;
    dw.forEach((d, i) => (weights[i] -= rate * d));
    dh.forEach((row, i) => row.forEach((d, j) => (hidden[i][j] -= rate * d)));
  }
  const results = rows.map((r) => ({ ...r, prob: forward(r.x, r.y).prob }));
  return {
    results,
    history,
    hidden,
    weights,
    bias,
    correct: results.filter((r) => Number(r.prob >= 0.5) === r.target).length,
  };
}
