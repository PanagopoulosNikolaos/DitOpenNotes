# 03 — Problem Solving and State Space Representation (SOS Core Notes)
*Exam-Ready Core Notes (EN)*

> **Primary Sources:** `Lectures/lecture_03_problem_solving_blind_search.pdf` (Slides 1–57) & `Resources/Notes/03_problem_solving_state_space.md`
> **Course Role:** Foundation of **Pillar 2** (*Problem Solving, Blind/Heuristic Search, Adversarial Games, `CSP`*).

---

## 1. Core Concepts & Key Definitions

### 1.1 The AI Equation & Independence of Definition from Solving
- **Artificial Intelligence Equation (Slide 3):**
  $$\text{Artificial Intelligence} = \text{Knowledge Representation} + \text{Representation Algorithms}$$
  *(In broader literature this is often phrased as "Knowledge Representation + Search/Reasoning Algorithms"; for exams, remember the exact phrasing on Slide 3.)*
- **Intuitive components of any problem (Slide 4):** (1) A given (*initial*) state, (2) A desired (*goal*) state, (3) Available actions to transition between them.
- **Fundamental Principle (Slide 4):** The formal definition of a problem is **independent of the complexity of solving it**; computational complexity pertains to the **search algorithm** chosen to solve it.

### 1.2 State, Abstraction, Adequacy & World Components
- **State (Slide 21):** A snapshot ("photograph") of the problem world at a specific moment in time.
- **Two Principles of Good State Representation:**
  1. **Abstraction:** Includes **only** information relevant to solving the problem (e.g., in Blocks World, color, weight, and material are ignored).
  2. **Adequate Representation:** Includes **all** necessary information to verify operator preconditions and the goal condition.
- **Three World Components (Slides 19–23):**
  - **Objects:** Entities in the world (e.g., Blocks `A, B, C`, Table `T`, `3` Missionaries, `3` Cannibals, Boat, River Banks).
  - **Properties:** Unary attributes of objects (e.g., *Block A is clear*, *two-person boat*).
  - **Relations:** Multi-argument links among objects (e.g., *A is on B*, *Boat is on the left bank*).
- **Formal Representation Language (e.g., Logic / `Prolog`, Slide 21):**
  ```prolog
  blocks([a, b, c]).
  on(a, b).
  on(b, table).
  on(c, table).
  ```

### 1.3 Transition Operators
- **Definition (Slide 24):** A mapping from one world state to one or more new states:
  $$t : S \to \mathcal{P}(S) \quad (\text{or deterministically } t : S \rightharpoonup S)$$
- **Operator Structure:**
  - **Preconditions:** Logical conditions that must hold in the current state for the operator to be applicable.
  - **Effects:** Changes to properties and relations that produce the resulting state.
- **Non-Determinism / Uncertainty (Slide 24):** Producing **multiple new states** from a single operator application signifies **uncertainty** regarding its effects (not a modeling error).

### 1.4 State Space ($S$) vs. Search Space ($SP$)
- **State Space ($S$, Slide 26):** The set of all **valid/allowable states** of the problem. Represented as a graph (nodes = valid states, edges = possible transitions).
- **Accessible State (Slide 42):** A state $s \in S$ is accessible from $I$ if there exists an operator sequence $t_1, \dots, t_k \in T$ ($k \ge 0$) such that $s = t_k(\dots(t_1(I))\dots)$.
- **Search Space ($SP$, Slides 42–43):** The set of all states **accessible (reachable) from the initial state $I$**:
  $$SP = \{ s \in S \mid \exists\, t_1, \dots, t_k \in T \text{ such that } s = t_k(\dots(t_1(I))\dots) \} \subseteq S$$
- **Geometric Example ($9 \times 6$ Grid, Slide 43):** All unblocked cells belong to $S$, but free cells walled off behind obstacles cannot be reached from start cell `S` — thus they belong to $S \setminus SP$.

### 1.5 Search Tree & Combinatorial Explosion
The search space graph $SP$ can **always** be transformed into a **Search Tree** (Slides 45–47):

