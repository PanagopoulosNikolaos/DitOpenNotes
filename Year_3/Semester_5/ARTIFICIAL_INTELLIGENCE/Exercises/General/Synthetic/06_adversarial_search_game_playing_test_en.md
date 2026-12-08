# 06 — Adversarial Search & Game Playing (Synthetic Practice Test)

> **Sources:** `Resources/Summaries/06_adversarial_search_game_playing_core_notes_en.md` and `Resources/Notes/06_adversarial_search_game_playing.md`
> **Course Pillar:** Pillar 2 — Problem Solving, Search, Heuristics, Games & `CSP`
> **Difficulty:** Medium
> **Total Questions:** 10 | **Total Points:** 100 | **Suggested Time:** 60 minutes

---

## Part A: Multiple Choice (4 × 5 pts = 20 pts)

### Question 1 (5 pts)
In the formalization of adversarial games, what is the exact distinction between a **Game** and a **Play (Match)**, and what role do the **game rules** play in the state-space representation $P = (I, G, T, S)$?

- **A.** A Game is one completed sequence of moves, while a Play is the set of pieces; game rules serve as the utility function.
- **B.** A Game is the formal description comprising **objects** (pieces, board) and a **set of rules**, while a Play is one specific match/trajectory from initial to terminal state; game rules act as the **preconditions** of the transition operators (`SUCCESSORS(state)`).
- **C.** A Game refers only to deterministic zero-sum problems, while a Play refers to stochastic games; game rules act as the evaluation function $e(s)$.
- **D.** Game and Play are interchangeable terms; game rules define only the terminal states (`TERMINAL-TEST(state)`).

---

### Question 2 (5 pts)
For a finite two-player zero-sum game tree with branching factor $b$ and maximum depth $m$, what are the time and space complexities of **`Minimax`**, and what happens when `Max` follows `Minimax` against a **suboptimal** `Min`?

- **A.** Time $O(b^m)$, Space $O(b^m)$; against a suboptimal `Min`, `Minimax` can yield a worse outcome than the guaranteed `Minimax` value.
- **B.** Time $O(b^{m/2})$, Space $O(bm)$; against a suboptimal `Min`, `Minimax` always achieves the maximum possible payoff in the entire tree.
- **C.** Time $O(b^m)$, Space $O(bm)$ (due to `DFS`); against a suboptimal `Min`, `Minimax` still guarantees **at least** the `Minimax` value (never worse), though riskier moves might exploit blunders for a higher gain at the risk of losing if `Min` plays optimally.
- **D.** Time $O(bm)$, Space $O(b^m)$; against a suboptimal `Min`, `Minimax` fails to terminate.

---

### Question 3 (5 pts)
Given a game tree of branching factor $b$ and depth $d$, what are the asymptotic time complexities of **`Alpha-Beta` Pruning (`AB`)** under **worst**, **random**, and **ideal** move ordering, respectively?

- **A.** Worst: $O(b^d)$, Random: $O(b^{3d/4})$, Ideal: $O(b^{d/2})$ (effective branching factor $\sqrt{b}$, doubling searchable depth to $2d$).
- **B.** Worst: $O(b^{3d/4})$, Random: $O(b^{d/2})$, Ideal: $O(bd)$.
- **C.** Worst: $O(b^d)$, Random: $O(b^{d/2})$, Ideal: $O(b^{d/4})$.
- **D.** Worst: $O(b^d)$, Random: $O(b^d)$, Ideal: $O(b^{3d/4})$.

---

### Question 4 (5 pts)
In stochastic games with chance nodes (e.g., Backgammon solved by **`Expectiminimax`**, with branching factor $b$, depth $m$, and $n$ distinct chance outcomes per roll), what is the time complexity, and which transformations of the evaluation function $e(s)$ preserve optimal decisions compared to pure `Minimax`?

- **A.** Time $O(b^m)$; both `Minimax` and `Expectiminimax` preserve decisions under any strictly increasing transformation of $e(s)$.
- **B.** Time $O(b^m n^m)$; pure `Minimax` preserves decisions under any **strictly increasing (monotonic)** transformation of $e(s)$, whereas `Expectiminimax` preserves decisions only under **positive affine** transformations $a \cdot e(s) + c$ ($a > 0$).
- **C.** Time $O((b+n)^m)$; `Expectiminimax` preserves decisions under any monotonic transformation, whereas `Minimax` requires linear transformations.
- **D.** Time $O(b^{m/2} n)$; `Alpha-Beta` pruning applies identically to `Expectiminimax` even when $e(s)$ is unbounded.

