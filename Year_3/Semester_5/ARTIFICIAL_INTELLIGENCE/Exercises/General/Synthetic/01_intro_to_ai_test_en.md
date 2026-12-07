# 01 — Introduction to Artificial Intelligence (Synthetic Practice Test)

> **Sources:** `Resources/Summaries/01_intro_to_ai_core_notes_en.md` and `Resources/Notes/01_intro_to_ai.md`
> **Course Pillar:** Pillar 1 — Foundations, History, Approaches & Computational Intelligence
> **Difficulty:** Medium
> **Total Questions:** 10 | **Total Points:** 100 | **Suggested Time:** 60 minutes

---

## Part A: Multiple Choice (4 × 5 pts = 20 pts)

### Question 1 (5 pts)
In the Russell & Norvig $2 \times 2$ matrix of Artificial Intelligence (`AI`) approaches, which approach is directly associated with **Cognitive Science** and requires that a system's *internal reasoning steps*—not merely its final outputs—match the workings of the human mind?

- **A.** Acting Humanly (`Turing Test` Approach)
- **B.** Thinking Humanly (`Cognitive Modeling` Approach)
- **C.** Thinking Rationally (`Laws of Thought` Approach)
- **D.** Acting Rationally (`Rational Agent` Approach)

---

### Question 2 (5 pts)
The **Basic Turing Test** (text-only) requires four core scientific fields (`NLP`, `Knowledge Representation`, `Automated Reasoning`, and `Machine Learning`). Which **two additional fields** are required to pass the **Total Turing Test**?

- **A.** Expert Systems and Theorem Proving
- **B.** Speech Recognition and Planning
- **C.** Machine Vision (`Computer Vision`) and Robotics
- **D.** Neural Networks and Decision Theory

---

### Question 3 (5 pts)
Which of the following classic academic definitions of AI is **non-circular**, avoids relying on the undefined term *"intelligent"*, and aligns directly with the perception–reasoning–action cycle of an agent?

- **A.** **Ginsberg:** Creation of intelligent artifacts.
- **B.** **Luger:** Branch of computer science concerned with the automation of intelligent behavior.
- **C.** **Rich & Knight:** Study of how to make computers do things at which, at the moment, people are better.
- **D.** **Winston:** Study of the computations/processes that make it possible to perceive, reason, and act.

---

### Question 4 (5 pts)
Among the landmark AI milestones discussed in Lecture 01, which event is specifically highlighted as a **"Recent Human Victory"**—and why did it pose a harder challenge than games like Go or `Jeopardy!`?

- **A.** `CMU Libratus` (2017) in Poker, because hidden cards prevent any algorithmic strategy.
- **B.** `IBM Project Debater` vs. Harish Natarajan (Feb 2019), because open-domain public debate demands value judgment, common sense, persuasion, and real-time rhetorical rebuttal.
- **C.** `IBM Deep Blue` (1997) in Chess, because Garry Kasparov won the final match $3.5\text{--}2.5$.
- **D.** `DeepMind Atari` (2015), because raw visual input cannot be processed by neural networks.

---

## Part B: Agree / Disagree with Justification (2 × 10 pts = 20 pts)

### Question 5 (10 pts)
State whether you **AGREE** or **DISAGREE** with each statement and provide a concise technical justification (5 pts each):

1. *"Every rational action must be preceded by explicit logical reasoning."*
2. *"Rich & Knight's definition of AI ('how to make computers do things at which, at the moment, people are better') establishes a fixed, timeless boundary for the field."*

---

### Question 6 (10 pts)
Compare the **Classical / Symbolic (`Symbolic AI`)** and **Connectionist / Non-Symbolic (`Connectionist AI`)** paradigms along two dimensions: **Explainability** and **Noise & Sensory Robustness**. Then, classify both **`ALVINN`** and **`D.A.R.T.`** into their respective paradigms and justify each choice.

---

## Part C: Short Answer & Matching (2 × 10 pts = 20 pts)

### Question 7 (10 pts)
Match each landmark AI system/initiative (1–5) with its corresponding domain and key achievement (A–E) (2 pts each):

| System / Initiative | Domain & Key Achievement |
|---|---|
| 1. `NASA Remote Agent` | **A.** Real-time, context-dependent automatic speech translation (`German–English–Japanese`). |
| 2. `D.A.R.T.` | **B.** Annual autonomous robot soccer competition aiming to defeat the human world champion team by `2050`. |
| 3. `Verbmobil` | **C.** First autonomous spacecraft planning program (plan generation, execution monitoring, and fault correction). |
| 4. `HipNav` | **D.** Logistics planning during the 1991 Persian Gulf War ($50\,000$ vehicles/cargo/people in hours instead of weeks). |
| 5. `RoboCup` | **E.** Medical micro-surgery robotics reducing misplacement risk in total hip replacement surgery. |