| Tree Component | Meaning in the Search Space |
|---|---|
| **Node** | A state (together with the path by which it was reached). |
| **Root** | The initial state $I$ (depth $d = 0$). |
| **Leaf / Tip (Terminal Node)** | A goal state ($g \in G$) or a **Dead Node** (no transition operator can be applied). |
| **Branch** | A transition operator transforming a Parent State into a Child State. |
| **Solution** | A Path connecting the root $I$ to a goal state $g \in G$. |
| **Expansion** | The process of generating all child states of a node. |
| **Branching Factor ($b$)** | Number of children per expansion (usually **Average Branching Factor** — an indicator of problem difficulty). |
| **Depth ($d$)** | Distance of a state from $I$ in number of applied operators. |

- **Three Critical Consequences of Graph-to-Tree Conversion (Slides 47, 52):**
  1. **Multiple nodes for the same state** (when multiple paths or revisits exist).
  2. **Graph cycles $\implies$ infinite paths** in the tree (a finite $SP$ can generate an infinite search tree).
  3. **Combinatorial Explosion:** Exponential growth in the number of nodes across expansions. For constant $b > 1$:
     $$\text{Nodes at depth } d = b^d, \qquad \text{Total nodes up to depth } d:\; N(b, d) = \sum_{k=0}^{d} b^k = \frac{b^{d+1} - 1}{b - 1} = \Theta(b^d)$$

### 1.6 Core Search Algorithm Properties (Slides 36, 44, 48)
1. **Exhaustive:** The set of states it examines equals the entire search space $SP$.
2. **Complete:** Guaranteed to find a solution for any goal state, provided one exists. Otherwise: **Incomplete**.
3. **Optimal Solution:** Minimizes (or maximizes) an evaluation/cost measure; when no explicit cost exists, it is the **shortest** solution.
4. **Admissible:** Guaranteed to find the **optimal** solution, provided one exists.
- **Key Implication (SOS):**
  $$\text{Exhaustive} \implies \text{Complete} \qquad (\text{the converse is FALSE})$$

---

## 2. Formal Models, Comparisons & Taxonomies

### 2.1 Two Problem Description Methods: State Space vs. Reduction

| Criterion | State Space Representation (Slide 28) | Reduction Representation (Slides 34–35) |
|---|---|---|
| **Formal 4-Tuple** | $P = (I, G, T, S)$ with $I \in S,\; G \subseteq S$ | $P = (ID, GD, TR, PP)$ |
| **Components** | $I$: initial state, $G$: goal states, $T$: transition operators, $S$: state space | $ID$: initial description, $GD$: goal descriptions, $TR$: reduction operators, $PP$: primitive problems |
| **Mechanism** | Step-by-step transitions between states | Recursive decomposition of a problem into simpler subproblems |
| **Solution** | $t_n(\dots(t_2(t_1(I)))\dots) = g \in G$ *(operator sequence or just $g$)* | All subproblems reduced to directly solvable $PP$ |
| **Structure** | `OR` graph/tree (one valid path suffices) | `AND/OR` tree/graph (all subproblems must be solved) |
| **Examples** | 8-Puzzle, Missionaries & Cannibals, Bridge Crossing, Thessaloniki Map | Towers of Hanoi, symbolic integration, theorem proving |

