# 09 — Propositional Logic (Synthetic Practice Test)

> **Sources:** `Resources/Summaries/09_propositional_logic_core_notes_en.md` and `Resources/Notes/09_propositional_logic.md`
> **Course Pillar:** Pillar 3 — Knowledge Representation, Formal Logic, Inference & Rule-Based Systems
> **Difficulty:** Medium
> **Total Questions:** 10 | **Total Points:** 100 | **Suggested Time:** 60 minutes

---

## Part A: Multiple Choice (4 × 5 pts = 20 pts)

### Question 1 (5 pts)
Which option correctly translates *"If the alarm triggers ($P_1$) and the guard is not on duty ($\neg P_2$), then the vault locks ($P_3$) unless the override key is active ($P_4$)"* into a valid `wff`, and accurately distinguishes $\to, \leftrightarrow$ from $\models, \Leftrightarrow$?

- **A.** $(P_1 \land \neg P_2) \to (P_3 \land \neg P_4)$; all four symbols $\to, \leftrightarrow, \models, \Leftrightarrow$ are object-language connectives allowed inside any `wff`.
- **B.** $(P_1 \land \neg P_2) \to (P_3 \lor P_4)$; $\to, \leftrightarrow$ belong to **object-language syntax** (inside a `wff`), whereas $\models, \Leftrightarrow$ belong to **metalanguage / semantics** (relations between model sets).
- **C.** $(P_1 \lor \neg P_2) \models (P_3 \lor P_4)$; $\models$ is a syntactic connective while $\to$ is a semantic relation.
- **D.** $(P_1 \land \neg P_2) \leftrightarrow (P_3 \to P_4)$; "$A$ unless $B$" always translates to $A \land \neg B$.

---

### Question 2 (5 pts)
What is the valid result of applying **one step of Resolution** to the two clauses $(P \lor Q)$ and $(\neg P \lor \neg Q)$, and what is the completeness status of **Direct Resolution** vs. **Resolution with Refutation** in `PL`?

- **A.** Cancelling both complementary pairs simultaneously produces the empty clause $\Box$; both Direct Resolution and Resolution with Refutation are sound and complete.
- **B.** Cancelling **exactly one** complementary pair produces the tautology $(Q \lor \neg Q)$ (or $(P \lor \neg P)$), **never** $\Box$; **Direct Resolution** is sound but **incomplete**, whereas **Resolution with Refutation** is **both sound and complete**.
- **C.** Resolution cannot be applied when two complementary pairs exist; Direct Resolution is complete only on `DNF` formulas.
- **D.** Applying Resolution yields $(P \land \neg Q)$; Resolution with Refutation is complete but unsound.

---

### Question 3 (5 pts)
Which of the following statements about computational complexity in `PL` and **Horn Clauses** is completely accurate?

