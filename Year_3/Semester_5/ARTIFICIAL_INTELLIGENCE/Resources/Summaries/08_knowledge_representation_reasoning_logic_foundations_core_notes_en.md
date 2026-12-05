# Lecture 08 — Knowledge Representation, Reasoning & Foundations of Logic (SOS Core Notes)

> **Primary Sources:** `Lectures/lecture_08_knowledge_representation_and_logic.pdf` (Slides 1–29) and `Resources/Notes/08_knowledge_representation_reasoning_logic_foundations.md`
> **Exam Scope:** Knowledge Representation (KR), DIKW Hierarchy, 4 Types of Knowledge, 4 KR Evaluation Criteria, Procedural vs. Declarative Representation, Reasoning & Inference Mechanisms (Deduction, Induction, Abduction, Search Strategies), Knowledge-Based Agents (3 Abstraction Levels), Mathematical/Symbolic Logic, Syntax/Semantics/Interpretation, Entailment ($KB \models \alpha$), Proof Theory, Soundness & Completeness.

---

## 1. Core Concepts & Formal Definitions

### 1.1 Knowledge Representation (KR) & Formal Notation (Slide 2)
- **Knowledge Representation (KR):** A set of **syntactic and semantic conventions** that make it possible to describe a world.
- **Why Natural Language Is Unsuitable for KR:**
  1. **Ambiguity:** A word or sentence can have multiple lexical or syntactic interpretations.
  2. **Context Dependence:** Exact meaning depends on external, implicit context (time, place, prior discourse).
- **Requirements for a KR Formalism:** An **unambiguous, standardized formal notation** that enables:
  1. **Exact knowledge representation** without ambiguity.
  2. **Integration with an inference mechanism** to automatically derive new knowledge.
- **Core Components of a KR Method:**
  - **Syntax:** The set of symbols and the rules governing how symbols may be combined.
  - **Semantics:** The specification of meanings assigned to symbols and valid syntactic combinations.

### 1.2 The DIKW Hierarchy: Data -> Information -> Knowledge -> Wisdom (Slides 3–6)

```text
   Empirical rules                                      Non-programming
          ^                                                    ^
          |                        /\                          |
          |                       /  \                         |
          |                      /WIS-\ <--- [awareness,       |
          |                     /-DOM--\      insight,         |
          |                    /        \     prediction]      |
          |                   /KNOWLEDGE \ <--- [patterns,     |
          |                  /------------\      generalization,|
          |                 /              \     certification]|
          |                /  INFORMATION   \ <--- [correlation,|
          |               /------------------\      selection, |
          |              /                    \     formatting]|
          |             /        DATA          \               |
          v            /________________________\              v
      Algorithms                                          Programming
```

- **Two Side Axes (Slide 3):**
  - *Left axis (`Algorithms` <-> `Empirical rules`):* Deterministic algorithms dominate at the Data level; empirical rules and heuristics dominate toward Knowledge and Wisdom.
  - *Right axis (`Programming` <-> `Non-programming`):* Raw data handling relies on conventional programming; Knowledge and Wisdom decouple from procedural coding via declarative knowledge bases and reasoning.

| Level | Core Definition & Properties | Transition from Previous Level | Lecture Examples (Slides 5–6) |
|---|---|---|---|
| **Data** | Unorganized, unprocessed facts about objects/events; measurable or computable property values; **static** (unchanged once recorded); useless without context; **not** information. | — | Product sale price in a transaction; a person's date of birth. |
| **Information** | Requires a **conceptual domain** for interpretation; data that has been correlated, filtered, and formatted; possesses **meaning, purpose, and relevance** to support decisions. | Correlation, selection (filtering), formatting | Annual sales sum of a specific company branch (**processed** via summation, **filtered** by branch). |
| **Knowledge** | **Certified information** (validated through special certification checks); links information to useful conclusions or required actions; understanding acquired via experience/study (includes skills & common sense); usually **abstract or generalized**. | Patterns, generalization, certification | Scientific knowledge; long-term daily experience; repeated observation that a branch's sales rise 20% in summer; *"All rhombuses are quadrilaterals."* |
| **Wisdom** | The ability to use knowledge as **effectively/efficiently** as possible; involves revision, learning, awareness, insight, and prediction. | Awareness, insight, prediction | Revising or overriding a general rule when context demands a better strategy. |

