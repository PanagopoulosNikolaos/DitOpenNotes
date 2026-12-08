# 08 — Knowledge Representation, Reasoning & Foundations of Logic (Synthetic Practice Test)

> **Sources:** `Resources/Summaries/08_knowledge_representation_reasoning_logic_foundations_core_notes_en.md` and `Resources/Notes/08_knowledge_representation_reasoning_logic_foundations.md`
> **Course Pillar:** Pillar 3 — Knowledge Representation, Formal Logic, Inference & Rule-Based Systems
> **Difficulty:** Medium
> **Total Questions:** 10 | **Total Points:** 100 | **Suggested Time:** 60 minutes

---

## Part A: Multiple Choice (4 × 5 pts = 20 pts)

### Question 1 (5 pts)
In the **`DIKW` Hierarchy**, which sequence of transition processes moves from **Data $\to$ Information $\to$ Knowledge $\to$ Wisdom**, and what is the lecture's **Knowledge Quality** formula?

- **A.** Data $\to$ Information via *certification*; Information $\to$ Knowledge via *filtering*; Knowledge $\to$ Wisdom via *formatting*; $\text{Knowledge Quality} = \text{Data Volume} \times \text{Speed}$.
- **B.** Data $\to$ Information via *correlation, selection/filtering, formatting*; Information $\to$ Knowledge via *patterns, generalization, certification*; Knowledge $\to$ Wisdom via *awareness, insight, prediction*; $\text{Knowledge Quality} = \text{Information Quality} + \text{Reliability of Certification Rules}$.
- **C.** Data $\to$ Information via *abstraction*; Information $\to$ Knowledge via *prediction*; Knowledge $\to$ Wisdom via *correlation*; $\text{Knowledge Quality} = \text{Syntax} + \text{Semantics}$.
- **D.** Data and Information are identical; Knowledge is produced by *programming* alone; $\text{Knowledge Quality} = \text{Information Quality} - \text{Data Noise}$.

---

### Question 2 (5 pts)
What is the **primary structural flaw** of **Procedural Representation** compared to **Declarative Representation**, and what are **`Demons`**?

- **A.** Procedural representation cannot execute fast enough; `Demons` are declarative sentences stored inside a `KB`.
- **B.** Procedural representation **mixes control knowledge** (how to solve) with **domain knowledge** (what is true), lowering Acquisitional Efficiency and transparency; `Demons` are specialized procedures that stay inactive until a specified condition on data is met, then activate automatically.
- **C.** Procedural representation strictly separates domain knowledge from control; `Demons` are syntax errors detected by an inference engine.
- **D.** Procedural representation is completely obsolete and never combined with declarative methods; `Demons` are backward-chaining queries.

---

### Question 3 (5 pts)
Suppose a knowledge base contains the non-absolute rule *"Almost all of Kostas's dogs are brown."* Which statement accurately describes how **Deduction**, **Induction**, and **Abduction** behave?

- **A.** Deduction produces a certain conclusion from this rule; Abduction requires at least 10 observations to apply.
- **B.** Both Deduction and Abduction produce logically sound, certain conclusions from this rule.
- **C.** **Deduction cannot be applied** to a non-absolute rule; **Abduction still applies** (and **1** observation suffices to hypothesize a specific fact), whereas **Induction** requires **many** specific cases to hypothesize a general rule via abstraction.
- **D.** Induction derives a specific fact from 1 observation, while Abduction derives a general rule from many observations.

---

### Question 4 (5 pts)
Let $E(KB) = \{\alpha \mid KB \models \alpha\}$ denote the set of sentences semantically entailed by $KB$, and $I(KB) = \{\alpha \mid KB \models_i \alpha\}$ denote the set of sentences mechanically derived by inference mechanism $i$. Which pair of formal conditions defines **$i$ is Sound** and **$i$ is Complete**?

- **A.** Sound: $E(KB) \subseteq I(KB)$ (no omissions); Complete: $I(KB) \subseteq E(KB)$ (no errors).
- **B.** Sound: $\forall \alpha: (KB \models_i \alpha) \implies (KB \models \alpha)$, i.e., $I(KB) \subseteq E(KB)$ (no false conclusions); Complete: $\forall \alpha: (KB \models \alpha) \implies (KB \models_i \alpha)$, i.e., $E(KB) \subseteq I(KB)$ (no omissions).
- **C.** Sound: $I(KB) \cap E(KB) = \emptyset$; Complete: $I(KB) \cup E(KB) = \text{all strings}$.
- **D.** Sound: $KB \models_i \alpha$ terminates in polynomial time; Complete: $KB$ contains no contradictions.

