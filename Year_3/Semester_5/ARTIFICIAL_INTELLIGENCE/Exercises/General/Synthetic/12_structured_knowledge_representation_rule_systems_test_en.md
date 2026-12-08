# 12 — Structured Knowledge Representation and Rule Systems (Synthetic Practice Test)

> **Sources:** `Resources/Summaries/12_structured_knowledge_representation_rule_systems_core_notes_en.md` and `Resources/Notes/12_structured_knowledge_representation_rule_systems.md`
> **Course Pillar:** Pillar 3 — Knowledge Representation, Formal Logic, Inference & Rule Systems
> **Difficulty:** Medium
> **Total Questions:** 10 | **Total Points:** 100 | **Suggested Time:** 60 minutes

---

## Part A: Multiple Choice (4 × 5 pts = 20 pts)

### Question 1 (5 pts)
According to the course's strict definitions of hierarchical links in **Semantic Networks**, which statement accurately distinguishes `AKO`, `ISA`, and `INSTANCE_OF`?

- **A.** `AKO` connects an instance to a class; `ISA` connects a class to a class and allows adding new properties; `INSTANCE_OF` may act as a superclass.
- **B.** `AKO` connects a class to a class and permits adding new properties; `ISA` connects a class to a class and strictly forbids adding new properties (only inheriting or overriding existing values); `INSTANCE_OF` connects an object (instance) to a class and can never be a superclass.
- **C.** `AKO` and `ISA` are completely interchangeable synonyms, whereas `INSTANCE_OF` connects two classes without inheritance.
- **D.** `ISA` forbids overriding existing property values, whereas `AKO` forbids inheriting properties from parent classes.

---

### Question 2 (5 pts)
In **Conceptual Graphs (`CGs`)**, consider a ternary relation `between` ($n = 3$) and a unary relation `past` ($n = 1$). Following Sowa's arc direction and numbering rules, which description is correct?

- **A.** For `between`, all 3 arcs point away from the relation and are numbered `1, 2, 3`; for `past`, its single arc points toward the relation.
- **B.** For `between`, the first arc points away from the relation and the remaining two point toward it; for `past`, no arc is drawn.
- **C.** For `between`, the first 2 arcs point toward the relation (numbered `1, 2`) and the 3rd arc points away from the relation (unnumbered); for `past`, its single arc points away from the relation (`(past) -> [Situation: ...]`).
- **D.** For `between`, all 3 arcs point toward the relation and only the 3rd arc is numbered; for `past`, its arc is bidirectional.

---

### Question 3 (5 pts)
Under the **Peirce–Sowa inference rules** for Conceptual Graphs, suppose a subgraph $u$ lies inside a **negative context** (nested within an odd number of negations, e.g., depth $1$ or $3$). Which operation is **truth-preserving (valid)**?

- **A.** **Erasure:** replacing $u$ by a generalization of $u$, or erasing $u$ altogether.
- **B.** **Insertion:** replacing $u$ by a specialization of $u$, or inserting any new graph into that context.
- **C.** Removing a single negation box around $u$ so that $u$ moves into a positive context.
- **D.** Applying **Unrestrict** or **Detach** to $u$ to generalize it inside the negative context.

---

### Question 4 (5 pts)
Which of the three rule forms in **Rule-Based Systems** represents **purely procedural (`event-driven`)** knowledge and explicitly specifies *when* the rule's condition is evaluated and its actions execute?

- **A.** Deductive Rule (`IF conditions THEN conclusion`).
- **B.** Production Rule (`IF conditions THEN actions`).
- **C.** Active Rule / `ECA` (`ON event IF conditions THEN actions`).
- **D.** Definite Horn Rule (`q1, ..., qn -> r`).

---

## Part B: Agree / Disagree with Justification (2 × 10 pts = 20 pts)

### Question 5 (10 pts)
State whether you **AGREE** or **DISAGREE** with each statement and provide a concise technical justification (5 pts each):

