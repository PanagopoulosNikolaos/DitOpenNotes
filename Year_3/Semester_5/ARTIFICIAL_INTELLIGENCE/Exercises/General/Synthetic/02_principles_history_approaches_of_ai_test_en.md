# 02 — Fundamental Principles, History, and Approaches of AI (Synthetic Practice Test)

> **Sources:** `Resources/Summaries/02_principles_history_approaches_of_ai_core_notes_en.md` and `Resources/Notes/02_principles_history_approaches_of_ai.md`
> **Course Pillar:** Pillar 1 — Foundations, History, Approaches & Computational Intelligence
> **Difficulty:** Medium
> **Total Questions:** 10 | **Total Points:** 100 | **Suggested Time:** 60 minutes

---

## Part A: Multiple Choice (4 × 5 pts = 20 pts)

### Question 1 (5 pts)
According to the **Central Dogma of AI** and the 3-stage cognitive functions flow presented in Lecture 02, which of the following accurately captures the dogma and the five internal processes?

- **A.** Mental faculties cannot be modeled computationally; the internal processes are Sensing, Actuating, Storing, Encrypting, and Compiling.
- **B.** Whatever the mind does can be regarded, at some level, as a kind of computation; the internal processes are **Inference, Search, Planning, Explanation, and Learning**.
- **C.** Intelligence is strictly equivalent to logical deduction; the internal processes are Syntax, Semantics, Pragmatics, Vision, and Speech.
- **D.** Computation is restricted to continuous differential equations; the internal processes are Optimization, Integration, Differentiation, Regression, and Clustering.

---

### Question 2 (5 pts)
Among the interdisciplinary foundations of AI, how do the mathematical tools of **Control Theory & Cybernetics** differ from those of **Classical AI**, and what is the exact formula for **Decision Theory** from Economics?

- **A.** Control Theory uses discrete mathematics; Classical AI uses calculus & linear algebra; $\text{Decision Theory} = \text{Logic} + \text{Computation}$.
- **B.** Both Control Theory and Classical AI rely exclusively on calculus; $\text{Decision Theory} = \text{Probability} \times \text{Entropy}$.
- **C.** Control Theory uses **calculus & linear algebra**, whereas Classical AI uses **discrete mathematics**; $\text{Decision Theory} = \text{Probability} + \text{Utility}$.
- **D.** Control Theory uses propositional logic, whereas Classical AI uses continuous differential equations; $\text{Decision Theory} = \text{Search} + \text{Heuristics}$.

---

### Question 3 (5 pts)
Which combination of factors triggered the **First AI Winter ("Dose of Realism", 1966–1973)**?

