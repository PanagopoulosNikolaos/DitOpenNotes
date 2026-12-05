# 05 — Exam-Ready Core Notes ("SOS"): Heuristic Search, `BestFS`, `HC` & `A*`
*Heuristic (Informed) Search, Best-First Search, Hill-Climbing & Algorithm `A*`*

> **Primary Sources:** `Lectures/lecture_05_heuristic_search_best_first_astar.pdf` (Slides 1–49) & `Resources/Notes/05_heuristic_search_best_first_astar.md`
> **Goal:** Concise, complete exam study guide covering all definitions, proofs, algorithms, worked examples, comparisons, and pitfalls from Lecture 05.

---

## 1. Core Concepts & Formal Definitions (SOS Foundation)

### 1.1 From Blind to Heuristic (Informed) Search (Slide 2)
- **Blind / Uninformed Search (`DFS`, `BFS`, `ID`):** Has no information about whether the path it follows leads toward a goal state. In large state spaces, this causes combinatorial explosion.
- **Heuristic / Informed Search:** Incorporates **domain-specific knowledge** via a heuristic mechanism that evaluates each candidate direction. Directions with high predicted value are preferred (equivalently, when estimating distance to the goal, the state $s$ with the **smallest** $h(s)$ is expanded).

### 1.2 Three-Way Distinction: Mechanism vs. Function vs. Value (Slides 3–4)
| Term | Formal Definition | Exam-Critical Remark |
|---|---|---|
| **Heuristic (Mechanism)** | A problem-specific, knowledge-based strategy used to aid rapid problem solving. | Need **not** be a mathematical function; it can be a procedural decision rule (e.g., Nearest Neighbor in `TSP`, Slide 8). |
| **Heuristic Function** | A function $h: S \to \mathbb{R}$ mapping the state space $S$ to real numbers (typically $\mathbb{R}_{\ge 0}$). | For every goal state $g \in G$, $h(g) = 0$. |
| **Heuristic Value** | The value $h(s)$ for a specific state $s$, expressing its estimated proximity to the nearest goal state. | It is an **approximate estimate**, **not** the true distance $C(s)^*$ — it can be inaccurate and mislead the search. |

### 1.3 Geometric Intuition: `BestFS` vs. `A*` (Slides 4, 32–33)
- **`BestFS`:** Evaluates each state $S$ solely by $h(S)$ (estimated remaining distance from $S$ to goal $G$). It ignores the path cost already incurred from the initial state $I$ to $S$.
- **`A*`:** Evaluates each state $S$ by $f(S) = g(S) + h(S)$, combining the **known actual distance** $g(S)$ from root $I$ with the **heuristic estimate** $h(S)$ to goal $G$.

### 1.4 Classic Heuristic Functions & Non-Functional Heuristic (Slides 5–8)
1. **Euclidean & Manhattan Distance in 2D Space (Slide 5):**
   For $S = (X_S, Y_S)$ and $F = (X_F, Y_F)$:
   $$d(S, F) = \sqrt{(X_S - X_F)^2 + (Y_S - Y_F)^2} \qquad \text{and} \qquad M_d(S, F) = |X_S - X_F| + |Y_S - Y_F|$$
   - In general, $d(S, F) \le M_d(S, F)$. On 4-directional orthogonal grids (no diagonals), $M_d$ provides a tighter (more informative) lower bound.
   - *Slide 5 numerical check:* $S=(5,4), F=(15,10) \Rightarrow d(S,F) = \sqrt{10^2 + 6^2} = \sqrt{136} \approx 11.66$, $M_d(S,F) = 10 + 6 = 16$.
2. **`N-Puzzle` Heuristics (`8-Puzzle` / `15-Puzzle`, Slides 6–7, 20):**
   - **$h_1(s)$ — Misplaced Tiles:** Number of tiles not in their goal positions.
   - **$h_2(s)$ — Sum of Manhattan Distances:** $h_2(s) = \sum_i (|r_i - r_i^*| + |c_i - c_i^*|)$.
   - **Critical Blank-Tile Note:** For the exact same `15-puzzle` state, Slide 6 **excludes** the blank ($h_1 = 11, h_2 = 26$), whereas Slides 7 and 20 **include** the blank ($h_1 = 12, h_2 = 28$). In strict **`A*` theory**, the blank **must never be counted**, because a single tile move fixes both a numbered tile and the blank simultaneously, which can overestimate $C^*$ and **violate admissibility** (see Example 3).
