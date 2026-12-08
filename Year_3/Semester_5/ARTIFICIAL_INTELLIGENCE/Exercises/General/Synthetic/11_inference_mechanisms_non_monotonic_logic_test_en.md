# 11 — Inference Mechanisms and Non-Monotonic Logic (Synthetic Practice Test)

> **Sources:** `Resources/Summaries/11_inference_mechanisms_non_monotonic_logic_core_notes_en.md` and `Resources/Notes/11_inference_mechanisms_non_monotonic_logic.md`
> **Course Pillar:** Pillar 3 — Knowledge Representation, Formal Logic, Inference & Rule Systems
> **Difficulty:** Medium
> **Total Questions:** 10 | **Total Points:** 100 | **Suggested Time:** 60 minutes

---

## Part A: Multiple Choice (4 × 5 pts = 20 pts)

### Question 1 (5 pts)
Which of the following statements accurately describes the theoretical properties of **Generalized Modus Ponens (`GMP`)** in First-Order Logic (`FOL`)?

- **A.** `GMP` is sound and complete for all arbitrary `FOL` knowledge bases, including clauses with disjunctive conclusions.
- **B.** `GMP` combines Universal Elimination and Modus Ponens into a single lifted rule via unification $\theta$; it is sound, incomplete for general `FOL`, and complete only for Horn databases.
- **C.** `GMP` is complete for all `FOL` knowledge bases, but unsound whenever function symbols appear in the rules.
- **D.** `GMP` requires converting the knowledge base into `Prenex CNF` and adding the negated goal before firing.

---

### Question 2 (5 pts)
Which of the following formulas is **NOT** a valid **Horn clause** for a Horn database?

- **A.** $\top \to \text{student}(\text{maria})$
- **B.** $\text{student}(X) \land \text{passed}(X) \to \text{graduate}(X)$
- **C.** $\neg\text{employee}(\text{nick}) \to \text{freelancer}(\text{nick})$
- **D.** $\neg\text{rain} \lor \neg\text{cold} \lor \text{stay\_home}$

---

### Question 3 (5 pts)
When modeling Resolution Refutation as a search problem, what constraint does **Linear Resolution** enforce at every resolution step to reduce the combinatorial explosion of `BFS` while preserving refutation completeness?

- **A.** Both parent clauses must be unit clauses containing at most one literal each.
- **B.** At least one parent clause must be either an input clause (from the original KB or negated goal) or a previous resolvent on the same branch of the search tree.
- **C.** Clauses must be resolved strictly in alphabetical order of their predicate symbols without variable renaming.
- **D.** Every resolvent must be immediately discarded unless it contains strictly fewer variables than both of its parents.

---

### Question 4 (5 pts)
Which of the following statements accurately distinguishes an **Assumption-Based Truth Maintenance System (`ATMS`, De Kleer, 1986)** from a **Justification-Based `TMS` (McAllester, 1980)**?

- **A.** `TMS` maintains multiple parallel worlds simultaneously, whereas `ATMS` maintains only a single consistent world at a time.
- **B.** `ATMS` does not record which assumptions support each conclusion, whereas `TMS` requires no consistency checking.
- **C.** `TMS` maintains a single consistent set of assertions (`IN`/`OUT`) to find a solution (e.g., in a `CSP`), whereas `ATMS` tracks minimal assumption environments across parallel worlds (each internally consistent, though mutually inconsistent) and marks contradictory sets as `NOGOOD` to find multiple alternative solutions.
- **D.** `ATMS` is strictly monotonic ($S \subseteq S' \implies F(S) \subseteq F(S')$), whereas `TMS` is non-monotonic.

---

## Part B: Agree / Disagree with Justification (2 × 10 pts = 20 pts)

### Question 5 (10 pts)
State whether you **AGREE** or **DISAGREE** with each statement and provide a concise technical justification (5 pts each):

1. *"In a monotonic logic ($S \subseteq S' \implies F(S) \subseteq F(S')$), adding a new axiom to the knowledge base requires re-checking all previously derived conclusions and tracking dependency justifications."*
2. *"Using Breadth-First Search (`BFS`) for Resolution Refutation guarantees finding the shortest proof, and for any entailed goal the resolution refutation proof tree is unique."*

---

### Question 6 (10 pts)
1. State the **two fundamental disadvantages** of classical First-Order Logic (`FOL`) that motivate extending beyond monotonic binary logic. (4 pts)
2. List the **four real-world scenarios** requiring **Non-Monotonic Reasoning**, and briefly contrast **Non-Monotonic Modal Logic** (operator $M$) with **Default Reasoning** (illustrating Default Reasoning with a concise example). (6 pts)

