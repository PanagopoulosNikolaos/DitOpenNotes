# 05 — Heuristic Search, Best-First & `A*` (Synthetic Practice Test)

> **Sources:** `Resources/Summaries/05_heuristic_search_best_first_astar_core_notes_en.md` and `Resources/Notes/05_heuristic_search_best_first_astar.md`
> **Course Pillar:** Pillar 2 — Problem Solving, Search, Heuristics, Games & `CSP`
> **Difficulty:** Medium
> **Total Questions:** 10 | **Total Points:** 100 | **Suggested Time:** 60 minutes

---

## Part A: Multiple Choice (4 × 5 pts = 20 pts)

### Question 1 (5 pts)
When using the **`8-Puzzle`** heuristics $h_1$ (*Misplaced Tiles*) and $h_2$ (*Sum of Manhattan Distances*) inside **`A*`**, why must the **blank tile** be excluded from the count, and how do $h_1$ and $h_2$ compare?

- **A.** Counting the blank tile underestimates the true cost $C^*(s)$, making `A*` incomplete; excluding it ensures $h_2(s) \le h_1(s) \le C^*(s)$.
- **B.** Counting the blank tile can **overestimate** $C^*(s)$ (a single move can fix both a numbered tile and the blank simultaneously, violating admissibility); excluding it guarantees $h_1(s) \le h_2(s) \le C^*(s)$, so **$h_2$ dominates $h_1$**.
- **C.** Counting the blank tile turns `A*` into `BestFS`; excluding it guarantees $h_1(s) = h_2(s) = C^*(s)$ for every state.
- **D.** Counting the blank tile violates completeness only when $b$ is infinite; $h_1$ and $h_2$ are incomparable in dominance.

---

### Question 2 (5 pts)
What are the **two structural differences** between **`Hill-Climbing` (`HC`)** and **`Best-First Search` (`BestFS`)**, and what termination condition applies in `HC` pseudocode when solving a **minimization** problem?

- **A.** `HC` uses a `FIFO` queue and a `Closed` set; for minimization, it fails when `hValue(CurrentState) >= hValue(bestChild)`.
- **B.** `HC` maintains a `Frontier` of size $k$ and a `Closed` set; for minimization, it fails only when `Frontier = {}`.
- **C.** `HC` maintains **neither a `Frontier` nor a `Closed` set** (keeping only the current state); for minimization, it fails when `hValue(CurrentState) <= hValue(bestChild)`.
- **D.** `HC` differs from `BestFS` only by sorting the `Frontier` in descending order; for minimization, it never terminates prematurely.

---

### Question 3 (5 pts)
In **`A*`**, when must the **goal test** be performed to preserve optimality, and under which **two conditions** is `A*` guaranteed to be **complete**?