3. **Non-Functional Heuristic in `TSP` (Slide 8):**
   - **Nearest Neighbor Rule:** Always pick the closest unvisited city next.
   - *Slide 8 graph:* Edges $(\alpha,\beta)=8, (\alpha,\gamma)=5, (\alpha,\delta)=10, (\alpha,\varepsilon)=8, (\beta,\gamma)=7, (\beta,\delta)=6, (\beta,\varepsilon)=6, (\gamma,\delta)=9, (\gamma,\varepsilon)=3, (\delta,\varepsilon)=4$.
   - Starting at $\alpha$: $\alpha \xrightarrow{5} \gamma \xrightarrow{3} \varepsilon \xrightarrow{4} \delta \xrightarrow{6} \beta \xrightarrow{8} \alpha$, total cost **$26$**. Although optimal on this graph, Nearest Neighbor does **not** guarantee optimality in general.

---

## 2. Best-First Search (`BestFS`)

### 2.1 Mechanism & Properties (Slides 10–13, 47)
- **Idea:** Sorts the search frontier (`Frontier`) in ascending order of heuristic value $h(s)$ (in practice via a `min-heap` at $O(\log |Frontier|)$ per operation) and expands the node with **minimum $h(s)$** at each step (also called *Greedy Best-First Search*).
- **Advantage:** Follows the most promising path first, aiming for a **fast solution** (heavily dependent on heuristic quality).
- **Disadvantages:**
  - Exponential memory and time growth: **$O(b^m)$ space** and **$O(b^m)$ time** (large frontier + sorting overhead).
  - **Not optimal (inadmissible):** Ignores $g(s)$; stopping at the first solution does not guarantee optimality (Slides 10–11, 41–42).
  - **Completeness Nuance (SOS):**
    - Slide 10 calls it "complete" (assuming a **finite** state space + **Closed Set**), and Slide 11 notes it can be modified to find all solutions at the cost of speed.
    - The official comparison table on **Slide 47** marks it **No (not complete)**, because (a) without a Closed Set it gets trapped in infinite loops (e.g., `Iasi <-> Neamt`, Slides 43–44) and (b) in an **infinite** state space it can dive endlessly down a dead-end branch with low $h(s)$.

### 2.2 8-Step Procedure & Pseudocode (Slides 12–13)
1. Place the root (initial state) in the frontier.
2. If the frontier is empty, stop (failure).
3. Remove the first node from the frontier (`best(Frontier)`).
4. If the node is in `Closed`, go to step 2; otherwise add it to `Closed`.
5. If the node is a goal state, print the solution and stop.
6. Expand the node and add its children to the frontier.
7. Reorder the frontier by the heuristic function so the best state ($\min h$) is at the front.
8. Go to step 2.

```text
algorithm bestfs(InitialState, FinalStates)
begin
    Closed <- {};
    Frontier <- <Heuristic(<InitialState>)>;
    CurrentState <- best(Frontier);
    while CurrentState not in FinalStates do
        Frontier <- delete(CurrentState, Frontier);
        if CurrentState not in Closed then
        begin
            Children <- Expand(CurrentState);
            Frontier <- Frontier ^ Heuristic(Children);
            Closed <- Closed U {CurrentState};
        end;
        if Frontier = {} then return fail;
        CurrentState <- best(Frontier);
    endwhile;
    return success;
end.
```

---

## 3. Hill-Climbing (`HC`) & Local Search

### 3.1 Architecture, Analogy & Pseudocode (Slides 23–26)
- **Two Fundamental Differences from `BestFS` (Slide 23):**
  1. **No search frontier** (retains **only 1 current node** at all times).
  2. **No Closed Set.**
- **Analogy (Slide 24):** *Mountaineer in dense fog* — inspects only immediate neighbors, moves to the best one (provided it is **strictly** better than the current state), and remembers no alternative paths.
- **Advantage:** **Zero (constant $O(1)$) memory requirements** and very fast execution.
- **Disadvantages:** Cannot backtrack, may revisit states (if sideways moves are allowed), **incomplete**, and **not optimal**.

```text
algorithm hc(InitialState, FinalState)
begin
    CurrentState <- InitialState;
    while CurrentState != FinalState do
        Children <- Expand(CurrentState);
        if Children = {} then return failure;
        bestChild <- best(Heuristic(Children));
        if hValue(CurrentState) >= hValue(bestChild)   /* Maximization (Slide 26) */
            then return failure;
            else CurrentState <- bestChild;
        endif;
    endwhile;
    return success;
end.
```
> **WARNING (Inequality Direction Trap):** Slide 26's pseudocode assumes **maximization** (`hValue(CurrentState) >= hValue(bestChild) -> failure`). When $h(s)$ measures **distance or conflicts to minimize** (e.g., `4-Queens`), flip the failure test to `hValue(CurrentState) <= hValue(bestChild)`.

### 3.2 The 3 Classic Pathologies of `HC` (Slides 24, 27)
1. **Hills / Local Maxima ("Foothills"):** Peaks better than all immediate neighbors yet inferior to the global optimum — `HC` halts prematurely.
2. **Plateau:** Flat region where all neighboring states share the **same** $h$ value — no ascent visible, causing `HC` to stop (or wander aimlessly).
3. **Ridges:** Sequence of local maxima along a narrow sloping ridge misaligned with the available operators — causes zig-zagging or stalling.