---

## Part B: Agree / Disagree with Justification (2 × 10 pts = 20 pts)

### Question 5 (10 pts)
State whether you **AGREE** or **DISAGREE** with each statement and provide a concise technical justification (5 pts each):

1. *"A syntactically valid sentence in a Knowledge Representation language carries its own objective meaning independently of any interpretation."*
2. *"Every Sound inference mechanism is automatically Complete, and `Modus Ponens` alone is both Sound and Complete for all general Propositional Logic knowledge bases."*

---

### Question 6 (10 pts)
List and briefly define all **four evaluation criteria** of a Knowledge Representation method (*Representational Adequacy*, *Inferential Adequacy*, *Inferential Efficiency*, and *Acquisitional Efficiency*). Then use these criteria to explain why neither **Natural Language** nor **Conventional Programming Languages** are adequate general-purpose `KR` languages.

---

## Part C: Short Answer & Matching (2 × 10 pts = 20 pts)

### Question 7 (10 pts)
Match each Knowledge Type or Advanced Reasoning form (1–5) with its exact description (A–E) (2 pts each):

| Concept | Description |
|---|---|
| 1. `Episodical Knowledge` (*Events*) | **A.** Knowledge about what one knows and when to apply it; explicitly synonymous with **wisdom**. |
| 2. `Meta-Knowledge` | **B.** Diagnosing faults by comparing expected vs. observed behavior via an explicit structural/functional system model. |
| 3. `Model-Based Reasoning` | **C.** Actions, temporal/spatial sequences, and cause-and-effect personal experiences organized as episodes. |
| 4. `Qualitative Reasoning` | **D.** Retrieving similar previously solved cases from a library and adapting their solutions. |
| 5. `Case-Based Reasoning` (`CBR`) | **E.** Reasoning about physical systems using qualitative descriptors (*increasing, decreasing, constant*) instead of numerical equations. |

---

### Question 8 (10 pts)
1. Define the **three levels of abstraction** of a **Knowledge-Based Agent** (*Knowledge/Epistemological*, *Logical*, *Implementation*) and illustrate all three using the **Arta Automated Taxi Driver** example from Lecture 08. (6 pts)
2. Distinguish **Data-Driven (`Bottom-Up`)** from **Goal-Driven (`Top-Down`)** search strategies in inference, and name the **two interface operations** (`TELL`/`updates` and `ASK`/`queries`) of a Knowledge-Based Agent. (4 pts)

---

## Part D: Applied & Formal Analysis Problems (2 × 20 pts = 40 pts)

### Question 9 (20 pts)
1. **Smart Grid Monitoring — `DIKW` Hierarchy & Four Types of Knowledge (10 pts):**
   Classify each of the following 5 items by its **`DIKW` level** (naming the transition process where applicable) and—for items at the Knowledge/Wisdom levels—its **Knowledge Type** (*Semantic*, *Episodical*, *Procedural*, *Meta-Knowledge*):
   - (a) Raw sensor value `247.8` logged at `2026-12-01 14:05` for `Substation_12`.
   - (b) Hourly dashboard report showing `Substation_12` averaged $246.5\text{ V}$ ($+7.2\%$ above nominal $230\text{ V}$).
   - (c) Certified engineering rule validated over 10 years: *"Sustained voltage $> +6\%$ combined with transformer temperature $> 85^\circ\text{C}$ indicates imminent insulation failure."*
   - (d) Step-by-step switching checklist an engineer executes to isolate a transformer safely.
   - (e) Deciding to suspend the automatic trip rule on `Substation_12` during a scheduled sensor-calibration test to prevent a hospital blackout.
   - *(f)* Using the **Knowledge Quality formula**, explain what happens if the voltage sensor is miscalibrated even though the engineering certification rules are highly reliable.

