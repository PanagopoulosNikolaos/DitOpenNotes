# Lecture 12 — Core Exam Notes (SOS): Structured Knowledge Representation & Rule-Based Systems

> **Primary Sources:** `Lectures/lecture_12_structured_knowledge_representation.pdf` (Slides 1–55) & `Resources/Notes/12_structured_knowledge_representation_rule_systems.md`
> **Course Pillar:** Pillar 3 — Knowledge Representation, Formal Logic, Inference & Rule-Based Systems

---

## 1. Big Picture & Architecture

### Why Move Beyond Classical Logic? (Slide 2)
Propositional Logic (`PL`) and First-Order Logic (`FOL`) are mathematically rigorous, sound, and complete, yet in practice they face two major limitations:
1. **Need for a less rigid, more intuitive representation:** Classical logic scatters facts about a single concept across an unstructured, flat set of axioms, making large knowledge bases difficult to understand and maintain.
2. **Need to reduce knowledge volume:** Without explicit hierarchies and inheritance, shared properties must be repeated or repeatedly inferred via universal quantifiers ($\forall x$), inflating storage and triggering combinatorial explosion during search.

### Architectural Map of Lecture 12
```text
LECTURE 12: STRUCTURED KNOWLEDGE REPRESENTATION & RULE-BASED SYSTEMS
  |
  +-- PART A: Structured Knowledge Representations (Slides 2-44)
  |     1. Semantic Networks       (Nodes, AKO/ISA/INSTANCE_OF, IF-NEEDED, DEFAULT)
  |     2. Frames (Minsky)         (Slots, Fillers, Facets, Demons, find() + BFS)
  |     3. Objects                 (Properties, Methods, Messages, Encapsulation)
  |     4. Conceptual Dependency   (Schank: ACTs, PPs, AAs, PAs, ATRANS/PTRANS)
  |     5. Scripts                 (Entry, Results, Props, Roles, Track, Scenes)
  |     6. Conceptual Graphs (Sowa)(Bipartite graph, Referents, Coreference, lambda,
  |                                 Canonical Rules, Projection pi(v), Peirce-Sowa)
  |
  +-- PART B: Rule-Based Representation & Chaining (Slides 45-55)
        1. Three Rule Forms        (Deductive, Production, Active / Event-Driven)
        2. Chaining Mechanisms     (Forward Chaining vs. Backward Chaining on AND/OR)
```

> **Modern Context Note:** Semantic networks and frames directly inspired modern Semantic Web standards (`RDF` triples, `RDFS` hierarchies, `OWL` / Description Logics) and contemporary **Knowledge Graphs**.

---

## 2. Semantic Networks (Slides 3–6)

A **Semantic Network** is a directed labeled graph $G = (V, E)$ consisting of:
- **Nodes:** Represent **classes**, specific **objects** (instances), **concepts**, or **property values**.
- **Links:** Represent **relations** between objects or **properties** linking objects to their values.

*Slide 3 Example — The Arch:* An `arch` `consists_of` bricks `B`, `C`, `D` (`C` `on_top_of` `B` and `D`; `B` `left_of` `D`; `D` `right_of` `B`; `B` and `D` `do_not_touch`; `B`, `C`, `D` each `is` `brick`).

### The Three Hierarchical Links (SOS — Strict Course Definitions, Slide 4)

| Link | Connects | Can Add New Properties? | Can Override Existing Property Values? | Can Be a Superclass? | Lecture Example |
|---|---|---|---|---|---|
| **`AKO`** (*A Kind Of*) | Class $\to$ Class | **Yes** | Yes | Yes | `tiger` AKO `mammal` |
| **`ISA`** (*Is A*) | Class $\to$ Class | **No** (strictly prohibited) | **Yes** (inherits or modifies values only) | Yes | `Indian tiger` ISA `tiger` |
| **`INSTANCE_OF`** | Object (instance) $\to$ Class | Instance-specific attributes only | Yes (individual exceptions) | **No** (always terminal) | `Jimmy` INSTANCE_OF `tiger` |

### Inheritance (Slide 5)
An object or subclass automatically inherits properties from all higher classes in the taxonomy.
- Hierarchy: `life form` (`produces: waste`, `consumes: oxygen, food`) $\xleftarrow{\text{AKO}}$ `mammal` (`bears: live young`, `has: warm blood`) $\xleftarrow{\text{AKO}}$ `tiger` (`has: 4 legs`, `hates: zebra`) $\xleftarrow{\text{INSTANCE\_OF}}$ `Jimmy` (and `Indian tiger` $\xrightarrow{\text{ISA}}$ `tiger`; `zebra` $\xrightarrow{\text{AKO}}$ `mammal`).
- Only individual attributes (`owner: John`, `age: 3.5`, `likes: sleep`) are stored directly on `Jimmy`; all other properties are inherited.

### Procedural Attachment (`IF-NEEDED` / Daemons) & `DEFAULT` Values (Slide 6)
1. **Procedural Attachment (Daemons / `IF-NEEDED`):** Procedures attached to properties that execute **only when needed** to compute a value on demand.
   - *Slide 6 Example:* `rectangle` $\xrightarrow{\text{Area (IF-NEEDED)}}$ `Demon: E = side1 * side2`. With `square` AKO `rectangle` and `my square` INSTANCE_OF `square` (`side1 = 4 cm`, `side2 = 4 cm`), querying `Area(my square)` triggers the inherited daemon and yields `16 cm^2`.
2. **Default Values (`DEFAULT`) & Exceptions:** The usual value of a property is marked `DEFAULT` and used when no specific information is present. It can be overridden in lower classes or instances, providing a practical implementation of **Default Reasoning** (non-monotonic reasoning).
   - *Slide 6 Example:* `bird` $\xrightarrow{\text{ability (DEFAULT)}}$ `flies`; `canary` ISA `bird` (inherits `flies`); `penguin` ISA `bird` with explicit exception `ability -> does not fly`.

---

## 3. Frames & Objects (Slides 7–15)

