# 04 — Blind Search Algorithms (Exam-Ready SOS Core Notes)
*Αλγόριθμοι Τυφλής Αναζήτησης — Exam-Ready Core Notes (English)*

> **Primary Sources:**
> - `Lectures/lecture_04_search_algorithms_dfs_bfs_iddfs.pdf` (Slides 1–76, Instructor: Chrysostomos Stylios)
> - `Resources/Notes/04_blind_search_algorithms.md`
>
> **Exam Scope:** Five fundamental blind (uninformed) search algorithms — `DFS`, `BFS`, `ID` (`IDS`), `BiS` (`DD`), and `B&B` (`DFS B&B`) — built on the General Search Algorithm, formal evaluation criteria, Closed Set complexity analysis, and complete worked lecture problems (Water Jugs $70/50\text{ ml}$, `a`–`i`, 5-city `TSP`, Family Crossing the Bridge, Thessaloniki Map).

---

## Table of Contents
- [1. Core Concepts & Formal Definitions](#1-core-concepts--formal-definitions)
- [2. The Five Blind Search Algorithms: Mechanisms & Pseudocode](#2-the-five-blind-search-algorithms-mechanisms--pseudocode)
- [3. Critical Comparisons, Complexity & Trade-Offs](#3-critical-comparisons-complexity--trade-offs)
- [4. Essential Formulas & Complexity Relations (Quick Reference)](#4-essential-formulas--complexity-relations-quick-reference)
- [5. Key Worked Examples (Exam-Ready Traces)](#5-key-worked-examples-exam-ready-traces)
- [6. Common Pitfalls, Warnings & SOS Exam Checklist](#6-common-pitfalls-warnings--sos-exam-checklist)

---

## 1. Core Concepts & Formal Definitions

### 1.1 Definition & Nature of Blind (Uninformed) Search
**Blind search algorithms (`Uninformed Search Algorithms`)** apply to state-space problems $P = (I, G, T, S)$ where **no domain-specific information is available to evaluate states** with respect to how close they are to a goal state (Slide 3).

A blind search algorithm knows **exclusively**:
1. The **initial state** $I$ and the **goal test** ($s \in G$).
2. The **transition operators** $T$ used to generate child states (`Expand`).
3. *(Only in `B&B`)* The **partial cost** — i.e., the actual accumulated cost of transitions already executed from the root to the current state, with **no** estimate of the remaining cost to the goal.

### 1.2 Four Architectural Differentiations Over the General Search Algorithm (`general`)
All five algorithms specialize the General Search Algorithm (using a **Search Frontier** and a **Closed Set**) through four design choices:
1. **Frontier insertion strategy:** At the front (`LIFO` $\to$ `DFS`) vs. at the back (`FIFO` $\to$ `BFS`).
2. **Depth bounding & restart:** Iteratively running `bounded_dfs` without a Closed Set under an increasing depth limit (`ID`).
3. **Search direction:** Simultaneous/parallel exploration from $I \to G$ and from $G \to I$ until a common state is reached (`BiS`).
4. **Cost-based pruning:** Maintaining an upper bound `BestCost` of the best complete solution found so far and discarding states whose partial cost is $\ge \text{BestCost}$ (`B&B`).

### 1.3 Search Tree Parameters & Evaluation Criteria
- **$b$ (`branching factor`):** Maximum (or average) number of children generated per expanded node.
- **$d$ (`depth`):** Depth of the shallowest (closest) goal state (solution).
- **$m$ (`maximum depth`):** Maximum depth of any path in the search space (may be $m = \infty$).

**Fundamental Properties:**
- **Exhaustive:** Examines the entire search space $SP$. Every exhaustive algorithm is necessarily complete.
- **Complete vs. Incomplete:** Guarantees finding a solution in finite time whenever one exists.
- **Optimal Solution & Admissible Algorithm:** A solution that minimizes total path cost (or path length in number of transitions when operators have equal cost). An **admissible (`optimal`)** algorithm guarantees finding the optimal solution whenever one exists.

### 1.4 Node Generation, Node Expansion & Tie-Breaking Rules
- **Node Generation:** Creating a child state via `Expand` and inserting it into the `Frontier`.
- **Node Expansion:** Extracting the first state from the `Frontier` (`First(Frontier)`), checking membership in `Closed` and in $G$, generating its children, and adding the parent to `Closed`.
- **Tie-Breaking Rule:** Without a heuristic, the order in which `Expand` returns children dictates the search trajectory (especially in `DFS`). Standard lecture rules: left-to-right, alphabetical (`β, γ, δ, ε`), rightmost/leftmost road.

---

## 2. The Five Blind Search Algorithms: Mechanisms & Pseudocode

### 2.1 Depth-First Search (`DFS`)
- **Operating principle:** Always expands the deepest state in the search tree by inserting newly generated children **at the front** of the frontier (`ChildrenStates ^ Frontier`). The frontier behaves as a **Stack (`LIFO`)** (Slides 8–9, 14).
- **Chronological Backtracking:** Upon hitting a dead end (`dead node`), a loop (`CurrentState` $\in$ `Closed`), or when additional solutions are requested (Step 6), the algorithm returns to the most recently generated unexplored states on the stack (Slides 14–16).

**10-Step Verbal Procedure (Slide 8):**
1. Place the initial state in the search frontier.
2. If the search frontier is empty, stop.
3. Remove the first state from the search frontier.
4. If the state is a member of the closed set, go to Step 2.
5. If the state is a final (goal) state, report the solution.
6. If more solutions are desired, go to Step 2; otherwise stop.
7. Apply transition operators to find the child states.
8. Place the child states **at the front** of the search frontier.
9. Place the parent state in the closed set.
10. Go to Step 2.

**Pseudocode `dfs` (Slide 9 — first solution):**
```text
algorithm dfs(InitialState, FinalStates)
begin
    Closed <- {}
    Frontier <- <InitialState>
    CurrentState <- First(Frontier)
    while CurrentState not in FinalStates do
        Frontier <- delete(CurrentState, Frontier)
        if CurrentState not in Closed then
            ChildrenStates <- Expand(CurrentState)
            Frontier <- ChildrenStates ^ Frontier
            Closed <- Closed union {CurrentState}
        endif
        if Frontier = {} then return fail
        CurrentState <- First(Frontier)
    endwhile
    return success
end.
```

- **Advantage:** Very low memory requirements ($O(bm)$ without a Closed Set), because the frontier does not grow very large.
- **Disadvantages:**
  1. **Not optimal (not admissible):** Does not guarantee that the first solution found has minimum length or cost.
  2. **Generally incomplete:** Gets trapped in loops without loop checking, or in infinite-length branches in infinite search spaces (even with a Closed Set!).

---

### 2.2 Breadth-First Search (`BFS`)
- **Operating principle:** Examines **all** states at the same depth (level $0, 1, 2, \dots$) before expanding any state at the next level. The frontier behaves as a **Queue (`FIFO`)** (Slides 18–19, 25).
- **Single-line difference from `DFS`:** In Step 8, child states are appended **at the back** of the frontier (`Frontier <- Frontier ^ ChildrenStates`).

**Pseudocode `bfs` (Slide 19):**
```text
algorithm bfs(InitialState, FinalStates)
begin
    Closed <- {}
    Frontier <- <InitialState>
    CurrentState <- First(Frontier)
    while CurrentState not in FinalStates do
        Frontier <- delete(CurrentState, Frontier)
        if CurrentState not in Closed then
            ChildrenStates <- Expand(CurrentState)
            Frontier <- Frontier ^ ChildrenStates
            Closed <- Closed union {CurrentState}
        endif
        if Frontier = {} then return fail
        CurrentState <- First(Frontier)
    endwhile
    return success
end.
```

- **Advantages:**
  1. **Complete:** Guarantees finding a solution if $b$ is finite.
  2. **Optimal (Admissible):** Always finds the shortest-length solution (hence optimal whenever cost is a non-decreasing function of depth / uniform step costs).
- **Disadvantage:** **Exponential frontier / memory growth** ($O(b^{d+1})$).
- **Why $O(b^{d+1})$ instead of $O(b^d)$:** Because the goal test occurs upon **extraction** (`while CurrentState not in FinalStates`) rather than upon generation, all level-$d$ nodes preceding the goal are expanded and generate up to $b^{d+1} - b$ children at level $d+1$.

---

### 2.3 Iterative Deepening (`ID` / `IDS`)
- **Operating principle:** Combines the **completeness and optimality of `BFS`** with the **linear memory of `DFS`** (Slides 42–46). It repeatedly runs depth-limited `DFS` (`bounded_dfs`) from scratch, incrementing the depth limit (by $1$ or by step $k$) until a solution is found.

**5-Step Verbal Procedure (Slide 43) & Pseudocode (Slide 44):**
1. Set the initial search depth (e.g., $1$).
2. Apply `DFS` (**without a closed set**) up to the search depth limit.
3. If a solution is found, stop.
4. Increase the search depth (by $1$ or more).
5. Go to Step 2.

```text
algorithm id(InitialState, FinalStates)
begin
    depth <- 1
    while solution is not found do
        bounded_dfs(InitialState, FinalStates, depth)
        depth <- depth + 1
    endwhile
end.
```

- **SOS — Why `bounded_dfs` WITHOUT a Closed Set?**
  1. The finite depth bound `depth` automatically prevents getting trapped in infinite loops (every branch terminates at `depth`).
  2. Maintaining a global Closed Set would store up to $O(b^d)$ states, destroying the key **linear space complexity $O(bd)$** advantage of `ID`.
- **Depth-Step Optimality Rule (Slide 51):**
  - For **step $= 1$**: Always finds the shortest solution first (**admissible / optimal**, just like `BFS`).
  - For **step $= k$** *(denoted as $d$ on Slide 51)*: The first solution found is **at most $k - 1$ steps longer than the optimal solution** ($d^* \le d_{\text{found}} \le d^* + k - 1$).
- **Re-Expansion Overhead (Slide 50):** Even though each iteration **remembers nothing** from previous iterations, the extra cost is asymptotically negligible for large $b$: for $b = 10$, depth $9$ examines $\sim 10^9$ states while depth $10$ examines $\sim 10^{10}$, giving an overhead of only **$\approx 10\%$** (exact asymptotic ratio $\frac{1}{b-1} \approx 11.1\%$). Time complexity remains $O(b^d)$.
- **Advantages:** Complete (does not get lost in infinite branches), optimal for step $1$, linear memory $O(bd)$.
- **Disadvantage:** When restarting at a new depth, it **remembers nothing** from the previous search (re-expands upper levels).

---

### 2.4 Bidirectional Search (`BiS`)
*(Notation note: referred to as `BiS` on Slides 2–56 and as `DD` in the outline tables on Slides 67 & 76.)*

- **General idea (Slides 53–55):** Simultaneous search by two threads:
  - **Thread 1 (Forward):** From initial state $I$ toward goal state $G$.
  - **Thread 2 (Backward):** From goal state $G$ toward initial state $I$.
- **Termination:** As soon as the two directions encounter the **same (common) state** $s_{\text{common}}$, the algorithm terminates and concatenates the two path segments.
- **Flexibility:** Can run **in parallel**, and each direction may independently use **different** search algorithms (e.g., `BFS` on one side and `ID`/`DFS` on the other).
- **Two Strict Preconditions (SOS — Slides 53–54):**
  1. The **transition operators** must be **reversible** (so predecessors can be generated from $G$ toward $I$).
  2. The **goal state** must be **fully known** (cannot be applied directly to abstract/partially specified goals such as 8-Queens or checkmate in chess).
- **Main Disadvantage:** **Additional communication / synchronization overhead** between the two searches (continuous frontier intersection checks).
- **Theoretical Complexity (Supplementary):** With double `BFS`, both time and space drop exponentially from $O(b^d)$ to **$O(b^{d/2})$** (e.g., $b=10, d=6$: $2 \times 10^3$ vs. $10^6$). *Caveat:* The first meeting point does not automatically guarantee optimality if edge costs are non-uniform or if `BFS`/`UCS` is not used.

---

### 2.5 Branch and Bound (`B&B`)
- **Domain of application (Slides 57, 62):** **Optimization (minimum-cost) problems** where transition operators have **unequal, strictly positive costs** ($c > 0$). Because operator costs are strictly positive, path cost is a **strictly monotonically increasing function**.
- **Partial Cost $g(n)$:** The accumulated cost of applying transition operators from $I$ up to a non-terminal state $n$:
  $$g(n) = \sum_{i=1}^{k} c(s_{i-1}, t_i, s_i)$$
- **Pruning:** Let `BestCost` be the cost of the best complete solution found so far (initialized to $+\infty$). If a state $n$ satisfies $g(n) \ge \text{BestCost}$, monotonicity guarantees every descendant of $n$ has cost $> g(n) \ge \text{BestCost}$, so the subtree rooted at $n$ is **safely pruned** without losing optimality.

**10-Step Verbal Procedure (Slide 60):**
1. Place the initial state in the search frontier.
2. Initialize the best solution value (bound) to $+\infty$.
3. If the search frontier is empty, stop — the best solution found so far is **optimal**.
4. Remove the first state from the search frontier.
5. If the state is in the closed set, go to Step 3.
6. If the state is a final state, update the best solution and update the bound (`BestCost`) with its value; go to Step 3.
7. Apply transition operators to generate child states and their corresponding costs.
8. Place child states whose cost does not exceed the bound **at the front** of the search frontier (`DFS B&B`).
9. Place the parent state in the closed set.
10. Go to Step 3.

**Pseudocode `b&b` (Slide 61 — `DFS B&B` variant):**
```text
algorithm b&b(InitialState, FinalStates)
begin
    Closed <- {}
    Frontier <- <InitialState>
    BestCost <- +infinity
    BestState <- null
    while Frontier <> {} do
        CurrentState <- First(Frontier)
        CurrentCost <- Cost(CurrentState)
        Frontier <- delete(CurrentState, Frontier)
        if CurrentCost < BestCost then
            if CurrentState in FinalStates then
                BestState <- CurrentState
                BestCost <- CurrentCost
            else
                Next <- Expand(CurrentState)
                ChildrenStates <- { s | s in Next and s not in Frontier and s not in Closed }
                Frontier <- ChildrenStates ^ Frontier
                Closed <- Closed union {CurrentState}
            endif
        endif
    endwhile
    if BestState = null
        then return fail
        else return BestState and BestCost
end.
```
*(Note: Checking `if CurrentCost < BestCost` on extraction even prunes nodes that entered the frontier before `BestCost` improved. In general weighted graphs where multiple paths reach the same state $s$, the filter `s not in Frontier and s not in Closed` is safe only when each state encodes its full path — as in `TSP` — otherwise a cost comparison is required so a cheaper path to $s$ is not discarded.)*

- **Extreme Pruning Cases (Slides 65–66):**
  - **Extreme Best Case (Optimal Pruning):** The globally optimal solution (e.g., cost $10$ in the left tree of Slide 65) is found **first**. Every remaining subtree with cost $\ge 10$ is immediately pruned ($10$ of the $12$ leaves).
  - **Extreme Worst Case (Zero Pruning):** Solutions are encountered in strictly decreasing cost order ($50, 46, \dots, 10$ in the right tree of Slide 65), so every intermediate node has cost below the current bound. **No pruning occurs** and `B&B` **degenerates into exhaustive `DFS`**.
- **Combining `B&B` with Dynamic Programming (Slide 66):** Pruning is performed not only against the global bound `BestCost`, but also by comparing each intermediate state against previously reached visits to the same state, discarding more expensive paths as **redundant states**.
- **Comparison with `UCS` (Supplementary):** `Uniform-Cost Search` (`UCS`, priority queue ordered by $g(n)$) is complete and optimal with exponential space $O(b^{1+\lfloor C^*/\varepsilon\rfloor})$ and terminates immediately upon extracting a goal. `DFS B&B` uses linear space $O(bm)$ (without `Closed`), but must empty the frontier (via pruning) to prove optimality.

---

## 3. Critical Comparisons, Complexity & Trade-Offs

### 3.1 Master Comparison Table of the 5 Algorithms

| Criterion | `DFS` | `BFS` | `ID` (`IDS`) | `BiS` (`DD`) | `B&B` (`DFS B&B`) |
|---|---|---|---|---|---|
| **Frontier Structure** | Stack (`LIFO`) | Queue (`FIFO`) | Stack (`LIFO`) + depth limit | Two frontiers (any algorithm) | Stack (`LIFO`) + `BestCost` bound |
| **Closed Set** | Optional *(destroys $O(bm)$)* | Yes *(does not change $O(b^{d+1})$)* | **No** *(preserves $O(bd)$)* | Per algorithm + intersection check | Yes *(careful on shared states)* |
| **Completeness** | **No** (infinite spaces / loops without `Closed`) | **Yes** (if $b < \infty$) | **Yes** (if $b < \infty$, immune to infinite branches) | **Yes** (if $b < \infty$ with double `BFS`) | **Yes** in finite spaces with $c > 0$ |
| **Optimality (Admissibility)** | **No** | **Yes** (cost increasing with depth / uniform) | **Yes** for step $1$ (excess $\le k-1$ for step $k$) | **Yes** (double `BFS` + uniform costs) | **Yes** for **strictly positive** (unequal) costs |
| **Time Complexity** | $O(b^m)$ | $O(b^{d+1})$ | $O(b^d)$ | $O(b^{d/2})$ *(double `BFS`)* | $O(b^m)$ worst case (= `DFS`) |
| **Space Complexity** | $O(bm)$ *(without `Closed`)* | $O(b^{d+1})$ | $O(bd)$ *(without `Closed`)* | $O(b^{d/2})$ *(+ communication cost)* | $O(bm)$ *(without `Closed`)* |
| **Main Advantage** | Minimal memory ($O(bm)$) | Complete & shortest path | Combines `BFS` completeness/optimality + `DFS` memory | Exponential search reduction & parallelism | Minimum-cost solution on weighted problems via pruning |
| **Main Disadvantage** | Incomplete, non-optimal | Exponential memory ($O(b^{d+1})$) | Remembers nothing across iterations | Needs reversible ops, known $G$, communication cost | Order-dependent efficiency (worst case = `DFS`) |

### 3.2 SOS Exam Critique: Impact of the Closed Set ("Agree or Disagree?")
Directly linked from Lecture 05 (Slide 48) to Lecture 04 — **high-frequency exam question**:

| # | Exam Statement | Verdict | Rigorous Justification |
|---|---|---|---|
| **1** | *"When a closed set is used, `DFS` can never get trapped in infinite paths."* | **DISAGREE** | `Closed` prevents **only loops (cycles)**, i.e., revisiting an already-expanded state. In an infinite state space containing an infinite chain of distinct new states ($s_0 \to s_1 \to s_2 \to \dots$), no state repeats and `DFS` still gets trapped forever. |
| **2** | *"Using a closed set forfeits the linear space complexity advantage of `DFS`."* | **AGREE** | Without `Closed`, `DFS` stores only the current path and its siblings: $O(bm)$. With `Closed`, **every** expanded state across all prior branches must be stored, causing worst-case exponential space $O(b^m)$. |
| **3** | *"Using a closed set in `BFS` does not change the space complexity of the algorithm."* | **AGREE** | The `BFS` frontier is already exponential at $O(b^{d+1})$. `Closed` holds all nodes from prior levels ($O(b^d)$). Total space remains $O(b^{d+1}) + O(b^d) = O(b^{d+1})$ — the asymptotic order is unchanged. |
| **4** | *"Using a closed set in `IDS` does not change the space complexity of the algorithm."* | **DISAGREE** | `IDS` achieves linear space $O(bd)$ precisely because `bounded_dfs` runs **without** `Closed`. Adding `Closed` blows up space from $O(bd)$ to exponential $O(b^d)$, destroying the primary reason to use `IDS` over `BFS`. |

### 3.3 Algorithm Selection Guide (Trade-Offs)
- **Large space, unknown solution depth, uniform step costs, limited memory** $\to$ **`ID` (`IDS`)** (almost always preferred over `BFS` for blind search).
- **Shallow solution, small branching factor, ample memory** $\to$ **`BFS`**.
- **Severely constrained memory, finite space, any (non-optimal) solution suffices and solutions are dense/deep** $\to$ **`DFS`**.
- **Fully known goal state, reversible operators, large solution depth $d$** $\to$ **`BiS`** (exponential speedup $b^{d/2}$).
- **Unequal strictly positive operator costs requiring minimum total cost** $\to$ **`B&B`** (ideally combined with Dynamic Programming).

---

## 4. Essential Formulas & Complexity Relations (Quick Reference)

1. **Total nodes in a complete tree up to depth $d$:**
   $$N_{\le d} = \sum_{i=0}^{d} b^i = \frac{b^{d+1} - 1}{b - 1}$$
2. **Worst-case nodes generated by `BFS` (goal test upon extraction):**
   $$N_{\text{BFS}} = N_{\le d} + (b^{d+1} - b) = O(b^{d+1})$$
3. **Nodes generated by `ID` (step $1$) & asymptotic overhead:**
   $$N_{\text{ID}}(b, d) = \sum_{j=1}^{d} (d - j + 1)b^j \quad (+ \text{ root per iteration}), \qquad \frac{N_{\text{ID}} - N_{\le d}}{N_{\le d}} \approx \frac{1}{b - 1}$$
   *(Slide 50 approximation: $\frac{b^{d-1}}{b^d} = \frac{1}{b} \xrightarrow{b=10} 10\%$; exact asymptotic overhead: $\frac{1}{9} \approx 11.1\%$.)*
4. **Optimality bound for `ID` with step size $k$ (slide notation: step $d$):**
   $$d^* \le d_{\text{found}} \le d^* + (k - 1)$$
5. **Safe pruning condition in `B&B` (requiring $c(s, t, s') > 0$):**
   $$g(n) = \sum_{i=1}^{k} c(s_{i-1}, t_i, s_i), \qquad \text{Prune whenever } g(n) \ge \text{BestCost}$$
6. **Search space size for $N$-city `TSP` (fixed start city):**
   $$(N - 1)! \text{ directed tours} \quad \left(N=5 \Rightarrow 4!=24,\; N=20 \Rightarrow 19! \approx 1.216 \times 10^{17},\; \text{NP-complete}\right)$$

---

## 5. Key Worked Examples (Exam-Ready Traces)

### 5.1 Water Jug Problem ($70\text{ ml}$ and $50\text{ ml} \to 40\text{ ml}$) — Slides 3–6, 11–13, 21–24, 47–49, 54

**Formal Formulation $P = (I, G, T, S)$:**
- **State:** $(z, w)$ with $z \in [0, 70]$ ($70\text{ ml}$ jug) and $w \in [0, 50]$ ($50\text{ ml}$ jug).
- **Initial State:** $I = (0, 0)$. **Goal States:** $G = \{(40, ?) \cup (?, 40)\}$.
- **Three Parametric Operators (Slide 5):**
  1. *Fill $X$ from tap:* Precondition $X$ holds $0\text{ ml}$ $\Rightarrow$ Effect $X$ holds $X\text{ ml}$.
  2. *Pour into $X$ (holds $Z$) from $Y$ (holds $W \ne 0$):*
     - If $W \ge X - Z$: $X \leftarrow X$, $Y \leftarrow W - (X - Z)$.
     - If $W < X - Z$: $X \leftarrow Z + W$, $Y \leftarrow 0$.
     - *Worked calculation on `Ι`$(70, 20)$ (pouring $Y=70$ into $X=50$):* $X - Z = 50 - 20 = 30 \le W = 70 \Rightarrow X=50,\; Y = 70 - 30 = 40 \Rightarrow$ `Κ`$(40, 50) \in G$.
  3. *Empty $X$ into sink:* Precondition $X > 0\text{ ml}$ $\Rightarrow$ Effect $X \leftarrow 0\text{ ml}$.

**State-Label Mapping of Slide 6 Search Tree:**
`Α`=$(0,0)\to\{\text{Β},\text{Γ}\}$ · `Β`=$(70,0)\to\{\text{Α},\text{Δ}\}$ · `Γ`=$(0,50)\to\{\text{Ε},\text{Α}\}$ · `Δ`=$(20,50)\to\{\text{Β},\text{Ζ},\text{Γ}\}$ · `Ε`=$(50,0)\to\{\text{Α},\text{Η}\}$ · `Ζ`=$(20,0)\to\{\text{Α},\text{Θ},\text{Δ}\}$ · `Η`=$(50,50)\to\{\text{Ε},\text{Γ}\}$ · `Θ`=$(0,20)\to\{\text{Ζ},\text{Δ},\text{Ι}\}$ · `Ι`=$(70,20)\to\{\text{Κ},\text{Γ},\text{Β}\}$ · `Κ`=$(40,50)$ [Goal].

#### `DFS` Trace (Slide 13 — $12$ steps, $6$ expansions, $5$ loops)

| Step | Frontier | Closed | Current | Children / Note |
|---|---|---|---|---|
| 1 | `(Α)` | `{}` | `Α` | `Β, Γ` |
| 2 | `(Β, Γ)` | `{Α}` | `Β` | `Α, Δ` |
| 3 | `(Α, Δ, Γ)` | `{Α, Β}` | `Α` | `(loop)` |
| 4 | `(Δ, Γ)` | `{Α, Β}` | `Δ` | `Β, Ζ, Γ` |
| 5 | `(Β, Ζ, Γ, Γ)` | `{Α, Β, Δ}` | `Β` | `(loop)` |
| 6 | `(Ζ, Γ, Γ)` | `{Α, Β, Δ}` | `Ζ` | `Α, Θ, Δ` |
| 7 | `(Α, Θ, Δ, Γ, Γ)` | `{Α, Β, Δ, Ζ}` | `Α` | `(loop)` |
| 8 | `(Θ, Δ, Γ, Γ)` | `{Α, Β, Δ, Ζ}` | `Θ` | `Ζ, Δ, Ι` |
| 9 | `(Ζ, Δ, Ι, Δ, Γ, Γ)` | `{Α, Β, Δ, Ζ, Θ}` | `Ζ` | `(loop)` |
| 10 | `(Δ, Ι, Δ, Γ, Γ)` | `{Α, Β, Δ, Ζ, Θ}` | `Δ` | `(loop)` |
| 11 | `(Ι, Δ, Γ, Γ)` | `{Α, Β, Δ, Ζ, Θ}` | `Ι` | `Κ, Γ, Β` |
| 12 | `(Κ, Γ, Β, Δ, Γ, Γ)` | `{Α, Β, Δ, Ζ, Θ, Ι}` | `Κ` | `(goal)` — `success` |

#### `BFS` Trace (Slides 23–24 — $21$ steps, $9$ expansions, $11$ loops)

| Step | Frontier | Closed | Current | Children / Note |
|---|---|---|---|---|
| 1 | `(Α)` | `{}` | `Α` | `Β, Γ` (lvl 0) |
| 2 | `(Β, Γ)` | `{Α}` | `Β` | `Α, Δ` (lvl 1) |
| 3 | `(Γ, Α, Δ)` | `{Α, Β}` | `Γ` | `Ε, Α` (lvl 1) |
| 4 | `(Α, Δ, Ε, Α)` | `{Α, Β, Γ}` | `Α` | `(loop)` |
| 5 | `(Δ, Ε, Α)` | `{Α, Β, Γ}` | `Δ` | `Β, Ζ, Γ` (lvl 2) |
| 6 | `(Ε, Α, Β, Ζ, Γ)` | `{Α, Β, Γ, Δ}` | `Ε` | `Α, Η` (lvl 2) |
| 7–8 | `(Α, Β, Ζ, Γ, Α, Η)` $\to$ `(Β, ...)` | `{Α..Ε}` | `Α`, `Β` | `(loop)`, `(loop)` |
| 9 | `(Ζ, Γ, Α, Η)` | `{Α..Ε}` | `Ζ` | `Α, Θ, Δ` (lvl 3) |
| 10–11 | `(Γ, Α, Η, Α, Θ, Δ)` $\to$ `(Α, ...)` | `{Α..Ζ}` | `Γ`, `Α` | `(loop)`, `(loop)` |
| 12 | `(Η, Α, Θ, Δ)` | `{Α..Ζ}` | `Η` | `Ε, Γ` (lvl 3) |
| 13 | `(Α, Θ, Δ, Ε, Γ)` | `{Α..Η}` | `Α` | `(loop)` |
| 14 | `(Θ, Δ, Ε, Γ)` | `{Α..Η}` | `Θ` | `Ζ, Δ, Ι` (lvl 4) |
| 15–19 | `(Δ, Ε, Γ, Ζ, Δ, Ι)` $\to \dots \to$ `(Δ, Ι)` | `{Α..Θ}` | `Δ, Ε, Γ, Ζ, Δ` | $5$ consecutive `(loops)` |
| 20 | `(Ι)` | `{Α..Θ}` | `Ι` | `Κ, Γ, Β` (lvl 5) |
| 21 | `(Κ, Γ, Β)` | `{Α..Ι}` | `Κ` | `(goal)` — `success` |

- **Solution Path (length $6$):** $\text{Α}(0,0) \to \text{Β}(70,0) \to \text{Δ}(20,50) \to \text{Ζ}(20,0) \to \text{Θ}(0,20) \to \text{Ι}(70,20) \to \text{Κ}(40,50)$.
- **`ID` with step $k = 2$ (Slides 47–49, no `Closed`):**
  - *Iteration $d=2$:* `Α:0 -> Β:1 -> (Α:2, Δ:2 [limit]) -> Γ:1 -> (Ε:2, Α:2 [limit])` $\to$ fail.
  - *Iteration $d=4$:* Restarts from scratch up to depth $4$ $\to$ fail.
  - *Iteration $d=6$:* Restarts from scratch up to depth $6$ $\to$ finds `Κ`$(40,50)$. (With $k=2$, worst-case excess is $k-1=1$.)
- **`BiS` (Slide 54):** Thread 1 from $(0,0)$ and Thread 2 from concrete goal $(40,50)$ meet halfway at common state `Ζ`$(20,0)$ (depth $3$ from each end).

---

### 5.2 `DFS` Backtracking for Multiple Solutions (`a`–`i`, Slides 15–16) & `a`–`g1, g2` Contrast
In tree `a`–`i` with goals `d` and `i` (requesting an additional solution after finding `d`):

| Step | Frontier | Closed | Current | Children / Note |
|---|---|---|---|---|
| 1 | `(a)` | `{}` | `a` | `b, g` |
| 2 | `(b, g)` | `{a}` | `b` | `a, c, f` |
| 3 | `(a, c, f, g)` | `{a, b}` | `a` | `(loop)` |
| 4 | `(c, f, g)` | `{a, b}` | `c` | `d, e` |
| 5 | `(d, e, f, g)` | `{a, b, c}` | `d` | **(goal 1)** `a->b->c->d` (continue for 2nd solution, `d` $\to$ `Closed`) |
| 6 | `(e, f, g)` | `{a, b, c, d}` | `e` | `(dead end)` — backtrack to `f` |
| 7 | `(f, g)` | `{a, b, c, d, e}` | `f` | `(dead end)` — backtrack to `g` |
| 8 | `(g)` | `{a, b, c, d, e, f}` | `g` | `a, i` |
| 9 | `(a, i)` | `{a, b, c, d, e, f, g}` | `a` | `(loop)` |
| 10 | `(i)` | `{a, b, c, d, e, f, g}` | `i` | **(goal 2)** `a->g->i` |

- **`DFS` / `BFS` / `ID` shallowest-solution contrast (Slides 10, 20, 45):**
  - On tree `a`–`g1, g2` (`g1` at depth $3$, `g2` at depth $2$): `DFS` finds `a->b->d->g1` (length $3$), whereas `BFS` finds the optimal `a->i->g2` (length $2$).
  - On Slide 45 (`g1` at depth $4$, `g2` at depth $3$): `ID` (step $1$) fails on $d=1$ ($4$ nodes) and $d=2$ ($9$ nodes), and on $d=3$ locates the shallower `g2` without ever descending to `g1`.

---

### 5.3 Branch and Bound (`B&B`) on 5-City `TSP` (Slides 63–64)

**Complete Graph $K_5$ — Symmetric Edge Weights:**
$c(\alpha,\beta)=8$, $c(\alpha,\gamma)=5$, $c(\alpha,\delta)=10$, $c(\alpha,\varepsilon)=8$, $c(\beta,\gamma)=7$, $c(\beta,\delta)=6$, $c(\beta,\varepsilon)=6$, $c(\gamma,\delta)=9$, $c(\gamma,\varepsilon)=3$, $c(\delta,\varepsilon)=4$.
Number of directed tours starting at $\alpha$: $(5-1)! = 4! = 24$.

| Step | Frontier (top on left) | `BestCost` | Current | Children & Partial Costs / Action |
|---|---|---|---|---|
| 1 | `<α:0>` | $+\infty$ | `α` | `αβ:8, αγ:5, αδ:10, αε:8` |
| 2 | `<αβ:8, αγ:5, αδ:10, αε:8>` | $+\infty$ | `αβ` | `αβγ:15, αβδ:14, αβε:14` |
| 3 | `<αβγ:15, αβδ:14, αβε:14, αγ:5, ...>` | $+\infty$ | `αβγ` | `αβγδ:24, αβγε:18` |
| 4–5 | `<αβγδ:24, ...>` $\to$ `<αβγδε:28, ...>` | $+\infty$ | `αβγδ` $\to$ `αβγδε` | `αβγδε:28` $\to$ `αβγδεα:36` |
| 6 | `<αβγδεα:36, αβγε:18, αβδ:14, ...>` | **$36$** | `αβγδεα` | **Goal 1** ($36 < +\infty \Rightarrow \text{BestCost} \leftarrow 36$) |
| 7–8 | `<αβγε:18, ...>` $\to$ `<αβγεδ:22, ...>` | $36$ | `αβγε` $\to$ `αβγεδ` | `αβγεδ:22` $\to$ `αβγεδα:32` |
| 9 | `<αβγεδα:32, αβδ:14, αβε:14, ...>` | **$32$** | `αβγεδα` | **Goal 2** ($32 < 36 \Rightarrow \text{BestCost} \leftarrow 32$) |
| 10–13 | `<αβδ:14, ...>` $\to \dots \to$ `<αβδγεα:34, ...>` | $32$ | `αβδγεα` ($34$) | **Pruned** ($34 \ge 32$) |
| 14–16 | `<αβδε:18, ...>` $\to$ `<αβδεγ:21, ...>` $\to$ `<αβδεγα:26, ...>` | **$26$** | `αβδεγα` ($26$) | **Goal 3** ($26 < 32 \Rightarrow \text{BestCost} \leftarrow 26$) |
| 17–19 | `<αβε:14, ...>` $\to$ `<αβεγ:17, ...>` $\to$ `<αβεγδ:26, ...>` | $26$ | `αβεγδ` ($26$) | **Pruned** ($26 \ge 26$, before adding $+10$ to $\alpha$) |
| 20–21 | `<αβεδ:18, ...>` $\to$ `<αβεδγ:27, ...>` | $26$ | `αβεδγ` ($27$) | **Pruned** ($27 \ge 26$) |
| $\dots$ | `<αεβγδ:30, ...>` | $26$ | `αεβγδ` ($30$) | **Pruned** ($8+6+7+9=30 \ge 26$, Slide 64) |
| End | `<>` | **$26$** | — | **END** — Optimal tour: `αβδεγα` ($26$) |

- **Optimality proof:** The $5$ cheapest edges ($3+4+5+6+6=24$) do not form a Hamiltonian cycle ($\alpha$ has degree $1$). A second edge incident to $\alpha$ (minimum cost $8$) is required, raising the lower bound to $24 - 6 + 8 = 26$. Achieved by `αβδεγα` ($8+6+4+3+5=26$) and its reverse `αγεδβα` ($26$).

---

### 5.4 `B&B` on Family Crossing the Bridge (Slides 58–59)
- **Setup:** $G:12$, $F:8$, $M:6$, $S:3$, $B:1\text{ min}$; torch $\varphi$: $30\text{ min}$; at most $2$ people cross together with the torch at the pace of the slower person.
- **Slide 59 Pruning Example:**
  - *Left branch:* $(G,S)\xrightarrow{+12}12 \to S\xrightarrow{+3}15 \to (F,B)\xrightarrow{+8}23 \to B\xrightarrow{+1}24 \to (M,B)\xrightarrow{+6}30 \to B\xrightarrow{+1}31 \to (B,S)\xrightarrow{+3}\mathbf{34}$ $\Rightarrow \text{BestCost} \leftarrow 34$.
  - *Right branch from $12$:* $G\xrightarrow{+12}24 \to (G,B)\xrightarrow{+12}\mathbf{36} \ge 34 \Rightarrow$ **Pruned** (entire subtree discarded).
- **Globally Optimal Solution ($29\text{ min} \le 30\text{ min}$) — send the two slowest ($G, F$) across together:**
  1. $B,S \to \text{Right}$ ($+3 = 3$)
  2. $B \to \text{Left}$ ($+1 = 4$)
  3. $G,F \to \text{Right}$ ($+12 = 16$)
  4. $S \to \text{Left}$ ($+3 = 19$)
  5. $B,M \to \text{Right}$ ($+6 = 25$)
  6. $B \to \text{Left}$ ($+1 = 26$)
  7. $B,S \to \text{Right}$ ($+3 = \mathbf{29}$ — Goal)

---

### 5.5 Route Finding on the Thessaloniki Map (`A` $\to$ `T1` or `T2`, Slides 70–75)
- **`DFS` choosing the rightmost road (Slide 72):** $14$ visits, $2$ loops (`A`, $\Delta_3$), finds non-optimal solution to **`T1`** (**length $10$**):
  $$A \to \Delta_2 \to \Delta_5 \to \Delta_8 \to \Delta_1 \to \Delta_3 \to \Delta_6 \to \Delta_{10} \to \Delta_{14} \to \Delta_{16} \to T_1$$
- **`DFS` choosing the leftmost road (Slide 73):** $14+$ visits, dead ends ($\Delta_4, \Delta_{24}, \Delta_{23}$), loop ($\Delta_8$), finds **`T2`** (**length $8$**):
  $$A \to \Delta_2 \to \Delta_5 \to \Delta_8 \to \Delta_{17} \to \Delta_{20} \to \Delta_{22} \to \Delta_{19} \to T_2$$
- **`BFS` choosing the rightmost road (Slide 74):** Expands $32$ nodes ($6$ loops), guarantees the **shortest solution `T2` at depth $8$** regardless of tie-breaking order.
- **`ID` up to $d = 4$ (Slide 75):**
  - $d=1$: $\Delta_2$
  - $d=2$: $\Delta_2, \Delta_4, \Delta_5$
  - $d=3$: $\Delta_2, \Delta_4, \Delta_5, \Delta_8, \Delta_9$
  - $d=4$: $\Delta_2, \Delta_4, \Delta_5, \Delta_8, \Delta_1, \Delta_{17}, \Delta_9, \Delta_{24}$ *($\Delta_1, \Delta_{17}$ are visited before $\Delta_9$, proving `DFS` order within each cycle)*.

---

### 5.6 Quantitative `BFS` vs. `ID` Comparison ($b=4, d=5$ & Step $k=3, d^*=7$)
- **For $b = 4$, goal at the rightmost leaf of depth $d = 5$:**
  - $N_{\le 5} = \frac{4^6 - 1}{3} = 1{,}365$ nodes.
  - **`BFS` (goal test on extraction):** $N_{\text{BFS}} = 1{,}365 + (4^6 - 4) = 1{,}365 + 4{,}092 = \mathbf{5{,}457}$ nodes.
  - **`ID` (step $1$, iterations $1..5$):** $N_{\text{ID}} = 5 + 21 + 85 + 341 + 1{,}365 = \mathbf{1{,}817}$ nodes (**fewer** than `BFS`, because `ID` never generates level $d+1$!). Overhead relative to $N_{\le 5}$: $\frac{452}{1{,}365} \approx 33.1\%$ (asymptotically $\frac{1}{b-1} = 33.3\%$).
- **For `ID` with step $k = 3$ and optimal depth $d^* = 7$:** Iteration limits $L \in \{3, 6, 9, \dots\}$. In cycle $L = 9$, `DFS` may encounter a deeper goal at depth $9$ on a leftward branch first. Maximum length of first solution: $7 + (3 - 1) = \mathbf{9}$ (excess $\le 2$).

---

## 6. Common Pitfalls, Warnings & SOS Exam Checklist

### 6.1 Six Critical Exam Traps
1. **Child insertion order in `DFS` (`ChildrenStates ^ Frontier`):** If a node generates children `Β, Γ` (in that order), the stack becomes `(Β, Γ, ...)` so `Β` is popped first — do **not** reverse the order by sequentially doing `push(Β)` then `push(Γ)`.
2. **Completeness fallacy for `DFS` with a `Closed Set`:** A closed set eliminates only **cycles/loops**; it does **not** make `DFS` complete in infinite acyclic spaces, and it **destroys** linear space $O(bm)$ (just as it destroys $O(bd)$ in `ID`).
3. **Premature termination in `B&B`:** `B&B` does **not** stop upon finding the first goal (nor when updating `BestCost`). It terminates **only** when the frontier is completely empty (`Frontier = {}`).
4. **Pruning condition `>=` vs. `>` in `B&B`:** The pseudocode checks `if CurrentCost < BestCost`. Thus, when `CurrentCost == BestCost` (e.g., `αβεγδ:26` with `BestCost = 26`), the node **is pruned** (since all remaining edge costs are strictly positive).
5. **Assuming `BFS` is optimal for weighted graphs:** `BFS` guarantees minimum **depth (number of steps)**, meaning minimum cost **only** when path cost is a non-decreasing function of depth (e.g., uniform edge weights). On unequal weights it fails (use `B&B` or `UCS`).
6. **Proposing `BiS` without verifying preconditions:** Always verify that (a) operators are **reversible** and (b) the goal state is **fully known**.

### 6.2 Known Lecture-Slide Typos (To Avoid Confusion While Studying)
- **Slide 6 (Water Jugs):** State `Η`$(50,50)$ omits pouring to $(70,30)$; `Θ`$(0,20)$ shows middle child `Δ` instead of $(0,0)$; `Ι`$(70,20)$ shows middle child `Γ` instead of $(0,20)$. The `DFS`/`BFS` trace tables (Slides 13, 23–24) strictly follow Slide 6.
- **Slide 10 (`DFS` on `a`–`g1, g2`):** The 6th panel caption reads "Επέκταση c (αδιέξοδο)" even though the shaded expanded node is `e`.
- **Slide 16 (`a`–`i` trace table):** The last two rows have a typographical parenthesis `(a, b, c, d, e, f, g}` instead of `{a, b, c, d, e, f, g}`.
- **Slides 67 & 76:** Bidirectional Search is abbreviated `DD` instead of `BiS`.
- **Slide 69:** Displays an erroneous copied title ("Αεροπορική Εταιρία Αναθέτει Πτήσεις στους Πιλότους της") over the Thessaloniki map diagram (Slide 72).

### 6.3 Pre-Exam SOS Checklist
- [ ] **4 Closed-Set Questions:** `Disagree`, `Agree`, `Agree`, `Disagree` + mathematical justification (`O(bm)` vs `O(b^m)`, `O(b^{d+1})`, `O(bd)` vs `O(b^d)`).
- [ ] **Pseudocode for `dfs`, `bfs`, `id`, `b&b`:** Exact 1-line diff `ChildrenStates ^ Frontier` vs `Frontier ^ ChildrenStates`, `bounded_dfs` without `Closed`, `BestCost <- +infinity`, and `while Frontier <> {}`.
- [ ] **`ID` Step Rule:** Step $1 \Rightarrow$ optimal; step $k$ (or $d$) $\Rightarrow$ excess $\le k-1$; $10\%$ overhead justification for $b=10$ ($10^9 \to 10^{10}$).
- [ ] **`BiS` Preconditions & Drawback:** Reversible operators, fully known goal state, communication overhead.
- [ ] **`B&B` Mechanism:** Partial cost, strictly positive costs (monotonicity), extreme best vs. worst case (= `DFS`), Dynamic Programming enhancement.
- [ ] **Execution Trace Tables:** Practice completing `(Frontier, Closed, CurrentState, Children)` tables with explicit markers for loops, dead ends, pruning, and goal states.
