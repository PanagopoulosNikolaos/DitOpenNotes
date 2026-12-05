# 06 — Adversarial Search and Game Playing (SOS Core Notes)

> **Primary Sources:** `Lectures/lecture_06_adversarial_search_game_playing.pdf` (81 slides) & `Resources/Notes/06_adversarial_search_game_playing.md`
> **Exam Focus:** Adversarial game formulation, evaluation functions (chess, tic-tac-toe), the `Minimax` algorithm (properties, pseudocode, optimal-opponent assumption), extensions to multiplayer / non-zero-sum / stochastic / imperfect-information games, and `Alpha-Beta Pruning` (DFS tracing, algebraic proof, complexity, practical optimizations).

---

## 1. Core Concepts, Terminology & Game Classification

### 1.1 From Single-Agent Search to Adversarial Search
- In classical search (blind/heuristic), a single agent controls all transition operators $T$ and searches for a **fixed linear path** to a goal.
- In **adversarial games (`Two-Person Games`)**, state evolution depends on **two distinct sets of transition operators applied alternately** ($T = T_{\text{Max}} \cup T_{\text{Min}}$).
- The solution is no longer a fixed sequence of moves, but a **strategy** — a decision rule specifying how to respond to every possible counter-move of the opponent (*"if I make this move, the opponent will make that move..."*).
- This reasoning maps directly onto a **Game Tree**, where **moves at any two consecutive levels belong to different players** because players alternate turns.

### 1.2 Terminological Distinction (SOS — Slide 4)
- **Game (`Παίγνιο`):** Describes the formal system of how the game is played, consisting of two components:
  1. The **objects** involved (pieces, checkers, board, etc.).
  2. The **set of rules** governing it.
- **Play / Match (`Παιχνίδι`):** Denotes **one specific match/instance** of the game (one realized trajectory through the game tree from the initial state to a terminal state).

### 1.3 Four Properties of Classical Games (Slide 3)
1. **Deterministic:** The outcome of every move is known in advance with no randomness (e.g., chess, tic-tac-toe — **not** backgammon).
2. **Two-Player:** Exactly two opponents (`Max` and `Min`).
3. **Turn-Taking:** Players execute moves sequentially and alternately.
4. **Zero-Sum:** One player's gain equals the other player's exact loss ($u_{\text{Max}} + u_{\text{Min}} = 0$ — *when one player wins, the other loses*).

### 1.4 Formal Formulation of a Two-Player Game (Slides 5, 7, 10, 14)
Adapting the state-space formulation $P = (I, G, T, S)$:
- **State ($s \in S$):** The arrangement of pieces on the board at a given moment (along with whose turn it is).
- **Initial State ($I$):** The starting configuration (or current board state).
- **State Space ($S$):** The set of all valid, reachable states.
- **Transition Operators (`SUCCESSORS(state)`):** The legal moves. **SOS (Slide 7): The rules of the game serve as the preconditions of the transition operators.**
- **Terminal States (`TERMINAL-TEST(state)`):** States with known termination criteria (e.g., checkmate, stalemate, three in a row).
- **Utility Function (`UTILITY(state)`):** Assigns a numerical outcome to each terminal state (e.g., $+1$ for `Max` win, $0$ for draw, $-1$ for `Min` win).

### 1.5 Computational Scale of Chess & Computer vs. Human (Slides 6, 8)
- **Scale Calculation (Slide 8):**
  - Assumptions: average branching factor $b = 10$, average game length $40$ moves ($20$ per player).
  - Possible terminal states: $N_{\text{term}} = 10^{40}$.
  - At $10^{-9}\text{ sec}$ per evaluated state: $T_{\text{total}} = 10^{40} \times 10^{-9} = 10^{31}\text{ sec}$.
  - Since $1\text{ year} \approx 3 \times 10^7\text{ sec}$:
    $$\frac{10^{31}}{3 \times 10^7} \approx 3.33 \times 10^{23}\text{ years}$$
  - *(Literature context: in real chess $b \approx 35$, $80$–$100$ plies $\Rightarrow \sim 10^{154}$ states / Shannon number $10^{120}$.)* Conclusion: exhaustive search to terminal states is computationally impossible.
- **Computer vs. Human (Slide 6):** Even though a search program systematically looks $10$ moves ahead (whereas humans typically stop after $2$–$3$ moves), this does **not** automatically make programs dominant over humans. The **3 factors behind human superiority**:
  1. **Heuristic selection of alternative moves** (pruning obviously bad moves intuitively).
  2. **Intuition about game outcomes** (holistic positional assessment).
  3. **Mechanical experience in openings and endgames** (pattern recognition in the early and final phases).

---

