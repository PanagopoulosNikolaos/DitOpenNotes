# 04 — Blind Search Algorithms (Synthetic Practice Test)

> **Sources:** `Resources/Summaries/04_blind_search_algorithms_core_notes_en.md` and `Resources/Notes/04_blind_search_algorithms.md`
> **Course Pillar:** Pillar 2 — Problem Solving, Search, Adversarial Games & `CSP`
> **Difficulty:** Medium
> **Total Questions:** 10 | **Total Points:** 100 | **Suggested Time:** 60 minutes

---

## Part A: Multiple Choice (4 × 5 pts = 20 pts)

### Question 1 (5 pts)
What is the single-line pseudocode difference between `dfs` and `bfs`, and why is the worst-case space complexity of `BFS` $O(b^{d+1})$ rather than $O(b^d)$?

- **A.** `dfs` appends children at the back (`Frontier ^ ChildrenStates`), while `bfs` prepends at the front; `BFS` is $O(b^{d+1})$ because it stores all duplicate states in `Closed`.
- **B.** `dfs` prepends children at the **front** (`ChildrenStates ^ Frontier`), while `bfs` appends at the **back** (`Frontier ^ ChildrenStates`); `BFS` is $O(b^{d+1})$ because the **goal test occurs upon extraction** (`First(Frontier)`), so level-$d$ nodes preceding the goal expand and generate up to $b^{d+1} - b$ nodes at level $d+1$.
- **C.** `dfs` uses a `FIFO` queue and `bfs` uses a `LIFO` stack; `BFS` is $O(b^{d+1})$ because it runs `bounded_dfs` from scratch.
- **D.** `dfs` and `bfs` differ only in whether `Closed` is initialized; `BFS` is $O(b^{d+1})$ because it keeps the entire search tree in memory even after pruning.

---

### Question 2 (5 pts)
Suppose **Iterative Deepening (`ID`)** is executed with depth increment **step $k = 3$** on a tree where the optimal (shallowest) goal lies at depth $d^* = 7$. What is the **maximum depth** of the first solution `ID` could return?

- **A.** $7$
- **B.** $8$
- **C.** **$9$**
- **D.** $10$

---

### Question 3 (5 pts)
Which of the following states the **two strict preconditions** required to apply **Bidirectional Search (`BiS`)**, and why can `BiS` *not* be applied directly to problems like **8-Queens** or **checkmate in chess**?

- **A.** Uniform edge costs and a `FIFO` queue; 8-Queens has unequal step costs.
- **B.** **Reversible transition operators** and a **fully known goal state**; in 8-Queens or checkmate, the goal state is specified only by abstract properties rather than a single concrete state.
- **C.** Finite search space and a `Closed` set; 8-Queens has an infinite search space.
- **D.** Positive edge costs and `Dynamic Programming`; chess has zero-cost moves.

---

### Question 4 (5 pts)
In **`DFS Branch and Bound` (`B&B`)**, when does the algorithm **prune** a state $n$ with partial cost $g(n)$ against `BestCost`, and when does the algorithm **terminate**?

- **A.** Prunes when $g(n) > \text{BestCost}$; terminates immediately upon finding the first goal state.
- **B.** Prunes when **$g(n) \ge \text{BestCost}$** (`if CurrentCost < BestCost`); terminates **only when `Frontier` is empty** (`Frontier = {}`).
- **C.** Prunes when $g(n) \le \text{BestCost}$; terminates as soon as `BestCost` is updated twice.
- **D.** Prunes only leaf nodes; terminates when `Closed` contains all states in $SP$.

---

## Part B: Agree / Disagree with Justification (2 × 10 pts = 20 pts)

### Question 5 (10 pts)
State whether you **AGREE** or **DISAGREE** with each statement and provide a concise technical justification (5 pts each):

1. *"When a closed set is used, `DFS` can never get trapped in infinite paths."*
2. *"Using a closed set in `IDS` (`ID`) does not change the space complexity of the algorithm."*

---

### Question 6 (10 pts)
Explain the **two extreme pruning cases** of **Branch and Bound (`B&B`)** (*Extreme Best Case* vs. *Extreme Worst Case*), state what `B&B` degenerates into in the worst case, and briefly explain how combining `B&B` with **Dynamic Programming** improves pruning on graphs with shared intermediate states.

