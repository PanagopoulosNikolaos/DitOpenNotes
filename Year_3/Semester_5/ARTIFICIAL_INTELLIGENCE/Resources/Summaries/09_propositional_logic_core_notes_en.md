# Lecture 09 — Propositional Logic (SOS Core Exam Notes)

> **Primary Sources:** `Lectures/lecture_09_propositional_logic.pdf` (Slides 1–94) and `Resources/Notes/09_propositional_logic.md`
> **Scope:** Syntax, Semantics, Truth Tables, Logical Equivalences, Normal Forms (`DNF`/`CNF`), Inference Rules, Resolution Refutation, Computational Complexity (`SAT`/`Horn Clauses`), and Limitations of Propositional Logic (`PL`).

---

## 1. Conceptual Framework & Role of Logic

### 1.1 Computation Problem vs. Intelligence Problem (Slides 2, 6)
Solving an AI problem with logic mirrors classical programming in four steps:

| Step | Computation Problem (Classical Programming) | Intelligence Problem (Knowledge-Based Systems) |
| :---: |---|---|
| **1** | Devise the algorithm | Identify the required knowledge |
| **2** | Choose a programming language | Choose a Knowledge Representation (`KR`) language |
| **3** | Code the algorithm | Encode the problem's knowledge |
| **4** | Execute the program | Generate new knowledge *(this is a **search problem** — Slide 6)* |

- **Key Insight:** Automated inference (Step 4) is a **search problem** over logical sentences where inference rules act as transition operators.

### 1.2 Definition of Logic & The 3 Fundamental Questions (Slides 3–4, 6)
**Logic** consists of the rules governing thought and the formal study of procedures that derive **conclusions** from **premises** using sentences about the state of the world. As a `KR` language, its primary forms are **Propositional Logic (`PL`)**, **Predicate Logic**, and **First-Order Logic (`FOL`)**.

Every logical system answers **three fundamental questions**:
1. **Consistency:** Can two (or more) sentences be true simultaneously? (Does at least one world state satisfy all of them?)
2. **Consequence (Entailment):** Does a sentence necessarily follow from the sentences already known to be true?
3. **Equivalence:** Do two sentences (or sets of sentences) have the exact same meaning (true in the exact same world states)?

### 1.3 Types of Logic & System Architecture (Slides 5–6)
A logical system consists of three layers: **Syntax** (valid expressions), **Semantics** (truth values and models), and **Proof Theory** (inference rules and derivation procedures).

| Type of Logic | Allowed Truth Values | Description |
|---|---|---|
| **Classical Logic** | $\{T, F\}$ (or $\{1, 0\}$) | Every proposition is strictly true or false (bivalent). Includes `PL`. |
| **Three-Valued Logic** | $\{T, F, U\}$ | Every proposition is true, false, or **undefined/unknown**. |
| **Fuzzy Logic** | Interval $[0, 1]$ | Continuous degree of truth from $0$ (completely false) to $1$ (completely true). |

### 1.4 Propositions (`Atoms`) (Slide 14)
- **Definition:** A sentence is a **proposition** (or atomic formula) if and only if it describes a state of affairs and can be evaluated as **True ($T$)** or **False ($F$)**.
- **Subject & Predicate:** In natural language, declarative sentences have a **subject** (entity referred to) and a **predicate** (what is stated about it). In `PL`, however, each proposition is treated as an **indivisible unit (atom)**—its internal subject and predicate cannot be accessed.
- **Valid Propositions:** *"John lives in Arta."*, *"Nikos opened the door."*
- **NOT Propositions:** Questions (*"What is the capital of Greece?"*) and commands/prohibitions (*"Do not talk on the phone while driving."*)—they carry no truth value.

---

## 2. Syntax & Semantics of Propositional Logic

### 2.1 Syntax, Alphabet & BNF Grammar (Slides 13, 15–17, 23, 25)
**Alphabet of `PL`:**
1. **Propositional symbols / atoms ($\mathcal{P}$):** Latin letters ($P, Q, R, \dots$ or $p, q, r, P_1, \dots$) representing atomic facts.
2. **Five logical connectives:** $\neg$ (Negation / `NOT`), $\land$ (Conjunction / `AND`), $\lor$ (Disjunction / `OR`, inclusive), $\to$ or $\Rightarrow$ (Implication / `IF...THEN`), $\leftrightarrow$ or $\Leftrightarrow$ (Biconditional / `IFF`).
3. **Three punctuation marks (Slide 15):** Left parenthesis `(`, right parenthesis `)`, and comma `,`.

