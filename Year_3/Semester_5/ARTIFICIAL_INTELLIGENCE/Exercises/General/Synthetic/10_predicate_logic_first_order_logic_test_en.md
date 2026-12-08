# 10 — Predicate Logic and First-Order Logic (`FOL`) (Synthetic Practice Test)

> **Sources:** `Resources/Summaries/10_predicate_logic_first_order_logic_core_notes_en.md` and `Resources/Notes/10_predicate_logic_first_order_logic.md`
> **Course Pillar:** Pillar 3 — Knowledge Representation, Formal Logic, Inference & Rule Systems
> **Difficulty:** Medium
> **Total Questions:** 10 | **Total Points:** 100 | **Suggested Time:** 60 minutes

---

## Part A: Multiple Choice (4 × 5 pts = 20 pts)

### Question 1 (5 pts)
Why does **Simple Predicate Logic** (without quantified variables) offer no greater knowledge-generation (inferential) power than **Propositional Logic (`PL`)**, and what distinguishes **First-Order Logic (`FOL`)** from **Higher-Order Logic (`HOL`)**?

- **A.** Simple Predicate Logic lacks logical connectives ($\neg, \land, \lor$); `FOL` differs from `HOL` because `FOL` forbids function symbols.
- **B.** Without quantified variables, every ground atomic formula maps 1-to-1 to a propositional symbol (as shown in the `John` lawyer reduction); `FOL` differs from `HOL` because quantification in `FOL` applies strictly to domain objects ($\forall X$), never to predicates or functions.
- **C.** Simple Predicate Logic has an infinite truth table; `FOL` differs from `HOL` because `FOL` allows at most binary predicates ($n \le 2$).
- **D.** Simple Predicate Logic cannot represent constants; `FOL` differs from `HOL` because `FOL` excludes the equality symbol ($=$).

---

### Question 2 (5 pts)
Which of the following formulas is **NOT** a valid logical equivalence in `FOL`?

- **A.** $\forall X\,(p(X)) \land \forall X\,(q(X)) \;\Leftrightarrow\; \forall X\,(p(X) \land q(X))$
- **B.** $\exists X\,(p(X)) \lor \exists X\,(q(X)) \;\Leftrightarrow\; \exists X\,(p(X) \lor q(X))$
- **C.** $\forall X\,(p(X)) \lor \forall X\,(q(X)) \;\Leftrightarrow\; \forall X\,(p(X) \lor q(X))$
- **D.** $\neg\exists X\,(p(X)) \;\Leftrightarrow\; \forall X\,(\neg p(X))$

---

### Question 3 (5 pts)
Consider a `Prenex CNF` formula with the quantifier prefix $\forall X\,\exists Y\,\forall Z\,\exists W\,\Phi(X, Y, Z, W)$. According to the standard 3-step `Skolemization` algorithm, what are the correct Skolem substitutions for the existential variables $Y$ and $W$?

- **A.** $Y \mapsto \text{sk}_Y$ (constant) and $W \mapsto \text{sk}_W$ (constant).
- **B.** $Y \mapsto f(X, Z)$ and $W \mapsto g(X, Z)$.
- **C.** $Y \mapsto f(X)$ and $W \mapsto g(X, Z)$.
- **D.** $Y \mapsto f(X)$ and $W \mapsto g(Z)$.

---

### Question 4 (5 pts)
Consider the clause $C = \neg a(X) \lor \neg b(X, Y) \lor c(Y) \lor d(X)$ in `Clausal Form`. What is its equivalent **Kowalski Form**, and how is it classified with respect to **Horn clauses**?

- **A.** $a(X), b(X, Y) \to c(Y), d(X)$; it is a **non-Horn Rule** ($n = 2, m = 2 > 1$).
- **B.** $c(Y), d(X) \to a(X), b(X, Y)$; it is a **Horn Rule** ($n = 2, m = 2$).
- **C.** $a(X), b(X, Y), c(Y), d(X) \to$; it is a **Horn Goal** ($n = 4, m = 0$).
- **D.** $\neg a(X), \neg b(X, Y) \to c(Y), d(X)$; it is a **Horn Fact** ($n = 2, m = 2$).

