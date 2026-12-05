# Lecture 07 — Constraint Satisfaction Problems (CSP): Exam-Ready "SOS" Core Notes

> **Primary Sources:** `Lectures/lecture_07_constraint_satisfaction_problems_csp.pdf` (Slides 1–92) and `Resources/Notes/07_constraint_satisfaction_problems_csp.md`
> **Exam Scope:** Constraint Programming (CP), CSP formalization, Generate-and-Test, Backtracking (DFS), Forward Checking (FC), Ordering Heuristics (`MRV`, `Degree`, `LCV`), Arc Consistency (`AC-3`) and $O(n^2 d^3)$ proof, $K$-Consistency, Local Search / Repair (`Hill-Climbing`, `Min-Conflicts`), Disjunctive Meta-Constraints, and Constraint Relaxation for `A*` heuristics.

---

## 1. Core Concepts & Formal Definitions

### 1.1 Constraint Programming (CP) & State Representation
Unlike classical search algorithms (`DFS`, `BFS`, `A*`), which treat states as indivisible "black boxes" (`atomic states`), **Constraint Programming (CP)** exposes the internal structure of states via two defining features (Slide 3):
1. **Partial Assignments:** Each state consists of a set of variables where some already have assigned values and others do not yet.
2. **Explicit Constraint Checking:** Solution validity is determined by an explicit set of constraints that must hold simultaneously, allowing solvers to identify conflicting variables and prune large regions of the search space without problem-specific heuristics.

- **Real-World CP Applications (Slide 4):** Assignment problems (worker-to-task), Scheduling / Timetabling (course schedules, auto repair shop), Transportation / Routing (truck assignments), and Industrial Sequencing (ordering tasks/products in a factory mill).
- **Classic "Toy" CP Problems (Slide 8):** `8-Queens`, Map Coloring (Australia), and Cryptarithmetic Puzzles (e.g., $\text{SEND} + \text{MORE} = \text{MONEY}$).

### 1.2 Formal Definition of a CSP and Its Solution (Slides 5–6)
A **Constraint Satisfaction Problem (CSP)** is formally defined as a triple $(V, D, C)$:
1. A finite set of $n$ **variables**: $V = \{V_1, V_2, \dots, V_n\}$.
2. A set of $n$ **domains**: $D = \{D_1, D_2, \dots, D_n\}$, with $V_i \in D_i$ for each $i \in \{1, \dots, n\}$.
3. A set of $m$ **constraints** (relations): $C = \{C_1, C_2, \dots, C_m\}$, where each $C_j(V_{k_1}, \dots, V_{k_r})$ specifies an allowed relation over a subset of variables (e.g., $V_1 < V_2$, $V_2 \ne V_3$).

**Solution Definition:** A **complete assignment** $V_1 = d_1, V_2 = d_2, \dots, V_n = d_n$ that simultaneously satisfies all domain constraints and all problem constraints:
$$\left(d_1 \in D_1 \land d_2 \in D_2 \land \dots \land d_n \in D_n\right) \land \left(C_1 \land C_2 \land \dots \land C_m\right)$$

### 1.3 Problem Types, Constraint Arities & Binarization (Slides 7, 11)
- **By Domain Type:**
  - **Constraint Satisfaction Problems:** Variables take **discrete** values (e.g., $\{R, G, B\}$, $\{1, 2, 3, 4\}$).
  - **Constraint Solving Problems:** Variables take **continuous** values (e.g., real numbers).
- **By Constraint Arity:**
  - **Unary Constraint:** Involves $1$ variable (e.g., $A_1 \ge 0$, $A_1 + 4 \le 7$, $SA \ne \text{Green}$).
  - **Binary Constraint:** Involves $2$ variables (e.g., $WA \ne NT$, $V_B < V_A$, $Q_j \ne Q_i$).
  - **Higher-Order Constraint:** Involves $\ge 3$ variables (e.g., column addition in cryptarithmetic, global all-different).
- **Binarization Theorem (SOS, Slide 11):** Every higher-order constraint can be converted into an equivalent set of **binary constraints** (`binarization`), by introducing an auxiliary (hidden) variable whose domain is the set of valid $k$-tuples and linking it to each original variable via binary projection constraints. Since unary constraints are eliminated upfront by 1-consistency, algorithms like `AC-3` assume binary CSPs without loss of generality.

### 1.4 Constraint Graph & CSP as a Search Problem (Slides 10, 19–20)
- **Constraint Graph:** An abstraction of a binary CSP where **nodes** represent variables and **edges** (or pairs of opposite directed arcs) represent binary constraints. It reveals structural properties such as isolated components (e.g., Tasmania `T` with degree $0$) and bottleneck hubs (e.g., South Australia `SA` with degree $5$).
- **CSP Search Space:**
  - **State:** A partial assignment of values to variables.
  - **Transitions:** Assigning one value from $D_i$ to one unassigned variable $V_i$.
  - **Depth & Size (SOS, Slide 20):** With $n$ variables of domain size $d$, every complete solution lies at exact **depth $n$** — which is why **Depth-First Search (`DFS` / `Backtracking`)** is strongly preferred over `BFS`. The total number of complete assignments is **$O(d^n)$** (exponential in $n$).

### 1.5 Standard Lecture Formulations (Quick Reference)
- **Australia Map Coloring (Slides 9–10):**
  - $V = \{WA, NT, SA, Q, NSW, V, T\}$, $D_i = \{R, G, B\}$.
  - $9$ binary constraints: $WA \ne NT$, $WA \ne SA$, $NT \ne SA$, $NT \ne Q$, $SA \ne Q$, $SA \ne NSW$, $SA \ne V$, $Q \ne NSW$, $NSW \ne V$. (`T` has degree $0$; `SA` has degree $5$.)