## 2. Search Horizon & Evaluation Functions

### 2.1 Search Horizon & Evaluation Function $e(s)$ (Slides 10–12)
- **Search Horizon:** The predetermined depth $d$ at which tree expansion stops. Leaf nodes at the horizon are **not** necessarily terminal game states.
- **Evaluation Function ($e: S \to \mathbb{R}$):** A heuristic function applied to leaves at the search horizon to quantify positional advantage:
  - **Large / positive values** $\Rightarrow$ favorable for **`Max`**.
  - **Small / negative values** $\Rightarrow$ favorable for **`Min`**.
- **Supplementary SOS (Beyond Slides):** Stopping at a fixed depth $d$ causes the **Horizon Effect** (making pointless sacrifices to push an unavoidable loss beyond depth $d$). It is mitigated via **Quiescence Search**, which selectively extends unstable positions (e.g., captures/checks) past the horizon.

### 2.2 Chess Evaluation Function (SOS — Slides 23–26)
- **White (`Max`):** positive values · **Black (`Min`):** negative values.
- Three additive components for each side:
  - **(a) Material advantage:** Sum of values of all pieces of that color (e.g., $\text{King} = 10$, $\text{Knight} = 5$, $\text{Pawn} = 1$).
  - **(b) Positional advantage:** **$+2$ points** for each piece located in the **4 central squares**.
  - **(c) Threats:** **$+3$ points** for each threat against an opponent's piece, **except threatening the opponent's King**, which awards **$+20$ points**.
- Overall formula:
  $$e_{\text{chess}}(s) = (a_W + b_W + c_W) - (a_B + b_B + c_B)$$
- **Watch Out (Slide 24 Erratum):** Slide 24 writes `White: 10+5+1 (a)+2(b)+0(c)=13` and evaluates the state as $-2$. Arithmetically $10+5+1+2+0 = 18 \ne 13$ (the sum $10+1+2=13$ was accidentally carried over from Slide 26); with the stated terms, the exact value is $18 - 15 = +3$.

### 2.3 Tic-Tac-Toe Evaluation Function (SOS — Slides 28–30)
- Tic-tac-toe has a small search space (at most $9! = 362{,}880$ move sequences), allowing complete search to terminal states ($+1, 0, -1$).
- Linear evaluation function at a depth horizon (Slide 29):
  $$e_{\text{ttt}}(s) = 3 \cdot X_2 + X_1 - (3 \cdot O_2 + O_1)$$
  where:
  - $X_2$ ($O_2$): number of rows, columns, or diagonals with **two `X`s** (resp. **`O`s**) and **no** opponent symbol.
  - $X_1$ ($O_1$): number of rows, columns, or diagonals with **one `X`** (resp. **`O`**) and **no** opponent symbol.
- **Crucial Rule:** Any row, column, or diagonal containing both `X` and `O` is **blocked** and contributes **$0$** to all four terms.

---

## 3. The `Minimax` Algorithm

### 3.1 Mathematical Definition & Decision Rule
For every node $s$ in a finite game tree (the root normally belongs to `Max`):

$$\text{Minimax}(s) = \begin{cases} \text{Utility}(s) \text{ or } e(s), & \text{if } s \text{ is a terminal node or a leaf at the horizon} \\ \max\limits_{s' \in \text{Successors}(s)} \text{Minimax}(s'), & \text{if it is } \text{Max}\text{'s turn at } s \\ \min\limits_{s' \in \text{Successors}(s)} \text{Minimax}(s'), & \text{if it is } \text{Min}\text{'s turn at } s \end{cases}$$

Optimal move for `Max` at the root $s_0$:

$$a^* = \arg\max_{(a, s') \in \text{Successors}(s_0)} \text{Minimax}(s')$$

### 3.2 Procedure & Official Pseudocode (Slides 13–15)
**Bottom-Up Steps:**
1. Build the game tree to the target depth $d$ and evaluate all leaf nodes.
2. Propagate values from leaves to root: at a `Max` level take the **maximum** of child values; at a `Min` level take the **minimum** of child values.
3. Choose the root action leading to the child from which the root inherited its optimal value.

```text
function MINIMAX-DECISION(state) returns an action
    v <- MAX-VALUE(state)
    return the action in SUCCESSORS(state) with value v

function MAX-VALUE(state) returns a utility value
    if TERMINAL-TEST(state) then return UTILITY(state)
    v <- -infinity
    for a, s in SUCCESSORS(state) do
        v <- MAX(v, MIN-VALUE(s))
    return v

function MIN-VALUE(state) returns a utility value
    if TERMINAL-TEST(state) then return UTILITY(state)
    v <- +infinity
    for a, s in SUCCESSORS(state) do
        v <- MIN(v, MAX-VALUE(s))
    return v
```

- **SOS Implementation Detail (Slides 15, 35):** Recursion descends via `DFS` to the leaves, and utility values propagate upward to the root. `MAX-VALUE` and `MIN-VALUE` return **utility values**, whereas `MINIMAX-DECISION` returns the **action** `Max` must execute.

### 3.3 Properties & Optimal-Opponent Assumption (Slides 13, 16, 32)
- **Completeness:** Yes (if the game tree is finite).
- **Optimality:** Yes (**against an optimal opponent**).
- **Search Strategy:** Exhaustive depth-first search (`DFS`).
- **Time Complexity:** $O(b^m)$ ($b$: branching factor, $m$: maximum depth).
- **Space Complexity:** $O(bm)$.
- **Critical Argument — Suboptimal Opponent (Slide 32):**
  - `Minimax` assumes `Min` always selects its optimal counter-moves and **guarantees** the maximum possible worst-case outcome (never worse).
  - If `Min` does **not** play optimally, alternative moves for `Max` may exist that yield an even higher payoff. However, those moves are **risky**: if the opponent suddenly plays correctly, `Max` ends up worse off than the guaranteed `Minimax` value.

---

## 4. Extensions: Cooperation, Multiplayer, Chance & Imperfect Information

### 4.1 Cooperation in 2-Player Non-Zero-Sum Games (Slides 37, 54)
- In a **non-zero-sum game**, one player's gain does not imply an equal loss for the other — thus **cooperation can emerge even with only 2 players**.
- **Slide 37 Example:** If a terminal state has utilities $(1000, 1000)$ for players `A` and `B`, where $1000$ is the highest possible payoff for each player, the optimal strategy for both players is to cooperate to reach that state.

### 4.2 Multiplayer Games ($k > 2$) & Utility Vectors (SOS — Slides 40–53)
- The scalar utility value is replaced by a **utility vector** $\vec{v}(s) = (v_1, v_2, \dots, v_k)$ with one component per player.
- **No `Min` nodes:** At an internal node $n$ where player $P_i$ moves, the **entire vector** of the successor maximizing the $i$-th component is copied upward:
  $$s^* = \arg\max_{s' \in \text{Successors}(n)} \big[\vec{v}(s')\big]_i, \qquad \vec{v}(n) = \vec{v}(s^*)$$
- **Alliances:** Alliances can form among players, driven purely by each player's **individual self-interest**. Classic examples: **`Risk`** and **`Diplomacy`** (Slide 41).

### 4.3 Stochastic Games / Games of Chance — Backgammon (SOS — Slide 55)
- Randomness enters via dice rolls (`Chance Nodes`).
- **`Minimax` Adaptation Rule (Slide 55):**
  1. Consider all legal moves of both players across all dice-roll combinations.
  2. Moves resulting from the **same dice roll** $z$ are **grouped together** and produce a single value (`max` for `Max`, `min` for `Min`).
  3. Each group's value is multiplied by the probability $P(z)$ of that roll and summed over all rolls:
     $$V_{\text{chance}}(n) = \sum_{z \in Z} P(z) \cdot V(n_z)$$
- **Complexity:** Causes a **massive search space explosion** (known in the literature as **`Expectiminimax`** with complexity $O(b^m n^m)$, where backgammon has $n = 21$ distinct two-dice rolls: $6$ doubles at $P=1/36$ and $15$ non-doubles at $P=2/36$).

### 4.4 Imperfect-Information Games — Card Games (SOS — Slide 56)
Even harder than backgammon for four reasons:
1. **Asymmetric / different information** held by each player (hidden cards).
2. Requires **probabilistic estimation** of the opponent's possible hands.
3. Moves serve a dual purpose: improving one's position **and increasing information** about the opponent's hand.
4. The opponent can deceive via **bluffing**.

---

## 5. `Alpha-Beta` Pruning (`AB`)

### 5.1 Core Principle & Correctness Proof (SOS — Slides 59, 63, 66)
- `Alpha-Beta` is applied to `Minimax` and **always returns the exact same result as `Minimax`**, while evaluating dramatically fewer nodes.
- Rather than scoring the entire horizon first, it prioritizes **rapid upward propagation of values** via `DFS`.
- **General Cutoff Principle (Slide 63):** If node $m$ is already better for `Min` than a deeper node $n$, play will never reach $n$ (symmetrically for `Max`).
- **Algebraic Proof (SOS — Slide 66):** For a depth-2 tree with `Max` at the root and `Min` children having leaves $(3, 12, 8)$, $(2, X, Y)$, and $(14, 5, 2)$:
  $$\begin{aligned}
  \text{Utility}(\text{root}) &= \max\big(\min(3, 12, 8),\; \min(2, X, Y),\; \min(14, 5, 2)\big) \\
  &= \max(3, Z, 2) \quad \text{where } Z = \min(2, X, Y) \le 2 \\
  &= 3
  \end{aligned}$$
  Because $Z \le 2 < 3$ **for any real values $X, Y \in \mathbb{R}$**, evaluating $X$ and $Y$ is mathematically unnecessary.