---

## Part B: Agree / Disagree with Justification (2 × 10 pts = 20 pts)

### Question 5 (10 pts)
State whether you **AGREE** or **DISAGREE** with each statement and provide a concise technical justification (5 pts each):

1. *"Applying `Skolemization` to a `Prenex CNF` formula preserves strong logical equivalence ($\Leftrightarrow$) between the original formula and the resulting Skolem Normal Form."*
2. *"In `FOL`, the sentence $\exists X\,(\text{student}(X) \to \text{honors}(X))$ accurately formalizes the natural-language statement 'Some student is an honors student'."*

---

### Question 6 (10 pts)
1. Contrast the semantics of $(\forall X)(\exists Y)\,\text{trusts}(X, Y)$ and $(\exists Y)(\forall X)\,\text{trusts}(X, Y)$. State which formula logically entails the other, and construct a concrete finite domain $D$ and interpretation $I$ where one evaluates to $T$ and the other to $F$. (6 pts)
2. Briefly explain why logical entailment in `FOL` is **semi-decidable** (unlike `PL`, which is decidable), and explain the role of **function symbols** (such as `house-of`) in creating infinite ground instantiations. (4 pts)

---

## Part C: Short Answer & Matching (2 × 10 pts = 20 pts)

### Question 7 (10 pts)
Match each **Kowalski Form** clause (1–5) with its exact classification (A–E) (2 pts each):

| Kowalski Clause | Classification |
|---|---|
| 1. $p(X), q(X, Y) \to$ | **A.** Non-Horn Rule ($n > 0,\; m > 1$) |
| 2. $\to r(a)$ | **B.** Empty Clause $\Box$ ($n = 0,\; m = 0$) |
| 3. $p(X) \to r(X), s(X)$ | **C.** Horn Goal / Query ($n > 0,\; m = 0$) |
| 4. $\to$ | **D.** Horn Rule ($n > 0,\; m = 1$) |
| 5. $p(X), q(X) \to r(X)$ | **E.** Horn Fact ($n = 0,\; m = 1$) |

---

### Question 8 (10 pts)
1. Using the Prolog naming convention (**Uppercase = Variables**, **lowercase = Constants/Functions/Predicates**), compute the **Most General Unifier (`MGU`)** $\theta$ for each pair below, or write **FAIL** and state the exact unification rule or safeguard violated (2 pts each = 8 pts):
   - **(a)** `teaches(prof_a, X, lab(Y))` and `teaches(Z, ai, lab(comp1))`
   - **(b)** `edge(X, f(X), Y)` and `edge(n1, f(W), cost(W))`
   - **(c)** `path(X, g(Y), h(a))` and `path(k(b), g(k(Z)), X)`
   - **(d)** `link(X, next(X))` and `link(next(Y), Y)`
2. Briefly explain why **Standardizing Apart** is required before applying `Resolution` to two clauses that share a variable name such as $X$. (2 pts)

---

## Part D: Formalization, Normal Forms & Resolution Problems (2 × 20 pts = 40 pts)

### Question 9 (20 pts)
Consider the following `FOL` formula (Uppercase = Variables, lowercase = Constants/Predicates):
$$\phi \;=\; \forall X\,\big(\text{sensor}(X) \to \exists Y\,(\text{reads}(X, Y) \land \text{valid}(Y))\big) \;\land\; \neg\exists X\,(\text{sensor}(X) \land \text{offline}(X))$$

1. Convert $\phi$ to **`Prenex CNF`** step-by-step using the 5-step algorithm, explicitly citing the relevant logical equivalences (1–17) at each step. (8 pts)
2. Apply **`Skolemization`** to obtain the Skolem Normal Form, justifying the argument(s) of every Skolem symbol introduced. (4 pts)
3. Extract the **`Clausal Form`** set $\{C_1, \dots, C_k\}$. (3 pts)
4. Convert every clause into **`Kowalski Form`** and state whether each clause is a **Horn clause** (identifying its type: Rule, Fact, or Goal). (5 pts)

