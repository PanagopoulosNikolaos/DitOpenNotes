# Lecture 10 — Predicate Logic and First-Order Logic (FOL): SOS Core Notes

> **Course:** Artificial Intelligence (Year 3, Semester 5)
> **Primary Sources:** `Lectures/lecture_10_predicate_logic_first_order_logic.pdf` (144 slides) & `Resources/Notes/10_predicate_logic_first_order_logic.md`
> **Exam Scope:** Expressiveness hierarchy (PL vs. Predicate Logic vs. FOL), FOL syntax (`BNF`) & semantics, quantifiers & scope, substitution & unification (`MGU`), the 17 logical equivalences (and 2 invalid ones), `Prenex CNF`, `Skolemization`, `Clausal Form`, `Kowalski Form` & `Horn Clauses`, and `Resolution Refutation`.

---

## 1. Conceptual Hierarchy & Ontological Commitments

### 1.1 Three Levels of Logical Expressiveness (Slides 1–4, 17–18)
1. **Propositional Logic (PL):** Models the world as **indivisible facts** that are either true ($T$) or false ($F$). It cannot access internal elements (objects, properties, relations) or express general rules over classes of objects.
2. **Simple Predicate Logic (without quantified variables):** A **syntactic extension** of PL toward FOL that introduces constants, function symbols, and predicates (e.g., $\text{tiger}(\text{jimmy})$).
   - **SOS Exam Argument (Slides 4, 15):** Without quantified variables, simple predicate logic provides **no greater knowledge-generation (inferential) power than PL**, because every ground atomic formula maps 1-to-1 to a propositional symbol.