---

### Question 8 (10 pts)
1. State the **two main practical obstacles** of the **Thinking Rationally ("Laws of Thought")** approach. (6 pts)
2. Briefly explain the distinction between **Weak AI** and **Strong AI**, and name the famous 1980 thought experiment that challenges equating the Turing Test with genuine understanding. (4 pts)

---

## Part D: Quantitative & Applied Problems (2 × 20 pts = 40 pts)

### Question 9 (20 pts)
Consider a Greek crossword puzzle with an alphabet of $k = 24$ letters ($\log_{10}(24) \approx 1.3802$). Assume a computer evaluates $r = 10^9$ states per second and $1\text{ year} \approx 3.156 \times 10^7\text{ s}$.

1. Compute the raw search space size $|S(n)|$ and exhaustive (`brute-force`) search time for a **$3 \times 3$ grid with $1$ black cell**. (5 pts)
2. Compute $|S(n)|$ and exhaustive search time (in **years**) for a **$4 \times 4$ grid with $2$ black cells**. (6 pts)
3. Suppose hardware becomes **$10^3\times$ faster**. What is the **minimum number of additional white cells** that would completely cancel out this speedup? Show your calculation. (5 pts)
4. What is the fundamental AI approach highlighted in Lecture 01 for solving problems with massive search spaces practically? Give one concrete example of how it applies to crossword construction. (4 pts)

---

### Question 10 (20 pts)
Consider an **autonomous planetary rover** operating on Mars, tasked with navigating rocky terrain, identifying and collecting geological samples, avoiding hazards, and transmitting findings back to Earth (where communication latency prevents real-time teleoperation).

1. Provide a complete **`PEAS`** specification (`Performance Measure`, `Environment`, `Actuators`, `Sensors`) for this agent. (8 pts)
2. Classify the rover's environment across all **6 environment dimensions** (Observable, Deterministic, Episodic, Static, Discrete, Agents), with a brief justification for each. (6 pts)
3. Among the **5 agent architectures** (`Simple Reflex`, `Model-Based Reflex`, `Goal-Based`, `Utility-Based`, `Learning Agent`), explain why a `Simple Reflex` agent is insufficient for this mission and identify a more suitable architecture (or combination) with justification. (6 pts)

---

---

## Answer Key

### Part A: Multiple Choice
1. **B** — `Thinking Humanly` (`Cognitive Modeling`) is tied to Cognitive Science, combining AI computational models with experimental psychology to model internal human mental processes.
2. **C** — The Total Turing Test adds **Machine Vision** (perceiving images/objects) and **Robotics** (physically manipulating objects and moving in space) to the 4 Basic fields.
3. **D** — **Winston's** definition (*perceive, reason, and act*) is non-circular and maps directly to the agent loop. Ginsberg and Luger are recursive/circular; Rich & Knight is time-dependent.
4. **B** — In Feb 2019, human champion Harish Natarajan defeated `IBM Project Debater`. Open-domain debate requires value judgment, common sense, pragmatic understanding, persuasion, and real-time rebuttal, unlike closed-rule games (`Deep Blue`, `AlphaGo`) or factual retrieval (`Watson`).

---

### Part B: Agree / Disagree with Justification
5.
   - **(1) DISAGREE.** As emphasized in Lecture 01, *"action does not necessarily require thought."* **Reflex actions** (e.g., immediately pulling away from danger) achieve the best expected outcome without slow, explicit logical deliberation. Therefore, `Acting Rationally` is more general than `Thinking Rationally`.
   - **(2) DISAGREE.** Because the definition includes the phrase *"at the moment (today)"*, it creates a **time-dependent moving target** (the *AI Effect*): tasks once considered AI (e.g., chess, optical character recognition) fall outside the definition once computers surpass humans at them.

6.
   - **Comparison:**
     - *Explainability:* `Symbolic AI` has **high explainability** (explicit rules, symbols, and traceable reasoning steps), whereas `Connectionist AI` has **low explainability** ("black box" distributed synaptic weights).
     - *Noise & Sensory Robustness:* `Connectionist AI` has **high robustness** to noisy, continuous sensory inputs (images, speech, camera streams), whereas `Symbolic AI` has **low robustness** without preprocessing or probabilistic extensions.
   - **Classification:**
     - **`ALVINN` $\to$ Connectionist (`Non-Symbolic`):** Processes raw, continuous, noisy camera feeds across $2\,850\text{ km}$ of roads using a single-hidden-layer neural network ($98\%$ autonomy); writing exhaustive explicit `IF-THEN` rules over pixels is infeasible.
     - **`D.A.R.T.` $\to$ Classical (`Symbolic AI`):** Solves hard combinatorial logistics constraints across $50\,000$ vehicles/cargo/people requiring verifiable constraint satisfaction and rapid `replanning`, which pure neural networks cannot strictly guarantee.