---

### Question 10 (20 pts)
Consider the following network security knowledge base (use Prolog convention: **Uppercase = Variables**, **lowercase = Constants**; use predicates `verified/1`, `has_key/2`, `has_token/2`, `root/1`, `can_modify/2`, `external/1`, `alert/1`):

1. Every verified user who holds an `admin` key or a `backup` token has `root` access.
2. Anyone who has `root` access can modify the `firewall`.
3. If a user can modify the `firewall` and is on an `external` network, an `alert` is triggered for that user.
4. `alex` is a verified user.
5. `alex` is on an external network.
6. `alex` holds either an `admin` key or a `backup` token.

**Tasks:**
1. Formalize statements 1–6 in `FOL`. (6 pts)
2. Convert the knowledge base into **`Clausal Form`** (explicitly showing how any disjunctive antecedent splits into separate clauses). (6 pts)
3. Using **Resolution Refutation (`reductio ad absurdum`)**, prove the goal $G = \text{alert}(\text{alex})$. Present every resolution step in a clear table (or proof tree) showing the parent clauses, complementary literals, `MGU` $\theta$, and resulting resolvent until the empty clause $\Box$ is derived. (8 pts)

---

---

## Answer Key

### Part A: Multiple Choice
1. **B** — Without quantified variables, every ground atomic formula acts as an atomic proposition with a 1-to-1 mapping to `PL` (illustrated by the `John` lawyer KB reducing to $\{L, L \to R, H, H \land R \to B, B \land H \to W\} \vdash W$). In `FOL`, quantifiers range strictly over domain objects, whereas `HOL` permits quantification over predicates and functions.
2. **C** — $\forall X\,(p(X)) \lor \forall X\,(q(X)) \not\Leftrightarrow \forall X\,(p(X) \lor q(X))$ is one of the **2 invalid equivalences** (Slide 66). Over $\mathbb{Z}$, every integer is even or odd ($T$), but it is false that all integers are even or all integers are odd ($F$). Options A, B, and D correspond to valid equivalences `(16)`, `(17)`, and `(9)`.
3. **C** — A Skolem function depends **only** on the universal quantifiers appearing **to the left** of the existential quantifier in the prefix. $\exists Y$ is preceded only by $\forall X$ (not $\forall Z$), yielding $f(X)$; $\exists W$ is preceded by both $\forall X$ and $\forall Z$, yielding $g(X, Z)$.
4. **A** — Grouping negated literals on the left gives $\neg a(X) \lor \neg b(X, Y) \lor c(Y) \lor d(X) \Leftrightarrow \neg(a(X) \land b(X, Y)) \lor (c(Y) \lor d(X)) \Leftrightarrow a(X), b(X, Y) \to c(Y), d(X)$. Since it has $m = 2 > 1$ positive literals (conclusions), it is a **non-Horn Rule**.

---

### Part B: Agree / Disagree with Justification
5.
   - **(1) DISAGREE.** `Skolemization` does **not** preserve strong logical equivalence ($\Leftrightarrow$) because it introduces brand-new Skolem constant/function symbols not present in the original formula. Instead, it preserves **weak equivalence (equisatisfiability)**: $\phi$ is unsatisfiable iff $\text{Skolem}(\phi)$ is unsatisfiable, which guarantees soundness and completeness for refutation-based procedures such as `Resolution`.
   - **(2) DISAGREE.** Existential quantifiers ($\exists$) must pair with **conjunction ($\land$)**, not implication ($\to$): the correct formula is $\exists X\,(\text{student}(X) \land \text{honors}(X))$. With $\to$, $\exists X\,(\text{student}(X) \to \text{honors}(X))$ becomes **trivially true** whenever any non-student object exists in the domain $D$ (since $F \to \dots$ evaluates to $T$).

