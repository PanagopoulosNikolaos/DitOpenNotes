# 03 — Problem Solving and State Space Representation (Synthetic Practice Test)

> **Sources:** `Resources/Summaries/03_problem_solving_state_space_core_notes_en.md` and `Resources/Notes/03_problem_solving_state_space.md`
> **Course Pillar:** Pillar 2 — Problem Solving, Search, Adversarial Games & `CSP`
> **Difficulty:** Medium
> **Total Questions:** 10 | **Total Points:** 100 | **Suggested Time:** 60 minutes

---

## Part A: Multiple Choice (4 × 5 pts = 20 pts)

### Question 1 (5 pts)
In state-space problem formulation, what is the exact relationship between the **State Space ($S$)** and the **Search Space ($SP$)**?

- **A.** $S \subseteq SP$, because $SP$ includes both valid states and invalid states violating problem constraints.
- **B.** $SP = S$, because every valid state in a problem graph is always reachable from the initial state $I$.
- **C.** $SP \subseteq S$, because $SP$ contains only the valid states that are **accessible (reachable) from the initial state $I$** via a sequence of transition operators.
- **D.** $SP \cap S = \emptyset$, because $S$ is a graph while $SP$ is a tree.

---

### Question 2 (5 pts)
Which statement about the core properties of search algorithms (`Exhaustive`, `Complete`, `Optimal`, `Admissible`) is **TRUE**?

- **A.** Every Complete algorithm is necessarily Exhaustive.
- **B.** Every **Exhaustive** algorithm is necessarily **Complete**, though the converse is false.
- **C.** Complete and Admissible are synonyms: both guarantee finding the optimal solution.
- **D.** An Admissible algorithm guarantees finding *a* solution, even if it is not optimal.

---

### Question 3 (5 pts)
In the **`general` search algorithm** pseudocode (Lecture 03, Slide 54), when are the **goal test** (`CurrentState not in FinalState`) and the **loop check** (`CurrentState not in Closed`) performed, and how does this pseudocode differ from the **11-step descriptive procedure** (Slide 53)?

- **A.** Both checks happen immediately when child states `Next` are generated; both versions stop at the first goal.
- **B.** Both checks happen when a state is **popped from the front of `Frontier`**; the `general` pseudocode **halts at the first goal**, whereas the 11-step procedure prints each goal and continues until `Frontier` is empty (**all solutions**).
- **C.** The goal test happens during `Expand`, while the `Closed` check happens after `reorder`; the `general` pseudocode finds all solutions.
- **D.** `CurrentState` is added to `Closed` *before* checking if it is a goal state; both versions return only the shortest path.

---

### Question 4 (5 pts)
Among the **4 problem categories** (Planning, Constraint Satisfaction, Configuration, Optimization), which category has **only certain properties of the goal state $G$ known** and requires **both** a complete goal state $g$ **and** the sequence of actions leading to it as the solution?

- **A.** Planning
- **B.** Constraint Satisfaction (`CSP`)
- **C.** **Configuration**
- **D.** Optimization

---

## Part B: Agree / Disagree with Justification (2 × 10 pts = 20 pts)

### Question 5 (10 pts)
State whether you **AGREE** or **DISAGREE** with each statement and provide a concise technical justification (5 pts each):

1. *"The computational complexity of solving a problem is determined solely by its formal definition."*
2. *"A transition operator $t : S \to \mathcal{P}(S)$ that maps a single state to multiple resulting states indicates an error in the problem's state-space modeling."*

---

### Question 6 (10 pts)
Compare **State Space Representation** ($P = (I, G, T, S)$) and **Reduction Representation** ($P = (ID, GD, TR, PP)$) across two dimensions: **Graph/Tree Structure (`OR` vs. `AND/OR`)** and **What Constitutes a Solution**. Then classify both the **8-Puzzle** and the **Towers of Hanoi** into their respective representations and justify each choice.

---

## Part C: Short Answer & Matching (2 × 10 pts = 20 pts)

### Question 7 (10 pts)
Match each search algorithm (1–5) with its specialization in the `general` search framework (A–E) (2 pts each):

| Algorithm | Specialization in `general` |
|---|---|
| 1. `DFS` (Depth-First Search) | **A.** `prune` when partial cost $\ge \text{BestCost}$. |
| 2. `BFS` (Breadth-First Search) | **B.** `reorder` the frontier by heuristic estimate $h(n)$. |
| 3. `B&B` (Branch and Bound) | **C.** `insert` generated children at the **front** of the frontier (`LIFO`). |
| 4. `BestFS` (Best-First Search) | **D.** `Minimax` with provable `prune` whenever $\alpha \ge \beta$. |
| 5. `AB` (Alpha-Beta) | **E.** `insert` generated children at the **end** of the frontier (`FIFO`). |

---

### Question 8 (10 pts)
1. State the **two principles of good state representation** (`Abstraction` and `Adequate Representation`), and explain how smarter representation shrinks the search space in the **8-Queens** problem (comparing *Naive Incremental* vs. *Smart Incremental* vs. *Complete-State* formulations). (6 pts)
2. List the **three critical consequences** of converting a search space graph $SP$ into a **Search Tree**. (4 pts)