---

## Part C: Short Answer & Matching (2 × 10 pts = 20 pts)

### Question 7 (10 pts)
Match each problem scenario (1–5) with the most appropriate blind search algorithm (A–E) (2 pts each):

| Scenario | Best-Fit Algorithm |
|---|---|
| 1. Large search space, unknown solution depth, uniform step costs, limited memory. | **A.** `B&B` (`DFS B&B`) |
| 2. Shallow solution, small branching factor $b$, ample memory available. | **B.** `BiS` |
| 3. Weighted graph with unequal, strictly positive operator costs requiring minimum total cost. | **C.** `ID` (`IDS`) |
| 4. Fully known goal state, reversible operators, large solution depth $d$. | **D.** `DFS` |
| 5. Finite space, severely constrained memory, any non-optimal solution suffices and solutions are dense/deep. | **E.** `BFS` |

---

### Question 8 (10 pts)
1. State the **two reasons** why `bounded_dfs` inside **`ID`** is executed **without a Closed Set**. Then compute the asymptotic re-expansion overhead $\frac{1}{b-1}$ for $b = 10$, and explain why `ID`'s time complexity remains $O(b^d)$. (6 pts)
2. Why is `BFS` **not** guaranteed to be optimal on graphs with unequal edge weights, and why does `B&B` require **strictly positive** operator costs ($c > 0$)? (4 pts)

---

## Part D: Quantitative & Applied Problems (2 × 20 pts = 40 pts)

### Question 9 (20 pts)
Consider a uniform search tree with branching factor $b = 4$, where the unique goal is located at the **rightmost leaf at depth $d = 5$** (Section 5.6).

1. Compute $N_{\le 5}$, the total number of nodes in the complete tree from depth $0$ up to depth $5$. (4 pts)
2. Compute $N_{\text{BFS}}$, the worst-case number of nodes generated by `BFS` (remembering that `BFS` tests for the goal upon extraction from `Frontier`). (6 pts)
3. Compute $N_{\text{ID}}$, the total number of nodes generated by `ID` (with step $k = 1$, running iterations $1, 2, 3, 4, 5$). Compare $N_{\text{ID}}$ with $N_{\text{BFS}}$ and explain why `ID` generates **fewer** nodes than `BFS` in this scenario. (6 pts)
4. Compute the percentage overhead of `ID` relative to $N_{\le 5}$ and compare it with the asymptotic ratio $\frac{1}{b-1}$. (4 pts)

---

### Question 10 (20 pts)
1. **Water Jugs `DFS` Trace (First 6 Steps):**
   Using the Slide 6 state-label mapping for the $70\text{ ml} / 50\text{ ml}$ Water Jugs problem:
   $$\text{A}=(0,0)\to\{\text{B},\text{C}\}, \quad \text{B}=(70,0)\to\{\text{A},\text{D}\}, \quad \text{C}=(0,50)\to\{\text{E},\text{A}\},$$
   $$\text{D}=(20,50)\to\{\text{B},\text{Z},\text{C}\}, \quad \text{E}=(50,0)\to\{\text{A},\text{H}\}, \quad \text{Z}=(20,0)\to\{\text{A},\text{T},\text{D}\}$$
   Trace the first **6 steps** of **`DFS` (`LIFO` + `Closed`)** starting from `A` (`Frontier = (A)`, `Closed = {}`). Present a table with columns: `Step`, `Frontier`, `Closed`, `Current`, and `Children / Note` (explicitly marking loops). (10 pts)

2. **`DFS B&B` Trace on a Weighted Search Tree:**
   Consider a directed weighted search tree rooted at $S$ with goal leaves $G_1, G_2, G_4$ (and non-goal internal nodes $A, B, C, D, E$):
   - $S \xrightarrow{4} A$, $\; S \xrightarrow{3} B$
   - $A \xrightarrow{8} G_1$, $\; A \xrightarrow{5} C$, $\; C \xrightarrow{2} G_2$
   - $B \xrightarrow{9} D$, $\; B \xrightarrow{4} E$, $\; D \xrightarrow{1} G_3$, $\; E \xrightarrow{7} G_4$
   Trace **`DFS B&B`** (children inserted left-to-right at the **front** of `Frontier`, `BestCost` initialized to $+\infty$). Show `Frontier` (with cumulative costs), `BestCost`, `Current`, and the action taken (expand, update `BestCost`, or **Pruned**) at each step until `Frontier` is empty. State the optimal goal and cost. (10 pts)

