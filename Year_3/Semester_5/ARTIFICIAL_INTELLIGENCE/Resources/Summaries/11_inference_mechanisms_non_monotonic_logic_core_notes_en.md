# Lecture 11 — Inference Mechanisms and Non-Monotonic Logic (SOS Core Notes)

> **Primary Sources:** `Lectures/lecture_11_inference_mechanisms.pdf` & `Resources/Notes/11_inference_mechanisms_non_monotonic_logic.md`
> **Course Context:** Pillar 3 (*Knowledge Representation, Formal Logic, Inference & Rule Systems*). Directly builds on Lecture 10 (Unification `MGU`, `Prenex CNF`, Skolemization, Kowalski form) and motivates Lecture 12 (Structured Representations, Default Inheritance, Rule Systems).

---

## High-Level Architecture of Lecture 11

```text
+-------------------------------------------------------------------------------+
|               INFERENCE MECHANISMS & NON-MONOTONIC LOGIC (L11)                |
+-------------------------------------------------------------------------------+
                                       |
                   +-------------------+-------------------+
                   |                                       |
                   v                                       v
+-------------------------------------+   +-------------------------------------+
|   CLASSICAL MONOTONIC FOL           |   |   LIMITATIONS OF CLASSICAL FOL      |
|   S <= S'  ==>  F(S) <= F(S')       |   |   1. No fuzziness/uncertainty (T/F) |
+-------------------------------------+   |   2. Additivity (no belief revision)|
                   |                      +-------------------------------------+
        +----------+----------+                            |
        |                     |                            v
        v                     v           +-------------------------------------+
+-------------------+ +---------------+   |   NON-MONOTONIC LOGIC               |
| HORN DATABASES    | | GENERAL FOL   |   |   - Incomplete / dynamic / changing |
| - MP / GMP        | | (Non-Horn)    |   |     knowledge & assumptions         |
| - Sound & Complete| | - Resolution  |   |   - Non-Monotonic Modal Logic (M)   |
| - Polynomial time | |   + Refutation|   |   - Default Reasoning               |
|   O(n * d)        | |   -> []       |   |   - Truth Maintenance Systems:      |
|   (Ginsberg)      | | - Clausal &   |   |     * TMS (McAllester, 1980)        |
+-------------------+ |   Kowalski    |   |     * ATMS (De Kleer, 1986)         |
        |             +---------------+   +-------------------------------------+
        +----------+----------+
                   v
+-----------------------------------------------------+
|        PROOF AS A SEARCH PROBLEM (Pillar 2)         |
| - Single operator: Resolution rule                  |
| - BFS: Shortest proof, but combinatorial explosion  |
| - Linear Resolution: Input clause or ancestor res.  |
| - Logic Programming: Prolog (Horn + SLD-resolution) |
+-----------------------------------------------------+
```

---

## 1. Core Concepts & Inference Rules in Predicate Logic (`FOL`)

### 1.1 Proof as the Core Inference Mechanism
- The fundamental inference mechanism in Predicate Logic (`FOL`) is **proof** (`απόδειξη`): deriving conclusions syntactically ($S \vdash Q$) from a knowledge base $KB$ (axiom set $S$) so that logical entailment ($S \models Q$) is guaranteed.
- Inference rules in `FOL` consist of:
  1. All rules already valid in **Propositional Logic (`PL`)**.
  2. **Two additional rules** handling quantified variables ($\forall$ and $\exists$).
  3. A shared foundation across all rules: **variable substitution** $\theta = \{X_1/t_1, \dots, X_k/t_k\}$ and **unification** (`MGU`).

### 1.2 The 8 Inference Rules of Predicate Logic (SOS Table)

| # | Inference Rule | English Name | Greek Name |
|---|---|---|---|
| **1** | $p_1 \land p_2 \land \dots \land p_n \vdash p_i$ | And elimination | Απαλοιφή σύζευξης |
| **2** | $p_1, p_2, \dots, p_n \vdash p_1 \land p_2 \land \dots \land p_n$ | And introduction | Εισαγωγή συζεύξεων |
| **3** | $p_i \vdash p_1 \lor p_2 \lor \dots \lor p_n$ | Or introduction | Εισαγωγή διαζεύξεων |
| **4** | $\neg\neg p \vdash p$ | Double negation elimination | Απαλοιφή διπλής άρνησης |
| **5** | $p, \; p \to q \vdash q$ | Modus ponens | Τρόπος του θέτειν |
| **6** | $p \lor q, \; \neg q \lor r \vdash p \lor r$ | Resolution | Αρχή της ανάλυσης |
| **7** | $\forall X \, p(X) \vdash p(a)$ with $\theta = \{X/a\}$ | Universal elimination | Απαλοιφή καθολικού ποσοδείκτη |
| **8** | $p(a) \vdash \exists X \, p(X)$ with $\theta = \{X/a\}$ | Existential introduction | Εισαγωγή υπαρξιακού ποσοδείκτη |

> **Notes:**
> - In Slide 3, Rule 8 is printed as $P(a) \vdash \exists X \, p(X)$ (typographical capitalization; $P$ and $p$ denote the same predicate).
> - In Rule 7, constant $a$ can more generally be any **ground term** $g$.
> - **Existential Elimination (`EI`):** $\exists X \, p(X) \vdash p(k)$ for a brand-new **Skolem constant** $k$ is covered in this course via **Skolemization** (Lecture 10).