- **A.** Upon **child generation**; complete whenever $h(n) = 0$ and the graph is acyclic.
- **B.** Upon **extraction** from `Frontier` (`best(Frontier)`); complete whenever the branching factor is **finite** ($b < \infty$) and every transition cost is **strictly positive** ($c(n,a,n') \ge \varepsilon > 0$).
- **C.** Upon **child generation**; complete whenever a `Closed` set is used without node reopening.
- **D.** Upon **extraction** from `Frontier`; complete only when the state space is finite and $h(n)$ is consistent.

---

### Question 4 (5 pts)
Which of the following accurately characterizes **`Beam Search` (`BS`)** (with beam width $k$) and **`Iterative-Deepening A*` (`IDA*`)**?

- **A.** `BS` keeps the top $k$ states ($O(kb)$ space; $k = 1 \equiv \text{HC}$, $k = \infty \to \text{BestFS}$) and is neither complete nor optimal; `IDA*` runs `DFS` with increasing **$f$-cost limits**, preserving completeness and optimality (with admissible $h$) in $O(bd)$ linear space.
- **B.** `BS` is complete and optimal for any $k \ge 2$; `IDA*` requires $O(b^d)$ space because it stores the entire `Closed` set.
- **C.** `BS` reduces to `A*` when $k = 1$; `IDA*` ignores $g(n)$ and bounds only $h(n)$.
- **D.** Both `BS` and `IDA*` have $O(1)$ space complexity and lose optimality on unit-cost grids.

---

## Part B: Agree / Disagree with Justification (2 × 10 pts = 20 pts)

### Question 5 (10 pts)
State whether you **AGREE** or **DISAGREE** with each statement and provide a concise technical justification (5 pts each):

1. *"Every admissible heuristic is consistent, so admissibility alone guarantees that `A*` with a Closed Set (without node reopening) always finds an optimal solution."*
2. *"Using a Closed Set eliminates `DFS`'s linear space complexity advantage, whereas using a Closed Set in `BFS` does not change `BFS`'s asymptotic space complexity."*

---

### Question 6 (10 pts)
Describe the **three classic pathologies** that cause **`Hill-Climbing` (`HC`)** to fail (*Local Maxima / Foothills*, *Plateau*, and *Ridges*). Then explain how **`Enforced Hill-Climbing` (`EHC`)** and **`Simulated Annealing` (`SA`)** each escape them—explicitly stating the `SA` acceptance probability formula for a worsening move ($\Delta > 0$ in minimization) and the effect of high vs. low temperature $t$.

---

## Part C: Short Answer & Matching (2 × 10 pts = 20 pts)

### Question 7 (10 pts)
Match each search scenario (1–5) with the most appropriate algorithm (A–E) (2 pts each):

| Scenario | Best-Fit Algorithm |
|---|---|
| 1. Weighted graph requiring a guaranteed optimal path with a `Closed` set (no reopening) and a consistent heuristic. | **A.** `Simulated Annealing` (`SA`) |
| 2. Unit-cost puzzle (e.g., `15-Puzzle`) requiring an optimal solution where `A*` exhausts RAM ($O(b^d)$). | **B.** `Best-First Search` (`BestFS`) |
| 3. Vast optimization space with $O(1)$ memory, needing probabilistic escape from local optima via cooling. | **C.** `A*` |
| 4. Heuristic search needing bounded $O(kb)$ memory by keeping only the $k$ most promising frontier states per level. | **D.** `IDA*` |
| 5. Fast greedy search guided solely by $h(s)$ using a `Frontier` and `Closed` set when optimality is not required. | **E.** `Beam Search` (`BS`) |

---

### Question 8 (10 pts)
1. Prove that the **Straight-Line Distance ($h_{\text{SLD}}$)** heuristic on a road map is **consistent** ($h(n) \le c(n, a, n') + h(n')$) using the Euclidean triangle inequality, and prove that consistency implies **$f(n)$ is non-decreasing** along every path. (6 pts)
2. Using the Romania map, briefly explain:
   - (a) Why `BestFS` **without a `Closed` set** traps in an infinite loop on `Iasi -> Fagaras` when $h(\text{Neamt}) = 120 < h(\text{Vaslui}) = 130$ and $h(\text{Iasi}) < 130$. (2 pts)
   - (b) Why `BestFS` returns a suboptimal route on `Arad -> Bucharest` ($450\text{ km}$ instead of $418\text{ km}$). (2 pts)

---

## Part D: Quantitative & Applied Problems (2 × 20 pts = 40 pts)

### Question 9 (20 pts)
1. **Admissible vs. Consistent Heuristic in `A*` (14 pts):**
   Consider the directed weighted graph with start $S$, goal $G$, edges:
   $$S \xrightarrow{2} A, \quad S \xrightarrow{6} B, \quad A \xrightarrow{1} B, \quad B \xrightarrow{9} G$$
   and heuristic values $h(S) = 7$, $h(A) = 9$, $h(B) = 2$, $h(G) = 0$.
   - (a) Compute the true optimal remaining cost $C^*(n)$ for every node, check whether $h$ is **admissible**, and check **consistency** on every edge (identifying the violating edge). (6 pts)
   - (b) Trace **`A*` with a `Closed` set (no node reopening)** step by step (`Step`, `Frontier`, `Closed`, `Extracted`, `Action`), showing that it returns a **suboptimal** path. Then state how **node reopening** (when $g_{\text{new}} < g_{\text{old}}$) or **tree search** recovers the optimal path. (8 pts)

2. **`Simulated Annealing` (`SA`) Acceptance Probability (6 pts):**
   In a minimization problem, the current state $s$ has $h(s) = 2$ and a randomly selected neighbor $s'$ has $h(s') = 5$. Compute $\Delta = h(s') - h(s)$ and the acceptance probability $P = e^{-\Delta/t}$ at temperatures $t = 6.0$ and $t = 1.5$ (given $e^{-0.5} \approx 0.6065$ and $e^{-2} \approx 0.1353$). Briefly interpret the numerical change as $t$ decreases.

---

### Question 10 (20 pts)
1. **Strict `A*` Tree Search on the Romania Map (`Arad -> Bucharest`, 12 pts):**
   Given road distances:
   - `Arad–Zerind`: $75$, `Arad–Sibiu`: $140$, `Arad–Timisoara`: $118$
   - `Sibiu–Oradea`: $151$, `Sibiu–Fagaras`: $99$, `Sibiu–R.Vilcea`: $80$
   - `Fagaras–Bucharest`: $211$, `R.Vilcea–Craiova`: $146$, `R.Vilcea–Pitesti`: $97$
   - `Pitesti–Craiova`: $138$, `Pitesti–Bucharest`: $101$
   and Straight-Line Distances $h_{\text{SLD}}$ to `Bucharest`:
   `Arad: 366`, `Zerind: 374`, `Sibiu: 253`, `Timisoara: 329`, `Oradea: 380`, `Fagaras: 178`, `R.Vilcea: 193`, `Craiova: 160`, `Pitesti: 98`, `Bucharest: 0`.
   Trace strict **`A*` tree search** (goal test upon **extraction**) from `Arad` until `Bucharest` is **extracted**. Present a table showing each step's extracted node (`g + h = f`), generated children (`g + h = f`), and the resulting `Frontier` (sorted by $f$). Explicitly explain why **`Fagaras`** must be expanded *before* `Bucharest` is extracted.

2. **`8-Puzzle` Heuristic Dominance ($h_1$ vs. $h_2$, 8 pts):**
   Consider initial state $S_0$ and goal state $G$ (excluding the blank tile):
   $$S_0 = \begin{bmatrix} 1 & 2 & 3 \\ 4 & 6 & 8 \\ 7 & \_ & 5 \end{bmatrix}, \qquad G = \begin{bmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \\ 7 & 8 & \_ \end{bmatrix}$$
   The true optimal solution cost is $C^*(S_0) = 5$ (`r -> u -> l -> d -> r`).
   - (a) Compute $h_1(S_0)$ (Misplaced Tiles) and $h_2(S_0)$ (Sum of Manhattan Distances). (2 pts)
   - (b) For each of the three depth-1 children (`u`, `l`, `r` — blank moves up, left, right), compute $f_1 = 1 + h_1$ and $f_2 = 1 + h_2$. (4 pts)
   - (c) Explain why `A*` using $h_1$ is **forced** to expand the suboptimal child `u`, whereas `A*` using $h_2$ never expands `u` or `l`. (2 pts)

---

---

## Answer Key

### Part A: Multiple Choice
1. **B** — A single slide can place both a numbered tile and the blank into their goal cells simultaneously; counting the blank can overestimate $C^*(s)$ (e.g., `[[1,2,3],[4,5,6],[7,_,8]]` has $C^* = 1$ but $h_1^{\text{with blank}} = h_2^{\text{with blank}} = 2 > 1$). Excluding the blank guarantees admissibility and $h_1(s) \le h_2(s) \le C^*(s)$, so $h_2$ dominates $h_1$.
2. **C** — `HC` keeps neither a `Frontier` nor a `Closed` set (only the current state, $O(1)$ space). Slide 26's `if hValue(CurrentState) >= hValue(bestChild)` assumes maximization; for minimization it flips to `<=`.
3. **B** — `A*` must test for a goal upon **extraction** so no cheaper path remains in `Frontier`. Completeness holds iff $b < \infty$ and $c(n,a,n') \ge \varepsilon > 0$ (ensuring finitely many nodes have $f(n) \le C^*$).
4. **A** — `BS` keeps at most $k$ best states per level ($O(kb)$ space, $k=1 \equiv \text{HC}$, $k=\infty \to \text{BestFS}$; incomplete, non-optimal). `IDA*` bounds `DFS` by an $f$-limit, achieving completeness and optimality (admissible $h$) in $O(bd)$ space.

---

### Part B: Agree / Disagree with Justification
5.
   - **(1) DISAGREE.** Consistency implies admissibility, but the **converse is false**. With an admissible-only (non-consistent) heuristic, $f(n)$ can drop along a path; `A*` with a `Closed` set (and no reopening) can close an intermediate node via a suboptimal path and later discard a strictly cheaper path through that node, returning a suboptimal solution.
   - **(2) AGREE.** Without a `Closed` set, `DFS` uses $O(bm)$ space; adding `Closed` stores every expanded state up to $O(b^m)$ (exponential). In `BFS`, `Frontier` already requires $O(b^{d+1})$ space while `Closed` stores $O(b^d)$, so total space remains $O(b^{d+1}) + O(b^d) = O(b^{d+1})$.

6.
   - **Three Pathologies of `HC`:**
     - *Local Maxima ("Foothills"):* A state strictly better than all immediate neighbors, yet worse than the global optimum; `HC` stops prematurely.
     - *Plateau:* A flat region where all immediate neighbors share the same $h$-value; no strictly better neighbor exists, causing `HC` to halt (or wander).
     - *Ridges:* A narrow sloping sequence of local maxima misaligned with available operators, causing zig-zagging or stalling.
   - **Escape Mechanisms:**
     - **`EHC` (`Enforced Hill-Climbing`):** When no strictly better immediate neighbor exists, runs **`BFS`** from the current state until finding the nearest state with a strictly better $h$-value (escaping plateaus/local optima at exponential `BFS` time/space cost).
     - **`SA` (`Simulated Annealing`):** Picks a random neighbor $s'$ and computes $\Delta = h(s') - h(s)$ (minimization). Better/equal moves ($\Delta \le 0$) are always accepted; worsening moves ($\Delta > 0$) are accepted with probability $P = e^{-\Delta/t}$. When $t$ is **high** ($t \gg \Delta$), $P \to 1$ (broad exploration escaping local optima); as $t \to 0^+$, $P \to 0$ (converges to greedy `HC` exploitation).

---

### Part C: Short Answer & Matching
7. **Matching:**
   - **1 $\to$ C** (`A*`)
   - **2 $\to$ D** (`IDA*`)
   - **3 $\to$ A** (`Simulated Annealing` / `SA`)
   - **4 $\to$ E** (`Beam Search` / `BS`)
   - **5 $\to$ B** (`Best-First Search` / `BestFS`)

8.
   - **(1) Consistency of $h_{\text{SLD}}$ & Monotonicity of $f$:**
     - Let $cl(n, n')$ be the Euclidean straight-line distance between neighboring cities $n$ and $n'$.
     - By the Euclidean triangle inequality: $h_{\text{SLD}}(n) \le cl(n, n') + h_{\text{SLD}}(n')$.
     - Because any road between $n$ and $n'$ is at least as long as the straight line: $cl(n, n') \le c(n, a, n')$.
     - Combining both yields $h_{\text{SLD}}(n) \le c(n, a, n') + h_{\text{SLD}}(n')$ (with $h_{\text{SLD}}(G) = 0$), proving **consistency**.
     - *Monotonicity of $f$:* Adding $g(n)$ to both sides of $h(n) \le c(n,a,n') + h(n')$ gives $g(n) + h(n) \le g(n) + c(n,a,n') + h(n') = g(n') + h(n')$, i.e., $f(n) \le f(n')$.
   - **(2) `BestFS` Failures on Romania:**
     - *(a) Infinite Loop (`Iasi -> Fagaras`):* From `Iasi`, `BestFS` generates `Neamt` ($120$) and `Vaslui` ($130$) and expands `Neamt` ($120 < 130$). `Neamt` connects only back to `Iasi` ($h < 130$). Without `Closed`, `Iasi` is re-inserted ahead of `Vaslui` and the search cycles forever (`Iasi -> Neamt -> Iasi -> ...`).
     - *(b) Suboptimality (`Arad -> Bucharest`):* At `Sibiu`, `BestFS` ignores $g(n)$ and expands `Fagaras` ($h=178 < 193 = h(\text{R.Vilcea})$), immediately reaching `Bucharest` via `Fagaras` with cost $140 + 99 + 211 = 450\text{ km}$, missing the optimal $418\text{ km}$ path through `R.Vilcea` and `Pitesti`.

---

### Part D: Quantitative & Applied Problems
9.
   - **(1a) True Optimal Costs, Admissibility & Consistency:**
     - $C^*(G) = 0$, $C^*(B) = 9$, $C^*(A) = 1 + 9 = 10$, $C^*(S) = \min(2 + 10,\; 6 + 9) = 12$ (optimal path: $S \to A \to B \to G$, cost $12$).
     - **Admissible: YES** — $h(S)=7 \le 12$, $h(A)=9 \le 10$, $h(B)=2 \le 9$, $h(G)=0 \le 0$.
     - **Consistency Check:**
       - $S \to A$: $7 \le 2 + 9 = 11$ (OK)
       - $S \to B$: $7 \le 6 + 2 = 8$ (OK)
       - $A \to B$: $9 \le 1 + 2 = 3$ (**VIOLATED** — $h$ is **inconsistent**)
       - $B \to G$: $2 \le 9 + 0 = 9$ (OK)

   - **(1b) `A*` Trace WITH `Closed` Set (No Reopening):**

     | Step | Frontier (sorted by $f = g + h$) | Closed | Extracted | Action |
     |---|---|---|---|---|
     | 1 | `[S(0+7=7)]` | `{}` | `S(7)` | Add `S` to `Closed`; expand $\to$ `A(2+9=11)`, `B(6+2=8)` |
     | 2 | `[B(8), A(11)]` | `{S}` | `B(8)` | Add `B` to `Closed`; expand $\to$ `G(15+0=15)` |
     | 3 | `[A(11), G(15)]` | `{S, B}` | `A(11)` | Add `A` to `Closed`; generates `B(3+2=5)` — **discarded** ($B \in \text{Closed}$) |
     | 4 | `[G(15)]` | `{S, B, A}` | `G(15)` | **Goal extracted — SUBOPTIMAL** ($S \to B \to G$, cost **$15 > 12$**) |

     - *Recovery with Reopening / Tree Search:* At Step 3, because $g_{\text{new}}(B) = 3 < g_{\text{old}}(B) = 6$, `B(3+2=5)` is **reopened** (inserted into `Frontier = [B(5), G(15)]`), extracted at Step 4 to generate `G(12+0=12)`, and `G(12)` is extracted at Step 5, returning the **optimal path $S \to A \to B \to G$ (cost $12$)**.

   - **(2) `Simulated Annealing` Acceptance Probability:**
     - $\Delta = h(s') - h(s) = 5 - 2 = +3 > 0$ (worsening move).
     - At $t = 6.0$: $P = e^{-3/6.0} = e^{-0.5} \approx \mathbf{0.6065}$ ($60.65\%$).
     - At $t = 1.5$: $P = e^{-3/1.5} = e^{-2} \approx \mathbf{0.1353}$ ($13.53\%$).
     - *Interpretation:* As temperature $t$ cools from $6.0$ to $1.5$, acceptance of the same worsening move drops sharply from $60.65\%$ to $13.53\%$, shifting `SA` from high-temperature **exploration** (escaping local minima) toward low-temperature **exploitation** (converging to `HC`).

10.
    - **(1) Strict `A*` Tree Search (`Arad -> Bucharest`):**

      | Step | Extracted (`g + h = f`) | Generated Children (`g + h = f`) | Resulting `Frontier` (sorted by $f$, lowest first) |
      |---|---|---|---|
      | 1 | `Arad (0+366=366)` | `Sibiu(140+253=393)`, `Timisoara(118+329=447)`, `Zerind(75+374=449)` | `[Sibiu:393, Timisoara:447, Zerind:449]` |
      | 2 | `Sibiu (140+253=393)` | `R.Vilcea(220+193=413)`, `Fagaras(239+178=417)`, `Arad(280+366=646)`, `Oradea(291+380=671)` | `[R.Vilcea:413, Fagaras:417, Timisoara:447, Zerind:449, Arad:646, Oradea:671]` |
      | 3 | `R.Vilcea (220+193=413)` | `Pitesti(317+98=415)`, `Craiova(366+160=526)`, `Sibiu(300+253=553)` | `[Pitesti:415, Fagaras:417, Timisoara:447, Zerind:449, Craiova:526, Sibiu:553, Arad:646, Oradea:671]` |
      | 4 | `Pitesti (317+98=415)` | `Bucharest(418+0=418)`, `R.Vilcea(414+193=607)`, `Craiova(455+160=615)` | `[Fagaras:417, Bucharest:418, Timisoara:447, Zerind:449, Craiova:526, Sibiu:553, R.Vilcea:607, Craiova:615, Arad:646, Oradea:671]` |
      | 5 | **`Fagaras (239+178=417)`** | `Bucharest(450+0=450)`, `Sibiu(338+253=591)` | `[Bucharest:418, Timisoara:447, Zerind:449, Bucharest:450, Craiova:526, Sibiu:553, Sibiu:591, ...]` |
      | 6 | **`Bucharest (418+0=418)`** | — (**Goal extracted!**) | **Optimal Path:** `Arad -> Sibiu -> R.Vilcea -> Pitesti -> Bucharest` (cost **$418\text{ km}$**) |

      - *Why `Fagaras` must be expanded before `Bucharest`:* Strict `A*` tests for the goal upon **extraction**, not generation. At Step 4, `Fagaras` has $f = 417 < 418 = f(\text{Bucharest})$; until `Fagaras` is expanded, `A*` cannot rule out a cheaper route through `Fagaras` of cost $417$.

    - **(2) `8-Puzzle` Dominance ($h_1$ vs. $h_2$):**
      - *(a) At $S_0$:* Misplaced tiles are `5, 6, 8` $\implies \mathbf{h_1(S_0) = 3}$. Manhattan distances: `5`: $|3-2|+|3-2|=2$, `6`: $|2-2|+|2-3|=1$, `8`: $|2-3|+|3-2|=2$ $\implies \mathbf{h_2(S_0) = 2 + 1 + 2 = 5}$.
      - *(b) Depth-1 children ($g = 1$):*
        - `u` (`[[1,2,3],[4,_,8],[7,6,5]]`): misplaced `5,6,8` $\Rightarrow h_1 = 3,\; \mathbf{f_1(u) = 4}$; Manhattan `5`:2, `6`:2, `8`:2 $\Rightarrow h_2 = 6,\; \mathbf{f_2(u) = 7}$.
        - `l` (`[[1,2,3],[4,6,8],[_,7,5]]`): misplaced `5,6,7,8` $\Rightarrow h_1 = 4,\; \mathbf{f_1(l) = 5}$; Manhattan `5`:2, `6`:1, `7`:1, `8`:2 $\Rightarrow h_2 = 6,\; \mathbf{f_2(l) = 7}$.
        - `r` (`[[1,2,3],[4,6,8],[7,5,_]]`): misplaced `5,6,8` $\Rightarrow h_1 = 3,\; \mathbf{f_1(r) = 4}$; Manhattan `5`:1, `6`:1, `8`:2 $\Rightarrow h_2 = 4,\; \mathbf{f_2(r) = 5}$.
      - *(c) Dominance Explanation:* Since `A*` must expand every node with $f(n) < C^* = 5$, under $h_1$ the suboptimal child `u` has $f_1(u) = 4 < 5$ and **must** be expanded. Under $h_2$ (which dominates $h_1$), both suboptimal children have $f_2 = 7 > 5$, so `A*` proceeds directly along `r` ($f_2 = 5$) without ever expanding `u` or `l`.
