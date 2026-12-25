# ChalkWolf 0.7 curriculum

264 subjects · 1,096 lessons · 5,480 assessment prompts

Choose a field in Discover. The first 40 subjects in each field build toward eight Expert subjects. Start anywhere, or follow the numbered order and finish each level with its capstone. Every new subject includes three concept lessons plus an applied calculation. At Expert level, the fourth lesson also includes a case analysis. The tables list the three concepts and the assignment. The app contains the teaching notes, examples, assessments and calculation drills.

Use paper or simulation for electrical and robotics work. Programming exercises can be traced on paper or run in a separate development environment. Project work and capstones are self-reviewed. The labels describe the intended topic level. They carry no certification.

## Contents

- [Artificial intelligence](#artificial-intelligence)
- [Machine learning](#machine-learning)
- [Electrical engineering](#electrical-engineering)
- [Robotics](#robotics)
- [Programming](#programming)
- [Original subjects](#original-subjects)

## Artificial intelligence

### 1 · Beginner

| No. | Subject | Core concepts | Assignment |
| --- | --- | --- | --- |
| 1 | **How intelligent systems work** | Input, Model, Output | Diagram a voice-controlled lamp and mark where a misunderstanding could occur. |
| 2 | **Rules and learned behavior** | Rule, Learning, Hybrid design | Design a library recommender and defend one decision that should remain a rule. |
| 3 | **Problem framing** | Goal, Constraint, Proxy | Write a brief for a tutoring system and identify how a misleading proxy could improve. |
| 4 | **Representing information** | Category, Ordinal scale, Quantity | Encode a bus timetable and explain which columns support meaningful averages. |
| 5 | **Language model instructions** | Task, Context, Output contract | Draft two instructions for the same evidence and compare how well each preserves the facts. |
| 6 | **Grounded answers** | Claim, Evidence, Abstention | Annotate a short article and write an answer that separates facts from unknowns. |
| 7 | **Human oversight** | Recommendation, Authorization, Audit trail | Sketch the approval screen for a scheduling assistant and specify what happens after an edit. |
| 8 | **Evaluating AI behavior** | Test case, Rubric, Regression | Build a ten-case acceptance suite for a school information bot. |

**Capstone**  
Design a school information assistant that cites its sources. Test five questions, including a contradiction and a missing fact.

### 2 · Foundations

| No. | Subject | Core concepts | Assignment |
| --- | --- | --- | --- |
| 9 | **State space modeling** | State, Action, Transition | Represent a maze with a switch and show why position alone is insufficient. |
| 10 | **Graph traversal** | Breadth-first search, Depth-first search, Visited set | Trace both traversals on a graph containing a cycle. |
| 11 | **Cost-based search** | Path cost, Uniform-cost search, Relaxation | Show why stopping when a goal is first discovered can fail with unequal edge costs. |
| 12 | **Heuristic search** | Heuristic, Admissibility, Consistency | Compare expansions using zero and Manhattan estimates on a four-direction unit grid. |
| 13 | **Constraint satisfaction** | Domain, Constraint propagation, Backtracking | Solve a small timetable and document the first contradiction. |
| 14 | **Adversarial games** | Max node, Min node, Chance node | Draw a two-ply game tree and compare an adversary with a random opponent. |
| 15 | **Propositional logic** | Conjunction, Disjunction, Negation | Build a truth table for entry rules with two alternative qualifications and a veto. |
| 16 | **Knowledge graphs** | Entity, Relation, Inference | Represent a family of fictional planets and derive a fact using two links. |

**Capstone**  
Plan routes through a museum with locked rooms. Compare breadth-first, uniform-cost and heuristic search on the same map.

### 3 · Intermediate

| No. | Subject | Core concepts | Assignment |
| --- | --- | --- | --- |
| 17 | **Conditional reasoning** | Prior, Likelihood, Posterior | Use a count table to show why reversing a conditional changes its value. |
| 18 | **Bayesian networks** | Parent, Conditional table, Collider | Draw a collider and explain how observing its effect can connect independent causes. |
| 19 | **Decision theory** | Utility, Expected utility, Value of information | Find a decision where a forecast changes the action and another where it has no value. |
| 20 | **Sequential decisions** | Policy, Reward, Return | Model a delivery task where collecting an immediate reward causes a later loss. |
| 21 | **Classical planning** | Precondition, Effect, Plan | Write a blocks-world plan, track changing facts and explain a failed ordering. |
| 22 | **Text processing** | Normalization, Segmentation, Entity recognition | Build a text pipeline that preserves names and demonstrate one destructive normalization. |
| 23 | **Semantic retrieval** | Embedding, Similarity, Reranking | Construct a search example where a lexical match loses to a paraphrase. |
| 24 | **Computer vision tasks** | Classification, Detection, Segmentation | Specify the labels needed to classify, count and outline objects in a scene. |

**Capstone**  
Create an evidence finder for ten short documents. Compare keyword retrieval with a hand-ranked semantic shortlist and analyze one disagreement.

### 4 · Advanced

| No. | Subject | Core concepts | Assignment |
| --- | --- | --- | --- |
| 25 | **Transformer attention** | Query, Key, Value | Compute a two-token weighted output and show how swapping values changes it. |
| 26 | **Autoregressive decoding** | Greedy choice, Temperature, Nucleus sampling | Compare decoding choices on a three-token distribution and justify a diversity setting. |
| 27 | **Retrieval-augmented generation** | Chunking, Retrieval, Attribution | Trace a wrong answer to missing evidence or misuse of retrieved evidence. |
| 28 | **Tool-using assistants** | Tool schema, Dispatcher, Observation | Design a read-only library assistant and document malformed input handling. |
| 29 | **Agent memory systems** | Working context, Episodic memory, Semantic memory | Design a correction flow for a stored fact contradicted by a newer observation. |
| 30 | **Hierarchical task planning** | Compound task, Method, Primitive action | Provide two decompositions for the same goal and describe when to switch. |
| 31 | **Multi-agent coordination** | Allocation, Coordination protocol, Conflict resolution | Simulate two schedulers competing for a resource and prevent indefinite waiting. |
| 32 | **Responsible model evaluation** | Slice evaluation, Counterfactual test, Human adjudication | Create an evaluation card with two slices and a disputed example. |

**Capstone**  
Specify a retrieval assistant with two tools. Trace a correct request, an ambiguous request and a failed call through approval and recovery.

### 5 · Specialist

| No. | Subject | Core concepts | Assignment |
| --- | --- | --- | --- |
| 33 | **Alpha-beta pruning** | Alpha, Beta, Cutoff | Trace bound updates under two move orders and compare leaf counts. |
| 34 | **Monte Carlo tree search** | Selection, Rollout, Backup | Compare exploration bonuses under a fixed simulation budget. |
| 35 | **Probabilistic inference algorithms** | Elimination, Rejection sampling, Importance weighting | Estimate one posterior exactly and by sampling and explain instability with rare evidence. |
| 36 | **Partial observability** | Belief state, Prediction step, Correction step | Trace a two-room belief through one move and a noisy observation. |
| 37 | **Causal models** | Confounder, Mediator, Intervention | Draw two causal explanations for the same correlation and propose a discriminating test. |
| 38 | **Preference modeling** | Pairwise judgment, Reward model, Proxy exploitation | Create a preference dataset and find a response that would exploit its rubric. |
| 39 | **LLM serving architecture** | Prefill, Decoding, KV cache | Separate time to first token from throughput and explain a cache memory tradeoff. |
| 40 | **Neuro-symbolic systems** | Perception layer, Symbolic reasoner, Consistency check | Combine uncertain recognition with a rule engine and trace an ambiguous case. |

**Capstone**  
Audit a preference-based planner. Separate a genuine improvement from a scoring shortcut and propose a controlled comparison.

### 6 · Expert

| No. | Subject | Core concepts | Assignment |
| --- | --- | --- | --- |
| 41 | **Search under uncertainty** | Contingent plan, Conformant plan, Replanning | Construct a world where observing once makes an otherwise impossible goal feasible. |
| 42 | **Mechanism design** | Private type, Allocation rule, Payment rule | Analyze truthful bidding in a single-item second-price auction under independent private values. |
| 43 | **Representation alignment** | Shared space, Positive pair, Hard negative | Build a cross-modal retrieval benchmark that separates semantic matching from superficial cues. |
| 44 | **Mixtures of experts** | Router, Capacity limit, Load balancing | Compare two routing policies with equal mean work and different peak loads. |
| 45 | **Long-context reasoning** | Position bias, Distractor sensitivity, Compositional retrieval | Design a factorial study separating length, evidence position and distractor effects. |
| 46 | **Agent reliability engineering** | Idempotency, Checkpoint, Compensation | Model a timeout after an unknown commit. Show how status lookup prevents duplication. |
| 47 | **AI research design** | Ablation, Matched baseline, Replication | Write a falsifiable hypothesis, a matched comparison and a criterion for withdrawing the claim. |
| 48 | **AI systems assurance** | Hazard analysis, Assurance argument, Residual uncertainty | Defend a bounded release recommendation with evidence, counterexamples and stop conditions. |

**Capstone**  
Design an evaluation for a long-context, tool-using agent. Match inference budgets, vary evidence position, simulate ambiguous operation outcomes and argue for a bounded deployment decision.

## Machine learning

### 1 · Beginner

| No. | Subject | Core concepts | Assignment |
| --- | --- | --- | --- |
| 1 | **Learning from examples** | Observation, Feature, Target | Make a tiny dataset and mark what would be available at prediction time. |
| 2 | **Choosing a learning task** | Regression, Classification, Clustering | Turn a transport dataset into three questions that need different learning tasks. |
| 3 | **Describing a distribution** | Mean, Median, Range | Summarize five observations before and after adding a large outlier. |
| 4 | **Probability for prediction** | Event, Complement, Conditional probability | Use a two-way table to compare overall and conditional rates. |
| 5 | **Cleaning missing data** | Deletion, Imputation, Missingness indicator | Compare deletion and imputation when one group has more missing readings. |
| 6 | **Splitting datasets** | Training set, Validation set, Test set | Split a dataset with repeated users without putting one person in multiple partitions. |
| 7 | **Baseline models** | Constant predictor, Persistence forecast, Seasonal baseline | Beat a simple forecast on a time-ordered sample and report when it wins. |
| 8 | **Visual data exploration** | Histogram, Scatter plot, Box plot | Draw complementary views of one dataset and identify what each obscures. |

**Capstone**  
Create a 20-row dataset for predicting a journey time. Reserve a test set, inspect outliers and compare predictions with a constant baseline.

### 2 · Foundations

| No. | Subject | Core concepts | Assignment |
| --- | --- | --- | --- |
| 9 | **Vectors and geometry** | Dot product, Euclidean norm, Cosine similarity | Construct vectors with equal directions and different norms. Compare two similarity rankings. |
| 10 | **Matrix operations** | Transpose, Matrix product, Broadcasting | Trace every intermediate shape in a two-layer prediction. |
| 11 | **Derivatives for learning** | Derivative, Partial derivative, Chain rule | Differentiate a squared prediction error and compare with a small finite difference. |
| 12 | **Linear regression models** | Slope, Intercept, Residual | Fit a line through two points and test a third observation. |
| 13 | **Loss functions** | Absolute loss, Squared loss, Huber loss | Compare three losses for ordinary readings and one extreme error. |
| 14 | **Gradient methods** | Batch descent, Stochastic descent, Mini-batch descent | Trace two updates by hand and explain why sample order can matter. |
| 15 | **Logistic classification** | Logit, Sigmoid, Decision threshold | Build a threshold table and choose a cutoff under asymmetric error costs. |
| 16 | **Classification diagnostics** | Precision, Recall, Specificity | Construct two confusion matrices with equal accuracy but different recall. |

**Capstone**  
Fit a line to five points. Trace one gradient step by hand, compare two rates and explain what the validation predictions show.

### 3 · Intermediate

| No. | Subject | Core concepts | Assignment |
| --- | --- | --- | --- |
| 17 | **Feature scaling and encoding** | Standardization, One-hot encoding, Ordinal encoding | Compare a distance-based model before and after scaling one feature. |
| 18 | **Nearest-neighbor methods** | Neighborhood size, Distance metric, Distance weighting | Use the classifier lab to explain one prediction that changes with k. |
| 19 | **Decision tree induction** | Split, Impurity, Pruning | Fit a tree to six examples and explain a split that memorizes noise. |
| 20 | **Random forests** | Bootstrap sample, Feature subsampling, Out-of-bag estimate | Compare individual trees and an ensemble under correlated errors. |
| 21 | **Gradient boosting** | Weak learner, Pseudo-residual, Shrinkage | Perform two boosting rounds on three residuals and compare rates. |
| 22 | **Support vector machines** | Margin, Support vector, Kernel | Draw two separators and identify which observations constrain the wider margin. |
| 23 | **K-means clustering** | Assignment, Centroid update, Inertia | Run two iterations from different initial centers and compare distortion. |
| 24 | **Principal component analysis** | Centering, Principal direction, Projection | Sketch a dataset where the largest variance direction does not separate classes. |

**Capstone**  
Compare a tree, a nearest-neighbor rule and a linear model on one small dataset. Separate preprocessing from evaluation.

### 4 · Advanced

| No. | Subject | Core concepts | Assignment |
| --- | --- | --- | --- |
| 25 | **Cross-validation design** | K-fold validation, Grouped validation, Rolling validation | Specify splits for a forecast across multiple devices and justify what can generalize. |
| 26 | **Regularization paths** | L1 penalty, L2 penalty, Early stopping | Compare coefficient paths as penalties grow and describe underfitting. |
| 27 | **Bayesian estimation** | Conjugate prior, Posterior mean, Predictive distribution | Update a coin model after five trials and compare two prior strengths. |
| 28 | **Multilayer perceptrons** | Affine layer, Activation, Output head | Construct an XOR network and compare predictions after removing nonlinearities. |
| 29 | **Backpropagation mechanics** | Forward cache, Local gradient, Gradient accumulation | Draw a branched computation graph and verify one derivative numerically. |
| 30 | **Adaptive optimization** | Momentum, Second moment, Bias correction | Compare two gradient sequences with equal means but different squared magnitudes. |
| 31 | **Convolutional vision** | Kernel, Stride, Padding | Compute a one-dimensional convolutional cross-correlation and show its boundary effects. |
| 32 | **Sequence models** | Hidden state, Gate, Truncated backpropagation | Test a delayed-copy task and predict the effect of shortening the gradient window. |

**Capstone**  
Compare a linear model with two hidden-layer widths on XOR. Record losses at fixed epochs and explain how the training set limits your conclusion.

### 5 · Specialist

| No. | Subject | Core concepts | Assignment |
| --- | --- | --- | --- |
| 33 | **Embedding objectives** | Positive context, Negative sampling, Dimensionality | Design an embedding evaluation that distinguishes semantic similarity from frequency. |
| 34 | **Autoencoders** | Encoder, Decoder, Reconstruction loss | Compare two bottleneck sizes and inspect which details disappear. |
| 35 | **Diffusion models** | Forward process, Denoiser, Sampler | Sketch a toy one-dimensional corruption process and compare two reverse schedules. |
| 36 | **Time-series modeling** | Lag feature, Rolling statistic, Forecast horizon | Construct a rolling feature without future leakage and evaluate multiple horizons. |
| 37 | **Survival and event times** | Event time, Right censoring, Hazard | Construct a risk-set table with censored devices and explain a naive average’s bias. |
| 38 | **Probability calibration** | Reliability diagram, Brier score, Temperature scaling | Separate calibration from discrimination using two equally ranked forecasts. |
| 39 | **Conformal prediction** | Nonconformity score, Calibration quantile, Marginal coverage | Construct intervals on a held-out calibration set and identify when exchangeability is doubtful. |
| 40 | **Distribution shift** | Covariate shift, Label shift, Concept drift | Construct three shifts that require different monitoring evidence. |

**Capstone**  
Design a forecasting evaluation with missing data and distribution shift. Compare point accuracy, calibration and interval coverage across time.

### 6 · Expert

| No. | Subject | Core concepts | Assignment |
| --- | --- | --- | --- |
| 41 | **Experimental inference** | Random assignment, Blocking, Multiplicity adjustment | Pre-register a primary metric, assignment unit and plan for secondary comparisons. |
| 42 | **Off-policy evaluation** | Behavior policy, Target policy, Importance ratio | Estimate a two-action policy value and diagnose an unsupported action. |
| 43 | **Reinforcement learning algorithms** | Temporal difference, Policy gradient, Actor-critic | Compare bootstrapping bias and return variance in a tiny stochastic environment. |
| 44 | **Federated optimization** | Local training, Aggregation, Client drift | Compare equal and sample-weighted aggregation with unequal client distributions. |
| 45 | **Model compression** | Pruning, Quantization, Distillation | Measure quality and memory under two compression choices with matched inputs. |
| 46 | **Distributed model training** | Data parallelism, Tensor parallelism, Pipeline parallelism | Draw a communication timeline for each strategy and identify idle intervals. |
| 47 | **Interpreting predictions** | Permutation importance, Partial dependence, Local explanation | Demonstrate how two correlated features can distort importance rankings. |
| 48 | **Reproducible ML research** | Data lineage, Uncertainty analysis, Sensitivity study | Deliver a reproducible comparison with error slices, interval estimates and a falsifying result. |

**Capstone**  
Reproduce a model comparison with a matched baseline, seed variation, memory budget, ablations and a documented negative result. Provide a precise replication procedure.

## Electrical engineering

### 1 · Beginner

| No. | Subject | Core concepts | Assignment |
| --- | --- | --- | --- |
| 1 | **Electrical quantities and units** | Charge, Current, Voltage | Draw three labeled quantities for a virtual lamp, including units. |
| 2 | **Reading circuit schematics** | Node, Branch, Loop | Redraw a circuit without changing which nodes are connected. |
| 3 | **Ideal circuit elements** | Source, Resistor, Switch | Predict two switch states in an ideal source and resistor loop. |
| 4 | **Resistance and conductance** | Resistance, Conductance, Resistivity | Compare current through two resistors at equal voltage and plot both lines. |
| 5 | **Series networks** | Common current, Series equivalent, Voltage division | Calculate every voltage drop in a three-resistor chain. |
| 6 | **Parallel networks** | Common voltage, Current division, Parallel equivalent | Calculate total and branch currents and verify the sum. |
| 7 | **Energy and efficiency** | Power, Energy, Efficiency | Make an energy ledger for an imaginary solar-powered sensor. |
| 8 | **Measurement fundamentals** | Voltmeter, Ammeter, Loading error | Model a finite-resistance probe and quantify the change in a divider. |

**Capstone**  
Model a DC indicator board with three ideal resistive loads. Predict all branch currents and reconcile supplied and dissipated power.

### 2 · Foundations

| No. | Subject | Core concepts | Assignment |
| --- | --- | --- | --- |
| 9 | **Kirchhoff current analysis** | Incoming current, Outgoing current, Current balance | Use a consistent sign convention to solve a junction with four branches. |
| 10 | **Kirchhoff voltage analysis** | Rise, Drop, Loop balance | Write the same loop equation clockwise and counterclockwise. |
| 11 | **Nodal analysis** | Reference node, Node equation, Supernode | Solve a pair of node voltages and verify one equation by substitution. |
| 12 | **Mesh analysis** | Mesh current, Shared branch, Supermesh | Solve a two-window model and recover the physical branch currents. |
| 13 | **Source transformations** | Thévenin form, Norton form, Port equivalence | Verify a transformed source against three virtual loads. |
| 14 | **Superposition in linear circuits** | Source isolation, Dependent source, Response summation | Demonstrate why adding individual powers can give the wrong total. |
| 15 | **Capacitive storage** | Capacitance, Voltage continuity, Stored energy | Plot charge and energy against voltage for an ideal capacitor. |
| 16 | **Inductive storage** | Inductance, Current continuity, Magnetic energy | Sketch current under a constant voltage and calculate the energy at two times. |

**Capstone**  
Reduce a resistor network to a source equivalent and verify it by nodal analysis under two simulated load values.

### 3 · Intermediate

| No. | Subject | Core concepts | Assignment |
| --- | --- | --- | --- |
| 17 | **First-order transients** | Initial condition, Time constant, Final value | Plot a step response from a nonzero starting voltage. |
| 18 | **AC waveforms and RMS** | Peak value, Peak-to-peak value, RMS value | Compare two waveforms with equal peaks and unequal heating effects. |
| 19 | **Phasors and impedance** | Phasor, Reactance, Impedance | Construct an impedance triangle and infer whether current leads or lags. |
| 20 | **AC power accounting** | Real power, Reactive power, Apparent power | Draw a power triangle and calculate the power factor. |
| 21 | **Frequency-selective filters** | Low-pass response, High-pass response, Band-pass response | Specify pass and stop bands for an audio tone detector. |
| 22 | **Resonant circuits** | Resonance, Bandwidth, Quality factor | Compare two resonators with identical centers and different damping. |
| 23 | **Diode circuit models** | Ideal diode, Constant-drop model, Exponential model | Compare the predicted load voltage under three forward models. |
| 24 | **Transistor operating regions** | Cutoff, Triode region, Saturation region | Draw an idealized MOS output characteristic and mark three operating points. |

**Capstone**  
Specify a simulated sensor filter with a target cutoff. Plot amplitude at three frequencies and estimate settling time.

### 4 · Advanced

| No. | Subject | Core concepts | Assignment |
| --- | --- | --- | --- |
| 25 | **Operational amplifier feedback** | Virtual short, Inverting gain, Saturation | Predict gain and clipping in a simulated amplifier sweep. |
| 26 | **Small-signal analysis** | Bias point, Transconductance, Incremental resistance | Compare the local approximation with a nonlinear curve at two perturbation sizes. |
| 27 | **Analog sampling** | Sample period, Aliasing, Anti-alias filter | Find two sinusoidal inputs with identical uniformly spaced samples. |
| 28 | **Data converters** | Resolution, Quantization error, Clipping | Model an ideal quantizer and contrast rounding with overload. |
| 29 | **Combinational circuit design** | Truth table, Boolean minimization, Propagation delay | Minimize a three-input majority function and compare gate depths. |
| 30 | **Sequential circuit timing** | Setup time, Hold time, Clock skew | Draw a timing diagram and identify a setup failure separately from a hold failure. |
| 31 | **State machine synthesis** | State register, Next-state logic, Output decoder | Specify a sequence detector and explain how it handles overlapping patterns. |
| 32 | **Digital signal processing** | FIR filter, IIR filter, Decimation | Compare the impulse responses of a moving average and an exponential smoother. |

**Capstone**  
Design a virtual acquisition chain. Justify gain, sampling rate, bit depth and conversion time against an explicit input range.

### 5 · Specialist

| No. | Subject | Core concepts | Assignment |
| --- | --- | --- | --- |
| 33 | **Fourier analysis** | Fundamental frequency, Harmonic, Spectral leakage | Compare spectra for exact-bin and off-bin sinusoids of equal amplitude. |
| 34 | **Discrete-time systems** | Unit delay, Convolution, Stability | Derive an impulse response and test absolute summability. |
| 35 | **Closed-loop stability** | Loop gain, Phase margin, Gain margin | Sketch a Bode plot and mark both stability margins for a single crossover. |
| 36 | **State-space circuits** | State variable, State matrix, Output matrix | Derive state equations for a series RLC and select two different outputs. |
| 37 | **Power conversion models** | Buck converter, Boost converter, Inverting buck-boost | Plot ideal gain versus duty for three converter models and state assumptions. |
| 38 | **Electric machine models** | Back EMF, Torque constant, Mechanical power | Plot an ideal motor torque-speed line and locate maximum model power. |
| 39 | **Transmission line behavior** | Characteristic impedance, Reflection, Termination | Draw a bounce diagram for matched and open loads. |
| 40 | **Embedded peripheral interfaces** | GPIO, Timer peripheral, Serial peripheral | Draw a timing model for a periodic sensor read and explain how to detect a missed deadline. |

**Capstone**  
Trace a signal from a sampled sensor through digital filtering and feedback. Analyze quantization, delay, bandwidth and a resonance.

### 6 · Expert

| No. | Subject | Core concepts | Assignment |
| --- | --- | --- | --- |
| 41 | **Noise and dynamic range** | Noise floor, Signal-to-noise ratio, Dynamic range | Separate noise-limited and clipping-limited cases in a virtual receiver. |
| 42 | **Mixed-signal architecture** | Sample and hold, Aperture jitter, Settling time | Allocate an error budget among timing uncertainty, settling and quantization. |
| 43 | **Integrated circuit timing closure** | Critical path, Slack, Retiming | Balance a three-stage datapath and explain the new latency. |
| 44 | **Clock domain crossing** | Synchronizer, Handshake, Asynchronous FIFO | Choose crossing strategies for a flag, command and continuous stream. Defend each choice. |
| 45 | **RF matching networks** | Reflection coefficient, Standing wave, Matching network | Compare two simulated matches across frequency and distinguish amplitude from power ratios. |
| 46 | **Statistical tolerance design** | Worst-case analysis, Root-sum-square estimate, Monte Carlo analysis | Compare a worst-case bound with a sampled distribution and document correlation assumptions. |
| 47 | **Power integrity** | Transient droop, Decoupling, Target impedance | Develop a simulated impedance budget and examine one resonance that exceeds it. |
| 48 | **Electrical design verification** | Corner analysis, Model correlation, Margin analysis | Write a verification dossier for a simulated sensor chain with limits, corners and unresolved risks. |

**Capstone**  
Prepare a verification package for a simulated mixed-signal subsystem. Derive error and timing budgets, compare worst-case with statistical limits and document a failing corner.

## Robotics

### 1 · Beginner

| No. | Subject | Core concepts | Assignment |
| --- | --- | --- | --- |
| 1 | **Anatomy of a robot** | Sensor, Controller, Actuator | Trace a robot’s response to a wall from reading to movement. |
| 2 | **Coordinates and pose** | Position, Orientation, Pose | Draw three poses with identical position and different headings. |
| 3 | **Motion and units** | Displacement, Speed, Acceleration | Plot a virtual trip with a reversal and distinguish distance from displacement. |
| 4 | **Wheels and encoders** | Circumference, Encoder resolution, Slip | Compare predicted distance with simulated position and estimate slip. |
| 5 | **Gears and torque** | Reduction ratio, Torque, Backlash | Compare two simulated reductions for speed, torque and reversal error. |
| 6 | **Robot joints and links** | Revolute joint, Prismatic joint, Rigid link | Sketch a mechanism with both joint types and label each motion. |
| 7 | **Robot behavior diagrams** | State, Guard, Transition | Build a three-state diagram with recovery after a lost observation. |
| 8 | **Simulation fundamentals** | Time step, Initial condition, Trajectory | Repeat a virtual motion at two step sizes and compare the endpoints. |

**Capstone**  
Draw and simulate a rover that detects a marker, stops and resumes. Specify states and test two initial positions.

### 2 · Foundations

| No. | Subject | Core concepts | Assignment |
| --- | --- | --- | --- |
| 9 | **Differential drive** | Straight motion, In-place rotation, Curved travel | Derive wheel commands for a straight line, spin and circular arc. |
| 10 | **Steering geometry** | Wheelbase, Steering angle, Turning radius | Compare two wheelbases under the same steering command. |
| 11 | **Range sensing** | Time of flight, Triangulation, Blind zone | Compare valid detection regions and explain a missing return. |
| 12 | **Inertial measurement** | Gyroscope, Accelerometer, Bias | Integrate a short rate sequence with and without bias compensation. |
| 13 | **Feedback loops** | Reference, Measurement, Correction | Trace five feedback updates for a virtual wheel. |
| 14 | **PID tuning** | Proportional term, Integral term, Derivative term | Compare three simulated step responses and diagnose overshoot and persistent error. |
| 15 | **Robot sensor calibration** | Offset correction, Scale correction, Validation point | Estimate a linear calibration and test it at an unseen point. |
| 16 | **Embedded robot loops** | Polling, Interrupt, Deadline | Budget a loop and describe what happens when sensor updates arrive late. |

**Capstone**  
Simulate differential-drive tracking with a biased sensor. Compare open-loop commands with feedback and document the calibration.

### 3 · Intermediate

| No. | Subject | Core concepts | Assignment |
| --- | --- | --- | --- |
| 17 | **Rigid body transformations** | Translation, Rotation, Composition | Show with a point why translating then rotating differs from reversing the order. |
| 18 | **Forward kinematics** | Joint configuration, Link transform, End-effector pose | Compute the tool pose for two planar links at right angles. |
| 19 | **Inverse kinematics** | Reachability, Multiple solutions, Joint limit | Draw reachable and unreachable targets and compare two valid postures. |
| 20 | **Velocity kinematics** | Jacobian, Singularity, Null motion | Compare the velocity directions available near and far from extension. |
| 21 | **Wheel odometry** | Dead reckoning, Heading drift, Landmark fix | Simulate a square route and explain a closing error. |
| 22 | **Mobile path planning** | Configuration obstacle, Free space, Path cost | Plan two routes after accounting for robot width and compare clearance. |
| 23 | **Occupancy mapping** | Occupied cell, Free cell, Unknown cell | Update a grid with three range rays and retain occluded areas as unknown. |
| 24 | **Trajectory generation** | Waypoint, Time scaling, Jerk | Compare constant-speed and smooth endpoint trajectories for the same waypoints. |

**Capstone**  
Plan a path through a map with a narrow opening. Include body clearance, odometry drift and timed waypoints.

### 4 · Advanced

| No. | Subject | Core concepts | Assignment |
| --- | --- | --- | --- |
| 25 | **Rigid body dynamics** | Inertia, Coriolis coupling, Gravity compensation | Separate acceleration, velocity and gravity terms for a planar arm. |
| 26 | **Contact mechanics** | Normal force, Friction force, Compliance | Draw contact forces on a simulated gripper and estimate deformation. |
| 27 | **Grasp planning** | Force closure, Form closure, Approach clearance | Compare grasp candidates under uncertain friction and limited approach space. |
| 28 | **Camera geometry** | Intrinsic parameters, Extrinsic parameters, Reprojection error | Project known 3D points and diagnose a systematic image shift. |
| 29 | **Visual localization** | Keypoint, Descriptor, Geometric verification | Build a correspondence table and reject geometrically inconsistent matches. |
| 30 | **Kalman filtering** | State prediction, Innovation, Kalman gain | Trace a scalar filter over noisy readings under two assumed noise levels. |
| 31 | **Particle localization** | Particle, Importance weight, Resampling | Represent two possible rooms and show how one observation shifts their weights. |
| 32 | **Simultaneous localization and mapping** | Data association, Loop closure, Graph optimization | Draw a pose graph and analyze the consequence of one false closure. |

**Capstone**  
Build a simulated localization study with two ambiguous landmarks. Compare a single Gaussian estimate with a multimodal particle belief.

### 5 · Specialist

| No. | Subject | Core concepts | Assignment |
| --- | --- | --- | --- |
| 33 | **Nonlinear state estimation** | Linearization, Sigma points, Observability | Compare a local derivative with transformed samples near a curved observation function. |
| 34 | **Motion planning by sampling** | Roadmap, Rapidly exploring tree, Rewiring | Compare a single-query tree with a reusable roadmap in a narrow passage. |
| 35 | **Model predictive control** | Prediction horizon, Stage cost, Receding horizon | Pose a finite-horizon tracking problem with bounded input and explain infeasibility. |
| 36 | **Impedance and admittance control** | Virtual stiffness, Virtual damping, Admittance control | Compare simulated contact responses under two damping choices. |
| 37 | **Robot learning from demonstration** | Behavior cloning, Distribution shift, Dataset aggregation | Design a simulated imitation study with recovery demonstrations and separate test routes. |
| 38 | **Multi-robot task allocation** | Bid, Assignment, Reallocation | Solve a small assignment matrix and compare a greedy choice with minimum total cost. |
| 39 | **Real-time robotics middleware** | Publisher, Subscriber, Service | Draw a middleware graph and define behavior when timestamps arrive out of order. |
| 40 | **Robot uncertainty budgets** | Random noise, Systematic error, Covariance | Separate calibration error from random spread in a repeated localization experiment. |

**Capstone**  
Plan two robots sharing one corridor. Include communication latency, replanning, task assignment and an infeasible scenario.

### 6 · Expert

| No. | Subject | Core concepts | Assignment |
| --- | --- | --- | --- |
| 41 | **Lie groups for robot pose** | SO(3), SE(3), Twist | Compare left and right pose perturbations and state the frame of each increment. |
| 42 | **Operational space control** | Task coordinates, Pseudoinverse, Null-space projection | Construct a redundant planar example and compare minimum-norm and posture-biased solutions. |
| 43 | **Robust pose graph estimation** | Residual, Robust kernel, Gauge fixing | Analyze an inconsistent loop with and without robust weighting and an anchored frame. |
| 44 | **System identification** | Excitation, Parameter fit, Residual validation | Identify a simulated motor model and use an independent input to challenge the fit. |
| 45 | **Sim-to-real evaluation** | Domain randomization, Reality gap, Transfer benchmark | Build a transfer matrix using two simulation models and explain limits of the comparison. |
| 46 | **Hybrid robot dynamics** | Continuous flow, Guard surface, Reset map | Write a bouncing-ball model and test whether event detection misses a crossing. |
| 47 | **Runtime monitoring** | Invariant, Watchdog, Fallback policy | Inject stale observations into a simulation and document what each monitor can detect. |
| 48 | **Autonomous system validation** | Scenario coverage, Failure taxonomy, Acceptance criterion | Deliver a simulated autonomy evaluation with held-out routes, ablations and explicit exclusions. |

**Capstone**  
Defend an autonomous navigation design under uncertain sensing and contact. Combine localization, control, domain variation and monitoring. Include failed runs and explicit limits on transfer.

## Programming

### 1 · Beginner

| No. | Subject | Core concepts | Assignment |
| --- | --- | --- | --- |
| 1 | **Your first Python program** | Source code, Interpreter, Console output | Write a three-line greeting and predict its output before running it. |
| 2 | **Variables and assignment** | Name, Assignment, Reassignment | Trace two names through three assignments and show why changing one may leave the other unchanged. |
| 3 | **Numbers and expressions** | Integer division, Remainder, Precedence | Write a minutes-to-hours converter and verify the remainder for 125 minutes. |
| 4 | **Strings and text** | Concatenation, Indexing, Slicing | Format initials and last names and handle the empty-string case. |
| 5 | **Input and type conversion** | Input, Parsing, Validation | Write a prompt that accepts a quantity, rejects invalid values and explains how to retry. |
| 6 | **Boolean decisions** | Comparison, Conditional branch, Default branch | Write a three-way comparison and test below, equal and above the boundary. |
| 7 | **Iteration with loops** | For loop, While loop, Accumulator | Sum only positive values and trace an empty input. |
| 8 | **Functions and return values** | Parameter, Argument, Return value | Write a pure rectangle function and three example calls including a zero side. |

**Capstone**  
Write a Python quiz that checks three answers, gives feedback and prints a total. Trace a correct, incorrect and empty response.

### 2 · Foundations

| No. | Subject | Core concepts | Assignment |
| --- | --- | --- | --- |
| 9 | **Lists and mutation** | Append, Alias, Shallow copy | Predict how nested lists change under aliasing and shallow copying. |
| 10 | **Dictionaries and sets** | Dictionary, Set, Tuple | Build a word-frequency dictionary and extract its unique vocabulary. |
| 11 | **Files and serialization** | Encoding, Serialization, Context manager | Round-trip a list of fictional books through JSON and verify names with accents. |
| 12 | **Exceptions and recovery** | Raise, Except, Finally | Build a parser that reports failed rows without discarding valid ones. |
| 13 | **Debugging techniques** | Reproduction, Breakpoint, Traceback | Diagnose an off-by-one loop and preserve the failing input as a test. |
| 14 | **Automated testing** | Unit test, Integration test, Boundary case | Write a test table for a range validator including both endpoints and an invalid type. |
| 15 | **Version control with Git** | Commit, Branch, Merge | Sketch a project history with two branches and explain how to resolve an overlapping edit. |
| 16 | **Object-oriented design** | Class, Instance, Method | Implement an inventory item whose count cannot become negative through its public methods. |

**Capstone**  
Create a small file-backed inventory program. Handle malformed records, write boundary tests and document a sequence of commits.

### 3 · Intermediate

| No. | Subject | Core concepts | Assignment |
| --- | --- | --- | --- |
| 17 | **Algorithmic growth** | Constant time, Linear time, Quadratic time | Compare a nested duplicate search with a set-based version using operation counts. |
| 18 | **Recursion and stacks** | Base case, Recursive step, Call stack | Trace a recursive sum, then rewrite it as a loop. |
| 19 | **Searching sorted data** | Linear scan, Binary search, Loop invariant | Implement lower-bound search and test duplicates and an empty sequence. |
| 20 | **Sorting strategies** | Insertion sort, Merge sort, Quicksort | Trace all three strategies and identify when equal keys retain order. |
| 21 | **Stacks queues and heaps** | Stack, Queue, Priority queue | Simulate the same job stream under three removal policies. |
| 22 | **Trees and graph structures** | Tree, Adjacency list, Adjacency matrix | Encode a transit graph two ways and compare memory and lookup costs. |
| 23 | **Dynamic programming** | Subproblem, Memoization, Tabulation | Solve minimum-cost grid travel with both top-down and bottom-up implementations. |
| 24 | **Relational queries with SQL** | Selection, Join, Aggregation | Design a two-table schema and write a query that includes categories with zero records. |

**Capstone**  
Implement a search over a catalog and compare two data structures. Justify complexity and verify duplicate handling.

### 4 · Advanced

| No. | Subject | Core concepts | Assignment |
| --- | --- | --- | --- |
| 25 | **Web document architecture** | Semantic HTML, CSS, DOM | Build a keyboard-navigable reading list and explain the document order. |
| 26 | **JavaScript event handling** | Listener, Bubbling, Delegation | Use one handler for a dynamic list and distinguish the clicked item from its container. |
| 27 | **Typed interfaces** | Type annotation, Generic parameter, Narrowing | Specify a result type for success and failure and handle both cases exhaustively. |
| 28 | **HTTP service contracts** | Resource, Representation, Status code | Design a paginated catalog contract with missing-item and empty-page examples. |
| 29 | **Asynchronous programming** | Promise, Await, Event loop | Compare sequential and concurrent loading with a slow response and a failure. |
| 30 | **Memory and references** | Stack frame, Heap allocation, Garbage collection | Draw object reachability across two calls and explain why a retained reference keeps memory alive. |
| 31 | **Concurrency primitives** | Mutex, Semaphore, Condition variable | Specify a bounded producer-consumer queue and its waiting conditions. |
| 32 | **Operating system scheduling** | Process, Thread, Context switch | Trace round-robin scheduling and compare response time for two quantum sizes. |

**Capstone**  
Design an accessible web client with a typed service contract. Trace concurrent requests and make error states recoverable.

### 5 · Specialist

| No. | Subject | Core concepts | Assignment |
| --- | --- | --- | --- |
| 33 | **Transactions and isolation** | Atomicity, Isolation, Durability | Trace two interleaved reservations and identify the invariant that must hold. |
| 34 | **Database index structures** | B-tree, Hash index, Covering index | Compare an equality lookup and an ordered range query with two index layouts. |
| 35 | **Distributed coordination** | Leader, Quorum, Term | Draw intersecting majorities and explain a partition that prevents progress. |
| 36 | **Caching and consistency** | Cache hit, Eviction, Invalidation | Trace an LRU cache and design a strategy for source updates. |
| 37 | **Message-driven systems** | Delivery acknowledgment, Deduplication, Backpressure | Design a consumer that can resume after interruption without duplicating an output. |
| 38 | **Compiler front ends** | Lexer, Parser, Semantic analysis | Tokenize a small expression, draw its syntax tree and explain one invalid expression. |
| 39 | **Functional programming** | Pure function, Higher-order function, Fold | Replace mutable shared state with a pure transformation pipeline and verify equivalent results. |
| 40 | **Software architecture** | Module boundary, Dependency inversion, Adapter | Draw dependencies for a learning platform that can swap storage providers without rewriting grading. |

**Capstone**  
Design a queue-backed catalog service. Analyze duplicate deliveries, stale caches and concurrent edits under explicit transaction assumptions.

### 6 · Expert

| No. | Subject | Core concepts | Assignment |
| --- | --- | --- | --- |
| 41 | **Static program analysis** | Control-flow graph, Data-flow analysis, Fixed point | Compute live variables across a branch and loop until the sets stabilize. |
| 42 | **Language semantics** | Environment, Closure, Evaluation strategy | Trace shadowing in a nested function and compare eager with delayed evaluation. |
| 43 | **Memory ownership** | Ownership, Borrowing, Lifetime | Sketch an ownership-aware parser that returns views into caller-owned input. |
| 44 | **Parallel algorithm design** | Work, Span, Parallelism | Draw a parallel reduction tree and justify its work and dependency depth. |
| 45 | **Performance engineering** | Profiling, Benchmarking, Bottleneck analysis | Create a repeatable benchmark, report variation and explain a misleading average. |
| 46 | **Reliability engineering** | Service indicator, Service objective, Error budget | Write an objective for a course service and construct a failure report with recovery evidence. |
| 47 | **Formal software specification** | Precondition, Postcondition, Representation invariant | Specify a bounded queue and justify preservation of its representation invariant after enqueue. |
| 48 | **Production system design** | Capacity model, Failure isolation, Migration plan | Defend a multi-tenant learning service design with capacity estimates, failure tests, observability and rollback. |

**Capstone**  
Specify a distributed course platform. Prove one queue invariant, model capacity under bursts and defend a migration plan with measurable rollback criteria.

## Original subjects

These 24 subjects retain their original 136 lessons. Find them under All subjects → Original 24. Their labs and two introductory engineering tracks remain available.

| Subject | Lessons |
| --- | --- |
| Algebra Foundations | Number sense, Operation fluency, Fraction equivalence, Negative values, Expressions, One-step equations, Multi-step equations, Functions + graphs |
| Conversational Spanish | Greetings + courtesy, Nouns + articles, Present-tense verbs, Question patterns, Needs + objects, Past events, Listening + repair, Connected conversation |
| Web Development | HTML structure, CSS layout, JavaScript fundamentals, DOM + events, State + rendering, Async data, Application architecture, Build + ship |
| AI Literacy | What AI systems do, Task framing, Verification, Bias + representation, Privacy + data, Human-AI collaboration, Build with AI, Govern + decide |
| Space science | Gravity, Staying in orbit, Day and night, Moon phases |
| Reading skills | First sounds, Words that rhyme, Story order, Reading for clues |
| Everyday math | Counting sets, Adding together, Taking away, Equal groups |
| Light & color | Three lights, Adding colors, Shades of gray, Design for clarity |
| Ecology | Where energy enters, Food chains, Ripple effects, Matter cycles |
| Geography | Cardinal directions, Latitude and longitude, Map scale, Reading terrain |
| Physics | Measuring motion, Average speed, Predicting distance, Reading distance graphs |
| Geometry | Angles, Perimeter, Rectangle area, Triangle area |
| AI foundations | States and actions, Path cost, Exploring a frontier, Heuristics and A*, Expected value, Policies and rewards |
| Data & statistics | Rows and features, Mean and median, Spread and scale, Conditional probability, Precision and recall, Decision thresholds |
| Machine learning | Learning from examples, Training and evaluation, Linear regression, Measuring loss, Gradient descent, Generalization |
| Neural networks | Weighted sums, Activation functions, Layers and shapes, Decision boundaries, Backpropagation, Training behavior |
| Language models | Tokens and context, Embeddings, Scaled dot-product attention, Causal prediction, Temperature and sampling, Retrieval and grounding |
| AI agents | Workflows and agents, Tool contracts, Working context and memory, Reliable retries, Review gates, Testing an agent |
| Electrical fundamentals | Charge and current, Electric potential, Resistance and units, Ohm’s law, Power and energy, Reading a schematic |
| Circuit analysis | Series resistance, Parallel branches, Current at a junction, Voltage around a loop, Voltage dividers, Equivalent sources |
| Electronics | Capacitors and charge, RC charging, A one-way model, Transistor switching, Amplifier gain, Feedback amplifiers |
| AC & signals | Frequency and period, Amplitude and RMS, Phase and delay, Frequency-dependent opposition, RC filters, Sampling and aliasing |
| Digital logic | Binary place value, AND, OR and NOT, XOR and complements, Binary addition, Choosing a signal, State and clocks |
| Robotics & control | Closing the loop, Setpoint and error, Proportional control, Overshoot and settling, Integral and derivative terms, Sampling and noise |