**Classic Two-Step Derivation (Slide 4):**
Given: (1) $(\forall X)(\text{human}(X) \to \text{mortal}(X))$ and (2) $\text{human}(\text{nikos})$.
1. **Rule 7 (Universal Elimination)** with $\theta = \{X/\text{nikos}\}$ on (1) gives: (3) $\text{human}(\text{nikos}) \to \text{mortal}(\text{nikos})$.
2. **Rule 5 (Modus Ponens)** on (2) and (3) gives: (4) $\text{mortal}(\text{nikos})$.

### 1.3 Generalized Modus Ponens (`GMP`)
To avoid generating irrelevant instantiations via Universal Elimination, Rules 5 and 7 are combined into a single lifted rule:

$$\frac{p'_1, \; p'_2, \; \dots, \; p'_n, \quad p_1 \land p_2 \land \dots \land p_n \to q}{\theta q}$$

where $\theta$ is the substitution (unifier) making each $p'_i$ and $p_i$ syntactically identical ($\theta p'_i \equiv \theta p_i$ for $i = 1, \dots, n$).

**One-Step Derivation (Slide 5):**
$$\frac{(\forall X)(\text{human}(X) \to \text{mortal}(X)), \quad \text{human}(\text{nikos})}{\text{mortal}(\text{nikos})} \quad (\theta = \{X/\text{nikos}\})$$

**Key Theoretical Properties of `GMP` (SOS):**
- **Sound:** Every derived conclusion is logically entailed by the KB.
- **Incomplete in general:** Cannot derive all entailed conclusions for arbitrary `FOL` knowledge bases.
- **Complete ONLY for Horn databases** (knowledge bases composed exclusively of Horn clauses).

---

## 2. Progressive Generalization of Modus Ponens & Horn Databases

### 2.1 Five-Stage Generalization of Modus Ponens (Slides 6–8)
The lecture progressively generalizes Modus Ponens into a unified rule-composition mechanism for Horn clauses:

1. **Simple Form:**
   $$\frac{a \to b, \quad a}{b}$$
2. **Conjunction of $m$ Premises:**
   $$\frac{a_1 \land \dots \land a_m \to b, \quad a_1, \dots, a_m}{b}$$
3. **Eliminating One Premise at a Time:**
   $$\frac{a_1 \land \dots \land a_m \to b, \quad a_i}{a_1 \land \dots \land \hat{a}_i \land \dots \land a_m \to b}$$
   where $\hat{a}_i$ denotes the **conjunction of all $a_j$ ($1 \le j \le m$) except $a_i$**.
   - Special case $m = 1$: An empty antecedent equals the truth constant $\top$ (since $\top \to b \equiv b$):
     $$\frac{a_1 \to b, \quad a_1}{\top \to b}$$
4. **Unified Fact Representation ($\top \to d \equiv d$, with $d = a_i$):**
   $$\frac{a_1 \land \dots \land a_m \to b, \quad \top \to d}{a_1 \land \dots \land \hat{a}_i \land \dots \land a_m \to b}$$
5. **Final Form — Rule Composition (when $d$ has its own premises, with $d = a_i$):**
   $$\frac{a_1 \land \dots \land a_m \to b, \quad c_1 \land \dots \land c_n \to d}{a_1 \land \dots \land \hat{a}_i \land \dots \land a_m \land c_1 \land \dots \land c_n \to b}$$

### 2.2 Soundness of Modus Ponens (Slide 9)
- **Theorem (Soundness):** Modus Ponens is **sound**: if the knowledge base is $P$ and $Q$ is proved via successive applications of Modus Ponens ($P \vdash_{MP} Q$), then:
  $$P \models Q$$
  (every interpretation satisfying $P$ also satisfies $Q$).

### 2.3 Horn Databases (Slide 11)
- **Definition:** A knowledge base consisting exclusively of well-formed formulas of the form:
  $$a_1 \land \dots \land a_m \to b \quad \equiv \quad \neg a_1 \lor \dots \lor \neg a_m \lor b$$
  where every $a_i$ ($i = 1, \dots, m$) and $b$ are **atoms** (positive atomic formulas, with no negation), is called a **Horn database** (`βάση Horn`).
  - Equivalently, every clause has **at most one positive literal** (definite Horn clause: **exact one** positive literal; a fact is written $\top \to b$).
- **Valid Horn Example:**
  $$\text{lawyer}(\text{John}) \to \text{rich}(\text{John}) \equiv \neg\text{lawyer}(\text{John}) \lor \text{rich}(\text{John})$$
  (1 negative literal, 1 positive atom -> Horn).
- **Invalid Non-Horn Example (Exam Trap!):**
  $$\top \to (\text{lawyer}(\text{John}) \lor \text{waiter}(\text{John})) \equiv \neg\text{lawyer}(\text{John}) \to \text{waiter}(\text{John})$$
  As a disjunction, this is $\text{lawyer}(\text{John}) \lor \text{waiter}(\text{John})$ — **two positive atoms** (disjunction in the conclusion / negative literal in the premise) -> **NOT Horn**.

### 2.4 Completeness for Horn Databases & Ginsberg's `O(n · d)` Theorem (Slides 12–13)
- **Theorem (Completeness for Horn Databases):** Modus Ponens is **complete** for Horn databases: if $P$ is a Horn database and $P \models Q$, then $P \vdash_{MP} Q$.
- **Sound & Complete Successive Modus Ponens Algorithm:**
  ```text
  ALGORITHM: Horn_Modus_Ponens(KB)
  Repeat while new formulas are added to KB:
    1. For each fact (T -> c) in KB:
    2.   If there is a formula (p1 ^ p2 ^ ... ^ pn -> c') in KB with p1 = c:
           Add (p2 ^ ... ^ pn -> c') to KB (if not already present).
           [If n = 1, add the new fact (T -> c').]
  ```