---

## Part C: Short Answer & Matching (2 × 10 pts = 20 pts)

### Question 7 (10 pts)
Match each inference mechanism or logical concept (1–5) with its defining property (A–E) (2 pts each):

| Mechanism / Concept | Defining Property |
|---|---|
| 1. `Universal Elimination` (Rule 7) | **A.** Merges two unifiable same-sign literals within a single clause (e.g., $P(X) \lor P(a) \implies P(a)$). |
| 2. `Modus Ponens` on Horn Databases (Ginsberg) | **B.** Definite Horn clauses resolved via `DFS` + backtracking; efficient, but vulnerable to left-recursive infinite loops. |
| 3. `SLD`-Resolution (`Prolog`) | **C.** Sound and complete in polynomial time $O(n \cdot d)$. |
| 4. `Factoring` | **D.** Infers a normal-case conclusion consistent with current beliefs and retracts it when contrary evidence arrives. |
| 5. `Default Reasoning` | **E.** Instantiates a universally quantified formula: $\forall X\,p(X) \vdash p(a)$ with $\theta = \{X/a\}$. |

---

### Question 8 (10 pts)
1. **Incompleteness of Modus Ponens on Non-Horn KBs (5 pts):**
   - What syntactic feature prevents `Modus Ponens` from being complete for general (non-Horn) knowledge bases?
   - Provide a concrete 3-formula counterexample $P$ and goal $q$ such that $P \models q$ holds semantically, yet $P \not\vdash_{MP} q$.
   - Name the single inference rule that overcomes this limitation via refutation.
2. **Progressive Generalization of Modus Ponens (5 pts):**
   - Write the **5th (final) rule-composition stage** of generalized Modus Ponens combining $a_1 \land \dots \land a_m \to b$ and $c_1 \land \dots \land c_n \to d$ (where $d = a_i$), clearly explaining what $\hat{a}_i$ denotes.
   - Show how a ground fact $d$ is uniformly represented as an implication in this framework.

---

## Part D: Applied Inference, Kowalski Resolution & Non-Monotonic Problems (2 × 20 pts = 40 pts)

### Question 9 (20 pts)
Consider the following smart-greenhouse irrigation knowledge base written in **Kowalski Form** (Prolog convention: **Uppercase = Variables**, **lowercase = Constants**):

- `(1)` $\to \text{dry}(\text{zone1})$
- `(2)` $\to \text{hot}(\text{zone1})$
- `(3)` $\to \text{sensor\_ok}(\text{s1})$
- `(4)` $\to \text{monitors}(\text{s1}, \text{zone1})$
- `(5)` $\text{dry}(Z),\; \text{hot}(Z) \to \text{water\_needed}(Z)$
- `(6)` $\text{water\_needed}(Z),\; \text{monitors}(S, Z),\; \text{sensor\_ok}(S) \to \text{open\_valve}(Z)$
- `(7)` $\text{dry}(Z),\; \text{monitors}(S, Z),\; \text{sensor\_ok}(S) \to \text{log\_alert}(Z)$

**Target Goal:** Prove $\text{open\_valve}(\text{zone1})$.

1. Determine whether this knowledge base is a **Horn database**. Identify the parameters $n$ (maximum number of premises per formula) and $d$ (size of KB) and compute Ginsberg's $n \cdot d$ upper-bound measure for `Modus Ponens`. (4 pts)
2. Write the **negated goal** in Kowalski form and construct **Proof A (Top-Down / Goal-Driven)** using Kowalski-form resolution. At every step, show the parent clauses, `MGU` $\theta$, and resolvent until $\Box$ is derived. (6 pts)
3. Construct a distinct **Proof B (Bottom-Up / Data-Driven)** in Kowalski form starting from facts `(1)` and `(2)` up to $\Box$ to illustrate the **non-uniqueness of proofs**. (6 pts)
4. State whether **Proof A** satisfies **Linear Resolution** and **`SLD`-resolution**, justifying your answer briefly. (4 pts)

---

### Question 10 (20 pts)
An autonomous delivery drone fails to complete a drop-off (`delivery_failed`). Its diagnostic system relies on two default assumptions:
- $A_1 = \text{battery\_ok}$ (*"the battery is healthy"*)
- $A_2 = \text{gps\_ok}$ (*"the GPS signal is healthy"*)

and three diagnostic rules:
- `(R1)` $\text{delivery\_failed} \land A_1 \land A_2 \to \text{obstacle\_blocked}$
- `(R2)` $\text{delivery\_failed} \land \neg A_1 \to \text{power\_abort}$
- `(R3)` $\text{delivery\_failed} \land \neg A_2 \to \text{navigation\_loss}$