### 5.2 Bounds $\alpha, \beta$, Update Rules & Cutoff Types (Slides 59–60, 67)
- **$\alpha$:** Best (highest) value guaranteed so far for **`Max`** along the path to the root. Initialized at root: $\alpha = -\infty$.
- **$\beta$:** Best (lowest) value guaranteed so far for **`Min`** along the path to the root. Initialized at root: $\beta = +\infty$.
- **`DFS` Procedure (Slide 67):**
  1. **Descent (top-down):** Current $[\alpha, \beta]$ bounds are **copied** from parent to each child when first visited.
  2. **Value return $x$ (bottom-up):**
     - If the parent is **`Max`**: if $x > \alpha$, set $\alpha \leftarrow x$.
     - If the parent is **`Min`**: if $x < \beta$, set $\beta \leftarrow x$.
  3. **Pruning Condition (SOS — non-strict inequality!):** Whenever a node reaches:
     $$\alpha \ge \beta$$
     **all remaining unexplored branches of that node are pruned.**
- **Cutoff Distinction (Slides 59–60):**
  - **$\alpha$-cutoff (`Alpha Cutoff`):** Occurs at a **`Min`** node when a child returns $v \le \alpha$ (an ancestor `Max` already has $\ge \alpha$, so it will never choose this `Min` node).
  - **$\beta$-cutoff (`Beta Cutoff`):** Occurs at a **`Max`** node when a child returns $v \ge \beta$ (an ancestor `Min` already has $\le \beta$, so it will never choose this `Max` node).

### 5.3 Official Recursive `Alpha-Beta` Pseudocode (Slides 69–70)

```text
function ALPHA-BETA-SEARCH(state) returns an action
    v <- MAX-VALUE(state, -infinity, +infinity)
    return the action in SUCCESSORS(state) with value v

function MAX-VALUE(state, alpha, beta) returns a utility value
    if TERMINAL-TEST(state) then return UTILITY(state)
    v <- -infinity
    for a, s in SUCCESSORS(state) do
        v <- MAX(v, MIN-VALUE(s, alpha, beta))
        if v >= beta then return v
        alpha <- MAX(alpha, v)
    return v

function MIN-VALUE(state, alpha, beta) returns a utility value
    if TERMINAL-TEST(state) then return UTILITY(state)
    v <- +infinity
    for a, s in SUCCESSORS(state) do
        v <- MIN(v, MAX-VALUE(s, alpha, beta))
        if v <= alpha then return v
        beta <- MIN(beta, v)
    return v
```

*(Checking `v >= beta` before `alpha <- MAX(alpha, v)` in `MAX-VALUE` and `v <= alpha` before `beta <- MIN(beta, v)` in `MIN-VALUE` is strictly equivalent to the $\alpha \ge \beta$ rule of Slide 67.)*

### 5.4 Move-Ordering Sensitivity & Complexity (SOS — Slides 71, 81)
Let $b$ be the branching factor, $d$ (or $m$) the depth, and $N = b^d$ the leaves evaluated by `Minimax`:
- **Worst ordering:** $O(b^d)$ — zero pruning (best moves examined last).
- **Random ordering (Slide 71):** Evaluated leaves drop from $b^d$ to **$O(b^{3d/4})$**.
- **Ideal ordering (Slide 81):** When best moves are explored first (largest for `Max`, smallest for `Min`), `AB` evaluates roughly **$N^{1/2} = O(b^{d/2})$** leaves — reducing the effective branching factor from $b$ to $\sqrt{b}$ and effectively **doubling the searchable depth** ($2d$ vs. $d$) within the same time budget.

| Tree Parameters | `Minimax` ($b^d$) | `AB` Random ($b^{3d/4}$) | `AB` Ideal ($b^{d/2} = \sqrt{N}$) | Speedup (Ideal) |
|---|---|---|---|---|
| $b = 10, \; d = 4$ | $10{,}000$ | $1{,}000$ | $100$ | $100\times$ |
| $b = 10, \; d = 8$ | $10^8$ | $10^6$ | $10{,}000$ | $10{,}000\times$ |
| $b = 35, \; d = 6$ (chess) | $\approx 1.84 \times 10^9$ | $\approx 8.92 \times 10^6$ | $42{,}875$ | $\approx 42{,}875\times$ |