- **Ginsberg's Complexity Theorem (SOS):**
  Applied to a propositional or predicate (per Ginsberg) Horn database, proving that a specific atom follows from the KB takes at most $n \cdot d$ time:
  $$O(n \cdot d)$$
  where:
  - $n$ = **maximum number of premises** in any formula of the KB,
  - $d$ = **size of the KB** (total number of formulas).

### 2.5 SOS Exam Question: Why Modus Ponens Fails on Non-Horn KBs (Slide 14)
- **Question:** *What prevents Modus Ponens from being complete for non-Horn databases?*
- **Answer (a):** The possible presence of a **disjunction in the conclusion** of a formula.
- **Classic Counterexample:**
  $$P = \{a \lor b, \; a \to q, \; b \to q\}$$
  Semantically $P \models q$ (in every model of $P$, either $a$ holds so $q$ holds, or $b$ holds so $q$ holds). However, since neither $a$ nor $b$ is individually established, Modus Ponens cannot fire on either rule and fails to prove $q$.
- **Answer (b) — Solution:** Use the **Resolution Rule** (`αρχή της ανάλυσης`).

---

## 3. The Resolution Principle (`Resolution Refutation`) & Kowalski Form

### 3.1 Clausal Resolution Rule (Slides 15–16)
- **Key Property:** **Resolution** is the **single inference rule** required to derive all valid conclusions in a proof procedure using **proof by refutation** (`εις άτοπο απαγωγή`).
- **Sound & Complete** for all of `FOL`, provided all sentences are converted into **clausal form** (disjunctions of literals obtained via `Prenex CNF` and Skolemization).
- **Simple Form (at most 2 literals per clause):**
  $$\frac{p \lor \neg q, \quad z \lor q'}{\theta(p \lor z)}$$
  - $q'$ and $\neg q$ are **complementary literals** (`συμπληρωματικά ζεύγη`) with $\theta = \text{MGU}(q, q')$ ($\theta q \equiv \theta q'$).
  - The substitution $\theta$ **must be applied to the entire resolvent** (`αναλυθέν`) $p \lor z$.
- **General Form ($m$ and $n$ literals):**
  $$\frac{p_1 \lor \dots \lor p_m \lor \neg q, \quad q' \lor z_1 \lor \dots \lor z_n}{\theta(p_1 \lor \dots \lor p_m \lor z_1 \lor \dots \lor z_n)}$$
- **Essential Supporting Mechanisms (Completeness in Full `FOL`):**
  1. **Standardizing Apart (`τυποποίηση μεταβλητών`):** Rename variables before resolving two clauses so they share no variable names.
  2. **Factoring (`παραγοντοποίηση`):** If two literals of the same sign within a single clause unify via $\theta$, merge them into one (e.g., $P(X) \lor P(a)$ with $\{X/a\} \implies P(a)$).
  3. **Semi-Decidability (`ημι-καταληκτικότητα` — Church–Turing):** If $KB \models \alpha$, refutation is guaranteed to derive $\Box$ in finite steps; if $KB \not\models \alpha$, resolution may run indefinitely.

### 3.2 Kowalski Form of Resolution (Slide 18)
For higher human readability, clauses are written with negative literals on the left of $\to$ (as a conjunction of premises) and positive literals on the right (as a disjunction of conclusions):

$$\frac{p_1, p_2, \dots, p_m \to q \qquad z_1, z_2, \dots, z_n, q' \to s}{\theta(p_1, p_2, \dots, p_m, z_1, z_2, \dots, z_n \to s)}$$

where $\theta = \text{MGU}(q, q')$.

| Clause Type | Clausal Form | Kowalski Form | Semantics |
|---|---|---|---|
| **Fact** | $p$ | $\to p$ | $\top \to p$ (unconditionally true) |
| **Rule (Horn)** | $\neg p_1 \lor \dots \lor \neg p_m \lor q$ | $p_1, \dots, p_m \to q$ | $(p_1 \land \dots \land p_m) \to q$ |
| **Non-Horn Clause** | $\neg p_1 \lor q_1 \lor q_2$ | $p_1 \to q_1, q_2$ | $p_1 \to (q_1 \lor q_2)$ |
| **Negated Goal** | $\neg q$ | $q \to$ | $q \to \bot \equiv \neg q$ |
| **Empty Clause (Contradiction)** | $\Box$ | $\Box$ (or $\to$) | $\top \to \bot \equiv \bot$ |

### 3.3 Step-by-Step Resolution Refutation Algorithm
```text
ALGORITHM: FOL_Resolution_Refutation(KB, Goal)
1. Convert all formulas in KB to Clausal Form (Prenex CNF -> Skolem -> Clauses)
   or equivalently to Kowalski Form (standardizing variables apart).
2. Insert the negation of Goal into the clause set:
   - Clausal form:  ¬Goal (converted to clauses)
   - Kowalski form: Goal ->
3. Repeat:
   a. Pick two clauses C1, C2 with a complementary pair (q', ¬q)
      [Kowalski: q on the right of C1 and q' on the left of C2].
   b. Compute θ = MGU(q, q').
   c. Form the resolvent R = θ(Res(C1, C2)).
   d. If R == [] (empty clause): return SUCCESS (Goal proved by refutation).
   e. Add R to the clause set if not already present.
4. If no new resolvents can be generated: return FAILURE (KB does not entail Goal).
```

### 3.4 Non-Uniqueness of Proofs (Slide 20)
- **Proofs are NOT unique.** Different clause selection orders (e.g., **goal-driven / top-down** starting from `Goal ->` vs. **data-driven / bottom-up** starting from facts `-> p`) or different applicable rules produce distinct valid proof trees, all terminating at $\Box$.

---

## 4. Proof as Search, Resolution Strategies & Logic Programming

### 4.1 Proof as a Search Problem (Slide 21)
- **State Space:** Sets of clauses derived so far.
- **Single Transition Operator:** Applying the resolution rule to a compatible pair of clauses.
- **Goal State:** Deriving the empty clause $\Box$.

### 4.2 Search Strategies: `BFS`, Linear Resolution, and `SLD`-Resolution
1. **Breadth-First Search (`BFS`):**
   - *Advantage:* Complete and guarantees finding the **shortest possible proof**.
   - *Disadvantage:* Causes dramatic node growth and severe **combinatorial explosion**.
2. **Linear Resolution (`Γραμμική Ανάλυση` — SOS Definition):**
   - Restricts the search space while preserving refutation completeness: in **every resolution step**, **at least one** of the two parent clauses must be either:
     - an **input clause** (from the original KB or negated goal), OR
     - a **previous resolvent** on the **same branch** of the search tree.
   - Prevents wasteful resolutions between unrelated intermediate clauses across separate branches.
3. **Logic Programming & `Prolog` (`SLD`-Resolution — Slides 21–22):**
   - Extends classical logic with **control commands** and **operational/functional structures** for flexible application development.
   - **`Prolog`** restricts knowledge to **definite Horn clauses** and executes **`SLD`-resolution** (*Selected Linear Definite-clause resolution*): a specialization of linear resolution using **depth-first search (`DFS`)** with **backtracking**, always resolving the leftmost subgoal against rules in declaration order.
   - *Trade-off:* Low memory and fast execution, but susceptible to **infinite loops** (e.g., left-recursive rules) due to `DFS`.

### 4.3 Critical Evaluation of Predicate Logic (`FOL` — Slide 22)

| Advantages of `FOL` | Disadvantages of `FOL` |
|---|---|
| 1. Natural correspondence with **natural language** (objects, properties, relations). | 1. **Inability to express fuzziness / uncertainty:** Every sentence must be strictly True ($T$) or False ($F$). |
| 2. Satisfactory expression of **quantification** ($\forall, \exists$). | 2. **Additivity of results (Monotonicity):** New conclusions are only added; no mechanism exists to revise or retract a conclusion if it later proves wrong. |
| 3. Ability to **capture generality** (unlike Propositional Logic). | — |

---

## 5. Monotonic vs. Non-Monotonic Logic & Truth Maintenance Systems

### 5.1 Monotonic Logic (Slide 23)
In a **monotonic logic**, given an axiom system $S$ and the set of derivable formulas $F(S)$:
$$S \subseteq S' \implies F(S) \subseteq F(S')$$
Adding new axioms to $S$ **only monotonically increases** $F$ — previously derived conclusions are never invalidated.

- **Advantages:**
  1. Adding a new fact to $S$ requires **no re-checking** of existing conclusions.
  2. There is **no need to record dependency justifications** tracking which facts supported each derived conclusion.
- **Limitation (Motivation for Non-Monotonic Logic):**
  - In real-world domains, acquiring new axioms may require **shrinking** the set of valid conclusions by retracting those now shown to be false.

### 5.2 Four Real-World Scenarios Requiring Non-Monotonic Reasoning (Slide 23 — SOS)
1. **Incomplete knowledge:** The agent lacks full information about the world.
2. **Dynamically generated knowledge:** Knowledge is produced during the execution of actions whose necessity or correctness is uncertain beforehand.
3. **Changing knowledge:** The state of the world evolves over time.
4. **Use of assumptions (`υποθέσεις`):** Provisional assumptions are adopted that may later be contradicted.

### 5.3 Non-Monotonic Formalisms (Slide 24)
1. **Non-Monotonic Modal Logic (`Μη-Μονότονη Τροπική Λογική`):** Introduces a new **modal operator** (typically $M$) declaring that a proposition *"is consistent with current beliefs"*.
2. **Default Reasoning (`Συλλογιστική Εύλογων Υποθέσεων`):** Infers a conclusion from a given fact because *that is what normally holds* and *there is no evidence to the contrary* (e.g., if Tweety is a bird and it is consistent that Tweety flies, conclude Tweety flies; if we later learn Tweety is a penguin, retract it).
   - *Reiter's Default Rule Format (Supplementary):* $\frac{\alpha : \beta_1, \dots, \beta_n}{\gamma}$, where $\alpha$ is the prerequisite, $\beta_i$ are justifications (consistent with current KB), and $\gamma$ is the default conclusion (e.g., $\frac{\text{bird}(X) : \text{flies}(X)}{\text{flies}(X)}$).
   - *Prolog Practical Form:* **Negation as Failure (`NAF`, `\+ P`)** under the **Closed-World Assumption (`CWA`)**.

### 5.4 Truth Maintenance Systems: `TMS` vs. `ATMS` (Slide 24 — SOS)
Truth Maintenance Systems resolve monotonicity by **explicitly recording which facts/justifications were used to derive each conclusion** (a dependency network separate from the inference engine):

- **`TMS` (McAllester, 1980 — Justification-Based / Single-Context):**
  - Continuously maintains the consistency of a **single set of logical assertions** (`IN` / `OUT` labels) to find **a solution** (e.g., in a Constraint Satisfaction Problem — `CSP`).
  - When a contradiction arises, it retracts an offending assumption (`IN` -> `OUT`) and propagates the retraction along recorded justifications so dependent conclusions automatically become `OUT`.
- **`ATMS` (De Kleer, 1986 — Assumption-Based / Parallel Worlds):**
  - Enables finding **multiple alternative solutions** by reasoning across **parallel worlds** (`παράλληλοι κόσμοι` / contexts), tagging each conclusion with minimal consistent sets of assumptions (environments).
  - Each world is **internally consistent**, whereas different worlds may be **mutually inconsistent**.
  - Contradictory assumption sets are marked as **`NOGOOD`**, eliminating inconsistent worlds without chronological backtracking.

```text
[TMS — Single Context]
  Assumption A1 (IN) + Fact F1 (IN) --[Justification J1]--> Conclusion C1 (IN) --> C2 (IN)
  * New fact ¬A1 arrives -> Contradiction -> A1 becomes OUT => C1, C2 automatically OUT.

[ATMS — Parallel Worlds]
  Env E1 = {A1}     --> World W1 (internally consistent: C1, C2)
  Env E2 = {A2}     --> World W2 (internally consistent: C3, ¬C1)
  Env E3 = {A1, A2} --> NOGOOD (inconsistent -> pruned)
  * W1 and W2 coexist simultaneously (mutually inconsistent, each internally consistent).
```

---

## 6. Comparative Analysis & Complexity Summary

### 6.1 Classical `FOL` Inference Mechanisms

| Mechanism | Required KB Form | Soundness | Completeness | Time Complexity | Key Strengths & Limitations |
|---|---|---|---|---|---|
| **`Modus Ponens` / `GMP`** | Horn database ($a_1 \land \dots \land a_m \to b$) | **Yes** | **Horn only** (No for general `FOL`) | **$O(n \cdot d)$** (Ginsberg, polynomial) | Fast, simple, intuitive. Fails on disjunctive conclusions (e.g., $a \lor b, a \to q, b \to q \models q$). |
| **Resolution + Refutation** | Clausal (`CNF` + Skolem) or Kowalski | **Yes** | **Yes** (Full `FOL`, semi-decidable) | Exponential (worst case); may not halt if $KB \not\models Q$ | Single rule suffices for all `FOL`. With `BFS` finds shortest proof but suffers combinatorial explosion. |
| **Linear Resolution** | Clausal or Kowalski | **Yes** | **Yes** (Refutation complete) | Reduced search space (exponential worst case) | Prunes branching by requiring an input clause or same-branch ancestor resolvent at every step. |
| **`SLD`-Resolution (`Prolog`)** | Definite Horn clauses | **Yes** | **Yes** (for Horn; `DFS` may loop) | Depends on rule order & `DFS` depth | Efficient, low memory. Vulnerable to infinite recursion (left recursion) due to `DFS`. |

### 6.2 Monotonic vs. Non-Monotonic Logic & `TMS` / `ATMS`

| Feature | Classical Monotonic `FOL` | Non-Monotonic Modal / Default | `TMS` (McAllester, 1980) | `ATMS` (De Kleer, 1986) |
|---|---|---|---|---|
| **Effect of New Knowledge** | $F(S)$ grows monotonically only | New evidence defeats default assumptions | Retracts dependent assertions (`IN` -> `OUT`) | Marks inconsistent assumption sets as `NOGOOD` |
| **Dependency Tracking** | No (not required) | Implicit via consistency checks | Yes (justification graphs) | Yes (labels of minimal consistent environments) |
| **Active Worlds** | Single static world | Belief extensions | **One** consistent world at a time | **Multiple parallel worlds** (internally consistent, mutually inconsistent) |
| **Primary Goal** | Prove absolute truth | Handle incomplete info & exceptions | Find **one solution** (e.g., `CSP`) | Find **multiple alternative solutions** simultaneously |

---

## 7. Exam-Level Worked Examples

### Example 1: Progressive Modus Ponens & Horn Complexity `O(n · d)` (Slide 10)
**Given KB** (abbreviations: $L \equiv \text{lawyer}(\text{John})$, $R \equiv \text{rich}(\text{John})$, $H \equiv \text{house}(\text{house-of}(\text{John}), \text{John})$ *[printed as $\text{house}(\text{house-of}(\text{John}, \text{John}))$ on Slide 10]*, $B \equiv \text{big}(\text{house-of}(\text{John}))$, $W \equiv \text{work}(\text{house-of}(\text{John}))$):
1. $\top \to L$
2. $L \to R$
3. $\top \to H$
4. $H \land R \to B$
5. $B \land H \to W$

**Goal:** Prove $W$ ($\top \to W$) and compute Ginsberg's complexity bound.

**Step-by-Step Solution (Generalized Modus Ponens / Rule Composition):**
- **Horn Check:** Every formula has the form $a_1 \land \dots \land a_m \to b$ with positive atoms (equivalently $\neg a_1 \lor \dots \lor \neg a_m \lor b$, exact 1 positive literal) -> **Horn database**.
- **Derivation:**
  1. $\top \to H$ and $H \land R \to B$ (eliminate $H$, $d = a_1$) $\implies$ $R \to B$
  2. $R \to B$ and $B \land H \to W$ (compose on $B$, $d = a_1$) $\implies$ $R \land H \to W$
  3. $\top \to H$ and $R \land H \to W$ (eliminate $H$, $d = a_2$) $\implies$ $R \to W$
  4. $\top \to L$ and $L \to R$ (eliminate $L$, $m=1$) $\implies$ $\top \to R$
  5. $\top \to R$ and $R \to W$ (eliminate $R$, $m=1$) $\implies$ **$\top \to W$** (Q.E.D.)
- **Ginsberg Bound:** $d = 5$ formulas, $n = 2$ max premises per formula (in rules 4 and 5) $\implies$ at most $n \cdot d = 2 \cdot 5 = 10$ steps ($O(n \cdot d)$).
- *(In lifted `FOL` with `GMP`, $\theta = \{X/\text{John}\}$ unifies the rules directly in 3 steps: $\text{rich}(\text{John}) \to \text{big}(\text{house-of}(\text{John})) \to \text{work}(\text{house-of}(\text{John}))$.)*

---

### Example 2: Resolution Refutation in Clausal & Kowalski Form + Non-Uniqueness (Slides 16–20)
**Problem:** Prove $\text{replace}(\text{piston})$ (`αντικατάσταση(έμβολο)`) from the machine-fault KB.

**Clausal Form (Slide 16) & Equivalent Kowalski Form (Slide 18):**
- (1) $\text{fault}(\text{engine})$  |  $\to \text{fault}(\text{engine})$
- (2) $\text{part}(\text{piston}, \text{engine}, \text{not\_working})$  |  $\to \text{part}(\text{piston}, \text{engine}, \text{not\_working})$
- (3) $\text{symptom}(\text{piston}, \text{noise})$  |  $\to \text{symptom}(\text{piston}, \text{noise})$
- (4) $\text{component}(\text{piston}, \text{engine})$  |  $\to \text{component}(\text{piston}, \text{engine})$
- (5) $\neg\text{fault}(W) \lor \neg\text{part}(Z, W, \text{not\_working}) \lor \text{replace}(Z)$  |  $\text{fault}(W), \text{part}(Z, W, \text{not\_working}) \to \text{replace}(Z)$
- (6) $\neg\text{fault}(X) \lor \neg\text{symptom}(R, \text{noise}) \lor \neg\text{component}(R, X) \lor \text{replace}(R)$  |  $\text{fault}(X), \text{symptom}(R, \text{noise}), \text{component}(R, X) \to \text{replace}(R)$
- (7) **Negated Goal:** $\neg\text{replace}(\text{piston})$  |  $\text{replace}(\text{piston}) \to$

**Proof A — Top-Down (Goal-Driven) in Kowalski Form (Slide 19; mirrors Clausal Slide 17):**
```text
(5) fault(W), part(Z,W,not_working) -> replace(Z)       (7) replace(piston) ->
                           \                                      /
                            \                                    / θ = {Z/piston}
                             v                                  v
                     (8) fault(W), part(piston,W,not_working) ->
                                               |
(2) -> part(piston,engine,not_working)         | θ' = {W/engine}
                     \                         |
                      v                        v
                             (9) fault(engine) ->
                                       |
(1) -> fault(engine)                   | θ'' = {}
           \                           |
            v                          v
                            (10) [] (empty clause)
```

**Proof B — Bottom-Up (Data-Driven) in Kowalski Form (Slide 20 — Non-Uniqueness):**
1. (1) + (5) with $\theta = \{W/\text{engine}\} \implies$ (8') $\text{part}(Z, \text{engine}, \text{not\_working}) \to \text{replace}(Z)$
2. (2) + (8') with $\theta' = \{Z/\text{piston}\} \implies$ (9') $\to \text{replace}(\text{piston})$
3. (7) + (9') with $\theta'' = \emptyset \implies$ (10') $\Box$

**Proof C — Alternative Rule (6) (Depth 4, Linear & `SLD`):**
1. (6) + (7) with $\{R/\text{piston}\} \implies$ (8'') $\text{fault}(X), \text{symptom}(\text{piston}, \text{noise}), \text{component}(\text{piston}, X) \to$
2. (8'') + (3) with $\emptyset \implies$ (9'') $\text{fault}(X), \text{component}(\text{piston}, X) \to$
3. (9'') + (4) with $\{X/\text{engine}\} \implies$ (10'') $\text{fault}(\text{engine}) \to$
4. (10'') + (1) with $\emptyset \implies$ (11'') $\Box$
*(Every step resolves the previous resolvent with an input clause -> satisfies both **Linear Resolution** and **SLD-resolution**.)*

---

### Example 3: Full `FOL` Pipeline (`FOL -> Prenex CNF -> Skolemization -> Resolution`)
**Statements:**
- (P1) Every admin with a valid token has access to some critical server:
  $$\forall X \, \big((\text{admin}(X) \land \text{token}(X)) \to \exists Y \, (\text{server}(Y) \land \text{access}(X, Y))\big)$$
- (P2) Every user who accesses any critical server is audited:
  $$\forall U \, \forall V \, \big((\text{server}(V) \land \text{access}(U, V)) \to \text{audited}(U)\big)$$
- (P3) Anna is an admin with a valid token: $\text{admin}(\text{anna}) \land \text{token}(\text{anna})$.
- **Goal:** $\text{audited}(\text{anna})$.

**Conversion & Skolemization:**
- From (P1): eliminate $\to$, apply De Morgan, move $\exists Y$ to Prenex prefix ($\forall X \, \exists Y$), distribute $\lor$ over $\land$. Because $\exists Y$ is inside the scope of $\forall X$, replace $Y$ with **Skolem function** $sk(X)$ (NOT a constant!), drop $\forall X$, and standardize variables apart:
  - (R1) $\neg\text{admin}(X_1) \lor \neg\text{token}(X_1) \lor \text{server}(sk(X_1))$
  - (R2) $\neg\text{admin}(X_2) \lor \neg\text{token}(X_2) \lor \text{access}(X_2, sk(X_2))$
- From (P2): (R3) $\neg\text{server}(V) \lor \neg\text{access}(U, V) \lor \text{audited}(U)$
- From (P3): (R4) $\text{admin}(\text{anna})$, (R5) $\text{token}(\text{anna})$
- Negated Goal: (R6) $\neg\text{audited}(\text{anna})$

**Resolution Steps:**
1. (R3) + (R6), $\theta_1 = \{U/\text{anna}\} \implies$ (R7) $\neg\text{server}(V) \lor \neg\text{access}(\text{anna}, V)$
2. (R7) + (R2), $\theta_2 = \{X_2/\text{anna}, \; V/sk(\text{anna})\} \implies$ (R8) $\neg\text{server}(sk(\text{anna})) \lor \neg\text{admin}(\text{anna}) \lor \neg\text{token}(\text{anna})$
3. (R8) + (R1), $\theta_3 = \{X_1/\text{anna}\} \implies$ (R9) $\neg\text{admin}(\text{anna}) \lor \neg\text{token}(\text{anna})$ *(duplicate literals merged)*
4. (R9) + (R4), $\theta_4 = \emptyset \implies$ (R10) $\neg\text{token}(\text{anna})$
5. (R10) + (R5), $\theta_5 = \emptyset \implies$ (R11) $\Box$ (Proved!)

---

### Example 4: Non-Horn KB — Why `GMP` Fails vs. Resolution Succeeds
**Given KB:**
- (R1) $\text{lawyer}(\text{John}) \lor \text{waiter}(\text{John})$ *(2 positive atoms -> **Non-Horn**)*
- (R2) $\neg\text{lawyer}(X_1) \lor \text{employed}(X_1)$
- (R3) $\neg\text{waiter}(X_2) \lor \text{employed}(X_2)$
- **Goal:** $\text{employed}(\text{John})$ $\implies$ Negated Goal: (R4) $\neg\text{employed}(\text{John})$.

**Why `GMP` fails:** Neither $\text{lawyer}(\text{John})$ nor $\text{waiter}(\text{John})$ holds individually in the KB, so neither (R2) nor (R3) can fire, even though $KB \models \text{employed}(\text{John})$.

**Resolution Proof (Linear):**
1. (R4) + (R2), $\{X_1/\text{John}\} \implies$ (R5) $\neg\text{lawyer}(\text{John})$
2. (R5) + (R1), $\emptyset \implies$ (R6) $\text{waiter}(\text{John})$
3. (R6) + (R3), $\{X_2/\text{John}\} \implies$ (R7) $\text{employed}(\text{John})$
4. (R7) + (R4), $\emptyset \implies$ (R8) $\Box$ (Proved!)

*(In Kowalski form: (K1) $\to \text{lawyer}(\text{John}), \text{waiter}(\text{John})$ resolves with (K2) and (K3) to give $\to \text{employed}(\text{John}), \text{employed}(\text{John}) \equiv \to \text{employed}(\text{John})$, which resolves with (K4) $\text{employed}(\text{John}) \to$ to yield $\Box$.)*

---

### Example 5: Monotonic Failure vs. `TMS` vs. `ATMS` (Server Fault Diagnosis)
**Scenario:** Assumptions $A_1 = \text{switch\_ok}$, $A_2 = \text{psu\_ok}$. Rules:
- $\text{no\_ping} \land A_1 \land A_2 \to \text{sw\_fault}$
- $\text{no\_ping} \land \neg A_1 \to \text{net\_fault}$
- $\text{no\_ping} \land \neg A_2 \to \text{power\_fault}$
- At $t_0$: $\text{no\_ping}$ holds (default assumptions $A_1, A_2$ yield $\text{sw\_fault}$). At $t_1$: sensor reports $\text{power\_led\_off} \to \neg A_2$.

**Comparison of Behavior at $t_1$:**
1. **Classical Monotonic `FOL`:** $S_1 = S_0 \cup \{\text{power\_led\_off}\}$ contains both $A_2$ and $\neg A_2$ (**inconsistent**). Because $S_0 \subseteq S_1 \Rightarrow F(S_0) \subseteq F(S_1)$ and no justifications are stored, $\text{sw\_fault}$ cannot be retracted.
2. **`TMS` (McAllester, 1980):** Stores justification $J_1: \{\text{no\_ping}, A_1, A_2\} \to \text{sw\_fault}$ (all `IN` at $t_0$). At $t_1$, $\neg A_2$ triggers a contradiction with $A_2$. The `TMS` flips $A_2$ to **`OUT`**, which automatically invalidates $J_1$ so $\text{sw\_fault}$ becomes **`OUT`**, while $\text{power\_fault}$ becomes **`IN`**. Maintains **one** consistent world.
3. **`ATMS` (De Kleer, 1986):** Maintains **parallel worlds** simultaneously:
   - $W_1$: $\{A_1, A_2\} \Rightarrow \text{sw\_fault}$
   - $W_2$: $\{\neg A_1, A_2\} \Rightarrow \text{net\_fault}$
   - $W_3$: $\{A_1, \neg A_2\} \Rightarrow \text{power\_fault}$
   - $W_4$: $\{\neg A_1, \neg A_2\} \Rightarrow \text{net\_fault} \land \text{power\_fault}$
   At $t_1$ ($\neg A_2$ observed), any environment containing $A_2$ becomes **`NOGOOD`** ($W_1, W_2$ discarded), immediately leaving **both** consistent alternative diagnoses $W_3$ and $W_4$ available with no backtracking.

---

## 8. SOS Exam Survival Guide, Common Pitfalls & Rapid Review

### 8.1 High-Frequency Exam Traps (Pitfalls)
1. **Confusing Soundness and Completeness of `GMP` / Modus Ponens:** `GMP` is **always sound**, but **complete ONLY for Horn databases** — never for general `FOL`.
2. **Misidentifying Non-Horn Formulas:** $\neg\text{lawyer}(\text{John}) \to \text{waiter}(\text{John})$ looks like an implication with one conclusion atom, but it is **NOT Horn**! All $a_i$ and $b$ in $a_1 \land \dots \land a_m \to b$ must be **positive atoms**; converting it yields $\text{lawyer}(\text{John}) \lor \text{waiter}(\text{John})$ (two positive literals).
3. **Forgetting to Negate the Goal in Resolution:** Refutation requires adding **$\neg Q$** (clausal) or **$Q \to$** (Kowalski). Adding $Q$ directly will never derive $\Box$.
4. **Swapping Facts and Goals in Kowalski Form:** A **fact** has an empty left-hand side ($\to p$), while a **negated goal** has an empty right-hand side ($p \to$). Swapping them invalidates the proof.
5. **Applying $\theta$ Only to the Cancelled Literals:** The unifier $\theta$ must be applied to the **entire resolvent** $\theta(p \lor z)$, not just to $q'$ and $\neg q$.
6. **Using a Skolem Constant Instead of a Skolem Function:** When $\exists Y$ is inside the scope of $\forall X$, you must use $sk(X)$, not a constant $c$.
7. **Confusing `TMS` and `ATMS`:** `TMS` (McAllester, 1980) = **single** consistent world (one solution, e.g., `CSP`); `ATMS` (De Kleer, 1986) = **parallel worlds** (internally consistent, mutually inconsistent; multiple alternative solutions).

### 8.2 Classic "Agree / Disagree" & Exam-Critical Questions
- **Q1:** *What prevents Modus Ponens from being complete for general KBs, and how do we solve it?*
  - **Answer:** Disjunction in the conclusion (counterexample: $\{a \lor b, a \to q, b \to q\} \models q$). Solved by using the **Resolution Rule**.
- **Q2 (Agree/Disagree):** *"Breadth-First Search (`BFS`) in resolution always finds the shortest proof without computational cost."*
  - **Disagree:** `BFS` does guarantee the shortest proof, but it causes dramatic node growth and **combinatorial explosion**, which motivates **Linear Resolution**.
- **Q3 (Agree/Disagree):** *"In monotonic logic, adding a new axiom requires re-checking all previously derived conclusions."*
  - **Disagree:** The opposite is true — avoiding re-checks and dependency tracking is an **advantage** of monotonic logic, but it becomes a **disadvantage** in dynamic or incomplete environments where conclusions must be retracted.
- **Q4 (Agree/Disagree):** *"A resolution refutation proof for a given goal is always unique."*
  - **Disagree:** Proofs are **not unique**; different clause orderings (top-down vs. bottom-up) or different applicable rules yield different valid refutation trees.

### 8.3 Last-Minute SOS Cheat Sheet

| Concept / Rule | Formula / Core Definition | Exam-Critical Takeaway |
|---|---|---|
| **Universal Elimination (Rule 7)** | $\forall X \, p(X) \vdash p(a)$, $\theta = \{X/a\}$ | Instantiates $\forall$ to a constant / ground term |
| **Existential Introduction (Rule 8)** | $p(a) \vdash \exists X \, p(X)$, $\theta = \{X/a\}$ | Generalizes from a specific constant |
| **Generalized Modus Ponens (`GMP`)** | $\frac{p'_1,\dots,p'_n,\; p_1\land\dots\land p_n \to q}{\theta q}$ ($\theta p'_i \equiv \theta p_i$) | 1-step lifted MP; sound, complete **only for Horn** |
| **Generalized MP (Composition)** | $\frac{a_1\land\dots\land a_m \to b,\; c_1\land\dots\land c_n \to d}{a_1\land\dots\land \hat{a}_i\land\dots\land a_m\land c_1\land\dots\land c_n \to b}$ ($d=a_i$) | $\hat{a}_i$ = all $a_j$ except $a_i$; facts written $\top \to d$ |
| **Horn Database & Ginsberg Bound** | $a_1 \land \dots \land a_m \to b \equiv \neg a_1 \lor \dots \lor \neg a_m \lor b$ | $a_i, b$ positive atoms; MP complexity **$O(n \cdot d)$** |
| **Resolution (Clausal)** | $\frac{p \lor \neg q,\; z \lor q'}{\theta(p \lor z)}$ ($\theta q \equiv \theta q'$) | Single sound & complete rule for `FOL` via refutation ($\Box$) |
| **Resolution (Kowalski)** | $\frac{p_1,\dots,p_m \to q \;;\; z_1,\dots,z_n, q' \to s}{\theta(p_1,\dots,p_m, z_1,\dots,z_n \to s)}$ | Fact: $\to p$; Negated Goal: $q \to$; Contradiction: $\Box$ |
| **Linear Resolution** | At least 1 parent is an input clause or same-branch ancestor resolvent | Mitigates `BFS` combinatorial explosion; complete |
| **`Prolog` & `SLD`-Resolution** | Definite Horn clauses + `SLD`-resolution (`DFS` + backtracking) | Logic programming = classical logic + control structures |
| **Monotonicity** | $S \subseteq S' \implies F(S) \subseteq F(S')$ | No retraction; fails in 4 real-world scenarios |
| **4 Non-Monotonic Scenarios** | Incomplete, dynamically generated, changing knowledge, assumptions | Memorize all 4 verbatim for theory questions |
| **Non-Monotonic Modal / Default** | Modal operator ($M$: consistent with beliefs) / normal-case inference | Retracts conclusion when contrary evidence arrives |
| **`TMS` (McAllester, 1980)** | Justification-based (`IN`/`OUT`); **1** consistent world | Used to find **a solution** (e.g., `CSP`) |
| **`ATMS` (De Kleer, 1986)** | Assumption-based; **parallel worlds** (`NOGOOD` pruning) | Worlds internally consistent, mutually inconsistent; **multiple solutions** |