---

## Part B: Agree / Disagree with Justification (2 × 10 pts = 20 pts)

### Question 5 (10 pts)
State whether you **AGREE** or **DISAGREE** with each statement and provide a concise technical justification (5 pts each):

1. *"`Alpha-Beta` pruning is an approximate heuristic optimization that can occasionally choose a different move than `Minimax`, and a branch should be pruned only when the strict inequality $\alpha > \beta$ holds."*
2. *"In a 3-player game tree represented with utility vectors, Player 2 behaves as a `Min` node whose goal is to minimize Player 1's utility component."*

---

### Question 6 (10 pts)
1. Explain the **Horizon Effect** caused by a fixed search horizon $d$, and describe how **Quiescence Search** mitigates it. (5 pts)
2. List the **four reasons** why **imperfect-information games** (such as card games) are harder to solve than stochastic perfect-information games like backgammon. (5 pts)

---

## Part C: Short Answer & Matching (2 × 10 pts = 20 pts)

### Question 7 (10 pts)
Match each adversarial-search concept or enhancement (1–5) with its exact description (A–E) (2 pts each):

| Concept / Enhancement | Description |
|---|---|
| 1. `Transposition Tables` | **A.** Discarding unpromising branches without an optimality guarantee to gain speed. |
| 2. `Heuristic / Forward Pruning` | **B.** Replacing tree search at game start and finish with precomputed move databases. |
| 3. `Openings` & `End Game moves` | **C.** Temporary cooperation in multiplayer games (e.g., `Risk`, `Diplomacy`) driven purely by self-interest. |
| 4. Dynamic Evaluation Function | **D.** Caching evaluated board states reached via different move orders to avoid recomputation. |
| 5. `Alliances` | **E.** Adapting evaluation weights/criteria to match the current phase of the game. |

---

### Question 8 (10 pts)
1. Give the **algebraic proof** showing why `Alpha-Beta` pruning does not need to evaluate unknown leaves $X, Y \in \mathbb{R}$ in a depth-2 tree where the root `Max` chooses among three `Min` children with leaf lists $(3, 12, 8)$, $(2, X, Y)$, and $(14, 5, 2)$. (5 pts)
2. List the **three factors** explaining why human players compete effectively against brute-force chess programs despite looking fewer moves ahead, and briefly explain how **`Alpha-Beta`** generalizes **`Branch & Bound` (`B&B`)**. (5 pts)

---

## Part D: Quantitative & Applied Problems (2 × 20 pts = 40 pts)

### Question 9 (20 pts)
1. **Tic-Tac-Toe Evaluation Function (6 pts):**
   Using the linear horizon evaluation function $e_{\text{ttt}}(s) = 3 \cdot X_2 + X_1 - (3 \cdot O_2 + O_1)$ (where blocked lines containing both `X` and `O` contribute $0$), evaluate the following board state $s$:
   ```text
   X | _ | O
   _ | X | O
   X | _ | _
   ```
   Explicitly list which of the 8 lines contribute to $X_2, X_1, O_2, O_1$, which lines are blocked, and compute $e_{\text{ttt}}(s)$.