- **Industrial Mill Sequencing (Slides 12–16, 55–59):**
  - $V_A, V_B, V_C, V_D \in \{1, 2, 3, 4\}$ (in Slides 56–60 denoted $V_A, V_B, V_\Gamma, V_\Delta$).
  - All-different ($C_1$–$C_6$): $V_i \ne V_j$ for all $i \ne j$.
  - Ordering ($C_7$–$C_9$): $V_A > V_D$ ($C_7$), $V_C < V_B$ ($C_8$), $V_B < V_A$ ($C_9$).
  - Exactly **$3$ valid solutions** out of $4^4 = 256$: $(4,2,1,3)$ [order $C,B,D,A$], $(4,3,1,2)$ [order $C,D,B,A$], and $(4,3,2,1)$ [order $D,C,B,A$].
- **8-Queens as a CSP (Slides 66–67):**
  - Variables: $Q_1, \dots, Q_8$ (one per column, inherently enforcing distinct columns); domains $D_j = \{1, \dots, 8\}$ (row index).
  - Different rows: $\forall i \ne j,\ Q_j \ne Q_i$.
  - Different diagonals: $Q_j \ne Q_{j+n} + n$ and $Q_j \ne Q_{j+n} - n$ for **$n \ge 1$** and $j + n \le 8$ (equivalently $\forall i \ne j,\ |Q_i - Q_j| \ne |i - j|$).

---

## 2. Systematic Search, Forward Checking & Ordering Heuristics

### 2.1 Generate-and-Test (Slides 17–18, 39–40)
Separates solving into a **Generator** (produces candidate complete assignments) and a **Tester** (rejects any assignment violating a constraint).
- **Naive Generator (Mill):** Enumerates $(1,1,1,1), \dots, (4,4,4,4)$ $\implies$ **$4^4 = 256$** candidates.
- **Informed Generator:** Embeds simple domain knowledge directly into generation — e.g., $V_A = 4$ cuts candidates from $256$ to **$4^3 = 64$**; enforcing distinct values (permutations) cuts them to $4! = 24$ (or $3! = 6$ with $V_A = 4$).
- **Limitation:** Simple to implement, but remains exponential and generally inefficient on large CSPs.

### 2.2 Backtracking Search (`DFS`) (Slides 21–27)
The foundational systematic CSP solver: a **Depth-First Search (`DFS`)** assigning **one variable per level**, checking immediate consistency against already-assigned variables, and chronologically **backtracking** to the most recent assignment upon hitting a dead-end.

```text
function BACKTRACKING-SEARCH(csp) returns a solution, or failure
    return RECURSIVE-BACKTRACKING({}, csp)

function RECURSIVE-BACKTRACKING(assignment, csp) returns a solution, or failure
    if assignment is complete then return assignment
    var <- SELECT-UNASSIGNED-VARIABLE(Variables[csp], assignment, csp)
    for each value in ORDER-DOMAIN-VALUES(var, assignment, csp) do
        if value is consistent with assignment according to Constraints[csp] then
            add { var = value } to assignment
            result <- RECURSIVE-BACKTRACKING(assignment, csp)
            if result != failure then return result
            remove { var = value } from assignment
    return failure
```

### 2.3 Forward Checking (`FC`) (Slides 29–34)
Enhances `Backtracking` by maintaining dynamic legal domains for unassigned variables:
- **Mechanism:** Whenever $X = v$ is assigned, inspect every unassigned variable $Y$ connected to $X$ by a constraint and **delete** all values from $D_Y$ inconsistent with $X = v$.
- **Early Failure Detection:** If any $D_Y$ becomes empty ($D_Y = \emptyset$), backtrack immediately.
- **Critical Limitation (SOS, Slides 30–34):** Information flows **one-way only** — strictly from *assigned* variables to *unassigned* variables. `FC` propagates **zero information between unassigned variables**, so it fails to detect hidden conflicts such as $NT = \{B\}$ and $SA = \{B\}$ (with $NT \ne SA$) after assigning $WA = R, Q = G$.

### 2.4 Ordering Heuristics: `MRV`, `Degree Heuristic`, `LCV` (Slides 28, 35–38)

| Heuristic | Applies To | Rule / Formula | Philosophy & Rationale | Australia Example |
|---|---|---|---|---|
| **`MRV`** *(Minimum Remaining Values)* | Variable selection (`SELECT-UNASSIGNED-VARIABLE`) | $V^* = \arg\min_{V_i \text{ unassigned}} \lvert D_i \rvert$ | **Fail-fast:** Every variable must eventually be assigned, so test the most constrained variable first to trigger dead-ends and prune high in the tree. | After $WA=R, NT=G$: $SA\in\{B\}$ (1), $Q\in\{R,B\}$ (2), others (3) $\implies$ pick **`SA`**. |
| **`Degree Heuristic`** | Variable tie-breaker when `MRV` ties | $V^* = \arg\max \deg_{\text{unassigned}}(V_i)$ | **Fail-fast tie-breaker:** Pick the variable involved in the most constraints with **other unassigned variables** to shrink the future branching factor fastest. | Initially all $\lvert D_i \rvert = 3$. $\deg(SA)=5$ is max $\implies$ pick **`SA`** first. |
| **`LCV`** *(Least Constraining Value)* | Value ordering (`ORDER-DOMAIN-VALUES`) | Pick $v \in D_V$ eliminating the fewest values from unassigned neighbors | **Succeed-fast (flexibility):** Only *one* valid solution is needed, so keep maximum options open for remaining variables. *(No benefit if all solutions are required.)* | After $WA=R, NT=G$, for $Q\in\{R,B\}$: $Q=R$ removes 1 value ($NSW$), $Q=B$ removes 2 ($NSW$ and $SA \to \emptyset$) $\implies$ pick **`Q = R`**. |

---

## 3. Constraint Propagation, `AC-3` & Consistency Hierarchy

