// Original learning problems. a and b are always explicitly given. Quantities use the units printed in each brief.
const q = (title, unit, ask, hint, math, calc, A = 2, B = 2, da = 1, db = 1) => ({
  title,
  unit,
  ask,
  hint,
  math,
  calc,
  A,
  B,
  da,
  db,
});
const design = (x, y, explain, measure, target, limit, run) => ({
  x,
  y,
  explain,
  measure,
  target,
  limit,
  run,
});
const course = (name, area, brief, links, steps, project) => ({
  name,
  area,
  brief,
  links,
  steps,
  project,
});
const mul = (a, b) => a * b,
  div = (a, b) => a / b,
  sub = (a, b) => a - b,
  pct = (a, b) => (a * b) / 100,
  add = (a, b) => a + b;
export const fields = [
  course(
    'Moon base',
    'Space',
    'Keep a lunar science station running through a dark shift.',
    'space circuits algebra',
    [
      q(
        'Plan the payload',
        'kg',
        'A lander carries {a} cases of {b} kg each. What is their combined mass?',
        'Each additional case adds the same mass.',
        '{a} × {b}',
        mul,
      ),
      q(
        'Map the site',
        'm²',
        'A square pad is {a} m on each side. A shed occupies {b} m² inside it. Find the open area.',
        'Square the side before removing the footprint.',
        '{a}² − {b}',
        (a, b) => a * a - b,
        5,
      ),
      q(
        'Budget energy',
        'Wh',
        'A radio draws {a} W for {b} minutes. How much energy does it use?',
        'A watt-hour is one watt for one hour. Convert minutes first.',
        '{a} × {b} ÷ 60',
        (a, b) => (a * b) / 60,
        12,
        10,
        6,
        5,
      ),
      q(
        'Allow for losses',
        'Wh',
        'Of {a} Wh stored, {b}% is lost. What remains?',
        'Apply the percentage that survives.',
        '{a} × (1 − {b}/100)',
        (a, b) => a - pct(a, b),
        200,
        5,
        20,
        2,
      ),
      q(
        'Check a downlink',
        'min',
        'A camera made {a} MB of data. An ideal link transfers {b} MB per minute. How long does it take?',
        'Each minute transfers one chunk. Divide the total by chunk size.',
        '{a} ÷ {b}',
        div,
        60,
        3,
        12,
      ),
      q(
        'Schedule the sensors',
        's',
        'A repeating cycle lasts {a} s. The sensors are asleep for {b}% of it. Find active time.',
        'Only the awake share consumes sensing time.',
        '{a} × (100 − {b}) ÷ 100',
        (a, b) => (a * (100 - b)) / 100,
        30,
        10,
        5,
        5,
      ),
    ],
    design(
      'Sensor banks',
      'Active hours',
      'Each bank records 4 samples per hour. Starting each bank costs 5 Wh. Each active bank then uses 2 Wh per hour.',
      ['Samples', 'Energy (Wh)'],
      120,
      80,
      (x, y) => [4 * x * y, 5 * x + 2 * x * y],
    ),
  ),
  course(
    'Teach a machine',
    'AI & data',
    'Evaluate a camera that sorts parts and choose how much data to label.',
    'ml data neural',
    [
      q(
        'Reserve validation data',
        'images',
        'Set aside {b}% of {a} images for tuning. How many images is that?',
        'A validation split stays out of the weight updates. Multiply total count by the fraction.',
        '{a} × {b} ÷ 100',
        pct,
        200,
        10,
        100,
        2,
      ),
      q(
        'Count updates',
        'updates',
        'Train on {a} batches per epoch for {b} epochs. One update follows each batch. How many updates?',
        'An epoch visits all batches once.',
        '{a} × {b}',
        mul,
      ),
      q(
        'Measure precision',
        '%',
        'A model makes {a} correct flags and {b} false alarms. What percentage of flags are correct?',
        'The denominator includes every flag, including false alarms.',
        '100 × {a} ÷ ({a} + {b})',
        (a, b) => (100 * a) / (a + b),
        12,
      ),
      q(
        'Recover missed parts',
        '%',
        'The camera identifies {a} of {b} actual defects. What is recall as a percentage?',
        'Start from the true defect count, including those missed.',
        '100 × {a} ÷ {b}',
        (a, b) => (100 * a) / b,
        6,
        20,
      ),
      q(
        'Score the error',
        'squared units',
        'Two prediction errors are −{a} and +{b}. What is their mean squared error?',
        'Square both errors before averaging so signs cannot cancel.',
        '({a}² + {b}²) ÷ 2',
        (a, b) => (a * a + b * b) / 2,
      ),
      q(
        'Adjust a weight',
        'units',
        'Start at weight {a}. The gradient is {b}. Apply one descent step at rate 0.2. Find the new weight.',
        'Multiply the gradient by the learning rate and subtract the result.',
        '{a} − 0.2 × {b}',
        (a, b) => a - 0.2 * b,
      ),
    ],
    design(
      'Labelers',
      'Rounds',
      'A labeler checks 5 images per round. Training each labeler uses 4 minutes, plus 2 minutes per round per labeler. Count total person-minutes.',
      ['Checked images', 'Person-minutes'],
      180,
      90,
      (x, y) => [5 * x * y, x * (4 + 2 * y)],
    ),
  ),
  course(
    'Solar microgrid',
    'Energy',
    'Balance generation, battery losses and demand in a simulated island grid.',
    'circuits networks electronics',
    [
      q(
        'Read the array',
        'W',
        'Under a fixed load the simulated array delivers {a} V and {b} A. Find output power.',
        'Power is energy per unit time. Multiply volts by amperes.',
        '{a} × {b}',
        mul,
        12,
        2,
        2,
      ),
      q(
        'Track sunlight',
        'kWh',
        'An array gives {a} W for {b} equivalent sun hours. Find generation in kWh.',
        'Convert watt-hours to kilowatt-hours by dividing by a thousand.',
        '{a} × {b} ÷ 1000',
        (a, b) => (a * b) / 1000,
        400,
        1,
        100,
      ),
      q(
        'Find the conversion loss',
        'W',
        'A converter takes in {a} W and delivers {b}% of it. Find lost power.',
        'Loss is the fraction the output did not receive.',
        '{a} × (100 − {b}) ÷ 100',
        (a, b) => a - pct(a, b),
        500,
        80,
        50,
        2,
      ),
      q(
        'Supply the night',
        'h',
        'A virtual battery stores {a} Wh of usable energy. A load takes {b} W continuously. How long can it run?',
        'One hour at the stated power consumes the same numerical amount in Wh.',
        '{a} ÷ {b}',
        div,
        240,
        20,
        60,
        10,
      ),
      q(
        'Combine two branches',
        'Ω',
        'Two ideal resistors of {a} Ω and {b} Ω are in parallel. What is their equivalent resistance?',
        'The parallel equivalent should be below either individual resistance.',
        '{a} × {b} ÷ ({a} + {b})',
        (a, b) => (a * b) / (a + b),
        5,
        20,
      ),
      q(
        'Model a line loss',
        'W',
        'Simulated current is {a} A. Total line resistance is {b} milliohms. Find resistive loss.',
        'Convert milliohms to ohms, then multiply by current squared.',
        '{a}² × {b} ÷ 1000',
        (a, b) => (a * a * b) / 1000,
        3,
        10,
        1,
        5,
      ),
    ],
    design(
      'Solar tiles',
      'Storage units',
      'A tile supplies 6 Wh. A storage unit holds 9 Wh. The smaller total limits stored energy. Tiles cost 3 credits and storage units cost 5.',
      ['Stored Wh', 'Credits'],
      45,
      50,
      (x, y) => [Math.min(x * 6, y * 9), 3 * x + 5 * y],
    ),
  ),
  course(
    'Echoes below',
    'Signals',
    'Use sound to map a virtual seafloor and fit the survey into memory.',
    'signals motion geometry',
    [
      q(
        'Time an echo',
        'm',
        'A pulse returns in {a} milliseconds. Sound travels at {b} m/s. Estimate one-way depth.',
        'Convert milliseconds to seconds. Halve the round trip.',
        '{a} × {b} ÷ 2000',
        (a, b) => (a * b) / 2000,
        40,
        1450,
        10,
        10,
      ),
      q(
        'Find the wavelength',
        'm',
        'At {a} m/s and {b} Hz, what is the wavelength?',
        'A wave advances one wavelength per cycle.',
        '{a} ÷ {b}',
        div,
        1400,
        50,
        10,
        25,
      ),
      q(
        'Choose a sampling rate',
        'Hz',
        'The highest frequency is {a} Hz. Use {b} samples per cycle. What is the sample rate?',
        'The requested cycle count repeats each second.',
        '{a} × {b}',
        mul,
        100,
        3,
        50,
      ),
      q(
        'Store the samples',
        'bytes',
        'An instrument stores {a} samples of {b} bytes each on two channels, with that sample count on each channel. Total size?',
        'Compute one channel first, then double it.',
        '2 × {a} × {b}',
        (a, b) => 2 * a * b,
        50,
        1,
        50,
      ),
      q(
        'Space the soundings',
        'm',
        'At {a} m/s a boat records a depth every {b} seconds. How far apart are measurements?',
        'Spacing grows with both speed and time.',
        '{a} × {b}',
        mul,
      ),
      q(
        'Smooth readings',
        'm',
        'Depth estimates are {a}, {b} and 30 metres. Find their mean.',
        'Divide the total by the number of measurements.',
        '({a} + {b} + 30) ÷ 3',
        (a, b) => (a + b + 30) / 3,
        18,
        23,
      ),
    ],
    design(
      'Survey lines',
      'Pings per line',
      'Each ping maps one cell and uses 2 kB. Each line also needs a 4 kB header.',
      ['Mapped cells', 'Memory (kB)'],
      40,
      100,
      (x, y) => [x * y, x * (4 + 2 * y)],
    ),
  ),
  course(
    'Listen to the stars',
    'Signals',
    'Plan the timing and data flow of a radio observatory.',
    'space signals data',
    [
      q(
        'Find the period',
        'ms',
        'A toy signal completes {a} cycles in {b} ms. How many milliseconds per cycle?',
        'Period means time per cycle.',
        '{b} ÷ {a}',
        (a, b) => b / a,
        3,
        40,
        1,
        10,
      ),
      q(
        'Measure phase',
        'degrees',
        'A receiver delays a periodic signal by {a} ms. A cycle takes {b} ms. Find phase lag in degrees.',
        'A full cycle is 360 degrees. Use the fraction delayed.',
        '360 × {a} ÷ {b}',
        (a, b) => (360 * a) / b,
        1,
        20,
      ),
      q(
        'Pair the dishes',
        'pairs',
        'Two clusters contain {a} and {b} dishes. Pair every dish in the first with each in the second. How many cross-cluster pairs?',
        'Each first-cluster dish has the same number of partners.',
        '{a} × {b}',
        mul,
      ),
      q(
        'Share the sky',
        'degrees',
        'A scan covers {a} equal sectors of {b} degrees with no overlap. What angular span is covered?',
        'Add the width of every sector.',
        '{a} × {b}',
        mul,
      ),
      q(
        'Average the noise',
        'units',
        'Independent zero-mean noise has standard deviation {a}. Average {b} independent readings. What is the standard deviation of the mean?',
        'The variance divides by sample count. Take the square root for standard deviation.',
        '{a} ÷ √{b}',
        (a, b) => a / Math.sqrt(b),
        10,
        4,
        2,
        4,
      ),
      q(
        'Move the archive',
        's',
        'Transmit {a} MB over an ideal {b} megabit/s link. Find transfer time in seconds.',
        'A byte has eight bits. Use decimal units on both sides.',
        '8 × {a} ÷ {b}',
        (a, b) => (8 * a) / b,
        50,
        10,
        5,
        5,
      ),
    ],
    design(
      'Dishes',
      'Scan windows',
      'Every distinct pair of dishes produces one record per window. Powering each dish costs 3 credits and each window costs 2 more per dish.',
      ['Pair records', 'Credits'],
      100,
      100,
      (x, y) => [(x * (x - 1) * y) / 2, x * (3 + 2 * y)],
    ),
  ),
  course(
    'Rover autonomy',
    'Robotics',
    'Calibrate wheel travel, motion and feedback for a planetary rover.',
    'control digital motion',
    [
      q(
        'Read the wheels',
        'cm',
        'Each wheel revolution advances the rover {a} cm. It turns {b} revolutions. Find travel without slip.',
        'Every complete revolution adds one circumference.',
        '{a} × {b}',
        mul,
        16,
      ),
      q(
        'Decode an encoder',
        'degrees',
        'A wheel encoder has {a} ticks per turn. It advances {b} ticks. Find the angle rotated.',
        'A single tick covers 360 divided by ticks per turn.',
        '360 × {b} ÷ {a}',
        (a, b) => (360 * b) / a,
        24,
        2,
        8,
      ),
      q(
        'Check the speed',
        'm/s',
        'A rover travels {a} metres in {b} seconds. Find average speed.',
        'Divide path length by elapsed time.',
        '{a} ÷ {b}',
        div,
      ),
      q(
        'Calculate position error',
        'm',
        'Target position is {a} m. Measured position is {b} m. What is the signed error?',
        'An overshoot gives a negative error.',
        '{a} − {b}',
        sub,
      ),
      q(
        'Apply feedback',
        'm',
        'Position is {a} m, target {b} m. Move 40% of the signed error. What is the new position?',
        'First subtract position from target. Add the correction to the old position.',
        '{a} + 0.4 × ({b} − {a})',
        (a, b) => a + 0.4 * (b - a),
        2,
        16,
      ),
      q(
        'Predict a stop',
        'm',
        'A virtual robot moving at {a} m/s slows uniformly to rest over {b} s. How far does it travel during this interval?',
        'For constant deceleration the average speed is half the starting speed.',
        '{a} × {b} ÷ 2',
        (a, b) => (a * b) / 2,
      ),
    ],
    design(
      'Speed (m/s)',
      'Travel time (s)',
      'Distance is speed times time. A toy drive consumes speed squared plus 4 energy units each second.',
      ['Distance (m)', 'Energy units'],
      30,
      145,
      (x, y) => [x * y, (x * x + 4) * y],
    ),
  ),

  course(
    'Build an AI service',
    'AI & data',
    'Fit a language model into a memory budget and serve a busy queue.',
    'language agents neural',
    [
      q(
        'Count parameters',
        'parameters',
        'A dense layer maps {a} inputs to {b} outputs with one bias per output. How many parameters?',
        'Each output needs a weight for every input and one extra value.',
        '({a} + 1) × {b}',
        (a, b) => (a + 1) * b,
        16,
        4,
        8,
        2,
      ),
      q(
        'Estimate weight memory',
        'MB',
        'A model has {a} million weights stored at {b} bits each. Ignore overhead and use decimal MB. Find the size.',
        'Eight bits fit in a byte. Count bits before converting.',
        '{a} × {b} ÷ 8',
        (a, b) => (a * b) / 8,
        40,
        4,
        20,
        2,
      ),
      q(
        'Budget context',
        'tokens',
        'A shared {a}-token context holds a prompt of {b} tokens. Reserve 500 tokens for the reply. How many more tokens fit?',
        'Both the prompt and the reply occupy the same window.',
        '{a} − {b} − 500',
        (a, b) => a - b - 500,
        4000,
        500,
        500,
        250,
      ),
      q(
        'Compute attention scores',
        'scores',
        'Each of {a} query vectors is matched once against each of {b} keys. How many scores before masking?',
        'Imagine a table with a row per query and a column per key.',
        '{a} × {b}',
        mul,
        8,
        12,
        4,
        4,
      ),
      q(
        'Time generation',
        's',
        'Stream {a} tokens at {b} tokens per second after a fixed 2-second wait. What is total latency?',
        'Add the initial wait to the time spent streaming.',
        '2 + {a} ÷ {b}',
        (a, b) => 2 + a / b,
        80,
        10,
        20,
        5,
      ),
      q(
        'Size the queue',
        'batches',
        'A queue holds {a} requests. A batch can fit {b}. How many batches must run to finish them all?',
        'Count a partially filled last batch as a full run.',
        'Round up ({a} ÷ {b})',
        (a, b) => Math.ceil(a / b),
        41,
        4,
        7,
      ),
    ],
    design(
      'Workers',
      'Requests per batch',
      'Each worker runs a full batch in parallel. Each worker needs 4 GB plus 1 GB per request.',
      ['Requests per round', 'Memory (GB)'],
      40,
      60,
      (x, y) => [x * y, x * (4 + y)],
    ),
  ),
  course(
    'Glider flight',
    'Physics',
    'Predict an ideal glider’s range and account for a headwind.',
    'motion geometry algebra',
    [
      q(
        'Estimate still-air range',
        'm',
        'An ideal glider covers {a} horizontal metres per metre lost. It loses {b} m. What horizontal distance does it cover?',
        'The glide ratio is horizontal distance divided by height lost.',
        '{a} × {b}',
        mul,
        8,
        20,
        2,
        10,
      ),
      q(
        'Account for wind',
        'm/s',
        'Simulated airspeed is {a} m/s along the course. A headwind opposes it at {b} m/s. Find ground speed.',
        'The headwind points opposite the direction of travel.',
        '{a} − {b}',
        sub,
        18,
      ),
      q(
        'Compute sink time',
        's',
        'With {a} m available and descent at {b} m/s, how long until that height is lost?',
        'The height lost each second is the sink rate.',
        '{a} ÷ {b}',
        div,
        120,
        1,
        30,
      ),
      q(
        'Resolve displacement',
        'm',
        'A virtual glider moves {a} m east and {b} m north. Find straight-line displacement magnitude.',
        'Perpendicular movements form the legs of a right triangle.',
        '√({a}² + {b}²)',
        (a, b) => Math.hypot(a, b),
        30,
        40,
        10,
        10,
      ),
      q(
        'Read a force diagram',
        'N',
        'A toy glider experiences {a} N upward and {b} N downward. With up positive, find the signed vertical force.',
        'Opposite forces have opposite signs.',
        '{a} − {b}',
        sub,
        10,
        12,
      ),
      q(
        'Compare motion energy',
        'J',
        'A model of mass {a} kg travels at {b} m/s. What is its kinetic energy?',
        'Square the speed but keep mass linear.',
        '0.5 × {a} × {b}²',
        (a, b) => (a * b * b) / 2,
      ),
    ],
    design(
      'Speed index',
      'Time blocks',
      'A steady headwind removes 1 distance unit per block. Each block spends 2 altitude units plus one tenth of the speed index squared.',
      ['Distance', 'Height lost'],
      40,
      53,
      (x, y) => [(x - 1) * y, (2 + (x * x) / 10) * y],
    ),
  ),
  course(
    'Camera science',
    'Creative tech',
    'Balance exposure, image resolution and storage for a field documentary.',
    'color geometry signals',
    [
      q(
        'Count pixels',
        'MP',
        'A frame is {a} pixels wide and {b} pixels high. How many decimal megapixels?',
        'Multiply dimensions and divide by one million.',
        '{a} × {b} ÷ 1,000,000',
        (a, b) => (a * b) / 1e6,
        1600,
        1000,
        200,
        100,
      ),
      q(
        'Scale a print',
        'cm',
        'A print is {a} cm wide at an aspect ratio of {b} to 3. How tall is it?',
        'One ratio unit is the width divided by the first number.',
        '3 × {a} ÷ {b}',
        (a, b) => (3 * a) / b,
        20,
        4,
        5,
      ),
      q(
        'Freeze a moving subject',
        'pixels',
        'The image moves at {a} pixels per second. Exposure lasts {b} milliseconds. How far does the image move?',
        'Convert milliseconds to seconds. A longer exposure records more movement.',
        '{a} × {b} ÷ 1000',
        (a, b) => (a * b) / 1000,
        200,
        1,
        50,
      ),
      q(
        'Read the aperture',
        'f-number',
        'A lens has a focal length of {a} mm and entrance pupil diameter of {b} mm. What is its f-number?',
        'Divide focal length by the diameter of the entrance pupil.',
        '{a} ÷ {b}',
        div,
        40,
        5,
        5,
      ),
      q(
        'Build a time-lapse',
        's',
        'Play {a} distinct frames once each at {b} fps. Find clip duration.',
        'Frame count divided by frames per second leaves seconds.',
        '{a} ÷ {b}',
        div,
        240,
        20,
        30,
      ),
      q(
        'Pack a recording',
        'MB',
        'A stream runs at {a} megabits per second for {b} seconds. How many decimal megabytes, ignoring overhead?',
        'Multiply by duration, then convert bits to bytes.',
        '{a} × {b} ÷ 8',
        (a, b) => (a * b) / 8,
        20,
        10,
        5,
        5,
      ),
    ],
    design(
      'Clips',
      'Seconds per clip',
      'Every second gives 24 frames and uses 3 MB. Each clip needs an additional 8 MB header.',
      ['Frames', 'Storage (MB)'],
      960,
      155,
      (x, y) => [24 * x * y, x * (8 + 3 * y)],
    ),
  ),
  course(
    'Bridge the bay',
    'Structures',
    'Explore scale drawings, repeating spans and quantities in a tabletop model.',
    'geometry algebra motion',
    [
      q(
        'Convert scale',
        'm',
        'A drawn {a} cm represents a model at scale 1 to {b}. What length in metres does the drawing represent?',
        'Scale up in centimetres, then divide by 100.',
        '{a} × {b} ÷ 100',
        (a, b) => (a * b) / 100,
        3,
        100,
        1,
        50,
      ),
      q(
        'Repeat a span',
        'cm',
        'There are {a} equal sections of length {b} cm laid end to end. What is the total length?',
        'Repeated identical lengths multiply.',
        '{a} × {b}',
        mul,
      ),
      q(
        'Count model supports',
        'supports',
        'Each of {a} separate model bridges has {b} spans. Adjacent spans share a support and both ends need one. Count all supports.',
        'Draw two spans. They need three supports.',
        '{a} × ({b} + 1)',
        (a, b) => a * (b + 1),
      ),
      q(
        'Draw a diagonal',
        'cm',
        'One rectangular panel measures {a} cm by {b} cm. How long is its diagonal?',
        'The squared diagonal equals the sum of squared sides.',
        '√({a}² + {b}²)',
        (a, b) => Math.hypot(a, b),
      ),
      q(
        'Balance a lever',
        'N',
        'A downward force of {a} N acts {b} cm left of the pivot. Find the balancing downward force 10 cm right of it.',
        'Equal moments balance. Multiply force by its perpendicular arm.',
        '{a} × {b} ÷ 10',
        (a, b) => (a * b) / 10,
      ),
      q(
        'Coat the deck',
        'cm²',
        'A model deck measures {a} cm by {b} cm. Leave 15% uncovered. Find the area to coat.',
        'After removing 15%, 85% remains.',
        '0.85 × {a} × {b}',
        (a, b) => 0.85 * a * b,
        20,
        6,
        5,
      ),
    ],
    design(
      'Model spans',
      'Span length (cm)',
      'The tabletop deck needs one tile per centimetre. Add 5 blocks per support, including both ends. Each span may be at most 10 cm.',
      ['Length (cm)', 'Total pieces'],
      48,
      80,
      (x, y) => [x * y, x * y + 5 * (x + 1)],
    ),
  ),
  course(
    'Forest census',
    'Earth & data',
    'Compare sampling plans and explain uncertainty in a wildlife survey.',
    'ecology data geo',
    [
      q(
        'Design a transect',
        'm²',
        'A survey strip is {a} m long and {b} m wide. Find the area.',
        'Treat the strip as a rectangle.',
        '{a} × {b}',
        mul,
        25,
        1,
        5,
      ),
      q(
        'Estimate density',
        'trees/ha',
        'A team counts {a} trees across {b} hectares. Find the observed density.',
        'Report trees per unit of area.',
        '{a} ÷ {b}',
        div,
        30,
        2,
        10,
      ),
      q(
        'Project a count',
        'plants',
        'A sample averages {a} plants per plot. Estimate the count across {b} similar plots.',
        'A projection assumes the sampled plots are representative.',
        '{a} × {b}',
        mul,
        5,
        24,
        2,
        4,
      ),
      q(
        'Compare sightings',
        '%',
        'A baseline of {a} sightings rises by {b} sightings. Find the percentage increase.',
        'Compare the change with the original count.',
        '100 × {b} ÷ {a}',
        (a, b) => (100 * b) / a,
        25,
        2,
        5,
      ),
      q(
        'Compute occupancy',
        '%',
        'Of {a} sampled plots, {b} contained the species. What percentage showed a detection?',
        'Divide detections by all plots. A missed detection can still hide a present species.',
        '100 × {b} ÷ {a}',
        (a, b) => (100 * b) / a,
        18,
        1,
      ),
      q(
        'Pool the evidence',
        'sightings/h',
        'One team records {a} sightings in two hours, another records {b} in four hours. Compute sightings per observer-hour for the combined survey.',
        'Pool counts and divide by the total six hours.',
        '({a} + {b}) ÷ 6',
        (a, b) => (a + b) / 6,
      ),
    ],
    design(
      'Plots',
      'Visits per plot',
      'Only the first three visits per plot count toward coverage. Each visit takes 2 minutes and setting up a plot takes 5 minutes.',
      ['Coverage points', 'Minutes'],
      24,
      90,
      (x, y) => [x * Math.min(y, 3), x * (5 + 2 * y)],
    ),
  ),
  course(
    'Pixel worlds',
    'Creative tech',
    'Build a game loop budget and reason about motion, memory and collisions.',
    'webdev digital motion',
    [
      q(
        'Budget a frame',
        'ms',
        'A renderer targets {a} frames per second. Its update takes {b} ms. How much time per frame remains?',
        'One second contains 1,000 ms. Remove update time from one frame.',
        '1000 ÷ {a} − {b}',
        (a, b) => 1000 / a - b,
        20,
        1,
        4,
      ),
      q(
        'Move a sprite',
        'pixels',
        'Speed is {a} pixels per second. The next update arrives after {b} ms. Find displacement.',
        'Use elapsed seconds so speed is independent of frame rate.',
        '{a} × {b} ÷ 1000',
        (a, b) => (a * b) / 1000,
        60,
        10,
        20,
        2,
      ),
      q(
        'Tile a world',
        'tiles',
        'A map holds {a} columns and {b} rows. Find the tile count.',
        'Each row contains one tile per column.',
        '{a} × {b}',
        mul,
        8,
        4,
      ),
      q(
        'Pack a texture',
        'bytes',
        'An uncompressed {a} by {b} pixel image uses four bytes per pixel. What is its size?',
        'Multiply pixel count by bytes per pixel.',
        '4 × {a} × {b}',
        (a, b) => 4 * a * b,
        16,
        16,
        8,
        8,
      ),
      q(
        'Detect a hit',
        'pixels',
        'An interval from 0 to {a} overlaps another from {b} to 50. How long is the overlap?',
        'Subtract the later start from the earlier end.',
        '{a} − {b}',
        sub,
        14,
        1,
      ),
      q(
        'Predict a jump',
        'pixels',
        'An object starts at rest with downward acceleration {a} pixels/s². How far does it fall in {b} seconds?',
        'Average speed under uniform acceleration from rest is half the final speed.',
        '0.5 × {a} × {b}²',
        (a, b) => (a * b * b) / 2,
      ),
    ],
    design(
      'Sprites per group',
      'Groups',
      'The engine draws every sprite. Each group costs 3 ticks and each sprite costs 1 more tick.',
      ['Visible sprites', 'Render ticks'],
      60,
      80,
      (x, y) => [x * y, (x + 3) * y],
    ),
  ),
];
export const rounded = (x) =>
  Number(((Math.round((Math.abs(x) + 1e-10) * 100) / 100) * Math.sign(x)).toFixed(2));
