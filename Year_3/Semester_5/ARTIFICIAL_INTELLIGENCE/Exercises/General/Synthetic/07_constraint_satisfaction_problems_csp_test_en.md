# 07 — Constraint Satisfaction Problems (`CSP`) (Synthetic Practice Test)

> **Sources:** `Resources/Summaries/07_constraint_satisfaction_problems_csp_core_notes_en.md` and `Resources/Notes/07_constraint_satisfaction_problems_csp.md`
> **Course Pillar:** Pillar 2 — Problem Solving, Search, Heuristics, Games & `CSP`
> **Difficulty:** Medium
> **Total Questions:** 10 | **Total Points:** 100 | **Suggested Time:** 60 minutes

---

## Part A: Multiple Choice (4 × 5 pts = 20 pts)

### Question 1 (5 pts)
What are the **two key representational features** that distinguish **Constraint Programming (`CP`)** from classical state-space search, and why is **`Backtracking` (`DFS`)** preferred over `BFS` for solving a finite $n$-variable `CSP`?

- **A.** `CP` uses atomic black-box states and cost heuristics; `DFS` is preferred because solutions lie at unpredictable shallow depths.
- **B.** `CP` represents states as **partial assignments** and performs **explicit constraint checking**; in an $n$-variable `CSP`, every complete solution lies at exact **depth $n$**, so `BFS` wastes exponential memory while `DFS` uses $O(n)$ space.
- **C.** `CP` eliminates the need for domains and uses continuous variables only; `DFS` is preferred because it guarantees minimum-cost paths.
- **D.** `CP` allows only unary constraints and uses a `Closed` set; `DFS` is preferred because `BFS` is incomplete on finite `CSP`s.

---

### Question 2 (5 pts)
Which of the following accurately describes the variable and value ordering heuristics **`MRV`**, **`Degree Heuristic`**, and **`LCV`**?

- **A.** `MRV` chooses the variable with the largest domain (*succeed-fast*); `Degree` counts total static graph edges; `LCV` chooses the value eliminating the most neighbor values (*fail-fast*).
- **B.** `MRV` chooses the unassigned variable with the **smallest remaining domain** (*fail-fast*); `Degree` breaks `MRV` ties by counting constraints strictly to other **unassigned** variables; `LCV` chooses the value eliminating the **fewest** values from unassigned neighbors (*succeed-fast*).
- **C.** `MRV` and `LCV` are both variable-ordering heuristics; `Degree` is a value-ordering heuristic used only when finding all solutions.
- **D.** `LCV` maximizes pruning when **all** solutions of a `CSP` must be enumerated, whereas `MRV` is useful only when one solution is needed.

---

### Question 3 (5 pts)
In **`AC-3`**, after removing at least one value from the domain $D_{X_i}$ while checking directed arc $(X_i, X_j)$, which arcs must be re-enqueued into $Q$—and what can be concluded if `AC-3` terminates with all domains non-empty and at least one $|D_i| > 1$?

- **A.** Re-enqueue outgoing arcs $(X_i, X_k)$; non-empty domains guarantee that at least one valid solution exists.
- **B.** Re-enqueue **incoming arcs $(X_k, X_i)$** for neighbors $X_k$ of $X_i$; non-empty domains with some $|D_i| > 1$ mean either unisolated solutions exist **or no solution exists** (search / domain splitting is still required).
- **C.** Re-enqueue all arcs in the entire graph; non-empty domains guarantee a unique solution can be read off directly.
- **D.** No arcs need to be re-enqueued; terminating with $|D_i| > 1$ guarantees the `CSP` is strongly $N$-consistent.

---

### Question 4 (5 pts)
How do **`Hill-Climbing` for Repair** and **`Min-Conflicts`** compare in per-step time complexity (for $n$ variables and domain size $d$), and how does `Min-Conflicts` handle a step where **no value strictly reduces** the conflict count?