**BNF Grammar for Well-Formed Formulas (`wff`, Slide 23):**
```bnf
Sentence          -> AtomicSentence | ComplexSentence
AtomicSentence    -> P | Q | ...
ComplexSentence   -> (Sentence) | ¬ Sentence | Sentence BinaryConnective Sentence
BinaryConnective  -> ∧ | ∨ | → | ↔
```

**Inductive Definition of `wff` (Slide 25):**
1. Every atom ($p, q, r, \dots$) is a `wff`.
2. If $A$ is a `wff`, then $\neg A$ is a `wff`.
3. If $A$ and $B$ are `wff`s, then $(A \land B)$, $(A \lor B)$, $(A \to B)$, and $(A \leftrightarrow B)$ are `wff`s.
4. Nothing else is a `wff`.

- **Valid `wff` examples:** $((p \land q) \to r)$ and $\neg\neg((p \lor q) \leftrightarrow \neg r)$.
- **Invalid examples:** $p\neg$ (unary $\neg$ must precede the formula) and $\to p \land q$ (binary connective missing left operand).
- **Standard Operator Precedence (highest to lowest):** $\neg \;>\; \land \;>\; \lor \;>\; \to \;>\; \leftrightarrow$ (still use explicit parentheses in exams to avoid ambiguity).
- **Classic Formalization Example ("unless", Slide 17):** *"If it rains ($P_1$) and I do not have an umbrella ($\neg P_2$), then I will get wet ($P_3$) unless I am lucky ($P_4$)."*
  $$(P_1 \land \neg P_2) \to (P_3 \lor P_4)$$
  *(Because "$A$ unless $B$" means $\neg B \to A \Leftrightarrow A \lor B$.)*

### 2.2 Semantics, Interpretations, Models & Truth Tables (Slides 18–21, 24, 26, 91)
- **Interpretation ($I$):** A mapping $I : \mathcal{P} \to \{\text{true}, \text{false}\}$ assigning truth values to atoms, uniquely extended to complex `wff`s via truth tables.
- **Model:** An interpretation $I$ is a **model** of $\phi$ (i.e., $I$ *satisfies* $\phi$) iff $I(\phi) = T$.

| $P$ | $Q$ | $\neg P$ | $P \land Q$ | $P \lor Q$ | $P \to Q$ | $P \leftrightarrow Q$ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| $T\ (1)$ | $T\ (1)$ | $F\ (0)$ | $T\ (1)$ | $T\ (1)$ | $T\ (1)$ | $T\ (1)$ |
| $T\ (1)$ | $F\ (0)$ | $F\ (0)$ | $F\ (0)$ | $T\ (1)$ | **$F\ (0)$** | $F\ (0)$ |
| $F\ (0)$ | $T\ (1)$ | $T\ (1)$ | $F\ (0)$ | $T\ (1)$ | $T\ (1)$ | $F\ (0)$ |
| $F\ (0)$ | $F\ (0)$ | $T\ (1)$ | $F\ (0)$ | $F\ (0)$ | $T\ (1)$ | $T\ (1)$ |

**SOS Properties of Implication & Biconditional (Slides 19–21):**
- In $P \to Q$, $P$ is the **antecedent** and $Q$ is the **consequent**. Implications are also called **rules** (in Prolog: `Q :- P`, read "$Q$ if $P$").
- $P \to Q$ represents directed truth transfer and is **False ONLY when $P = T$ and $Q = F$**. Whenever $P = F$, $P \to Q$ is always True: **"Falsity implies anything!"**
- $P \leftrightarrow Q$ is True iff $P$ and $Q$ have the **same truth value**, and equals $(P \to Q) \land (Q \to P)$.

### 2.3 Classification of Formulas & Formula Sets (Slides 27–29, 91)

| Category | Single Formula $\phi$ | Set of Formulas $S$ | Examples |
|---|---|---|---|
| **Tautology / Valid** ($\models \phi$) | $I(\phi) = T$ for **every** interpretation $I$. | Every $I$ satisfies every formula in $S$. | $p \lor \neg p$, $(p \lor q) \leftrightarrow \neg(\neg p \land \neg q)$, $P \to (P \lor Q)$ |
| **Contradiction / Unsatisfiable** | $I(\phi) = F$ for **every** interpretation $I$ (no models). | No interpretation satisfies all formulas in $S$. | $p \land \neg p$, $(p \to q) \land (p \land \neg q)$ |
| **Satisfiable** | Exists **at least one** $I$ with $I(\phi) = T$. | Exists at least one $I$ satisfying all formulas in $S$. | $P$, $P \lor Q$, $(P \land R) \lor Q$ |