1. *"Frames are superior to Semantic Networks because Frames support inheritance, procedural attachment (demons), and `DEFAULT` values, whereas Semantic Networks lack these capabilities."*
2. *"The six Canonical Formation Rules (`Copy`, `Simplify`, `Restrict`, `Unrestrict`, `Join`, `Detach`) in Conceptual Graphs are sound inference rules that always preserve truth in positive contexts."*

---

### Question 6 (10 pts)
1. Contrast **Frames** and **Objects** across at least **four** of the six comparison dimensions presented in the course (e.g., role of class, instance conformance, access control, location of control code, activation of behavior). (6 pts)
2. State **one key advantage** and **two key limitations** of **Conceptual Dependency (`CD`, Schank)**, and briefly explain the main trade-off of **Scripts** when real-world events deviate from the stereotypical sequence. (4 pts)

---

## Part C: Short Answer & Matching (2 × 10 pts = 20 pts)

### Question 7 (10 pts)
Match each characteristic or application scenario (1–5) with the corresponding formalism or mechanism (A–E) (2 pts each):

| Characteristic / Scenario | Formalism / Mechanism |
|---|---|
| 1. Best suited for **few initial data $\to$ many derived conclusions** (e.g., diagnosis, `CLIPS`). | **A.** `Projection` ($\pi v$) in Conceptual Graphs |
| 2. Best suited for **few target conclusions $\to$ many possible data** (e.g., monitoring, `Prolog`). | **B.** Structural components of a `Script` |
| 3. `Entry Conditions`, `Results`, `Props`, `Roles`, `Track`, and `Scenes`. | **C.** Primitive `ACTs` in Conceptual Dependency (`CD`) |
| 4. `ATRANS` (abstract possession transfer) and `PTRANS` (physical location transfer). | **D.** `Forward Chaining` (`Data-Driven`) |
| 5. Sound and complete **only** for simple CGs (no contexts, no negations, no coreferences). | **E.** `Backward Chaining` (`Goal-Driven`) |

---

### Question 8 (10 pts)
1. **Frame Lookup `find()` & Multiple Inheritance via `BFS` (5 pts):**
   Consider the following frame hierarchy:
   - `VEHICLE`: `energy = mechanical`, `max_speed = 30 km/h`
   - `BICYCLE` (`AKO: VEHICLE`): `frame_material = aluminum`
   - `ELECTRIC_VEHICLE` (`AKO: VEHICLE`): `max_speed = 45 km/h`, `battery = lithium`
   - `MOUNTAIN_BIKE` (`ISA: BICYCLE`): `tires = knobby`
   - `HYBRID_BIKE` (`ISA: MOUNTAIN_BIKE`, `ISA: ELECTRIC_VEHICLE`): `weight = 18 kg`

   Trace `find(HYBRID_BIKE, max_speed, V)` and `find(HYBRID_BIKE, frame_material, W)` using **Breadth-First Search (`BFS`)** to resolve multiple inheritance. Show the frames visited at each depth level and state the returned values $V$ and $W$.
2. **Three Rule Forms & Structural Advantages (5 pts):**
   Given a smart-thermostat scenario (*Condition:* room temperature $> 28^\circ\text{C}$ and window is closed; *Cause:* cooling is off; *Action:* turn on AC unit; *Event:* temperature sensor reading arrives):
   - Write the corresponding **Deductive Rule**, **Production Rule**, and **Active Rule (`ECA`)**. (3 pts)
   - Name the **three specific structural advantages** of rule-based knowledge representation. (2 pts)

---

## Part D: Conceptual Graphs (`Peirce–Sowa`) & Rule Chaining Problems (2 × 20 pts = 40 pts)

### Question 9 (20 pts)
Assume the concept type hierarchy:
`Entity >= {Action, Person, Award, University}`, `Person >= {Student, Researcher}`, `Award >= {Scholarship}`.