6.
   - **(1) Quantifier Order & Counterexample:**
     - $(\forall X)(\exists Y)\,\text{trusts}(X, Y)$ means *"Every individual $X$ trusts at least one (possibly different) individual $Y$."*
     - $(\exists Y)(\forall X)\,\text{trusts}(X, Y)$ means *"There exists a single individual $Y$ who is trusted by everyone $X$."*
     - **Entailment:** $(\exists Y)(\forall X)\,\text{trusts}(X, Y) \models (\forall X)(\exists Y)\,\text{trusts}(X, Y)$, but **not** conversely.
     - **Counterexample:** Let $D = \{a, b\}$ and interpret $\text{trusts}$ as $\{(a, b), (b, a)\}$ (or a 3-cycle on $\{a, b, c\}$). Every element trusts someone, so $(\forall X)(\exists Y)\,\text{trusts}(X, Y) = T$; however, neither $a$ nor $b$ is trusted by everyone (since $(a,a)$ and $(b,b)$ are absent), so $(\exists Y)(\forall X)\,\text{trusts}(X, Y) = F$.
   - **(2) Semi-Decidability & Function Symbols:**
     - By Church's theorem (1936), `FOL` is **semi-decidable**: a complete inference procedure (like `Resolution`) is guaranteed to halt and prove $KB \models \alpha$ when entailment holds, but may run forever without halting when $KB \not\models \alpha$.
     - **Function symbols** (such as `house-of`) can be nested recursively (`house-of(John)`, `house-of(house-of(John))`, $\dots$), generating an **infinite** Herbrand universe of ground terms and thus infinitely many ground instantiations.

---

### Part C: Short Answer & Matching
7. **Matching:**
   - **1 $\to$ C** (Horn Goal / Query: $n = 2 > 0,\; m = 0$)
   - **2 $\to$ E** (Horn Fact: $n = 0,\; m = 1$)
   - **3 $\to$ A** (Non-Horn Rule: $n = 1 > 0,\; m = 2 > 1$)
   - **4 $\to$ B** (Empty Clause $\Box$: $n = 0,\; m = 0$)
   - **5 $\to$ D** (Horn Rule: $n = 2 > 0,\; m = 1$)

8.
   - **(1) `MGU` Computation:**
     - **(a)** $\theta = \{Z/\text{prof\_a},\; X/\text{ai},\; Y/\text{comp1}\}$ (both become `teaches(prof_a, ai, lab(comp1))`).
     - **(b)** Sequential trace: $X/\text{n1}$; 2nd argument compares `f(n1)` with `f(W)` $\implies W/\text{n1}$; 3rd argument compares `Y` with `cost(n1)` $\implies Y/\text{cost}(\text{n1})$. Result: $\theta = \{X/\text{n1},\; W/\text{n1},\; Y/\text{cost}(\text{n1})\}$.
     - **(c)** **FAIL (Function Symbol Clash).** Step 1 binds $X/k(b)$; Step 2 binds $Y/k(Z)$; Step 3 compares $h(a)$ with $X\theta = k(b)$, violating Rule 3 because $h \ne k$.
     - **(d)** **FAIL (Occurs Check).** Step 1 binds $X/\text{next}(Y)$; Step 2 compares $\text{next}(\text{next}(Y))$ with $Y$. Since $Y$ occurs inside $\text{next}(\text{next}(Y))$, binding $Y/\text{next}(\text{next}(Y))$ would create an infinite cyclic term.
   - **(2) Standardizing Apart:** Every clause in `Clausal Form` has its own **local** universal scope. Renaming colliding variables in one clause (e.g., $X \to X_1$) prevents unintended variable coupling across independent clauses during unification and resolution.

---