### 3.1 Frames / Schemata (Marvin Minsky, Slides 7–12)
Defined by **Marvin Minsky** as *"data structures for representing stereotypical situations"* (also called **schemata**).

- **Frame Components (Slide 7):**
  - **Name:** Unique identifier of the concept/situation.
  - **Slots (properties)** directly bound to **Fillers (values)**, supporting **default values** and **facets** (meta-information/constraints such as `range(hard, soft)`).
  - **Attached procedures (optional),** called **demons**, which activate **automatically** when slots are accessed or modified (`IF-NEEDED`, `IF-ADDED`, `IF-REMOVED`).
- **Frames vs. Semantic Networks (Slide 9 — SOS):**
  - *Shared capabilities:* Both support **inheritance**, **procedural attachment**, and **default values**.
  - *Why Frames are superior:*
    1. **Clearer concept hierarchy:** A frame encapsulates **all** information about a concept in a single localized structure, whereas a semantic net node represents only the concept name while its properties are scattered across linked nodes.
    2. **Avoids logical inadequacy / limits combinatorial explosion:** Localizing properties drastically reduces search blow-up.
- **Frames vs. Programming Language Records (Slide 10):** Unlike `struct`/`record`, frames are not necessarily uniform, do not hold only simple/homogeneous data, form inheritance hierarchies, and can attach demons. Thus, frames resemble OOP **objects** far more than records.

### Frame Inference: `find(Frame, Attribute, Value)` & Multiple Inheritance (Slide 12)
While frames can work with any logical inference mechanism, retrieving inherited slot values requires a dedicated lookup procedure:

```text
Procedure find(Frame, Attribute, Value):
    If Attribute exists locally in Frame:
        return its Value
    Else:
        follow the ISA, AKO, or INSTANCE_OF link to the immediate parent NewFrame
        and recursively execute find(NewFrame, Attribute, Value).
```

- **Handling Multiple Inheritance (SOS):** When a frame inherits from multiple superclasses, conflicting values may exist on different branches. Using **Breadth-First Search (`BFS`)** over the inheritance graph guarantees returning the value from the **closest frame** (fewest links away, i.e., most specific).

### 3.2 Objects (Slides 13–15)
Originated from **simulation languages** to build intuitive models via **decomposition** into real-world entities.
- **Core Characteristics (Slide 13):** Hold **state** (properties/fields), define behavior via **methods**, and react to predefined **messages/events**.
- **Class Organization (Slide 14):** A class defines properties, methods, and accepted messages, supporting **encapsulation** (graded/tiered information hiding), **instance templates**, **hierarchies** (e.g., `vehicle` $\to$ `car`), **inheritance**, **polymorphism**, and **multiple inheritance**.

### 3.3 Objects vs. Frames: Similarities & The Six Differences (Slide 15 — HIGH-YIELD SOS)
*Similarities:* Structured description, inheritance, properties–slots, methods–demons.

| # | Comparison Dimension | Frames | Objects |
|---|---|---|---|
| **1** | **Role of Class** | Acts as a loose **template/prototype**. | Acts as a strict **data type**. |
| **2** | **Instance Conformance** | Instances are **not required** to strictly follow class specifications (exceptions/ad-hoc slots allowed). | Instances must **strictly conform** to their class structure. |
| **3** | **Correctness & Performance** | Harder static verification; higher modeling flexibility. | Strict structure eases **correctness checking** and yields **more efficient code**. |
| **4** | **Access Control** | Slot values are **always openly accessible**. | Access to properties and methods is **graded/tiered** (`encapsulation`). |
| **5** | **Location of Control Code** | Remaining control code is stored **outside** the frames. | Control code is embedded **inside** objects as methods. |
| **6** | **Behavior Activation** | Demons activate **automatically** on slot access/modification. | Methods activate via **deliberate message passing** from users or other objects. |

---

## 4. Conceptual Dependency (CD) & Scripts (Slides 16–21)

### 4.1 Conceptual Dependency — CD (Roger Schank, 1974; Slides 16–19)
**Goal:** Embed core natural-language semantic relations directly into the **formalism itself**, rather than re-encoding them as domain knowledge.

- **Four Primitive Conceptualizations (Slide 16):**
  1. **`ACTs`:** Primitive actions, refined into specialized primitives such as **`ATRANS`** (transfer of an abstract relationship/possession, e.g., *"give"*) and **`PTRANS`** (transfer of physical location, e.g., *"go"*).
  2. **`PPs` (Picture Producers):** Objects / physical entities.
  3. **`AAs` (Action Aiders):** Action modifiers (adverbs).
  4. **`PAs` (Picture Aiders):** Object modifiers (adjectives).
- **Tense & Mode Symbols:** `p` (past), `f` (future), `c` (conditional), etc.
- **Conceptual Dependency Relationships (Slide 17 — Language-Independent Conceptual Syntax):**
  - $PP \Leftrightarrow ACT$: Bidirectional mutual dependency between an actor (`PP`) and an action (`ACT`).
  - $ACT \xleftarrow{o} PP$: The object (`o`) of an action.
  - $ACT \xleftarrow{R} (\text{donor } PP_1 \to \text{recipient } PP_2)$: Donor and recipient (`R`) of an object in an action.

*Slide 18 Example — "Fotis gave the book to Eleni":*
```text
                  p                   R
     +-------+ <=====> +--------+       +---> Eleni
     | Fotis |         | ATRANS |<------|
     +-------+         +--------+       +---- Fotis
                           ^
                           | o
                       +------+
                       | book |
                       +------+
```
*(Single arrows = direction of dependency; $\Leftrightarrow$ = actor–action mutual dependency; `p` = past; `ATRANS` = abstract transitive transfer of possession; `o` = object; `R` = recipient.)*

- **Advantages & Disadvantages of CD (Slide 19 — SOS):**
  - **Pros:** Strictly defined methodology; language-independent; sentences with the same meaning produce similar graphs (**matching two graphs $\Rightarrow$ same meaning**).
  - **Cons:** Fully tested model but **not suitable for general domains**; even short phrases generate **huge graphs** demanding heavy computational resources; **cannot encode semantically vague/fuzzy concepts** (e.g., *"a little"*, *"low"*, *"heavy"*), which are better handled by **fuzzy logic**.