### 5.5 Four Practical Performance Enhancements for `Alpha-Beta` (SOS — Slide 81)
1. **Heuristic / Forward Pruning:** Discarding unpromising branches without a mathematical guarantee of optimality (trades strict optimality for speed).
2. **Dynamic instead of static evaluation function:** Adapting weights/criteria of $e(s)$ according to the phase of the game (e.g., opening vs. middlegame vs. endgame).
3. **Transposition Tables:** Caching evaluated state values so that identical board positions reached via different move orders (transpositions) are not recomputed.
4. **Precomputed Opening and Endgame Moves (`Openings`, `End Game moves`):** Executing precomputed optimal moves without search during initial and final stages.

---

## 6. Comparative Analysis & Pillar 2 Connections

| Algorithm / Case | Complete | Optimal | Time | Space | Key Mechanism |
|---|---|---|---|---|---|
| **`Minimax`** (Slide 16) | Yes (finite tree) | Yes (vs. optimal opponent) | $O(b^m)$ | $O(bm)$ | Exhaustive `DFS` over all $N = b^m$ leaves |
| **`Alpha-Beta` — Worst** | Yes | Yes (identical to `Minimax`) | $O(b^m)$ | $O(bm)$ | No cutoffs occur |
| **`Alpha-Beta` — Random** (Slide 71) | Yes | Yes | $O(b^{3d/4})$ | $O(bd)$ | Pruning under random leaf ordering |
| **`Alpha-Beta` — Ideal** (Slide 81) | Yes | Yes | $O(b^{m/2}) \approx N^{1/2}$ | $O(bm)$ | Best moves first; doubles searchable depth |
| **Multiplayer `Minimax`** | Yes (finite tree) | Equilibrium (no side deals) | $O(b^m)$ | $O(bm)$ | Propagates vectors $\vec{v} \in \mathbb{R}^k$ (no `Min`) |
| **Stochastic `Minimax`** (Slide 55) | Yes (finite tree) | Optimal expected value | $O(b^m n^m)$ | $O(bm)$ | Chance nodes ($n$ rolls) weighted by $P(z)$ |

**Pillar 2 Conceptual Links:**
- **`Minimax` $\leftrightarrow$ `DFS`:** `Minimax` performs exhaustive `DFS` to depth $m$ (hence $O(bm)$ space and $O(b^m)$ time).
- **`Alpha-Beta` $\leftrightarrow$ `Branch & Bound`:** `Alpha-Beta` generalizes `Branch & Bound` to two competing players via two dynamic bounds ($\alpha, \beta$).
- **$e(s)$ in `Minimax` $\leftrightarrow$ $h(s)$ in `A*`:** In `A*`, $h(s)$ estimates cost and requires admissibility ($h(s) \le C^*(s)$). In pure `Minimax`, $e(s)$ estimates advantage and only needs to preserve **preference ordering** (any strictly increasing transformation of $e(s)$ yields the same move; in `Expectiminimax`, only positive affine transformations $a \cdot e(s) + c, \; a > 0$ preserve choices).

---

## 7. Essential Worked Exam Examples

### Example 1: Depth-3 `Minimax` & Logical Justification (Slides 17–20, 33–34)
**Given:** `Max` at root with $3$ moves ($\alpha, \beta, \gamma$), depth $3$, leaves left-to-right:
- Branch $\alpha$: $(2, -3)$ and $(20, -100, -95)$
- Branch $\beta$: $(18, 95)$ and $(5)$
- Branch $\gamma$: $(-1, -3)$ and $(-7, 100)$

```text
                                 [  5  ]                         <-- Max (Root)
                             α /   |β   \ γ
                              /    v     \
                    [  2  ]     [  5  ]     [ -1  ]              <-- Min (Level 1)
                    /    \      /     \     /     \
                [ 2 ]  [ 20 ] [95]   [ 5 ] [-1]  [100]           <-- Max (Level 2)
                /  \   / |  \  / \     |   /  \   /  \
               2  -3 20 -100-95 18 95  5  -1  -3 -7  100         <-- Leaves (Level 3)
```

- **Level 2 (`Max`):** $\max(2,-3)=2$, $\max(20,-100,-95)=20$, $\max(18,95)=95$, $\max(5)=5$, $\max(-1,-3)=-1$, $\max(-7,100)=100$.
- **Level 1 (`Min`):** $N_\alpha = \min(2,20)=2$, $N_\beta = \min(95,5)=5$, $N_\gamma = \min(-1,100)=-1$.
- **Root (`Max`):** $\max(2, 5, -1) = 5 \implies$ `Max` selects **move $\beta$**.
- **Why is $\beta$ rational despite $+100$ existing in $\gamma$?** Because in branch $\gamma$, an optimal `Min` will pick the left child ($-1$) rather than $100$, trapping `Max` at $-1$. By contrast, $\beta$ **guarantees** `Max` at least $+5$ even against a perfect opponent (and up to $+95$ if `Min` blunders).