- **SOS Formula — Knowledge Quality (Slide 6):**
  $$\text{Knowledge Quality} = \text{Information Quality} + \text{Reliability of Certification Rules}$$

### 1.3 Four Types of Knowledge (Slide 7)
1. **Objects — Semantic Knowledge:** Representation of world objects/entities and their relationships, typically organized **hierarchically** (classes, subclasses, properties).
2. **Events — Episodical Knowledge:** Representation of actions, their temporal/spatial sequence, and **cause-and-effect** relationships; personal experiences organized in time and space as *episodes* rather than static concepts/relations.
3. **Performance — Procedural Knowledge:** Representation of skills for *how* to do things (perform a task or carry out a procedure).
4. **Meta-Knowledge:** Representation of knowledge about *what* one knows and *when* to apply it. Explicitly defined in the lecture as **synonymous with wisdom**.

### 1.4 Four Evaluation Criteria for KR Methods (Slide 8)
1. **Representational Adequacy:** The ability to represent all required types of knowledge in the domain.
2. **Inferential Adequacy:** The ability to work with mechanisms that manipulate existing knowledge structures to derive new structures representing new knowledge.
3. **Inferential Efficiency:** The ability to incorporate additional information (e.g., heuristics, control meta-knowledge) into knowledge structures to guide inference mechanisms faster toward a solution.
4. **Acquisitional Efficiency:** The ability to acquire, add, or revise new knowledge easily and quickly.

### 1.5 Procedural vs. Declarative Representation & Demons (Slide 9)
- **Procedural Representation:** Encodes knowledge directly as specialized procedures (subroutines) in a programming language to solve specific subproblems; activated either by other procedures or by data.
  - **Demons:** A special class of procedures that activate automatically as soon as a specified condition is satisfied.
  - **Key Structural Consequence:** **Mixes control knowledge** (how to solve the problem) with **domain knowledge** (what is true about the problem).
  - *Advantage:* Faster processing of encoded knowledge.
  - *Disadvantages:* Increased difficulty in revising or adding knowledge; lower program transparency.
- **Declarative Representation:** Separates *what* is true (Knowledge Base) from *how* it is used (Inference Mechanism).
- **Practical Rule (Slide 9):** Real systems typically require a **combination of procedural and declarative methods**.

---

## 2. Reasoning, Inference & Search Strategies

### 2.1 Reasoning, Inference & Search Strategies (Slides 10–11)
- **Reasoning:** An essential component of intelligence; the method by which pieces of existing knowledge are combined to produce new knowledge or draw conclusions. Every KR method has its own reasoning forms.
- **Inference:** Depends on two factors:
  1. The **reasoning** (abstract logical model of conclusion generation).
  2. The **search strategy** in the problem's knowledge: the way knowledge is structured and encoded to solve a problem.
- **Inference Mechanism:** An **algorithm** that combines the structures representing pieces of knowledge stored in computer memory according to the abstract reasoning model, and produces new structures also stored in memory. (A reasoning form can be implemented by one or more alternative inference mechanisms.)

```text
1. DATA-DRIVEN (Bottom-Up / Forward Chaining):
   [Problem Data / Facts] ===(Rules)===> [Intermediate Facts] ===> [Conclusions]

2. GOAL-DRIVEN (Top-Down / Backward Chaining):
   [Candidate Conclusion / Goal] ===(Search for Causes)===> [Subgoals] ===> [Data]
```

- **Goal-Driven (Top-Down):** Starts from potential conclusions (goals/hypotheses) and works backward to the causes/conditions that support them.
- **Data-Driven (Bottom-Up):** Starts from available problem data/facts and applies rules forward until conclusions are reached.

### 2.2 The Three Core Forms of Reasoning (Slides 12–15)
All three are illustrated in the lecture using the unified **"Kostas's brown dogs"** example:

1. **Deductive Reasoning (Slide 13):** Derives **certain, necessary** conclusions using classical logic inference rules:
   - **Modus Ponens:**
     $$\frac{A \to B,\quad A}{B}$$
   - **Modus Tollens:**
     $$\frac{A \to B,\quad \neg B}{\neg A}$$
   - *Lecture Example:* Rule *"All of Kostas's dogs are brown"* ($A \to B$) + Fact *"These dogs belong to Kostas"* ($A$) $\implies$ Conclusion: *"These dogs are brown"* ($B$).
2. **Inductive Reasoning (Slide 14):** Derives **general rules** from multiple specific observations/examples via **abstraction**:
   $$\frac{A_1 \to B_1,\quad A_2 \to B_2,\quad \dots,\quad A_n \to B_n}{A \to B \quad (\text{generalized hypothesis rule})}$$
   where $A, B$ are abstractions of $A_1, \dots, A_n$ and $B_1, \dots, B_n$ respectively.
   - *Lecture Example:* Facts *"Dog A belongs to Kostas and is brown"*, *"Dog B belongs to Kostas and is brown"*, $\dots$ $\implies$ Extracted Rule: *"All of Kostas's dogs are brown."*
   - *Validity Note:* The induced rule is a **hypothesis** (a single counterexample refutes it).
3. **Abductive Reasoning (Slide 15):** Given a knowledge base and observations, finds **hypotheses** that together with the knowledge base **explain** the observations:
   $$\frac{A \to B,\quad B}{A \quad (\text{plausible hypothesis-explanation})}$$
   - *Lecture Example:* Rule *"All of Kostas's dogs are brown"* ($A \to B$) + Observation *"These dogs are brown"* ($B$) $\implies$ Hypothesis: *"Probably these dogs belong to Kostas"* ($A$).
   - *Classic Application:* Medical diagnosis and fault isolation ($\text{Disease} \to \text{Symptom}$ + observed $\text{Symptom}$ $\Rightarrow$ hypothesize $\text{Disease}$).

### 2.3 Advanced Forms of Reasoning (Slide 10)
Used in advanced knowledge-based systems:
1. **Model-Based Reasoning:** Uses an explicit structural/functional model of a system (e.g., circuit, machine) to diagnose faults by comparing expected vs. observed behavior.
2. **Qualitative Reasoning:** Reasons about physical systems using qualitative descriptors (e.g., *increasing*, *decreasing*, *constant*, *high*) rather than exact numerical equations.
3. **Case-Based Reasoning (CBR):** Solves new problems by retrieving similar previously solved cases from a library and adapting their solutions.
4. **Analogical Reasoning:** Transfers structured knowledge and solutions from a known source domain to a new target domain based on shared structural relations.

---

## 3. Knowledge-Based Agents (Slides 20–24)

### 3.1 Architecture & Operational Cycle (Slides 21–22)
A **Knowledge-Based Agent** knows facts/rules about its environment and reasons about the actions it should execute.

- **Core Components:**
  1. **Knowledge Base (KB):** A set of representations and facts (sentences) about the world.
  2. **Knowledge Representation Language:** A formal language whose sentences represent facts about the world.
  3. **Inference Mechanism:** Determines what **follows (is entailed)** from the sentences added to the KB.
  4. **Interface Operations:** Adding information/sentences to the KB (**updates / `TELL`**) and asking what is known or entailed (**queries / `ASK`**, which invoke the inference mechanism) — analogous to `updates` and `queries` in databases.

```text
                   +---------------------------+
                   |        ENVIRONMENT        |
                   +---------------------------+
                       |                   ^
              Percepts |                   | Actions
                       v                   |
          +---------------------------------------------+
          |           KNOWLEDGE-BASED AGENT             |
          |  [ Updates / TELL ] ---> [ Knowledge Base ] |
          |                                 ^           |
          |                                 |           |
          |                                 v           |
          |  [ Queries / ASK  ] <--- [ Inference Mech.] |
          +---------------------------------------------+
```

- **Standard `KB-AGENT` Loop (Supplementary, Russell & Norvig Ch. 7):**
  ```text
  function KB-AGENT(percept) returns an action
      persistent: KB (knowledge base), t (time counter, initially 0)

      TELL(KB, MAKE-PERCEPT-SENTENCE(percept, t))
      action <- ASK(KB, MAKE-ACTION-QUERY(t))
      TELL(KB, MAKE-ACTION-SENTENCE(action, t))
      t <- t + 1
      return action
  ```