*(Note: Slide 28 contains a typo "$g \in g$"; the mathematically correct notation is $g \in G$. Also, $G$ may contain multiple goal states or be specified only by desired properties, e.g., three `X`'s in a row in Tic-Tac-Toe.)*

### 2.2 The 4 Problem Categories (Slides 37–38)

| Category | Knowledge of Goal State $G$ | What Counts as a "Solution" | Lecture Examples |
|---|---|---|---|
| **1. Planning** | Fully known | Sequence of actions ($t_1, \dots, t_n$) | Action planning, navigation, strategy, logistics |
| **2. Constraint Satisfaction (`CSP`)** | Only certain properties known | A complete instance of a goal state $g$ | Scheduling, crosswords, cryptarithmetic |
| **3. Configuration** | Only certain properties known | **Both** a complete goal state $g$ **and** the action sequence | System synthesis / configuration |
| **4. Optimization** | Only certain properties + criterion | The **optimal** solution (feasible solutions are easy to find, optimal is hard) | `TSP`, minimum time/cost |

### 2.3 Multiplicity of Solutions & Optimality Measures (Slide 36)
When multiple solutions exist, optimality is evaluated by:
1. **Number of transitions** (shortest solution when step costs are uniform/absent).
2. **Total cost** (when transitions have unequal costs, e.g., crossing times on the bridge).
3. **Value of the final state** (when different goal states carry different values/utilities).

### 2.4 Problem Spectrum & Sliding-Tile Puzzle Scale (Slides 5–13, 17)
- **Didactic (Toy):** Tic-Tac-Toe, Blocks World, $8/15/24$-Puzzle, Towers of Hanoi, Pathfinding, Missionaries & Cannibals, Water Jugs ($70\text{ ml}, 50\text{ ml} \to 40\text{ ml}$), Family Crossing the Bridge, 8-Queens.
- **Hard Theoretical:** Theorem proving, `TSP`, Chess ($b \approx 35$), $N$-Queens.
- **Real-World:** Route finding, `TSP` touring, `VLSI` circuit layout (cell layout, channel routing), Robot navigation, Automatic assembly sequencing (protein design), Web search.
- **Core Takeaway:** The **exact same techniques** scale from didactic puzzles to hard real-world problems.
- **$(k^2-1)$-Puzzle Scale (reachable states $= \frac{(k^2)!}{2}$):**
  - 8-puzzle: $181{,}440$ (trivial to solve).
  - 15-puzzle: $\approx 1.05 \times 10^{13}$ (**easily solved optimally**, Slide 17).
  - 24-puzzle: $\approx 7.76 \times 10^{24}$ (**not solved optimally in general**, Slide 17).

### 2.5 Taxonomy of the 15 Search Algorithms & 8 Selection Criteria (Slides 40–41, 49)

| Category | Algorithm (Abbreviation — Full Name) | Specialization in `general` |
|---|---|---|
| **Blind** | `DFS` — Depth-First Search | `insert` at front (`LIFO`) |
| | `BFS` — Breadth-First Search | `insert` at end (`FIFO`) |
| | `ID` — Iterative Deepening | Repeated `DFS` with depth-limit `prune` |
| | `BiS` — Bi-directional Search | Two frontiers (from $I$ and $G$) until intersection |
| | `B&B` — Branch and Bound | `prune` when partial cost $\ge \text{BestCost}$ |
| **Heuristic / Local** | `HC` — Hill Climbing | Keep only best neighbor (`reorder` + strict `prune`) |
| | `EHC` — Enforced Hill Climbing | `HC` + `BFS` to escape plateaus |
| | `SA` — Simulated Annealing | Probabilistic acceptance of worse moves |
| | `TS` — Tabu Search | Maintain `tabu` list of recently visited states |
| | `BS` — Beam Search | `reorder` + `prune` keeping only top $k$ nodes |
| | `BestFS` — Best-First Search | `reorder` by heuristic estimate $h(n)$ |
| | `A*` — A-star | `reorder` by $f(n) = g(n) + h(n)$ |
| | `IDA*` — Iterative Deepening A* | `DFS` with `prune` at increasing $f(n)$ thresholds |
| **Games** | `Minimax` — Minimax Search | Alternating `MAX`/`MIN` levels for 2 players |
| | `AB` — Alpha-Beta | `Minimax` with provable `prune` ($\alpha \ge \beta$) |

**The 8 Algorithm Selection Criteria (Slide 49):** (1) Number of visited states, (2) Ability to find solutions if they exist (*completeness*), (3) Number of solutions required, (4) Quality of solutions (*optimality*), (5) Time efficiency, (6) Space/memory efficiency, (7) Ease of implementation, (8) Ability to prune states.

---

## 3. Algorithms, Data Structures & Procedures

### 3.1 Three Fundamental Mechanisms (Slides 49–52)
1. **Search Frontier:** Ordered list of states that have been generated/visited but **not yet expanded/checked**. Its ordering defines the search strategy.
2. **Closed Set:** Set of all states that **have already been expanded/checked**. Checking $s \in \text{Closed}$ prevents **loops** and redundant expansions.
3. **Pruning:** Discarding states or entire subtrees under specific conditions:
   - **Provable pruning:** Mathematically proven that no better solution exists in the subtree (`B&B`, `Alpha-Beta`).
   - **Heuristic pruning:** Discarding based on heuristic criteria (`Beam Search` — may sacrifice completeness).

### 3.2 General Search Algorithm

#### Formal Pseudocode (Slide 54 — stops at the first solution)
```pascal
algorithm general(InitialState, FinalState)
begin
    Closed <- {};
    Frontier <- <InitialState>;
    CurrentState <- First(Frontier);
    while CurrentState not in FinalState do
        Frontier <- delete(CurrentState, Frontier);
        if CurrentState not in Closed then
        begin
            Next <- Expand(CurrentState);
            Frontier <- insert(Next, Frontier);
            Frontier <- prune(Frontier);
            Frontier <- reorder(Frontier);
            Closed <- Closed union {CurrentState};
        end;
        if Frontier = {} then return failure;
        CurrentState <- First(Frontier);
    endwhile;
end.
```
*(Note: Slide 54 writes `ClosedSet` in the `if` statement instead of `Closed` — both refer to the same set.)*

#### 11-Step Descriptive Procedure (Slide 53 — finds ALL solutions)
1. Place the initial state in the `Frontier`.
2. If `Frontier` is empty $\to$ stop.
3. Take the first state in the `Frontier`.
4. If it is in `Closed` $\to$ go to step 2.
5. If it is a goal state $\to$ **print the solution and go to step 2**.
6. Apply transition operators to generate child states.
7. Insert the new child states into the `Frontier`.
8. Prune (`prune`) unnecessary states from the `Frontier`.
9. Reorder (`reorder`) the `Frontier`.
10. Add the parent state to `Closed`.
11. Go to step 2.

- **SOS Termination Difference:** The 11-step version (Step 5) **does not halt** on the first goal; it prints and loops back to Step 2 until `Frontier` empties (finding all solutions). The `general` pseudocode (`while CurrentState not in FinalState`) **halts immediately** upon popping the first goal state.
- **Three Specialization Hooks:** `insert` (where children are placed), `prune` (which states are discarded), `reorder` (how the frontier is sorted).

---

## 4. High-Yield Worked Examples

### Example 1: Family Crossing the Bridge (Slides 16, 32)
**Given:** `G` ($12'$), `F` ($8'$), `M` ($6'$), `S` ($3'$), `B` ($1'$), flashlight $\varphi$ lasts $30'$. Every crossing needs the flashlight, carries $1$ or $2$ people, and takes $\max(\tau(x), \tau(y))$.
- **Formalization $P = (I, G, T, S)$:**
  - States: $(L, R, \text{pos}, t)$ with $L \cup R = \{G,F,M,S,B\}$, $\text{pos} \in \{A, \Delta\}$, $t \le 30$.
  - $I = (\{G,F,M,S,B\}, \emptyset, A, 0)$, $\; G = \{(\emptyset, \{G,F,M,S,B\}, \Delta, t) \mid t \le 30\}$.
  - Operators: `cross_LR(X)` / `cross_RL(Y)` for $1 \le |X|,|Y| \le 2$, requiring flashlight presence and $t + \max \tau \le 30$.
- **Greedy strategy (fastest `B` escorts everyone):** $(B,G:12) + (B:1) + (B,F:8) + (B:1) + (B,M:6) + (B:1) + (B,S:3) = \mathbf{32' > 30'}$ (**fails**).
- **Optimal solution (pair `G` & `F`, since $2\tau(S) = 6 < \tau(F) + \tau(B) = 9$):**
  1. `B, S` ($A \to \Delta$): $+3'$ (cum. $3'$)
  2. `B` ($\Delta \to A$): $+1'$ (cum. $4'$)
  3. `G, F` ($A \to \Delta$): $+12'$ (cum. $16'$)
  4. `S` ($\Delta \to A$): $+3'$ (cum. $19'$)
  5. `B, M` ($A \to \Delta$): $+6'$ (cum. $25'$)
  6. `B` ($\Delta \to A$): $+1'$ (cum. $26'$)
  7. `B, S` ($A \to \Delta$): $+3'$ (**Total: $29' \le 30'$**).