- **A.** `Hill-Climbing` takes $O(d)$ per step and `Min-Conflicts` takes $O(nd)$; `Min-Conflicts` immediately performs a random restart.
- **B.** Both take $O(n^2 d^3)$ per step and are complete on finite `CSP`s.
- **C.** `Hill-Climbing` evaluates **$O(nd)$** neighbors per step while `Min-Conflicts` evaluates only **$O(d)$** values of one randomly chosen conflicted variable; if no value strictly reduces conflicts, `Min-Conflicts` picks a **new** value maintaining the **same** conflict count (plateau move), keeping the old value only if none exists.
- **D.** `Min-Conflicts` evaluates $O(d^n)$ neighbors per step and rejects all sideways/plateau moves to guarantee termination.

---

## Part B: Agree / Disagree with Justification (2 × 10 pts = 20 pts)

### Question 5 (10 pts)
State whether you **AGREE** or **DISAGREE** with each statement and provide a concise technical justification (5 pts each):

1. *"If an $N$-variable binary `CSP` is $N$-consistent, a solution can always be found without backtracking—and if `AC-3` terminates with non-empty domains, the `CSP` is guaranteed to be solvable."*
2. *"Forward Checking (`FC`) and `AC-3` detect the exact same domain wipeouts immediately after any partial assignment."*

---