---

---

## Answer Key

### Part A: Multiple Choice
1. **B** — `dfs` prepends children (`ChildrenStates ^ Frontier`, `LIFO`), whereas `bfs` appends them (`Frontier ^ ChildrenStates`, `FIFO`). Because `BFS` checks `CurrentState not in FinalStates` upon **extraction**, all level-$d$ nodes preceding the goal are expanded, generating up to $b^{d+1} - b$ children at level $d+1$, giving $O(b^{d+1})$ space.
2. **C** — With step $k = 3$, iteration limits are $L \in \{3, 6, 9, \dots\}$. In iteration $L = 9$, `DFS` may encounter a deeper goal at depth $9$ before reaching depth $7$. By the bound $d^* \le d_{\text{found}} \le d^* + (k - 1)$, max depth is $7 + 3 - 1 = 9$.
3. **B** — `BiS` requires (1) **reversible transition operators** (to search backward from $G$) and (2) a **fully known goal state** (which fails for abstract/property-based goals like 8-Queens or checkmate).
4. **B** — The pseudocode checks `if CurrentCost < BestCost`, so any node with $g(n) \ge \text{BestCost}$ is **pruned**. `B&B` terminates **only** when `Frontier = {}` to prove optimality.

---

### Part B: Agree / Disagree with Justification
5.
   - **(1) DISAGREE.** A `Closed` set eliminates **only loops (cycles)**—revisiting an already-expanded state. In an infinite search space containing an infinite chain of distinct new states ($s_0 \to s_1 \to s_2 \to \dots$), no state repeats and `DFS` still gets trapped forever.
   - **(2) DISAGREE.** `IDS` achieves linear space complexity $O(bd)$ precisely because `bounded_dfs` runs **without** `Closed`. Adding a global `Closed` set stores up to $O(b^d)$ states, destroying `IDS`'s linear space advantage over `BFS`.

6.
   - **Two Extreme Cases of `B&B`:**
     - *Extreme Best Case (Optimal Pruning):* The globally optimal solution is found **first**, immediately pruning every subsequent subtree whose partial cost $\ge \text{BestCost}$.
     - *Extreme Worst Case (Zero Pruning):* Solutions are found in strictly decreasing cost order (e.g., $50, 46, \dots, 10$), so every intermediate node has cost below the current bound; **no pruning occurs** and `B&B` **degenerates into exhaustive `DFS`** ($O(b^m)$).
   - **Dynamic Programming Enhancement:** Instead of pruning only against the global `BestCost`, `B&B` + DP tracks the best cost seen to reach each intermediate state and prunes any more expensive path reaching the same state as a **redundant state**.

---

### Part C: Short Answer & Matching
7. **Matching:**
   - **1 $\to$ C** (`ID` / `IDS`)
   - **2 $\to$ E** (`BFS`)
   - **3 $\to$ A** (`B&B`)
   - **4 $\to$ B** (`BiS`)
   - **5 $\to$ D** (`DFS`)

8.
   - **(1) `ID` without `Closed` & Overhead:**
     - *Two reasons:* (a) The finite depth bound `depth` automatically prevents infinite loops; (b) maintaining `Closed` would require $O(b^d)$ space, destroying linear space $O(bd)$.
     - *Asymptotic overhead for $b = 10$:* $\frac{1}{b-1} = \frac{1}{9} \approx 11.1\%$ (Slide 50 intuition: $\frac{10^9}{10^{10}} = 10\%$). Because the final level dominates exponentially, time complexity remains $O(b^d)$.
   - **(2) Weighted Graphs & Positive Costs:**
     - `BFS` minimizes **depth (number of steps)**, not weighted path cost; a deeper path may have lower total weight.
     - `B&B` requires **strictly positive** costs ($c > 0$) so that $g(n)$ is **strictly monotonically increasing**; otherwise a descendant could have lower total cost than its ancestor, making pruning $g(n) \ge \text{BestCost}$ unsafe (losing optimality).