*(Note: Every tautology is satisfiable, but not vice versa. A satisfiable non-tautology is contingent.)*

### 2.4 Logical Entailment ($\models$) vs. Equivalence ($\Leftrightarrow$) — Syntax vs. Semantics (Slides 27, 29–35)
- **Logical Entailment ($A \models B$ or $S \models P$):** Every model of $A$ (or $S$) is also a model of $B$ (or $P$). Example: $P \land Q \models P \lor Q$.
- **Logical Equivalence ($A \Leftrightarrow B$):** $A$ and $B$ have the **exact same models** (identical truth-table columns; $A \models B$ and $B \models A$). Example: $P \to Q \Leftrightarrow \neg P \lor Q$.
- **SOS Exam Distinction (Slide 30):**
  - $\to$ and $\leftrightarrow$ belong to the **syntax** of the object language (connectives inside a `wff`).
  - $\models$ and $\Leftrightarrow$ belong to the **semantics / metalanguage** (statements about the relationship between models of sentences).
- **Bridge Theorems:**
  - **Deduction Theorem:** $A \models B \iff \models (A \to B) \iff (A \land \neg B)$ is **unsatisfiable** (the mathematical foundation of Proof by Contradiction / Refutation).
  - **Equivalence Theorem:** $A \Leftrightarrow B \iff \models (A \leftrightarrow B)$.

---

## 3. Logical Equivalences & Normal Forms (`DNF` / `CNF`)

### 3.1 The 7 Core Logical Equivalences (Slide 36)

| # | Logical Equivalence | Name |
| :---: |---|---|
| **1** | $P \Leftrightarrow \neg\neg P$ | Double Negation Law |
| **2** | $(\neg P \lor \neg Q) \Leftrightarrow \neg(P \land Q)$ | 1st De Morgan's Law |
| **3** | $(\neg P \land \neg Q) \Leftrightarrow \neg(P \lor Q)$ | 2nd De Morgan's Law |
| **4** | $(P \lor Q) \land R \Leftrightarrow (P \land R) \lor (Q \land R)$ | Distribution of Conjunction ($\land$ over $\lor$) |
| **5** | $(P \land Q) \lor R \Leftrightarrow (P \lor R) \land (Q \lor R)$ | Distribution of Disjunction ($\lor$ over $\land$) |
| **6** | $(P \to Q) \Leftrightarrow \neg P \lor Q$ | Implication Elimination |
| **7** | $(P \leftrightarrow Q) \Leftrightarrow (P \to Q) \land (Q \to P)$ | Biconditional Elimination |

- **Consequence:** Using (6) and (7), **any `PL` formula can be rewritten equivalently using only $\{\neg, \land, \lor\}$**.

### 3.2 `DNF` and `CNF` (Slides 37–45)
- **Literal:** An atom ($P$, positive literal) or its negation ($\neg P$, negative literal).
- **Disjunctive Normal Form (`DNF`):** A disjunction of conjunctions of literals: $\bigvee_{i=1}^{m} \left(\bigwedge_{j=1}^{k_i} L_{ij}\right)$.
  - Example: $(p_1 \land p_2) \lor (\neg p_3 \land p_4) \lor (\neg p_5 \land p_6 \land p_7)$.
- **Conjunctive Normal Form (`CNF`):** A conjunction of disjunctions of literals: $\bigwedge_{i=1}^{m} \left(\bigvee_{j=1}^{k_i} L_{ij}\right)$. Each disjunction is called a **clause**.
  - Example: $(p_1 \lor p_2) \land (\neg p_3 \lor p_4) \land (p_5 \lor p_6 \lor \neg p_7)$.
- **Trade-off (Slide 42):** Normal forms are less intuitive for humans than the original formula, but dramatically simplify automated evaluation and inference.
- **Uses of Normal Forms (Slide 45):**
  1. **Tautology check:** In `CNF`, a formula is a tautology iff every clause contains a complementary pair ($P \lor \neg P$); in `DNF`, if any disjunct is always true.
  2. **Contradiction check:** In `CNF`, if any clause is a contradiction (e.g., empty clause $\Box$), the entire formula is a contradiction; in `DNF`, iff every disjunct contains a contradiction ($P \land \neg P$).
  3. **Finding a model:** Straightforward in `DNF` by satisfying any non-contradictory conjunction (e.g., $P \land (P \to Q) \Leftrightarrow (P \land \neg P) \lor (P \land Q)$, immediately yielding the unique model $I(P)=T, I(Q)=T$ — Slide 39).
  4. **Mandatory input format** for the **Resolution** algorithm (`CNF` clauses).