### 3.3 The 5 Improvements / Variants of `HC` (Slides 27–28)
| Variant | Mechanism | How It Handles Pathologies / Cost |
|---|---|---|
| **1. Random Restarts** | Repeatedly runs `HC` from newly generated random initial states. | With success probability $p$ per run, expected restarts = $1/p$ (e.g., `8-Queens`: $p \approx 0.14 \Rightarrow \approx 7$ restarts). |
| **2. Enforced Hill-Climbing (`EHC`)** | When no strictly better immediate neighbor exists, runs **`BFS`** until the nearest strictly better state is found. | Escapes plateaus and local optima, though the embedded `BFS` can require exponential memory/time. |
| **3. Simulated Annealing (`SA`)** | Picks a **random** neighbor $s'$ and computes $\Delta = h(s') - h(s)$ (minimization). If $\Delta \le 0$, moves with probability $1$; otherwise moves with probability **$P = e^{-\Delta/t}$** (and rejects with $1 - e^{-\Delta/t}$). | Mimics physical crystal annealing. High temperature $t \Rightarrow e^{-\Delta/t} \to 1$ (broad exploration, escapes local minima); low $t \to 0^+ \Rightarrow e^{-\Delta/t} \to 0$ (converges to `HC`). Space $O(1)$. |
| **4. Beam Search (`BS`)** | Like `HC`, but keeps the **$k$ best** states in the frontier ($k$ constant). | Space $O(k \cdot b)$. Special cases: $k=1 \equiv \text{HC}$, $k=\infty \to \text{BestFS}$. |
| **5. Tabu Search (`TS`)** | Maintains a bounded list of size $L$ of recently visited (`tabu`) states/moves. | Allows worsening moves to escape local optima while forbidding immediate return to recent states (prevents cycles). |

---

## 4. Algorithm `A*` & Theoretical Guarantees (High-Priority SOS)

### 4.1 Evaluation Function & Special Cases (Slides 32–35)
`A*` works like `BestFS`, except it orders the frontier by:
$$f(s) = g(s) + h(s)$$
where $g(s)$ is the **actual known path cost** from the initial state to $s$, and $h(s)$ is the **heuristic estimate** from $s$ to the goal.
- **Critical Rule:** The goal test is performed **upon extraction** from the frontier (never upon child generation!).
- **Special Cases:**
  - $h(n) = 0 \Rightarrow f(n) = g(n)$: reduces to `Uniform-Cost Search` (`Dijkstra`), or `BFS` if all edge costs are $1$.
  - Ignoring $g(n) \Rightarrow f(n) = h(n)$: reduces to `BestFS` (loses optimality).
  - $h(n) = C(n)^*$ (perfect heuristic): goes straight to the goal in $O(d)$ time.
  - $h(n) > C(n)^*$ (inadmissible): may run faster, but **loses the optimality guarantee**.

### 4.2 Admissibility, Completeness & Optimality Proof (Slides 34–35)
- **Admissible Heuristic:** Never overestimates the true optimal cost $C(n)^*$ to the goal (always **optimistic** / an underestimate):
  $$h(n) \le C(n)^* \quad \forall n \in S \qquad (\text{so } h(g) = 0 \text{ for } g \in G)$$