---

### Part D: Quantitative & Applied Problems
9.
   - **(1) Total nodes $N_{\le 5}$ ($b = 4, d = 5$):**
     $$N_{\le 5} = \frac{4^{5+1} - 1}{4 - 1} = \frac{4^6 - 1}{3} = \frac{4{,}096 - 1}{3} = 1{,}365\text{ nodes}$$
   - **(2) Worst-case `BFS` nodes:**
     - All $4^5 = 1{,}024$ nodes at depth $5$ except the rightmost goal ($4^5 - 1 = 1{,}023$ nodes) are expanded, generating $4 \times 1{,}023 = 4^6 - 4 = 4{,}092$ children at depth $6$:
       $$N_{\text{BFS}} = 1{,}365 + 4{,}092 = 5{,}457\text{ nodes}$$
   - **(3) Total `ID` nodes (step $1$, iterations $1..5$):**
     - $N_{\le 1} = 5$, $N_{\le 2} = 21$, $N_{\le 3} = 85$, $N_{\le 4} = 341$, $N_{\le 5} = 1{,}365$.
     - $N_{\text{ID}} = 5 + 21 + 85 + 341 + 1{,}365 = 1{,}817\text{ nodes}$.
     - *Comparison:* `ID` generates **fewer** nodes than `BFS` ($1{,}817 < 5{,}457$) because `ID` stops at depth $5$ and **never generates level $d+1 = 6$**.
   - **(4) Overhead relative to $N_{\le 5}$:**
     $$\frac{N_{\text{ID}} - N_{\le 5}}{N_{\le 5}} = \frac{1{,}817 - 1{,}365}{1{,}365} = \frac{452}{1{,}365} \approx 33.1\%$$
     which closely matches the asymptotic ratio $\frac{1}{b - 1} = \frac{1}{3} \approx 33.3\%$.

10.
    - **(1) Water Jugs `DFS` Trace (First 6 Steps):**

      | Step | Frontier | Closed | Current | Children / Note |
      |---|---|---|---|---|
      | 1 | `(A)` | `{}` | `A` | `B, C` |
      | 2 | `(B, C)` | `{A}` | `B` | `A, D` |
      | 3 | `(A, D, C)` | `{A, B}` | `A` | `(loop)` |
      | 4 | `(D, C)` | `{A, B}` | `D` | `B, Z, C` |
      | 5 | `(B, Z, C, C)` | `{A, B, D}` | `B` | `(loop)` |
      | 6 | `(Z, C, C)` | `{A, B, D}` | `Z` | `A, T, D` |

    - **(2) `DFS B&B` Trace:**

      | Step | Frontier (top on left) | `BestCost` | Current | Action |
      |---|---|---|---|---|
      | 1 | `<S:0>` | $+\infty$ | `S:0` | Expand $\to$ `A:4, B:3` |
      | 2 | `<A:4, B:3>` | $+\infty$ | `A:4` | Expand $\to$ `G1:12, C:9` |
      | 3 | `<G1:12, C:9, B:3>` | **$12$** | `G1:12` | **Goal 1** ($12 < +\infty \Rightarrow \text{BestCost} \leftarrow 12$) |
      | 4 | `<C:9, B:3>` | $12$ | `C:9` | Expand $\to$ `G2:11` |
      | 5 | `<G2:11, B:3>` | **$11$** | `G2:11` | **Goal 2** ($11 < 12 \Rightarrow \text{BestCost} \leftarrow 11$) |
      | 6 | `<B:3>` | $11$ | `B:3` | Expand $\to$ `D:12, E:7` |
      | 7 | `<D:12, E:7>` | $11$ | `D:12` | **Pruned** ($12 \ge 11$) |
      | 8 | `<E:7>` | $11$ | `E:7` | Expand $\to$ `G4:14` |
      | 9 | `<G4:14>` | $11$ | `G4:14` | **Pruned** ($14 \ge 11$) |
      | End | `<>` | **$11$** | — | **Optimal Goal: `G2` (path $S \to A \to C \to G_2$, cost $11$)** |