### 3.3 Deterministic 3-Step Algorithm to Convert to `CNF` (Slide 43)
1. **Eliminate $\leftrightarrow$ and $\to$:**
   - Replace $(A \leftrightarrow B)$ with $(A \to B) \land (B \to A)$.
   - Replace $(A \to B)$ with $(\neg A \lor B)$.
2. **Move negations ($\neg$) inward to atoms:**
   - Apply De Morgan's Laws: $\neg(A \land B) \Leftrightarrow \neg A \lor \neg B$ and $\neg(A \lor B) \Leftrightarrow \neg A \land \neg B$.
   - Eliminate double negations: $\neg\neg A \Leftrightarrow A$.
3. **Repeatedly distribute $\lor$ over $\land$:**
   - Apply $(A \land B) \lor C \Leftrightarrow (A \lor C) \land (B \lor C)$ until no $\lor$ contains a nested $\land$.
   - Drop outer $\land$ symbols to express the result as a set of **clauses** (`clausal form`).

*(To obtain `DNF` instead, replace Step 3 with distributing $\land$ over $\lor$.)*

---

## 4. Inference Mechanisms, Proof Theory & Resolution

An **Inference Mechanism** operates on a knowledge base $S$ (a set of `wff`s) to either: (1) generate all formulas entailed by $S$, or (2) decide whether $S \models P$ (Slides 46, 50).

### 4.1 Truth Tables (Semantic Method — Slides 51–56)
- Enumerate all $2^N$ truth assignments for $N$ atoms.
- $S \models P$ holds iff **in every row where all premises in $S$ are $1$ ($T$), $P$ is also $1$ ($T$)**.
- **Fatal Limitation:** Exponential blowup—just $N = 15$ atoms requires $2^{15} = 32{,}768$ rows (Slide 51).

### 4.2 Logical Proof, Soundness & Completeness (Slides 47–49, 57–67, 73)
- **Inference Rule:** Pattern $\alpha_1, \dots, \alpha_n \models \beta$ (written as $\dfrac{\alpha_1, \dots, \alpha_n}{\beta}$ with $\therefore$), where $\alpha_i$ are **conditions** and $\beta$ is the **conclusion**.
- **Proof ($S \vdash_\Delta P$):** Finite sequence of inference rule applications from a rule set $\Delta$ deriving $P$ (or a contradiction) from $S$.
- **Proof Procedure:** Consists of a rule set $\Delta$ **plus** an algorithm for applying them (Slide 67). Evaluated on 3 properties:
  1. **Soundness:** Every derived conclusion is genuinely entailed (no false conclusions):
     $$\forall P:\quad (S \vdash_\Delta P) \;\Rightarrow\; (S \models P)$$
  2. **Completeness:** Every entailed conclusion can be derived:
     $$\forall P:\quad (S \models P) \;\Rightarrow\; (S \vdash_\Delta P)$$
  3. **Efficiency:** Practical time and space cost.

### 4.3 The 7 Core Inference Rules (Slides 59–66)

| # | Rule Name | Form | Meaning / Example |
| :---: |---|---|---|
| **1** | **And Elimination** | $\dfrac{P_1 \land P_2 \land \dots \land P_N}{P_i}$ | From a conjunction, derive any conjunct. |
| **2** | **And Introduction** | $\dfrac{P_1,\ P_2,\ \dots,\ P_N}{P_1 \land P_2 \land \dots \land P_N}$ | Combine proven formulas into a conjunction. |
| **3** | **Or Introduction** | $\dfrac{P_1}{P_1 \lor P_2 \lor \dots \lor P_N}$ | Weaken a proven fact into a disjunction. |
| **4** | **Double Negation Elimination** | $\dfrac{\neg\neg P}{P}$ | Drop two consecutive negations. |
| **5** | **Modus Ponens** | $\dfrac{P,\quad P \to Q}{Q}$ | Affirm antecedent to derive consequent. |
| **6** | **Modus Tollens** | $\dfrac{\neg Q,\quad P \to Q}{\neg P}$ | Deny consequent to negate antecedent. |
| **7** | **Resolution** | $\dfrac{P \lor Q,\quad \neg Q \lor R}{P \lor R}$ | Eliminate one complementary pair $(Q, \neg Q)$. |