2. **Server Outage Diagnosis — Core Reasoning Forms (10 pts):**
   For each scenario (i–iv), identify the exact **form of reasoning** (naming the specific logical rule when deductive), state whether the conclusion is **certain** or **uncertain/falsifiable**, and explain the observation requirement:
   - *(i)* Rule: *"If the primary database server crashes ($A$), all checkout endpoints return HTTP 503 ($B$)."* Observation: Checkout endpoint #2 returned HTTP 200 ($\neg B$). Conclusion: The primary database server has not crashed ($\neg A$).
   - *(ii)* Same rule ($A \to B$). Observation: All checkout endpoints return HTTP 503 ($B$). Conclusion: Probably the primary database server crashed ($A$).
   - *(iii)* Across 20 consecutive Mondays, running a cache flush at `09:00` ($A_i$) was followed by CPU spikes $> 95\%$ ($B_i$). Conclusion: *"Running a cache flush at `09:00` always causes CPU spikes $> 95\%$ ($A \to B$)."*
   - *(iv)* Non-absolute rule: *"Almost always, a DNS failure ($C$) causes API timeouts ($D$)."* State whether **Deduction** and **Abduction** can be applied here and justify.

---

### Question 10 (20 pts)
1. **Formal Entailment, Soundness & Completeness Audit (14 pts):**
   Consider two knowledge bases over atomic propositions $\{P, Q, R, S\}$:
   $$KB_1 = \{P \to Q,\; Q \to R,\; P\}, \qquad KB_2 = \{P \to Q,\; Q\}$$
   and three inference mechanisms:
   - **$M_1$:** Applies `Modus Ponens` **at most once** to the initial sentences in $KB$.
   - **$M_2$:** Applies `Modus Ponens` iteratively **and** treats abduction ($\frac{X \to Y,\; Y}{X}$) as a certain deduction rule.
   - **$M_3$:** Applies `Modus Ponens` iteratively until **saturation** (no new atomic sentences can be derived).
   Tasks:
   - (a) Determine the exact sets of semantically entailed atomic propositions $E(KB_1)$ and $E(KB_2)$. Prove $KB_2 \not\models P$ by constructing an explicit **countermodel** (interpretation $I$). (5 pts)
   - (b) Compute $I_{M_k}(KB_1)$ and $I_{M_k}(KB_2)$ for $k \in \{1, 2, 3\}$ and classify each mechanism ($M_1, M_2, M_3$) as **Sound / Unsound** and **Complete / Incomplete** (for atomic consequences of Horn KBs), justifying via $I(KB) \subseteq E(KB)$ and $E(KB) \subseteq I(KB)$. (6 pts)
   - (c) Give a 3-sentence **non-Horn** knowledge base $KB_3$ demonstrating that $M_3$ is **incomplete** for general Propositional Logic. (3 pts)

2. **Autonomous Warehouse Robot — 3-Level KB Agent & Search Strategy (6 pts):**
   Provide a 3-level specification (*Epistemological*, *Logical* in `FOL`, *Implementation* with a concrete data structure) for a warehouse robot that knows `Zone_A` connects to `Aisle_3` via `Ramp_1`, and that two zones are reachable whenever connected via a free ramp. Then choose **Data-Driven (`Bottom-Up`)** or **Goal-Driven (`Top-Down`)** for:
   - *(i)* Processing continuous real-time sensor alerts ("obstacle detected on `Ramp_1`", "low battery");
   - *(ii)* Answering a specific user query ("Can pallet $P_{12}$ reach `Aisle_3` right now?"),
   briefly justifying each choice.

---

---

## Answer Key

### Part A: Multiple Choice
1. **B** — Data $\to$ Information (*correlation, selection/filtering, formatting*) $\to$ Knowledge (*patterns, generalization, certification*) $\to$ Wisdom (*awareness, insight, prediction*); $\text{Knowledge Quality} = \text{Information Quality} + \text{Reliability of Certification Rules}$ (Slide 6).
2. **B** — Procedural representation **mixes control and domain knowledge**, making revision/addition difficult (low Acquisitional Efficiency); **`Demons`** are dormant procedures triggered automatically when a data condition holds (Slide 9).
3. **C** — Deduction **cannot** be applied to a non-absolute rule; **Abduction** still applies using just **1** observation to hypothesize a specific fact, whereas **Induction** requires **many** cases to generalize a rule (Slides 14–16).
4. **B** — **Soundness:** $I(KB) \subseteq E(KB)$ (every derived sentence is entailed — no errors). **Completeness:** $E(KB) \subseteq I(KB)$ (every entailed sentence is derived — no omissions) (Slide 27).

---