At time $t_0$, `delivery_failed` is observed and both assumptions $A_1, A_2$ are initially adopted. At time $t_1$, a telemetry packet reports `low_voltage`, which entails $\neg A_1$ ($\text{low\_voltage} \to \neg A_1$).

1. **Classical Monotonic `FOL` Failure (5 pts):** Explain what happens to $S_1 = S_0 \cup \{\text{low\_voltage}\}$ at $t_1$ under classical monotonic `FOL` (citing $S_0 \subseteq S_1 \implies F(S_0) \subseteq F(S_1)$) and why `obstacle_blocked` cannot be retracted.
2. **Reiter Default Rule (3 pts):** Express the default inference *"If `delivery_failed` holds and it is consistent that both `battery_ok` and `gps_ok` hold, conclude `obstacle_blocked`"* using Reiter's notation $\frac{\alpha : \beta_1, \dots, \beta_n}{\gamma}$.
3. **`TMS` Trace (McAllester, 1980) (6 pts):** Show the justification recorded at $t_0$ along with the `IN`/`OUT` status of `delivery_failed`, $A_1$, $A_2$, `obstacle_blocked`, and `power_abort`. Then trace how the `TMS` updates these labels at $t_1$ when $\neg A_1$ arrives, and state how many consistent worlds it maintains.
4. **`ATMS` Trace (De Kleer, 1986) (6 pts):** List the four parallel worlds ($W_1$–$W_4$) formed by $\{A_1, \neg A_1\} \times \{A_2, \neg A_2\}$ with their derived diagnoses. Then show which assumption environments are marked **`NOGOOD`** at $t_1$ when $\neg A_1$ arrives, and explain how the remaining worlds are simultaneously **internally consistent** yet **mutually inconsistent** without chronological backtracking.

---

---

## Answer Key

### Part A: Multiple Choice
1. **B** — `GMP` lifts Rules 5 (`Modus Ponens`) and 7 (`Universal Elimination`) into one step using unification $\theta$. It is **sound**, **incomplete** for general `FOL`, and **complete only for Horn databases**.
2. **C** — In a Horn clause $a_1 \land \dots \land a_m \to b$, every $a_i$ and $b$ must be a **positive atom**. Converting $\neg\text{employee}(\text{nick}) \to \text{freelancer}(\text{nick})$ yields $\neg\neg\text{employee}(\text{nick}) \lor \text{freelancer}(\text{nick}) \equiv \text{employee}(\text{nick}) \lor \text{freelancer}(\text{nick})$, which has **two positive literals** (a disjunctive conclusion) and is therefore **Non-Horn**.
3. **B** — By definition, **Linear Resolution** requires at every step that at least one parent clause is an **input clause** (original KB or negated goal) or a **previous resolvent on the same branch**, preventing unrelated cross-branch resolutions while retaining refutation completeness.
4. **C** — `TMS` (McAllester, 1980) maintains a **single** consistent world (`IN`/`OUT` labels) to find **one** solution (e.g., `CSP`), whereas `ATMS` (De Kleer, 1986) tracks minimal assumption sets across **parallel worlds** (internally consistent, mutually inconsistent) and prunes inconsistent sets via **`NOGOOD`** to maintain **multiple alternative solutions**.

---