### 4.4 Resolution & Proof by Refutation (Robinson, 1965 — Slides 73–90)
Using many rules creates a huge branching factor in proof search. **Resolution** reduces inference to a **single rule** operating on `CNF` clauses:

$$\frac{P \lor R,\quad \neg P \lor Q}{R \lor Q}$$

- **$P$ and $\neg P$:** **Complementary pair**.
- **$R \lor Q$:** **Resolvent**.
- **Empty Clause ($\Box$):** Derived by resolving two complementary unit clauses $Q$ and $\neg Q$; denotes **contradiction**.

**SOS Theorem on Soundness & Completeness of Resolution (Slide 84):**
- **Direct Resolution** is **sound**, but **NOT complete** (it cannot directly derive every entailed sentence—e.g., from $\{P\}$ it cannot derive $P \lor Q$ even though $P \models P \lor Q$).
- **Resolution with Refutation (Proof by Contradiction)** is **both sound AND complete** for `PL`.

**Algorithm `PL-Resolution-Refutation(KB, α)`:**
1. Convert all sentences in `KB` to `CNF` (set of clauses `Clauses`).
2. Negate the target conclusion ($\neg\alpha$), convert $\neg\alpha$ to `CNF`, and add its clauses to `Clauses`.
3. Repeatedly select pairs of clauses $(C_i, C_j) \in \text{Clauses}$ containing a complementary pair $(L, \neg L)$ and compute their resolvent $R$ (eliminating **exactly one** complementary pair per step, and removing duplicate literals inside $R$).
   - If $R = \Box$ (empty clause): **Return TRUE** (contradiction found $\implies KB \models \alpha$).
   - Add $R$ to `New`.
4. If $\text{New} \subseteq \text{Clauses}$ (no new clauses can be generated without finding $\Box$): **Return FALSE** ($KB \not\models \alpha$).
5. Set $\text{Clauses} \leftarrow \text{Clauses} \cup \text{New}$ and repeat Step 3.

---

## 5. Computational Complexity, Horn Clauses & Trade-Offs of `PL`

### 5.1 Complexity Results & Horn Clauses (Slide 92)

| Problem in `PL` | Decision Question | Complexity Class | Significance |
|---|---|---|---|
| **Satisfiability (`SAT`)** | Exists $I$ such that $I(\phi) = T$? | **`NP-complete`** *(Cook, 1971)* | First problem proven `NP-complete`; polynomial algorithm very unlikely in general. |
| **Validity / Entailment** | Does $I(\phi) = T$ for all $I$ ($\models \phi$)? | **`co-NP-complete`** | Dual of `SAT`: $\phi$ is valid $\iff \neg\phi$ is unsatisfiable. |
| **Horn Satisfiability (`HORN-SAT`)** | Is a conjunction of Horn clauses satisfiable? | **`P` (Polynomial time)** | Solvable in linear time $O(n)$ via unit propagation / forward chaining. |

- **Horn Clause Definition (Slide 92):** A clause with **at most one positive literal**:
  $$P_1 \land P_2 \land \dots \land P_n \Rightarrow Q \quad \Longleftrightarrow \quad \neg P_1 \lor \neg P_2 \lor \dots \lor \neg P_n \lor Q$$
  - Includes: **Definite rules** ($1$ positive literal + negative literals), **Facts** (unit positive clause $Q$), and **Goal / Integrity constraints** ($0$ positive literals, e.g., $\neg P_1 \lor \neg P_2$).
  - Foundation of rule-based systems and logic programming (`Prolog`).
  - *(Note: General non-Horn `SAT` solvers rely on backtracking with unit propagation & pure symbols like `DPLL`, or local search like `WalkSAT`.)*

### 5.2 Comparison of Inference Methods in `PL`

| Method | Required Form | Sound | Complete | Worst-Case Time | Key Trade-Offs |
|---|---|:---:|:---:|---|---|
| **Truth Tables** | Any `wff` | Yes | Yes | $O(2^N)$ | Always exponential, even for trivial KBs. |
| **Direct Rules (`MP`, `MT`, etc.)** | General `wff` | Yes | Depends on $\Delta$ (No for `MP` alone on non-Horn) | Exponential search | Human-readable, but large branching factor. |
| **Direct Resolution** | `CNF` clauses | Yes | **No** (Slide 84) | Exponential | Cannot derive all entailed formulas directly. |
| **Resolution Refutation** | `CNF` + `CNF`($\neg\alpha$) | **Yes** | **Yes** | Exponential (`co-NP-complete`) | Single rule; ideal for automation. |
| **Horn Clauses (`HORN-SAT` / `MP`)** | Horn ($\le 1$ pos. literal) | **Yes** | **Yes** (for Horn KBs) | **Polynomial** ($O(n)$) | Fast, but cannot express indefinite disjunctions ($A \lor B$). |

