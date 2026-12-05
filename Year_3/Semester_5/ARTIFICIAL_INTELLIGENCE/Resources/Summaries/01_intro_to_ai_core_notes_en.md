# 01 — Introduction to Artificial Intelligence (SOS Core Notes)

> **Sources:** `Lectures/lecture_01_intro_to_ai.pdf` (Instructor: Chrysostomos Stylios, Dept. of Informatics & Telecommunications, University of Ioannina) and `Resources/Notes/01_intro_to_ai.md`
> **Course Pillar:** Pillar 1 — Foundations, History, Approaches & Computational Intelligence
> **Purpose:** Concise, complete exam-ready study notes covering all definitions, comparisons, formulas, landmark systems, worked examples, and exam traps from Lecture 01.

---

## 1. Core Concepts & Key Definitions (SOS)

### 1.1 The Four Approaches to Defining AI (2x2 Matrix — Russell & Norvig)

Definitions of Artificial Intelligence (`AI`) are organized along **two orthogonal dimensions** (Slides 5, 8):
- **Object of Study:** *Thought Processes & Reasoning* vs. *Behavior & Action*.
- **Success Criterion:** *Human Performance* (empirical comparison with humans) vs. *Rationality* (ideal mathematical/logical standard).

| | **Human Standard (`Humanly`)** | **Rational Standard (`Rationally`)** |
|---|---|---|
| **Thought (`Thinking`)** | **1. Thinking Humanly**<br>Cognitive Modeling Approach / Cognitive Science | **3. Thinking Rationally**<br>"Laws of Thought" Approach / Formal Logic |
| **Behavior (`Acting`)** | **2. Acting Humanly**<br>Turing Test Approach | **4. Acting Rationally**<br>Rational Agent Approach |

**Core idea of each approach:**
1. **Thinking Humanly (Cognitive Modeling):** Tied to **Cognitive Science**, which combines **AI computational models** with **experimental techniques from psychology** to construct **precise and experimentally testable theories of the workings of the human mind**. Intermediate reasoning steps—not just final outputs—must match human cognition.
2. **Acting Humanly (Turing Test):** An operational, behaviorist criterion: a system is intelligent if its external behavior is **indistinguishable from human behavior** under blind examination, regardless of its internal mechanism.
3. **Thinking Rationally ("Laws of Thought"):** Grounded in **Aristotelian syllogisms** and **formal logic**, which codify sound inference rules guaranteeing true conclusions from true premises:
   $$(\text{All humans are mortal}) \land (\text{Socrates is a human}) \models (\text{Socrates is mortal})$$
   *Two main practical obstacles:* (a) difficulty formalizing informal, uncertain everyday knowledge into logical notation, and (b) the computational gap between solving a problem in principle and solving it in practice (combinatorial explosion).
4. **Acting Rationally (Rational Agents):** Focuses on agents that select actions achieving the **best (expected) outcome**.
   - **Critical SOS point (Slide 8):** *"Action does not necessarily require thought."* **Reflex actions** (e.g., immediately pulling away from danger) are rational without requiring slow, explicit logical deliberation. Thus, rational action is **more general** than rational thinking.

---

### 1.2 The Turing Test & Total Turing Test

- **Proposer & Year:** **Alan Turing (1913–1954)**, widely regarded as the father of AI, in **1950** (Slides 5–7).
- **Mechanism:** A **Human Interrogator** poses a series of questions (via a text interface behind a barrier) to a **Human** and an **AI System**, without knowing beforehand which is which. If at the end the interrogator **cannot reliably distinguish the human from the machine**, the machine passes the test and is considered intelligent. (Slide 6 example conversational system / chatbot: **`Mitsuku`** by Pandorabots).

| Test Level | Required Scientific Fields (SOS) | Role of Each Field |
|---|---|---|
| **Basic Turing Test**<br>*(4 fields — text-only)* | 1. **Natural Language Processing (`NLP`)** | Understanding questions and generating natural responses |
| | 2. **Knowledge Representation (`KR`)** | Structured storage of prior knowledge and dialogue information |
| | 3. **Automated Reasoning** | Using stored knowledge to answer questions and draw new conclusions |
| | 4. **Machine Learning (`ML`)** | Adapting to new circumstances and detecting/extrapolating patterns |
| **Total Turing Test**<br>*(+2 additional = 6 fields — images & physical objects)* | 5. **Machine Vision / Computer Vision** | Recognizing and interpreting images and physical objects |
| | 6. **Robotics** | Physically manipulating objects and moving in space |