### 3.1 Consistency Hierarchy: $1$-, $2$-, $3$-, $K$-Consistency & Strong $K$-Consistency (Slides 49, 62, 65, 71)
1. **1-Consistency (`Node Consistency`):** Every value in $D_i$ satisfies all **unary** constraints on $V_i$ (and $D_i \ne \emptyset$). Completely eliminates unary constraints before search.
2. **2-Consistency (`Arc Consistency`):** A directed arc $X \to Y$ (tail $X$, head $Y$) is **arc-consistent** iff:
   $$\forall x \in D_X,\quad \exists y \in D_Y \quad \text{such that } (x, y) \text{ satisfies } C(X, Y)$$
   A graph is 2-consistent iff every directed arc is consistent.
   - **Asymmetry (SOS, Slide 54):** Consistency of $X \to Y$ does **not** imply consistency of $Y \to X$. For $D_{SA} = \{B\}$ and $D_{NSW} = \{R, B\}$ under $\ne$: $SA \to NSW$ is **consistent** ($B \ne R$), whereas $NSW \to SA$ is **inconsistent** ($NSW=B$ has no support in $D_{SA}$) and requires deleting $B$ from $D_{NSW}$.
3. **3-Consistency (`Path Consistency`):** Any consistent assignment to any $2$ variables can be extended to a valid value for any $3$rd variable.
4. **$K$-Consistency:** For every subset of $K - 1$ variables with any consistent assignment, there exists a valid value in the domain of any $K$-th variable satisfying all constraints among the $K$ variables.
5. **Strong $K$-Consistency (SOS, Slide 65):** A graph is **strongly $K$-consistent** iff it is $L$-consistent **for every $L \le K$** (i.e., $1$-, $2$-, $\dots$, $K$-consistent simultaneously).

> **Backtrack-Free Theorem (Slide 65):** If a constraint graph with $N$ nodes is **strongly $N$-consistent**, all invalid values have been removed and a solution can be constructed **without any search or backtracking** (assign $V_1, V_2, \dots, V_N$ sequentially).
> **Practical Trade-off (Slide 71):** Enforcing $K$-consistency incurs **exponential cost in $K$** ($O(n^K d^K)$). In practice, **2-consistency (`AC-3`)** is paired with search (`MAC` — Maintaining Arc Consistency).

### 3.2 The `AC-3` Algorithm (Slides 61–63)
**5-Step Procedure (Slide 61):** Let $Q$ be a queue initially containing all directed arcs $(i, j)$ of the binary CSP.
1. Repeat Steps 2–5 while $Q$ is non-empty.
2. Remove an arc $(i, j)$ from $Q$.
3. For each $d_i \in D_i$, check whether there exists at least one $d_j \in D_j$ satisfying $C(V_i, V_j)$.
4. If no such $d_j$ exists, remove $d_i$ from $D_i$. If $D_i = \emptyset$, **terminate with failure**.
5. If $D_i$ was reduced, add to $Q$ all **incoming arcs $(k, i)$** corresponding to constraints $C(V_k, V_i)$ for $k \ne i$.

```text
function AC-3(csp) returns the CSP, possibly with reduced domains
    local variables: queue, initially all directed arcs (X_i, X_j) in csp

    while queue is not empty do
        (X_i, X_j) <- REMOVE-FIRST(queue)
        if RM-INCONSISTENT-VALUES(X_i, X_j) then
            if DOMAIN[X_i] is empty then return failure
            for each X_k in NEIGHBORS[X_i] do   // all k != i (or k != j for binary)
                add (X_k, X_i) to queue

function RM-INCONSISTENT-VALUES(X_i, X_j) returns true iff a value is removed
    removed <- false
    for each x in DOMAIN[X_i] do
        if no value y in DOMAIN[X_j] allows (x, y) to satisfy constraint(X_i, X_j) then
            delete x from DOMAIN[X_i]
            removed <- true
    return removed
```

### 3.3 Complexity Proof of `AC-3`: $O(n^2 d^3)$ (SOS, Slide 63)
Let $n = |V|$ be the number of variables and $d = \max_i |D_i|$ be the maximum domain size:
1. **Number of directed arcs ($e$):** At most $\binom{n}{2}$ undirected edges $\implies e \le 2 \cdot \frac{n(n-1)}{2} = n(n-1) = O(n^2)$ directed arcs.
2. **Maximum re-insertions per arc:** A specific arc $(X_k, X_i)$ enters $Q$ initially once and is re-enqueued **only** when at least one value is deleted from $D_{X_i}$. Since $|D_{X_i}| \le d$, $D_{X_i}$ can shrink at most $d$ times $\implies$ each arc is processed at most **$O(d)$** times.
3. **Cost per arc revision (`RM-INCONSISTENT-VALUES`):** Nested loop over $x \in D_{X_i}$ (at most $d$) and $y \in D_{X_j}$ (at most $d$) $\implies$ **$O(d^2)$** per call.

Multiplying the three bounds:
$$T_{\text{AC-3}} = O(e) \times O(d) \times O(d^2) = O(e d^3) = O(n^2 d^3)$$

### 3.4 Three Outcomes of `AC-3` & Domain Splitting (Slides 47, 62, 64, 77)
Upon termination of `AC-3`, exactly one of three cases holds (Slide 64):
1. **Every variable has $|D_i| = 1$:** A **unique solution** exists and has been found.
2. **At least one variable has $D_i = \emptyset$:** **No solution exists**.
3. **Some variables have $|D_i| > 1$ (and none empty):** Either unisolated solutions exist **or no solution exists** (2-consistency does not guarantee a global solution).

Therefore, `AC-3` **must be combined with search** (re-running consistency after each assignment, guided by the *first-fail principle*). When all arcs are initially 2-consistent — as in **`5-Queens` (Slide 77)** where `AC-3` deletes nothing — **Domain Splitting** (e.g., restricting $A$ to $\{1\}$ vs $\{2,3,4,5\}$) triggers incoming arcs (`B->A`, `C->A`, `D->A`, `E->A`) so `AC-3` can propagate deletions.

---

## 4. Local Search & Iterative Repair Algorithms

Unlike systematic search (which builds partial assignments), **Iterative Improvement / Repair Algorithms** (Slides 40–45, 72–76) start from a **complete (typically random) assignment** that may violate constraints and iteratively modify variable values to reduce conflicts.

### 4.1 Hill-Climbing for Repair (Slide 42)
1. Assign random values from $D_i$ to all variables.
2. If no constraints are violated, return the solution.
3. Evaluate **every** alternative value for **every** variable ($n(d - 1)$ neighbors):
   - If a value strictly reduces the number of violated constraints, apply it and go to Step 2.
   - Otherwise (**local minimum**), return to Step 1 (random restart).