### 3.2 Three Levels of Description (Slides 23–24 — Arta Automated Taxi Example)

| Level | What It Specifies | Lecture Example: Automated Taxi Driver in Arta (Slide 24) |
|---|---|---|
| **1. Knowledge / Epistemological Level** | *What* the agent knows about the world, independent of encoding or implementation. | The automated taxi driver knows the Dioikitirio (Town Hall) and that it connects via a bridge to the road to Kostakioi. |
| **2. Logical Level** | Knowledge encoded as formal sentences in a KR language (e.g., First-Order Logic). | Sentence in FOL: $\text{Connects}(\text{Kilkis Square},\ \text{Bridge},\ \text{Kostakioi},\ \text{Dept. of Informatics \& Telecom.})$ (`Συνδέει(Πλατεία Κιλκίς, Γέφυρα, Κωστακίοι, Τμήμα Πληροφορικής & Τηλεπικοινωνιών)`). |
| **3. Implementation Level** | How logical sentences and operations are realized in data structures and a programming language. | Implementing the `Connects(...)` sentence using data structures in a programming language (e.g., `C`). |

---

## 4. Foundations of Mathematical & Symbolic Logic (Slides 17–19, 25–29)

### 4.1 Mathematical & Symbolic Logic (Slide 18)
- **Purpose:** Clarify and formalize the process of human thought.
- **Mathematical Logic:** The systematic study of **valid arguments**.
  - An **argument** consists of statements/sentences called **premises** and **conclusions**.
- **Symbolic Logic:** Studies the structure and validity of arguments **independently of their subject matter**.
- **Socrates Example (Slide 18):**
  - Natural Language: *"All humans are mortal"* (Premise), *"Socrates is human"* (Premise) $\implies$ *"Socrates is mortal"* (Conclusion).
  - Symbolic Form:
    $$P:\ \forall X\ \bigl(\text{human}(X) \to \text{mortal}(X)\bigr), \quad Q:\ \text{human}(\text{Socrates}), \quad R:\ \text{mortal}(\text{Socrates})$$
    $$P \land Q \models R$$

### 4.2 Syntax, Semantics, Interpretation & Truth (Slides 19, 25–26)
- **Syntax:** Defines the allowed sequences of symbols (alphabet + formation rules).
- **Semantics:** Defines the correspondence/relations between symbols, symbol combinations, sentences, and real-world entities/concepts.
- **Principle of Interpretation (Slides 19 & 25):** A sentence of a KR language **means nothing on its own**. Its meaning must be specified via an **interpretation**, which:
  1. Maps language symbols to entities of the represented world.
  2. Enables assigning truth values (logical values) to sentences of the language.
- **Truth Under an Interpretation (Slide 26):** A sentence $\alpha$ is **true** under a specific interpretation $I$ if and only if the real-world states it represents actually hold.

### 4.3 Entailment, Inference, Proof Theory, Soundness & Completeness (Slides 26–28)

1. **Logical Entailment ($KB \models \alpha$ — Slide 26):**
   A sentence $\alpha$ **is entailed** by a Knowledge Base $KB$ ($KB \models \alpha$) if and only if whenever all sentences of $KB$ are true (in every interpretation/possible world where $KB$ holds), $\alpha$ is also necessarily true.

   **SOS Commutative Semantics Diagram (Slide 26):**
   ```text
   Representation          sentence -------- entails --------> sentence
                               |                                  |
                           semantics                          semantics
   - - - - - - - - - - - - - - |- - - - - - - - - - - - - - - - - |- - -
                               v                                  v
   Real World                fact   -------- entails -------->  fact
   ```
   A valid inference mechanism operating purely syntactically on sentences at the top level preserves truth in the real world at the bottom level via semantics.