> **Supplementary Depth (Beyond Slides):** John Searle's **Chinese Room** thought experiment (1980) challenges equating syntactic symbol manipulation (passing the Turing Test) with genuine semantic understanding. This underpins the distinction between **Weak AI** (machines that *act as if they were* intelligent in specific tasks) and **Strong AI** (machines possessing genuine mind and consciousness).

---

### 1.3 Classic Academic Definitions & the Recursive/Circularity Problem (Slide 9)

| Authors | Core Definition | Approach Alignment | Critique / SOS Exam Point |
|---|---|---|---|
| **Rich & Knight** | Study of how to make computers do things at which, *at the moment (today)*, people are better | `Acting Humanly` (pragmatic) | **Time-dependent moving target** (due to *"today"* — the *AI Effect*) |
| **Winston** | Study of the computations/processes that make it possible to **perceive, reason, and act** | `Acting / Thinking Rationally` | **Non-circular**, structurally clear; directly aligns with the agent loop |
| **Luger** | Branch of computer science concerned with the automation of *intelligent behavior* | `Acting Humanly / Rationally` | **Recursive / circular**: relies on the undefined term *"intelligent behavior"* |
| **Dean, Allen & Aloimonos** | Design and study of computer programs that exhibit *intelligent behavior* | `Acting Humanly / Rationally` | **Recursive / circular**: emphasizes software, but still invokes *"intelligent behavior"* |
| **Ginsberg** | Creation of *intelligent artifacts* | `Acting Rationally` (engineering) | Ultra-concise but **purely recursive** (defines AI via *"intelligent"*) |

**Why a "Recursive / Circular Definition" is problematic:** It defines *Artificial Intelligence* by invoking *"intelligent behavior"* or *"intelligent artifacts"*, merely deferring the question to the equally difficult and unstandardized definition of **intelligence** itself.

---

### 1.4 The Two Fundamental Paradigms of AI (Slide 26)

1. **Classical or Symbolic Approach (`Symbolic AI`):** Based on **understanding mental processes** and simulating human intelligence via **algorithms** and **knowledge-based systems** (explicit symbols, rules, logic, search).
2. **Connectionist or Non-Symbolic Approach (`Connectionist AI`):** Based on **mimicking the biological functioning of the brain**, using **neuromorphic** or **artificial neural networks** where knowledge emerges in distributed synaptic weights learned from data.

---

### 1.5 AI Subfields & Course Structure (Slides 4, 10)

- **7 Core Subfields (Slide 10 diagram):** `Robotics`, `Vision`, `Natural Language`, `Understanding`, `Expert Systems`, `Artificial Neural Systems`, `Speech`.
- **Key Application Areas (Slide 10 list):** Natural Language Processing, Machine Vision, Machine Learning, Autonomous Robots, Expert Systems, Knowledge Systems, Theorem Proving, Action Planning and Scheduling.
- **5 Course Axes (16 topics, Slide 4):** (1) Foundations & History, (2) Problem Solving (Uninformed/Informed Search, CSP, Game Playing), (3) Knowledge & Logic (Propositional & First-Order Logic), (4) Knowledge Representation, Ontologies, Semantic Web, Expert Systems, (5) Planning, NLP, Machine Vision, Robotics, Philosophical Issues.

---

### 1.6 Supplementary Formalization: Rational Agents, `PEAS` & Architectures *(Beyond Slides — Russell & Norvig, Ch. 2)*

- **Agent:** Perceives its environment through **sensors** and acts upon it through **actuators**.
- **Agent Function & Implementation:**
  $$f : \mathcal{P}^* \to \mathcal{A} \qquad \text{and} \qquad \text{Agent} = \text{Architecture} + \text{Program}$$
  where $\mathcal{P}^*$ is the set of all percept histories and $\mathcal{A}$ is the set of available actions.