---

### Example 2: Evaluation Functions in Mini-Chess & Tic-Tac-Toe (Slides 26, 29)
- **A. $4 \times 4$ Mini-Chess (Slide 26):**
  - White (`Max`): King at $(2,1)$ (edge) and Pawn at $(2,2)$ (center), no threats $\Rightarrow S_W = (10 + 1)_{(a)} + 2_{(b)} + 0_{(c)} = 13$.
  - Black (`Min`): King at $(4,4)$, Knight at $(4,1)$ (threatens white pawn at $(2,2)$), Pawn at $(3,4)$ (none in center) $\Rightarrow S_B = (10 + 5 + 1)_{(a)} + 0_{(b)} + 3_{(c)} = 19$.
  - **Result:** $e_{\text{chess}} = 13 - 19 = \mathbf{-6}$ (Black advantage).
- **B. Tic-Tac-Toe (Slide 29):**
  ```text
   X |   |        Row 1: (X,_,_) -> X_1          Col 1: (X,_,X) -> X_2
  ---+---+---     Row 2: (_,X,O) -> blocked      Col 2: (_,X,O) -> blocked
     | X | O      Row 3: (X,O,O) -> blocked      Col 3: (_,O,O) -> O_2
  ---+---+---     Main D.: (X,X,O) -> blocked    Anti-D.: (_,X,X) -> X_2
   X | O | O
  ```
  Totals: $X_2 = 2, \; X_1 = 1, \; O_2 = 1, \; O_1 = 0 \implies e = 3(2) + 1 - (3(1) + 0) = 7 - 3 = \mathbf{+4}$.

---

### Example 3: 3-Player `Minimax` on Uneven Depth-4 Tree (Slides 48–53)
Cyclic turn order Player $1 \to 2 \to 3 \to 1$:

```text
                                  [6,4,7]*                       <-- Player 1 (max 1st)
                                /          \
                        [6,4,7]*            [-1,5,2]             <-- Player 2 (max 2nd)
                       /       \           /        \
                 [7,-1,3]    [6,4,7]*  [-1,5,2]    [8,3,16]      <-- Player 3 (max 3rd)
                 /     \     /     \    /     \    /      \
             [6,3,2] [7,-1,3] [6,4,7]* 4,16,2 5,-1,-1 -1,5,2 7,7,-1 [8,3,16] <-- P1 (Lvl 3)
              /  \    /  \    /   \                                  /    \
          6,3,2 1,2,3 5,8,1 7,-1,3 [6,4,7]* 5,3,2                8,3,16  1,8,3 <-- Leaves
```

- **Level 3 (P1, 1st component):** $(6,3,2)$, $(7,-1,3)$, $(6,4,7)$, leaves $(4,16,2),(5,-1,-1),(-1,5,2),(7,7,-1)$, and $(8,3,16)$.
- **Level 2 (P3, 3rd component):** $3>2 \to (7,-1,3)$; $7>2 \to (6,4,7)$; $2>-1 \to (-1,5,2)$; $16>-1 \to (8,3,16)$.
- **Level 1 (P2, 2nd component):** $4>-1 \to (6,4,7)$; $5>3 \to (-1,5,2)$.
- **Root (P1, 1st component):** $6>-1 \to \mathbf{(6,4,7)}$ (left move).
- **Strategic insight:** $(4,16,2)$ is rejected by P3 ($7>2$) and $(8,3,16)$ is rejected by P2 ($5>3$), despite offering huge payoffs to other players — illustrating why **alliances** become advantageous.

---

### Example 4: `Alpha-Beta` Pruning on 3-Ply Tree `A`–`Y` (SOS — Slide 74)

```text
                                 A [8] (a:8, b:+inf)              <-- MAX
                    ____________/  |  \____________
                   /               |               \
                  /                |                v  (Optimal: A -> D)
             B [3]              C [<=1]             D [8]         <-- MIN
           /   |   \             /    \            /     \
         E[3] F[>=8] G[>=7]   H[1]   (I)[X]     J[8]   K[>=10]    <-- MAX
         / \   / \    / \     / \     /  \      / \     /  \
        L   M N  (O) P  (Q)  R   S  (T)  (U)   V   W   X   (Y)    <-- Leaves
        2   3 8  [5] 7  [6]  0   1  [5]  [2]   8   4  10   [2]
                  X      X           X    X                 X
```