### 5.3 Pros, Cons & Transition to First-Order Logic (`FOL`) (Slides 93–94)

| Advantages of `PL` (Slide 93) | Limitations / Weaknesses of `PL` (Slides 93–94) |
|---|---|
| **1. Syntactic simplicity:** Minimal alphabet, simple BNF grammar, easy to implement. | **1. Lack of generality:** Cannot express general rules across classes of objects. |
| **2. Decidability:** Every entailment/SAT query always terminates in finite time with a definite Yes/No answer (unlike `FOL`, which is **semi-decidable**). | **2. World of indivisible facts:** Assumes the world is only $T/F$ facts; no access to **objects, subjects, or predicates** (e.g., *"Panagiotis is a painter"*, *"Every painter draws portraits"*). |
| **3. Simple semantics & complete resolution:** Sound/complete proof via Resolution Refutation without variable unification. | **3. No quantifiers ($\forall, \exists$):** Cannot model *"Every human is mortal"* or *"There exists a number greater than 5"*. |
| — | **4. Large, unwieldy KBs:** Requires a separate atom and rule for every individual entity. |

- **Transition:** **First-Order Logic (`FOL`)** addresses these expressive weaknesses by introducing objects, predicates, functions, variables, and quantifiers ($\forall, \exists$).

---

## 6. High-Yield Worked Examples (Exam Blueprints)

### Example 1: Step-by-Step `CNF` Conversion (Slide 44)
**Task:** Convert $\phi = \neg((\neg p \to \neg q) \land \neg r)$ to `CNF`.
1. $\neg((\neg\neg p \lor \neg q) \land \neg r)$ *(Implication elimination)*
2. $\neg((p \lor \neg q) \land \neg r)$ *(Double negation)*
3. $\neg(p \lor \neg q) \lor \neg\neg r$ *(1st De Morgan)*
4. $\neg(p \lor \neg q) \lor r$ *(Double negation)*
5. $(\neg p \land \neg\neg q) \lor r$ *(2nd De Morgan)*
6. $(\neg p \land q) \lor r$ *(Double negation)*
7. $(\neg p \lor r) \land (q \lor r)$ *(Distribute $\lor$ over $\land$)* $\longrightarrow$ **Clausal form:** $\{\neg p \lor r,\; q \lor r\}$.

### Example 2: Truth Table Validity Check (Slides 53–56)
**Task:** Determine whether premises (1) $(p \land \neg q) \to r$ and (2) $\neg r$ entail $p \to q$.

| $p$ | $q$ | $r$ | $p \land \neg q$ | (1) $(p \land \neg q) \to r$ | (2) $\neg r$ | Both Premises True? | Conclusion $p \to q$ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| $0$ | $0$ | $0$ | $0$ | **$1$** | **$1$** | **YES** | **$1$** |
| $0$ | $0$ | $1$ | $0$ | $1$ | $0$ | No | $1$ |
| $0$ | $1$ | $0$ | $0$ | **$1$** | **$1$** | **YES** | **$1$** |
| $0$ | $1$ | $1$ | $0$ | $1$ | $0$ | No | $1$ |
| $1$ | $0$ | $0$ | $1$ | $0$ | $1$ | No | $0$ |
| $1$ | $0$ | $1$ | $1$ | $1$ | $0$ | No | $0$ |
| $1$ | $1$ | $0$ | $0$ | **$1$** | **$1$** | **YES** | **$1$** |
| $1$ | $1$ | $1$ | $0$ | $1$ | $0$ | No | $1$ |

- **Verdict:** In all 3 rows where both premises are $1$ — $(0,0,0)$, $(0,1,0)$, $(1,1,0)$ — the conclusion $p \to q$ is $1$. Thus the argument is **valid**. *(If even one such row had conclusion $0$, that row would be a **counterexample** proving invalidity.)*