### Example 2: Missionaries and Cannibals (Slides 22–23, 25, 27, 29–31)
- **State:** $(M_L, C_L \parallel M_R, C_R, \text{Boat})$. $I = (3M, 3C \parallel 0M, 0C, L)$, $G = \{(0M, 0C \parallel 3M, 3C, R)\}$.
- **Safety Constraint (on BOTH banks):** $(M = 0) \lor (M \ge C)$.
- **Sample Operator (Slide 25 — Move 2 Missionaries `L -> R`):**
  - *Preconditions:* $M_L \ge 2$, boat on bank `L`, valid missionary-cannibal ratio on both banks after the move.
  - *Effects:* Boat on bank `R`, $M_L \leftarrow M_L - 2$, $M_R \leftarrow M_R + 2$.
- **11-Step Solution (Slides 29–31):**
  $(3,3,L) \xrightarrow{1M,1C} (2,2,R) \xrightarrow{1M} (3,2,L) \xrightarrow{2C} (3,0,R) \xrightarrow{1C} (3,1,L) \xrightarrow{2M} (1,1,R) \xrightarrow{1M,1C} (2,2,L) \xrightarrow{2M} (0,2,R) \xrightarrow{1C} (0,3,L) \xrightarrow{2C} (0,1,R) \xrightarrow{1M} (1,1,L) \xrightarrow{1M,1C} (0,0,R)$.