### Question 6 (10 pts)
1. Prove that the worst-case time complexity of **`AC-3`** on a binary `CSP` with $n$ variables, $e$ directed arcs, and maximum domain size $d$ is **$O(ed^3) = O(n^2 d^3)$**. (6 pts)
2. Explain **Constraint Relaxation** (`Relaxed Problems`) for generating **`A*`** heuristics: why is $h(s) = C_{P'}^*(s)$ guaranteed to be **admissible** and (for strictly positive step costs) **consistent**, and how does relaxing *fewer* constraints affect **dominance**? (4 pts)

---

## Part C: Short Answer & Matching (2 × 10 pts = 20 pts)

### Question 7 (10 pts)
Match each `CSP` concept (1–5) with its exact definition or property (A–E) (2 pts each):

| `CSP` Concept | Definition / Property |
|---|---|
| 1. `Binarization` | **A.** Every value in $D_i$ satisfies all unary constraints on $V_i$, eliminating unary constraints from the graph. |
| 2. `1-Consistency` (`Node Consistency`) | **B.** Acyclic constraint graph solvable without backtracking in $O(nd^2)$ time via `Directional Arc Consistency`. |
| 3. `Tree-Structured CSP` | **C.** Converting a higher-order constraint into binary constraints via an auxiliary variable of valid tuples and projection constraints. |
| 4. `Strong K-Consistency` | **D.** Enforcing $(T_i + d_i \le T_j \lor T_j + d_j \le T_i) = 1$ so that when one disjunct becomes $0$, the other forces domain pruning. |
| 5. `Disjunctive Meta-Constraint` | **E.** Being $L$-consistent for every $L \in \{1, 2, \dots, K\}$; general cost is $O(n^K d^K)$. |

---

### Question 8 (10 pts)
1. In the **Missionaries & Cannibals** problem ($3C, 3M$ on the left bank; boat capacity $\le 2$, $\ge 1$; safety $C \le M$ when $M > 0$; $n$ = people on the left bank), state the formulas for the relaxed heuristics **$h_1(s)$** (relaxing safety $C \le M$) and **$h_2(s)$** (also relaxing boat capacity). Evaluate both at `3C,3M,b || 0C,0M` and `1C,3M || 2C,0M,b`, state which heuristic dominates the other, and state whether `A*` remains optimal with a `Closed` set using either heuristic. (6 pts)
2. Why must the **`8-Queens`** diagonal constraint $Q_j \ne Q_{j+n} \pm n$ hold for **$n \ge 1$** (not $n > 1$), and how does **Domain Splitting** enable `AC-3` to prune values on **`5-Queens`** when initial `AC-3` deletes nothing? (4 pts)

---

## Part D: Quantitative & Applied Problems (2 × 20 pts = 40 pts)

### Question 9 (20 pts)
1. **Industrial Mill Sequencing — `AC-3` Trace (12 pts):**
   Four jobs $V_A, V_B, V_\Gamma, V_\Delta$ have initial domains $D_i = \{1, 2, 3, 4\}$ ($4^4 = 256$ combinations), pairwise all-different constraints, and three ordering constraints:
   $$V_A > V_\Delta, \qquad V_\Gamma < V_B, \qquad V_B < V_A$$
   - (a) Execute **`AC-3`** on the 6 directed ordering arcs starting from queue order:
     $$(V_B, V_A),\; (V_A, V_B),\; (V_\Gamma, V_B),\; (V_B, V_\Gamma),\; (V_\Delta, V_A),\; (V_A, V_\Delta)$$
     Present a trace table showing each popped arc, deleted values, updated domain, and re-enqueued incoming arcs. (8 pts)
   - (b) Compute the reduced search-space size ($|D_A| \cdot |D_B| \cdot |D_\Gamma| \cdot |D_\Delta|$) and percentage reduction from $256$, and list all **valid complete solutions** $(V_A, V_B, V_\Gamma, V_\Delta)$ satisfying all constraints (including all-different). (4 pts)

2. **Australia Map Coloring — Heuristics & `FC` vs. `AC-3` (8 pts):**
   Given the Australia constraint graph (`WA, NT, SA, Q, NSW, V, T`; $D_i = \{R, G, B\}$; edges `WA–NT, WA–SA, NT–SA, NT–Q, SA–Q, SA–NSW, SA–V, Q–NSW, NSW–V`):
   - (a) After assigning `WA = R, NT = G` and running `FC`, state which variable **`MRV`** selects next. Then, assuming we assign `Q` next instead, show which value **`LCV`** selects from $D_Q$ (`R` vs. `B`) and why. (4 pts)
   - (b) Starting fresh from `WA = R, Q = G` with `FC`, list the remaining domains of `NT, SA, NSW, V` and explain why `FC` fails to detect the conflict while **`AC-3`** immediately causes a domain wipeout on `SA`. (4 pts)

---

### Question 10 (20 pts)
1. **Auto Repair Shop — Disjunctive Meta-Constraints (12 pts):**
   A workshop has 1 Electrician, 1 Mechanic, and deadline `12:00`, discretized into 30-min slots `0` (`8:30`) through `7` (`12:00`):
   - **Car $A$** (arrives `0`): $A_1$ (Elec, dur $4$), $A_2$ (Mech, dur $2$).
   - **Car $B$** (arrives `1`): $B_1$ (Elec, dur $1$), $B_2$ (Mech, dur $3$).
   - **Car $\Gamma$** (arrives `2`): $\Gamma_1$ (Elec, dur $1$), $\Gamma_2$ (Mech, dur $2$).
   No car can be worked on by both technicians simultaneously, and no technician can serve two cars simultaneously.
   - (a) Apply **1-Consistency** (arrival & deadline unary constraints) to write the initial integer domains of all 6 variables, and write the three Electrician disjunctive meta-constraints ($M_4, M_5, M_6$). (4 pts)
   - (b) Given assignments **$A_2 = 0$** and **$A_1 = 2$**, propagate the meta-constraints step by step to deduce the **unique** start times for $\Gamma_1, B_1, B_2, \Gamma_2$ with no further search. (8 pts)

2. **`Min-Conflicts` on `8-Queens` (8 pts):**
   Consider the `8-Queens` state $(Q_1, \dots, Q_8) = (2, 5, 7, 4, 1, 3, 6, 8)$ (where $Q_i \in \{1..8\}$ is the row of the queen in column $i$).
   - (a) For conflicted queen $Q_8$ (currently at row $8$), compute the number of conflicts for every row $r \in \{1..8\}$ and explain why `Min-Conflicts` makes a **plateau move** such as $Q_8 \leftarrow 3$. (4 pts)
   - (b) In the resulting board $(2, 5, 7, 4, 1, 3, 6, 3)$, select conflicted queen $Q_6$ (currently at row $3$): compute the conflict count for every row $r \in \{1..8\}$ and show that moving $Q_6$ to its minimum-conflict row yields a **0-conflict solution**. (4 pts)

---

---

## Answer Key

### Part A: Multiple Choice
1. **B** — `CP` uses **partial assignments** and **explicit constraint checking** rather than atomic states. Because every complete solution lies at exact depth $n$, `DFS`/`Backtracking` avoids `BFS`'s exponential frontier and uses $O(n)$ space.
2. **B** — `MRV` chooses $\arg\min |D_i|$ (*fail-fast*), `Degree` breaks ties by max constraints to **unassigned** variables, and `LCV` chooses the value ruling out the fewest neighbor values (*succeed-fast*; no gain when enumerating all solutions).
3. **B** — Deleting from tail $D_{X_i}$ can invalidate support only for **incoming arcs $(X_k, X_i)$**. Non-empty domains with some $|D_i| > 1$ are Outcome 3: solutions may exist or **no solution may exist** (e.g., 3-coloring $K_4$).
4. **C** — `Hill-Climbing` scans all $n(d-1) = O(nd)$ neighbors per step, whereas `Min-Conflicts` checks only $O(d)$ values for one conflicted variable. When no strict reduction exists, `Min-Conflicts` selects a **new** value with the **same** conflict count (plateau move), keeping the old value only if none exists.

---

### Part B: Agree / Disagree with Justification
5.
   - **(1) DISAGREE.** Two errors: (a) Backtrack-free solving requires **strong $N$-consistency** ($L$-consistent for *every* $L \le N$), because $N$-consistency alone does not imply $(N-1)$-consistency; (b) `AC-3` terminating with non-empty domains guarantees a solution **only** when $|D_i| = 1$ for every $i$—when $|D_i| > 1$, the `CSP` can still be unsolvable (counterexample: 3-coloring $K_4$ is strongly 3-consistent yet has no solution).
   - **(2) DISAGREE.** `FC` propagates **one-way only** from the newly assigned variable to its unassigned neighbors and checks zero constraints *between* unassigned variables. `AC-3` propagates recursively between **unassigned** variables too (e.g., in Australia coloring after `WA=R, Q=G`, `FC` leaves $D_{NT}=\{B\}, D_{SA}=\{B\}$ without detecting $NT \ne SA$, whereas `AC-3` immediately wipes out $D_{SA}=\emptyset$).

6.
   - **(1) Proof of `AC-3` Complexity $O(ed^3) = O(n^2 d^3)$:**
     - There are at most $e \le 2\binom{n}{2} = n(n-1) = O(n^2)$ directed arcs.
     - Each arc $(X_k, X_i)$ enters $Q$ once initially and is re-enqueued **only** when a value is deleted from $D_{X_i}$—which can happen at most $d$ times. Thus each arc is checked at most $O(d)$ times.
     - Each `RM-INCONSISTENT-VALUES(X_i, X_j)` call compares pairs $(x, y) \in D_{X_i} \times D_{X_j}$ in $O(d^2)$ time.
     - Multiplying: $T_{\text{AC-3}} = O(e) \times O(d) \times O(d^2) = \mathbf{O(ed^3) = O(n^2 d^3)}$.
   - **(2) Constraint Relaxation for `A*`:**
     - *Admissibility:* Because $C' \subset C$, every valid solution path in original problem $P$ is also valid in relaxed problem $P'$, so $h(s) = C_{P'}^*(s) \le C_P^*(s)$.
     - *Consistency:* Since $h$ is the exact shortest-path distance in $P'$ with positive step costs, the triangle inequality $C_{P'}^*(n) \le c(n,a,n') + C_{P'}^*(n')$ holds automatically, preserving `A*` optimality with a `Closed` set.
     - *Dominance:* Relaxing **fewer** (or weaker) constraints yields a tighter relaxed problem $P_1'$ with $h_2(s) \le h_1(s) \le C_P^*(s)$, so $h_1$ **dominates** $h_2$ and expands fewer or equal nodes.

---

### Part C: Short Answer & Matching
7. **Matching:**
   - **1 $\to$ C** (`Binarization`)
   - **2 $\to$ A** (`1-Consistency` / `Node Consistency`)
   - **3 $\to$ B** (`Tree-Structured CSP`)
   - **4 $\to$ E** (`Strong K-Consistency`)
   - **5 $\to$ D** (`Disjunctive Meta-Constraint`)

8.
   - **(1) Missionaries & Cannibals Relaxed Heuristics:**
     - **$h_1(s)$** (relax $C \le M$): if $n = 0 \to 0$; boat on left and $n = 1 \to 1$; boat on left and $n > 1 \to 2n - 3$; boat on right and $n \ge 1 \to 2n$.
     - **$h_2(s)$** (also relax boat capacity): if $n = 0 \to 0$; boat on left ($n \ge 1$) $\to 1$; boat on right ($n \ge 1$) $\to 2$.
     - Evaluations:
       - At `3C,3M,b || 0C,0M` ($n = 6$, boat left): $h_1 = 2(6) - 3 = \mathbf{9}$, $h_2 = \mathbf{1}$.
       - At `1C,3M || 2C,0M,b` ($n = 4$, boat right): $h_1 = 2(4) = \mathbf{8}$, $h_2 = \mathbf{2}$.
     - *Dominance & Optimality:* $\forall s,\; h_2(s) \le h_1(s) \le C^*(s)$, so **$h_1$ dominates $h_2$**. Both are exact costs of relaxed problems with unit costs ($c=1>0$), so both are admissible **and consistent**—`A*` remains **optimal with a `Closed` set** under either heuristic ($h_1$ simply expands fewer nodes).
   - **(2) `8-Queens` Diagonal Formula & `5-Queens` Domain Splitting:**
     - Using $n > 1$ omits adjacent columns ($n = 1$, i.e., $Q_j \ne Q_{j+1} \pm 1$), allowing queens in adjacent columns to attack each other diagonally; hence **$n \ge 1$** is mandatory.
     - In `5-Queens`, every arc is initially 2-consistent so `AC-3` deletes nothing. **Domain Splitting** partitions a variable's domain (e.g., splitting $D_A = \{1..5\}$ into $\{1\}$ and $\{2,3,4,5\}$), which breaks support and activates incoming arcs `(B,A), (C,A), (D,A), (E,A)` for `AC-3` pruning in each subproblem.

---

### Part D: Quantitative & Applied Problems
9.
   - **(1a) Mill Sequencing `AC-3` Trace:**

     | Step | Popped Arc | Constraint | Deleted from Tail | Updated Domain | Re-enqueued Incoming Arcs |
     |---|---|---|---|---|---|
     | 1 | `(V_B, V_A)` | $V_B < V_A$ | `4` from $D_B$ | $D_B = \{1,2,3\}$ | `(V_A,V_B)`, `(V_Γ,V_B)` (already in $Q$) |
     | 2 | `(V_A, V_B)` | $V_A > V_B$ | `1` from $D_A$ | $D_A = \{2,3,4\}$ | `(V_B,V_A)` added; `(V_Δ,V_A)` in $Q$ |
     | 3 | `(V_Γ, V_B)` | $V_\Gamma < V_B$ | `3, 4` from $D_\Gamma$ | $D_\Gamma = \{1,2\}$ | `(V_B,V_Γ)` (already in $Q$) |
     | 4 | `(V_B, V_Γ)` | $V_B > V_\Gamma$ | `1` from $D_B$ | $D_B = \{2,3\}$ | **`(V_A,V_B)`** (and `(V_Γ,V_B)`) added |
     | 5 | `(V_Δ, V_A)` | $V_\Delta < V_A$ | `4` from $D_\Delta$ | $D_\Delta = \{1,2,3\}$ | `(V_A,V_Δ)` (already in $Q$) |
     | 6 | `(V_A, V_Δ)` | $V_A > V_\Delta$ | None | — | None |
     | 7 | `(V_B, V_A)` | $V_B < V_A$ | None | — | None |
     | 8 | **`(V_A, V_B)`** | $V_A > V_B$ | `2` from $D_A$ | $D_A = \{3,4\}$ | `(V_B,V_A)`, `(V_Δ,V_A)` added |
     | 9 | Remaining arcs | — | None | **Fixed point** | $Q = \emptyset$ |

     Final domains: $D_A = \{3, 4\}$, $D_B = \{2, 3\}$, $D_\Gamma = \{1, 2\}$, $D_\Delta = \{1, 2, 3\}$.

   - **(1b) Space Reduction & Valid Solutions:**
     - Reduced combinations: $2 \times 2 \times 2 \times 3 = \mathbf{24}$ (reduction of $232 / 256 = \mathbf{90.625\%}$).
     - Branch $V_A = 3 \implies V_B = 2 \implies V_\Gamma = 1 \implies D_\Delta = \emptyset$ (failure by all-different).
     - Branch $V_A = 4$ yields **3 valid solutions** $(V_A, V_B, V_\Gamma, V_\Delta)$:
       1. **`(4, 2, 1, 3)`** (order: $\Gamma, B, \Delta, A$)
       2. **`(4, 3, 1, 2)`** (order: $\Gamma, \Delta, B, A$)
       3. **`(4, 3, 2, 1)`** (order: $\Delta, \Gamma, B, A$)

   - **(2) Australia Map Coloring:**
     - *(a) After `WA = R, NT = G` (`FC`):* $D_{SA} = \{B\}$ (size $1$), $D_Q = \{R, B\}$ (size $2$), $D_{NSW} = D_V = D_T = \{R, G, B\}$ (size $3$).
       - **`MRV`** selects **`SA`** ($|D_{SA}| = 1$).
       - For `Q` $\in \{R, B\}$: `Q = R` eliminates **1** value (`R` from `NSW`), while `Q = B` eliminates **2** values (`B` from `NSW` and `B` from `SA`, wiping out `SA`). Thus **`LCV`** selects **`Q = R`**.
     - *(b) After `WA = R, Q = G` (`FC`):*
       - $D_{NT} = \{B\}$, $D_{SA} = \{B\}$, $D_{NSW} = \{R, B\}$, $D_V = \{R, G, B\}$.
       - `FC` does not fail because no domain is empty and `FC` does not check the edge $NT \ne SA$ between two unassigned variables. `AC-3` checks `(SA, NT)` (after reducing `NSW` or directly), sees no $y \in D_{NT}=\{B\}$ with $y \ne B$, deletes `B` from $D_{SA}$, and immediately detects **$D_{SA} = \emptyset$**.

10.
    - **(1a) 1-Consistency Domains & Electrician Meta-Constraints:**
      - From $t_{\text{arr}} \le T_i \le 7 - d_i$:
        $$A_1 \in [0..3],\; A_2 \in [0..5],\; B_1 \in [1..6],\; B_2 \in [1..4],\; \Gamma_1 \in [2..6],\; \Gamma_2 \in [2..5]$$
      - Electrician disjunctive meta-constraints:
        - $M_4:\; (A_1 + 4 \le B_1 \;\lor\; B_1 + 1 \le A_1) = 1$
        - $M_5:\; (A_1 + 4 \le \Gamma_1 \;\lor\; \Gamma_1 + 1 \le A_1) = 1$
        - $M_6:\; (B_1 + 1 \le \Gamma_1 \;\lor\; \Gamma_1 + 1 \le B_1) = 1$

    - **(1b) Step-by-Step Propagation from $A_2 = 0,\; A_1 = 2$:**
      1. **$A_2 = 0$:**
         - Car $A$ ($M_1$): $A_1 + 4 \le 0$ is false $\Rightarrow 0 + 2 \le A_1 \implies A_1 \in [2..3]$.
         - Mechanic ($M_7, M_8$): $B_2 + 3 \le 0$ and $\Gamma_2 + 2 \le 0$ are false $\Rightarrow B_2 \in [2..4]$, $\Gamma_2 \in [2..5]$.
      2. **$A_1 = 2$:**
         - Electrician ($M_5$): $(6 \le \Gamma_1 \lor \Gamma_1 \le 1) = 1$. Since $\min(\Gamma_1) = 2 > 1$, $\Gamma_1 \le 1$ is $0 \Rightarrow \Gamma_1 \ge 6 \implies \mathbf{\Gamma_1 = 6}$ (`11:30–12:00`).
         - Propagating $\Gamma_1 = 6$: Car $\Gamma$ ($M_3$) rules out $7 \le \Gamma_2 \Rightarrow \Gamma_2 + 2 \le 6 \implies \Gamma_2 \in [2..4]$; Electrician ($M_6$) rules out $7 \le B_1 \Rightarrow B_1 + 1 \le 6 \implies B_1 \in [1..5]$.
      3. **Re-checking Electrician ($M_4$) with $A_1 = 2,\; B_1 \in [1..5]$:**
         - $(6 \le B_1 \lor B_1 \le 1) = 1$. Since $\max(B_1) = 5 < 6$, $6 \le B_1$ is $0 \Rightarrow B_1 \le 1 \implies \mathbf{B_1 = 1}$ (`9:00–9:30`).
      4. **Checking Mechanic ($M_9$) with $B_2 \in [2..4],\; \Gamma_2 \in [2..4]$:**
         - $(B_2 + 3 \le \Gamma_2 \lor \Gamma_2 + 2 \le B_2) = 1$. Since $\min(B_2) + 3 = 5 > 4 = \max(\Gamma_2)$, the first disjunct is $0 \Rightarrow \Gamma_2 + 2 \le B_2$.
         - Within $[2..4]$, the unique solution is **$\Gamma_2 = 2$** (`9:30–10:30`) and **$B_2 = 4$** (`10:30–12:00`).
      - **Unique Complete Schedule:** $A_1 = 2,\; A_2 = 0,\; B_1 = 1,\; B_2 = 4,\; \Gamma_1 = 6,\; \Gamma_2 = 2$.

    - **(2) `Min-Conflicts` on `8-Queens`:**
      - *(a) Conflicts for $Q_8$ across rows $r = 1..8$ (board `(2,5,7,4,1,3,6,8)`):*
        - `r=1`: 2 (`Q5` row, `Q6` diag)
        - `r=2`: 2 (`Q1` row, `Q3` diag)
        - `r=3`: **1** (`Q6` row)
        - `r=4`: 2 (`Q4` row, `Q5` diag)
        - `r=5`: 3 (`Q2` row, `Q6, Q7` diag)
        - `r=6`: **1** (`Q7` row)
        - `r=7`: 2 (`Q3` row, `Q7` diag)
        - `r=8`: **1** (`Q4` diag — current position)
        - Vector: **`[2, 2, 1, 2, 3, 1, 2, 1]`**. Since no row achieves $< 1$ conflict, `Min-Conflicts` selects a **new** row tying the minimum ($1$ conflict), e.g., **$Q_8 \leftarrow 3$** (plateau move).
      - *(b) Conflicts for $Q_6$ across rows $r = 1..8$ (board `(2,5,7,4,1,3,6,3)`):*
        - `r=1`: 3 (`Q5` row, `Q2, Q8` diag)
        - `r=2`: 3 (`Q1` row, `Q4, Q5` diag)
        - `r=3`: 1 (`Q8` row — current position)
        - `r=4`: 2 (`Q4` row, `Q3` diag)
        - `r=5`: 3 (`Q2` row, `Q7, Q8` diag)
        - `r=6`: 2 (`Q7` row, `Q4` diag)
        - `r=7`: 3 (`Q3` row, `Q1, Q7` diag)
        - `r=8`: **0** (no row or diagonal attacks)
        - Vector: **`[3, 3, 1, 2, 3, 2, 3, 0]`**. Moving **$Q_6 \leftarrow 8$** yields **`(2, 5, 7, 4, 1, 8, 6, 3)`**, where all rows $\{1..8\}$, sums $Q_i + i = \{3,7,10,8,6,14,13,11\}$, and differences $Q_i - i = \{1,3,4,0,-4,2,-1,-5\}$ are distinct (**0-conflict solution**).