### Part B: Agree / Disagree with Justification
5.
   - **(1) DISAGREE.** By the **Principle of Interpretation** (Slides 19 & 25), a `KR` sentence is merely a sequence of symbols and **means nothing on its own**. It acquires meaning and truth value only under an **interpretation** $I$ mapping language symbols to entities and states of the real world.
   - **(2) DISAGREE.** Soundness ($I(KB) \subseteq E(KB)$) and Completeness ($E(KB) \subseteq I(KB)$) are independent properties; an inference mechanism can be Sound yet Incomplete. For example, `Modus Ponens` alone is **Sound** but **Incomplete** on non-Horn KBs such as $\{A \lor B,\; A \to C,\; B \to C\}$, where $KB \models C$ holds semantically yet `MP` cannot derive $C$.

6.
   - **Four `KR` Evaluation Criteria (Slide 8):**
     1. *Representational Adequacy:* Ability to represent all necessary kinds of domain knowledge.
     2. *Inferential Adequacy:* Ability to manipulate existing knowledge structures to derive new knowledge structures.
     3. *Inferential Efficiency:* Ability to embed extra information (heuristics, control meta-knowledge) to guide inference quickly.
     4. *Acquisitional Efficiency:* Ability to easily and rapidly add, revise, or acquire new knowledge.
   - **Why Not Natural Language:** Fails formal precision due to lexical/syntactic **ambiguity** (e.g., *"John saw his friend with the telescope"*) and **context dependence** (e.g., *"It is cold here today"*), lacking a clean syntax/semantics and formal proof theory (fails Inferential Adequacy & Efficiency).
   - **Why Not Conventional Programming Languages:** Embed knowledge procedurally (**mixing control with domain knowledge**), suffer low transparency and poor **Acquisitional Efficiency** (modifying facts requires rewriting code), cannot naturally represent **partial/incomplete knowledge** (e.g., $G \lor A$ without assigning concrete variable values), and lack a built-in general inference mechanism.

---

### Part C: Short Answer & Matching
7. **Matching:**
   - **1 $\to$ C** (`Episodical Knowledge` / Events)
   - **2 $\to$ A** (`Meta-Knowledge`)
   - **3 $\to$ B** (`Model-Based Reasoning`)
   - **4 $\to$ E** (`Qualitative Reasoning`)
   - **5 $\to$ D** (`Case-Based Reasoning` / `CBR`)

8.
   - **(1) Three Abstraction Levels (Arta Automated Taxi Driver, Slides 23–24):**
     1. *Knowledge / Epistemological Level:* *What* the agent knows, independent of encoding — e.g., knows Town Hall (Dioikitirio) and that it connects via a bridge to the road to Kostakioi.
     2. *Logical Level:* Formal encoding as sentences in a `KR` language (`FOL`) — e.g., $\text{Connects}(\text{Kilkis Square},\; \text{Bridge},\; \text{Kostakioi},\; \text{Dept. of Informatics \& Telecom.})$.
     3. *Implementation Level:* Concrete data structures and code realizing the logical level — e.g., implementing `Connects(...)` using `struct`/adjacency arrays and pointers in `C`.
   - **(2) Search Strategies & KB Agent Interface:**
     - *Data-Driven (`Bottom-Up`):* Starts from known facts/data and applies rules forward to derive intermediate facts and conclusions.
     - *Goal-Driven (`Top-Down`):* Starts from a candidate goal/conclusion and searches backward for subgoals and supporting premises/data.
     - *Interface Operations:* **`TELL` (`updates`)** adds new sentences to the `KB`; **`ASK` (`queries`)** queries what is known or entailed, invoking the inference mechanism.

---

### Part D: Applied & Formal Analysis Problems
9.
   - **(1) Smart Grid `DIKW` & Knowledge Types:**
     - *(a)* **Data** — raw, static, unprocessed measurement without context.
     - *(b)* **Information** (via *correlation, selection/filtering, formatting*) — processed mean and percentage deviation over a conceptual domain with decision relevance.
     - *(c)* **Knowledge** (via *patterns, generalization, certification*) & **Semantic Knowledge** (*Objects/concepts and certified general relations*).
     - *(d)* **Knowledge** & **Procedural Knowledge** (*Performance* — skill/steps for *how* to execute a task).
     - *(e)* **Wisdom** (via *awareness, insight, prediction*) & **Meta-Knowledge** (knowing *when* to apply or suspend a rule; synonymous with wisdom).
     - *(f) Knowledge Quality Formula:* $\text{Knowledge Quality} = \text{Information Quality} + \text{Reliability of Certification Rules}$. A miscalibrated sensor corrupts **Information Quality**, degrading overall **Knowledge Quality** (and triggering false alarms) even when certification rules are highly reliable.

   - **(2) Server Outage Reasoning Forms:**
     - *(i)* **Deduction (`Modus Tollens`):** $\frac{A \to B,\; \neg B}{\neg A}$. **Certain** (logically sound); requires 1 observation + absolute rule.
     - *(ii)* **Abduction:** $\frac{A \to B,\; B}{A\text{ (plausible)}}$. **Uncertain** (other causes such as a load-balancer or network outage could produce $B$); **1** observation suffices to hypothesize a specific fact.
     - *(iii)* **Induction:** Generalizing $A_1 \to B_1, \dots, A_{20} \to B_{20}$ into general rule $A \to B$ via **abstraction**. **Uncertain / falsifiable** (a single Monday without a spike refutes it); requires **many** observations.
     - *(iv)* **Non-Absolute Rule:** **Deduction cannot be applied** because the rule is not absolute (*"almost always"*); **Abduction still applies** when $D$ (API timeouts) is observed to hypothesize $C$ (DNS failure) as a plausible explanation (Slide 16).