- **Rational Choice:** Maximizing expected performance given percept history and built-in knowledge:
  $$a^* = \arg\max_{a \in \mathcal{A}} \mathbb{E}\big[U(\text{environment after } a) \mid \text{percept history, knowledge}\big]$$
- **`PEAS` Specification:** **`P`** (`Performance Measure`), **`E`** (`Environment`), **`A`** (`Actuators`), **`S`** (`Sensors`).
- **6 Environment Dimensions:** Fully vs. Partially Observable · Deterministic vs. Stochastic · Episodic vs. Sequential · Static vs. Dynamic · Discrete vs. Continuous · Single-Agent vs. Multi-Agent.
- **5 Agent Architectures:** (1) `Simple Reflex`, (2) `Model-Based Reflex` (maintains internal state), (3) `Goal-Based` (search/planning), (4) `Utility-Based` (utility function under uncertainty/conflicting goals), (5) `Learning Agent` (4 components: *Critic*, *Learning Element*, *Performance Element*, *Problem Generator*).

---

## 2. Critical Arguments, Comparisons & Trade-offs

### 2.1 Comparison of the Four AI Approaches

| Approach | Success Criterion | Core Tools / Disciplines | Strengths | Limitations |
|---|---|---|---|---|
| **Thinking Humanly** | Match internal processes with the human mind | Cognitive models, Experimental Psychology | Testable scientific theories of human cognition | Hard to inspect internal human thought; not always optimal engineering |
| **Acting Humanly** | Indistinguishable external behavior (Turing Test) | `NLP`, `KR`, Reasoning, `ML` (+ Vision, Robotics) | Clear operational benchmark; unifies major AI subfields | Encourages mimicking human flaws and deception over optimal performance |
| **Thinking Rationally** | Logical validity of inferences ("Laws of Thought") | Aristotelian syllogisms, Formal Logic (`PL`, `FOL`) | Mathematical rigor and provable soundness | Hard to formalize informal/uncertain knowledge; combinatorial explosion |
| **Acting Rationally** | Best expected outcome (Rational Agent) | Decision theory, Search, Planning, `ML`, Reflexes | More general than logic (covers action without thought); mathematically clear | Requires careful performance measure; full rationality often intractable (bounded rationality) |

### 2.2 Classical (Symbolic) vs. Connectionist (Non-Symbolic) AI

| Dimension | Classical / Symbolic (`Symbolic AI`) | Connectionist / Non-Symbolic (`Connectionist`) |
|---|---|---|
| **Inspiration** | Understanding higher mental processes (Top-Down) | Mimicking biological brain structure/function (Bottom-Up) |
| **Representation** | Explicit symbols, logical formulas, rules, knowledge bases | Distributed synaptic weights in neuromorphic / neural networks |
| **Solving Mechanism** | Search algorithms, logical inference, planning | Learning from examples, pattern recognition |
| **Explainability** | High (explicitly traceable rules and reasoning steps) | Low ("black box" behavior) |
| **Noise & Sensory Robustness** | Low without preprocessing or probabilistic extensions | High (images, speech, real-time camera streams) |
| **Lecture 01 Examples** | `IBM Deep Blue`, `NASA Remote Agent`, `D.A.R.T.` | `ALVINN`, `DeepMind Atari` (hybridized with search in `AlphaGo`) |

> **Core Takeaway:** The two paradigms are **complementary**, not mutually exclusive—Connectionist AI excels in perception and continuous sensorimotor control (`ALVINN`), whereas Symbolic AI excels in explicit planning, constraint enforcement, and explainability (`D.A.R.T.`).

### 2.3 Game Milestones vs. "Recent Human Victory" (Slides 2–3, 12)