### 4.2 Scripts (Slides 20–21)
A **Script** represents a **stereotypical sequence of events** describing typical situations in specific activity contexts (mirroring human knowledge organization; e.g., *"I went to the restaurant"* implicitly entails sitting, ordering, eating, and paying).

- **Six Structural Parts of a Script (Slide 20 — SOS):**
  1. **Entry Conditions:** Prerequisites for the script to activate.
  2. **Results:** Facts holding after the script completes.
  3. **Props:** Objects involved in the activity.
  4. **Roles:** Participating actors.
  5. **Track:** Specific variant of the script (e.g., `Cafeteria`, `Fast Food`).
  6. **Scenes:** Chronologically ordered sequence of actions (encoded using CD primitives).

- **Restaurant Script Summary (Slide 21):**
  - *Track:* Cafeteria. *Props:* Table, Menu, Food, Bill, Money. *Roles:* Customer, Waiter, Cook, Cashier, Owner.
  - *Entry Conditions:* Customer is hungry; Customer has money.
  - *Results:* Customer has less money; Owner has more money; Customer is no longer hungry.
  - *Four Scenes (using `PTRANS`, `ATRANS`, `MTRANS` = info transfer, `MBUILD` = mental decision, `ATTENDS` = focus senses, `INGEST` = eat, `MOVE`, `DO` = sub-script):*
    - **Scene 1 (Entering):** Customer `PTRANS` into restaurant $\to$ `ATTENDS` eyes to tables $\to$ `MBUILD` seat choice $\to$ `PTRANS` to table.
    - **Scene 2 (Ordering):** Menu at table / Waiter brings menu $\to$ Customer `PTRANS` menu, `MBUILD` food choice, `MTRANS` signal & order `"I want Food X"` to Waiter $\to$ Waiter `PTRANS` to Cook, `ATRANS` order `X` $\to$ Cook `DO` (Food `X` preparation script).
    - **Scene 3 (Eating):** Cook `ATRANS` Food to Waiter $\to$ Waiter `ATRANS` Food to Customer $\to$ Customer `INGEST` Food (option: return to Scene 2 or go to Scene 4).
    - **Scene 4 (Exiting):** Waiter `MOVE` (prepares bill), `PTRANS` to Customer, `ATRANS` bill $\to$ Customer `ATRANS` tip to Waiter, `PTRANS` to Cashier, `ATRANS` money to Cashier, `PTRANS` out of restaurant.
- **Trade-off (Slide 21):** Mentioning "restaurant" activates the script so the computer makes **reasonable default assumptions** for unstated events; however, if **reality deviates** from the stereotype (e.g., someone else pays), the system makes **erroneous estimates**.

---

## 5. Conceptual Graphs (Sowa, 1976) — Syntax & Logic (Slides 22–31)

A **Conceptual Graph (`CG`)** is a **finite bipartite graph** of alternating **concept nodes** (`[...]`) and **relation nodes** (`(...)`). No two concepts connect directly, nor do two relations. **Arcs belong to relations** and attach to concepts.

*Slide 22 Example ("John goes to Thessaloniki by bus"):*
```text
[Person: John] <--- (agent) <--- [Go] ---> (destination) ---> [City: Thessaloniki]
                                   |
                                   +-----> (instrument) ----> [Bus]
```

### Concepts, Concept Type Hierarchy & Referents (Slides 23–24)
- **Concept:** Instance of a **concept type**, written `[Type: referent]`.
- **Concept Type Hierarchy ($\ge$ / $\le$):** Defines inheritance, **generalization** ($\ge$), and **specialization** ($\le$), e.g., `Entity` $\ge$ `Action`, `Person`, `Tree`; `Person` $\ge$ `Student`, `Employee` (`[Student]` specializes `[Person]`; `[Person]` generalizes `[Student]`).
- **Referent Forms (Slide 24):**

| Syntax | Referent Kind | Meaning |
|---|---|---|
| `[Book]` or `[Book:*]` | Generic (unspecified) | Existing unspecified entity (implicit $\exists$) |
| `[Book: ∀]` | Universal | Every book ($\forall x\ \text{Book}(x)$) |
| `[Book:{"AI","I Robot"}]` | Set | The specific books `"AI"` and `"I Robot"` |
| `[Book:{*}@3]` | Cardinality | Three unspecified books |
| `[Integer:5]`, `[City:Athens]` | Individual | The number 5; the city Athens |
| `[Age:@<35,years>]` | Measure | Value with measurement unit |
| `[Tree:#9143]` | Catalog marker | Specific entity with catalog ID `#9143` |
| `[Proposition: ...]` / `[Situation: ...]` | **Contextual concept** | Concept whose referent is an entire nested CG |

### Coreference (Slide 25)
Two or more concepts referring to the **same entity** are linked by **coreference** (dashed line graphically; variable linearly):
- Prefix `*` (`defining referent`, e.g., `*x`): defines the variable.
- Prefix `?` (`bound referent`, e.g., `?x`): refers back to the defined variable.
- **Compatibility Rule:** Coreferent concepts must have the **same type** or share a **common generalization**.
- *Slide 25 Example:* `[Eat] -> (agent) -> [Monkey]`, `-> (object) -> [Walnut: *x]`, `-> (instrument) -> [Spoon] -> (material) -> [Shell] <- (part) <- [Walnut: ?x]`.

### Conceptual Relations, Signatures, Arc Rules & $\lambda$-Expressions (Slides 26–29)
- **Relation Type (Slide 27):** Defined by **(1) label**, **(2) valence $n$** (number of linked concepts), and **(3) signature** $\langle t_1, t_2, \dots, t_n \rangle$ (e.g., `agent`: valence $2$, signature $\langle \text{Action}, \text{Animate} \rangle$).
- **Arc Direction & Numbering Rules (Slide 29 — SOS):**
  - The **first $n-1$ arcs** (by signature order) point **toward** the relation.
  - The **$n$-th (last) arc** points **away from** the relation.
  - **Unary relations ($n=1$)** follow the exact same rule ($0$ incoming, $1$ outgoing), e.g., `(past) -> [Situation: [Prisoner] <- (agent) <- [Escape]]`.
  - For $n > 2$, arcs $1, \dots, n-1$ are numbered; the **$n$-th arc is NOT numbered**.