1. **Linear Conceptual Graph & Coreference (4 pts):**
   Represent the sentence *"Student Elena writes a thesis and submits that same thesis to a university"* in linear CG notation using `[Student: 'Elena']`, `[Write]`, `[Thesis: *x]`, `[Submit]`, `[Thesis: ?x]`, `[University]`, and relations `(agent)`, `(object)`, `(destination)`.
2. **Projection ($\pi v$) (4 pts):**
   Given the general graph $v$:
   `[Person] <- (agent) <- [Publish] -> (object) -> [Paper]`
   and the specific graph $u$:
   `[Researcher: 'Nikos'] <- (agent) <- [Publish] -> (object) -> [Paper: #42] -> (venue) -> [Journal: 'AI']`
   Determine whether $v$ projects onto $u$. If yes, write the projected subgraph $u' = \pi v$ and justify each concept mapping.
3. **Peirce–Sowa 4-Step Proof (12 pts):**
   Given the `IF-THEN` rule `(1)` encoded with nested negations (*"If a person wins at the University of Ioannina, then that person receives a scholarship"*):
   - `(1)` `NOT[ [Person: *x] <- (agent) <- [Win] -> (location) -> [University: 'Ioannina']  NOT[ [Person: ?x] <- (recipient) <- [Scholarship] ] ]`
   and the Depth-0 (**POSITIVE**) fact `(2)`:
   - `(2)` `[Student: 'Elena'] <- (agent) <- [Win] -> (location) -> [University: 'Ioannina']`

   Prove `[Person: 'Elena'] <- (recipient) <- [Scholarship]` step-by-step using the **Peirce–Sowa inference rules**. For each step, explicitly state the **rule applied**, the **context depth and polarity (`POS`/`NEG`)**, and the **resulting graph**.

---

### Question 10 (20 pts)
Consider the following 6-rule cybersecurity diagnostic knowledge base:

- **Rule 1:** `IF high_cpu(S) OR high_mem(S) -> overloaded(S)`
- **Rule 2:** `IF failed_logins(S) OR (open_port(S, 22) AND unknown_ip(S)) -> suspicious_access(S)`
- **Rule 3:** `IF overloaded(S) AND (outbound_spike(S) OR (suspicious_access(S) AND modified_bin(S))) -> compromised(S)`
- **Rule 4:** `IF compromised(S) AND encrypted_files(S) -> ransomware(S)`
- **Rule 5:** `IF compromised(S) AND outbound_spike(S) -> data_exfil(S)`
- **Rule 6:** `IF suspicious_access(S) AND NOT overloaded(S) -> brute_force(S)`

1. **Forward Chaining Trace (10 pts):**
   Given initial facts for server `srv1`: `high_mem(srv1)`, `outbound_spike(srv1)`, `encrypted_files(srv1)`.
   Execute **Forward Chaining** cycle by cycle until termination. At each cycle, state which rules fire, which new facts are added to working memory, and list all final derived conclusions. Briefly note how this trace illustrates a characteristic trade-off of Forward Chaining.
2. **Backward Chaining Trace (10 pts):**
   Consider server `srv2` with the following ground truth (supplied only when queried):
   `high_cpu(srv2) = True`, `outbound_spike(srv2) = False`, `failed_logins(srv2) = False`, `open_port(srv2, 22) = True`, `unknown_ip(srv2) = True`, `modified_bin(srv2) = True`, `encrypted_files(srv2) = True`, `high_mem(srv2) = Unknown`.
   Trace **Backward Chaining** (evaluating `LHS` conditions left-to-right) for the query **`ransomware(srv2)?`**. Show every goal/subgoal expansion, identify which **false branches** are examined and backtracked, state which fact is **never queried**, and give the final answer.

---

---

## Answer Key