- **A.** `SAT` is `NP-complete` (Cook's Theorem, 1971), Validity/Entailment is `co-NP-complete`, `HORN-SAT` is solvable in **polynomial time (`P`)** via Unit Propagation; and $\neg P \to Q$ is **not** a Horn clause because its `CNF` is $P \lor Q$ (2 positive literals).
- **B.** `SAT` and `HORN-SAT` are both `NP-complete`; $\neg P \to Q$ is a Horn clause because it contains a single implication arrow.
- **C.** `SAT` is in `P`, Validity is `NP-complete`, and a Horn clause is defined as any clause containing **at least** one positive literal.
- **D.** `HORN-SAT` is `co-NP-complete`, while general `SAT` is undecidable.

---

### Question 4 (5 pts)
What is the **decidability** status of **Propositional Logic (`PL`)** compared to **First-Order Logic (`FOL`)**, and which of the following natural-language sentences is **NOT** a valid proposition in `PL`?

- **A.** Both `PL` and `FOL` are semi-decidable; *"John lives in Arta"* is not a proposition.
- **B.** `PL` is **decidable** (always terminates with a Yes/No answer), whereas `FOL` is **semi-decidable**; *"Do not talk on the phone while driving"* is not a proposition because commands/questions have no truth value.
- **C.** `PL` is undecidable, whereas `FOL` is decidable; *"Nikos opened the door"* is not a proposition.
- **D.** Both `PL` and `FOL` are decidable; *"What is the capital of Greece?"* is a valid proposition with truth value `False`.

---

## Part B: Agree / Disagree with Justification (2 × 10 pts = 20 pts)

### Question 5 (10 pts)
State whether you **AGREE** or **DISAGREE** with each statement and provide a concise technical justification (5 pts each):

1. *"To prove $KB \models (A \to B)$ by Resolution Refutation, we add the negated goal to the `CNF` clause set as the single clause $A \to \neg B$ (i.e., $\neg A \lor \neg B$)."*
2. *"When $P$ is False and $Q$ is False, the implication $P \to Q$ evaluates to False; moreover, every satisfiable formula in `PL` is a tautology."*

---

### Question 6 (10 pts)
1. State the **four practical uses of Normal Forms (`CNF` and `DNF`)** in Propositional Logic (including how tautology and contradiction checks differ between `CNF` and `DNF`). (5 pts)
2. List the **four main limitations** of Propositional Logic (`PL`) that motivate moving to **First-Order Logic (`FOL`)**. (5 pts)

---

## Part C: Short Answer & Matching (2 × 10 pts = 20 pts)

### Question 7 (10 pts)
Match each propositional formula (1–5) with its exact semantic or syntactic classification (A–E) (2 pts each):

| Formula | Classification |
|---|---|
| 1. $P \land \neg P$ | **A.** Definite Horn clause ($1$ positive literal, equivalent to $A \land B \to C$). |
| 2. $(P \to Q) \leftrightarrow (\neg Q \to \neg P)$ | **B.** Non-Horn clause ($2$ positive literals after `CNF` conversion). |
| 3. $\neg A \lor \neg B \lor C$ | **C.** Contradiction / Unsatisfiable (no models). |
| 4. $\neg A \lor \neg B$ | **D.** Tautology / Valid ($\models \phi$, true under every interpretation). |
| 5. $A \to (B \lor C)$ | **E.** Goal / Integrity-constraint Horn clause ($0$ positive literals). |

---

### Question 8 (10 pts)
1. State the **Deduction Theorem** connecting entailment, validity, and unsatisfiability, and give a simple counterexample demonstrating why **Direct Resolution** (without Refutation) is **incomplete**. (5 pts)
2. Classify each formula as **Horn** or **Non-Horn** (showing its `CNF` first): (i) $(X \land Y) \to Z$, (ii) $\neg X \to Y$, (iii) $\neg X \lor \neg Y \lor \neg Z$. Then trace linear-time **Unit Propagation (`TrueSet`)** on
   $$KB_H = \{A,\; B,\; (A \land B) \to C,\; C \to D,\; (C \land D) \to E,\; \neg E\}$$
   to determine whether $KB_H$ is satisfiable. (5 pts)

---

## Part D: Quantitative & Applied Problems (2 × 20 pts = 40 pts)

### Question 9 (20 pts)
1. **Deterministic `CNF` Conversion & Classification (8 pts):**
   Using the 3-step `CNF` conversion algorithm (explicitly naming each logical equivalence used at every step), convert
   $$\phi = \neg\big((\neg p \to \neg q) \land \neg r\big)$$
   into **`CNF`** (clausal form). Then classify $\phi$ as a *tautology*, *contradiction*, or *contingent (satisfiable non-tautology)*, justifying with an explicit satisfying model and (if contingent) a falsifying interpretation.

2. **Truth-Table Validity & Counterexample (12 pts):**
   Consider premise set $S = \{p \to (q \lor r),\; \neg q\}$ over $\{p, q, r\}$ and two candidate conclusions:
   $$C_1:\; p \to r, \qquad C_2:\; r \to p$$
   Construct the complete 8-row truth table for $p \to (q \lor r)$, $\neg q$, $C_1$, and $C_2$. List all **models of $S$**, determine whether $S \models C_1$ and whether $S \models C_2$, and specify an explicit **counterexample** interpretation $I^*$ for any invalid conclusion.

---

### Question 10 (20 pts)
1. **Server Diagnostics KB — Resolution Refutation with Biconditional (12 pts):**
   Consider the knowledge base `KB`:
   - (1) $C \to (A \lor L)$
   - (2) $A \to B$
   - (3) $B \leftrightarrow K$
   - (4) $\neg K$
   - (5) $C$
   - (a) Convert every formula of `KB` into `CNF` clauses (showing both clauses produced by biconditional (3)). (4 pts)
   - (b) Prove **$KB \models L$** via **Resolution Refutation** (explicitly show the negated goal clause and every resolution step with parent clause numbers until deriving $\Box$). (8 pts)

2. **Direct Proof vs. Resolution Refutation with Factoring (8 pts):**
   Given premises $\Pi_1: (P \land Q) \to R$, $\Pi_2: Q \to P$, $\Pi_3: Q$, and goal $R$:
   - (a) Prove $R$ using a **Direct Proof** with the core inference rules (`Modus Ponens`, `And Introduction`, etc.), naming the rule applied at each step. (3 pts)
   - (b) Prove $R$ using **Resolution Refutation**, explicitly marking the **factoring** (duplicate-literal simplification) step. (5 pts)

---

---

## Answer Key

### Part A: Multiple Choice
1. **B** — "$A$ unless $B$" translates to $\neg B \to A \Leftrightarrow A \lor B$, giving $(P_1 \land \neg P_2) \to (P_3 \lor P_4)$ (Slide 17). Symbols $\to, \leftrightarrow$ are **object-language syntax** inside `wff`s, whereas $\models, \Leftrightarrow$ are **metalanguage / semantic** relations (Slide 30).
2. **B** — One Resolution step cancels **exactly one** complementary pair, yielding $(Q \lor \neg Q)$ (or $(P \lor \neg P)$)—never $\Box$ (indeed $\{P \lor Q, \neg P \lor \neg Q\}$ is satisfiable via $P=T, Q=F$). Direct Resolution is sound but **incomplete**, while Resolution with Refutation is **sound and complete** (Slide 84).
3. **A** — `SAT` is `NP-complete` (Cook, 1971), Validity/Entailment is `co-NP-complete`, and `HORN-SAT` is in **`P`** ($O(n)$ via Unit Propagation, Slide 92). In `CNF`, $\neg P \to Q \Leftrightarrow \neg(\neg P) \lor Q \Leftrightarrow P \lor Q$ has **2 positive literals**, so it is **non-Horn**.
4. **B** — `PL` is **decidable**, whereas `FOL` is **semi-decidable** (Slide 93). Commands/prohibitions and questions lack truth values and are not propositions in `PL` (Slide 14).

---

### Part B: Agree / Disagree with Justification
5.
   - **(1) DISAGREE.** Negating the implication $A \to B \Leftrightarrow \neg A \lor B$ gives $\neg(\neg A \lor B) \Leftrightarrow \mathbf{A \land \neg B}$ (by De Morgan and Double Negation). In `CNF`, this adds **two unit clauses** $\{A\}$ and $\{\neg B\}$ to the clause set—NOT $\neg A \lor \neg B$.
   - **(2) DISAGREE.** Two errors: (a) $P \to Q$ is False **only** when $P = T$ and $Q = F$; when $P = F$ and $Q = F$, $P \to Q$ is **True** (*"Falsity implies anything!"*, Slide 19); (b) every tautology is satisfiable, **not** vice versa—contingent formulas (e.g., $P \lor Q$) are satisfiable without being tautologies.

6.
   - **(1) Four Uses of Normal Forms (Slide 45):**
     1. *Tautology check:* In `CNF`, $\phi$ is a tautology iff **every** clause contains a complementary pair ($P \lor \neg P$); in `DNF`, if any disjunct is always true.
     2. *Contradiction check:* In `CNF`, if any clause is a contradiction / $\Box$; in `DNF`, iff **every** disjunct contains a contradictory pair ($P \land \neg P$).
     3. *Finding a model:* Directly readable from any non-contradictory disjunct in **`DNF`**.
     4. *Input to Resolution:* **`CNF`** (clausal form) is the mandatory input format for the Resolution algorithm.
   - **(2) Four Limitations of `PL` Motivating `FOL` (Slides 93–94):**
     1. *Lack of generality:* Cannot express general rules over classes of objects.
     2. *Indivisible atomic facts:* Treats the world as opaque $T/F$ atoms with no internal access to objects, subjects, or predicates.
     3. *No quantifiers ($\forall, \exists$):* Cannot express statements like *"Every human is mortal"* or *"There exists a number $> 5$."*
     4. *Large, unwieldy KBs:* Requires writing separate propositional atoms and rules for every individual entity.

---

### Part C: Short Answer & Matching
7. **Matching:**
   - **1 $\to$ C** (Contradiction / Unsatisfiable)
   - **2 $\to$ D** (Tautology / Valid — Contrapositive law)
   - **3 $\to$ A** (Definite Horn clause)
   - **4 $\to$ E** (Goal / Integrity-constraint Horn clause)
   - **5 $\to$ B** (Non-Horn clause: $\neg A \lor B \lor C$)

8.
   - **(1) Deduction Theorem & Incompleteness of Direct Resolution:**
     - *Deduction Theorem:* $A \models B \iff \models (A \to B) \iff (A \land \neg B)$ is **unsatisfiable** (theoretical foundation of Resolution Refutation).
     - *Incompleteness counterexample (Slide 84):* From $KB = \{P\}$, semantically $P \models P \lor Q$ holds, yet **Direct Resolution** has no complementary literals to resolve and cannot derive $P \lor Q$.
   - **(2) Horn Classification & `HORN-SAT` Unit Propagation:**
     - *(i)* $(X \land Y) \to Z \Leftrightarrow \neg X \lor \neg Y \lor Z$ ($1$ positive literal) $\implies$ **Horn**.
     - *(ii)* $\neg X \to Y \Leftrightarrow X \lor Y$ ($2$ positive literals) $\implies$ **Non-Horn**.
     - *(iii)* $\neg X \lor \neg Y \lor \neg Z$ ($0$ positive literals) $\implies$ **Horn** (goal/integrity constraint).
     - *Unit Propagation (`TrueSet`) on $KB_H$:*
       1. Init from facts: `TrueSet = {A, B}`.
       2. $(A \land B) \to C$ fires $\Rightarrow$ `TrueSet = {A, B, C}`.
       3. $C \to D$ fires $\Rightarrow$ `TrueSet = {A, B, C, D}`.
       4. $(C \land D) \to E$ fires $\Rightarrow$ `TrueSet = {A, B, C, D, E}`.
       5. Check negative clause $\neg E$: since $E \in \text{TrueSet}$, $\neg E$ is violated $\implies$ **$KB_H$ is UNSATISFIABLE** (detected in linear time $O(n)$).

---

### Part D: Quantitative & Applied Problems
9.
   - **(1) Deterministic `CNF` Conversion of $\phi = \neg((\neg p \to \neg q) \land \neg r)$:**
     1. *Implication Elimination:* $\neg((\neg\neg p \lor \neg q) \land \neg r)$
     2. *Double Negation:* $\neg((p \lor \neg q) \land \neg r)$
     3. *1st De Morgan's Law:* $\neg(p \lor \neg q) \lor \neg\neg r$
     4. *Double Negation:* $\neg(p \lor \neg q) \lor r$
     5. *2nd De Morgan's Law:* $(\neg p \land \neg\neg q) \lor r$
     6. *Double Negation:* $(\neg p \land q) \lor r$
     7. *Distribution of $\lor$ over $\land$:* **$(\neg p \lor r) \land (q \lor r)$**
     - *Clausal form:* $\{\neg p \lor r,\; q \lor r\}$.
     - *Classification:* **Contingent (satisfiable non-tautology)** — neither clause contains a complementary pair:
       - Satisfying model: $I_1(p, q, r) = (F, F, T) \implies I_1(\phi) = T$.
       - Falsifying interpretation: $I_2(p, q, r) = (T, F, F) \implies I_2(\phi) = F$.

   - **(2) Complete 8-Row Truth Table ($S = \{p \to (q \lor r),\; \neg q\}$):**

     | $p$ | $q$ | $r$ | $q \lor r$ | $p \to (q \lor r)$ | $\neg q$ | Model of $S$? | $C_1: p \to r$ | $C_2: r \to p$ |
     |---|---|---|---|---|---|---|---|---|
     | 0 | 0 | 0 | 0 | 1 | 1 | **Yes** | **1** | **1** |
     | 0 | 0 | 1 | 1 | 1 | 1 | **Yes** | **1** | **0** |
     | 0 | 1 | 0 | 1 | 1 | 0 | No | 1 | 1 |
     | 0 | 1 | 1 | 1 | 1 | 0 | No | 1 | 0 |
     | 1 | 0 | 0 | 0 | 0 | 1 | No | 0 | 1 |
     | 1 | 0 | 1 | 1 | 1 | 1 | **Yes** | **1** | **1** |
     | 1 | 1 | 0 | 1 | 1 | 0 | No | 0 | 1 |
     | 1 | 1 | 1 | 1 | 1 | 0 | No | 1 | 1 |

     - **Models of $S$:** $(0, 0, 0),\; (0, 0, 1),\; (1, 0, 1)$.
     - **$C_1$ ($p \to r$):** Evaluates to $1$ in all 3 models of $S$ $\implies \mathbf{S \models C_1}$ (**Valid**).
     - **$C_2$ ($r \to p$):** Evaluates to $0$ in model **$I^* = (p=0,\; q=0,\; r=1)$** $\implies \mathbf{S \not\models C_2}$ (**Invalid**; counterexample $I^*$).

10.
    - **(1a) `CNF` Clauses of Server Diagnostics `KB`:**
      1. $\neg C \lor A \lor L$ (from $C \to (A \lor L)$)
      2. $\neg A \lor B$ (from $A \to B$)
      3. $\neg B \lor K$ (from $B \to K$, part 1 of $B \leftrightarrow K$)
      4. $\neg K \lor B$ (from $K \to B$, part 2 of $B \leftrightarrow K$)
      5. $\neg K$
      6. $C$

    - **(1b) Resolution Refutation for $KB \models L$:**
      7. **$\neg L$** *(Negated goal)*
      8. **$A \lor L$** *(Resolve 1 & 6 on $C$)*
      9. **$A$** *(Resolve 8 & 7 on $L$)*
      10. **$B$** *(Resolve 2 & 9 on $A$)*
      11. **$K$** *(Resolve 3 & 10 on $B$)*
      12. **$\Box$** *(Resolve 11 & 5 on $K$ — contradiction derived $\implies \mathbf{KB \models L}$)*

    - **(2a) Direct Proof of $R$:**
      1. $Q$ *(Premise $\Pi_3$)*
      2. $Q \to P$ *(Premise $\Pi_2$)*
      3. $P$ *(`Modus Ponens` on 1, 2)*
      4. $P \land Q$ *(`And Introduction` on 3, 1)*
      5. $(P \land Q) \to R$ *(Premise $\Pi_1$)*
      6. **$R$** *(`Modus Ponens` on 4, 5)*

    - **(2b) Resolution Refutation of $R$ (with Factoring):**
      - `CNF` clauses + negated goal:
        1. $\neg P \lor \neg Q \lor R$ (from $(P \land Q) \to R \Leftrightarrow \neg(P \land Q) \lor R$)
        2. $\neg Q \lor P$ (from $Q \to P$)
        3. $Q$
        4. **$\neg R$** *(Negated goal)*
      - Resolution steps:
        5. **$\neg P \lor \neg Q$** *(Resolve 1 & 4 on $R$)*
        6. **$\neg Q$** *(Resolve 5 & 2 on $P$: yields $\neg Q \lor \neg Q \Leftrightarrow \neg Q$ by **factoring / idempotence**)*
        7. **$\Box$** *(Resolve 6 & 3 on $Q$ — contradiction derived $\implies \mathbf{KB \models R}$)*
