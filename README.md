# ChalkWolf 0.7.1

Explore 264 subjects, 1,096 short lessons and 5,480 assessment prompts in a portable, offline learning studio. The 24 existing subjects and 72 lab challenges remain available. The five new sequences contain 48 subjects each, 240 practical assignments and 30 capstone projects.

![Discover the curriculum](screens/chalkwolf1360.png)

[Launch ChalkWolf](https://chalkwolf.org) · [Browse the curriculum](CURRICULUM.md) · [Contribute](CONTRIBUTING.md)

The public edition uses browser storage. You can start without an account. Use Settings to download a backup before switching browsers, devices or domains. The AI tutor and local profiles require the optional server.

## The Terminal edition

The header uses the H wordmark with the #07 wolf. ChalkWolf Terminal is the matching custom display font. Its 118 glyphs include every character used by the built-in subject and lesson titles. The local webfont travels inside index.html. Body text and navigation use a system sans serif, and characters outside the font’s coverage use browser fallbacks.

Open All subjects to browse the illustrated gallery. Switch to list view using the lines icon beside the field shortcuts. The field and level menus work together with search. All 264 subjects have individual illustrations. The 240 new covers follow their subjects into the guides and stay matched when you search or filter.

![All subjects](screens/subjects1360.png)

![Artificial intelligence covers on page two](screens/ai1360.png)

## Choose a starting point

In Discover, choose Artificial intelligence, Machine learning, Electrical engineering, Robotics or Programming. Each sequence has eight subjects per level. Move from Beginner through Foundations, Intermediate, Advanced, Specialist and Expert. The sequence is suggested. You can jump to a level or open All subjects to search by field, topic and level. See [the entire curriculum](CURRICULUM.md).

![Robotics at Expert level](screens/robotics1360.png)

Try Programming → Beginner → Your first Python program. Preview each lesson, select Begin subject and work through guided, independent and transfer questions. Return to the Subject guide for extra numerical practice. Select Open workspace to record an assignment, check it against three criteria and print your work. Reopen drafts from Portfolio. The level capstone appears below the eight subjects.

![Programming guide](screens/guide1360.png)

Each new subject has a teaching note, three short concept lessons and an applied calculation. The Expert level includes a separate reasoning case within each final lesson. Topic depth varies and the prompts share formats. Plan additional reading and implementation time, especially for the advanced assignments. The optional links in each field require a connection. Projects are self-reviewed and do not award skill credit. Code in assignments is saved as text. Use your own programming environment to execute it. Electrical and robotics work is limited to simulations or paper. This preview confers no qualifications.

## Run the studio

**From source.** Install Node 24. From the project root, run the following commands. No package installation is required.

```sh
npm run build
npm test
```

**Quick start.** Open the generated index.html in a current desktop browser. The integrated subjects, labs, study cards and portfolio work offline. Keep the file in one place. Saving can vary across browsers when using local files. Download a backup in Settings before moving the file or clearing site data.

**Server edition.** Use Node 24 with its bundled SQLite module. No dependency installation is needed. Run these commands from the extracted folder.

```sh
node server.mjs --profiles
```

Visit http://127.0.0.1:8787/ in a browser on that computer. Stop the server with Ctrl+C. To omit the database, run node server.mjs without the flag. Keep this demonstration on loopback. The service is designed for a trusted local computer and synthetic data.

## Missions and interactive labs

**Try a mission.** Open Missions and choose Moon base. Calculate the payload, then try the design bench. Choose a cell on the map or use both sliders. The two readings show what the science team gets and what it costs. Explain a tradeoff and save a successful design. A mission is complete after two correct calculations per topic and one saved design. A worked solution costs no points and gives no credit. A new attempt uses different numbers. Reports are available in Portfolio. One design is retained per mission.

| Mission | Design goal |
| --- | --- |
| Moon base | Collect samples within an energy allowance |
| Teach a machine | Meet a labeling target within available person-minutes |
| Solar microgrid | Match storage to generation and available credits |
| Echoes below | Map seafloor cells within a memory allowance |
| Listen to the stars | Match telescope pairs to an observing budget |
| Rover autonomy | Cover ground under an energy ceiling |
| Build an AI service | Fit concurrent batches into memory |
| Glider flight | Trade altitude for distance in a toy model |
| Camera science | Fit clips and header overhead into storage |
| Bridge the bay | Build a tabletop deck from a limited set of pieces |
| Forest census | Distribute repeated visits across plots |
| Pixel worlds | Meet a sprite target within the rendering budget |

Across the missions, 72 original problem templates each have 120 parameter combinations. This gives 8,640 distinct numerical prompts. They repeat after a full cycle. Rounding uses the nearest hundredth, with exact halves rounded away from zero. The checker expects a number without a unit. The figures are for classroom simulation only.



**Train a neural network.** Under Labs, choose Neural playground. Try XOR without hidden units, then use four hidden units. For each run choose +500. Inspect the four predictions and loss curve. Try AND and OR. The trainer uses fixed starting weights, tanh hidden units and a logistic output with batch gradient descent. Changing a setting starts a fresh run. The portfolio stores one configuration and recomputes its result when opened.

![Neural playground](screens/neural-demo1360.png)

**Change training data.** Under Missions, open Classifier lab. Pick a shape, then tap the grid or enter coordinates. Switch to Inspect to see the voting neighbors. Vary the horizontal scale or neighbor count and examine the eight validation cases. Save one run for comparison. Validation positions are reserved. The model is deliberately small and its examples are synthetic.

**Combine subjects.** Choose Study mixes on Discover. Type a goal and create a mix from the suggested lessons. The local ranker matches terms in lesson names, explanations and subject tags. A mix contains up to six lessons and uses the existing guided practice items. It does not award subject credit. Use Print study guide to get a worksheet and key. Up to 20 mixes can be saved.

## A five-minute tour

1. Select Labs → Train a model. Open Show the calculations. Advance one step. Compare the predictions with the targets. Change the learning rate, watch validation error and check your work. Save a successful result with a short explanation.
2. Select Today and choose 5, 10, 20 or 30 minutes. The suggested tasks draw on saved experiments, due reviews and active lessons. These are estimates. The app does not time the learner.
3. In Discover search for fractions, or try entering 2x + 3 = 15. Choose a subject, set a goal and select a starting point. The optional placement check chooses how much support to offer.
4. Open My notes. Use a sample, paste sentences or enter one question and answer per line, separated by ::. Check each draft and edit any ambiguous prompts before studying. A miss returns in 10 minutes. A success returns after one day, then twice the previous interval up to 60 days. Answers are matched against the saved wording, with limited normalization.
5. Open Portfolio to replay a project, add a reflection or print your record. Print visibility varies by browser. Use the JSON backup to preserve editable data.

![Model fitting](screens/model1360.png)

## Two introductory engineering tracks

Choose either track on Discover. Follow the suggested order or jump straight to a subject, a quick lesson or a lab. Each subject contains six skills, each with an example, a placement question, guided practice, an independent check, a transfer question and a review. Track pages show completed skills and saved challenges separately.

| Subject | Focus | Lab |
| --- | --- | --- |
| AI foundations | States, costs, search, heuristics, utility and policies | Compare routes on three weighted graphs |
| Data and statistics | Samples, center, spread, conditional rates, precision and recall | Move a threshold across labeled cases |
| Machine learning | Data splits, weights, mean squared error, gradient descent and generalization | Train a line on five points and validate on two others |
| Neural networks | Weighted sums, activation, hidden layers and backpropagation | Set weights and bias for OR, XOR and NAND |
| Language models | Tokens, embeddings, attention, causal masking, sampling and retrieval | Change a query and inspect the softmax calculation |
| AI agents | Tools, memory, retries, human review and evaluation | Put a workflow in order and verify the outcome |
| Electrical fundamentals | Charge, voltage, current, resistance, power and meters | Match load current and dissipation |
| Circuit analysis | Series, parallel, node and loop equations, dividers and equivalent sources | Set a divider output with a current constraint |
| Electronics | Capacitors, diodes, switching, gain and op-amps | Adjust a charging curve and predict its time constant |
| AC and signals | Period, RMS, phase, reactance, filtering and sampling | Set a low-pass cutoff and compare two test frequencies |
| Digital logic | Binary, Boolean operations, adders, multiplexers and storage | Design gates from target truth tables |
| Robotics and control | Sensing, feedback, proportional correction, stability and PID | Tune a rover for settling time and overshoot |

![Electrical engineering](screens/electrical1360.png)

### A combined investigation

Use the three labs below as a single engineering exercise. Save one project from each lab with the explanation in its reflection field.

1. Tune a low-pass filter. Which setting preserves more of a 100 Hz signal while reducing a 1 kHz disturbance? Record the gains and explain your choice.
2. Set a decision threshold. Suppose each flagged case stops the rover. What could a false alarm cost? Record true positives and misses. Explain why you would move the threshold.
3. Settle a virtual rover. Compare a gain below one with a gain above one. Record the first and eighth positions. Explain what a delayed sensor could change.

The three simulations run independently. Treat the connections as design questions. Predictions about a real rover require a different model and independent verification.

### Further study

- [Berkeley CS 188 on informed search](https://inst.eecs.berkeley.edu/~cs188/textbook/search/informed.html)
- Google Machine Learning Crash Course on [gradient descent](https://developers.google.com/machine-learning/crash-course/linear-regression/gradient-descent), [classification metrics](https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall) and [activations](https://developers.google.com/machine-learning/crash-course/neural-networks/activation-functions)
- [Attention Is All You Need](https://arxiv.org/abs/1706.03762) and [Retrieval-Augmented Generation](https://arxiv.org/abs/2005.11401)
- [Building effective agents](https://www.anthropic.com/engineering/building-effective-agents)
- MIT OpenCourseWare on [circuits](https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/) and [computation structures](https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/)
- [Low-pass filters](https://www.allaboutcircuits.com/textbook/alternating-current/chpt-8/low-pass-filters/)

## Learner records and migration

- Browser mode keeps a guest record in local storage. No profile is required. One browser profile is one guest. Anyone who can open it may see that record.
- To move work from Studio 0.2, 0.3, 0.4, 0.5, 0.6 or the earlier ChalkWolf preview, use Settings → Download backup in the original, then Settings → Restore backup here. A restore replaces the current record. Earlier schema 2 files import activity labels, the goal and the active built-in subject. Recheck older competencies. Subject IDs in an imported pack must not collide with built-ins.
- In the optional server, select the profile icon → Local profiles. Create a nickname with at least three characters and a passphrase of 12 to 128 characters. A new account starts empty. To bring guest work with you, export it first, sign in, restore it, then choose Save progress.
- Signed-in edits remain in the tab until Save progress. A signed-in session lasts one hour. Save before refreshing, closing the tab or opening your work in another browser. A stale save is refused. Export your changes before signing in again if a conflict occurs.
- Profile records are local to this computer at ~/.ai-schooling/profiles.sqlite. The browser holds a temporary session token in memory. There is no password recovery or hosting service. Sign out after use. The operator of the computer can read the learner data. Keep backups private.
- To delete a server profile, open Account and choose Delete this profile. Guest data, downloaded exports and backups are separate. Clear guest data from Settings in guest mode.

## Optional AI

Supply OPENAI_API_KEY and OPENAI_MODEL in the private environment of the server process before starting it. Choose a provider-authorized Responses model. No keys belong in the HTML. In the app, choose Adult or Professional in the learner profile, opt in under Settings, and open a lesson. The tutor can explain a concept, offer an example or respond to a question. Goal search can request a provisional subject draft. Review every draft before relying on it.

The service forwards the question, topic, lesson, stage, mode and counts of attempts, misses and hints, or the proposed goal and mode for drafting. No API access is needed for the built-in content. Requests may cost money. The provider was not contacted during verification. Self-selected mode is not an age gate. Do not connect this pilot to unsupervised child accounts.

## Lettering and artwork

The installable font is type/ChalkWolf-Terminal.ttf. The embedded version comes from src/terminal.woff. src/brand.svg is the complete vector logo and src/icon.svg is the separate wolf. Interface symbols are in src/symbols.js, the gallery covers are in src/gallery.js and the display rules are in src/terminal.css.

The original 24 covers are unchanged. The five specialist fields have 20 WebP sheets in `src/art/`. Each sheet contains 12 illustrations in a three-column, four-row grid. The [cover index](src/art/index.json) pairs each cell with a permanent subject ID and its title. The build checks the mapping and generates CSS using `artwork.mjs`. The portable file embeds all art. The published site requests only the sheets used by visible elements. The illustrations are editorial metaphors and should never be used as circuit diagrams or assembly instructions.

The standard app build uses the supplied WOFF file. To edit the font, install Python 3, fontTools and Inkscape with its command-line interface. From the project root run python type/build.py and then node build.mjs. The script reads the wordmark strokes from src/brand.svg in their original order, adds the rest of the character set and builds the font files. If replacing the logo independently, retain a copy of the original SVG for font builds.

## Publish

Run `node publish.mjs` to build the static site. Vercel reads `vercel.json` and serves only `dist/`. The public status response at `/api/health` reports tutor availability with `ok` and profile availability with `profiles`. Both are false in this edition. Keep the optional server and its data on a trusted local computer.

## Develop

Edit the 24 original packs in src/core-packs.json. The five sets of new subject rows in src/curriculum use a pipe delimiter. Each row has a title, three concepts with definitions and two scenarios each, a calculation template and a project. Matching .notes files supply the instructional paragraphs in subject order. expert.txt gives each field eight advanced methods and cases with feedback. src/syllabus.mjs compiles these records. src/academy.js supplies navigation, assignment storage and capstones. Building regenerates src/packs.json and index.html. Update the curriculum document separately if you edit the sequence.

- Run npm run build after editing source. The build packages the browser code, illustrations, subject data and styles into index.html.
- Run npm test with Node 24 for the 358 engine, pack, lab, planner, recall, account and server checks.
- Run `node publish.mjs` followed by `python tests/artwork.py` with Playwright and Chromium to verify cover mapping, asset loading, pagination and the filtered guide in both builds.
- The optional Python Playwright scripts tests/browser.py, tests/tracks.py, tests/campus.py, tests/academy.py, tests/typography.py and tests/labs.py use a separate Chromium installation. Set CHROMIUM to its executable and EVIDENCE to an output directory if desired. They start isolated local servers on ports 18787 and 18788. The profile test uses a temporary home directory.
- The core engine, project measurements and recall rules live in src/core-engine.mjs, src/projects.mjs, src/technical.mjs and src/recall.mjs. The browser shares those modules with the tests. The profile store is in src/store.mjs. The optional server receives only the saved profile when the learner requests a save.
- Export one subject from Settings for an example of the pack format. subject-pack.schema.json describes the full format. The runtime additionally checks graph cycles, ID collisions, question content and answer indexes. Legacy packs missing separate checks are marked practice only.

The mission simulations live in src/fields.mjs and src/net.mjs. The search ranker is in src/mix.mjs. Rendering and interactions live in src/campus.js, src/playground.js and src/mix.js. All run locally.

See VERIFICATION.md for coverage and release limits.