### Part B: Agree / Disagree with Justification
5.
   - **(1) DISAGREE.** The exact opposite holds: in a monotonic logic, adding new axioms never invalidates existing conclusions ($F(S) \subseteq F(S')$), so **no re-checking** of prior conclusions and **no dependency/justification tracking** is required. This is an operational advantage of monotonic logic, but becomes a major limitation in dynamic or incomplete environments where belief revision is necessary.
   - **(2) DISAGREE.** The first half is true (`BFS` is complete and finds the **shortest** proof, though at the cost of severe combinatorial explosion), but the second half is false: **resolution proofs are NOT unique**. Different clause selection orders (e.g., top-down / goal-driven vs. bottom-up / data-driven) or alternative rules produce distinct valid refutation trees ending in $\Box$.

6.
   - **(1) Two Fundamental Disadvantages of Classical `FOL`:**
     1. **Inability to express fuzziness / uncertainty:** Every formula must take a strict binary truth value ($T$ or $F$).
     2. **Additivity of results (Monotonicity):** New conclusions are strictly added; there is no built-in mechanism to revise or retract a conclusion if later evidence contradicts it.
   - **(2) Four Non-Monotonic Scenarios & Formalisms:**
     - *Four scenarios:* (a) **Incomplete knowledge**, (b) **Dynamically generated knowledge**, (c) **Changing knowledge** (evolving world), and (d) **Use of assumptions** (provisional beliefs that may later be defeated).
     - *Contrast:* **Non-Monotonic Modal Logic** adds a modal operator (typically $M$) asserting that a proposition is *"consistent with current beliefs"*. **Default Reasoning** infers what normally holds when there is no contrary evidence and retracts the conclusion if an exception arrives (e.g., knowing `bird(tweety)` and having no evidence against flying yields `flies(tweety)`, which is retracted once `penguin(tweety)` is learned).

---

### Part C: Short Answer & Matching
7. **Matching:**
   - **1 $\to$ E** (`Universal Elimination`)
   - **2 $\to$ C** (`Modus Ponens` on Horn DBs — $O(n \cdot d)$)
   - **3 $\to$ B** (`SLD`-Resolution / `Prolog`)
   - **4 $\to$ A** (`Factoring`)
   - **5 $\to$ D** (`Default Reasoning`)

8.
   - **(1) Failure of `Modus Ponens` on Non-Horn KBs:**
     - *Syntactic cause:* The presence of a **disjunction in the conclusion** (more than one positive literal in a clause).
     - *Counterexample:* $P = \{a \lor b,\; a \to q,\; b \to q\}$ with goal $q$. Semantically $P \models q$ (every model satisfies either $a$ or $b$, hence $q$), yet neither $a$ nor $b$ is established individually, so `Modus Ponens` cannot fire and fails to derive $q$.
     - *Solution:* Apply the **Resolution Rule (`Resolution Refutation`)**.
   - **(2) Final Generalization Stage of `Modus Ponens`:**
     - *Rule Composition (Stage 5, with $d = a_i$):*
       $$\frac{a_1 \land \dots \land a_m \to b, \quad c_1 \land \dots \land c_n \to d}{a_1 \land \dots \land \hat{a}_i \land \dots \land a_m \land c_1 \land \dots \land c_n \to b}$$
       where $\hat{a}_i$ denotes the **conjunction of all $a_j$ ($1 \le j \le m$) except $a_i$** (i.e., $a_i$ is removed and replaced by the premises $c_1 \land \dots \land c_n$ of $d$).
     - *Unified Fact Representation:* Any ground fact $d$ is written as $\top \to d$ (since $\top \to d \equiv d$, treating an empty antecedent as the truth constant $\top$).

---

### Part D: Applied Inference, Kowalski Resolution & Non-Monotonic Problems
9.
   - **(1) Horn Check & Ginsberg's Bound:**
     - Every clause `(1)`–`(7)` has **exact one positive literal** (all atoms positive, no disjunction in conclusions) $\implies$ **Yes, it is a definite Horn database**.
     - $d = 7$ formulas total; $n = 3$ maximum premises in any formula (clauses `(6)` and `(7)` each have 3 premises).
     - Ginsberg's upper bound: $n \cdot d = 3 \times 7 = 21$ steps (complexity $O(n \cdot d)$).
   - **(2) Proof A — Top-Down (Goal-Driven) in Kowalski Form:**
     - **Negated Goal:** `(8)` $\text{open\_valve}(\text{zone1}) \to$

     | Step | Parents | `MGU` ($\theta$) | Resolvent (Kowalski Form) |
     |---|---|---|---|
     | **(9)** | (6) & (8) | $\{Z/\text{zone1}\}$ | $\text{water\_needed}(\text{zone1}),\; \text{monitors}(S, \text{zone1}),\; \text{sensor\_ok}(S) \to$ |
     | **(10)** | (5) & (9) | $\{Z_1/\text{zone1}\}$ *(standardized apart)* | $\text{dry}(\text{zone1}),\; \text{hot}(\text{zone1}),\; \text{monitors}(S, \text{zone1}),\; \text{sensor\_ok}(S) \to$ |
     | **(11)** | (1) & (10) | $\emptyset$ | $\text{hot}(\text{zone1}),\; \text{monitors}(S, \text{zone1}),\; \text{sensor\_ok}(S) \to$ |
     | **(12)** | (2) & (11) | $\emptyset$ | $\text{monitors}(S, \text{zone1}),\; \text{sensor\_ok}(S) \to$ |
     | **(13)** | (4) & (12) | $\{S/\text{s1}\}$ | $\text{sensor\_ok}(\text{s1}) \to$ |
     | **(14)** | (3) & (13) | $\emptyset$ | $\Box$ **(Proved: `open_valve(zone1)`)** |

   - **(3) Proof B — Bottom-Up (Data-Driven) in Kowalski Form:**
     1. `(1)` + `(5)` with $\{Z/\text{zone1}\}$ $\implies$ `(9')` $\text{hot}(\text{zone1}) \to \text{water\_needed}(\text{zone1})$
     2. `(2)` + `(9')` with $\emptyset$ $\implies$ `(10')` $\to \text{water\_needed}(\text{zone1})$
     3. `(10')` + `(6)` with $\{Z/\text{zone1}\}$ $\implies$ `(11')` $\text{monitors}(S, \text{zone1}),\; \text{sensor\_ok}(S) \to \text{open\_valve}(\text{zone1})$
     4. `(4)` + `(11')` with $\{S/\text{s1}\}$ $\implies$ `(12')` $\text{sensor\_ok}(\text{s1}) \to \text{open\_valve}(\text{zone1})$
     5. `(3)` + `(12')` with $\emptyset$ $\implies$ `(13')` $\to \text{open\_valve}(\text{zone1})$
     6. `(13')` + `(8)` with $\emptyset$ $\implies$ `(14')` $\Box$ **(Proved via a distinct derivation tree)**.
   - **(4) Linear & `SLD`-Resolution Check for Proof A:**
     - **Linear Resolution:** **Yes** — every step resolves the immediately preceding resolvent on the same branch with an original input clause from the KB.
     - **`SLD`-Resolution:** **Yes** — every clause is a definite Horn clause (plus one goal clause), and each step selects and resolves the **leftmost** subgoal in the current goal clause against an input clause.

10.
    - **(1) Classical Monotonic `FOL` Failure:**
      - At $t_0$, $S_0$ contains `delivery_failed`, $A_1$, and $A_2$, so `obstacle_blocked` $\in F(S_0)$.
      - At $t_1$, $S_1 = S_0 \cup \{\text{low\_voltage}\}$ satisfies $S_0 \subseteq S_1$, which under monotonicity forces $F(S_0) \subseteq F(S_1)$. Thus `obstacle_blocked` remains in $F(S_1)$ and cannot be retracted; simultaneously, `low_voltage` entails $\neg A_1$, creating a contradiction ($A_1 \land \neg A_1$) that makes $S_1$ **inconsistent** (and no justifications were recorded to identify which beliefs depend on $A_1$).
    - **(2) Reiter Default Rule:**
      $$\frac{\text{delivery\_failed} \;:\; \text{battery\_ok},\; \text{gps\_ok}}{\text{obstacle\_blocked}}$$
    - **(3) `TMS` Trace (McAllester, 1980):**
      - *At $t_0$:* Justification $J_1: \{\text{delivery\_failed}, A_1, A_2\} \to \text{obstacle\_blocked}$ is stored. Labels: `delivery_failed` = `IN`, $A_1$ = `IN`, $A_2$ = `IN`, `obstacle_blocked` = `IN`, `power_abort` = `OUT`.
      - *At $t_1$:* `low_voltage` $\to \neg A_1$ (`IN`) causes a contradiction with assumption $A_1$ (`IN`). The `TMS` retracts $A_1$ (`IN` $\to$ **`OUT`**) and propagates along $J_1$, automatically flipping `obstacle_blocked` to **`OUT`**. Meanwhile, justification $J_2: \{\text{delivery\_failed}, \neg A_1\} \to \text{power\_abort}$ becomes active, turning `power_abort` **`IN`**.
      - *Worlds maintained:* **One** consistent world (single context).
    - **(4) `ATMS` Trace (De Kleer, 1986):**
      - *Four Parallel Worlds:*
        - $W_1$: Environment $\{A_1, A_2\} \Rightarrow \text{obstacle\_blocked}$
        - $W_2$: Environment $\{\neg A_1, A_2\} \Rightarrow \text{power\_abort}$
        - $W_3$: Environment $\{A_1, \neg A_2\} \Rightarrow \text{navigation\_loss}$
        - $W_4$: Environment $\{\neg A_1, \neg A_2\} \Rightarrow \text{power\_abort} \land \text{navigation\_loss}$
      - *Update at $t_1$ ($\neg A_1$ observed):* Any environment containing $A_1$ is marked **`NOGOOD`**, eliminating $W_1$ and $W_3$ immediately without chronological backtracking.
      - *Remaining Worlds ($W_2$ and $W_4$):* Both $W_2$ (battery failure only) and $W_4$ (simultaneous battery + GPS failure) remain available simultaneously. Each world is **internally consistent**, while $W_2$ and $W_4$ are **mutually inconsistent** because $W_2$ assumes $A_2$ whereas $W_4$ assumes $\neg A_2$.