2. **$4 \times 4$ Mini-Chess Evaluation Function (6 pts):**
   Using the lecture's additive evaluation function $e_{\text{chess}}(s) = (a_W + b_W + c_W) - (a_B + b_B + c_B)$ with piece values $\text{King} = 10$, $\text{Knight} = 5$, $\text{Pawn} = 1$, positional bonus $+2$ per piece in the 4 center squares, and threat bonus $+3$ per piece threat ($+20$ for threatening the opponent's King):
   - **White (`Max`):** King (edge), Knight (center, threatens Black's Pawn), Pawn (center, threatens nothing).
   - **Black (`Min`):** King (center, threatens White's Knight), Pawn (edge, threatens nothing).
   Compute $S_W$, $S_B$, and $e_{\text{chess}}(s)$. Then state what $e_{\text{chess}}(s)$ would become if White's Knight threatened Black's **King** instead of Black's Pawn.

3. **Stochastic `Expectiminimax` Decision (8 pts):**
   `Max` chooses action $A$ or $B$. Next is a Chance node with two dice outcomes $z_1$ ($P(z_1) = 1/4$) and $z_2$ ($P(z_2) = 3/4$), followed by a `Min` node choosing between two terminal payoffs:
   - Under **$A$**: $z_1 \to \{16, 20\}$, $z_2 \to \{8, 12\}$.
   - Under **$B$**: $z_1 \to \{24, 32\}$, $z_2 \to \{4, 10\}$.
   Compute the expected values $V(A)$ and $V(B)$ and determine `Max`'s optimal action.

---

### Question 10 (20 pts)
1. **3-Ply `Alpha-Beta` Pruning Trace (12 pts):**
   Consider a 3-ply game tree rooted at `A` (`MAX`), with children `B, C, D` (`MIN`), grandchildren `E, F, G, H, I, J` (`MAX`), and leaves visited left-to-right:
   - `B` $\to$ `E(4, 6)`, `F(7, 2)`
   - `C` $\to$ `G(3, 5)`, `H(9, 8)`
   - `D` $\to$ `I(6, 1)`, `J(10, 4)`
   Trace **`Alpha-Beta` Pruning** (`DFS`, left-to-right). For each cutoff, state: (a) the node where it occurs, (b) the active $[\alpha, \beta]$ bounds and returned value $v$, (c) whether it is an **$\alpha$-cutoff** or **$\beta$-cutoff**, and (d) the exact pruned nodes/leaves. Finally, give the root value, optimal move, and fraction of leaves pruned.

2. **3-Player Game Tree with Utility Vectors (8 pts):**
   Consider a depth-3 complete binary game tree where **Player 1 (`P1`)** moves at Root `R`, **Player 2 (`P2`)** moves at Level 1 (`M1, M2`), and **Player 3 (`P3`)** moves at Level 2 (`N1, N2, N3, N4`). The 8 terminal utility vectors $(v_1, v_2, v_3)$ left-to-right are:
   - `N1`: $(2, 5, 3),\; (6, 1, 7)$
   - `N2`: $(4, 8, 2),\; (1, 6, 5)$
   - `N3`: $(7, 2, 4),\; (3, 9, 1)$
   - `N4`: $(5, 4, 6),\; (2, 3, 2)$
   Compute the propagated utility vector at every internal node (`N1`–`N4`, `M1`–`M2`, and `R`), state `P1`'s optimal move, and briefly explain why `P1` cannot obtain $(7, 2, 4)$ despite it giving `P1` the highest payoff in the tree.

---

---

## Answer Key

### Part A: Multiple Choice
1. **B** — A **Game** is defined by its **objects** and **set of rules**; a **Play** is one concrete match/trajectory. In the state-space model, game rules serve as the **preconditions** of `SUCCESSORS(state)`.
2. **C** — `Minimax` uses `DFS`, giving $O(b^m)$ time and $O(bm)$ space. Against a suboptimal `Min`, `Minimax` still guarantees at least the `Minimax` value; riskier moves can exploit errors for higher payoff but perform worse if `Min` plays optimally.
3. **A** — Worst ordering gives $O(b^d)$ (no pruning), random ordering gives $O(b^{3d/4})$, and ideal ordering gives $O(b^{d/2})$ (effective branching factor $\sqrt{b}$, doubling reachable depth to $2d$).
4. **B** — Chance nodes multiply branching by $n$ per ply, yielding $O(b^m n^m)$. `Minimax` compares only orderings (preserved by any strictly increasing function), while `Expectiminimax` computes weighted sums (preserved only by positive affine $a \cdot e(s) + c$, $a > 0$).

---

### Part B: Agree / Disagree with Justification
5.
   - **(1) DISAGREE.** Two errors: (a) `Alpha-Beta` pruning is **exact**—it always returns the exact same minimax value and optimal move as `Minimax` (unlike *heuristic/forward pruning*); (b) the pruning condition is the **non-strict** inequality **$\alpha \ge \beta$** (`v >= beta` at `Max`, `v <= alpha` at `Min`), because equality already guarantees no strictly better outcome can be forced down that branch.
   - **(2) DISAGREE.** Multiplayer game trees ($k > 2$) have **no `Min` nodes**. Each player $P_i$ selfishly maximizes its **own** utility component $[\vec{v}(s')]_i$ and copies the **entire** winning vector upward intact.

6.
   - **(1) Horizon Effect & Quiescence Search:**
     - *Horizon Effect:* A fixed depth cutoff $d$ can tempt an agent into pointless delaying sacrifices that push an unavoidable major loss (e.g., losing a queen at depth $d+1$) just beyond depth $d$, hiding it from the static evaluation function.
     - *Quiescence Search:* Selectively extends the search beyond depth $d$ at "unstable" (non-quiet) positions—such as active captures, exchanges, or checks—until the board reaches a quiet position where $e(s)$ is reliable.
   - **(2) Four Reasons Imperfect-Information Games (Card Games) Are Harder:**
     1. Players hold **asymmetric / different information** (hidden cards).
     2. Requires **probabilistic estimation** of the opponent's possible hands.
     3. Moves serve a **dual purpose**: improving one's position **and gathering information** about the opponent's hand.
     4. Opponents can deliberately deceive via **bluffing**.

---

### Part C: Short Answer & Matching
7. **Matching:**
   - **1 $\to$ D** (`Transposition Tables`)
   - **2 $\to$ A** (`Heuristic / Forward Pruning`)
   - **3 $\to$ B** (`Openings` & `End Game moves`)
   - **4 $\to$ E** (Dynamic Evaluation Function)
   - **5 $\to$ C** (`Alliances`)

8.
   - **(1) Algebraic Proof of `Alpha-Beta` Exactness:**
     $$\text{Utility}(\text{root}) = \max\big(\min(3, 12, 8),\; \min(2, X, Y),\; \min(14, 5, 2)\big) = \max(3, Z, 2)$$
     where $Z = \min(2, X, Y) \le 2$ for **every** $X, Y \in \mathbb{R}$. Because $Z \le 2 < 3$, $\max(3, Z, 2) = 3$ regardless of $X$ and $Y$, proving that evaluating $X$ and $Y$ cannot alter the root's value.
   - **(2) Human Advantage & `Branch & Bound` Link:**
     - *Three human factors (Slide 6):* (1) **Heuristic selection** of candidate moves (pruning obviously bad moves intuitively), (2) **intuition** about game outcomes, and (3) **mechanical experience** in openings and endgames.
     - *Link to `B&B`:* Single-agent `DFS Branch & Bound` maintains one scalar upper bound (`BestCost`) to prune suboptimal paths; `Alpha-Beta` generalizes this to two competing agents by maintaining **two bounds**—a lower bound $\alpha$ for `Max` and an upper bound $\beta$ for `Min`—pruning whenever $\alpha \ge \beta$.

---

### Part D: Quantitative & Applied Problems
9.
   - **(1) Tic-Tac-Toe Evaluation:**
     - Blocked lines (both `X` and `O`, contribute $0$): **Row 1** (`X, _, O`), **Row 2** (`_, X, O`), **Anti-diagonal** (`O, X, X`).
     - $X_2 = 2$: **Col 1** (`X, _, X`) and **Main diagonal** (`X, X, _`).
     - $X_1 = 2$: **Row 3** (`X, _, _`) and **Col 2** (`_, X, _`).
     - $O_2 = 1$: **Col 3** (`O, O, _`).
     - $O_1 = 0$: none.
     - Score: $e_{\text{ttt}}(s) = 3(2) + 2 - (3(1) + 0) = 8 - 3 = \mathbf{+5}$ (favorable to `X`).

   - **(2) $4 \times 4$ Mini-Chess Evaluation:**
     - **White (`Max`):** $a_W = 10 + 5 + 1 = 16$, $b_W = 2 + 2 = 4$ (Knight & Pawn in center), $c_W = 3$ (Knight threatens Black Pawn) $\implies S_W = 16 + 4 + 3 = \mathbf{23}$.
     - **Black (`Min`):** $a_B = 10 + 1 = 11$, $b_B = 2$ (King in center), $c_B = 3$ (King threatens White Knight) $\implies S_B = 11 + 2 + 3 = \mathbf{16}$.
     - Initial score: $e_{\text{chess}}(s) = 23 - 16 = \mathbf{+7}$.
     - *If White's Knight threatens Black's King instead:* $c_W$ increases from $+3$ to $+20$ ($+17$ gain), so $S_W = 40$ and $e_{\text{chess}}(s) = 40 - 16 = \mathbf{+24}$.

   - **(3) Stochastic `Expectiminimax`:**
     - Under **$A$**: $V(A, z_1) = \min(16, 20) = 16$; $V(A, z_2) = \min(8, 12) = 8$.
       $$V(A) = \frac{1}{4}(16) + \frac{3}{4}(8) = 4 + 6 = \mathbf{10}$$
     - Under **$B$**: $V(B, z_1) = \min(24, 32) = 24$; $V(B, z_2) = \min(4, 10) = 4$.
       $$V(B) = \frac{1}{4}(24) + \frac{3}{4}(4) = 6 + 3 = \mathbf{9}$$
     - **Optimal choice:** **`A`** ($\max(10, 9) = 10$), despite $B$ having a higher payoff ($24$) under the lower-probability outcome $z_1$.

10.
    - **(1) 3-Ply `Alpha-Beta` Pruning Trace:**
      1. `A(MAX)` $[-\infty, +\infty] \to$ `B(MIN)` $[-\infty, +\infty] \to$ `E(MAX)` $[-\infty, +\infty]$: evaluates `4` ($\alpha=4$), `6` ($\alpha=6$); returns `6` to `B`.
      2. `B(MIN)` updates $\beta = 6$ (now $[-\infty, 6]$) and visits `F(MAX)` $[-\infty, 6]$.
      3. **Cutoff 1 ($\beta$-cutoff at `F`):** `F` evaluates `7`. Since $v = 7 \ge \beta = 6$, **`F` prunes leaf `2`** and returns `7`. `B` returns $\min(6, 7) = 6$ to `A`.
      4. `A(MAX)` updates $\alpha = 6$ (now $[6, +\infty]$) and visits `C(MIN)` $[6, +\infty] \to$ `G(MAX)` $[6, +\infty]$.
      5. `G` evaluates `3`, `5` and returns `5` to `C`.
      6. **Cutoff 2 ($\alpha$-cutoff at `C`):** `C` receives $v = 5 \le \alpha = 6$, so **`C` prunes entire subtree `H` (leaves `9, 8`)** and returns `5`. `A` keeps $\alpha = 6$.
      7. `A` visits `D(MIN)` $[6, +\infty] \to$ `I(MAX)` $[6, +\infty]$. `I` evaluates `6`, `1` and returns `6` to `D`.
      8. **Cutoff 3 (Equality $\alpha$-cutoff at `D`):** `D` updates $\beta = 6$. Because **$\alpha = 6 \ge \beta = 6$** ($v = 6 \le \alpha = 6$), **`D` prunes entire subtree `J` (leaves `10, 4`)** and returns `6`.
      - **Final Result:** Root value `A` $= \mathbf{6}$, optimal move **`A -> B`** (tied with `D` at $6$), **5 of 12 leaves pruned** (`2, 9, 8, 10, 4`, i.e., $41.7\%$) plus 2 internal nodes (`H, J`).

    - **(2) 3-Player Utility-Vector Tree:**
      - **Level 2 (`P3` maximizes $v_3$):**
        - `N1`: $\max_3((2,5,3),\; (6,1,7)) = \mathbf{(6, 1, 7)}$ ($7 > 3$)
        - `N2`: $\max_3((4,8,2),\; (1,6,5)) = \mathbf{(1, 6, 5)}$ ($5 > 2$)
        - `N3`: $\max_3((7,2,4),\; (3,9,1)) = \mathbf{(7, 2, 4)}$ ($4 > 1$)
        - `N4`: $\max_3((5,4,6),\; (2,3,2)) = \mathbf{(5, 4, 6)}$ ($6 > 2$)
      - **Level 1 (`P2` maximizes $v_2$):**
        - `M1`: $\max_2((6,1,7),\; (1,6,5)) = \mathbf{(1, 6, 5)}$ ($6 > 1$)
        - `M2`: $\max_2((7,2,4),\; (5,4,6)) = \mathbf{(5, 4, 6)}$ ($4 > 2$)
      - **Root `R` (`P1` maximizes $v_1$):**
        - `R`: $\max_1((1,6,5),\; (5,4,6)) = \mathbf{(5, 4, 6)}$ ($5 > 1$) $\implies$ `P1` chooses **`R -> M2`**.
      - *Why `P1` cannot obtain $(7, 2, 4)$:* At node `M2`, `P2` chooses rationally to maximize $v_2$ and picks `N4` = $(5, 4, 6)$ ($v_2 = 4$) over `N3` = $(7, 2, 4)$ ($v_2 = 2$), blocking `P1`'s highest payoff.