### Part A: Multiple Choice
1. **B** — Under Slide 4's strict definitions, `AKO` (class $\to$ class) allows adding new properties, `ISA` (class $\to$ class) strictly forbids adding new properties (only inherits or modifies values), and `INSTANCE_OF` (instance $\to$ class) is always terminal (cannot be a superclass).
2. **C** — For an $n$-ary relation, the first $n - 1$ arcs point **toward** the relation (numbered $1, \dots, n-1$ when $n > 2$), and the $n$-th arc points **away from** the relation (unnumbered). For unary relations ($n = 1$), $0$ arcs enter and $1$ arc exits (`(past) -> [Situation: ...]`).
3. **B** — In a **negative** context (odd negation depth), generalization and specialization reverse roles: **Insertion** (replacing a graph with a specialization, or inserting any graph) preserves truth. **Erasure** applies to positive contexts only.
4. **C** — **Active Rules (`ON event IF conditions THEN actions`)** are purely procedural (`event-driven`) and explicitly state *when* evaluation and action execution occur (e.g., `Oracle Triggers`, `Flex` frame demons).

---

### Part B: Agree / Disagree with Justification
5.
   - **(1) DISAGREE.** Both Semantic Networks and Frames support **inheritance**, **procedural attachment (`IF-NEEDED` demons)**, and **`DEFAULT` values** with lower-level exceptions (Slide 9). Frames are superior because they group **all** information about a concept into a single structure (giving a clearer concept hierarchy) and reduce combinatorial explosion during search.
   - **(2) DISAGREE.** Canonical formation rules act as a structural **grammar**, not inference rules (Slide 36). While `Copy`/`Simplify` preserve equivalence and `Unrestrict`/`Detach` preserve truth in positive contexts, **`Restrict` and `Join` do NOT preserve truth** in positive contexts (e.g., joining *"Some animal eats greedily"* with *"Tiger Jimmy eats a gazelle"* on `[Eat]` yields a valid graph that is not logically entailed).

6.
   - **(1) Frames vs. Objects (any four of the six differences, Slide 15):**
     1. *Role of Class:* Loose **template/prototype** (Frames) vs. strict **data type** (Objects).
     2. *Instance Conformance:* Instances need **not** strictly conform (Frames) vs. **strict conformance** required (Objects).
     3. *Correctness & Performance:* Harder static verification, higher flexibility (Frames) vs. easier **correctness checking** and **more efficient code** (Objects).
     4. *Access Control:* Slot values always **openly accessible** (Frames) vs. **graded/tiered encapsulation** (Objects).
     5. *Control Code Location:* Stored **outside** frames (Frames) vs. embedded **inside** objects as methods (Objects).
     6. *Activation:* Demons fire **automatically** on slot access/modification (Frames) vs. methods activate via **deliberate message passing** (Objects).
   - **(2) Conceptual Dependency (`CD`) & Scripts:**
     - *CD Advantage:* Language-independent canonical representation where sentences with the same meaning produce matching graphs (strictly defined methodology).
     - *CD Limitations (two):* (a) Even short phrases generate **huge graphs** requiring heavy computational resources (unsuitable for general domains); (b) **cannot encode semantically vague/fuzzy concepts** (e.g., *"a little"*, *"heavy"*), which require fuzzy logic.
     - *Scripts Trade-off:* Scripts allow reasonable default assumptions for unstated events in stereotypical situations, but whenever **reality deviates** from the stereotype (e.g., someone else pays at a restaurant), the system makes **erroneous estimates**.

---

### Part C: Short Answer & Matching
7. **Matching:**
   - **1 $\to$ D** (`Forward Chaining` / Data-Driven)
   - **2 $\to$ E** (`Backward Chaining` / Goal-Driven)
   - **3 $\to$ B** (Structural components of a `Script`)
   - **4 $\to$ C** (Primitive `ACTs` in Conceptual Dependency `CD`)
   - **5 $\to$ A** (`Projection` $\pi v$ in Conceptual Graphs)