export function itemAt(m, i, n) {
  if (!Number.isInteger(n) || n < 0 || n >= 120) throw Error('Invalid variation');
  const task = fields[m].steps[i],
    a = task.A + task.da * (n % 12),
    b = task.B + task.db * Math.floor(n / 12);
  const fmt = (s) => s.replaceAll('{a}', a).replaceAll('{b}', b);
  return {
    ...task,
    a,
    b,
    prompt: fmt(task.ask),
    formula: fmt(task.math),
    answer: rounded(task.calc(a, b)),
  };
}
export function evaluateDesign(m, x, y) {
  if (![x, y].every((v) => Number.isInteger(v) && v > 0 && v <= 10))
    throw Error('Setting outside range');
  const p = fields[m].project,
    [result, cost] = p.run(x, y).map(rounded);
  return { result, cost, ok: result >= p.target && cost <= p.limit };
}

export const freshField = () => ({
  time: 0,
  turn: 0,
  skills: Array.from({ length: 6 }, () => ({
    n: 0,
    wins: 0,
    miss: 0,
    state: 'open',
    last: null,
    help: false,
  })),
  settings: [1, 1],
  memo: '',
  saved: null,
});
export const fieldCredit = (s) => s.skills.reduce((acc, k) => acc + Math.min(k.wins, 2), 0);
export const fieldItem = (m, i, t) => itemAt(m, i, (m * 7 + i * 13 + 37 * t.n) % 120);
export function fieldCheck(m, i, t, answer) {
  if (t.state !== 'open' || !Number.isFinite(answer)) return false;
  const goal = fieldItem(m, i, t).answer;
  t.last = answer;
  if (Math.abs(answer - goal) < 1e-7) {
    t.wins++;
    t.state = 'correct';
  } else {
    t.miss++;
    t.state = 'retry';
  }
  return true;
}
export function fieldAdvance(t) {
  if (t.state === 'open') return;
  t.n++;
  t.state = 'open';
  t.help = false;
  t.last = null;
}
export function nextProblem(s) {
  return s.skills
    .map((t, i) => ({ i, rank: t.wins + (t.state === 'retry' ? -0.25 : 0) }))
    .sort((a, b) => a.rank - b.rank || a.i - b.i)[0].i;
}
// Supervised classification on a two-dimensional synthetic dataset. Last column is class.
export const datasets = [
  {
    label: 'Two clusters',
    points: [
      [2, 2, 0],
      [1, 4, 0],
      [4, 2, 0],
      [4, 4, 0],
      [6, 6, 1],
      [6, 9, 1],
      [8, 7, 1],
      [9, 5, 1],
      [7, 8, 0],
    ],
    test: [
      [1, 3, 0],
      [3, 1, 0],
      [3, 5, 0],
      [6, 2, 0],
      [4, 7, 1],
      [8, 8, 1],
      [7, 7, 1],
      [9, 6, 1],
    ],
  },
  {
    label: 'XOR corners',
    points: [
      [1, 1, 0],
      [2, 3, 0],
      [3, 2, 0],
      [7, 8, 0],
      [8, 7, 0],
      [9, 9, 0],
      [2, 8, 1],
      [1, 7, 1],
      [3, 9, 1],
      [8, 2, 1],
      [7, 1, 1],
      [9, 3, 1],
    ],
    test: [
      [1, 2, 0],
      [3, 3, 0],
      [7, 7, 0],
      [9, 8, 0],
      [1, 8, 1],
      [2, 7, 1],
      [9, 2, 1],
      [8, 3, 1],
    ],
  },
  {
    label: 'Inner circle',
    points: [
      [5, 5, 0],
      [5, 4, 0],
      [6, 6, 0],
      [0, 5, 1],
      [5, 0, 1],
      [10, 5, 1],
      [5, 10, 1],
      [1, 1, 1],
      [9, 9, 1],
      [1, 9, 1],
      [9, 1, 1],
    ],
    test: [
      [4, 5, 0],
      [6, 5, 0],
      [5, 6, 0],
      [4, 4, 0],
      [2, 2, 1],
      [8, 2, 1],
      [8, 8, 1],
      [2, 8, 1],
    ],
  },
];
export const makeVision = (set = 0) => ({
  set,
  points: structuredClone(datasets[set].points),
  k: set === 0 ? 7 : 3,
  scale: 1,
  probe: [5, 5],
  tool: 'probe',
});
export function predict(v, x, y) {
  const nearest = v.points
    .map(([a, b, label]) => ({ a, b, label, d: ((x - a) * v.scale) ** 2 + (y - b) ** 2 }))
    .sort((i, j) => i.d - j.d)
    .slice(0, v.k);
  const votes = nearest.filter((p) => p.label === 1).length;
  return { nearest, votes, label: Number(votes > v.k / 2) };
}
export const visionScore = (v) =>
  datasets[v.set].test.reduce((s, [x, y, t]) => s + Number(predict(v, x, y).label === t), 0);