The sequence of Lecture 01 milestones highlights both AI breakthroughs and persistent boundaries:
1. **`IBM Deep Blue` (1997) — Chess:** Defeated world champion Garry Kasparov ($3.5\text{--}2.5$). Full information, closed rules, symbolic search.
2. **`IBM Watson` (2011) — `Jeopardy!`:** Defeated human champions. `NLP` and large-scale factual/encyclopedic retrieval.
3. **`DeepMind Atari` (2015) — Video Games:** Human-level performance across many Atari games (raw visual input + deep reinforcement learning).
4. **`AlphaGo` (2016) — Go:** Defeated world champion despite massive state space (neural networks + tree search).
5. **`CMU Libratus` (2017) — Poker:** Defeated top human professionals in an **imperfect-information** game (hidden cards, probabilities, bluffing).
6. **`IBM Project Debater` vs. Harish Natarajan (Feb 2019) — "Recent Human Victory":** In a live public debate, **the human won**.
   - **Exam argument:** Unlike Go (closed formal rules, full observability) and `Jeopardy!` (specific factual answers), open-domain public debate demands value judgment, common sense, pragmatic understanding, persuasion, and real-time rhetorical rebuttal.

---

## 3. Formulas, Mechanisms & Landmark Systems

### 3.1 Combinatorial Explosion of Search Spaces & Heuristics (Slide 13 — SOS)

Representative search problems: **crossword construction**, **chess**, **vacation planning**.

For a Greek crossword with an alphabet of $k = 24$ letters and $n$ blank (white) squares, the raw search space size and brute-force time complexity are:

$$|S(n)| = k^n = 24^n = 10^{n \cdot \log_{10}(24)}, \quad \log_{10}(24) \approx 1.3802, \quad \text{Complexity: } O(24^n)$$

Given a computer evaluating $r$ states per second (e.g., $r = 10^9\text{ s}^{-1}$) and $1\text{ year} \approx 3.15576 \times 10^7\text{ s}$:

$$T_{\text{sec}}(n) = \frac{|S(n)|}{r}, \qquad T_{\text{yr}}(n) = \frac{T_{\text{sec}}(n)}{3.15576 \times 10^7}$$

| Problem (Slide 13) | Expression | Search Space Size | Time at $10^9$ states/s | Practical Brute-Force Solvability |
|---|---|---|---|---|
| $2 \times 2$ crossword ($n = 4$) | $24^4$ | $331\,776 \approx 3.3 \times 10^5$ | $\approx 0.33\text{ ms}$ | Immediately solvable |
| $5 \times 5$ crossword with $6$ black cells ($n = 19$) | $24^{19}$ | $\approx 1.7 \times 10^{26}$ | $\approx 5.31 \times 10^9\text{ years}$ | Intractable (exceeds age of Earth) |
| Chess (distinct games) | $\sim 10^{160}$ | $\sim 10^{160}$ | $\approx 3.17 \times 10^{143}\text{ years}$ | Intractable without heuristics / pruning |
| Crossword with $200$ white cells ($n = 200$) | $24^{200}$ | $\approx 1.1 \times 10^{276}$ | $\approx 3.49 \times 10^{259}\text{ years}$ | Completely intractable |

- **Fundamental Slide 13 Q&A (SOS):**
  - *Question:* How can difficult search problems (with very large search spaces) be solved relatively easily?
  - *Answer:* **Through the use of heuristic methods** (incorporating domain knowledge, e.g., assigning valid dictionary words instead of single letters, prioritizing tightly constrained slots, and pruning dead ends).

### 3.2 Step-by-Step Operational Procedures

1. **Turing Test Protocol:**
   1. Randomly and secretly assign `{Human, Machine}` to anonymous channels `{A, B}`.
   2. Conduct iterative rounds of questions $q_t$ by the interrogator (text in Basic; images/physical objects in Total).
   3. Machine processing pipeline: `NLP` (parse) $\to$ `KR` (retrieve/update) $\to$ Automated Reasoning $\to$ `ML` (adapt) $\to$ `NLP` (generate response), plus Vision/Robotics in Total Test.
   4. Interrogator declares final identification guess.
   5. **Pass (`PASS`):** Interrogator fails to reliably distinguish machine from human (near 50% chance).