---

### Part C: Short Answer & Matching
7. **Matching:**
   - **1 $\to$ C** (`NASA Remote Agent`)
   - **2 $\to$ D** (`D.A.R.T.`)
   - **3 $\to$ A** (`Verbmobil`)
   - **4 $\to$ E** (`HipNav`)
   - **5 $\to$ B** (`RoboCup`)

8.
   - **(1) Two practical obstacles of `Thinking Rationally`:**
     1. Difficulty formalizing informal, ambiguous, and uncertain everyday knowledge into strict logical notation.
     2. The computational gap between solving a problem *in principle* and solving it *in practice* (**combinatorial explosion**).
   - **(2) Weak vs. Strong AI & Thought Experiment:**
     - **Weak AI** refers to machines that *act as if they were* intelligent in specific tasks; **Strong AI** refers to machines possessing genuine mind, understanding, and consciousness.
     - Thought experiment: **John Searle's Chinese Room (1980)**, which argues that syntactic symbol manipulation (passing the Turing Test) does not imply genuine semantic understanding.

---

### Part D: Quantitative & Applied Problems
9.
   - **(1) $3 \times 3$ grid with $1$ black cell ($n = 9 - 1 = 8$):**
     $$|S(8)| = 24^8 = 110\,075\,314\,176 \approx 1.10 \times 10^{11}$$
     $$T_{\text{sec}}(8) = \frac{1.101 \times 10^{11}}{10^9} \approx 110.1\text{ s} \approx 1.83\text{ minutes}$$
   - **(2) $4 \times 4$ grid with $2$ black cells ($n = 16 - 2 = 14$):**
     $$\log_{10}(24^{14}) = 14 \times 1.3802 = 19.3228 \implies |S(14)| \approx 2.10 \times 10^{19}$$
     $$T_{\text{sec}}(14) = \frac{2.10 \times 10^{19}}{10^9} = 2.10 \times 10^{10}\text{ s}$$
     $$T_{\text{yr}}(14) = \frac{2.10 \times 10^{10}}{3.156 \times 10^7} \approx 666\text{ years}$$
   - **(3) Additional white cells canceling a $10^3\times$ speedup:**
     We need $24^m \ge 10^3$:
     $$m \cdot \log_{10}(24) \ge 3 \implies m \ge \frac{3}{1.3802} \approx 2.17 \implies m = 3\text{ white cells}$$
     *(Check: $24^2 = 576 < 10^3$, while $24^3 = 13\,824 > 10^3$.)*
   - **(4) Core AI Solution:** **Heuristic methods** — incorporating domain knowledge to prune the search space, such as assigning valid dictionary words instead of individual letters, prioritizing the most constrained slots first, and pruning dead ends early.

10.
    - **(1) `PEAS` Specification:**
      - **`P` (`Performance Measure`):** Scientific value/quantity of collected samples, rover safety (avoiding cliffs/damage), energy efficiency, successful data transmission to Earth.
      - **`E` (`Environment`):** Martian terrain (rocks, craters, dust storms), variable lighting/temperature, Earth communication link with high latency.
      - **`A` (`Actuators`):** Wheels/drive motors, robotic sampling arm and drill, camera pan/tilt mechanisms, radio antenna/transmitter.
      - **`S` (`Sensors`):** Cameras (`Machine Vision`), LiDAR/proximity sensors, IMU/wheel encoders, battery/temperature sensors, spectrometer.
    - **(2) 6 Environment Dimensions:**
      - **Partially Observable:** Sensors have limited range and cannot see behind rocks or underground.
      - **Stochastic:** Wheel slippage, dust storms, and terrain shifts make action outcomes uncertain.
      - **Sequential:** Current navigation and energy choices affect future reachability and mission survival.
      - **Dynamic:** Environmental conditions (lighting, temperature, dust, battery drain) change while the rover deliberates.
      - **Continuous:** Position, velocity, steering angles, and camera feeds are continuous values.
      - **Single-Agent:** Operates autonomously without competing/cooperating agents on-site (accept *Multi-Agent* if explicitly justified via coordination with an orbiter or Earth mission control).
    - **(3) Agent Architecture:**
      - A **`Simple Reflex`** agent is insufficient because it relies solely on the current percept (`condition-action` rules), cannot track internal state (e.g., map, battery history, already-visited locations) in a partially observable environment, and cannot plan multi-step paths or balance competing objectives.
      - A **`Utility-Based`** architecture (incorporating an internal **Model** and **Goal** planning, and optionally a **Learning** component) is most suitable: it maintains an internal state of the partially observable terrain, plans multi-step routes, and uses a utility function to trade off conflicting objectives (e.g., scientific reward vs. safety and battery consumption) under uncertainty.