### Example 3: Direct Proof vs. Resolution Refutation (Slides 68–72, 76–79)
**Premises:** (1) Today is not sunny and is colder than yesterday ($\neg s \land c$), (2) If we go swimming then it is sunny ($w \to s$), (3) If we do not go swimming then we go on an excursion ($\neg w \to t$), (4) If we go on an excursion then we return before dark ($t \to h$). **Goal:** $h$.

**(a) Direct Proof:**
1. $\neg s \land c$ (Premise 1)
2. $\neg s$ (And Elimination from 1)
3. $w \to s$ (Premise 2)
4. $\neg w$ (Modus Tollens from 2, 3)
5. $\neg w \to t$ (Premise 3)
6. $t$ (Modus Ponens from 4, 5)
7. $t \to h$ (Premise 4)
8. $h$ (Modus Ponens from 6, 7)

**(b) Resolution Refutation:**
- **CNF Clauses:** `(1a)` $\neg s$, `(1b)` $c$, `(2)` $\neg w \lor s$, `(3)` $w \lor t$, `(4)` $\neg t \lor h$.
- **Add Negated Goal:** `(5)` $\neg h$.
- **Derivation:**
  - `(6)` $\neg t$ — Resolve `(5)` $\neg h$ and `(4)` $\neg t \lor h$
  - `(7)` $w$ — Resolve `(6)` $\neg t$ and `(3)` $w \lor t$
  - `(8)` $s$ — Resolve `(7)` $w$ and `(2)` $\neg w \lor s$
  - `(9)` $\Box$ — Resolve `(8)` $s$ and `(1a)` $\neg s$ $\implies$ **Contradiction**, so $h$ holds.

```text
      ¬h (5 - Negated goal)      ¬t ∨ h (4)
               \                     /
                \___________________/
                          |
                         ¬t (6)         w ∨ t (3)
                          \                /
                           \______________/
                                  |
                                  w (7)        ¬w ∨ s (2)
                                   \               /
                                    \_____________/
                                           |
                                           s (8)       ¬s (1a)
                                            \            /
                                             \__________/
                                                  |
                                                  □  (Contradiction => h holds)
```

### Example 4: Weather Problem with Factoring in Resolution (Slides 7–9)
**Premises:** $\Pi_1: (P \land Q) \to R$, $\Pi_2: Q \to P$, $\Pi_3: Q$. **Goal:** $R$.
- **CNF + Negated Goal:**
  - `(1)` $\neg P \lor \neg Q \lor R$ *(from $\neg(P \land Q) \lor R$ via De Morgan)*
  - `(2)` $\neg Q \lor P$
  - `(3)` $Q$
  - `(4)` $\neg R$ *(negated goal)*
- **Resolution Steps:**
  - `(5)` $\neg P \lor \neg Q$ — Resolve `(1)` and `(4)` on $(R, \neg R)$
  - `(6)` $\neg Q$ — Resolve `(5)` and `(2)` on $(P, \neg P)$, simplifying $\neg Q \lor \neg Q \Leftrightarrow \neg Q$
  - `(7)` $\Box$ — Resolve `(6)` and `(3)` on $(Q, \neg Q)$ $\implies$ $R$ is entailed.

### Example 5: Horn Clause Classification & Non-Horn Limit
**Task (a):** Classify each formula as Horn or Non-Horn by converting to clausal form first:
- $P_1 \land P_2 \to Q \Leftrightarrow \neg P_1 \lor \neg P_2 \lor Q$ ($1$ positive literal) $\implies$ **Horn** (definite rule).
- $\neg A \lor \neg B \lor \neg C$ ($0$ positive literals) $\implies$ **Horn** (goal/constraint clause).
- $R$ ($1$ positive literal) $\implies$ **Horn** (fact).
- $A \to (B \lor C) \Leftrightarrow \neg A \lor B \lor C$ ($2$ positive literals) $\implies$ **Non-Horn**.
- $\neg P \to Q \Leftrightarrow \neg\neg P \lor Q \Leftrightarrow P \lor Q$ ($2$ positive literals) $\implies$ **Non-Horn** *(classic trap!)*.

**Task (b):** Given non-Horn $KB = \{a \lor b,\; a \to q,\; b \to q\}$, why does `Modus Ponens` fail to prove $q$?
- `Modus Ponens` requires knowing $a$ alone or $b$ alone to fire either rule; knowing only the disjunction $a \lor b$ stalls it.
- **Resolution Refutation succeeds:** Clauses `(1)` $a \lor b$, `(2)` $\neg a \lor q$, `(3)` $\neg b \lor q$, `(4)` $\neg q$ $\implies$ `(5)` $\neg a$ from `(2),(4)`; `(6)` $\neg b$ from `(3),(4)`; `(7)` $b$ from `(1),(5)`; `(8)` $\Box$ from `(7),(6)`.