export function editPoint(v, x, y) {
  const hit = v.points.findIndex((p) => p[0] === x && p[1] === y);
  if (v.tool === 'probe') {
    v.probe = [x, y];
    return '';
  }
  if (v.tool === 'erase') {
    if (hit < 0) return 'There is no training point here.';
    if (v.points.length <= v.k) return 'Reduce k before removing another point.';
    v.points.splice(hit, 1);
    return '';
  }
  if (datasets[v.set].test.some(([a, b]) => a === x && b === y))
    return 'This point is reserved for validation.';
  if (hit < 0 && v.points.length >= 40) return 'Remove a point before adding another.';
  v.points[hit < 0 ? v.points.length : hit] = [x, y, Number(v.tool)];
  return '';
}
export function validateFieldwork(d) {
  const check = (x) => {
    if (!x) throw Error('Invalid mission record');
  };
  const integer = (x, max = 1e7) => Number.isInteger(x) && x >= 0 && x <= max;
  const pair = (a, min) =>
    Array.isArray(a) && a.length === 2 && a.every((v) => integer(v, 10) && v >= min);
  const validNote = (x) => typeof x === 'string' && x.length <= 1500;
  const record = (x) => x && typeof x === 'object' && !Array.isArray(x);
  if (d.expeditions !== undefined) {
    check(record(d.expeditions));
    for (const [key, s] of Object.entries(d.expeditions)) {
      const m = Number(key);
      check(
        integer(m, 11) &&
          String(m) === key &&
          record(s) &&
          Number.isFinite(s.time) &&
          integer(s.turn, 5) &&
          Array.isArray(s.skills) &&
          s.skills.length === 6 &&
          pair(s.settings, 1) &&
          validNote(s.memo),
      );
      s.skills.forEach((t, i) => {
        check(
          record(t) &&
            integer(t.n) &&
            integer(t.wins) &&
            integer(t.miss) &&
            typeof t.help === 'boolean' &&
            ['open', 'correct', 'retry', 'revealed'].includes(t.state),
        );
        check(t.state === 'open' || t.state === 'revealed' ? t.last === null : Number.isFinite(t.last));
        check(t.wins + t.miss === t.n + Number(t.state !== 'open'));
        if (t.state === 'correct')
          check(t.wins > 0 && Math.abs(fieldItem(m, i, t).answer - t.last) < 1e-7);
      });
      if (s.saved !== null)
        check(
          record(s.saved) &&
            pair(s.saved.settings, 1) &&
            evaluateDesign(m, ...s.saved.settings).ok &&
            validNote(s.saved.memo) &&
            s.saved.memo.trim().length >= 10 &&
            Number.isFinite(s.saved.time),
        );
    }
  }
  for (const v of [d.vision, d.visionBest]) {
    if (v === undefined) continue;
    check(
      record(v) &&
        integer(v.set, 2) &&
        Array.isArray(v.points) &&
        v.points.length <= 40 &&
        [1, 3, 5, 7, 9].includes(v.k) &&
        v.points.length >= v.k &&
        [0.25, 0.5, 1, 2, 4].includes(v.scale) &&
        pair(v.probe, 0) &&
        ['probe', '0', '1', 'erase'].includes(v.tool),
    );
    const seen = new Set(datasets[v.set].test.map((p) => p.slice(0, 2).join()));
    for (const p of v.points) {
      check(Array.isArray(p) && p.length === 3 && pair(p.slice(0, 2), 0) && integer(p[2], 1));
      const k = p.slice(0, 2).join();
      check(!seen.has(k));
      seen.add(k);
    }
  }
}
