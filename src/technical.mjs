const controlSpec = (label, min, max, initial, unit = '', step = 1) => [
  label,
  min,
  max,
  initial,
  step,
  unit,
];
const spec = (name, skill, type, controls, hint, tasks, model) => ({
  name,
  skill,
  type,
  controls,
  hint,
  tasks,
  model,
});
export const technical = {
  reasoning: spec(
    'Find the cheapest path',
    'paths',
    'Graph search',
    [controlSpec('First fork', 0, 1, 0), controlSpec('Second fork', 0, 1, 0)],
    'Each fork chooses the upper (0) or lower (1) node. Add three edge weights for each possible route. A cheap first edge can lead to an expensive ending.',
    [
      'Reach G for a total cost of 5.',
      'Find the minimum after the route costs change. Spend 6.',
      'Get through the final network with cost 4.',
    ],
    'Four candidate paths · positive edge costs',
  ),
  data: spec(
    'Set a decision threshold',
    'threshold',
    'Classification',
    [controlSpec('Flag scores at or above', 5, 95, 95, '%', 5)],
    'Each dot is one labeled case. A blue circle means a real match. A square means a different case. Every dot at or to the right of the cutoff is flagged. Moving left finds more cases and can also add false alarms.',
    [
      'Find all five real matches. Allow at most three false alarms.',
      'Reach 100% precision while catching at least three real matches.',
      'Flag exactly five cases with 80% precision and 80% recall.',
    ],
    'Ten fixed validation cases · inclusive cutoff',
  ),
  ml: spec(
    'Train a model',
    'descent',
    'Linear regression',
    [controlSpec('Learning rate × 100', 1, 52, 4), controlSpec('Training steps', 0, 40, 2)],
    'MSE is the mean of the squared prediction errors. Every change retrains a line from zero on five examples. Each step subtracts the full training gradient times the learning rate. Watch the gold squares. These two examples are held out and never used to compute the gradient.',
    [
      'Fit an increasing line. Reduce validation MSE below 0.01.',
      'Fit a decreasing trend. Get validation MSE below 0.01 in at most 8 updates.',
      'Fit a third dataset with a learning rate no greater than 0.15. Bring validation MSE below 0.001.',
    ],
    'Full-batch gradient descent · 5 train / 2 validation',
  ),
  neural: spec(
    'Wire a tiny network',
    'xor',
    'Neural networks',
    [
      controlSpec('Weight from OR', -2, 2, 0),
      controlSpec('Weight from AND', -2, 2, 0),
      controlSpec('Output bias', -2, 2, 0),
    ],
    'The hidden layer computes OR and AND. Multiply each hidden bit by its weight, add the bias and output 1 when the result is at least 1. For XOR, cancel the OR signal when both inputs are active.',
    [
      'Make the output match OR for all four inputs.',
      'Build XOR. Exactly one input must be active.',
      'Produce NAND. Output zero only when both inputs are one.',
    ],
    'Two fixed threshold units · one adjustable output unit',
  ),
  language: spec(
    'Direct the attention',
    'attention',
    'Language models',
    [controlSpec('Query x', -3, 3, 0), controlSpec('Query y', -3, 3, 0)],
    'The keys are A (1, 0), B (0, 1) and C (−1, −1). Compare the query with each key using a dot product, divide by √2, then apply softmax. The display shows attention weights, not factual confidence.',
    [
      'Give A at least 75% of the attention.',
      'Give B at least 75% while keeping C below 10%.',
      'Give C at least 95% with equal attention on A and B.',
    ],
    'One head · three keys · two dimensions',
  ),
  agents: {
    name: 'Orchestrate a workflow',
    skill: 'review',
    type: 'Agent systems',
    model: 'Sequencing exercise · no external actions',
    hint: 'Start by checking inputs. A lookup must precede grounded drafting. Approval applies to the exact draft, and checking the result comes after execution.',
    tasks: [
      'Order a grounded answer from lookup to evidence check.',
      'Design a draft-first workflow that requires approval before release.',
      'A request timed out. Investigate before deciding whether to retry.',
    ],
    words: [
      [
        'Validate the question',
        'Retrieve passages',
        'Write a supported draft',
        'Check each claim against the passages',
      ],
      [
        'Check the request',
        'Prepare the exact draft',
        'Get approval of the draft',
        'Release the approved version',
        'Verify the result',
      ],
      [
        'Read the original request ID',
        'Look up its current status',
        'Confirm it was never applied',
        'Retry once with that ID',
        'Verify the latest status',
      ],
    ],
  },
  circuits: spec(
    'Balance a DC load',
    'ohm',
    'Circuit simulator',
    [
      controlSpec('Supply voltage', 1, 12, 5, ' V'),
      controlSpec('Resistance', 100, 2000, 700, ' Ω', 100),
    ],
    'Current in mA equals 1,000 × volts ÷ ohms. Multiply the voltage by that current for power in mW. If current is right but power is wrong, change voltage and resistance together.',
    [
      'Draw 10 mA while dissipating 60 mW.',
      'Draw 5 mA from a 9 V source.',
      'Produce 120 mW at exactly 20 mA.',
    ],
    'Ideal DC source · one resistive load',
  ),
  networks: spec(
    'Design a voltage divider',
    'divider',
    'Circuit analysis',
    [
      controlSpec('Upper resistor R1', 1, 12, 2, ' kΩ'),
      controlSpec('Lower resistor R2', 1, 12, 5, ' kΩ'),
    ],
    'The same current flows through both resistors. Divide 12 V by the total resistance in kΩ for milliamperes. Multiply by R2 to get the voltage at the tap.',
    [
      'Make a 4 V output at 2 mA.',
      'Make an 8 V output while drawing only 1 mA.',
      'Create a 3 V reference at 1.5 mA.',
    ],
    '12 V ideal source · unloaded output',
  ),
  electronics: spec(
    'Charge a capacitor',
    'timeconstant',
    'Transient response',
    [controlSpec('Resistance', 1, 20, 3, ' kΩ'), controlSpec('Capacitance', 1, 20, 2, ' μF')],
    'The time constant in milliseconds is the product of kΩ and μF. Charging from zero gives V(t) = 5 × (1 − exp(−t ÷ τ)). Initial current depends only on the source and resistance.',
    [
      'Set the time constant to 20 ms with an initial current of 1 mA.',
      'Reach 63.2% of the final voltage at 50 ms with a 10 kΩ resistor.',
      'Reach about 4.32 V at 80 ms with a 5 μF capacitor.',
    ],
    '5 V step · ideal unloaded RC',
  ),
  signals: spec(
    'Tune a low-pass filter',
    'lowpass',
    'Frequency response',
    [controlSpec('Resistance', 1, 20, 3, ' kΩ'), controlSpec('Capacitance', 10, 1000, 30, ' nF', 10)],
    'Cutoff in Hz is 1,000,000 ÷ (2π × R in kΩ × C in nF). Increasing either component moves the cutoff left. The voltage ratio at cutoff is about 0.707.',
    [
      'Place the cutoff between 158 and 160 Hz.',
      'Place the cutoff between 790 and 800 Hz using 100 nF.',
      'Keep at least 94% amplitude at 100 Hz but less than 31% at 1 kHz.',
    ],
    'Ideal RC model · voltage gain on a logarithmic frequency axis',
  ),
  digital: spec(
    'Build a logic gate',
    'exclusive',
    'Digital logic',
    [
      controlSpec('Base operation · 0 AND, 1 OR, 2 XOR', 0, 2, 0),
      controlSpec('Invert output · 0 off, 1 on', 0, 1, 0),
    ],
    'First compute the base gate on every input pair. Inversion then swaps each 0 and 1. Match all four rows of the target truth table.',
    [
      'Make a difference detector that lights for opposite inputs.',
      'Create an equality detector.',
      'Output a 1 only when both inputs are zero.',
    ],
    'Two digital inputs · four possible combinations',
  ),
  control: spec(
    'Settle a virtual rover',
    'stability',
    'Feedback control',
    [controlSpec('Proportional gain × 100', 5, 200, 20, '', 5)],
    'Start at zero with the target at ten. At each step, add gain times the remaining error. A gain above one crosses the target. Gains closer to two make the oscillation fade more slowly.',
    [
      'Get within 0.1 of the target after six updates without crossing it.',
      'Overshoot on step one by 4 to 6 units. Settle within 0.1 by step eight.',
      'Reach the target in exactly one step and stay there.',
    ],
    'Discrete ideal position model · no delay or saturation',
  ),
};
export const technicalIDs = Object.keys(technical);
export const techRound = (x, n = 2) => Number(x.toFixed(n));
export const cases = [
  [10, 0],
  [15, 0],
  [20, 1],
  [25, 0],
  [35, 0],
  [45, 1],
  [55, 0],
  [65, 1],
  [80, 1],
  [90, 1],
];
export function trainLine(level, rate, steps) {
  const [m, c] = [
    [2, 1],
    [-1, 2],
    [1.5, -1],
  ][level];
  const rows = (xs) => xs.map((x) => [x, m * x + c]),
    train = rows([-2, -1, 0, 1, 2]),
    hold = rows([-1.5, 1.5]);
  let weight = 0,
    bias = 0;
  const predict = (x) => x * weight + bias;
  const loss = (set) => set.reduce((s, [x, y]) => s + (predict(x) - y) ** 2, 0) / set.length;
  const history = [loss(train)];
  for (let i = 0; i < steps; i++) {
    let dw = 0,
      db = 0;
    for (const [x, y] of train) {
      const error = predict(x) - y;
      dw += 2 * error * x;
      db += 2 * error;
    }
    weight -= (rate * dw) / train.length;
    bias -= (rate * db) / train.length;
    history.push(loss(train));
  }
  return { train, hold, weight, bias, history, training: loss(train), validation: loss(hold) };
}
export const gateTable = [
  [0, 0],
  [0, 1],
  [1, 0],
  [1, 1],
];
export function techMeasure(id, l, v) {
  const [a, b, c] = v,
    r = techRound;
  let output, ok, advice, summary;
  switch (id) {
    case 'reasoning': {
      const edges = [
        [1, 2, 7, 5, 2, 4, 1, 3],
        [4, 2, 3, 1, 3, 6, 2, 1],
        [2, 3, 4, 1, 6, 2, 3, 1],
      ][l];
      const cost = edges[a] + edges[2 + 2 * a + b] + edges[6 + b];
      output = { edges, cost };
      ok = cost === [5, 6, 4][l];
      summary = 'Path cost ' + cost;
      advice = 'Compare both second edges before fixing the first fork.';
      break;
    }
    case 'data': {
      const predicted = cases.filter(([s]) => s >= a),
        tp = predicted.filter((x) => x[1]).length,
        fp = predicted.length - tp,
        fn = 5 - tp;
      const precision = predicted.length ? tp / predicted.length : 0,
        recall = tp / 5;
      output = { tp, fp, fn, precision, recall };
      ok = [tp === 5 && fp <= 3, precision === 1 && tp >= 3, tp === 4 && fp === 1][l];
      summary = `Precision ${predicted.length ? r(precision * 100, 1) + '%' : '—'} · Recall ${recall * 100}%`;
      advice =
        tp < [5, 3, 4][l]
          ? 'Lower the threshold to recover more real matches.'
          : 'Increase the threshold to remove false alarms.';
      break;
    }
    case 'ml': {
      const d = trainLine(l, a / 100, b);
      output = d;
      ok = d.validation < [0.01, 0.01, 0.001][l] && (l !== 1 || b <= 8) && (l !== 2 || a <= 15);
      summary = `Rate ${a / 100} · Train MSE ${Number(d.training.toPrecision(4))} · Validation MSE ${Number(d.validation.toPrecision(4))}`;
      advice =
        l === 1 && b > 8
          ? 'Use at most eight updates and tune the step size.'
          : l === 2 && a > 15
            ? 'Reduce the rate to 0.15 or less.'
            : a >= 45
              ? 'That step can cause overshoot. Try a smaller rate.'
              : 'Increase the number of updates or try a slightly larger learning rate.';
      break;
    }
    case 'neural':
    case 'digital': {
      const actual = gateTable.map(([x, y]) =>
        id === 'neural' ? Number(a * (x | y) + b * (x & y) + c >= 1) : [x & y, x | y, x ^ y][a] ^ b,
      );
      const goal = (
        id === 'neural'
          ? [
              [0, 1, 1, 1],
              [0, 1, 1, 0],
              [1, 1, 1, 0],
            ]
          : [
              [0, 1, 1, 0],
              [1, 0, 0, 1],
              [1, 0, 0, 0],
            ]
      )[l];
      const index = actual.findIndex((n, i) => n !== goal[i]);
      output = { actual, goal };
      ok = index === -1;
      summary = `${actual.filter((n, i) => n === goal[i]).length} / 4 rows match`;
      advice = ok
        ? ''
        : `At inputs ${gateTable[index].join(', ')}, you need ${goal[index]} instead of ${actual[index]}. ${id === 'neural' ? 'Trace the weighted sum.' : 'Compare the base gate with its inverse.'}`;
      break;
    }
    case 'language': {
      const e = [a, b, -a - b].map((x) => Math.exp(x / Math.sqrt(2))),
        s = e.reduce((x, y) => x + y, 0),
        p = e.map((x) => x / s);
      output = p;
      ok = [p[0] >= 0.75, p[1] >= 0.75 && p[2] < 0.1, p[2] >= 0.95 && a === b][l];
      summary = p.map((x, i) => 'ABC'[i] + ' ' + r(100 * x, 1) + '%').join(' · ');
      advice = [
        'Increase x relative to y.',
        'Increase y and keep x near zero.',
        'Try equal negative query components.',
      ][l];
      break;
    }
    case 'circuits': {
      const current = (1000 * a) / b,
        power = a * current;
      output = { current, power };
      ok = [current === 10 && power === 60, current === 5 && a === 9, current === 20 && power === 120][
        l
      ];
      summary = `${r(current)} mA · ${r(power)} mW`;
      advice =
        'Divide the requested power in mW by the current in mA to find the voltage. Then adjust resistance.';
      if (l === 1) advice = 'Set the source to 9 V. Raise resistance if the current is too large.';
      break;
    }
    case 'networks': {
      const current = 12 / (a + b),
        voltage = current * b;
      output = { current, voltage };
      ok = current === [2, 1, 1.5][l] && voltage === [4, 8, 3][l];
      summary = `${r(voltage)} V out · ${r(current)} mA`;
      advice =
        current !== [2, 1, 1.5][l]
          ? 'Set total resistance first. Divide 12 by the desired current in mA.'
          : 'Keep the total resistance unchanged and shift the ratio.';
      break;
    }
    case 'electronics': {
      const tau = a * b,
        initial = 5 / a,
        at80 = 5 * (1 - Math.exp(-80 / tau));
      output = { tau, initial, at80 };
      ok = [tau === 20 && a === 5, tau === 50 && a === 10, tau === 40 && b === 5][l];
      summary = `τ ${tau} ms · Initial ${r(initial)} mA · At 80 ms ${r(at80)} V`;
      advice = [
        'Choose R using 5 V divided by 1 mA. Then tune C.',
        'One time constant gives 63.2%. Set R before solving for C.',
        'About 86.5% of 5 V takes two time constants.',
      ][l];
      break;
    }
    case 'signals': {
      const fc = 1e6 / (2 * Math.PI * a * b),
        gain = (f) => 1 / Math.sqrt(1 + (f / fc) ** 2),
        lo = gain(100),
        hi = gain(1000);
      output = { fc, lo, hi };
      ok = [fc >= 158 && fc <= 160, b === 100 && fc >= 790 && fc <= 800, lo >= 0.94 && hi < 0.31][l];
      summary = `${r(fc, 1)} Hz · 100 Hz: ${r(lo * 100, 1)}% · 1 kHz: ${r(hi * 100, 1)}%`;
      advice =
        l === 1 && b !== 100
          ? 'Set C to 100 nF first.'
          : fc > [159, 796, 310][l]
            ? 'Increase the RC product to reduce cutoff.'
            : 'Reduce the RC product to raise cutoff.';
      break;
    }
    case 'control': {
      const xs = [0];
      for (let i = 0; i < 12; i++) xs.push(xs.at(-1) + (a / 100) * (10 - xs.at(-1)));
      output = xs;
      ok = [
        xs[6] >= 9.9 && a <= 100,
        xs[1] >= 14 && xs[1] <= 16 && Math.abs(10 - xs[8]) <= 0.1,
        a === 100,
      ][l];
      summary = `Gain ${a / 100} · Step 1: ${r(xs[1])} · Step 6: ${r(xs[6], 3)} · Step 8: ${r(xs[8], 3)}`;
      advice = [
        'Choose a gain closer to one without exceeding it.',
        'First aim for a position of 15, then check the oscillation.',
        'How much of the original error should be corrected at once?',
      ][l];
      break;
    }
    default:
      throw Error('Unknown simulation');
  }
  return { ok, output, summary, advice: ok ? 'All requirements met.' : advice };
}