### Part D: Formalization, Normal Forms & Resolution Problems
9.
   - **(1) Step-by-Step Conversion to `Prenex CNF`:**
     - *Original:* $\forall X\,(\text{sensor}(X) \to \exists Y\,(\text{reads}(X, Y) \land \text{valid}(Y))) \land \neg\exists X\,(\text{sensor}(X) \land \text{offline}(X))$
     - *Step 1 (Eliminate $\to$, eq. `6`):*
       $\forall X\,(\neg\text{sensor}(X) \lor \exists Y\,(\text{reads}(X, Y) \land \text{valid}(Y))) \land \neg\exists X\,(\text{sensor}(X) \land \text{offline}(X))$
     - *Step 2 (Rename colliding bound variable $X \to Z$, eq. `15`):*
       $\forall X\,(\neg\text{sensor}(X) \lor \exists Y\,(\text{reads}(X, Y) \land \text{valid}(Y))) \land \neg\exists Z\,(\text{sensor}(Z) \land \text{offline}(Z))$
     - *Step 3 (Move $\neg$ inward, eq. `9` then De Morgan eq. `2`):*
       $\forall X\,(\neg\text{sensor}(X) \lor \exists Y\,(\text{reads}(X, Y) \land \text{valid}(Y))) \land \forall Z\,(\neg\text{sensor}(Z) \lor \neg\text{offline}(Z))$
     - *Step 4 (Pull quantifiers to prefix, eq. `12`, then `11`, `13`, `11`):*
       $\forall X\,\exists Y\,\forall Z\,\big((\neg\text{sensor}(X) \lor (\text{reads}(X, Y) \land \text{valid}(Y))) \land (\neg\text{sensor}(Z) \lor \neg\text{offline}(Z))\big)$
     - *Step 5 (Distribute $\lor$ over $\land$, eq. `5` — **`Prenex CNF`**):*
       $$\forall X\,\exists Y\,\forall Z\,\big((\neg\text{sensor}(X) \lor \text{reads}(X, Y)) \land (\neg\text{sensor}(X) \lor \text{valid}(Y)) \land (\neg\text{sensor}(Z) \lor \neg\text{offline}(Z))\big)$$
   - **(2) `Skolemization`:**
     - The existential quantifier $\exists Y$ has only $\forall X$ to its left (it does **not** depend on $\forall Z$ to its right), so $Y \mapsto \text{sk\_y}(X)$.
     - Dropping $\forall X$ and $\forall Z$ yields the **Skolem Normal Form**:
       $$(\neg\text{sensor}(X) \lor \text{reads}(X, \text{sk\_y}(X))) \land (\neg\text{sensor}(X) \lor \text{valid}(\text{sk\_y}(X))) \land (\neg\text{sensor}(Z) \lor \neg\text{offline}(Z))$$
   - **(3) `Clausal Form` (Conjunction Elimination):**
     - $C_1$: $\neg\text{sensor}(X) \lor \text{reads}(X, \text{sk\_y}(X))$
     - $C_2$: $\neg\text{sensor}(X) \lor \text{valid}(\text{sk\_y}(X))$
     - $C_3$: $\neg\text{sensor}(Z) \lor \neg\text{offline}(Z)$
   - **(4) `Kowalski Form` & Horn Classification:**
     - $C_1$: $\text{sensor}(X) \to \text{reads}(X, \text{sk\_y}(X))$ — **Horn Clause** (Rule: $n = 1, m = 1 \le 1$).
     - $C_2$: $\text{sensor}(X) \to \text{valid}(\text{sk\_y}(X))$ — **Horn Clause** (Rule: $n = 1, m = 1 \le 1$).
     - $C_3$: $\text{sensor}(Z), \text{offline}(Z) \to$ — **Horn Clause** (Goal / Query: $n = 2, m = 0 \le 1$).