- **A.** The launch of Japan's 5th Generation Project in 1981 and the commercial failure of `R1` (`XCON`).
- **B.** Over-optimistic predictions (e.g., Simon's 1957 chess forecast), intractable problems, failure of `toy problems` to scale, Minsky's 1969 critique of `Perceptrons` (`XOR`), and the 1973 UK funding cut.
- **C.** The invention of `LISP` in 1958 and the inability of `SHRDLU` to parse English sentences in the blocks world.
- **D.** Lotfi Zadeh's introduction of Fuzzy Set Theory and the ban on `Prolog` in European universities.

---

### Question 4 (5 pts)
Which statement accurately describes the historical chronology and theoretical relationship between **Artificial Neural Networks (`ANNs`)**, **Fuzzy Logic**, and **Classical Logic**?

- **A.** Fuzzy Logic was proposed in the 1940s before ANNs, and is a strict subset of Classical Logic.
- **B.** ANNs were proposed in the **1950s (before Fuzzy Logic in the 1960s)**; Fuzzy Logic is a **strict superset of Classical Logic**, extending truth values from $\{0, 1\}$ to $[0, 1]$.
- **C.** ANNs and Fuzzy Logic were both invented at the 1956 Dartmouth Workshop to replace Probability Theory.
- **D.** Fuzzy Logic restricts truth values to $\{0, 0.5, 1\}$, whereas Classical Logic operates on the continuous interval $[0, 1]$.

---

## Part B: Agree / Disagree with Justification (2 × 10 pts = 20 pts)

### Question 5 (10 pts)
State whether you **AGREE** or **DISAGREE** with each statement and provide a concise technical justification (5 pts each):

1. *"Fuzzy Logic was created by Lotfi Zadeh in the 1960s to replace Probability Theory when reasoning under uncertainty."*
2. *"During the Development Phase of an Expert System (`ES`), the End User directly interviews the Domain Expert to populate the system's knowledge base."*

---

### Question 6 (10 pts)
Compare **Weak Methods (1960s)** and **Strong Methods (1970s–1980s)** across two dimensions: **Knowledge Type** and **Scope & Scaling**. Then classify both **`GPS`** and **`MYCIN`** into their respective categories and justify each choice.

---

## Part C: Short Answer & Matching (2 × 10 pts = 20 pts)

### Question 7 (10 pts)
Match each landmark system (1–5) with its corresponding era/domain and key achievement (A–E) (2 pts each):

| System | Era / Domain & Key Achievement |
|---|---|
| 1. `SNARC` (1951) | **A.** Commercial Expert System (`DEC`, 1980s) for configuring computer orders ($>40$ packages sold by 1988). |
| 2. `ELIZA` (1960s) | **B.** Early Expert System (1969) inferring molecular structure from mass spectrometry data. |
| 3. `SHRDLU` (1971) | **C.** First physical neural network computer ($40$ neurons, $3\,000$ vacuum tubes) built by Minsky & Edmonds. |
| 4. `DENDRAL` (1969) | **D.** Natural-language dialogue program using surface syntactic tricks (paraphrasing, generic fallbacks, keyword spotting) without semantic understanding. |
| 5. `R1` / `XCON` (1980s) | **E.** Blocks-world natural-language system capable of detecting ambiguity, resolving coreference, and answering spatial queries. |

---

### Question 8 (10 pts)
1. List the **5 branches of Computational Intelligence (`CI`)** as presented in Lecture 02 (Slide 37), and provide the **4-part structural mapping** between a biological neuron and an artificial neuron. (6 pts)
2. Briefly explain why **Alan Turing's 1950 paper** (*"Computing Machinery and Intelligence"*) is considered a foundational milestone of the Gestation period, naming the **4 concepts** it introduced. (4 pts)

---

## Part D: Quantitative & Applied Problems (2 × 20 pts = 40 pts)

### Question 9 (20 pts)
Consider the quantitative comparison between a **Classical Computer** and the **Human Brain** (Lecture 02, Slide 46):
- **Classical Computer:** $1\text{ CPU}$ ($10^8$ gates), cycle time $t_c = 10^{-9}\text{ s}$, bandwidth $B_c = 10^{10}\text{ bit/s}$, memory updates $U_c = 10^9\text{ updates/s}$.
- **Human Brain:** $10^{11}$ neurons, $10^{14}$ synapses, cycle time $t_b = 10^{-3}\text{ s}$, bandwidth $B_b = 10^{14}\text{ bit/s}$, memory updates $U_b = 10^{14}\text{ updates/s}$.

1. Compute the clock frequency ratio $f_c / f_b$, the bandwidth ratio $B_b / B_c$, and the memory-update rate ratio $U_b / U_c$. (6 pts)
2. Compute the average number of synapses per neuron $\bar{s}$, and calculate how many memory updates each system performs within a single biological cycle ($1\text{ ms} = 10^{-3}\text{ s}$). (6 pts)
3. Explain the **architectural takeaway**: how does the human brain achieve orders-of-magnitude higher bandwidth and memory updates per second despite having a $10^6\times$ slower cycle time? (4 pts)
4. State **4 of the 6 core characteristics** of Artificial Neural Networks (`ANNs`) that make them effective in domains such as Intelligent Control. (4 pts)

---

### Question 10 (20 pts)
Suppose a smart environmental monitoring system evaluates whether a room is **"Warm"** based on temperature $T$ (in $^\circ\text{C}$).
- **Classical (`crisp`) logic** defines $\chi_{\text{Warm}}(T) = 1$ if $T \ge 25^\circ\text{C}$, and $0$ otherwise.
- **Fuzzy logic** defines a linear membership function:
  $$\mu_{\text{Warm}}(T) = \begin{cases} 0, & T \le 20 \\ \dfrac{T - 20}{5}, & 20 < T < 25 \\ 1, & T \ge 25 \end{cases}$$

1. Compute $\chi_{\text{Warm}}(T)$ and $\mu_{\text{Warm}}(T)$ for $T_1 = 25^\circ\text{C}$, $T_2 = 24.5^\circ\text{C}$, and $T_3 = 22^\circ\text{C}$. What paradox does classical logic exhibit between $T_1$ and $T_2$? (6 pts)
2. Clearly distinguish between the probabilistic statement $P(T \ge 25^\circ\text{C}) = 0.90$ and the fuzzy statement $\mu_{\text{Warm}}(24.5^\circ\text{C}) = 0.90$ in terms of what type of uncertainty each represents and what happens after a thermometer measurement. (6 pts)
3. Compare **Symbolic AI / Expert Systems**, **Fuzzy Logic**, and **Artificial Neural Networks (`ANNs`)** on **Explainability** and **Learning Ability**, and explain why combining Fuzzy Logic with ANNs (**Neuro-Fuzzy Systems**) is advantageous when building adaptive controllers. (8 pts)

---

---

## Answer Key

### Part A: Multiple Choice
1. **B** — The **Central Dogma of AI** states that *"Whatever the mind does can be regarded, at some level, as a kind of computation."* In the Slide 4 flow, Inputs (`Vision`, `Language`) feed 5 internal processes (**Inference, Search, Planning, Explanation, Learning**), producing Outputs (`Robotics`, `Speech`).
2. **C** — Control Theory relies on **calculus and linear algebra** (maximizing an objective function over time), whereas Classical AI relies on **discrete mathematics**. From Economics, $\text{Decision Theory} = \text{Probability} + \text{Utility}$.
3. **B** — The 1st AI Winter (1966–1973) resulted from over-optimistic predictions (Simon's 10-year chess forecast), computational intractability, `toy problems` failing to scale, Minsky's 1969 critique of single-layer `Perceptrons` (`XOR`), and the 1973 UK funding cut.
4. **B** — `ANNs` were proposed in the **1950s** (and McCulloch–Pitts in 1943), well before **Fuzzy Logic** (Zadeh, 1960s). Fuzzy Logic is a **strict superset of classical two-valued logic**, generalizing $\{0, 1\}$ to $[0, 1]$.

---

### Part B: Agree / Disagree with Justification
5.
   - **(1) DISAGREE.** Fuzzy Logic occupies a **parallel position** to Probability Theory and **does not replace it**. Probability models *randomness* (whether a crisp event occurs), whereas Fuzzy Logic models *conceptual vagueness* in natural language using approximate reasoning and degrees of membership in $[0, 1]$.
   - **(2) DISAGREE.** In the **Development Phase**, the **Knowledge Engineer** interviews the **Domain Expert** (and incorporates data) using knowledge representation techniques and a Knowledge Acquisition Interface to build the Expert System. The **End User** interacts with the system only during the **Operation Phase** via the **User Interface**.

6.
   - **Comparison:**
     - *Knowledge Type:* **Weak Methods** use general-purpose, domain-independent problem-solving knowledge, whereas **Strong Methods** rely on rich, high-quality, specialized domain knowledge.
     - *Scope & Scaling:* **Weak Methods** target general-purpose problems but fail to scale to hard/intractable real-world tasks; **Strong Methods** focus on narrow domains and achieve high, expert-level practical performance.
   - **Classification:**
     - **`GPS` (`General Problem Solver`) $\to$ Weak Method:** Designed in 1961 by Newell & Simon as a domain-independent, general-purpose solver; it struggled on complex real-world problems lacking specialized heuristics.
     - **`MYCIN` $\to$ Strong Method:** Designed in the 1970s for a narrow medical domain (diagnosing blood infections), encoding specialized expert rules to achieve practical expert-level performance.

---

### Part C: Short Answer & Matching
7. **Matching:**
   - **1 $\to$ C** (`SNARC`)
   - **2 $\to$ D** (`ELIZA`)
   - **3 $\to$ E** (`SHRDLU`)
   - **4 $\to$ B** (`DENDRAL`)
   - **5 $\to$ A** (`R1` / `XCON`)

8.
   - **(1) 5 Branches of `CI` & Neuron Mapping:**
     - *5 Branches of `CI` (Slide 37):* (1) Expert Systems (`ES`), (2) Evolutionary Computation, (3) Neural Systems (`ANNs`), (4) Fuzzy Systems, (5) Neuro-Fuzzy Systems.
     - *Biological $\leftrightarrow$ Artificial Neuron Mapping:* **Dendrites** $\leftrightarrow$ inputs $x_i$; **Synapses** $\leftrightarrow$ synaptic weights $w_i$; **Soma / Cell Body & Nucleus** $\leftrightarrow$ weighted sum + non-linear activation $\phi(\cdot)$; **Axon & branches** $\leftrightarrow$ output $y$.
   - **(2) Alan Turing's 1950 Paper:**
     - Introduced **4 foundational concepts**: (1) the **Turing Test**, (2) **Machine Learning**, (3) **Genetic Algorithms**, and (4) **Reinforcement Learning**.

---

### Part D: Quantitative & Applied Problems
9.
   - **(1) Ratios:**
     - $f_c = 1/t_c = 10^9\text{ Hz}$, $f_b = 1/t_b = 10^3\text{ Hz} \implies \dfrac{f_c}{f_b} = \dfrac{10^9}{10^3} = 10^6$ (computer is $10^6\times$ faster per cycle).
     - $\dfrac{B_b}{B_c} = \dfrac{10^{14}}{10^{10}} = 10^4$ (brain has $10^4\times$ higher bandwidth).
     - $\dfrac{U_b}{U_c} = \dfrac{10^{14}}{10^9} = 10^5$ (brain performs $10^5\times$ more memory updates/sec).
   - **(2) Synapses per neuron & Updates in $1\text{ ms}$:**
     - $\bar{s} = \dfrac{10^{14}\text{ synapses}}{10^{11}\text{ neurons}} = 10^3\text{ synapses/neuron}$.
     - In $t_b = 10^{-3}\text{ s}$:
       $$\Delta U_b = 10^{14} \cdot 10^{-3} = 10^{11}\text{ updates}, \qquad \Delta U_c = 10^9 \cdot 10^{-3} = 10^6\text{ updates}$$
   - **(3) Architectural Takeaway:**
     - The brain compensates for its $10^6\times$ slower cycle time through **massive parallelism** ($10^{11}$ neurons operating concurrently with $\sim 10^3$ synapses each), yielding $10^4\times$ higher bandwidth and $10^5\times$ more updates/sec.
   - **(4) Any 4 of the 6 Core Characteristics of `ANNs`:**
     - Learning from experience, Generalization, Universal approximation (non-linear mapping), Inherent parallelism, Stability/Robustness, Online learning.

10.
    - **(1) Classical vs. Fuzzy Evaluation:**
      - *Classical:* $\chi_{\text{Warm}}(25) = 1$, $\chi_{\text{Warm}}(24.5) = 0$, $\chi_{\text{Warm}}(22) = 0$.
      - *Fuzzy:* $\mu_{\text{Warm}}(25) = 1.00$, $\mu_{\text{Warm}}(24.5) = \dfrac{24.5 - 20}{5} = 0.90$, $\mu_{\text{Warm}}(22) = \dfrac{22 - 20}{5} = 0.40$.
      - *Paradox:* Classical logic produces an abrupt discontinuity (cliff) from $1$ to $0$ over a negligible $0.5^\circ\text{C}$ difference ($25^\circ\text{C} \to 24.5^\circ\text{C}$), whereas fuzzy logic provides a smooth transition.
    - **(2) Probability vs. Fuzziness:**
      - $P(T \ge 25^\circ\text{C}) = 0.90$ captures **randomness/lack of measurement**: the exact temperature is unknown before measuring, and once measured, the probability collapses to strictly $0$ or $1$.
      - $\mu_{\text{Warm}}(24.5^\circ\text{C}) = 0.90$ captures **conceptual vagueness**: the temperature is *already known* ($24.5^\circ\text{C}$), and $0.90$ measures the degree to which it satisfies the vague linguistic label "Warm"; this degree remains $0.90$ even after measurement.
    - **(3) 3-Way Comparison & Neuro-Fuzzy Advantage:**
      - *Explainability:* **Symbolic AI / ES** (high, traceable rules) and **Fuzzy Logic** (high, interpretable linguistic rules) are transparent, whereas **ANNs** have low explainability (`black-box` weights).
      - *Learning Ability:* **Symbolic AI / ES** require manual rule updates; **Fuzzy Logic** alone has low learning ability; **ANNs** have inherent learning from data and `online` adaptation.
      - *Neuro-Fuzzy Advantage:* Combining Fuzzy Logic with ANNs pairs the **human-interpretable linguistic rules** of fuzzy systems with the **data-driven learning and online adaptation** of neural networks.