2. **Inference ($KB \models_i \alpha$ — Slide 27):**
   The process of **mechanically constructing** sentences entailed by a KB. If sentence $\alpha$ is derived from $KB$ using inference mechanism $i$, the lecture writes:
   $$KB \models_i \alpha$$
   *(Textbook note: Russell & Norvig use the turnstile $KB \vdash_i \alpha$ for syntactic derivation; in this course's exams, prefer the lecture notation $KB \models_i \alpha$ and explicitly clarify it denotes derivation via mechanism $i$.)*

3. **Proof & Proof Theory (Slide 28):**
   - **Proof:** The sequence of steps required to generate a sentence $\alpha$ from a set of KB sentences.
   - **Proof Theory:** A set of formal rules for generating entailed sentences from a set of sentences.

4. **Soundness & Completeness (Slide 27 — SOS Formal Definitions):**
   Let $E(KB) = \{\alpha \mid KB \models \alpha\}$ be all logical consequences and $I(KB) = \{\alpha \mid KB \models_i \alpha\}$ be all sentences produced by mechanism $i$:
   - **Sound:** Mechanism $i$ constructs **only** sentences entailed by $KB$ (no false/invalid conclusions):
     $$\forall \alpha:\quad (KB \models_i \alpha) \implies (KB \models \alpha) \qquad \bigl[\,I(KB) \subseteq E(KB)\,\bigr]$$
   - **Complete:** Mechanism $i$ can construct **all** sentences entailed by $KB$ (no missed valid conclusions):
     $$\forall \alpha:\quad (KB \models \alpha) \implies (KB \models_i \alpha) \qquad \bigl[\,E(KB) \subseteq I(KB)\,\bigr]$$
   - **Sound & Complete:** $I(KB) = E(KB)$ (exact match).

### 4.4 Core Logic KR Languages & Pillars of a Logic (Slide 29)
- **Two Basic KR Languages:**
  1. **Propositional Logic (PL)** (Lecture 09)
  2. **First-Order Logic / Predicate Logic (FOL)** (Lecture 10)
- **Three Pillars of Any Logic System:**
  $$\text{Logic} = \langle \text{Syntax},\ \text{Semantics},\ \text{Proof Theory} \rangle$$

---

## 5. Critical Comparisons & Trade-Offs (SOS Exam Tables)

### 5.1 Deduction vs. Induction vs. Abduction (Slides 13–16)

| Criterion | Deduction | Induction | Abduction |
|---|---|---|---|
| **Input** | General rule ($A \to B$) + fact ($A$ or $\neg B$) | Many observations ($A_1 \to B_1, \dots, A_n \to B_n$) | General rule ($A \to B$) + observed effect ($B$) |
| **Output** | Specific logical conclusion ($B$ or $\neg A$) | New general rule-hypothesis ($A \to B$) | Specific fact-hypothesis ($A$) explaining $B$ |
| **Certainty** | **Certain** logical consequence (if premises true) | **Uncertain** (falsifiable hypothesis) | **Uncertain** (one of several plausible explanations) |
| **Observations Needed** | 1 fact suffices | Requires a **large number** of similar cases | **1 single** case/observation suffices |
| **With Uncertain Rule** *(e.g., "Almost all of Kostas's dogs are brown")* | **Cannot be applied** | Yields empirical/statistical generalization | **Still applicable** (hypothesis remains a plausible explanation) |
| **Logical Soundness** | **Sound** | Unsound (non-monotonic, revisable) | Unsound (affirming the consequent in classical logic) |

- **Slide 16 Key Contrasts to Memorize:**
  - *Induction vs. Abduction:* Both create and test hypotheses. Induction hypothesizes a **general rule** (needs many similar cases); Abduction hypothesizes a **specific fact** (1 case suffices).
  - *Deduction vs. Abduction:* Deduction fails when the general rule is not 100% certain; Abduction still works because its conclusion is only a plausible explanation.

### 5.2 Procedural vs. Declarative Representation (Slide 9)

| Criterion | Procedural Representation | Declarative Representation |
|---|---|---|
| **Encoding Form** | Specialized procedures, code, demons | Formal sentences in a KB (`PL`, `FOL`, rules) |
| **Knowledge vs. Control** | **Mixed** (domain + control coupled) | **Strictly separated** (KB vs. Inference Mechanism) |
| **Processing Speed (`Inferential Efficiency`)** | High (direct execution) | Lower without heuristics (requires search/inference) |
| **Transparency** | Low (knowledge hidden inside code) | High (sentences and proofs are inspectable) |
| **Revision & Addition (`Acquisitional Efficiency`)** | Difficult (code edits risk side effects) | Easy and modular (add/remove KB sentences) |

### 5.3 Natural Language vs. Programming Languages vs. KR Languages (Slide 29 SOS Question)

| Feature | Natural Language | Programming Languages (`C`, `Java`) | KR Languages (`PL`, `FOL`) |
|---|---|---|---|
| **Unambiguous** | No (ambiguity + context dependence) | Yes (strict syntax/execution) | Yes (formal syntax + semantics via interpretation) |
| **Partial/Incomplete Knowledge** | High | Very low (variables need concrete values; hard to express $A \lor B$) | High (disjunctions, negations, quantifiers) |
| **Built-in Inference Mechanism** | No | No (only explicit algorithmic execution) | Yes (proof theory, $KB \models_i \alpha$) |
| **Acquisitional Efficiency / Revision** | High for humans, unusable for machines | Low (control mixed with domain knowledge) | High (modular declarative KB) |

### 5.4 Soundness vs. Completeness Matrix

| Category of Mechanism $i$ | Formal Condition | Practical Impact on a KB Agent |
|---|---|---|
| **Sound & Complete** | $KB \models_i \alpha \iff KB \models \alpha$ | Ideal: derives all and only valid consequences. |
| **Sound & Incomplete** | $(KB \models_i \alpha) \Rightarrow (KB \models \alpha)$ | Conservative: never wrong, but misses some valid conclusions (e.g., `Modus Ponens` alone on general non-Horn KBs). |
| **Unsound & Complete** | $(KB \models \alpha) \Rightarrow (KB \models_i \alpha)$ | Dangerous: finds all valid conclusions, but also produces false ones (e.g., treating abduction as certain deduction). |
| **Unsound & Incomplete** | Neither implication holds | Unsuitable for reliable logical reasoning. |

---

## 6. Exam-Level Worked Examples

### Example 1: Slide 29 Essay — Why Not Natural Language or Programming Languages for KR?
- **Question:** Explain why we do not use natural language or conventional programming languages for KR, linking to the 4 KR criteria (Slide 8) and procedural vs. declarative representation (Slide 9).
- **Model Answer Blueprint:**
  1. **Natural Language Flaws (Slide 2):** Suffers from **ambiguity** (e.g., *"John saw his friend with the telescope"*) and **context dependence** (e.g., *"It is cold here today"*), and lacks a formal proof theory -> fails **Inferential Adequacy** and **Inferential Efficiency**.
  2. **Programming Language Flaws (Slide 9):** Enforces procedural coding that **mixes control knowledge with domain knowledge** -> low transparency and poor **Acquisitional Efficiency** (hard to revise rules without side effects). Cannot easily express partial/incomplete knowledge (e.g., $G \lor A$ without assigning concrete variable values) and lacks a general inference engine -> poor **Representational Adequacy** (for declarative/incomplete knowledge) and **Inferential Adequacy**.
  3. **Conclusion:** Formal KR languages (`PL`, `FOL`) combine unambiguous syntax, interpretation-based semantics, and a general proof theory while keeping KB separate from inference.

### Example 2: DIKW & 4 Knowledge Types (Smart Hospital System)
- **Scenario:** (a) Raw reading `39.2`, timestamp `2026-11-10 08:15` for `ID_402`; (b) 24-hour mean temperature $38.9^\circ\text{C}$ ($+1.7^\circ\text{C}$ above normal); (c) Clinically validated rule: *"Persistent fever $>38.5^\circ\text{C}$ + elevated WBC indicates bacterial infection"*; (d) Decision to suspend the general rule for `ID_402` due to immunosuppressive therapy and use a specialized protocol; (e) Step-by-step blood-draw protocol; (f) Chronological patient medication history.
- **Solution:**
  - **DIKW Classification:** (a) **Data** (static raw value, no context); (b) **Information** (via *correlation, selection, formatting*); (c) **Knowledge** (via *patterns, generalization, certification*); (d) **Wisdom** (via *awareness, insight, prediction* — revising rule use).
  - **4 Knowledge Types (Slide 7):** (c) **Semantic** (concepts & relations); (d) **Meta-Knowledge** (knowing when not to apply a rule; synonymous with wisdom); (e) **Procedural** (Performance / how-to); (f) **Episodical** (Events organized chronologically with cause-effect).
  - **Quality Formula (Slide 6):** Even with highly reliable clinical certification rules in (c), faulty thermometer readings (poor information quality) degrade Knowledge Quality.

### Example 3: Reasoning Types & Uncertain Rules (Network Fault Diagnosis)
- **Cases:**
  1. Rule: *"Fiber cut ($A$) $\to$ all workstations lose internet ($B$)"* + Fact: *"Lab PC has internet ($\neg B$)"* $\implies$ *"Fiber is not cut ($\neg A$)"*.
  2. Same rule ($A \to B$) + Observation: *"All workstations lost internet ($B$)"* $\implies$ *"Probably fiber was cut ($A$)"*.
  3. 15 days observing *"02:00 backup ($A_i$) $\to$ latency $>200\text{ ms}$ ($B_i$)"* $\implies$ General rule *"Backup always causes latency $>200\text{ ms}$ ($A \to B$)"*.
  4. Modified rule: *"Almost always, router overload ($C$) $\to$ packet loss ($D$)"*.
- **Solution:**
  - **Case 1:** **Deduction (`Modus Tollens`)** — logically **certain**.
  - **Case 2:** **Abduction** — **plausible hypothesis** for a specific event (1 observation suffices; other causes like ISP/DNS failure exist).
  - **Case 3:** **Induction** — **hypothesis general rule** via abstraction from many observations (falsifiable on day 16).
  - **Case 4 (Slide 16):** Rule is not absolute ("almost always") -> **Deduction cannot be applied**; **Abduction remains applicable** ($C$ is still a plausible explanation for observed $D$).

### Example 4: 3-Level KB Agent & Search Strategy (Autonomous Warehouse Robot)
- **Task:** Robot moves pallets from `Zone_A` to `Aisle_3` via `Ramp_1`.
- **3 Levels (Slides 23–24):**
  1. **Epistemological Level:** Robot knows `Zone_A` connects to `Aisle_3` via `Ramp_1`, and a route is reachable only if intermediate segments are free of obstacles.
  2. **Logical Level (FOL):**
     $$\text{Connects}(\text{Zone\_A}, \text{Ramp\_1}, \text{Aisle\_3}), \quad \text{Free}(\text{Ramp\_1})$$
     $$\forall X, R, Y\ \bigl((\text{Connects}(X, R, Y) \land \text{Free}(R)) \to \text{Reachable}(X, Y)\bigr)$$
  3. **Implementation Level:** C `struct Edge { char from[16]; char via[16]; char to[16]; bool free; };` stored in an adjacency list with `update` and `query` functions.
- **Search Strategy Choice (Slide 11):**
  - *Continuous sensor alerts ("obstacle on `Ramp_1`", "low battery") triggering alarms/rerouting:* **Data-Driven (`Bottom-Up`)** — react to incoming facts to derive all consequences.
  - *Control center asks "Can pallet $P_{12}$ reach `Aisle_3` right now?":* **Goal-Driven (`Top-Down`)** — start from target goal $\text{Reachable}(\text{Zone\_A}, \text{Aisle\_3})$ and check only supporting causes.

### Example 5: Formal Entailment, Soundness & Completeness Check
- **Setup:** $KB = \{P \to Q,\ Q \to R,\ P\}$ and $KB' = \{P \to Q,\ Q\}$ over atomic symbols $\{P, Q, R, S\}$. Three mechanisms:
  - $M_1$: Applies `Modus Ponens` **only once** on initial KB sentences.
  - $M_2$: Applies iterative `Modus Ponens` to saturation **plus** abduction ($X \to Y,\ Y \Rightarrow X$) as a certain rule.
  - $M_3$: Applies iterative `Modus Ponens` to saturation.
- **Step 1 — Semantic Entailment:**
  - For $KB$: Any model of $KB$ sets $P = \text{True} \implies Q = \text{True} \implies R = \text{True}$, while $S$ is unconstrained ($KB \not\models S$). Thus atomic consequences $E(KB) = \{P, Q, R\}$.
  - For $KB'$: The interpretation $I(P) = \text{False}, I(Q) = \text{True}$ satisfies both $P \to Q$ ($\text{False} \to \text{True}$ is True) and $Q$. Hence $KB' \not\models P$, so $E(KB') = \{Q\}$.
- **Step 2 — Classification:**
  - **$M_1$:** Produces $I_1(KB) = \{P, Q\} \subsetneq E(KB)$. **Sound** (every derived sentence is valid), **Incomplete** (misses $R$, even though $KB \models R$).
  - **$M_2$:** On $KB'$, derives $KB' \models_{M_2} P$ despite $KB' \not\models P$. **Unsound** (produces invalid conclusions; complete for atomic Horn consequences due to iterative MP, but unreliable).
  - **$M_3$:** Produces $I_3(KB) = \{P, Q, R\} = E(KB)$ and $I_3(KB') = \{Q\} = E(KB')$. **Sound** and **Complete for atomic conclusions on Horn KBs** *(note: `Modus Ponens` alone is incomplete on general non-Horn KBs such as $\{A \lor B, A \to C, B \to C\}$)*.

---

## 7. Common Pitfalls, Exam Traps & SOS Checklist

### 7.1 Top 5 Exam Traps
1. **Confusing Induction and Abduction:** Induction derives a **general rule** ($A \to B$) from **many** observations; Abduction hypothesizes a **specific fact** ($A$) from **one** observation ($B$) and an existing rule ($A \to B$).
2. **Applying Deduction to Non-Absolute Rules:** From *"Almost all of Kostas's dogs are brown"* and *"This dog is Kostas's"*, deduction **cannot** be applied (Slide 16). Abduction *still* applies to uncertain rules.
3. **Swapping Soundness and Completeness:**
   - **Sound:** *"Everything it derives is true"* ($KB \models_i \alpha \implies KB \models \alpha$) — **no errors**.
   - **Complete:** *"Everything true can be derived"* ($KB \models \alpha \implies KB \models_i \alpha$) — **no omissions**.
4. **Confusing Syntax, Semantics, and Interpretation:** Syntax governs symbol combinations only (no meaning). A KR sentence **means nothing on its own** (Slide 25) without an **interpretation** mapping symbols to the real world.
5. **Omitting KR Evaluation Criteria:** Do not mention only expressiveness (*Representational Adequacy*); exams expect all **four** criteria (Slide 8): Representational Adequacy, Inferential Adequacy, Inferential Efficiency, Acquisitional Efficiency.

### 7.2 High-Yield SOS Exam Checklist
- [ ] **DIKW Pyramid (Slides 3–6):** Know all 4 levels, the 3 transition labels, the 2 side axes (*Algorithms <-> Empirical rules*, *Programming <-> Non-programming*), and the **Knowledge Quality formula**.
- [ ] **4 Knowledge Types (Slide 7) & 4 KR Criteria (Slide 8):** Memorize exact Greek + English terms (and that **Meta-Knowledge = Wisdom**).
- [ ] **Procedural vs. Declarative & Demons (Slide 9):** Explain control/domain mixing, speed vs. revision/transparency trade-off, and why hybrids are used.
- [ ] **Reasoning Comparison (Slides 10–16):** Distinguish Deduction (`Modus Ponens` / `Modus Tollens`), Induction, and Abduction using the Kostas's dogs example + Slide 16's uncertain-rule test; list the 4 advanced reasoning types and both search strategies (`Top-Down` vs. `Bottom-Up`).
- [ ] **KB Agents (Slides 21–24):** Components (`KB`, KR Language, Inference Mechanism, `updates`/`queries`) and the 3 levels (Epistemological, Logical, Implementation) via the **Arta Taxi** example.
- [ ] **Logic Foundations (Slides 18–19, 25–29):** Socrates example ($P \land Q \models R$), **Commutative Semantics Diagram (Slide 26)**, formal definitions of $KB \models \alpha$, $KB \models_i \alpha$, Proof/Proof Theory, Soundness, Completeness, the 3 pillars of a logic, and the **Slide 29 essay question**.