| Step | Node (`Type`) | Incoming $[\alpha,\beta]$ | Inspection & Update | Cutoff ($\alpha \ge \beta$) |
|---|---|---|---|---|
| 1 | `E` (`MAX`) | $[-\infty, +\infty]$ | `L=2`, `M=3` $\implies \alpha=3, v(E)=3$ | — |
| 2 | `B` (`MIN`) | $[-\infty, +\infty]$ | From `E`: $3 \implies \beta=3$ | $-\infty < 3$ (descend to `F`) |
| 3 | `F` (`MAX`) | $[-\infty, 3]$ | `N=8` $\implies v=8 \ge \beta=3$ | **$\beta$-cutoff of `O(5)`** |
| 4 | `G` (`MAX`) | $[-\infty, 3]$ | `P=7` $\implies v=7 \ge \beta=3$ | **$\beta$-cutoff of `Q(6)`** |
| 5 | `A` (`MAX`) | $[-\infty, +\infty]$ | From `B`: $3 \implies \alpha=3$ | $3 < +\infty$ (descend to `C`) |
| 6 | `H` (`MAX`) | $[3, +\infty]$ | `R=0`, `S=1` $\implies v(H)=1$ ($\alpha=3$) | Return $1$ to `C` |
| 7 | `C` (`MIN`) | $[3, +\infty]$ | From `H`: $1 \implies \beta=1 \le \alpha=3$ | **$\alpha$-cutoff of `I` (`T=5, U=2`)** |
| 8 | `J` (`MAX`) | $[3, +\infty]$ | `V=8`, `W=4` $\implies \alpha=8, v(J)=8$ | Return $8$ to `D` |
| 9 | `D` (`MIN`) | $[3, +\infty]$ | From `J`: $8 \implies \beta=8$ | $3 < 8$ (descend to `K`) |
| 10 | `K` (`MAX`) | $[3, 8]$ | `X=10` $\implies v=10 \ge \beta=8$ | **$\beta$-cutoff of `Y(2)`** |
| 11 | `A` (`MAX`) | $[3, +\infty]$ | From `D`: $8 \implies \alpha=8, v(A)=8$ | **Done: select `A -> D`** |

- **Savings:** Pruned **$5$ of $14$ leaves** (`O, Q, T, U, Y`, $\approx 35.7\%$) plus $1$ internal node (`I`), achieving the exact same root value as `Minimax` ($8$).

---

### Example 5: Equality Cutoff $\alpha = \beta$ (Slide 73) & Stochastic `Minimax` (Slide 55)
- **A. Equality $\alpha = \beta$ (Slide 73):** Root `a(max)` with children `b, c, d (min)`:
  - From `b` (`e` with `5,4,6` $\to 6$, `f` with `9` $\to \beta$-prunes 2 leaves), root sets $\alpha = 6$.
  - At `c`: `g` with `3,4` $\to 4$, so $\beta = 4 \le 6 \implies \alpha$-prunes `h` ($4$ leaves).
  - At `d` $[6, +\infty]$: `i` with `6,2` $\to 6$, so `d` sets $\beta = 6$. Since **$\alpha = 6 \ge \beta = 6$**, the entire subtree **`j` is pruned** ($3$ leaves), because $V(d) = \min(6, V(j)) \le 6$ and can never improve upon $\alpha = 6$ at the root. Total: $9$ of $17$ leaves pruned; optimal move `a -> b` (value $6$).
- **B. Stochastic Game (Slide 55 Rule):** `Max` picks $A$ or $B$, then a die yields $P(z_1)=1/6$, $P(z_2)=5/6$, followed by `Min`:
  - Under $A$: $z_1 \to \{12, 18\}$ ($\min = 12$), $z_2 \to \{6, 10\}$ ($\min = 6$) $\implies V(A) = \frac{1}{6}(12) + \frac{5}{6}(6) = 2 + 5 = \mathbf{7}$.
  - Under $B$: $z_1 \to \{24, 30\}$ ($\min = 24$), $z_2 \to \{3, 9\}$ ($\min = 3$) $\implies V(B) = \frac{1}{6}(24) + \frac{5}{6}(3) = 4 + 2.5 = \mathbf{6.5}$.
  - `Max` chooses **$A$** ($\max(7, 6.5) = 7$), even though $B$ has a higher best-case value ($24$) under the rare roll $z_1$.

---

## 8. Exam Survival Guide: Common Pitfalls & SOS Checklist