10.
    - **(1a) Semantic Entailment & Countermodel:**
      - $E(KB_1) = \mathbf{\{P, Q, R\}}$ ($KB_1 \not\models S$: $I(P)=I(Q)=I(R)=T, I(S)=F$ satisfies $KB_1$ with $S=F$).
      - $E(KB_2) = \mathbf{\{Q\}}$.
      - *Proof that $KB_2 \not\models P$:* Take countermodel $I(P) = \text{False},\; I(Q) = \text{True}$. Under $I$, $P \to Q$ is $\text{False} \to \text{True} = \text{True}$ and $Q = \text{True}$, so $I$ satisfies $KB_2$ while $I(P) = \text{False}$.

    - **(1b) Mechanism Classification ($M_1, M_2, M_3$):**
      - **$M_1$:** $I_1(KB_1) = \{P, Q\} \subsetneq E(KB_1)$ (misses $R$); $I_1(KB_2) = \{Q\}$. Since $I_1 \subseteq E$ always holds but $E \not\subseteq I_1$, $M_1$ is **Sound but Incomplete**.
      - **$M_2$:** $I_2(KB_1) = \{P, Q, R\}$; $I_2(KB_2) = \{Q, P\} \not\subseteq E(KB_2)$ (falsely derives $P$ via abduction). Since $I_2 \not\subseteq E$, $M_2$ is **Unsound** (unreliable even though $E \subseteq I_2$ on Horn atoms).
      - **$M_3$:** $I_3(KB_1) = \{P, Q, R\} = E(KB_1)$; $I_3(KB_2) = \{Q\} = E(KB_2)$. Satisfies $I_3(KB) = E(KB)$ $\implies$ **Sound and Complete** for atomic consequences of Horn KBs.

    - **(1c) Non-Horn Counterexample for $M_3$:**
      $$KB_3 = \{A \lor B,\; A \to C,\; B \to C\}$$
      Every model of $KB_3$ sets either $A = T$ (forcing $C = T$) or $B = T$ (forcing $C = T$), so $KB_3 \models C$; yet $M_3$ (`Modus Ponens`) derives nothing because neither $A$ nor $B$ is known individually.

    - **(2) Warehouse Robot 3-Level Specification & Strategy:**
      - *Epistemological Level:* Knows `Zone_A` connects to `Aisle_3` via `Ramp_1`, and that two locations are reachable whenever connected by an obstacle-free ramp.
      - *Logical Level (`FOL`):* $\text{Connects}(\text{Zone\_A}, \text{Ramp\_1}, \text{Aisle\_3})$, $\text{Free}(\text{Ramp\_1})$, $\forall X, R, Y\;\big((\text{Connects}(X, R, Y) \land \text{Free}(R)) \to \text{Reachable}(X, Y)\big)$.
      - *Implementation Level:* `C` `struct Edge { char from[16]; char via[16]; char to[16]; bool free; };` stored in an adjacency list/graph queried via `update`/`query` functions.
      - *Search Strategies:*
        - *(i) Continuous sensor alerts:* **Data-Driven (`Bottom-Up`)** — new incoming facts trigger rules forward to update reachability/safety states immediately.
        - *(ii) Specific reachability query:* **Goal-Driven (`Top-Down`)** — starts from target goal $\text{Reachable}(\text{Zone\_A}, \text{Aisle\_3})$ and checks only relevant connecting ramps without computing unrelated facts.