---

## 7. SOS Exam Traps, Pitfalls & Rapid Review

### 7.1 The 7 Classic Exam Traps
1. **Confusing Syntax ($\to, \leftrightarrow$) with Semantics ($\models, \Leftrightarrow$):** $P \models Q$ is **not** a `wff`; it is a semantic meta-statement about models (Slide 30).
2. **Evaluating $P \to Q$ when $P = F$:** Remember **"Falsity implies anything!"** — both $F \to T$ and $F \to F$ evaluate to **$T$** (Slide 19).
3. **Cancelling TWO complementary pairs in one Resolution step:** Resolving $P \lor Q$ with $\neg P \lor \neg Q$ cancels **only one** pair at a time, producing $Q \lor \neg Q$ (a tautology), **NEVER $\Box$**! Indeed $\{P \lor Q, \neg P \lor \neg Q\}$ is satisfiable (e.g., $P=T, Q=F$).
4. **Incorrectly negating a compound goal in Refutation:** To prove $A \to B$, its negation is $\neg(\neg A \lor B) \Leftrightarrow A \land \neg B$, which adds **two** unit clauses $\{A\}$ and $\{\neg B\}$ (not $A \to \neg B$).
5. **Mis-translating "unless":** "$A$ unless $B$" means $\neg B \to A \Leftrightarrow A \lor B$, NOT $A \land \neg B$ (Slide 17).
6. **Claiming Direct Resolution is complete:** Direct Resolution is sound but **incomplete**; it is complete **only with Refutation** (Slide 84).
7. **Judging Horn clauses before converting to `CNF`:** Always convert to clausal form first—$\neg P \to Q$ looks rule-like but expands to $P \lor Q$ (2 positive literals $\implies$ **not** Horn).

### 7.2 Rapid True / False ("Agree or Disagree") Checklist
- *"The question 'What is the capital of Greece?' is a proposition in PL."* $\longrightarrow$ **FALSE** (no truth value — Slide 14).
- *"Propositional Logic is semi-decidable."* $\longrightarrow$ **FALSE** (`PL` is **decidable**; `FOL` is semi-decidable — Slide 93).
- *"Determining satisfiability of a conjunction of Horn clauses is NP-complete."* $\longrightarrow$ **FALSE** (general `SAT` is `NP-complete` by Cook 1971; `HORN-SAT` is in **polynomial time** — Slide 92).
- *"Direct Resolution alone can derive every formula entailed by a KB."* $\longrightarrow$ **FALSE** (requires Refutation for completeness — Slide 84).
- *"Validity in PL is co-NP-complete."* $\longrightarrow$ **TRUE** (Slide 92).

### 7.3 Master Cheat-Sheet

| Concept | Core Formula / Definition | Exam Anchor |
|---|---|---|
| **Proposition** | Atomic sentence with value $T$ or $F$ | Excludes questions & commands |
| **Model** | Interpretation $I$ with $I(\phi) = T$ | Basis of $\models$ and $\Leftrightarrow$ |
| **Entailment / Equivalence** | $S \models P$ (models of $S \subseteq$ models of $P$); $A \Leftrightarrow B$ (same models) | Semantics vs. Syntax ($\to, \leftrightarrow$) |
| **CNF / DNF** | `CNF`: $\bigwedge(\bigvee L_{ij})$; `DNF`: $\bigvee(\bigwedge L_{ij})$ | 3-step `CNF`: elim $\leftrightarrow,\to$, De Morgan, dist $\lor/\land$ |
| **Sound / Complete** | Sound: $\vdash \;\Rightarrow\; \models$; Complete: $\models \;\Rightarrow\; \vdash$ | Proof procedure = $\Delta$ + algorithm |
| **Resolution Refutation** | $\dfrac{P \lor R,\ \neg P \lor Q}{R \lor Q}$ with `CNF`($\neg\alpha$) $\to \Box$ | Sound & complete (Robinson, 1965) |
| **Complexity** | `SAT` $\in$ `NP-complete`; `Validity` $\in$ `co-NP-complete` | `PL` is **decidable** |
| **Horn Clause** | $\neg P_1 \lor \dots \lor \neg P_n \lor Q$ ($\le 1$ positive literal) | `HORN-SAT` $\in$ `P` (polynomial) |