- **Primitive vs. Defined Types/Relations via $\lambda$-Expressions (Slides 26 & 28):**
  - *Defined Concept Type (1-parameter $\lambda$-expression):* Parameter placement changes semantics!
    - `type Circus_Tiger(*λ) is [Tiger:?λ] <- (agent) <- [Perform] -> (location) -> [Circus]` (*a tiger performing in a circus*).
    - `type Circus_with_Tiger(*λ) is [Tiger] <- (agent) <- [Perform] -> (location) -> [Circus:?λ]` (*a circus where a tiger performs*).
  - *Defined Relation ($n$-parameter $\lambda$-expression):* `relation go_to(*λ1, *λ2) is [Person:?λ1] <- (agent) <- [Go] -> (destination) -> [City:?λ2]`. Any defined relation can be replaced interchangeably with its $\lambda$-definition.

### Propositional Logic Operators in Conceptual Graphs (Slide 30 — SOS)

| Operator | Logical Equivalence | Conceptual Graph Notation |
|---|---|---|
| **Negation (`NOT`)** | $\neg u$ | `(negation) -> [Situation: u]` or compactly $\neg[\ u\ ]$ |
| **Conjunction (`AND`)** | $u \land v$ | Juxtaposition in the same context: $[\ u\ \ v\ ]$ |
| **Disjunction (`OR`)** | $u \lor v \equiv \neg(\neg u \land \neg v)$ | $\neg[\ \neg[u]\ \ \neg[v]\ ]$ |
| **Implication (`->`)** | $u \to v \equiv \neg(u \land \neg v)$ | $\neg[\ u\ \ \neg[v]\ ]$ |
| **Rule (`IF-THEN`)** | $(p \land q) \to w \equiv \neg(p \land q \land \neg w)$ | $\neg[\ p\ \ q\ \ \neg[w]\ ]$ or `[If: p q [Then: w]]` |

*Well-Formedness Warning (Slide 31):* Arbitrary combinations produce nonsensical graphs violating signatures and common sense — e.g., Chomsky's *"Colorless green ideas sleep furiously"* (`Idea` is not `Animate` for `(agent)`). This necessitates **Canonical Formation Rules** and **Inference Rules**.

---

## 6. Reasoning in Conceptual Graphs: Canonical Rules, Projection & Peirce–Sowa (Slides 32–44)

### 6.1 Six Canonical Formation Rules (Slides 32–36)
Act as a **grammar** producing a structurally well-formed graph $w$ from well-formed graphs $u, v$. They form **3 inverse pairs**:

| Category | Rule | Inverse Rule | Truth Preservation (Positive Context) |
|---|---|---|---|
| **Equivalence** | **Copy** | **Simplify** | Bidirectional ($\equiv$): true/false under identical conditions |
| **Specialization / Generalization** | **Restrict** (by type: `Tiger` $\le$ `Animal`, or by referent: `[Gazelle]` $\to$ `[Gazelle:#45]`) | **Unrestrict** | Unrestrict preserves truth; **Restrict does NOT** |
| **Specialization / Generalization** | **Join** (merge on common concept, drop redundant arcs) | **Detach** | Detach preserves truth; **Join does NOT** |

- **CRITICAL EXAM POINT (Slide 36):** Canonical formation rules are **NOT inference rules**!
  - *Counterexample:* Let $u$ = *"Some animal eats greedily"* and $v$ = *"Tiger Jimmy eats a gazelle"* (both true). Joining on `[Eat]` yields a structurally valid graph $w$, yet **does not preserve truth**: it is not certain that Jimmy is the animal eating greedily!

### 6.2 Projection ($\pi v$) & Knowledge Production (Slides 37–38)
- **Fundamental Truth Principles:**
  - **Generalizing** a **TRUE** graph always yields a **TRUE** graph.
  - **Specializing** a **FALSE** graph always yields a **FALSE** graph.
- **Projection ($\pi v$):** If $u$ is a specialization of $v$ (i.e., $v$ exists inside $u$ in generalized form), the matching subgraph $u' = \pi v$ of $u$ (mapping concepts $c \mapsto \pi c$ and relations $r \mapsto \pi r$) is the **projection of $v$ onto $u$**.
  - *Slide 37 Example:* $v$ = `[Animal] <- (agent) <- [Eat] -> (patient) -> [Gazelle]` projects onto $u$ = `[Tiger:Jimmy] <- (agent) <- [Eat] -> (patient) -> [Gazelle:#12]` + `(manner) -> [Greedily]`, yielding $u' = \pi v$ = `[Tiger:Jimmy] <- (agent) <- [Eat] -> (patient) -> [Gazelle:#12]`.