8.
   - **(1) `find()` with `BFS` Multiple-Inheritance Trace:**
     - `find(HYBRID_BIKE, max_speed, V)`:
       - *Depth 0:* `HYBRID_BIKE` (no `max_speed`) $\to$ enqueue `MOUNTAIN_BIKE`, `ELECTRIC_VEHICLE`.
       - *Depth 1:* `MOUNTAIN_BIKE` (no `max_speed` $\to$ enqueue `BICYCLE`); next at Depth 1 is `ELECTRIC_VEHICLE` $\to$ **FOUND `max_speed = 45 km/h`**.
       - Since Depth 1 (`ELECTRIC_VEHICLE`) is strictly closer than `VEHICLE` (Depth 2/3), `BFS` stops and returns **$V = \text{45 km/h}$**.
     - `find(HYBRID_BIKE, frame_material, W)`:
       - *Depth 0:* `HYBRID_BIKE` (no) $\to$ enqueue `MOUNTAIN_BIKE`, `ELECTRIC_VEHICLE`.
       - *Depth 1:* `MOUNTAIN_BIKE` (no $\to$ enqueue `BICYCLE`), `ELECTRIC_VEHICLE` (no $\to$ enqueue `VEHICLE`).
       - *Depth 2:* `BICYCLE` $\to$ **FOUND `frame_material = aluminum`**.
       - Returns **$W = \text{aluminum}$**.
   - **(2) Three Rule Forms & Structural Advantages:**
     - *Deductive:* `IF room_temp > 28 AND window_closed THEN cooling_is_off`
     - *Production:* `IF room_temp > 28 AND window_closed THEN turn_on_AC`
     - *Active (`ECA`):* `ON temp_sensor_reading IF room_temp > 28 AND window_closed THEN turn_on_AC`
     - *Three structural advantages:* **Modularity**, **Incrementability**, and **Modifiability**.

---

### Part D: Conceptual Graphs (`Peirce–Sowa`) & Rule Chaining Problems
9.
   - **(1) Linear CG with Coreference:**
     `[Student: 'Elena'] <- (agent) <- [Write] -> (object) -> [Thesis: *x]`
     `[Student: 'Elena'] <- (agent) <- [Submit] -> (object) -> [Thesis: ?x]`
     `                                         -> (destination) -> [University]`
     *(Or sharing `[Student: 'Elena']` via coreference `*y` / `?y` across `[Write]` and `[Submit]`; `*x` defines the thesis referent and `?x` binds to the same thesis.)*
   - **(2) Projection ($\pi v$):**
     - **Yes**, $v$ projects onto $u$:
       - `[Person]` $\mapsto$ `[Researcher: 'Nikos']` (valid specialization since `Researcher <= Person` and generic referent specializes to `'Nikos'`).
       - `[Publish]` $\mapsto$ `[Publish]`; relations `(agent)` and `(object)` match with identical arc directions.
       - `[Paper]` $\mapsto$ `[Paper: #42]` (valid referent specialization).
     - **Projected Subgraph $u' = \pi v$:**
       `[Researcher: 'Nikos'] <- (agent) <- [Publish] -> (object) -> [Paper: #42]`
       *(The extra branch `-> (venue) -> [Journal: 'AI']` in $u$ is not part of $\pi v$.)*
   - **(3) Peirce–Sowa 4-Step Proof:**

     | Step | Peirce–Sowa Rule | Depth / Polarity | Resulting Graph |
     |---|---|---|---|
     | **1** | **Iteration** of `(2)` into Rule `(1)` | Depth 1 (**NEG**) | `NOT[ [Student: 'Elena'] <- (agent) <- [Win] -> (location) -> [University: 'Ioannina']` + `[Person: *x] <- (agent) <- [Win] -> (location) -> [University: 'Ioannina']` + `NOT[ [Person: ?x] <- (recipient) <- [Scholarship] ] ]` |
     | **2** | **Insertion** (Restrict `Person` $\to$ `Student` & `*x` $\mapsto$ `'Elena'`, then **Join** on identical graphs; propagates `'Elena'` to `?x` at Depth 2) | Depth 1 (**NEG** — specialization is valid!) | `NOT[ [Student: 'Elena'] <- (agent) <- [Win] -> (location) -> [University: 'Ioannina']` + `NOT[ [Person: 'Elena'] <- (recipient) <- [Scholarship] ] ]` |
     | **3** | **Deiteration** (erase inner copy matching `(2)` at Depth 0) | Depth 1 (**NEG**) | `NOT[ NOT[ [Person: 'Elena'] <- (recipient) <- [Scholarship] ] ]` |
     | **4** | **Equivalence** (Double Negation Elimination) | Depth 0 (**POS**) | `[Person: 'Elena'] <- (recipient) <- [Scholarship]` (**Proved!**) |