- **Drawbacks:** Inspects a huge neighborhood ($O(nd)$) before each single move, and can get trapped in local minima.

### 4.2 Min-Conflicts Heuristic (Slides 44–45, 73–76)
Fixes Hill-Climbing's per-step cost by examining only **one** randomly chosen conflicted variable ($O(d)$ candidates per step):
- **Tie-breaking rule (Slide 44):** Pick a value that strictly reduces conflicts; if none exists, pick a **new** value maintaining the **same** conflict count (plateau / sideways move); if none exists, keep the old value.

```text
function MIN-CONFLICTS(csp, max_steps) returns a solution or failure
    current <- an initial complete assignment for csp
    for i = 1 to max_steps do
        if current is a solution for csp then return current
        var <- a randomly chosen, conflicted variable from VARIABLES[csp]
        value <- the value v for var that minimizes CONFLICTS(var, v, current, csp)
        set var = value in current
    return failure
```
- **Properties:** $O(d)$ time per step, $O(n)$ memory, dramatically fast in practice (solves huge $N$-Queens instances in nearly constant steps), but **incomplete** (may get stuck in local minima or exceed `max_steps`).

---

## 5. Advanced Constraint Techniques (SOS Exam Topics)

### 5.1 Disjunctive Meta-Constraints in Scheduling (Slides 78–85)
When two tasks $T_i$ (duration $d_i$) and $T_j$ (duration $d_j$) share a single resource (e.g., the same mechanic, electrician, or car) and cannot overlap in time, the constraint is expressed as a **reified disjunctive meta-constraint** (Slide 82):
$$(T_i + d_i \le T_j \;\lor\; T_j + d_j \le T_i) = 1$$
- **Propagation Mechanism:**
  - If current domain bounds make one branch impossible (value $0$, e.g., $\min(T_i) + d_i > \max(T_j)$), the other branch ($T_j + d_j \le T_i$) is **forced to hold** and prunes the domains of $T_i, T_j$.
  - If both branches become impossible ($0 \lor 0 = 0 \ne 1$), failure is detected immediately.