- **Unification & Soundness/Completeness (Slide 38 — SOS):**
  - Projection is the **unification mechanism** for `if-then` CG rules (projecting a rule's premise onto a fact graph derives the conclusion graph).
  - Projection is **sound and complete ONLY for simple conceptual graphs** (no contextual concepts, no negations, and no coreferences).

### 6.3 Peirce–Sowa Inference Rules — Full FOL Equivalence (Slides 39–44)
To achieve full First-Order Logic inference on general CGs (with negations, contexts, and coreferences), Sowa adapted **Charles S. Peirce's** existential graph rules.

#### Context Polarity & Rule Reversal (Slides 39–40 — HIGH-YIELD SOS)
- **Positive Context:** Nested inside an **even** number of negations (depth $0, 2, 4, \dots$). Generalization stays generalization; specialization stays specialization.
- **Negative Context:** Nested inside an **odd** number of negations (depth $1, 3, 5, \dots$). **Roles reverse:**
  - Specialization rules $\longrightarrow$ become **generalization** rules (preserve truth!).
  - Generalization rules $\longrightarrow$ become **specialization** rules.
- **Equivalence Rules & Double Negation ($\neg[\neg[u]]$ with nothing in between):** Remain equivalence rules in **any** context (may be added or removed around any graph/subgraph).

```text
Outer context (Depth 0 = POSITIVE): equivalent to p AND NOT(q AND NOT r)
  p       NOT [ q   NOT [ r ] ]
depth 0       depth 1   depth 2
(POS)          (NEG)     (POS)
```

#### The Five Peirce–Sowa Inference Rules (Slide 41 — Memorize Exact Polarities)
1. **Erasure:** In a **positive** context, any graph (or subgraph) $u$ may be replaced by a **generalization** of $u$ — in particular, $u$ may be **erased** (replaced by the empty graph).
2. **Insertion:** In a **negative** context, any graph (or subgraph) $u$ may be replaced by a **specialization** of $u$ — in particular, any graph $u$ may be **inserted** (specialization of the empty graph).
3. **Iteration:** If a graph (or subgraph) $u$ appears in context $C$, a copy of $u$ may be inserted into $C$ or into **any context nested inside $C$**.
4. **Deiteration:** Any graph (or subgraph) $u$ that could have resulted from applying **Iteration** may be **erased**.
5. **Equivalence:** Any equivalence rule (**Copy**, **Simplify**, **Double Negation**) may be applied to any graph (or subgraph) $u$ in **any** context.

---

## 7. Rule-Based Representation & Chaining Systems (Slides 45–55)

### Advantages & Anatomy of Rules (Slides 45–46)
- **General Advantages:** Close to human knowledge; inferential adequacy.
- **Specific Structural Advantages (SOS):**
  1. **Modularity:** Each rule defines a small, (almost) independent chunk of knowledge.
  2. **Incrementability:** New rules can be added (almost) independently of existing ones.
  3. **Modifiability:** Existing rules can be changed (almost) independently of others.
- **Structure:**
  - **Left-Hand Side (`LHS` / Conditions / Premises):** Predicates joined by `AND`, `OR`.
  - **Right-Hand Side (`RHS` / Consequent):** Either a **conclusion** (predicate) or **actions** (commands to execute).

### The Three Rule Forms & Corresponding Systems (Slides 46–49 — HIGH-YIELD SOS)

| Rule Form | Syntax | Knowledge Type | Activation Timing | Reversibility | Example Systems |
|---|---|---|---|---|---|
| **Deductive Rule** | `IF conditions THEN conclusion` | **Declarative** (states a truth; no explicit control/timing) | Decided by inference control engine | Reversible logical inference | `Prolog`, `Datalog` |
| **Production Rule** | `IF conditions THEN actions` | **Procedural** *(with declarative conditions)* | Fires when conditions are true (exact moment unspecified) | **Irreversible** side effects/actions | `CLIPS`, `Flex` |
| **Active Rule (`ECA`)** | `ON event IF conditions THEN actions` | **Purely procedural** (*event-driven*) | **Explicitly defined:** checks condition & fires **only when event occurs** | **Irreversible** actions | `Oracle Triggers`, `Flex` frame demons |

- *Examples of Events (Slide 48):* Specific system clock timestamp; left mouse click or keystroke; user menu selection; attempt to access/modify sensitive data.
- *Slide 49 Printer Example (Symptom: prints fine, colors wrong; Cause: color ink empty; Fix: replace color cartridge):*
  - **Deductive:** `IF printer prints correctly AND colors do not print correctly THEN color ink has run out`
  - **Production:** `IF printer prints correctly AND colors do not print correctly THEN replace the color ink cartridge`
  - **Active:** `ON print IF colors do not print correctly THEN replace the color ink cartridge`

### Deduction System Architecture (Slide 50)
Consists of a **Rule Base** (`IF CONDITION THEN CONCLUSION`) and a **Control** module that answers **four fundamental questions**:
1. Which rules are candidates to solve the problem?
2. How will the selection be made?
3. Which rule will ultimately be selected?
4. What will happen to the remaining rules?

> **Advanced Note (Conflict Resolution & Rete):** In large production systems (e.g., `CLIPS`), repeatedly matching all `LHS` conditions is avoided via the **Rete algorithm** (caches partial matches). When multiple rules match simultaneously (the **Conflict Set**), control applies **Conflict Resolution** strategies: *salience* (priority), *specificity* (more conditions first), *recency* (newest facts first), and *refraction* (avoid re-firing the same rule on the same data).

### Forward Chaining vs. Backward Chaining (Slide 51 — HIGH-YIELD SOS)

| Criterion | Forward Chaining (`Data-Driven`) | Backward Chaining (`Goal-Driven`) |
|---|---|---|
| **Direction** | Starts from **`LHS`** (data/premises) $\to$ derives **`RHS`** (conclusions) | Starts from **`RHS`** (goal) $\to$ proves **`LHS`** (subgoals) |
| **Proof Paths Examined** | Examines **only true** proof paths | Examines **all alternative** proof paths (including false ones, e.g., `Prolog`) until goal is proved |
| **Conclusions Derived** | May derive **more conclusions than desired** | Focuses strictly on the queried goal |
| **Data Querying** | Relies on given initial facts | Requests data **in logical order** and **only what is needed** |
| **Best Use Case (SOS)** | **Few data $\to$ many conclusions** | **Few conclusions $\to$ many data** |
| **Typical Applications** | **Diagnosis systems**, **Production systems** (`CLIPS`) | **Monitoring systems**, `Prolog` |

#### The 7-Rule Animal Taxonomy & AND/OR Graph Convention (Slides 52–53)
```text
Rule 1: if has(A, hair) or gives(A, milk) -> isa(A, mammal)
Rule 2: if has(A, feathers) or (flies(A) and lays(A, eggs)) -> isa(A, bird)
Rule 3: if isa(A, mammal) and (eats(A, meat) or (has(A, pointed_teeth) and has(A, claws) and has(A, forward_pointing_eyes))) -> isa(A, carnivore)
Rule 4: if isa(A, carnivore) and has(A, tawny_colour) and has(A, dark_spots) -> isa(A, cheetah)
Rule 5: if isa(A, carnivore) and has(A, tawny_colour) and has(A, black_stripes) -> isa(A, tiger)
Rule 6: if isa(A, bird) and not flies(A) and swims(A) -> isa(A, penguin)
Rule 7: if isa(A, bird) and isa(A, good_flyer) -> isa(A, albatros)

Graph Notation (Slide 53):  Branches WITH a vertical bar across them = AND;  WITHOUT a bar = OR.
```

---

## 8. Master Comparisons & Computational Complexity

### 8.1 Comparative Overview of All Formalisms

| Formalism | Basic Unit | Inheritance & `DEFAULT` | Procedural / Demons | FOL Equivalence | Key Strength | Key Limitation |
|---|---|---|---|---|---|---|
| **Semantic Nets** | Nodes & links (`AKO`/`ISA`/`INSTANCE_OF`) | Yes (`DEFAULT` + exceptions) | Yes (`IF-NEEDED`) | Weak (no formal quantifiers) | Intuitive graphical taxonomy | Scattered properties, combinatorial explosion |
| **Frames** | Frame (`Slots`, `Fillers`, `Facets`) | Yes (`find()` + `BFS`) | Yes (automatic demons) | Moderate | Localized info, clean hierarchy | Loose prototype structure (not strict types) |
| **Objects** | Class (`Fields`, `Methods`, `Messages`) | Yes (single/multiple, polymorphism) | Yes (deliberate methods) | Strict data types | Encapsulation, verifiable & efficient code | Rigid for exceptions / unstructured knowledge |
| **CD (Schank)** | `ACTs`, `PPs`, `AAs`, `PAs` | No natively | No | Action semantics | Language independence | Huge graphs; cannot model vague/fuzzy terms |
| **Scripts** | 6 parts (`Entry`, `Results`, `Props`, `Roles`, `Track`, `Scenes`) | Tracks | CD action sequences | Stereotypical events | Default inferences for unstated facts | Wrong estimates when reality deviates |
| **CGs (Sowa)** | Bipartite `[Type:ref]`–`(rel)` | Yes (type hierarchy $\ge$) | Not directly | **Full** (`Peirce–Sowa` $\equiv$ `FOL`) | Visual clarity + full FOL power | Projection is costly in general |
| **Rule Systems** | `LHS -> RHS` rules | No natively | Yes (Production & Active) | Subset of FOL (typically Horn) | Modularity, incrementability, modifiability | Conflict management in large rule bases |
| **Classical FOL** | Axioms, predicates, quantifiers | No natively | No (purely declarative) | **Full** (baseline) | Mathematical rigor, sound & complete | Non-intuitive, monotonic, flat axiom store |

### 8.2 Asymptotic Complexity Summary
- **Frame `find()` with `BFS`:** $O(|V| + |E|)$ time and space for $|V|$ frames and $|E|$ hierarchy links; $O(1)$ local slot lookup (hash table).
- **CG Projection ($\pi v$):** Equivalent to labeled **graph homomorphism** $\Rightarrow$ **`NP-complete`** in general cyclic graphs, but **polynomial $O(|V_v| \cdot |V_u|)$** when the query graph $v$ is a tree (or bounded treewidth).
- **Rule Chaining (Propositional Horn):** $O(n)$ linear time in KB size $n$ (with memoized goals in backward chaining). With `FOL` variables, cost is dominated by pattern matching (accelerated by **Rete**).

---

## 9. High-Yield Worked Exam Examples

### Example 1: Frame Lookup `find()` & Multiple Inheritance via `BFS` (Slide 11–12 & Exercise 1)
Given the Slide 11 hierarchy (`OBJECT` [`transparency: transparent`] $\leftarrow$ `HARD OBJECT` [`texture: hard`] $\leftarrow$ `WOODEN OBJECT` [`weight: heavy`] $\leftarrow$ `CHAIR` $\leftarrow$ `STOOL` [`weight: light`], and `TABLE` `isa` `WOODEN OBJECT`):
1. `find(STOOL, texture, V1)`: `STOOL` (not found) $\to$ `CHAIR` $\to$ `WOODEN OBJECT` $\to$ `HARD OBJECT` (`texture: hard`) $\Rightarrow V_1 = \text{hard}$.
2. `find(STOOL, weight, V2)`: Found **locally** at depth $0$ on `STOOL` $\Rightarrow V_2 = \text{light}$ (overrides `WOODEN OBJECT`'s `heavy`).
3. `find(TABLE, transparency, V3)`: Climbs `TABLE` $\to$ `WOODEN OBJECT` $\to$ `HARD OBJECT` $\to$ `OBJECT` $\Rightarrow V_3 = \text{transparent}$ *(modeling note: Slide 11 omits an opacity override on `WOODEN OBJECT`, illustrating why defaults/exceptions must be placed carefully)*.
4. **Multiple Inheritance (`BFS`):** Suppose `GLASS_TABLE` has `isa: TABLE` (parent `WOODEN OBJECT` at distance $d=2$ has `weight: heavy`) and `isa: FRAGILE_OBJECT` (at distance $d=1$ has `weight: light`).
   - `BFS` queue: Level 0 (`GLASS_TABLE`) $\to$ Level 1 (`TABLE` [no weight, enqueues `WOODEN OBJECT`], then `FRAGILE_OBJECT` [`weight: light`]).
   - Because $d=1 < d=2$, `BFS` terminates at `FRAGILE_OBJECT` and returns **`weight = light`**.

### Example 2: Peirce–Sowa Proof — Greek Citizenship for `John` & `Maria` (Slides 42–44 & Exercise 3)
**KB Rules:** Someone is a Greek citizen **iff** they (a) were born in Greece, (b) are a child of a Greek citizen, or (c) were naturalized in Greece. Because of *"iff"*, the KB has 3 forward implications `(1)–(3)` and 1 reverse implication `(4)`:
- `(2)` *"If child of Greek citizen, then Greek citizen"*:
  `NOT[ [Person:*x] <- (child) <- [Citizen] <- (member) <- [Country:'Greece'] NOT[ [Citizen:?x] <- (member) <- [Country:'Greece'] ] ]`
- `(3)` *"If naturalized in Greece, then Greek citizen"*:
  `NOT[ [Person:*x] <- (recipient) <- [Naturalization] -> (location) -> [Country:'Greece'] NOT[ [Citizen:?x] <- (member) <- [Country:'Greece'] ] ]`
- **Fact `(5)` (Depth 0, POS):** `[Person:'John'] <- (recipient) <- [Naturalization] -> (location) -> [Country:'Greece']`

**Part A — Prove `John` is a Greek Citizen (Slides 43–44):**

| Step | Peirce–Sowa Rule | Depth / Polarity | Resulting Graph |
|---|---|---|---|
| **1** | **Iteration** of `(5)` into `(3)` | Depth 1 (**NEG**) | `(6)` `NOT[ [Person:'John']<-(recip)<-[Nat]->(loc)->[Country:'Greece']` + `[Person:*x]<-(recip)<-[Nat]->(loc)->[Country:'Greece']` + `NOT[ [Citizen:?x]<-(member)<-[Country:'Greece'] ] ]` |
| **2** | **Insertion** via **Join** (`*x` $\mapsto$ `'John'`, propagating to `?x`) | Depth 1 (**NEG** — specialization is valid!) | `(7)` `NOT[ [Person:'John']<-(recip)<-[Nat]->(loc)->[Country:'Greece']` + `NOT[ [Citizen:'John']<-(member)<-[Country:'Greece'] ] ]` |
| **3** | **Deiteration** (first inner graph matches `(5)` at Depth 0) | Depth 1 (**NEG**) | `(8)` `NOT[ NOT[ [Citizen:'John']<-(member)<-[Country:'Greece'] ] ]` |
| **4** | **Equivalence** (remove double negation) | Depth 0 (**POS**) | `(9)` `[Citizen:'John']<-(member)<-[Country:'Greece']` (**Proved!**) |

**Part B — Two-Step Extension (Exercise 3):** Add Fact `(10)`: `[Person:'Maria'] <- (child) <- [Citizen:'John']`.
1. **Iteration:** Copy `(9)` and `(10)` into the Depth 1 (**NEG**) context of Rule `(2)`.
2. **Insertion (Join in NEG context):** Join `(10)` and `(9)` on `[Citizen:'John']`, then join with the premise of `(2)` (`*x` $\mapsto$ `'Maria'`, `[Citizen]` $\mapsto$ `[Citizen:'John']`, propagating `?x` $\mapsto$ `'Maria'` into Depth 2).
3. **Deiteration:** Erase the joined premise (derivable via Iteration from `(9)` and `(10)` at Depth 0), leaving `NOT[ NOT[ [Citizen:'Maria']<-(member)<-[Country:'Greece'] ] ]`.
4. **Equivalence (Double Negation):** Yields `[Citizen:'Maria'] <- (member) <- [Country:'Greece']` (**Proved!**).

### Example 3: Forward Chaining Trace — `petros` (Slide 54) & `leo` (Exercise 4)
**Case A (`petros`, Slide 54):** Initial facts: `flies(petros)`, `lays(petros, eggs)`, `isa(petros, good_flyer)`.
- **Cycle 0:** Rule 1 fails (no `hair`/`milk`). **Rule 2 fires** (`flies` $\land$ `lays`) $\Rightarrow$ adds **`isa(petros, bird)`**.
- **Cycle 1:** Rule 6 fails (`not flies(petros)` is false). **Rule 7 fires** (`bird` $\land$ `good_flyer`) $\Rightarrow$ adds **`isa(petros, albatros)`**.
- **Cycle 2:** No new rule fires $\Rightarrow$ **Stop**. Derived conclusions: **`isa(petros, bird)`** and **`isa(petros, albatros)`**.

**Case B (`leo`, Exercise 4):** Initial facts: `gives(leo, milk)`, `eats(leo, meat)`, `has(leo, tawny_colour)`, `has(leo, dark_spots)`.
- **Cycle 0:** **Rule 1 fires** (`gives(leo, milk)` satisfies `OR`) $\Rightarrow$ `isa(leo, mammal)`.
- **Cycle 1:** **Rule 3 fires** (`mammal` $\land$ `eats(leo, meat)`) $\Rightarrow$ `isa(leo, carnivore)`.
- **Cycle 2:** **Rule 4 fires** (`carnivore` $\land$ `tawny_colour` $\land$ `dark_spots`) $\Rightarrow$ `isa(leo, cheetah)` (Rule 5 fails: no `black_stripes`).
- **Cycle 3:** **Stop**. Conclusions: `mammal`, `carnivore`, `cheetah`.

### Example 4: Backward Chaining Trace — `isa(jimmy, tiger)?` (Slide 55) & `isa(pablo, penguin)?` (Exercise 4)
**Case A (`isa(jimmy, tiger)?`, Slide 55):**
1. Goal `isa(jimmy, tiger)` matches **Rule 5** (`AND`: `carnivore`, `tawny_colour`, `black_stripes`).
2. `has(jimmy, black_stripes)` = `True`; `has(jimmy, tawny_colour)` = `True`.
3. Subgoal `isa(jimmy, carnivore)` matches **Rule 3** (`mammal` $\land$ (`eats_meat` $\lor$ (`pointed_teeth` $\land$ `claws` $\land$ `forward_pointing_eyes`))).
4. Subgoal `isa(jimmy, mammal)` matches **Rule 1** (`hair` $\lor$ `milk`): `has(jimmy, hair)` = `True` $\Rightarrow$ succeeds without needing `milk`.
5. First `OR` branch of Rule 3: `eats(jimmy, meat)` = **`False`** *(illustrates that backward chaining also checks false branches!)*.
6. Backtracks to second `OR` branch of Rule 3: `pointed_teeth`, `claws`, `forward_pointing_eyes` are all `True` $\Rightarrow$ `carnivore` = `True`.
7. All `AND` subgoals of Rule 5 hold $\Rightarrow$ **Answer: `Yes`**.

**Case B (`isa(pablo, penguin)?`, Exercise 4):** Facts: `has(pablo, feathers)=True`, `flies(pablo)=False`, `swims(pablo)=True`; `lays(pablo, eggs)` unknown.
- Matches **Rule 6** (`bird` $\land$ `not flies` $\land$ `swims`).
- Subgoal `bird` $\to$ **Rule 2** (`feathers` $\lor$ (`flies` $\land$ `lays`)): `feathers` = `True` $\Rightarrow$ succeeds immediately (**never asks `lays(pablo, eggs)`**!).
- `not flies(pablo)` = `True`, `swims(pablo)` = `True` $\Rightarrow$ **Answer: `Yes`**. (`has(pablo, hair)` is never queried because Rule 1 has no path to `penguin`.)

---

## 10. Exam Survival Guide: Common Traps, SOS Questions & Quick Cheat Sheet

### Seven Classic Exam Traps
1. **`AKO` vs. `ISA` vs. `INSTANCE_OF` (Slide 4):** In this course, `AKO` allows **adding new properties** between classes, `ISA` **forbids adding new properties** (only inherits or changes existing values), and `INSTANCE_OF` connects **instances to classes** and can never be a superclass. Do not use `ISA` loosely.
2. **Frames vs. Objects (Slide 15):** Frame demons trigger **automatically** on slot access/change, whereas object methods trigger **deliberately** via message passing. Frame classes are loose *templates* with open slots; object classes are strict *data types* with graded encapsulation.
3. **Canonical Formation Rules are NOT Inference Rules (Slide 36):** Restrict and Join ensure **structural well-formedness**, NOT truth preservation in positive contexts (remember the *"Jimmy eats greedily"* counterexample).
4. **Wrong CG Arc Direction/Numbering (Slide 29):** First $n-1$ arcs go **into** the relation (numbered $1 \dots n-1$ only if $n>2$); the $n$-th arc goes **out of** the relation (unnumbered). For unary ($n=1$), the single arc points **out** of the relation (e.g., `(past) -> [Situation: ...]`).
5. **Forgetting Polarity Reversal in Peirce–Sowa (Slides 39–41):** **Insertion/Specialization** is valid in **negative** (odd-depth) contexts; **Erasure/Generalization** is valid in **positive** (even-depth) contexts. Reversing them invalidates the proof.
6. **Forward vs. Backward Chaining Selection (Slide 51):**
   - **Few data $\to$ many conclusions:** `Forward Chaining` (Diagnosis, Production systems).
   - **Few conclusions $\to$ many data:** `Backward Chaining` (Monitoring, `Prolog`).
7. **Production Rule vs. Active Rule (Slides 46–48):** Both express procedural knowledge with `actions` in `RHS`, but only **Active Rules (`ON event IF cond THEN actions`)** are purely event-driven and explicitly specify *when* evaluation occurs.

### High-Yield Judgment ("Agree or Disagree") SOS Questions
- **Q1:** *"Frames are superior to semantic networks because frames support inheritance and demons, whereas semantic networks do not."*
  - **Answer:** **Disagree.** Both support inheritance, procedural attachment (`IF-NEEDED` demons), and `DEFAULT` values (Slide 9). Frames excel because they localize all concept information into one structure (clearer hierarchy) and reduce combinatorial explosion during search.
- **Q2:** *"In Conceptual Dependency (CD), matching graphs imply identical meaning, and CD handles vague concepts like 'a little' or 'heavy' equally well."*
  - **Answer:** **Partially Disagree.** The first claim is **true** (language-independent canonical representation), but the second is **false**: CD cannot represent semantically vague concepts, which require **fuzzy logic** (Slide 19).
- **Q3:** *"When is Projection ($\pi v$) in Conceptual Graphs both sound and complete?"*
  - **Answer:** **Only for simple conceptual graphs** — i.e., graphs without contextual concepts, without negations, and without coreferences (Slide 38). General CGs require the 5 **Peirce–Sowa** rules.

### Quick Exam Cheat Sheet

| Topic | Must-Know Formula / Rule / Keyword |
|---|---|
| **Semantic Net Links** | `AKO` (class–class, +new props), `ISA` (class–class, no new props), `INSTANCE_OF` (instance–class, terminal) |
| **Default Reasoning** | `DEFAULT` slot/link + lower-level exception (e.g., `bird -> flies`, `penguin -> does not fly`) |
| **Frame Retrieval** | `find(Frame, Attr, Val)` recursive up `ISA`/`AKO`/`INSTANCE_OF`; **`BFS`** resolves multiple inheritance (closest frame) |
| **CD Primitives** | `ACTs` (`ATRANS`, `PTRANS`), `PPs`, `AAs`, `PAs`; tense `p`/`f`/`c`; $PP \Leftrightarrow ACT$, `o`, `R` |
| **Script 6 Parts** | `Entry Conditions`, `Results`, `Props`, `Roles`, `Track`, `Scenes` |
| **CG Logic** | `NOT`: $\neg[u]$; `AND`: $[u\ v]$; `OR`: $\neg[\neg[u]\ \neg[v]]$; `IMPLIES`: $\neg[u\ \neg[v]]$ |
| **CG Canonical Rules** | 3 pairs: `Copy–Simplify` (equiv), `Restrict–Unrestrict`, `Join–Detach` (**not** inference!) |
| **Peirce–Sowa 5 Rules** | `Erasure` (**POS**), `Insertion` (**NEG**), `Iteration` (copy inward/same), `Deiteration` (undo iteration), `Equivalence` (any) |
| **Rule Advantages** | `Modularity`, `Incrementability`, `Modifiability` |
| **3 Rule Types** | Deductive (`IF..THEN concl`, declarative), Production (`IF..THEN act`), Active (`ON ev IF..THEN act`, event-driven) |
| **Chaining Choice** | `Forward`: few data $\to$ many conclusions (Diagnosis); `Backward`: few goals $\to$ many data (Monitoring, `Prolog`) |