10.
    - **(1) `FOL` Formalization:**
      1. $\forall X\,\big((\text{verified}(X) \land (\text{has\_key}(X, \text{admin}) \lor \text{has\_token}(X, \text{backup}))) \to \text{root}(X)\big)$
      2. $\forall X\,(\text{root}(X) \to \text{can\_modify}(X, \text{firewall}))$
      3. $\forall X\,((\text{can\_modify}(X, \text{firewall}) \land \text{external}(X)) \to \text{alert}(X))$
      4. $\text{verified}(\text{alex})$
      5. $\text{external}(\text{alex})$
      6. $\text{has\_key}(\text{alex}, \text{admin}) \lor \text{has\_token}(\text{alex}, \text{backup})$
    - **(2) `Clausal Form`:**
      - For Formula 1, eliminating $\to$ and pushing $\neg$ inward gives $\neg\text{verified}(X) \lor (\neg\text{has\_key}(X, \text{admin}) \land \neg\text{has\_token}(X, \text{backup})) \lor \text{root}(X)$; distributing $\lor$ over $\land$ `(5)` splits it into `(C1)` and `(C2)`:
        - `(C1)` $\neg\text{verified}(X) \lor \neg\text{has\_key}(X, \text{admin}) \lor \text{root}(X)$
        - `(C2)` $\neg\text{verified}(X) \lor \neg\text{has\_token}(X, \text{backup}) \lor \text{root}(X)$
        - `(C3)` $\neg\text{root}(X) \lor \text{can\_modify}(X, \text{firewall})$
        - `(C4)` $\neg\text{can\_modify}(X, \text{firewall}) \lor \neg\text{external}(X) \lor \text{alert}(X)$
        - `(C5)` $\text{verified}(\text{alex})$
        - `(C6)` $\text{external}(\text{alex})$
        - `(C7)` $\text{has\_key}(\text{alex}, \text{admin}) \lor \text{has\_token}(\text{alex}, \text{backup})$
      - **Negated Goal:** `(C8)` $\neg\text{alert}(\text{alex})$
    - **(3) Resolution Refutation Table:**

      | Step | Parents | Complementary Pair | `MGU` ($\theta$) | Resolvent |
      |---|---|---|---|---|
      | **(C9)** | (C8) & (C4) | $\neg\text{alert}(\text{alex})$ / $\text{alert}(X)$ | $\{X/\text{alex}\}$ | $\neg\text{can\_modify}(\text{alex}, \text{firewall}) \lor \neg\text{external}(\text{alex})$ |
      | **(C10)** | (C9) & (C6) | $\neg\text{external}(\text{alex})$ / $\text{external}(\text{alex})$ | $\emptyset$ | $\neg\text{can\_modify}(\text{alex}, \text{firewall})$ |
      | **(C11)** | (C10) & (C3) | $\neg\text{can\_modify}(\text{alex}, \text{firewall})$ / $\text{can\_modify}(X, \text{firewall})$ | $\{X/\text{alex}\}$ | $\neg\text{root}(\text{alex})$ |
      | **(C12)** | (C11) & (C1) | $\neg\text{root}(\text{alex})$ / $\text{root}(X)$ | $\{X/\text{alex}\}$ | $\neg\text{verified}(\text{alex}) \lor \neg\text{has\_key}(\text{alex}, \text{admin})$ |
      | **(C13)** | (C12) & (C5) | $\neg\text{verified}(\text{alex})$ / $\text{verified}(\text{alex})$ | $\emptyset$ | $\neg\text{has\_key}(\text{alex}, \text{admin})$ |
      | **(C14)** | (C13) & (C7) | $\neg\text{has\_key}(\text{alex}, \text{admin})$ / $\text{has\_key}(\text{alex}, \text{admin})$ | $\emptyset$ | $\text{has\_token}(\text{alex}, \text{backup})$ |
      | **(C15)** | (C14) & (C2) | $\text{has\_token}(\text{alex}, \text{backup})$ / $\neg\text{has\_token}(X, \text{backup})$ | $\{X/\text{alex}\}$ | $\neg\text{verified}(\text{alex}) \lor \text{root}(\text{alex})$ |
      | **(C16)** | (C15) & (C5) | $\neg\text{verified}(\text{alex})$ / $\text{verified}(\text{alex})$ | $\emptyset$ | $\text{root}(\text{alex})$ |
      | **(C17)** | (C16) & (C11) | $\text{root}(\text{alex})$ / $\neg\text{root}(\text{alex})$ | $\emptyset$ | $\Box$ **(Contradiction $\implies$ `alert(alex)` proved)** |