### 5.2 Constraint Relaxation (`Relaxed Problems`) for `A*` Heuristics (Slides 86–91)
Given a state-space search problem $P$ with constraints $C$, removing one or more constraints yields a **relaxed problem** $P'$ ($C' \subset C$). Defining $h(s) = C_{P'}^*(s)$ (the exact optimal cost in $P'$) guarantees five exam-critical properties:
1. **Admissibility (Slides 90–91 c):** $h(s) = C_{P'}^*(s) \le C_P^*(s)$ for all $s$, because every valid solution in $P$ remains valid in $P'$, so the optimal cost with fewer constraints can never exceed the true optimal cost.
2. **Optimality of `A*` (Slides 90–91 d):** Because $h$ is admissible, `A*` is guaranteed to find the optimal solution first (tree search).
3. **Consistency & Closed Set (Slides 90–91 e):** Whenever every transition cost is strictly positive ($c(n,a,n') > 0$), a relaxed-problem heuristic is automatically **consistent** ($h(n) \le c(n,a,n') + h(n')$). Consistency guarantees that **`A*` remains optimal even when using a Closed Set** (graph search, never needing to reopen closed nodes).
4. **Dominance (Slide 87):** Between two admissible heuristics $h_1, h_2$, $h_1$ **dominates** $h_2$ iff $\forall s,\ h_2(s) \le h_1(s) \le C_P^*(s)$. Removing fewer/weaker constraints yields a tighter (dominant) heuristic that expands fewer or equal nodes.
5. **Completeness of `A*` (Slides 90–91 f):** If the branching factor $b$ is finite (no state has infinitely many children) and every transition cost is strictly positive ($c > 0$), `A*` is **complete** (guaranteed to find a solution if one exists).

---

## 6. Comparative Analysis & Complexity Cheat Sheet

Let $n$ = number of variables, $d = \max_i |D_i|$, $m$ = number of constraints, $e \le n(n-1)$ = directed arcs.

| Method / Algorithm | Assignments | Complete? | Worst-Case Time | Space | Dead-End Detection | Key Trade-offs |
|---|---|---|---|---|---|---|
| **Generate & Test (Naive)** | Complete | Yes (finite $D$) | $O(d^n \cdot m)$ | $O(n)$ | End only | Trivial to code; impractical ($256$ in Mill). |
| **Generate & Test (Informed)** | Complete | Yes | Reduced (e.g., $O(d^{n-1})$ / $O(n!)$) | $O(n)$ | Embedded simple rules | Cuts candidates ($256 \to 64$), still exponential. |
| **`Backtracking` (`DFS`)** | Partial | Yes | $O(d^n)$ | $O(n)$ | On variable assignment | Linear memory, systematic; late conflict detection. |
| **`Backtracking + FC`** | Partial | Yes | $O(d^n)$ (much smaller in practice) | $O(nd)$ | Assigned $\to$ unassigned | Cheap per step ($O(nd)$); misses unassigned-to-unassigned conflicts. |
| **`BT + FC + MRV/Deg/LCV`** | Partial | Yes | $O(d^n)$ (heavy pruning) | $O(nd)$ | Early fail-fast pruning | Best general domain-independent ordering strategy. |
| **`AC-3`** *(preprocessing)* | Domains | Not standalone | **$O(n^2 d^3)$** ($O(ed^3)$) | $O(e + nd)$ | Also unassigned $\leftrightarrow$ unassigned | Catches dead-ends early; must pair with search (`MAC`). |
| **Strong $K$-Consistency** | Domains / tuples | For $K=N$: no search | Exponential in $K$ ($O(n^K d^K)$) | Exp. in $K$ | Exact for $K$-subsets | Impractical for large $K$; $K=2$ used in practice. |
| **Hill-Climbing (Repair)** | Complete | **No** (local min) | $O(nd)$ / step | $O(n)$ | Counts violations | Expensive neighborhood per step; needs restarts. |
| **`Min-Conflicts`** | Complete | **No** (local min) | $O(d)$ / step (up to `max_steps`) | $O(n)$ | 1 conflicted variable | Minimal memory; ultra-fast on `N-Queens`, incomplete. |

**Key Trade-offs to Remember:**
- **`FC` vs `AC-3`/`MAC`:** `FC` costs $O(nd)$ per assignment and stops at immediate neighbors of assigned variables; `AC-3` propagates deletions transitively across unassigned variables at $O(ed^3)$ worst-case cost.
- **Tree-Structured CSPs (Note):** If the constraint graph is a tree (acyclic), directional arc consistency solves the CSP **without backtracking** in polynomial time **$O(nd^2)$**.

---

## 7. Key Worked Examples (Exam Blueprints)

### Example 1: Industrial Mill — `AC-3` Queue Trace & Consistency Search Tree (Slides 12–16, 55–60)
**Setup:** $V_A, V_B, V_\Gamma, V_\Delta \in \{1,2,3,4\}$ ($4^4 = 256$ combinations); all-different ($C_1$–$C_6$); ordering constraints $V_A > V_\Delta$ ($C_7$), $V_\Gamma < V_B$ ($C_8$), $V_B < V_A$ ($C_9$).

**Step 1 — `AC-3` on the $6$ directed ordering arcs** ($Q_0 = [(V_B,V_A), (V_A,V_B), (V_\Gamma,V_B), (V_B,V_\Gamma), (V_\Delta,V_A), (V_A,V_\Delta)]$):

| Step | Popped Arc | Constraint | Tail Deletion | Updated Domains ($D_A, D_B, D_\Gamma, D_\Delta$) | Re-enqueued Arcs |
|---|---|---|---|---|---|
| 1 | $(V_B, V_A)$ | $V_B < V_A$ ($C_9$) | Remove $4$ from $D_B$ | $\{1,2,3,4\},\ \mathbf{\{1,2,3\}},\ \{1,2,3,4\},\ \{1,2,3,4\}$ | $(V_A,V_B), (V_\Gamma,V_B)$ *(in $Q$)* |
| 2 | $(V_A, V_B)$ | $V_A > V_B$ ($C_9$) | Remove $1$ from $D_A$ | $\mathbf{\{2,3,4\}},\ \{1,2,3\},\ \{1,2,3,4\},\ \{1,2,3,4\}$ | $(V_B,V_A), (V_\Delta,V_A)$ |
| 3 | $(V_\Gamma, V_B)$ | $V_\Gamma < V_B$ ($C_8$) | Remove $3, 4$ from $D_\Gamma$ | $\{2,3,4\},\ \{1,2,3\},\ \mathbf{\{1,2\}},\ \{1,2,3,4\}$ | $(V_B,V_\Gamma)$ *(in $Q$)* |
| 4 | $(V_B, V_\Gamma)$ | $V_B > V_\Gamma$ ($C_8$) | Remove $1$ from $D_B$ | $\{2,3,4\},\ \mathbf{\{2,3\}},\ \{1,2\},\ \{1,2,3,4\}$ | **$(V_A,V_B)$**, $(V_\Gamma,V_B)$ |
| 5 | $(V_\Delta, V_A)$ | $V_\Delta < V_A$ ($C_7$) | Remove $4$ from $D_\Delta$ | $\{2,3,4\},\ \{2,3\},\ \{1,2\},\ \mathbf{\{1,2,3\}}$ | $(V_A,V_\Delta)$ *(in $Q$)* |
| 6–7 | $(V_A,V_\Delta), (V_B,V_A)$ | $C_7, C_9$ | None | Unchanged | None |
| 8 | **$(V_A, V_B)$** | $V_A > V_B$ ($C_9$) | Re-checked! Remove $2$ from $D_A$ | $\mathbf{\{3,4\}},\ \{2,3\},\ \{1,2\},\ \{1,2,3\}$ | $(V_B,V_A), (V_\Delta,V_A)$ |
| 9 | Remaining arcs | $C_8, C_9, C_7$ | None ($Q = \emptyset$) | **$D_A=\{3,4\}, D_B=\{2,3\}, D_\Gamma=\{1,2\}, D_\Delta=\{1,2,3\}$** | Halt |

- **Space Reduction:** $256 \to 2 \times 2 \times 2 \times 3 = \mathbf{24}$ combinations ($90.625\%$ reduction).

**Step 2 — Search Tree with Consistency Checking (Slide 60):** Branch on $V_A \in \{3, 4\}$:
- **$V_A = 3$:** $V_B < 3 \implies V_B = 2$; $V_\Gamma < 2 \implies V_\Gamma = 1$; then $V_\Delta < 3$ deletes $3$, $V_\Delta \ne 2$ deletes $2$, $V_\Delta \ne 1$ deletes $1 \implies D_\Delta = \emptyset \implies$ **Failure (Backtrack)**.
- **$V_A = 4$:** Branch on $V_B \in \{2, 3\}$:
  - $V_B = 2 \implies V_\Gamma = 1 \implies V_\Delta = 3 \implies$ **Solution 1:** $(4,2,1,3)$ [Order: $\Gamma, B, \Delta, A$].
  - $V_B = 3 \implies D_\Delta = \{1,2\}$; branch on $V_\Gamma \in \{1, 2\}$:
    - $V_\Gamma = 1 \implies V_\Delta = 2 \implies$ **Solution 2:** $(4,3,1,2)$ [Order: $\Gamma, \Delta, B, A$].
    - $V_\Gamma = 2 \implies V_\Delta = 1 \implies$ **Solution 3:** $(4,3,2,1)$ [Order: $\Delta, \Gamma, B, A$].

---

### Example 2: Australia Map Coloring — `FC` vs `AC-3` & Full Heuristic Trace (Slides 30–38, 50–54)

**Part A — Why `AC-3` Beats `Forward Checking` (SOS):**
Starting from initial domains $\{R, G, B\}$:
1. Assign **$WA = R$** $\xrightarrow{\text{FC}}$ $NT = \{G,B\},\ SA = \{G,B\}$.
2. Assign **$Q = G$** $\xrightarrow{\text{FC}}$ $NT = \{B\},\ NSW = \{R,B\},\ SA = \{B\}$.
   - **Hidden dead-end:** $NT = \{B\}$ and $SA = \{B\}$ violate $NT \ne SA$, **but `FC` does not notice it!** `FC` only fails at Step 3 after assigning **$V = B$**, which empties $D_{SA} = \emptyset$.
- **With `AC-3` immediately after $WA = R, Q = G$:**
  1. $(SA, NSW)$: $SA=B$ has support $NSW=R$ $\to$ consistent.
  2. $(NSW, SA)$: $NSW=B$ has no support in $SA=\{B\}$ $\to$ delete $B$, so $D_{NSW} = \{R\}$ (re-enqueue incoming arcs to $NSW$).
  3. $(V, NSW)$: $V=R$ has no support in $NSW=\{R\}$ $\to$ delete $R$, so $D_V = \{G, B\}$.
  4. $(SA, NT)$: $SA=B$ has no support in $NT=\{B\}$ $\to$ delete $B$, so **$D_{SA} = \emptyset \implies$ Immediate Failure!**

**Part B — Zero-Backtrack Trace with `BT + FC + MRV + Degree + LCV`** *(tie-break: alphabetical variable, color order $R,G,B$)*:
1. All $|D|=3$; max $\deg_{\text{unassigned}} \implies$ **`SA = R`** $\to$ $WA,NT,Q,NSW,V \in \{G,B\}$.
2. All 5 have $|D|=2$; max $\deg_{\text{unassigned}}=2$ for `NT, Q, NSW` $\to$ **`NSW = G`** $\to$ $Q=\{B\}, V=\{B\}$.
3. Min $|D|=1$: `Q` ($\deg_{\text{unassigned}}=1$ with `NT`) vs `V` ($\deg=0$) $\to$ **`Q = B`** $\to$ $NT=\{G\}$.
4. Min $|D|=1$: `NT` ($\deg_{\text{unassigned}}=1$ with `WA`) vs `V` ($\deg=0$) $\to$ **`NT = G`** $\to$ $WA=\{B\}$.
5. Remaining singletons $\to$ **`V = B`**, **`WA = B`**, then isolated **`T = R`**.
- **Valid Solution (0 backtracks):** $(WA=B, NT=G, Q=B, NSW=G, V=B, SA=R, T=R)$.

---

### Example 3: Auto Repair Shop — Meta-Constraints & Propagation (Slides 78–85)
**Setup:** 1 Electrician, 1 Mechanic, deadline `12:00`. Time encoded in 30-min slots: `8:30` $\to 0$, `9:00` $\to 1$, `9:30` $\to 2$, `10:00` $\to 3$, `10:30` $\to 4$, `11:00` $\to 5$, `11:30` $\to 6$, `12:00` $\to 7$.
- **Car $A$** (arrives `8:30` = $0$): Electrical $A_1$ ($120\text{ min} = 4$), Mechanical $A_2$ ($60\text{ min} = 2$).
- **Car $B$** (arrives `9:00` = $1$): Electrical $B_1$ ($30\text{ min} = 1$), Mechanical $B_2$ ($90\text{ min} = 3$).
- **Car $\Gamma$** (arrives `9:30` = $2$): Electrical $\Gamma_1$ ($30\text{ min} = 1$), Mechanical $\Gamma_2$ ($60\text{ min} = 2$).

**Step 1 — Unary Constraints (1-Consistency):**
- Arrival: $A_1, A_2 \ge 0$; $B_1, B_2 \ge 1$; $\Gamma_1, \Gamma_2 \ge 2$.
- Deadline ($\le 7$): $A_1+4\le 7 \Rightarrow A_1\le 3$; $A_2+2\le 7 \Rightarrow A_2\le 5$; $B_1+1\le 7 \Rightarrow B_1\le 6$; $B_2+3\le 7 \Rightarrow B_2\le 4$; $\Gamma_1+1\le 7 \Rightarrow \Gamma_1\le 6$; $\Gamma_2+2\le 7 \Rightarrow \Gamma_2\le 5$.
- **Initial Domains:** $A_1\in[0..3],\ A_2\in[0..5],\ B_1\in[1..6],\ B_2\in[1..4],\ \Gamma_1\in[2..6],\ \Gamma_2\in[2..5]$.

**Step 2 — The 9 Disjunctive Meta-Constraints:**
- *Per car (3):* $(M_1)\ A_1+4\le A_2 \lor A_2+2\le A_1$; $(M_2)\ B_1+1\le B_2 \lor B_2+3\le B_1$; $(M_3)\ \Gamma_1+1\le \Gamma_2 \lor \Gamma_2+2\le \Gamma_1$.
- *Electrician (3):* $(M_4)\ A_1+4\le B_1 \lor B_1+1\le A_1$; $(M_5)\ A_1+4\le \Gamma_1 \lor \Gamma_1+1\le A_1$; $(M_6)\ B_1+1\le \Gamma_1 \lor \Gamma_1+1\le B_1$.
- *Mechanic (3):* $(M_7)\ A_2+2\le B_2 \lor B_2+3\le A_2$; $(M_8)\ A_2+2\le \Gamma_2 \lor \Gamma_2+2\le A_2$; $(M_9)\ B_2+3\le \Gamma_2 \lor \Gamma_2+2\le B_2$.

**Step 3 — Propagation Trace:**
1. **Assign $A_2 = 0$ (Slide 84):**
   - $(M_1)$: $\cancel{A_1+4\le 0} \lor 2\le A_1 \implies A_1\in[2..3]$.
   - $(M_7)$: $2\le B_2 \lor \cancel{B_2+3\le 0} \implies B_2\in[2..4]$.
   - $(M_8)$: $2\le \Gamma_2 \lor \cancel{\Gamma_2+2\le 0} \implies \Gamma_2\in[2..5]$.
2. **Assign $A_1 = 2$ (Slide 85):**
   - $(M_4)$: $6\le B_1 \lor B_1\le 1$ (both endpoints still feasible in $[1..6] \implies$ no bound pruning yet).
   - $(M_5)$: $6\le \Gamma_1 \lor \cancel{\Gamma_1+1\le 2} \implies \Gamma_1 \ge 6 \implies$ **$\Gamma_1 = 6$**.
   - Propagate $\Gamma_1 = 6$: $(M_3) \implies \cancel{7\le \Gamma_2} \lor \Gamma_2+2\le 6 \implies \Gamma_2\in[2..4]$; $(M_6) \implies B_1+1\le 6 \lor \cancel{7\le B_1} \implies B_1\in[1..5]$.
3. **Final Propagation (Completing Slide 85 without further search):**
   - Re-check $(M_4)$ with $B_1\in[1..5]$: $\cancel{6\le B_1} \lor B_1\le 1 \implies$ **$B_1 = 1$**.
   - Check $(M_9)$ with $B_2, \Gamma_2 \in [2..4]$: since $\min(B_2)+3 = 5 > 4 = \max(\Gamma_2)$, first branch is impossible $\implies \Gamma_2 + 2 \le B_2$. With $\Gamma_2 \ge 2 \Rightarrow B_2 \ge 4 \Rightarrow$ **$B_2 = 4$**, and then $\Gamma_2 \le 2 \Rightarrow$ **$\Gamma_2 = 2$**.

**Unique Solution:** $A_1=2$ (`9:30–11:30`), $A_2=0$ (`8:30–9:30`), $B_1=1$ (`9:00–9:30`), $B_2=4$ (`10:30–12:00`), $\Gamma_1=6$ (`11:30–12:00`), $\Gamma_2=2$ (`9:30–10:30`).
```text
Time:        8:30   9:00   9:30  10:00  10:30  11:00  11:30  12:00
Slots:        0      1      2      3      4      5      6      7
Electrician:  .     [=B1==][========== A1 ==========]   [=Γ1==]
Mechanic:    [==== A2 ====][==== Γ2 =====][======= B2 ========]
```

---

### Example 4: Missionaries & Cannibals — Constraint Relaxation & `A*` (SOS, Slides 86–91)
**Setup:** 3 Cannibals (`C`), 3 Missionaries (`M`) on left bank; boat capacity $\le 2$, $\ge 1$ person to move; never $C > M$ on any bank (when $M > 0$); cost = number of crossings; $n$ = total people on the left bank.

- **(a) Two Admissible Heuristics & Dominance Proof (Slide 87):**
  - **$h_1(s)$ — Relax the $C \le M$ safety constraint** (keep boat capacity $\le 2$ and $\ge 1$ passenger):
    - *Boat left, $n > 1$:* Each 2-crossing round trip ($2$ right, $1$ back) moves $+1$ person net; after $n-2$ cycles ($2(n-2)$ trips), the last $2$ cross in $1$ trip $\implies$ **$h_1(s) = 2(n - 1) - 1 = 2n - 3$**.
    - *Boat left, $n = 1$:* **$h_1(s) = 1$**. *(Goal $n = 0$: $h_1 = 0$.)*
    - *Boat right ($n \ge 1$):* $1$ person returns boat left ($1$ trip, leaving $n+1$ on left), then $2((n+1)-1)-1 = 2n-1$ trips $\implies$ **$h_1(s) = 2n$**.
  - **$h_2(s)$ — Also relax boat capacity** (unlimited capacity, still $\ge 1$ passenger):
    - *Boat left ($n \ge 1$):* **$h_2(s) = 1$** (all $n$ cross at once).
    - *Boat right ($n \ge 1$):* **$h_2(s) = 2$** (1 returns boat, all cross together). *(Goal $n = 0$: $h_2 = 0$.)*
  - **Dominance:** For $n=0$: $0\le 0$; boat left $n=1$: $1\le 1$; boat left $n\ge 2$: $1 < 3 \le 2n-3$; boat right $n\ge 1$: $2 \le 2n$. Thus $\forall s,\ h_2(s) \le h_1(s) \le C^*(s) \implies$ **$h_1$ dominates $h_2$**.

- **(b) First Two `A*` Expansions with $h_1$ (Slides 88–89):**
  - **1st Expansion — Root** `3C, 3M, b || 0C, 0M` ($n=6$, left): $g=0,\ h_1=2(6-1)-1=9,\ f=9$.
  - **Valid Children** ($g=1$, right $\Rightarrow h_1=2n$):
    - `2C, 3M || 1C, 0M, b` ($n=5$): $h_1=10,\ f=11$.
    - **`1C, 3M || 2C, 0M, b`** ($n=4$): $h_1=8,\ f=9$ $\leftarrow$ **selected for 2nd expansion**.
    - `2C, 2M || 1C, 1M, b` ($n=4$): $h_1=8,\ f=9$.
    - *(Exam Warning on Slide 89: `3C, 2M || 0C, 1M, b` [$f=11$] and `3C, 1M || 0C, 2M, b` [$f=9$] appear in the slide figure but are **illegal** in the original problem because $C > M$ on the left bank!)*
  - **2nd Expansion — `1C, 3M || 2C, 0M, b`** ($g=1, f=9$); children ($g=2$, left):
    - **`2C, 3M, b || 1C, 0M`** ($n=5$): $h_1=2(5-1)-1=7,\ f=9$ $\leftarrow$ **next expansion** (min $f=9$, smaller $h_1=7$).
    - `3C, 3M, b || 0C, 0M` ($n=6$): $h_1=9,\ f=11$ (loop to root; skipped with Closed Set).

- **(c)–(f) Model Theory Answers (Slide 91):**
  - **(c) Why admissible?** They give the exact optimal cost when some constraints of the original problem are ignored, so they never overestimate $C^*(s)$.
  - **(d) Optimal with either $h_1$ or $h_2$?** **Yes**, because `A*` is optimal whenever an admissible heuristic is used ($h_1$ only improves efficiency).
  - **(e) Benefit of consistency with a Closed Set?** With consistent $h$, `A*` **remains optimal even when using a Closed Set**.
  - **(f) Can `A*` fail to find an existing solution if $c > 0$ and $b < \infty$?** **No**, because `A*` is **complete** when branching factor $b$ is finite and all step costs are strictly positive ($c > 0$).

---

### Example 5: `Min-Conflicts` on `8-Queens` (Slide 76) & $K$-Consistency on $K_4$
- **Part A — `Min-Conflicts` (2 Steps to Solution):**
  - Initial state `(col 1..8 -> row)`: $(Q_1,\dots,Q_8) = (2, 5, 7, 4, 1, 3, 6, 8)$.
  - **Step 1 (pick conflicted $Q_8$):** Conflict counts for rows $r=1..8$ in column $8$ are `[2, 2, 1, 2, 3, 1, 2, 1]`. Moving $Q_8: 8 \to \mathbf{3}$ (plateau move, $1$ conflict, Slide 44 rule) gives $(2, 5, 7, 4, 1, 3, 6, 3)$.
  - **Step 2 (pick conflicted $Q_6$):** Conflict counts for rows $r=1..8$ in column $6$ are `[3, 3, 1, 2, 3, 2, 3, 0]`. Unique minimum is $r = \mathbf{8}$ ($0$ conflicts). Moving $Q_6: 3 \to 8$ yields valid solution **`(2, 5, 7, 4, 1, 8, 6, 3)`** in just **2 steps** (all rows, $Q_j - j$, and $Q_j + j$ distinct).
- **Part B — 3-Coloring a Complete Graph $K_4$ ($D_i = \{R, G, B\}$):**
  - **1-consistent?** Yes (no unary constraints, non-empty domains).
  - **2-consistent (`AC-3`)?** Yes (for any color of $V_i$, $2$ other colors exist for $V_j$ $\implies$ **`AC-3` deletes nothing**).
  - **3-consistent (Path)?** Yes (for any $2$ differently colored nodes, a $3$rd color remains for any $3$rd node).
  - **4-consistent?** **No** ($3$ nodes exhaust $\{R, G, B\}$, leaving no color for the $4$th node).
  - **Takeaway:** $K_4$ with 3 colors is **strongly 3-consistent** yet **unsolvable** — concrete proof of Outcome 3 of `AC-3` (Slide 64).

---

## 8. Common Exam Pitfalls, Slide Errata & "SOS" Checklist

### Exam Traps & Pitfalls
1. **Wrong direction in `AC-3`:** Checking arc $(X_i, X_j)$ deletes values **only from the tail $D_{X_i}$** (never $D_{X_j}$). When $D_{X_i}$ shrinks, re-enqueue **incoming arcs $(X_k, X_i)$** (never outgoing $(X_i, X_k)$), because losing values in $X_i$ threatens support for neighbors pointing *into* $X_i$.
2. **Assuming non-empty `AC-3` domains guarantee a solution:** False (Slide 64; $K_4$ 3-coloring counterexample). Only $|D_i|=1\ \forall i$ confirms a solution; multiple remaining values may still hide unsatisfiability.
3. **Confusing `Forward Checking` with `AC-3`:** `FC` only checks constraints from the *just-assigned* variable to its unassigned neighbors; `AC-3` propagates transitively *between unassigned variables*.
4. **Inverting `MRV` and `LCV`:** `MRV` selects the **most** constrained *variable* (`fail-fast`); `LCV` selects the **least** constraining *value* (`succeed-fast`). Never pick the most constraining value.
5. **Computing `Degree Heuristic` with static graph degrees:** Always count constraints **exclusively to currently unassigned variables**, not already-assigned neighbors.
6. **Confusing $K$-Consistency with *Strong* $K$-Consistency:** A $K$-consistent graph is not automatically $(K-1)$-consistent. Backtrack-free solving requires **strong $N$-consistency** ($\forall L \le N$).
7. **Missionaries & Cannibals edge cases:** Watch out for the two illegal states ($C > M$) drawn on Slide 89, and explicitly handle $n=1$ ($h_1=1$) and $n=0$ ($h_1=0$) alongside $2(n-1)-1$.
8. **Known Slide Typos to Correct in Exams:**
   - Slides 9–10: text prints $SA \ne W$ instead of **$SA \ne V$** (Victoria).
   - Slide 67: diagonal condition prints $n > 1$ instead of **$n \ge 1$** ($n=1$ is needed for adjacent columns).
   - Slide 6: domain conjunction prints $d \in D_1 \dots d_i \in D_n$ instead of $d_1 \in D_1 \dots d_n \in D_n$.
   - Slide 23: pseudocode prints `failue` instead of `failure`.

### Top 7 "SOS" Exam Checklist
1. **Trace `AC-3` with queue $Q$** (Industrial Mill $256 \to 24$ or Map Coloring), explicitly logging incoming arc re-insertions $(k, i)$, and **prove $O(n^2 d^3)$**.
2. **Contrast `FC` vs `AC-3` on Australia** ($WA=R, Q=G \implies NT=\{B\}, SA=\{B\}$).
3. **Define & apply `MRV`, `Degree Heuristic`, and `LCV`** (`fail-fast` vs `succeed-fast`).
4. **Formulate & propagate Meta-Constraints** in the Auto Repair Shop ($(T_i + d_i \le T_j \lor T_j + d_j \le T_i)=1$, assignments $A_2=0, A_1=2$).
5. **Derive $h_1, h_2$ via Constraint Relaxation** for Missionaries & Cannibals, prove dominance $h_2 \le h_1$, trace `A*`, and answer the 4 theory questions (admissibility, optimality, consistency + Closed Set, completeness).
6. **Distinguish 1-, 2-, 3-, $K$-Consistency & Strong $K$-Consistency** (plus $K_4$ counterexample and backtrack-free theorem).
7. **Compare Local Repair (`Hill-Climbing` vs `Min-Conflicts`) with `Backtracking`** (complete vs partial assignments, $O(d)$ vs $O(nd)$ neighborhood, local minima / incompleteness, 2-step `8-Queens` trace).