### Example 3: Tracing `general` on the Slide 47 Graph
**Graph:** $I = a$, $G = \{i\}$, adjacency lists (alphabetical): $a:[b,e,f],\; b:[a,c],\; c:[b,d,k],\; d:[c,g,k],\; e:[h],\; f:[d],\; g:[ ],\; h:[e],\; i:[ ],\; k:[c,i]$.
- **With Queue (`FIFO`) & `Closed` (compact trace):**
  - Expansion order: $a \to b \to e \to f \to (a\text{ loop}) \to c \to h \to d \to (b,d\text{ loops}) \to k\text{ (generates }i) \to (e,c\text{ loops}) \to g\text{ (dead end)} \to (k,c\text{ loops}) \to i\text{ (Goal, Step 16)}$.
  - **Solution (length 4):** $a \to b \to c \to k \to i$ *(equal-length alternative: $a \to f \to d \to k \to i$)*.
- **With Stack (`LIFO`) WITHOUT `Closed`:** `<a >` $\to$ `<b, e, f>` $\to$ `<a, c, e, f>` $\to$ `<b, e, f, c, e, f>` $\implies$ **infinite loop** $a \to b \to a \to b \to \dots$ (incomplete).

### Example 4: Reduction on Towers of Hanoi (Slides 34–35)
- **4-Tuple $P = (ID, GD, TR, PP)$:**
  - $ID = H(n, i, k, j)$, $GD =$ all $n$ disks stacked on peg $k$.
  - $TR$ (for $m > 1$): $H(m, x, z, y) \implies \langle H(m-1, x, y, z),\; H(1, x, z, y),\; H(m-1, y, z, x) \rangle$.
  - $PP = \{H(1, x, z, y) \mid x \ne z\}$ (direct move `move(x -> z)`).
- **Moves for $n = 3$ (7 leaves read left-to-right):**
  `i->k`, `i->j`, `k->j`, `i->k` (disk 3), `j->i`, `j->k`, `i->k`.
- **Recurrence & Closed Form:**
  $$M(1) = 1, \quad M(n) = 2M(n-1) + 1 \implies M(n) = 2^n - 1$$
  For $n = 3 \Rightarrow M(3) = 7$; for $n = 5$ (Slide 34) $\Rightarrow M(5) = 31$.

### Example 5: 8-Queens (Slide 18) & Thessaloniki Route Map (Slides 55–57)
- **Representation Impact on 8-Queens:**
  - *Naive Incremental* (any empty square): $\frac{64!}{56!} \approx 1.78 \times 10^{14}$ sequences.
  - *Smart Incremental* (column-by-column, non-attacking): only **$2{,}057$ states** (11 orders of magnitude reduction; $92$ solutions).
  - *Complete-State Formulation*: $8^8 = 16{,}777{,}216$ states ($1$ queen per column, move within column, $b = 56$) — ideal for local search (`HC`, `SA`, `TS`).