- **`A*` Completeness (Slide 35):** Complete if and only if: (1) branching factor $b$ is **finite** ($b < \infty$) and (2) every transition cost is **strictly positive** ($c(n, a, n') \ge \varepsilon > 0$). *(Because only finitely many nodes have $f(n) \le C^*$.)*
- **`A*` Optimality in Tree Search (Proof by Contradiction):**
  1. Suppose `A*` extracts a suboptimal goal $G_2$ with $g(G_2) > C^*$, where $C^*$ is the optimal cost. Since $h(G_2)=0$, $f(G_2) = g(G_2) > C^*$.
  2. Just before $G_2$ is extracted, some node $n$ on an optimal path to an optimal goal $G_1$ must reside in the frontier.
  3. By admissibility: $f(n) = g(n) + h(n) \le g(n) + C(n)^* = C^* < f(G_2)$.
  4. **Contradiction:** `A*` always extracts the node with minimum $f$, so $n$ must be extracted before $G_2$. Thus the first goal extracted has cost $C^*$.

### 4.3 Consistency & The Straight-Line Distance Proof (SOS — Slides 45–46)
- **Consistent / Monotonic Heuristic:** Satisfies the **triangle inequality** for every transition $n \xrightarrow{a} n'$ of cost $c(n, a, n')$:
  $$h(n) \le c(n, a, n') + h(n') \qquad (\text{with } h(g) = 0)$$
- **Proof for Straight-Line Distance $h_{\text{SLD}}$ (Slides 45–46 — memorize verbatim):**
  1. **Is it admissible?** Yes, because the straight-line distance between two points in the plane is less than or equal to the length of any road path, so $h(n) \le C(n)^*$ for all $n$. **What this guarantees:** Optimality of `A*` (in tree search).
  2. **Is it consistent?** Yes. Let $n, n'$ be two neighboring cities with heuristics $h(n), h(n')$ to goal $G$, and let $cl(n, n')$ denote the straight-line (Euclidean) distance between $n$ and $n'$:
     - By the triangle inequality of the Euclidean metric:
       $$h(n) \le cl(n, n') + h(n') \qquad (1)$$
     - Since the actual road length is at least the straight-line distance:
       $$cl(n, n') \le c(n, a, n') \qquad (2)$$
     - Combining $(1)$ and $(2)$:
       $$h(n) \le c(n, a, n') + h(n')$$
- **Three Key Consequences of Consistency (Why it is useful — Slide 45(c)):**
  1. **Every consistent heuristic is admissible** (by induction along an optimal path). The converse is **false** (see Example 5).
  2. **Monotonicity of $f$:** Along every path, $f(n') = g(n) + c(n,a,n') + h(n') \ge g(n) + h(n) = f(n)$ ($f$-values are non-decreasing).
  3. **Optimality with a Closed Set (`Graph Search`):** The first time a node $n$ is extracted from the frontier, the optimal path to $n$ has already been found. Thus `A*` remains **optimal even with a Closed Set**, with no need to ever reopen closed nodes!

### 4.4 Dominance, Problem Relaxation & `IDA*` (Supplementary SOS)
- **Dominance:** If two admissible heuristics satisfy $h_2(n) \ge h_1(n)$ for all $n$, then $h_2$ **dominates** $h_1$, and `A*` with $h_2$ never expands more nodes than with $h_1$ (barring tie-breaking at $f=C^*$). Moreover, $h(n) = \max\{h_1(n), \dots, h_k(n)\}$ remains admissible (or consistent) and dominates each component.
- **Problem Relaxation:** Removing constraints from problem operators produces a relaxed problem whose exact optimal cost is a **guaranteed admissible and consistent heuristic**:
  - In `8-puzzle`, a tile moves from $A$ to $B$ iff (1) $A, B$ are adjacent AND (2) $B$ is blank. Removing (2) yields **$h_2$ (Manhattan)**; removing both (1) and (2) yields **$h_1$ (Misplaced Tiles)**. Thus $h_1(s) \le h_2(s) \le C(s)^*$.
- **`A*` Memory Bottleneck & `IDA*`:** `A*`'s node expansions stay exponential unless $|h(n)-C(n)^*| \le O(\log C(n)^*)$ — in practice, `A*` **runs out of memory long before time** ($O(b^d)$). **`IDA*`** (`Iterative-Deepening A*`) replaces `IDS`'s depth limit with an **$f$-cost limit** (initialized to $f(I)$ and raised each iteration to the smallest $f$ among pruned nodes), preserving completeness and optimality in **linear $O(bd)$ space**.

---

## 5. Comparative Analysis & The 4 Closed-Set Exam Questions (Slides 47–48)

### 5.1 Official Performance Table (Slide 47)
($b$: branching factor, $d$: depth of shallowest/optimal solution, $m$: maximum depth of state space)

| Algorithm | Complete | Optimal | Time Complexity | Space Complexity |
|---|---|---|---|---|
| **`BFS`** | Yes, if $b < \infty$ | Yes, if cost is an increasing function of depth | $O(b^{d+1})$ | $O(b^{d+1})$ |
| **`DFS`** | No | No (if cost is an increasing function of depth) | $O(b^m)$ | $O(bm)$ |
| **`IDS`** | Yes, if $b < \infty$ | Yes, if cost is an increasing function of depth | $O(b^d)$ | $O(bd)$ |
| **`BestFS`** | No | No | $O(b^m)$ | $O(b^m)$ |

### 5.2 Extended Comparison of Heuristic & Local Search Algorithms
| Algorithm | Criterion / Memory | Complete | Optimal | Time (Worst) | Space (Worst) |
|---|---|---|---|---|---|
| **`BestFS`** | $h(s)$ (Frontier + Closed) | No *(Yes if finite + Closed)* | No | $O(b^m)$ | $O(b^m)$ |
| **`HC`** | $h(s)$ ($1$ node, no Closed) | No | No | $O(b \cdot L)$ / $\infty$ | $O(1)$ *(or $O(b)$)* |
| **`EHC`** | $h(s)$ + `BFS` when stuck | No *(general)* | No | Exponential (`BFS`) | Exponential (`BFS`) |
| **`SA`** | $h(s)$, $P = e^{-\Delta/t}$ | No *(finite time)* | Asymptotically *(slow cooling)* | Cooling schedule | $O(1)$ |
| **`BS`** | $h(s)$, top $k$ states | No | No | $O(k \cdot b \cdot m)$ | $O(k \cdot b)$ |
| **`TS`** | $h(s)$ + `Tabu` list ($L$) | No | No | Step limit | $O(L)$ |
| **`A*`** | $f(s) = g(s) + h(s)$ | Yes *(if $b<\infty, c>0$)* | Yes *(adm. $h$ tree; cons. $h$ Closed)* | Exponential ($O(b^d)$) | Exponential ($O(b^d)$) |
| **`IDA*`** | $f(s) = g(s) + h(s)$ + `DFS` $f$-limit | Yes *(if $b<\infty, c>0$)* | Yes *(admissible $h$)* | Exponential | $O(bd)$ |

### 5.3 SOS: The 4 Performance Questions on the Closed Set (Slide 48)
| # | Statement ("Agree or Disagree?") | Verdict | Rigorous Justification |
|---|---|---|---|
| **1** | *When a Closed Set is used, `DFS` can never get trapped in infinite paths.* | **DISAGREE** | A Closed Set only prevents **cycles/loops** (revisiting already expanded states). In an **infinite** state space containing an infinite acyclic path ($s_0 \to s_1 \to s_2 \to \dots$, all distinct), `DFS` dives forever. |
| **2** | *Using a Closed Set eliminates `DFS`'s linear space complexity advantage.* | **AGREE** | Without a Closed Set, `DFS` uses $O(bm)$ space. With a Closed Set, it must store every expanded state, blowing space up to exponential **$O(b^m)$**. |
| **3** | *Using a Closed Set in `BFS` does not change its space complexity.* | **AGREE** | `BFS`'s frontier already holds $O(b^{d+1})$ nodes, and the Closed Set stores $1 + b + \dots + b^d = O(b^d)$. Total space is $O(b^{d+1}) + O(b^d) = O(b^{d+1})$ (asymptotically unchanged). |
| **4** | *Using a Closed Set in `IDS` does not change its space complexity.* | **DISAGREE** | `IDS` achieves linear $O(bd)$ space precisely because it omits a Closed Set. Adding a Closed Set stores all expanded states up to depth $d$, inflating space to exponential **$O(b^d)$**. |

---

## 6. Essential Worked Examples (Exam Blueprints)

### Example 1: `BestFS` on Abstract Tree $a \to g$ (Slide 14)
- **Tree:** `a` $\to$ `{b:5, c:3}`, `c` $\to$ `{h:8, i:6}`, `b` $\to$ `{d:7, e:9, f:2}`, `f` $\to$ `{l:8, g:0}`.
- **Trace:**
  1. Expand `a` $\Rightarrow$ `Frontier = <c:3, b:5>`, `Closed = {a}`.
  2. Expand `c` ($3<5$) $\Rightarrow$ `Frontier = <b:5, i:6, h:8>`, `Closed = {a, c}`.
  3. Expand `b` ($5<6<8$, **course correction**) $\Rightarrow$ `Frontier = <f:2, i:6, d:7, h:8, e:9>`, `Closed = {a, c, b}`.
  4. Expand `f` ($h=2$) $\Rightarrow$ `Frontier = <g:0, i:6, d:7, h:8, l:8, e:9>`, `Closed = {a, c, b, f}`.
  5. Extract `g` ($h=0$) $\Rightarrow$ **Goal**, path $a \to b \to f \to g$.

### Example 2: `BestFS` on a Maze with Manhattan Distance (Slides 15–18)
**Maze 2 (Slides 17–18):** $S=(7,4)$, $F=(9,3)$, $h(X,Y) = |X-9| + |Y-3|$, 4 orthogonal moves, listing only children not in `Closed`:

| Step | Frontier (`X-Y:h`) | Closed Set | Current | Children Not in Closed |
|---|---|---|---|---|
| 1 | `7-4:3` | `{}` | `7-4` | `7-3:2, 7-5:4` |
| 2 | `7-3:2, 7-5:4` | `{7-4}` | `7-3` | `6-3:3` |
| 3 | `6-3:3, 7-5:4` | `{7-4, 7-3}` | `6-3` | `-` *(dead end)* |
| 4 | `7-5:4` | `{7-4, 7-3, 6-3}` | `7-5` | `8-5:3` |
| 5 | `8-5:3` | `{7-4, 7-3, 6-3, 7-5}` | `8-5` | `9-5:2` |
| 6 | `9-5:2` | `{7-4, 7-3, 6-3, 7-5, 8-5}` | `9-5` | `9-4:1, 10-5:3` |
| 7 | `9-4:1, 10-5:3` | `{7-4, 7-3, 6-3, 7-5, 8-5, 9-5}` | `9-4` | `9-3:0, 10-4:2` |
| 8 | `9-3:0, 10-4:2, 10-5:3` | `{7-4, 7-3, 6-3, 7-5, 8-5, 9-5, 9-4}` | `9-3` | **goal** |

- **Solution:** $(7,4) \to (7,5) \to (8,5) \to (9,5) \to (9,4) \to (9,3)$ (length $5$, optimal; $7$ expansions due to temporary detour into dead end `(7,3) -> (6,3)`).
- *(Note on Maze 1, Slides 15–16, $S=(5,5) \to F=(9,3)$: Slide 16's table contains minor typos `5-4:7` for `5`, `6-2:3` for `4`, `7-4:4` for `3`, `+7-2` for `+7-4`, and omits `10-5:3`, yet the resulting 8-step path $5\text{-}5 \to 5\text{-}4 \to 6\text{-}4 \to 7\text{-}4 \to 7\text{-}5 \to 8\text{-}5 \to 9\text{-}5 \to 9\text{-}4 \to 9\text{-}3$ is identical. On exams always compute $|X-X_F|+|Y-Y_F|$ exactly.)*

### Example 3: `8-Puzzle` — `BestFS`, Blank-Tile Counterexample & Dominance of $h_2$ over $h_1$ (Slides 19–21)
- **Blank-tile operators:** `l` (left), `d` (down), `r` (right), `u` (up).
- **`BestFS` (Slide 20, using $h_1$ + blank):** From `[[_,1,3],[4,2,5],[7,8,6]]` ($h=5$) $\xrightarrow{r}$ ($h=4$, vs. `d`: $h=6$) $\xrightarrow{d}$ ($h=3$, vs. `r`: $h=5$) $\xrightarrow{r}$ ($h=2$, vs. `l,d`: $h=4$) $\xrightarrow{d}$ `[[1,2,3],[4,5,6],[7,8,_]]` ($h=0$, goal). Only **$4$ expansions** vs. dozens of nodes in the full depth-4 `BFS` tree (Slide 21).
- **Blank-Tile Counterexample (Admissibility Violation):** For $s_{\text{test}} = [[1,2,3],[4,5,6],[7,\_,8]]$, one move `r` reaches the goal ($C^* = 1$). Counting the blank marks both `8` and the blank as misplaced $\Rightarrow h_1^{\text{with blank}} = 2 > 1 = C^*$ and $h_2^{\text{with blank}} = 2 > 1 = C^*$ (**inadmissible**!).
- **Dominance of $h_2$ over $h_1$ in `A*` (blank excluded):** For $S_0 = [[1,2,3],[4,6,8],[7,\_,5]]$, we get $h_1(S_0) = 3$ (tiles `5,6,8`) and $h_2(S_0) = 2+1+2 = 5 = C^*$. `A*` with $h_2$ solves (`r -> u -> l -> d -> r`) in **$6$ extractions** (zero wasted expansions), whereas with $h_1$ it must also expand the suboptimal branch `u` ($f=1+3=4 < 5$), requiring **$9$ extractions**.

### Example 4: Romania Map — `BestFS` vs. `A*` & Infinite Loop (SOS — Slides 36–44)
- **Key data (`Arad` $\to$ `Bucharest`):**
  - Edges: `Arad-Zerind(75)`, `Arad-Sibiu(140)`, `Arad-Timisoara(118)`, `Sibiu-Oradea(151)`, `Sibiu-Fagaras(99)`, `Sibiu-R.Vilcea(80)`, `Fagaras-Bucharest(211)`, `R.Vilcea-Craiova(146)`, `R.Vilcea-Pitesti(97)`, `Pitesti-Craiova(138)`, `Pitesti-Bucharest(101)`.
  - $h_{\text{SLD}}$: `Arad:366`, `Zerind:374`, `Sibiu:253`, `Timisoara:329`, `Oradea:380`, `Fagaras:178`, `R.Vilcea:193`, `Craiova:160`, `Pitesti:98`, `Bucharest:0`.
- **1. `BestFS` Non-Optimality (Slides 37, 42):**
  - `Arad(366)` $\to$ `Sibiu(253)` $\to$ `Fagaras(178 < 193)` $\to$ `Bucharest(0)`.
  - `BestFS` cost: $140 + 99 + 211 =$ **$450\text{ km}$** (NOT optimal, because it ignores the steep road cost `Fagaras-Bucharest = 211`).
- **2. Optimal `A*` Execution without Closed Set (Slide 40 + Strict `A*`):**

| Step | Extracted Node ($f = g + h$) | Generated Children ($g + h = f$) | Frontier (Front) |
|---|---|---|---|
| 1 | `Arad` ($0+366=366$) | `Zerind(449)`, `Sibiu(393)`, `Timisoara(447)` | `Sibiu:393, Timisoara:447, Zerind:449` |
| 2 | `Sibiu` ($140+253=393$) | `Oradea(671)`, `Fagaras(417)`, `R.Vilcea(413)`, `Arad(646)` | `R.Vilcea:413, Fagaras:417, ...` |
| 3 | `R.Vilcea` ($220+193=413$) | `Craiova(526)`, `Pitesti(415)`, `Sibiu(553)` | `Pitesti:415, Fagaras:417, ...` |
| 4 | `Pitesti` ($317+98=415$) | `Bucharest(418)`, `R.Vilcea(607)`, `Craiova(615)` | **`Fagaras:417`**, `Bucharest:418, ...` |
| 5 | **`Fagaras` ($239+178=417$)** | `Sibiu(591)`, `Bucharest(450)` | **`Bucharest:418`**, `Timisoara:447, ...` |
| 6 | **`Bucharest` ($418+0=418$)** | — (**GOAL & OPTIMAL**) | Path: `Arad->Sibiu->R.Vilcea->Pitesti->Bucharest` (**$418\text{ km}$**) |

  > **Critical Slide 40 Note:** Slide 40 halts at Step 4 as soon as `Bucharest(418)` is generated. In **strict `A*`**, the goal test happens on **extraction**, so `Fagaras(417)` **must** be expanded in Step 5 (since $417 < 418$ and a hypothetical road of length $178$ from `Fagaras` to `Bucharest` could yield total cost $417$). Always state Step 5 explicitly on exams!

- **3. `BestFS` Infinite Loop without Closed Set (`Iasi` $\to$ `Fagaras`, Slides 43–44):**
  - Given $h(\text{Neamt}) = X_1 = 120 < X_2 = 130 = h(\text{Vaslui})$.
  - `Iasi(x)` generates `Neamt(120)` and `Vaslui(130)`. `Neamt(120)` is chosen, whose only neighbor is `Iasi(x)` (with $x < 130$). `Iasi` is chosen again ahead of `Vaslui`, regenerating `Neamt(120)` and `Vaslui(130)` $\Rightarrow$ **infinite loop** $\text{Iasi} \to \text{Neamt} \to \text{Iasi} \to \text{Neamt} \to \dots$.

### Example 5: Admissible but Inconsistent Heuristic — Why `A*` + Closed Set Fails (Theoretical SOS)
- **Graph:** Edges $S \xrightarrow{1} A$, $S \xrightarrow{4} B$, $A \xrightarrow{2} B$, $B \xrightarrow{10} G$. Heuristics: $h(S)=10, h(A)=10, h(B)=1, h(G)=0$.
- **True optimal costs:** $C(G)^*=0, C(B)^*=10, C(A)^*=12, C(S)^*=13$ (path $S \to A \to B \to G$).
- **Checks:**
  - **Admissible:** $10\le 13$, $10\le 12$, $1\le 10$, $0\le 0$ $\Rightarrow$ **YES**.
  - **Consistent:** On edge $A \to B$: $h(A) = 10 \not\le c(A,B) + h(B) = 2 + 1 = 3$ $\Rightarrow$ **NO** ($f$ drops from $f(A)=11$ to $f(B)=4$!).
- **`A*` WITH Closed Set (no reopening):** `S(10)` $\to$ `A(11), B(5)` $\to$ extracts `B(5)` with $g=4$ (closes `B`!), generates `G(14)` $\to$ extracts `A(11)`, generates `B(3+1=4)` which is **discarded** since $B \in \text{Closed}$ $\to$ extracts `G(14)` (**SUBOPTIMAL** $14 > 13$!).
- **`A*` WITHOUT Closed Set (Tree Search):** `B(4)` via $S \to A$ is re-expanded normally, generating `G(13)` and extracting `G(13)` (**OPTIMAL**).

### Example 6: Local Search on `4-Queens` (`HC`, `EHC`, `SA`, Slides 29–30)
- **Model:** 1 queen per column $(r_1, r_2, r_3, r_4)$ ($1$ = bottom row), $4 \times 3 = 12$ neighbors per step, $h(s)$ = number of unique mutually attacking queen pairs.
- **Successful `HC` Run (Slide 30):**
  $$(1,1,1,1)\;[h=6] \longrightarrow (1,4,1,1)\;[h=3] \longrightarrow (2,4,1,1)\;[h=1] \longrightarrow (2,4,1,3)\;[h=0\text{ — Solution!}]$$
  *(Note: on `8-Queens`, plain `HC` gets stuck on $\approx 86\%$ of random starts.)*
- **`HC` Trap & `EHC` Escape:** From $s_0 = (1,3,4,2)$ ($h=1$, conflict `{Q2, Q3}`), the best among all $12$ neighbors is $(1,1,4,2)$ with $h=1$ (all others have $h \in \{2,3,4\}$). Because no neighbor has $h < 1$ (**plateau**), plain `HC` **fails**. **`EHC`** runs `BFS` and at depth $2$ (via `(1,1,4,2)`) discovers $s^* = (3,1,4,2)$ with **$h=0$**.
- **`SA` Probability Calculation:** For a random worse neighbor $s'=(1,3,4,1)$ with $h(s')=3$: $\Delta = 3 - 1 = +2 > 0$, so $P(\text{accept}) = e^{-2/t}$:
  - $t = 5.0 \Rightarrow P = e^{-0.4} \approx 67.03\%$ (reject $32.97\%$) — broad exploration.
  - $t = 2.0 \Rightarrow P = e^{-1} \approx 36.79\%$ (reject $63.21\%$).
  - $t = 0.5 \Rightarrow P = e^{-4} \approx 1.83\%$ (reject $98.17\%$) — converges to greedy `HC`.

---

## 7. Common Pitfalls, SOS Checklist & Quick-Reference Table

### 7.1 The 7 Most Common Exam Traps
1. **Premature `A*` termination on generation:** Never stop as soon as a goal is generated as a child — stop **only when the goal is extracted** with minimum $f$ from the frontier (`Fagaras:417` before `Bucharest:418`!).
2. **Confusing Admissibility with Consistency:** Admissibility ($h \le C^*$) $\to$ optimality in **tree search**. Consistency ($h(n) \le c(n,a,n') + h(n')$) $\to$ optimality **with a Closed Set**. Consistency $\Rightarrow$ Admissibility, but **not** vice versa.
3. **Misanswering the 4 Slide 48 Questions:** A `Closed Set` does **not** protect `DFS` from infinite acyclic paths (`Disagree`), **destroys** `DFS`'s $O(bm)$ space (`Agree`), does **not** change `BFS`'s $O(b^{d+1})$ space (`Agree`), and **destroys** `IDS`'s $O(bd)$ space (`Disagree`).
4. **Wrong inequality direction in `HC`:** Always check whether the problem **maximizes** ($h_{\text{cur}} \ge h_{\text{best}} \to \text{fail}$) or **minimizes** ($h_{\text{cur}} \le h_{\text{best}} \to \text{fail}$).
5. **Counting the blank tile in `8/15-Puzzle`:** Exclude the blank in $h_1, h_2$ whenever an **admissible** heuristic for `A*` is required.
6. **Wrong sign in `Simulated Annealing`:** For minimization, $\Delta = h(s') - h(s)$: accept immediately if $\Delta \le 0$, otherwise accept with probability $e^{-\Delta/t} \in (0,1)$ (never $e^{+\Delta/t} > 1$!).
7. **Maze trace bookkeeping:** Explicitly state neighbor order, update `Closed` immediately on expansion, and clearly mark `(loop)` or `-` (dead end).

### 7.2 Rapid SOS Exam Checklist (Must-Know Items)
- [ ] **Proof of admissibility & consistency** of $h_{\text{SLD}}$ using $cl(n, n')$, plus what each guarantees (Slides 45–46).
- [ ] **Performance Table** for `BFS`, `DFS`, `IDS`, `BestFS` (Slide 47) & the **4 Closed-Set questions** (Slide 48).
- [ ] **Full `BestFS` vs. `A*` trace** on the Romania map (`450` vs. `418` + `Fagaras:417`) and the `Iasi <-> Neamt` loop (Slides 36–44).
- [ ] **4-column `BestFS` maze trace table** with Manhattan distance (Slides 15–18).
- [ ] **`HC`: 3 pathologies** (hills, plateaus, ridges) & **5 improvements** (`Random Restarts`, `EHC`, `SA` with $e^{-\Delta/t}$, `BS`, `TS`) (Slides 23–28).
- [ ] **Heuristic mechanism vs. function** (`TSP` Nearest Neighbor = `26`, Slides 3–8) & **problem relaxation** ($h_1 \le h_2 \le C^*$).

### 7.3 Quick-Reference Formula & Concept Cheat Sheet
| Concept / Formula | Expression / Rule |
|---|---|
| **Euclidean Distance** | $d(S, F) = \sqrt{(X_S - X_F)^2 + (Y_S - Y_F)^2}$ |
| **Manhattan Distance** | $M_d(S, F) = \|X_S - X_F\| + \|Y_S - Y_F\|$ ($d \le M_d$) |
| **`A*` Evaluation Function** | $f(s) = g(s) + h(s)$ |
| **Admissibility** | $h(n) \le C(n)^*\;\;\forall n \in S$ (guarantees `A*` tree-search optimality) |
| **Consistency** | $h(n) \le c(n, a, n') + h(n')$ (guarantees $f$-monotonicity & `A*` Closed-Set optimality) |
| **$h_{\text{SLD}}$ Proof (Slide 46)** | $h(n) \le cl(n, n') + h(n')$ and $cl(n, n') \le c(n, a, n') \Rightarrow h(n) \le c(n, a, n') + h(n')$ |
| **`Simulated Annealing` Probability** | $\Delta = h(s') - h(s)$: if $\Delta \le 0 \to P=1$, if $\Delta > 0 \to P = e^{-\Delta/t}$ |
| **Heuristic Dominance** | $h_1(s) \le h_2(s) \le C(s)^* \Rightarrow h_2$ dominates (fewer/equal `A*` expansions) |