### Common Pitfalls (Exam Traps)
1. **Updating the wrong bound:** $\alpha$ is updated **only at `Max` nodes** ($\alpha \leftarrow \max(\alpha, v)$) and $\beta$ **only at `Min` nodes** ($\beta \leftarrow \min(\beta, v)$). Never reset $[\alpha, \beta]$ to $[-\infty, +\infty]$ at new subtrees — always copy them from the parent.
2. **Using strict inequality ($\alpha > \beta$) instead of $\alpha \ge \beta$:** The pruning condition **includes equality** ($\alpha \ge \beta$ / `v >= beta` / `v <= alpha`). Omitting equality misses valid cutoffs (such as node `j` on Slide 73).
3. **Wrong direction of bound propagation:** $[\alpha, \beta]$ flow **top-down** (parent $\to$ child), while the returned value $v$ flows **bottom-up** and updates only the parent's own bound. *(Slide 68 notation note: brackets `[low, high]` in Slide 68 depict the node's own possible value interval — in exams, use the $(\alpha, \beta)$ path bounds of Slide 67.)*
4. **Counting blocked lines in Tic-Tac-Toe:** Any row/column/diagonal containing **both `X` and `O`** contributes **$0$** to $3X_2 + X_1 - (3O_2 + O_1)$.
5. **Using `Min` or mixing vector components in 3-player games:** Multiplayer trees have **no `Min` nodes**; each player $P_i$ maximizes their own component and propagates the **entire** winning vector without mixing components across children.
6. **Assuming `Alpha-Beta` is approximate:** `Alpha-Beta` **always returns the exact `Minimax` value**. Only *heuristic/forward pruning* (Slide 81) sacrifices optimality.
7. **Misjudging a suboptimal opponent:** Against a suboptimal `Min`, `Minimax` still guarantees at least the `Minimax` value (never worse); riskier moves might win more, but backfire if `Min` suddenly plays optimally.

### SOS Exam Checklist
- [ ] Know **Game (`Παίγνιο`)** (objects + rules) vs. **Play (`Παιχνίδι`)** (one match) and the 4 properties of classical games.
- [ ] Know the chess scale calculation ($10^{40} \to 10^{31}\text{ sec} \approx 3.33 \times 10^{23}\text{ years}$) and the 3 reasons for human superiority.
- [ ] Memorize the evaluation functions for **Chess** ($10, 5, 1, +2, +3, +20$) and **Tic-Tac-Toe** ($3X_2 + X_1 - (3O_2 + O_1)$).
- [ ] Be able to write the pseudocode and trace **`Minimax`** and **`Alpha-Beta`** (with $[\alpha, \beta]$ table, left-to-right, justifying every cutoff) on a 3-ply tree.
- [ ] Know the **algebraic proof** of `Alpha-Beta` ($\max(3, Z, 2) = 3$ with $Z \le 2$, Slide 66).
- [ ] Know the complexities: `Minimax` $O(b^m)/O(bm)$, `Alpha-Beta` random $O(b^{3d/4})$, ideal $O(b^{m/2}) \approx N^{1/2}$, and the **4 enhancements on Slide 81**.
- [ ] Be able to solve a **3-player tree** (utility vectors, `Risk`/`Diplomacy` alliances, $(1000,1000)$ cooperation) and contrast **Backgammon** (dice probabilities) with **Card Games** (asymmetric info & bluffing).

### Ultra-Compact Quick Reference Table

| Concept | Core Formula / Rule | Exam SOS |
|---|---|---|
| **Game vs. Play** | Objects + Rules vs. 1 match | Game rules = operator preconditions |
| **Chess Evaluation** | $(a_W+b_W+c_W) - (a_B+b_B+c_B)$ | Center $+2$, threat $+3$, King threat $+20$ |
| **Tic-Tac-Toe Eval.** | $3X_2 + X_1 - (3O_2 + O_1)$ | Blocked lines = $0$ |
| **`Minimax`** | `Max` $\to \max$, `Min` $\to \min$ | $O(b^m)$ time, $O(bm)$ space; `DECISION` $\to$ action |
| **Multiplayer** | Vector $\vec{v} = (v_1, \dots, v_k)$ | Each $P_i$ maximizes $v_i$, copies whole $\vec{v}$ |
| **Chance / Cards** | $\sum P(z) \cdot V(n_z)$ vs. hidden info | Group by roll vs. hand estimation & bluffing |
| **`Alpha-Beta`** | $\alpha$ (`Max`), $\beta$ (`Min`), prune if $\alpha \ge \beta$ | Exact `Minimax` result; $O(b^{3d/4})$ / $O(b^{m/2})$ |
| **`AB` Enhancements** | Heuristic pruning, Dynamic $e(s)$, `Transposition Tables`, `Openings/Endgames` | Slide 81 (4 methods) |