2. **Autonomous Closed-Loop Planning (`NASA Remote Agent`, 1998–2001 — Slide 11):**
   1. Receive high-level goals specified from Earth (e.g., photographing comets).
   2. **Generate action plans (`Planning`)** autonomously onboard the spacecraft.
   3. **Monitor execution (`Execution Monitoring`)** continuously.
   4. Detect deviations/faults $\to$ **Take corrective actions & replan** (essential due to deep-space communication latency).
   *(Similarly, Slide 16's `D.A.R.T.` architecture cycles through: Objectives/Resources/Constraints $\to$ Planning $\to$ Scheduling $\to$ Execution Monitoring $\to$ Replanning $\to$ Rescheduling.)*

3. **Autonomous Driving via Imitation Learning (`ALVINN` — Slide 14):**
   1. Observe a human driver (supervised imitation training).
   2. Input: live visual feed from onboard **cameras**.
   3. Model: **single-hidden-layer neural network**.
   4. Output: **steering direction** to keep the vehicle on the road ($2\,850\text{ km}$ across the USA, **$98\%$ autonomy**).

### 3.3 Landmark AI Systems & Robotics Quick Reference (Slides 2–3, 6, 11–25)

| System / Robot | Organization / Year | Domain | Key Exam Fact (SOS) |
|---|---|---|---|
| `IBM Deep Blue` | IBM (1997) | Games | Beat Garry Kasparov in chess with score **$3.5\text{--}2.5$** |
| `IBM Watson` | IBM (2011) | `NLP` / Knowledge | Defeated human champions on `Jeopardy!` |
| `DeepMind Atari` | DeepMind (2015) | Games / `ML` | Human-level performance on many Atari games |
| `AlphaGo` | DeepMind (2016) | Games | Defeated world Go champion |
| `CMU Libratus` | CMU (2017) | Games | Defeated top human poker players (imperfect information) |
| `IBM Project Debater` | IBM (Feb 2019) | Debate / `NLP` | Live debate against Harish Natarajan — **human victory** |
| `Mitsuku` | Pandorabots | `Turing Test` | Conversational chatbot mimicking human dialogue |
| `NASA Remote Agent` | NASA (1998–2001) | Autonomous Planning | 1st autonomous spacecraft planning program (plans, monitoring, corrections) |
| `ALVINN` | CMU | Autonomous Control | **$1$-hidden-layer** neural network, cameras, **$2\,850\text{ km}$**, **$98\%$ autonomy** |
| Medical Diagnosis | Multiple | Diagnosis | **Probabilistic analysis** matching experienced clinicians; some freely available online |
| `D.A.R.T.` | DARPA (1991) | Logistics Planning | Persian Gulf War: **$50\,000$** vehicles/cargo/people; **hours vs. weeks**; paid back **$30$ years** of US AI investments |
| `Verbmobil` | DFKI | Speech Understanding | Real-time context-dependent automatic speech translation (**German–English–Japanese**) |
| `HipNav` | CMU (1996) | Medical Robotics | Micro-surgery: reduces misplacement risk in total hip replacement surgery |
| `SDR-4X`, `AIBO`, `QRIO` | SONY | Entertainment Robots | `SDR-4X` (biped), `AIBO` (dog: autonomy, speech, emotion), `QRIO` (dances, **$10\,000$ words** JP/EN/GR) |
| `Honda` (ASIMO) & `HOAP` | Honda / Fujitsu | Humanoid Robots | `HOAP` (*Humanoid for Open Architecture Platform*): moves head/waist/arms, connects to PC |
| `ROBONAUT` | NASA / DARPA | Space Robotics | Maintains `Hubble` Space Telescope mounted on the space shuttle robotic arm |
| `RoboCup` | International | Autonomous Robots | Annual robot soccer; goal by **$2050$** to defeat human world champion team |
| `Nadine` | NTU Singapore | Social Robotics | Humanoid receptionist: greets visitors, **remembers names and past conversations** |
| `Sophia` | Hanson Robotics (2015) | Social Robotics | Public interviews, clever responses, selects among **$50$ facial expressions** |
| `Boston Dynamics` | Boston Dynamics | High Mobility | Animal-like and humanoid robots with top-tier dynamic locomotion |

---

## 4. Exam-Style Worked Examples

### Worked Example 1: Crossword Combinatorial Explosion & Hardware Speedup Limits
**Problem:** For a Greek crossword ($k = 24$, $\log_{10}(24) \approx 1.3802$), compute the search space $|S(n)|$ and exhaustive search time at $r = 10^9$ states/s ($1\text{ year} \approx 3.156 \times 10^7\text{ s}$) for: (a) a $2 \times 2$ grid with no black cells, (b) a $4 \times 4$ grid with $4$ black cells, (c) Slide 13's $5 \times 5$ grid with $6$ black cells. Show why a $10^6\times$ hardware speedup cannot solve (c).

**Solution:**
1. **(a) $n = 2 \times 2 = 4$:** $|S(4)| = 24^4 = 331\,776 \approx 3.32 \times 10^5$. Time: $T = \frac{3.32 \times 10^5}{10^9} \approx 0.33\text{ ms}$.
2. **(b) $n = 4 \times 4 - 4 = 12$:** $\log_{10}(24^{12}) = 12 \times 1.38021 = 16.5625 \implies |S(12)| \approx 3.65 \times 10^{16}$. Time: $T = 3.65 \times 10^7\text{ s} \approx 1.16\text{ years}$.
3. **(c) $n = 5 \times 5 - 6 = 19$:** $\log_{10}(24^{19}) = 19 \times 1.38021 = 26.2240 \implies |S(19)| \approx 1.675 \times 10^{26} \approx 1.7 \times 10^{26}$. Time: $T = 1.675 \times 10^{17}\text{ s} \approx 5.31 \times 10^9\text{ years}$.
4. **$10^6\times$ hardware speedup:** Time for $n = 19$ remains $5\,310\text{ years}$. Adding just $5$ more white cells multiplies the space by $24^5 \approx 8 \times 10^6$, completely wiping out the hardware gain. Thus, **heuristic methods** (e.g., whole-word dictionary assignment and constraint-guided pruning) are essential.

### Worked Example 2: Classifying Systems by the 4 Approaches & Turing Test Fields
- **`Mitsuku`** $\to$ `Acting Humanly` (targets Basic text Turing Test; relies mainly on `NLP` and pattern/knowledge rules; lacks Vision and Robotics).
- **`IBM Deep Blue`** $\to$ `Acting Rationally` (maximizes win probability via massive search, does not mimic human intuition; does not target Turing Test—lacks `NLP`, general `ML`, Vision, Robotics).
- **`NASA Remote Agent`** $\to$ `Acting Rationally` (autonomous planning/monitoring/correction; secondarily leverages logical planning from `Thinking Rationally`).
- **`Sophia`** $\to$ `Acting Humanly` (human-like social interaction, $50$ expressions; incorporates aspects of `NLP`, Vision, and partial Robotics, but lacks full general reasoning and physical manipulation for the Total Turing Test).
- **`IBM Project Debater`** $\to$ Hybrid `Acting Humanly` & `Acting Rationally` (persuading a human audience via structured arguments).
- **Experimental psychology cognitive model (human reaction times & memory errors)** $\to$ `Thinking Humanly` (faithful replication of human mental processes).

### Worked Example 3: Agree/Disagree Exam Judgment Questions
1. *"Ginsberg's definition ('creation of intelligent artifacts') is rigorous and non-circular."* $\to$ **DISAGREE.** It is a classic **recursive/circular definition** (Slide 9) because it uses *"intelligent"* without defining intelligence.
2. *"Every rational action must be preceded by logical reasoning."* $\to$ **DISAGREE.** Action does not necessarily require thought (Slide 8): **reflex actions** achieve optimal outcomes without deliberate reasoning.
3. *"Excellent `NLP` and a large database alone suffice to pass the Basic Turing Test."* $\to$ **DISAGREE.** All **4 fields** are required (Slides 5, 7): **Automated Reasoning** (inferring new conclusions) and **Machine Learning** (adapting to novel patterns/conditions) are missing.
4. *"`D.A.R.T.` shows that AI only holds value in academic board games."* $\to$ **DISAGREE.** `D.A.R.T.` (1991 Persian Gulf War) scheduled $50\,000$ vehicles/cargo/people in hours instead of weeks, paying back $30$ years of US AI investments (Slide 16).

### Worked Example 4: Choosing Symbolic vs. Connectionist AI & Supplementary `PEAS`
- **`ALVINN` $\to$ Connectionist:** Raw, continuous, noisy camera inputs across $2\,850\text{ km}$ of roads; writing exhaustive explicit `IF-THEN` pixel rules is practically impossible.
- **`D.A.R.T.` $\to$ Symbolic AI:** Hard combinatorial constraints (capacities, routes, deadlines) across $50\,000$ entities requiring verifiable correctness and rapid `replanning`, which a pure neural network cannot strictly guarantee.

| `PEAS` / Property *(Suppl.)* | `ALVINN` (Autonomous Vehicle) | `D.A.R.T.` (Logistics Planning) |
|---|---|---|
| **`P` / `E`** | Stay in lane, safety, $98\%$ autonomy / US highways ($2\,850\text{ km}$) | Plan speed, deadlines, resource use / Bases, ports, $50\,000$ vehicles-cargo-people |
| **`A` / `S`** | Steering mechanism / Onboard cameras, steering sensors | Issuing & revising transport plans / Inventory DBs, requests, delay reports |
| **Environment** | Partially observable, Stochastic, Sequential, Dynamic, **Continuous**, Multi-agent | Partially observable, Stochastic in execution, Sequential, Dynamic/Semidynamic, **Discrete**, Multi-unit coordination |

---

## 5. Common Pitfalls & Final SOS Checklist

### 6 Common Exam Traps
1. **Confusing 4 vs. 6 fields of the Turing Test:** *Machine Vision* and *Robotics* belong **only to the Total Turing Test**, not the Basic (text-only) test, which requires exactly 4 fields.
2. **Equating Rational Action with Rational Thinking:** Rational action does **not** always require deliberate thought (reflex actions, Slide 8).
3. **Confusing `Thinking Humanly` with `Acting Humanly`:** The `Turing Test` belongs to **`Acting Humanly`** (external behavior); Cognitive Science belongs to **`Thinking Humanly`** (internal mind mechanisms).
4. **Base $24$ and exponent $19$ in the Slide 13 crossword:** Base is **$24$** (Greek alphabet, not $26$), and the $5 \times 5$ grid has $25 - 6 = 19$ white squares ($24^{19} \approx 1.7 \times 10^{26}$).
5. **Outcome of `IBM Project Debater` (Feb 2019):** Unlike `Deep Blue`, `Watson`, `Atari`, `AlphaGo`, and `Libratus`, **the human won** (Harish Natarajan).
6. **Synonyms of the two paradigms (Slide 26):** **Classical = Symbolic** (algorithms & knowledge-based systems) vs. **Connectionist = Non-Symbolic** (biological brain mimicry, neuromorphic/neural networks).

### Final SOS Exam Checklist (Must-Know Items)
- [ ] Reproduce the $2 \times 2$ matrix of the **4 AI approaches** with definition, criterion, strength, and limitation for each.
- [ ] Explain the **Turing Test** (Alan Turing, $1950$), its protocol, the **4 Basic fields**, and the **+2 Total fields**.
- [ ] Explain why **Ginsberg**, **Luger**, and **Dean–Allen–Aloimonos** give **recursive definitions**, and contrast **Rich & Knight** (*"today"*) with **Winston**.
- [ ] State the **combinatorial explosion** figures ($24^4$, $24^{19}$, $24^{200}$, $\sim 10^{160}$) and the key solution: **heuristic methods**.
- [ ] Compare **Classical/Symbolic** vs. **Connectionist/Non-Symbolic** approaches.
- [ ] Match every **landmark system** to its domain and key metric (`Deep Blue`, `Watson`, `Atari`, `AlphaGo`, `Libratus`, `Project Debater`, `NASA Remote Agent`, `ALVINN`, `D.A.R.T.`, `Verbmobil`, `HipNav`, `AIBO`/`QRIO`, `HOAP`, `ROBONAUT`, `RoboCup 2050`, `Nadine`, `Sophia`, `Boston Dynamics`).
- [ ] Recall the supplementary **Rational Agent** formalization ($f : \mathcal{P}^* \to \mathcal{A}$), **`PEAS`**, and the 6 environment dimensions.