- **Thessaloniki Center Map ($I = A$, $G = \{T_1, T_2\}$, directed one-way streets):**
  - *Dead Nodes ($\text{out-degree}=0$):* $\Delta_4, \Delta_{23}, \Delta_{24}$.
  - *Cycles:* e.g., $\Delta_8 \leftrightarrow \Delta_{17}$, $A \to \Delta_2 \to \Delta_5 \to \Delta_8 \to \Delta_1 \to A$, $\Delta_1 \to \Delta_3 \to \Delta_7 \to \Delta_{12} \to \Delta_1$.
  - *Shortest path (8 transitions):* $A \to \Delta_2 \to \Delta_5 \to \Delta_8 \to \Delta_{17} \to \Delta_{20} \to \Delta_{22} \to \Delta_{19} \to T_2$ *(reaching $T_1$ takes 10 transitions)*.

---

## 5. Common Pitfalls & SOS Exam Questions

### 5.1 Six Critical Exam Traps
1. **$S$ vs. $SP$:** $S$ contains *all* allowable states; $SP \subseteq S$ contains *only* states reachable from $I$.
2. **State vs. Search Tree Node:** A finite graph $SP$ with cycles yields an **infinite** search tree where the same state appears in many nodes.
3. **Exhaustive $\implies$ Complete (NOT vice versa):** A complete algorithm (e.g., `BFS`, `A*`) does not need to be exhaustive.
4. **Complete vs. Admissible:** Complete guarantees *a* solution; Admissible guarantees the *optimal* solution.
5. **Missionaries & Cannibals — Forgetting $M = 0$:** Safety is $(M = 0) \lor (M \ge C)$ on **both banks**, otherwise valid states like $(3M, 0C \parallel 0M, 3C)$ are wrongly rejected.
6. **Check Timing in `general` (Slide 54):**
   - Both the goal test (`CurrentState not in FinalState`) and loop check (`CurrentState not in Closed`) happen when **popping** from the front of `Frontier` — **not** when generating children `Next`.
   - Adding `CurrentState` to `Closed` happens **after** expansion.

### 5.2 High-Probability SOS Exam Questions
- **"The complexity of solving a problem is determined solely by its problem definition." (T/F)**
  $\to$ **False (Slide 4):** The formal definition of a problem is independent of solving complexity, which depends on the search algorithm *(even though better abstraction shrinks $S$)*.
- **"A transition operator that produces multiple new states indicates a poorly defined problem." (T/F)**
  $\to$ **False (Slide 24):** Multiple resulting states simply represent **uncertainty** (non-determinism) about the operator's effects.
- **"When do we care only about the goal state vs. the action sequence?"**
  $\to$ *Goal state only:* `CSP`, exam/timetable scheduling, crosswords. *Action sequence:* `Planning`, navigation, chess, Missionaries & Cannibals.
- **"Must-memorize exam items:"**
  $\to$ Both 4-tuples $P = (I, G, T, S)$ and $P = (ID, GD, TR, PP)$, the subset relation $SP \subseteq S$, Exhaustive/Complete/Admissible definitions, the `general` pseudocode structure, and the 15 algorithm names.

---

## 6. Quick-Reference Cheat Sheet

| Concept | Formula / Core Rule | Exam Key |
|---|---|---|
| **AI Equation** | $\text{AI} = \text{Knowledge Representation} + \text{Representation Algorithms}$ | Definition independent of solving complexity |
| **State** | Objects + Properties + Relations | Abstraction (relevant only) & Adequacy (all needed) |
| **State Space Problem** | $P = (I, G, T, S)$, solution $t_n(\dots t_1(I)\dots) = g \in G$ | Multiple operator outputs $\implies$ uncertainty |
| **Search Space** | $SP = \{s \in S \mid s \text{ accessible from } I\} \subseteq S$ | Subgraph of $S$ (excludes unreachable states) |
| **Reduction Problem** | $P = (ID, GD, TR, PP)$ | Decompose into subproblems down to $PP$ (Hanoi: $2^n - 1$) |
| **Tree & Explosion** | Depth $d$: $b^d$, Total: $\frac{b^{d+1}-1}{b-1}$ | Cycles $\implies$ infinite paths; Leaves = $G$ or Dead Node |
| **Properties** | $\text{Exhaustive} \implies \text{Complete}$; Admissible $\implies$ Optimal | Never confuse Complete with Admissible or Exhaustive |
| **`general` Algorithm** | `Frontier` + `Closed` + `Expand` + `insert`/`prune`/`reorder` | `Closed` prevents loops; 11-step = all solutions, pseudocode = 1st solution |