3. **First-Order Logic (FOL):** Extends predicate logic with **variables** (ranging over objects only, never predicates or functions) and **quantifiers** ($\forall, \exists$), plus equality ($=$). This drastically increases expressiveness and enables representation of **general knowledge** (e.g., Aristotle's syllogism: $\forall X\,(\text{man}(X) \to \text{mortal}(X))$, $\text{man}(\text{socrates}) \vdash \text{mortal}(\text{socrates})$).

**Ontological Commitments of FOL (Slide 18):**
- The world consists of **objects** with distinct identities and **properties** (unary relations) distinguishing them.
- Objects participate in **relations** with other objects.
- Some relations are **functional** (mapping a tuple of objects to a single unique object, e.g., `FatherOf`).
- **First-Order vs. Higher-Order Logic (HOL):** In FOL, quantification applies strictly to objects ($\forall X$), never to predicates or functions (expressions like $\forall P\,(P(x) \to \dots)$ belong to HOL).

### 1.2 Why Ground Predicate Logic Reduces to PL: The Lawyer `John` Example (Slides 9–15)
**Knowledge Base:**
1. John is a lawyer: $\text{lawyer}(\text{John})$
2. Lawyers are rich: $(\forall p)(\text{lawyer}(p) \to \text{rich}(p))$
3. Every person has a house: $(\forall p)(\text{house}(\text{house-of}(p), p))$
4. Rich people have big houses: $(\forall p)(\forall h)(\text{house}(h, p) \land \text{rich}(p) \to \text{big}(h))$
5. Big houses require a lot of work to maintain: $(\forall h)(\text{big}(h) \land (\exists p)(\text{house}(h, p)) \to \text{work}(h))$

**Goal:** Derive $\text{work}(\text{house-of}(\text{John}))$.
- Instantiating (grounding) the formulas for $p = \text{John}$ and $h = \text{house-of}(\text{John})$ yields 5 ground formulas that map 1-to-1 to propositional atoms:
  - $L \equiv \text{lawyer}(\text{John})$, $R \equiv \text{rich}(\text{John})$, $H \equiv \text{house}(\text{house-of}(\text{John}), \text{John})$, $B \equiv \text{big}(\text{house-of}(\text{John}))$, $W \equiv \text{work}(\text{house-of}(\text{John}))$.
  - The KB reduces directly to the propositional system $\{L,\; L \to R,\; H,\; H \land R \to B,\; B \land H \to W\} \vdash W$ (solved via `Modus Ponens`).
- **Key Observation (Slide 12):** Because of the function symbol `house-of`, the set of possible ground instantiations (e.g., `house-of(house-of(John))`, ...) is **infinite**.
- *(Slide 15 Typo Note: Slide 15 prints `H ≡ house(house-of(John,John))` instead of the correct `house(house-of(John), John)` shown at the top of the same slide.)*

### 1.3 End-to-End FOL Transformation & Proof Pipeline
```text
[1. Natural Language] --> [2. FOL Formalization (wff)]
                                  |  (5-step algorithm; 17 equivalences; Strong Equivalence)
                                  v
                          [3. Prenex CNF]  (All quantifiers in prefix + Conjunction of clauses)
                                  |  (Skolem constants/functions + drop ∀; Weak Equivalence)
                                  v
                          [4. Skolem Normal Form]  (Quantifier-free)
                                  |  (Conjunction elimination)
                                  v
                          [5. Clausal Form]  {C1, C2, ..., Ck}
                             /                        \
    (Direct to proof)       /                          \ (Readable rule form)
                           v                            v
            [6a. Add Negated Goal ¬G]           [6b. Kowalski Form]
                           |                     q1, ..., qn -> r1, ..., rm
                           v                     (Horn Clause if m <= 1)
            [7. Resolution + MGU θ]
                           |
                           v
            [8. Derive Empty Clause □ (Refutation)]
```

---

## 2. Syntax (`BNF`) and Semantics of FOL

### 2.1 Alphabet & Naming Conventions (Slides 4–8, 19–21)

| Symbol Category | Description & Slide Conventions | Examples | Semantic Role |
|---|---|---|---|
| **Constants** | Lowercase/numbers in Prolog style (Slide 6); Capitalized in R&N style (Slides 4, 19) | `a, socrates, 20, this_slide, Mary, John, 33` | Refer to specific objects in the domain. |
| **Variables** | Uppercase in Prolog style (`X, Y, Z, D, C`); lowercase in R&N style (`x, y, w`) | `X, Y, X1, Man, x, y, w` | Range strictly over domain objects. |
| **Function Symbols** | Characterized by **arity** $n \ge 1$ | `f, father_of, date, house-of, FatherOf` | Build terms denoting objects via other objects. |
| **Predicate Symbols** | Characterized by **arity** $n \ge 1$ | `man, born, color, Brother, Loves, RockBand` | Express properties ($n=1$) or relations ($n \ge 2$); evaluate to $T/F$. |
| **Equality** | $=$ | `Mary = ElderDaughterOf(FatherOf(Mary))` | States that two terms denote the same object. |
| **Connectives** | $\neg, \land, \lor, \to \text{ (or } \Rightarrow\text{)}, \leftrightarrow \text{ (or } \Leftrightarrow\text{)}$ | Identical to PL with identical truth tables | Combine formulas into compound formulas. |
| **Quantifiers** | $\forall$ (universal), $\exists$ (existential) | $\forall X, \exists Y$ | Quantify object variables over the domain. |
| **Punctuation & Truth** | `(`, `)`, `,` and $T$ (True), $F$ (False) | — | Delimit arguments/scopes and truth constants. |

> **Exam Convention Warning:** Slides 6–8, 35–40, and 55–144 use **Prolog / Vlahavas convention** (Uppercase = variables, lowercase = constants). Slides 19–34 use **Russell & Norvig convention** (lowercase = variables, Capitalized = constants/predicates). Always match the convention used in the exam prompt consistently.

### 2.2 BNF Grammar of FOL (Slides 7, 20–21)
1. **Terms** (denote **objects**):
   $$\text{Term} \;\to\; \text{Constant} \;\mid\; \text{Variable} \;\mid\; \text{FunctionSymbol}(\text{Term}_1, \dots, \text{Term}_n)$$
   - **Ground Term (Slide 36):** A term (or formula) containing **no variables** (e.g., `profession(programmer)`, `taxpayer(nick, profession(programmer))`).
2. **Atomic Formulas** (denote **simple facts**, evaluate to $T$ or $F$):
   $$\text{AtomicFormula} \;\to\; \text{PredicateSymbol}(\text{Term}_1, \dots, \text{Term}_n) \;\mid\; \text{Term}_1 = \text{Term}_2$$
   - *(Slide 20 Typo Note: Slide 20 abbreviates `Term = Term` as `Term` in the BNF rule, clarified immediately by its equality example `Mary = ElderDaughterOf(FatherOf(Mary))`.)*
3. **Well-Formed Formulas (`wff`):**
   $$\text{wff} \;\to\; \text{AtomicFormula} \;\mid\; (\text{wff}) \;\mid\; \neg\text{wff} \;\mid\; \text{wff}\;\text{BinaryConnective}\;\text{wff} \;\mid\; (\text{Quantifier}\;\text{Variable})\;\text{wff}$$
   - *(Slide 21 Typo Note: Slide 21 prints `Owns(John(x))` instead of the binary predicate `Owns(John, x)`.)*

### 2.3 Semantics of FOL (Slides 16, 22–23)
- **Abstract World / Domain ($D$):** A non-empty set of objects together with relations defined over them (a slice of the world being modeled, e.g., kinship or sets). A **property** is a unary relation (applies to one object).
- **Interpretation ($I$):** Maps FOL symbols to objects, functions, and relations of $D$:
  - **Term Assignment:** Maps constants to specific objects of $D$. Functional terms refer to objects without an explicit constant name by using a periphrasis/function over other objects (e.g., `FatherOf(Mary)`).
  - **Atomic Formulas:** An $n$-ary predicate maps to a set of ordered **$n$-tuples** of domain objects. $p(a_1, \dots, a_n)$ is $T$ under $I$ iff the tuple of objects assigned to $(a_1, \dots, a_n)$ belongs to the relation interpreting $p$.
- **Interpretation Dependence (Slide 22):** Formula meaning depends entirely on $I$ — e.g., `Manchester` may denote the English city or Manchester United; `Relative(x, y)` may denote kinship among humans or among felines.

---

## 3. Quantifiers, Scope, Binding & NL Formalization

### 3.1 Quantifier Pairing, Scope & Sentences (Slides 21, 35–37)
- **Universal Quantifier ($\forall$):** $(\forall X)(\phi(X))$ ("for all $X$, $\phi(X)$ is true"). Pairs with **implication ($\to$)**:
  $$(\forall X)(\text{man}(X) \to \text{mortal}(X))$$
  - *Why NOT $\forall$ with $\land$?* $\forall X\,(\text{man}(X) \land \text{mortal}(X))$ claims **every object in the entire universe** is a mortal man (false if any non-man exists).
- **Existential Quantifier ($\exists$):** $(\exists X)(\phi(X))$ ("there exists an $X$ such that $\phi(X)$ is true"). Pairs with **conjunction ($\land$)**:
  $$(\exists X)(\text{man}(X) \land \text{mathematician}(X))$$
  - *Why NOT $\exists$ with $\to$?* $\exists X\,(\text{man}(X) \to \text{mathematician}(X))$ is **trivially true** whenever any non-man (e.g., a rock) exists, because $F \to \dots$ evaluates to $T$.
- **Scope:** In $(\forall X)(\phi(X))$ or $(\exists X)(\phi(X))$, the subformula $\phi(X)$ is the scope of the quantifier.
- **Bound vs. Free Occurrences:** A variable occurrence is **bound** if it lies inside the scope of a matching quantifier ($\forall X$ or $\exists X$); otherwise it is **free**. Example: in $(\forall X)(\phi(X, Y))$, $X$ is bound and $Y$ is free.
- **Closed Formula / Sentence:** A `wff` with **no free variables**. Only sentences have a definite truth value under a given interpretation $I$.

### 3.2 Quantifier Order Matters (Slide 37)
Reversing adjacent heterogeneous quantifiers changes the semantics drastically:
- $(\forall X)(\exists Y)\,\text{link}(X, Y)$: *"For every node $X$, there exists some (possibly different) node $Y$ such that $\text{link}(X, Y)$."*
- $(\exists Y)(\forall X)\,\text{link}(X, Y)$: *"There exists a single common node $Y$ linked from every node $X$."* (Strictly stronger: $\exists Y \forall X \models \forall X \exists Y$, but **not** conversely.)
- **Concrete Counterexample:** On domain $D = \{a, b, c\}$ with directed cycle edges $E = \{(a,b), (b,c), (c,a)\}$, $(\forall X)(\exists Y)\,\text{link}(X,Y)$ is **$T$** (each node has an outgoing edge), while $(\exists Y)(\forall X)\,\text{link}(X,Y)$ is **$F$** (no universal sink node exists).

### 3.3 Core Natural-Language Formalization Patterns from Lectures
1. **Programmers Example — Quantifier Order & Uniqueness (Slides 24–34):**
   - *All programmers are happy:* $\forall x\,(\text{Programmer}(x) \Rightarrow \text{Happy}(x))$
   - *Every programmer knows a (possibly different) language:* $\forall x\,(\text{Programmer}(x) \Rightarrow \exists y\,(\text{Language}(y) \land \text{Knows}(x, y)))$
   - *There is one language known by all programmers:* $\exists y\,(\text{Language}(y) \land \forall x\,(\text{Programmer}(x) \Rightarrow \text{Knows}(x, y)))$
   - *Only one programmer is rich (**Uniqueness pattern** = existence + identity):*
     $$\exists x\,\big(\text{Programmer}(x) \land \text{Rich}(x) \land \forall y\,((\text{Programmer}(y) \land \text{Rich}(y)) \Rightarrow x = y)\big)$$
2. **Animal Taxonomy — Compound Antecedents & Functional Terms (Slides 42–53):**
   - *Hair or milk $\implies$ mammal:* $\forall X\,((\text{has}(X, \text{hair}) \lor \text{produces}(X, \text{milk})) \to \text{is}(X, \text{mammal}))$
   - *Mammal with meat or sharp teeth $\implies$ carnivore:* $\forall X\,((\text{is}(X, \text{mammal}) \land (\text{eats}(X, \text{meat}) \lor \text{has}(X, \text{teeth}(\text{sharp})))) \to \text{is}(X, \text{carnivore}))$
   - *Bird that does not fly and swims $\implies$ penguin:* $\forall X\,((\text{is}(X, \text{bird}) \land \neg\text{flies}(X) \land \text{swims}(X)) \to \text{is}(X, \text{penguin}))$
3. **Dogs & Cats — The "If some... then..." Subtlety (Slides 55–63):**
   - *"Some dog bit some cat"*: $\exists D \exists C\,(\text{dog}(D) \land \text{cat}(C) \land \text{bite}(D, C))$
   - *"No cat likes black"*: $\forall C\,(\text{cat}(C) \to \neg\text{likes}(C, \text{black}))$
   - *"If some dog bit some cat, then no cat likes that dog"*:
     - **Strict FOL (Recommended for exams):** $\forall D \forall C\,((\text{dog}(D) \land \text{cat}(C) \land \text{bite}(D, C)) \to \forall Z\,(\text{cat}(Z) \to \neg\text{likes}(Z, D)))$. Here $D, C$ remain universally quantified variables, so unifying $\{D/\text{jack}, C/\text{grey}\}$ is strictly valid.
     - **Slide 62/101/136 Note:** The slides write $\exists D \exists C\,(\dots \to \dots)$, Skolemize to $d_1, c_1$, and then unify $\theta = \{d_1/\text{jack}, c_1/\text{grey}\}$. Strictly speaking, two distinct constants (`d1` and `jack`) cannot unify under Rule 1 of `MGU`; always know both the strict FOL form and the slide's convention!

---

## 4. Substitution and Unification (`MGU`) (Slides 38–40)

### 4.1 Definitions
- **Substitution:** A finite set $\theta = \{X_1/t_1, \dots, X_k/t_k\}$ mapping distinct variables $X_i$ to terms $t_i$. Applying $\theta$ to $\phi$ ($\phi\theta$) simultaneously replaces every $X_i$ with $t_i$.
- **Unification & Unifier:** Finding a substitution $\theta$ that makes two expressions syntactically identical: $\phi_1\theta \equiv \phi_2\theta$. The expressions are then **unifiable**.
- **Most General Unifier (`MGU`):** The unifier $\theta$ using the fewest, most general substitutions (any other unifier $\sigma$ can be written as a composition $\sigma = \theta \circ \lambda$).

### 4.2 The Four MGU Rules (Slide 39) + Two Critical Safeguards
1. **Constants:** Two constants unify **iff they are identical**.
2. **Variable:** A variable unifies with **any term**, subject to the **Occurs Check**.
3. **Functional Terms:** $f(t_1, \dots, t_n)$ and $g(s_1, \dots, s_m)$ unify iff $f \equiv g$, $n = m$, and every $t_i$ unifies with $s_i$ sequentially (applying intermediate substitutions to remaining arguments!).
4. **Atomic Formulas:** $p(t_1, \dots, t_n)$ and $q(s_1, \dots, s_m)$ unify iff $p \equiv q$, $n = m$, and every $t_i$ unifies with $s_i$ sequentially.

**Two Critical Safeguards:**
- **Occurs Check:** A variable $X$ **cannot** unify with a compound term containing $X$ (e.g., $X$ and $f(X)$), as $\{X/f(X)\}$ creates an infinite cyclic term $f(f(f(\dots)))$. (Prolog omits occurs check for speed.)
- **Standardizing Apart:** Before unifying two clauses during resolution, if both share a variable name (e.g., $X$), rename the variables of one clause (e.g., to $X_1$), because each clause has its own local universal scope.

### 4.3 Worked MGU Quick Examples (Uppercase = Variables, Lowercase = Constants/Functions)

| # | Pair $(\phi_1,\; \phi_2)$ | Trace / Reason | Result (`MGU` $\theta$) |
|---|---|---|---|
| 1 | `is(lion, mammal, X)` vs. `is(lion, Y, carnivore)` | `lion`=`lion`; $Y/\text{mammal}$; $X/\text{carnivore}$ | $\{Y/\text{mammal},\; X/\text{carnivore}\}$ |
| 2 | `p(X, f(Y), g(a))` vs. `p(f(b), f(g(Z)), X)` | $X/f(b)$; $Y/g(Z)$; then 3rd arg compares $g(a)$ vs. $X\theta = f(b)$ $\implies$ symbol clash $g \ne f$ | **FAIL** (function mismatch) |
| 3 | `q(X, f(X), Y)` vs. `q(a, f(Z), h(Z))` | $X/a \implies f(a)$ vs. $f(Z) \implies Z/a \implies Y$ vs. $h(a) \implies Y/h(a)$ | $\{X/a,\; Z/a,\; Y/h(a)\}$ |
| 4 | `r(X, f(X))` vs. `r(f(Y), Y)` | $X/f(Y) \implies$ 2nd arg compares $f(f(Y))$ vs. $Y$ $\implies$ $Y$ occurs inside $f(f(Y))$ | **FAIL** (Occurs Check) |
| 5 | `house(house-of(P), P)` vs. `house(H, john)` | $H/\text{house-of}(P)$; $P/\text{john}$; compose into $H$ | $\{H/\text{house-of}(\text{john}),\; P/\text{john}\}$ |

---

## 5. The 17 Logical Equivalences of FOL & The 2 Invalid Ones (Slides 64–66)

### 5.1 Complete Table of the 17 Valid Equivalences

| # | Equivalence | Name / Condition |
|---|---|---|
| **1** | $p \Leftrightarrow \neg\neg p$ | Double negation |
| **2** | $(\neg p \lor \neg q) \Leftrightarrow \neg(p \land q)$ | De Morgan's Law (1st) |
| **3** | $(\neg p \land \neg q) \Leftrightarrow \neg(p \lor q)$ | De Morgan's Law (2nd) |
| **4** | $(p \lor q) \land r \Leftrightarrow (p \land r) \lor (q \land r)$ | Distributivity over $\land$ |
| **5** | $(p \land q) \lor r \Leftrightarrow (p \lor r) \land (q \lor r)$ | Distributivity over $\lor$ |
| **6** | $(p \to q) \Leftrightarrow \neg p \lor q$ | Implication elimination |
| **7** | $(p \leftrightarrow q) \Leftrightarrow (p \to q) \land (q \to p)$ | Biconditional elimination |
| **8** | $\forall X\,(p(X)) \Leftrightarrow \neg\exists X\,(\neg p(X))$ | Universal duality (equiv. $\neg\forall X\,p(X) \Leftrightarrow \exists X\,\neg p(X)$) |
| **9** | $\exists X\,(p(X)) \Leftrightarrow \neg\forall X\,(\neg p(X))$ | Existential duality (equiv. $\neg\exists X\,p(X) \Leftrightarrow \forall X\,\neg p(X)$) |
| **10** | $\forall X\,(p(X)) \lor q \Leftrightarrow \forall X\,(p(X) \lor q)$ | Pull $\forall$ over $\lor$ *($X$ not free in $q$)* |
| **11** | $\forall X\,(p(X)) \land q \Leftrightarrow \forall X\,(p(X) \land q)$ | Pull $\forall$ over $\land$ *($X$ not free in $q$)* |
| **12** | $\exists X\,(p(X)) \lor q \Leftrightarrow \exists X\,(p(X) \lor q)$ | Pull $\exists$ over $\lor$ *($X$ not free in $q$)* |
| **13** | $\exists X\,(p(X)) \land q \Leftrightarrow \exists X\,(p(X) \land q)$ | Pull $\exists$ over $\land$ *($X$ not free in $q$)* |
| **14** | $\forall X\,(p(X)) \Leftrightarrow \forall Y\,(p(Y))$ | Bound variable renaming ($\forall$) |
| **15** | $\exists X\,(p(X)) \Leftrightarrow \exists Y\,(p(Y))$ | Bound variable renaming ($\exists$) |
| **16** | $\forall X\,(p(X)) \land \forall X\,(q(X)) \Leftrightarrow \forall X\,(p(X) \land q(X))$ | Distribute $\forall$ over $\land$ |
| **17** | $\exists X\,(p(X)) \lor \exists X\,(q(X)) \Leftrightarrow \exists X\,(p(X) \lor q(X))$ | Distribute $\exists$ over $\lor$ |

### 5.2 SOS Warning — The 2 Invalid Equivalences (Slide 66)
1. $\forall X\,(p(X)) \lor \forall X\,(q(X)) \;\not\Leftrightarrow\; \forall X\,(p(X) \lor q(X))$
   - *Counterexample ($\mathbb{Z}$):* Every integer is even or odd ($\forall X(\text{even}(X) \lor \text{odd}(X)) = T$), but it is **false** that all integers are even or all integers are odd.
2. $\exists X\,(p(X)) \land \exists X\,(q(X)) \;\not\Leftrightarrow\; \exists X\,(p(X) \land q(X))$
   - *Counterexample ($\mathbb{Z}$):* There exists an even integer and there exists an odd integer ($T$), but there is **no** integer that is simultaneously even and odd ($F$).

---

## 6. Normal Forms: Algorithms & Step-by-Step Transformations

### 6.1 Stage 1 — Prenex Conjunctive Normal Form (`Prenex CNF`) (Slides 67–82)
**Form:** $Q_1 X_1\, Q_2 X_2 \dots Q_k X_k \;(C_1 \land C_2 \land \dots \land C_m)$, where:
- $Q_i \in \{\forall, \exists\}$ form the **quantifier prefix**.
- A **literal** is an atomic formula or its negation ($p(\dots)$ or $\neg p(\dots)$).
- A **clause** $C_j$ is a finite disjunction ($\lor$) of zero or more literals.
- The **empty clause** ($\Box$) is the disjunction of zero literals (always **False** / contradiction).

**5-Step Conversion Algorithm (Slide 69) — Preserves Strong Equivalence ($\Leftrightarrow$):**
1. **Eliminate $\leftrightarrow$ and $\to$:** Apply equivalences `(7)` and `(6)`.
2. **Standardize / Rename bound variables:** Apply `(14)`, `(15)` so no two distinct quantifiers bind the same variable name.
3. **Move $\neg$ inward to atomic formulas:** Apply `(1)`, `(2)`, `(3)`, `(8)`, `(9)`.
4. **Move all quantifiers to the prefix:** Recursively apply `(10)`–`(13)`.
5. **Convert matrix to CNF (conjunction of clauses):** Apply distributivity `(4)`, `(5)` — especially distributing $\lor$ over $\land$.

*(Slide 68 Erratum: At the bottom of Slide 68, the two animal CNF examples accidentally swapped the antecedent $\lor$ and $\land$: `(has(X,hair) ∨ produces(X,milk)) → is(X,mammal)` properly becomes TWO clauses `(¬has(X,hair) ∨ is(X,mammal)) ∧ (¬produces(X,milk) ∨ is(X,mammal))`, while `(has(X,feathers) ∧ lays(X,eggs)) → is(X,bird)` becomes ONE clause `¬has(X,feathers) ∨ ¬lays(X,eggs) ∨ is(X,bird)`.)*

### 6.2 Stage 2 — Skolem Normal Form (`Skolemization`) (Slides 83–102)
Eliminates **all quantifiers** ($\exists$ and $\forall$) from a `Prenex CNF` formula.

**3-Step Skolemization Algorithm (Slide 85):**
1. Let $\exists X_i$ be the **leftmost** existential quantifier in the prefix, and let $\forall X_1, \dots, \forall X_{i-1}$ be all universal quantifiers **to the left of** $\exists X_i$ (i.e., whose scope contains $\exists X_i$):
   - **(a) Zero $\forall$ to the left:** Replace every occurrence of $X_i$ with a brand-new **Skolem constant** (e.g., `skXi`, `y1`, `d1`) not used elsewhere in the KB.
   - **(b) $k > 0$ universal quantifiers $\forall X_1, \dots, \forall X_{i-1}$ to the left:** Replace every occurrence of $X_i$ with a brand-new **Skolem function** `sk_funcXi(X1, ..., X_{i-1})`. **CRITICAL:** It does **NOT** depend on any $\forall$ to the right of $\exists X_i$!
   - **(c) Delete** $\exists X_i$ from the prefix.
2. Repeat Step 1 until no existential quantifiers remain.
3. **Delete** all universal quantifiers ($\forall$).

> **SOS Theory Question — Weak Equivalence (Slide 89):**
> The Skolemized formula is **NOT** strongly logically equivalent to the original formula (it introduces new constant/function symbols). Instead, it is **weakly equivalent (equisatisfiable)**:
> $$\phi \text{ is unsatisfiable} \;\Longleftrightarrow\; \text{Skolem}(\phi) \text{ is unsatisfiable}$$
> Preserving unsatisfiability guarantees the **soundness and completeness** of proof procedures based on **refutation** (reductio ad absurdum).

**Lecture Benchmark — Fault/Symptom/Machine (Slides 70–73, 86–89, 104–105):**
- Original: $\forall X\,(\text{fault}(X) \to \exists Y\,(\text{symptom}(X, Y))) \land \neg(\exists Y\,(\text{fault}(Y) \land \text{machine}(\text{works})))$
- **Step 1 (Elim. $\to$, eq. 6):** $\forall X\,(\neg\text{fault}(X) \lor \exists Y\,\text{symptom}(X, Y)) \land \neg(\exists Y\,(\text{fault}(Y) \land \text{machine}(\text{works})))$ *(Slide 70 typo says "equivalence" instead of "implication".)*
- **Step 2 (Rename 2nd $Y \to Z$, eq. 15):** $\forall X\,(\neg\text{fault}(X) \lor \exists Y\,\text{symptom}(X, Y)) \land \neg(\exists Z\,(\text{fault}(Z) \land \text{machine}(\text{works})))$
- **Step 3 ($\neg$ inward, eq. 9 & De Morgan 2):** $\forall X\,(\neg\text{fault}(X) \lor \exists Y\,\text{symptom}(X, Y)) \land \forall Z\,(\neg\text{fault}(Z) \lor \neg\text{machine}(\text{works}))$
- **Step 4 (Prefix, eq. 12 & 11 — `Prenex CNF`):** $\forall X \exists Y \forall Z\,((\neg\text{fault}(X) \lor \text{symptom}(X, Y)) \land (\neg\text{fault}(Z) \lor \neg\text{machine}(\text{works})))$
- **Skolemization:** $\exists Y$ lies inside $\forall X$ only (NOT $\forall Z$!) $\implies$ `sk_funcY(X)`; drop $\forall X, \forall Z$:
  $$(\neg\text{fault}(X) \lor \text{symptom}(X, \text{sk\_funcY}(X))) \land (\neg\text{fault}(Z) \lor \neg\text{machine}(\text{works}))$$
- **Clausal Form:** $\{\; \neg\text{fault}(X) \lor \text{symptom}(X, \text{sk\_funcY}(X)),\;\; \neg\text{fault}(Z) \lor \neg\text{machine}(\text{works}) \;\}$

*(Slide 94/95 Note: For $\forall A \exists B \forall C \exists D\,(f(A,B,C) \lor g(A,D))$, Slide 94 replaces $B \to \text{sk\_f}(A)$ and $D \to d_1$ claiming $D$ is outside any $\forall$. Strictly by Slide 85's algorithm, $\exists D$ is to the right of $\forall A$ and $\forall C$, yielding $\text{sk\_d}(A, C)$ — or $\text{sk\_d}(A)$ if $\forall C$ is first scoped strictly over $f(A,B,C)$.)*

### 6.3 Stage 3 — Clausal Form (Slides 103–105)
Apply **conjunction elimination**: split $C_1 \land C_2 \land \dots \land C_k$ into the set of clauses $\{C_1, C_2, \dots, C_k\}$. Every remaining variable is implicitly universally quantified locally within its own clause.

### 6.4 Stage 4 — Kowalski Form & Horn Clauses (Slides 106–125)
A more readable rule-oriented representation of any clause, **containing no negation symbols ($\neg$)**:
$$q_1, q_2, \dots, q_n \;\to\; r_1, r_2, \dots, r_m$$
- **LHS ($q_j$, hypotheses):** Connected by implicit **conjunction ($\land$)**.
- **RHS ($r_i$, conclusions):** Connected by implicit **disjunction ($\lor$)**.

**4-Step Conversion (Example: $p \lor \neg q \lor r \lor \neg s \lor t$, Slides 108–116):**
1. **Group negated literals on the left** (commutativity of $\lor$): $\neg q \lor \neg s \lor p \lor r \lor t$
2. **Factor negation via De Morgan `(2)`:** $\neg(q \land s) \lor p \lor r \lor t$
3. **Convert to implication via `(6)` ($\neg A \lor B \Leftrightarrow A \to B$):** $q \land s \to p \lor r \lor t$
4. **Replace $\land$ and $\lor$ with commas `,`:** $q, s \to p, r, t$

**The 4 Kowalski Cases & Horn Clauses (SOS — Slides 124–125):**

| Case | Condition $(n, m)$ | Kowalski Syntax | Logical Meaning | Classification |
|---|---|---|---|---|
| **1** | $n > 0,\; m > 0$ | $q_1, \dots, q_n \to r_1, \dots, r_m$ | $r_1 \lor \dots \lor r_m$ holds if $q_1 \land \dots \land q_n$ | **Rule** |
| **2** | $n > 0,\; m = 0$ | $q_1, \dots, q_n \to$ | Hypotheses imply False: $\neg(q_1 \land \dots \land q_n)$ | **Goal / Query** |
| **3** | $n = 0,\; m > 0$ | $\to r_1, \dots, r_m$ | Unconditional assertion ($r_1 \lor \dots \lor r_m$) | **Fact** |
| **4** | $n = 0,\; m = 0$ | $\to$ (denoted $\Box$) | Always False (contradiction) | **Empty Clause** |
| **Special** | $m \le 1$ | $q_1, \dots, q_n \to r$ (or $q_1, \dots, q_n \to$) | **At most one** positive literal (conclusion) | **Horn Clause** |

### 6.5 Worked Exam-Level Full Pipeline Example
**Convert** $\phi = \forall X\,\big(p(X) \to (\exists Y\,(q(X, Y) \land r(Y)) \lor \neg\forall Y\,(s(X, Y) \to t(Y)))\big)$ through all 4 forms:
1. **Elim. $\to$ `(6)`:** $\forall X\,(\neg p(X) \lor \exists Y\,(q(X, Y) \land r(Y)) \lor \neg\forall Y\,(\neg s(X, Y) \lor t(Y)))$
2. **Rename 2nd $Y \to Z$ `(14)`:** $\forall X\,(\neg p(X) \lor \exists Y\,(q(X, Y) \land r(Y)) \lor \neg\forall Z\,(\neg s(X, Z) \lor t(Z)))$
3. **$\neg$ inward `(8)`, `(3)`, `(1)`:** $\neg\forall Z\,(\neg s(X, Z) \lor t(Z)) \Leftrightarrow \exists Z\,(s(X, Z) \land \neg t(Z))$
   $$\forall X\,\big(\neg p(X) \lor \exists Y\,(q(X, Y) \land r(Y)) \lor \exists Z\,(s(X, Z) \land \neg t(Z))\big)$$
4. **Pull quantifiers to prefix `(12)`:** $\forall X \exists Y \exists Z\,\big(\neg p(X) \lor (q(X, Y) \land r(Y)) \lor (s(X, Z) \land \neg t(Z))\big)$
5. **Distribute $\lor$ over $\land$ `(5)` (`Prenex CNF`):**
   $$\forall X \exists Y \exists Z\,\big((\neg p(X) \lor q(X,Y) \lor s(X,Z)) \land (\neg p(X) \lor q(X,Y) \lor \neg t(Z)) \land (\neg p(X) \lor r(Y) \lor s(X,Z)) \land (\neg p(X) \lor r(Y) \lor \neg t(Z))\big)$$
6. **Skolemization:** Both $\exists Y, \exists Z$ have only $\forall X$ to their left $\implies Y \mapsto f_1(X),\; Z \mapsto f_2(X)$; drop $\forall X$.
7. **Clausal Form & Kowalski Form (with Horn check):**
   - $C_1$: $\neg p(X) \lor q(X, f_1(X)) \lor s(X, f_2(X))$ $\;\mapsto\;$ $p(X) \to q(X, f_1(X)),\; s(X, f_2(X))$ *(Non-Horn: $m=2$)*
   - $C_2$: $\neg p(X) \lor q(X, f_1(X)) \lor \neg t(f_2(X))$ $\;\mapsto\;$ $p(X),\; t(f_2(X)) \to q(X, f_1(X))$ *(Horn: $m=1$)*
   - $C_3$: $\neg p(X) \lor r(f_1(X)) \lor s(X, f_2(X))$ $\;\mapsto\;$ $p(X) \to r(f_1(X)),\; s(X, f_2(X))$ *(Non-Horn: $m=2$)*
   - $C_4$: $\neg p(X) \lor r(f_1(X)) \lor \neg t(f_2(X))$ $\;\mapsto\;$ $p(X),\; t(f_2(X)) \to r(f_1(X))$ *(Horn: $m=1$)*

---

## 7. Resolution Principle & Refutation Proofs in FOL (Slides 126–144)

### 7.1 The FOL Resolution Rule & Refutation Procedure
- **Refutation Completeness:** Resolution is the **single inference rule** sufficient to prove every valid logical consequence in FOL via **proof by refutation (reductio ad absurdum)**:
  1. Convert all KB formulas to Clausal Form.
  2. Negate the target goal $G$ ($\neg G$), convert $\neg G$ to Clausal Form, and add it to the clause set.
  3. Repeatedly select two clauses containing complementary literals $\neg q$ and $q'$ that unify with `MGU` $\theta$ ($q\theta \equiv q'\theta$) and add their **resolvent** to the clause set.
  4. If the **empty clause ($\Box$)** is derived, $KB \cup \{\neg G\}$ is unsatisfiable, proving $KB \models G$.
- **Simple Form:**
  $$\frac{p \lor \neg q \qquad q' \lor z}{\theta(p \lor z)}$$
- **General Form (Slide 129):**
  $$\frac{p_1 \lor \dots \lor p_m \lor \neg q \qquad q' \lor z_1 \lor \dots \lor z_n}{\theta(p_1 \lor \dots \lor p_m \lor z_1 \lor \dots \lor z_n)}$$

### 7.2 Worked Proof 1 — Dogs & Cats: Prove `bite(black, grey)` (Slides 130–144)
**KB Clauses (Strict FOL form for clause 7; Slides 130–144 write `d1, c1` instead of `D, C`):**
`(1)` $\text{dog}(\text{jack})$ · `(2)` $\text{dog}(\text{black})$ · `(3)` $\text{cat}(\text{lucy})$ · `(4)` $\text{cat}(\text{grey})$ · `(5)` $\text{likes}(\text{lucy}, \text{jack})$ · `(6)` $\text{bite}(\text{black}, \text{grey}) \lor \text{bite}(\text{jack}, \text{grey})$ · `(7)` $\neg\text{dog}(D) \lor \neg\text{cat}(C) \lor \neg\text{bite}(D, C) \lor \neg\text{cat}(Z) \lor \neg\text{likes}(Z, D)$
**Negated Goal:** `(8)` $\neg\text{bite}(\text{black}, \text{grey})$

| Step | Parents | Complementary Pair | `MGU` ($\theta$) | Resolvent |
|---|---|---|---|---|
| **(9)** | (8) & (6) | $\neg\text{bite}(\text{black},\text{grey})$ / $\text{bite}(\text{black},\text{grey})$ | $\emptyset$ | $\text{bite}(\text{jack}, \text{grey})$ |
| **(10)** | (9) & (7) | $\text{bite}(\text{jack},\text{grey})$ / $\neg\text{bite}(D, C)$ | $\{D/\text{jack}, C/\text{grey}\}$ | $\neg\text{dog}(\text{jack}) \lor \neg\text{cat}(\text{grey}) \lor \neg\text{cat}(Z) \lor \neg\text{likes}(Z, \text{jack})$ |
| **(11)** | (10) & (1) | $\neg\text{dog}(\text{jack})$ / $\text{dog}(\text{jack})$ | $\emptyset$ | $\neg\text{cat}(\text{grey}) \lor \neg\text{cat}(Z) \lor \neg\text{likes}(Z, \text{jack})$ |
| **(12)** | (11) & (4) | $\neg\text{cat}(\text{grey})$ / $\text{cat}(\text{grey})$ | $\emptyset$ | $\neg\text{cat}(Z) \lor \neg\text{likes}(Z, \text{jack})$ |
| **(13)** | (12) & (5) | $\neg\text{likes}(Z,\text{jack})$ / $\text{likes}(\text{lucy},\text{jack})$ | $\{Z/\text{lucy}\}$ | $\neg\text{cat}(\text{lucy})$ |
| **(14)** | (13) & (3) | $\neg\text{cat}(\text{lucy})$ / $\text{cat}(\text{lucy})$ | $\emptyset$ | $\Box$ **(Contradiction $\implies$ `bite(black, grey)` proved)** |

```text
 ¬bite(black,grey) (8)   bite(black,grey) ∨ bite(jack,grey) (6)
           \                               /
            \_____________________________/
                           |
                  bite(jack,grey) (9)   ¬dog(D)∨¬cat(C)∨¬bite(D,C)∨¬cat(Z)∨¬likes(Z,D) (7)
                            \                               /
                             \__ θ1 = {D/jack, C/grey} ____/
                                            |
                ¬dog(jack) ∨ ¬cat(grey) ∨ ¬cat(Z) ∨ ¬likes(Z,jack) (10)   dog(jack) (1)
                                     \                                       /
                                      \_____________________________________/
                                                         |
                           ¬cat(grey) ∨ ¬cat(Z) ∨ ¬likes(Z,jack) (11)   cat(grey) (4)
                                              \                            /
                                               \__________________________/
                                                            |
                                      ¬cat(Z) ∨ ¬likes(Z,jack) (12)   likes(lucy,jack) (5)
                                                      \                     /
                                                       \__ θ2 = {Z/lucy} __/
                                                                 |
                                                         ¬cat(lucy) (13)   cat(lucy) (3)
                                                                 \             /
                                                                  \___________/
                                                                        |
                                                                        □
```

### 7.3 Worked Proof 2 — Animal Taxonomy & Disjunctive Antecedent Splitting
**Rule Splitting Pattern (Exam Essential):** When a rule has a **disjunction in its antecedent**, $(A \lor B) \to C \Leftrightarrow (\neg A \land \neg B) \lor C$, distributing $\lor$ over $\land$ `(5)` splits it into **two Horn clauses**: $(\neg A \lor C)$ and $(\neg B \lor C)$.
- **Rules converted to Horn clauses:**
  - `K1` (hair $\lor$ milk $\to$ mammal) splits into `(C1)` $\neg\text{has}(X,\text{hair}) \lor \text{is}(X,\text{mammal})$ and `(C2)` $\neg\text{produces}(X,\text{milk}) \lor \text{is}(X,\text{mammal})$.
  - `K2` (mammal $\land$ (meat $\lor$ sharp teeth) $\to$ carnivore) splits into `(C3)` $\neg\text{is}(X,\text{mammal}) \lor \neg\text{eats}(X,\text{meat}) \lor \text{is}(X,\text{carnivore})$ and `(C4)` $\neg\text{is}(X,\text{mammal}) \lor \neg\text{has}(X,\text{teeth}(\text{sharp})) \lor \text{is}(X,\text{carnivore})$.
  - `K3` $\implies$ `(C5)` $\neg\text{is}(X,\text{carnivore}) \lor \neg\text{color}(X,\text{brown-orange}) \lor \neg\text{has}(X,\text{stripes}(\text{black})) \lor \text{is}(X,\text{tiger})$.
- **Facts:** `(F1)` $\text{has}(\text{jimmy},\text{hair})$, `(F2)` $\text{has}(\text{jimmy},\text{teeth}(\text{sharp}))$, `(F3)` $\text{color}(\text{jimmy},\text{brown-orange})$, `(F4)` $\text{has}(\text{jimmy},\text{stripes}(\text{black}))$.
- **Negated Goal:** `(C0)` $\neg\text{is}(\text{jimmy},\text{tiger})$.
- **Resolution Chain:**
  1. `(C0)` + `(C5)` with $\{X/\text{jimmy}\}$ $\to$ $\neg\text{is}(\text{jimmy},\text{carnivore}) \lor \neg\text{color}(\text{jimmy},\text{brown-orange}) \lor \neg\text{has}(\text{jimmy},\text{stripes}(\text{black}))$
  2. Resolve with `(F3)` and `(F4)` $\to$ $\neg\text{is}(\text{jimmy},\text{carnivore})$
  3. Resolve with `(C4)` with $\{X/\text{jimmy}\}$ $\to$ $\neg\text{is}(\text{jimmy},\text{mammal}) \lor \neg\text{has}(\text{jimmy},\text{teeth}(\text{sharp}))$
  4. Resolve with `(F2)` $\to$ $\neg\text{is}(\text{jimmy},\text{mammal})$
  5. Resolve with `(C1)` with $\{X/\text{jimmy}\}$ $\to$ $\neg\text{has}(\text{jimmy},\text{hair})$
  6. Resolve with `(F1)` $\to$ $\Box$ (**Proved: `is(jimmy, tiger)`**).

---

## 8. Critical Comparisons, Trade-offs & Complexity

### 8.1 PL vs. Ground Predicate Logic vs. FOL

| Dimension | Propositional Logic (PL) | Predicate Logic (No Variables) | First-Order Logic (FOL) |
|---|---|---|---|
| **Ontology** | Indivisible facts ($T/F$) | Objects, properties, relations, functions | Objects, properties, relations, functions, general classes |
| **Inferential Power** | Limited (no generalization) | Syntactically richer, **same power as PL** | High: general rules, quantifiers, infinite domains |
| **Matching Mechanism** | Exact atom match ($P$ vs. $\neg P$) | Exact ground atom match | **Unification (`MGU` $\theta$)** |
| **Ground Instantiations** | Finite ($2^N$ truth assignments) | Finite (or infinite with functions) | **Infinite** when function symbols exist (e.g., `house-of`) |
| **Decidability** | **Decidable** (`SAT` is `NP-complete`, `HORN-SAT` is `P`) | Decidable on finite ground instances | **Semi-decidable** (Church, 1936): halts on valid entailment ($KB \models \alpha$), may loop forever if $KB \not\models \alpha$ |

*(Note: Restricting FOL to **Horn clauses without function symbols** — i.e., `Datalog` — restores polynomial-time decidability.)*

### 8.2 Comparison of FOL Normal Forms

| Form | Quantifiers | Structure | Equivalence to Original `wff` | Main Role |
|---|---|---|---|---|
| **General `wff`** | Arbitrary | Arbitrary connectives | Identity | Human-friendly NL encoding |
| **`Prenex CNF`** | All in prefix | Conjunction of clauses | **Strong equivalence** ($\Leftrightarrow$) | Intermediate standardization |
| **`Skolem` Form** | **None** | Conjunction of clauses | **Weak equivalence** (equisatisfiable) | Quantifier removal for refutation |
| **`Clausal Form`** | None (implicit $\forall$/clause) | Set of clauses $\{C_1, \dots, C_k\}$ | Weak equivalence | Direct input to **Resolution** |
| **`Kowalski Form`** | None | $q_1, \dots, q_n \to r_1, \dots, r_m$ (no $\neg$) | Strong equiv. to its clause | Readability; Rules/Facts/Goals |
| **`Horn Clause`** | None | $q_1, \dots, q_n \to r$ ($m \le 1$) | Subset of Kowalski | `GMP` / `Prolog` (Lecture 11) |

### 8.3 Algorithmic Complexity Trade-offs
- **Unification (`MGU`):** $O(n)$ linear time using shared `DAG` representation; naive tree substitution without structure sharing can suffer **exponential** term blowup.
- **CNF Distributivity:** Distributing $\lor$ over $\land$ (equivalence `5`) can cause **exponential growth** in the number of clauses in the worst case.
- **Resolution Search Space:** Unrestricted resolution faces combinatorial explosion, addressed in Lecture 11 via **Linear Resolution** and **SLD-Resolution**.

---

## 9. Exam Survival Guide: Common Pitfalls & SOS Checklist

### 9.1 The 7 Classic Exam Traps
1. **Wrong Quantifier–Connective Pairing:** Never write $\forall X\,(\text{dog}(X) \land \text{mammal}(X))$ or $\exists X\,(\text{dog}(X) \to \text{black}(X))$. Rule: **$\forall$ with $\to$**, **$\exists$ with $\land$**.
2. **Using the 2 Invalid Equivalences (Slide 66):** Never distribute $\forall$ over $\lor$ or $\exists$ over $\land$. Only $\forall$ over $\land$ `(16)` and $\exists$ over $\lor$ `(17)` are valid.
3. **Wrong Skolem Function Arguments:** A Skolem function for $\exists Y$ takes **ONLY** the $\forall$-variables to its **left** in the prefix. In $\forall X \exists Y \forall Z\,(\dots)$, use `sk_funcY(X)`, **NOT** `sk_funcY(X, Z)`!
4. **Skipping Variable Renaming Before Moving Quantifiers:** Equivalences `(10)`–`(13)` require that $X$ is **not free** in $q$. Always rename colliding bound variables (Step 2) before pulling quantifiers to the prefix (Step 4).
5. **Unifying Two Constants / Mis-quantifying "If some... then...":** Two distinct constants (like Skolem `d1` and `jack`) **cannot** unify. Express general rules like *"If some dog bit some cat, then..."* with **$\forall D \forall C$** so $D, C$ stay variables.
6. **Mixing Uppercase/Lowercase Conventions:** Check whether the exam uses Prolog style (`X` = var, `jack` = const) or Russell & Norvig style (`x` = var, `John` = const) and stay 100% consistent.
7. **Forgetting to Distribute $\lor$ over $\land$ for Disjunctive Antecedents:** $(A \lor B) \to C$ becomes $(\neg A \land \neg B) \lor C$, which is **NOT** a single CNF clause yet — distribute `(5)` into **two clauses**: $(\neg A \lor C)$ and $(\neg B \lor C)$.

### 9.2 High-Yield SOS Exam Questions
- **SOS Theory 1:** *Why does simple predicate logic (without quantified variables) have no more inferential power than Propositional Logic?* (Cite the `John` lawyer grounding reduction to $\{L, L \to R, H, H \land R \to B, B \land H \to W\} \vdash W$, Slides 4 & 15.)
- **SOS Theory 2:** *What is weak equivalence in Skolemization, and why is it sufficient for Resolution?* (Not strongly equivalent due to new Skolem symbols, but preserves **unsatisfiability**, guaranteeing completeness of **refutation-based proofs**, Slide 89.)
- **SOS Theory 3:** *State the 4 cases of Kowalski clauses and define Horn clauses.* (Rule $n>0, m>0$; Goal/Query $n>0, m=0$; Fact $n=0, m>0$; Empty clause $\Box$ $n=m=0$; Horn clause: $m \le 1$, Slides 124–125.)
- **SOS Practice Blueprint:** Translate 4–7 NL sentences into FOL $\to$ convert to `Prenex CNF` (citing equivalence numbers 1–17) $\to$ Skolemize $\to$ extract `Clausal Form` / `Kowalski Form` (check Horn) $\to$ build a `Resolution Refutation` proof tree with explicit `MGU` $\theta$ at every step until $\Box$.

---

## 10. Quick-Reference Master Summary Table

| Concept / Mechanism | Formal Definition / Rule | Key Property / Condition |
|---|---|---|
| **Term / Ground Term** | Constant, variable, or $f(t_1, \dots, t_n)$ | Denotes a domain object; **ground** = no variables |
| **Atomic Formula** | $p(t_1, \dots, t_n)$ or $t_1 = t_2$ | Evaluates to $T/F$ over ordered tuples of $D$ |
| **Interpretation ($I$)** | Maps symbols to objects/functions/relations of $D$ | Includes term assignment; determines formula meaning |
| **Closed Formula (Sentence)** | `wff` with zero free variables | Only sentences have a definite truth value under $I$ |
| **`MGU` ($\theta$)** | $\phi_1\theta \equiv \phi_2\theta$ with minimal substitutions | 4 rules + `Occurs Check` + `Standardizing Apart` |
| **`Prenex CNF`** | $Q_1 X_1 \dots Q_k X_k (C_1 \land \dots \land C_m)$ | 5-step algorithm; **strong equivalence** ($\Leftrightarrow$) |
| **`Skolemization`** | $\exists X_i \mapsto c$ (0 $\forall$ left) or $f(X_1, \dots, X_{i-1})$ | Drop $\forall$; **weak equivalence** (unsatisfiability preserved) |
| **`Clausal Form`** | $\{C_1, \dots, C_k\}$ via $\land$-elimination | Direct input to Resolution; implicit local $\forall$ |
| **`Kowalski` & `Horn`** | $q_1, \dots, q_n \to r_1, \dots, r_m$ (Horn: $m \le 1$) | No $\neg$; LHS = $\land$, RHS = $\lor$; 4 clause types |
| **`Resolution` Rule** | $\frac{p_1 \lor \dots \lor p_m \lor \neg q,\;\; q' \lor z_1 \lor \dots \lor z_n}{\theta(p_1 \lor \dots \lor p_m \lor z_1 \lor \dots \lor z_n)}$ | Single refutation-complete rule; derive $\Box$ from $KB \cup \{\neg G\}$ |