10.
    - **(1) Forward Chaining Trace (`srv1`):**
      - *Initial Working Memory:* `{high_mem(srv1), outbound_spike(srv1), encrypted_files(srv1)}`
      - **Cycle 0:** **Rule 1 fires** (`high_mem(srv1)` satisfies `OR`) $\implies$ adds **`overloaded(srv1)`**. (Rules 2–6 do not fire.)
      - **Cycle 1:** **Rule 3 fires** (`overloaded(srv1)` AND `outbound_spike(srv1)` satisfies `OR`) $\implies$ adds **`compromised(srv1)`**. (Rule 6 fails since `NOT overloaded(srv1)` is False.)
      - **Cycle 2:** **Rule 4 fires** (`compromised(srv1)` AND `encrypted_files(srv1)`) $\implies$ adds **`ransomware(srv1)`**; **Rule 5 fires** (`compromised(srv1)` AND `outbound_spike(srv1)`) $\implies$ adds **`data_exfil(srv1)`**.
      - **Cycle 3:** No new rules fire $\implies$ **Terminate**.
      - *Derived Conclusions:* `overloaded(srv1)`, `compromised(srv1)`, `ransomware(srv1)`, `data_exfil(srv1)`.
      - *Trade-off illustrated:* Forward Chaining examines only true paths, but derives **all** reachable conclusions (`ransomware` and `data_exfil`), which may include more conclusions than needed if only one target was sought.
    - **(2) Backward Chaining Trace (`ransomware(srv2)?`):**
      1. Goal `ransomware(srv2)` matches **Rule 4** (`AND`: `compromised(srv2)`, `encrypted_files(srv2)`).
      2. Subgoal `compromised(srv2)` matches **Rule 3** (`overloaded(srv2)` AND (`outbound_spike(srv2)` OR (`suspicious_access(srv2)` AND `modified_bin(srv2)`))).
      3. Subgoal `overloaded(srv2)` matches **Rule 1** (`high_cpu(srv2)` OR `high_mem(srv2)`):
         - Checks `high_cpu(srv2)` = **True** $\implies$ `overloaded(srv2)` = **True** *(succeeds immediately without querying `high_mem(srv2)`)*.
      4. First `OR` branch of Rule 3: checks `outbound_spike(srv2)` = **False** *(false branch explored $\to$ backtracks)*.
      5. Second `OR` branch of Rule 3: subgoal `suspicious_access(srv2)` matches **Rule 2** (`failed_logins(srv2)` OR (`open_port(srv2, 22)` AND `unknown_ip(srv2)`)):
         - First `OR` branch: checks `failed_logins(srv2)` = **False** *(false branch explored $\to$ backtracks)*.
         - Second `OR` branch: `open_port(srv2, 22)` = **True** AND `unknown_ip(srv2)` = **True** $\implies$ `suspicious_access(srv2)` = **True**.
      6. Checks `modified_bin(srv2)` = **True** $\implies$ `compromised(srv2)` = **True**.
      7. Remaining `AND` subgoal of Rule 4: checks `encrypted_files(srv2)` = **True** $\implies$ **Final Answer: `Yes` (`ransomware(srv2)` proved)**.
      - *False branches examined:* `outbound_spike(srv2)` and `failed_logins(srv2)`.
      - *Fact never queried:* `high_mem(srv2)` (because `high_cpu(srv2)` already satisfied Rule 1's `OR`).