---

## Part D: Quantitative & Applied Problems (2 × 20 pts = 40 pts)

### Question 9 (20 pts)
1. Consider a search tree with a constant branching factor $b = 4$. Compute the number of nodes at depth $d = 5$, and compute the **total number of nodes** $N(4, 5)$ from the root ($d = 0$) up to depth $d = 5$. (6 pts)
2. For the **Towers of Hanoi** problem with $n$ disks, the reduction recurrence for the minimum number of primitive moves is $M(1) = 1$ and $M(n) = 2M(n-1) + 1$. State the closed-form formula for $M(n)$ and compute the exact number of moves for $n = 6$ and $n = 10$ disks. (6 pts)
3. In the **Missionaries and Cannibals** problem ($I = (3M, 3C \parallel 0M, 0C, L)$):
   - Write the exact **safety constraint** for both river banks and explain what modeling bug occurs if the condition $M = 0$ is omitted. (4 pts)
   - Verify whether applying the operator **"Move 2 Cannibals from `L` to `R`"** from the initial state $I$ produces a valid state, showing the bank counts before and after. (4 pts)

---

### Question 10 (20 pts)
1. **Family Crossing the Bridge:** Five family members have crossing times `G` ($12'$), `F` ($8'$), `M` ($6'$), `S` ($3'$), and `B` ($1'$), with a flashlight lasting $30'$. Each crossing requires the flashlight, carries $1$ or $2$ people, and takes $\max(\tau(x), \tau(y))$.
   - Show why the **greedy strategy** (having the fastest member `B` escort everyone one by one) fails. (4 pts)
   - Write out the **optimal 7-step crossing schedule** that gets everyone across in $\le 30'$, showing the cumulative time after each step. (6 pts)
2. **Tracing `general` with `BFS` (`FIFO` + `Closed`):**
   Consider the directed graph with $I = a$, $G = \{f\}$, and alphabetical adjacency lists:
   $$a: [b, c], \quad b: [a, d], \quad c: [e], \quad d: [f], \quad e: [f], \quad f: [\ ]$$
   Trace the `general` pseudocode using a `FIFO` queue (`BFS`) and `Closed` set. For each iteration where a state is popped from `Frontier`, show `CurrentState`, whether it is skipped/expanded/goal, and the resulting `Frontier` and `Closed` sets. State the final solution path. (10 pts)

---

---

## Answer Key

### Part A: Multiple Choice
1. **C** — The State Space $S$ contains all valid states, whereas the Search Space $SP \subseteq S$ contains **only** the states reachable from the initial state $I$ (e.g., unblocked cells behind walls belong to $S \setminus SP$).
2. **B** — By definition, an **Exhaustive** algorithm examines all of $SP$, so if a solution exists in $SP$ it is guaranteed to find it (**Complete**). The converse is false (`BFS` and `A*` are complete without being exhaustive). `Complete` $\neq$ `Admissible` (optimality).
3. **B** — In `general` (Slide 54), both the goal test (`CurrentState not in FinalState`) and `Closed` check occur when **popping** `CurrentState = First(Frontier)`. The pseudocode halts on the first goal, while the 11-step procedure prints and loops to Step 2 until `Frontier` empties (finding all solutions).
4. **C** — In **Configuration**, only certain properties of $G$ are known, and the solution requires **both** a complete goal state $g$ and the sequence of actions (unlike `CSP`, which needs only $g$, or `Planning`, where $G$ is fully known).

---

### Part B: Agree / Disagree with Justification
5.
   - **(1) DISAGREE.** According to Slide 4, the formal definition of a problem is **independent of the complexity of solving it**. Computational complexity depends on the **search algorithm** chosen (though better abstraction can reduce the size of $S$).
   - **(2) DISAGREE.** In Slide 24, a transition operator $t : S \to \mathcal{P}(S)$ producing multiple resulting states from a single state is not a modeling error; it represents **non-determinism / uncertainty** regarding the operator's effects.

6.
   - **Comparison:**
     - *Graph/Tree Structure:* **State Space Representation** produces an **`OR` graph/tree** (finding a single valid path from $I$ to $g \in G$ suffices). **Reduction Representation** produces an **`AND/OR` graph/tree** (a problem is decomposed into subproblems, all of which must be solved down to primitive problems $PP$).
     - *What Constitutes a Solution:* In **State Space**, a solution is an operator sequence $t_n(\dots(t_1(I))\dots) = g \in G$ (or $g$ itself). In **Reduction**, a solution is achieved when all subproblems are recursively reduced to directly solvable primitive problems in $PP$.
   - **Classification:**
     - **8-Puzzle $\to$ State Space Representation:** Solved by applying step-by-step tile-sliding operators from $I$ to $G$ along a single path (`OR` tree).
     - **Towers of Hanoi $\to$ Reduction Representation:** Naturally decomposed recursively via $H(m, x, z, y) \Rightarrow \langle H(m-1, x, y, z),\; H(1, x, z, y),\; H(m-1, y, z, x) \rangle$ down to single-disk primitive moves $H(1, x, z, y) \in PP$ (`AND/OR` tree).

---

### Part C: Short Answer & Matching
7. **Matching:**
   - **1 $\to$ C** (`DFS`)
   - **2 $\to$ E** (`BFS`)
   - **3 $\to$ A** (`B&B`)
   - **4 $\to$ B** (`BestFS`)
   - **5 $\to$ D** (`AB`)

8.
   - **(1) Two Principles & 8-Queens:**
     - **Abstraction:** Include *only* information relevant to solving the problem (ignore irrelevant details).
     - **Adequate Representation:** Include *all* necessary information to verify operator preconditions and the goal condition.
     - *8-Queens Impact:* Naive incremental placement yields $\frac{64!}{56!} \approx 1.78 \times 10^{14}$ sequences; smart incremental (column-by-column, non-attacking) shrinks this to **$2{,}057$ states**; complete-state formulation ($1$ queen per column) has $8^8 = 16{,}777{,}216$ states ($b = 56$), ideal for local search.
   - **(2) Three Consequences of Graph-to-Tree Conversion:**
     1. **Multiple nodes** may represent the **same state** (via different paths or revisits).
     2. **Graph cycles** produce **infinite paths** in the search tree (even when $SP$ is finite).
     3. **Combinatorial explosion** (exponential growth $\Theta(b^d)$ in nodes across expansions).

---

### Part D: Quantitative & Applied Problems
9.
   - **(1) Search Tree Node Counts ($b = 4$, $d = 5$):**
     - Nodes at depth $d = 5$: $4^5 = 1{,}024$.
     - Total nodes up to depth $d = 5$:
       $$N(4, 5) = \frac{4^{5+1} - 1}{4 - 1} = \frac{4^6 - 1}{3} = \frac{4{,}096 - 1}{3} = \frac{4{,}095}{3} = 1{,}365\text{ nodes}$$
   - **(2) Towers of Hanoi Reduction:**
     - Closed form: $M(n) = 2^n - 1$.
     - For $n = 6$: $M(6) = 2^6 - 1 = 64 - 1 = 63\text{ moves}$.
     - For $n = 10$: $M(10) = 2^{10} - 1 = 1{,}024 - 1 = 1{,}023\text{ moves}$.
   - **(3) Missionaries & Cannibals:**
     - *Safety constraint (both banks):* $(M = 0) \lor (M \ge C)$. Omitting $(M = 0)$ wrongly rejects valid states where one bank has $0$ missionaries and $\ge 1$ cannibals (such as $(3M, 0C \parallel 0M, 3C)$).
     - *Transition check:* $(3M, 3C \parallel 0M, 0C, L) \xrightarrow{2C} (3M, 1C \parallel 0M, 2C, R)$.
       - Left bank: $M_L = 3 \ge C_L = 1$ (valid).
       - Right bank: $M_R = 0$ (satisfies $M = 0$, valid).
       - Therefore, the resulting state is **valid**.

10.
    - **(1) Family Crossing the Bridge:**
      - *Greedy failure:* `(B,G: 12) + (B: 1) + (B,F: 8) + (B: 1) + (B,M: 6) + (B: 1) + (B,S: 3) = 32' > 30'` (exceeds flashlight limit).
      - *Optimal 7-step schedule (pairing `G` & `F` together):*
        1. `B, S` ($L \to R$): $+3'$ (cum. $3'$)
        2. `B` ($R \to L$): $+1'$ (cum. $4'$)
        3. `G, F` ($L \to R$): $+12'$ (cum. $16'$)
        4. `S` ($R \to L$): $+3'$ (cum. $19'$)
        5. `B, M` ($L \to R$): $+6'$ (cum. $25'$)
        6. `B` ($R \to L$): $+1'$ (cum. $26'$)
        7. `B, S` ($L \to R$): $+3'$ (**Total: $29' \le 30'$**)
    - **(2) `general` (`BFS` / `FIFO` + `Closed`) Trace:**
      - **Init:** `Frontier = [a]`, `Closed = {}`.
      - **Step 1:** Pop `a` $\to$ Expand `[b, c]` $\to$ `Frontier = [b, c]`, `Closed = {a}`.
      - **Step 2:** Pop `b` $\to$ Expand `[a, d]` $\to$ `Frontier = [c, a, d]`, `Closed = {a, b}`.
      - **Step 3:** Pop `c` $\to$ Expand `[e]` $\to$ `Frontier = [a, d, e]`, `Closed = {a, b, c}`.
      - **Step 4:** Pop `a` $\to$ Already in `Closed` (**skip**). `Frontier = [d, e]`, `Closed = {a, b, c}`.
      - **Step 5:** Pop `d` $\to$ Expand `[f]` $\to$ `Frontier = [e, f]`, `Closed = {a, b, c, d}`.
      - **Step 6:** Pop `e` $\to$ Expand `[f]` $\to$ `Frontier = [f, f]`, `Closed = {a, b, c, d, e}`.
      - **Step 7:** Pop `f` $\to$ `f in G` (**Goal reached — halt**).
      - **Solution Path:** $a \to b \to d \to f$ (length 3).
