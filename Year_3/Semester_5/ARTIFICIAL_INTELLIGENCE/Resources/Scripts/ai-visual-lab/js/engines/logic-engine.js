(function (global) {
  'use strict';

  var AILab = global.AILab = global.AILab || {};

  /**
   * Builds step-by-step frames for conceptual, logic, inference, and structured KR modules.
   * Each frame carries visualType: 'concept', conceptKind, and rich visual state data.
   */
  function buildConceptFrames(kind, steps) {
    return steps.map(function (st, idx) {
      return {
        visualType: 'concept',
        conceptKind: kind,
        stepIndex: idx,
        data: st.data || {},
        phase: st.phase || 'Concept',
        line: st.line != null ? st.line : idx,
        text: st.text,
        row1Label: st.row1Label || 'Ενεργά στοιχεία',
        row1Chips: st.row1Chips || [],
        row2Label: st.row2Label || 'Βασικό συμπέρασμα',
        row2Chips: st.row2Chips || []
      };
    });
  }

  /**
   * Lecture 01: 4 AI Approaches Matrix & Turing Test
   */
  function getLecture01(mode) {
    if (mode === 'turing') {
      return buildConceptFrames('turing', [
        {
          phase: 'Turing Test (1950)',
          line: 0,
          text: 'Το Imitation Game (Alan Turing): Ένας άνθρωπος ανακριτής (C) συνομιλεί μέσω κειμένου (teletype) με έναν άνθρωπο (B) και μια μηχανή (A), χωρίς να τους βλέπει.',
          data: { highlight: 'setup', passed: false },
          row1Label: 'Συμμετέχοντες',
          row1Chips: [{ label: 'Interrogator (C)', cls: 'active' }, { label: 'Human (B)', cls: 'done' }, { label: 'Machine (A)', cls: 'front' }],
          row2Chips: [{ label: 'Κανάλι: Μόνο κείμενο', cls: 'done' }]
        },
        {
          phase: 'Turing Test (1950)',
          line: 1,
          text: 'Για να περάσει η μηχανή το Turing Test, πρέπει ο ανακριτής να μην μπορεί να ξεχωρίσει αξιόπιστα τη μηχανή από τον άνθρωπο (επαρκής εξαπάτηση σε ποσοστό > 30%).',
          data: { highlight: 'query', passed: false },
          row1Chips: [{ label: 'Natural Language Processing', cls: 'front' }, { label: 'Knowledge Representation', cls: 'front' }, { label: 'Automated Reasoning', cls: 'front' }, { label: 'Machine Learning', cls: 'front' }],
          row2Chips: [{ label: 'Απαιτούνται 4 ικανότητες AI', cls: 'active' }]
        },
        {
          phase: 'Turing Test (1950)',
          line: 2,
          text: 'Κριτική & Όρια: Το Total Turing Test απαιτεί και Computer Vision + Robotics. Επιπλέον, το Chinese Room (John Searle) τονίζει ότι η σύνταξη (μίμηση) δεν ισοδυναμεί με κατανόηση (σημασιολογία).',
          data: { highlight: 'critique', passed: true },
          row1Chips: [{ label: 'Total Turing Test (+Vision/Robotics)', cls: 'active' }, { label: 'Chinese Room Argument', cls: 'pruned' }],
          row2Chips: [{ label: 'Acting Humanly ≠ Thinking Humanly', cls: 'done' }]
        }
      ]);
    }

    return buildConceptFrames('quadrant', [
      {
        phase: 'Οι 4 Προσεγγίσεις της AI',
        line: 0,
        text: 'Ορισμός της AI στον άξονα Σκέψη vs Συμπεριφορά και στον άξονα Ανθρώπινο μέτρο vs Ορθολογικότητα (Russell & Norvig).',
        data: { activeCell: -1 },
        row1Label: 'Άξονες ταξινόμησης',
        row1Chips: [{ label: 'Thinking vs Acting', cls: 'front' }, { label: 'Humanly vs Rationally', cls: 'front' }],
        row2Chips: [{ label: '4 Τεταρτημόρια', cls: 'done' }]
      },
      {
        phase: '1. Thinking Humanly',
        line: 1,
        text: 'Thinking Humanly (Cognitive Modeling): Μοντελοποίηση του πώς σκέφτεται ο ανθρώπινος εγκέφαλος (Cognitive Science, ενδοσκόπηση, νευροαπεικόνιση).',
        data: { activeCell: 0 },
        row1Chips: [{ label: 'Cognitive Science', cls: 'active' }, { label: 'GPS (Newell & Simon)', cls: 'front' }],
        row2Chips: [{ label: 'Στόχος: Μίμηση ανθρώπινου νου', cls: 'done' }]
      },
      {
        phase: '2. Thinking Rationally',
        line: 2,
        text: 'Thinking Rationally (Laws of Thought): Τυπική λογική (syllogisms, FOL) για αλάνθαστους συλλογισμούς. Δυσκολία: αβεβαιότητα και υπολογιστική πολυπλοκότητα.',
        data: { activeCell: 1 },
        row1Chips: [{ label: 'Formal Logic', cls: 'active' }, { label: 'Inference Rules', cls: 'front' }],
        row2Chips: [{ label: 'Περιορισμός: Μη-βέβαιη γνώση', cls: 'pruned' }]
      },
      {
        phase: '3. Acting Humanly',
        line: 3,
        text: 'Acting Humanly (Turing Test Approach): Πρακτική συμπεριφορά που δεν διακρίνεται από ανθρώπινη — NLP, Knowledge Representation, Reasoning, Machine Learning.',
        data: { activeCell: 2 },
        row1Chips: [{ label: 'Turing Test', cls: 'active' }, { label: 'NLP + ML', cls: 'front' }],
        row2Chips: [{ label: 'Κριτήριο: Εξωτερική συμπεριφορά', cls: 'done' }]
      },
      {
        phase: '4. Acting Rationally',
        line: 4,
        text: 'Acting Rationally (Rational Agent Approach — Κυρίαρχο Παράδειγμα): Επιλογή της ενέργειας που μεγιστοποιεί το αναμενόμενο Performance Measure δεδομένης της αντίληψης και γνώσης.',
        data: { activeCell: 3 },
        row1Chips: [{ label: 'Rational Agent', cls: 'active' }, { label: 'PEAS Framework', cls: 'done' }],
        row2Chips: [{ label: 'Πιο γενικό από Laws of Thought', cls: 'done' }]
      }
    ]);
  }

  /**
   * Lecture 02: AI Timeline & Symbolic vs Connectionist
   */
  function getLecture02(mode) {
    if (mode === 'paradigms') {
      return buildConceptFrames('paradigmCompare', [
        {
          phase: 'Symbolic AI (GOFAI)',
          line: 0,
          text: 'Symbolic AI (Good Old-Fashioned AI): Χρήση ρητών συμβόλων, λογικών κανόνων (LISP, Prolog) και αναζήτησης. Εξαιρετική ερμηνευσιμότητα (Explainability), αλλά εύθραυστο (brittle) σε θορυβώδη δεδομένα.',
          data: { focus: 'symbolic' },
          row1Label: 'Χαρακτηριστικά Symbolic AI',
          row1Chips: [{ label: 'LISP / Prolog', cls: 'active' }, { label: 'Explicit Rules', cls: 'front' }, { label: 'High Interpretability', cls: 'done' }],
          row2Chips: [{ label: 'Αδυναμία: Knowledge Acquisition Bottleneck', cls: 'pruned' }]
        },
        {
          phase: 'Connectionist AI (Neural)',
          line: 1,
          text: 'Connectionist AI (Neural Networks): Κατανεμημένες αναπαραστάσεις βαρών, μάθηση από δεδομένα (Backpropagation). Ανθεκτικό σε θόρυβο/αντίληψη, αλλά "Black Box" και απαιτεί μεγάλο όγκο δεδομένων.',
          data: { focus: 'neural' },
          row1Chips: [{ label: 'Perceptron / Deep Learning', cls: 'active' }, { label: 'Sub-symbolic Weights', cls: 'front' }, { label: 'Pattern Recognition', cls: 'done' }],
          row2Chips: [{ label: 'Αδυναμία: Χαμηλή ερμηνευσιμότητα', cls: 'pruned' }]
        },
        {
          phase: 'Neuro-Symbolic Σύνθεση',
          line: 2,
          text: 'Σύγχρονη σύνθεση (Neuro-Symbolic AI): Συνδυασμός νευρωνικής αντίληψης (System 1) με συμβολικό συλλογισμό & αναζήτηση (System 2 — π.χ. AlphaGo με Neural Net + MCTS).',
          data: { focus: 'both' },
          row1Chips: [{ label: 'Perception (Neural)', cls: 'done' }, { label: 'Reasoning (Symbolic)', cls: 'done' }],
          row2Chips: [{ label: 'Συμπληρωματικά παραδείγματα', cls: 'active' }]
        }
      ]);
    }

    return buildConceptFrames('timeline', [
      {
        phase: '1956 · Γέννηση της AI',
        line: 0,
        text: 'Συνέδριο Dartmouth (1956 — McCarthy, Minsky, Shannon, Rochester): Καθιερώνεται ο όρος "Artificial Intelligence". Πρώιμα συστήματα: Logic Theorist & General Problem Solver.',
        data: { activeIdx: 0 },
        row1Label: 'Ορόσημο',
        row1Chips: [{ label: 'Dartmouth 1956', cls: 'active' }, { label: 'LISP (1958)', cls: 'front' }],
        row2Chips: [{ label: 'Φάση: Μεγάλη αισιοδοξία', cls: 'done' }]
      },
      {
        phase: '1974–1980 · 1ος Χειμώνας AI',
        line: 1,
        text: '1st AI Winter: Συνδυαστική έκρηξη (Combinatorial Explosion), αποτυχία μηχανικής μετάφρασης (ALPAC report) και το βιβλίο "Perceptrons" (Minsky & Papert, 1969 — πρόβλημα XOR) παγώνουν τη χρηματοδότηση.',
        data: { activeIdx: 1 },
        row1Chips: [{ label: 'Combinatorial Explosion', cls: 'pruned' }, { label: 'XOR Problem', cls: 'pruned' }],
        row2Chips: [{ label: 'Περικοπές DARPA / Lighthill Report', cls: 'active' }]
      },
      {
        phase: '1980–1987 · Expert Systems',
        line: 2,
        text: 'Άνοδος των Expert Systems (MYCIN, XCON/R1): Μετάβαση από γενικούς λύτες προβλημάτων σε συστήματα κανόνων με εξειδικευμένη γνώση (Knowledge-Based Systems).',
        data: { activeIdx: 2 },
        row1Chips: [{ label: 'MYCIN / R1', cls: 'done' }, { label: 'Rule Engines', cls: 'active' }],
        row2Chips: [{ label: 'Εμπορική επιτυχία, αλλά δύσκολη συντήρηση', cls: 'front' }]
      },
      {
        phase: '1987–1993 · 2ος Χειμώνας AI',
        line: 3,
        text: '2nd AI Winter: Κατάρρευση της αγοράς LISP Machines, υψηλό κόστος συντήρησης των βάσεων κανόνων (Knowledge Engineering Bottleneck) και ευθραυστότητα εκτός στενού πεδίου.',
        data: { activeIdx: 3 },
        row1Chips: [{ label: 'LISP Machine Collapse', cls: 'pruned' }, { label: 'Maintenance Cost', cls: 'pruned' }],
        row2Chips: [{ label: 'Στροφή σε στατιστική / ML', cls: 'active' }]
      },
      {
        phase: '1997–Σήμερα · Βαθιά Μάθηση & Υβρίδια',
        line: 4,
        text: 'Deep Blue (1997), AlexNet (2012, GPU + Big Data), AlphaGo (2016) και σύγχρονα LLMs / Foundation Models: Η AI συνδυάζει κλίμακα δεδομένων με αναζήτηση και συλλογισμό.',
        data: { activeIdx: 4 },
        row1Chips: [{ label: 'Deep Blue 1997', cls: 'done' }, { label: 'AlexNet 2012', cls: 'done' }, { label: 'AlphaGo / Transformers', cls: 'active' }],
        row2Chips: [{ label: 'Κυριαρχία Connectionism + Search', cls: 'done' }]
      }
    ]);
  }

  /**
   * Lecture 03: State Space Formulation (5 Components + Prebuilt 8-puzzle / Lamps)
   */
  function getLecture03(mode) {
    if (mode === 'lamps') {
      // Prebuilt 3-Lamps state space graph (from Exercise 1.1) showing state formulation
      var graph = {
        undirected: true,
        nodes: [
          { id: '000', label: '000', x: 110, y: 195 },
          { id: '110', label: '110', x: 330, y: 85 },
          { id: '011', label: '011', x: 330, y: 195 },
          { id: '001', label: '001', x: 330, y: 305 },
          { id: '101', label: '101', x: 600, y: 85 },
          { id: '111', label: '111', x: 600, y: 195 },
          { id: '010', label: '010', x: 600, y: 305 },
          { id: '100', label: '100*', x: 850, y: 195 }
        ],
        edges: [
          { from: '000', to: '110', label: 'A' },
          { from: '000', to: '011', label: 'B' },
          { from: '000', to: '001', label: 'Γ' },
          { from: '110', to: '101', label: 'B' },
          { from: '110', to: '111', label: 'Γ' },
          { from: '011', to: '101', label: 'A' },
          { from: '011', to: '010', label: 'Γ' },
          { from: '001', to: '111', label: 'A' },
          { from: '001', to: '010', label: 'B' },
          { from: '101', to: '100', label: 'Γ' },
          { from: '111', to: '100', label: 'B' },
          { from: '010', to: '100', label: 'A' }
        ]
      };
      return [
        {
          visualType: 'graph', graph: graph, active: ['000'], frontier: [], visited: [], path: [],
          phase: 'State Space Graph (8 καταστάσεις)', line: 0,
          text: 'Ολόκληρος ο χώρος καταστάσεων S = {0,1}³ (8 καταστάσεις) είναι ήδη κατασκευασμένος. Αρχική κατάσταση I = 000, Στόχος G = 100.',
          row1Label: '5 Συνιστώσες Προβλήματος P = (I, G, T, S, Cost)',
          row1Chips: [{ label: 'I = (0,0,0)', cls: 'active' }, { label: 'G = {(1,0,0)}', cls: 'done' }, { label: '|S| = 8', cls: 'front' }],
          row2Label: 'Τελεστές (Operators)',
          row2Chips: [{ label: 'A: φλίπ Λ1,Λ2', cls: 'front' }, { label: 'B: φλίπ Λ2,Λ3', cls: 'front' }, { label: 'Γ: φλίπ Λ3', cls: 'front' }]
        },
        {
          visualType: 'graph', graph: graph, active: ['110', '011', '001'], frontier: ['110', '011', '001'], visited: ['000'], path: [],
          phase: 'Επίπεδο 1 (1 πάτημα)', line: 2,
          text: 'Εφαρμόζοντας τους 3 τελεστές (A, B, Γ) στην 000 παράγονται οι καταστάσεις 110, 011, 001 (Transition Model).',
          row1Chips: [{ label: 'A(000)=110', cls: 'active' }, { label: 'B(000)=011', cls: 'front' }, { label: 'Γ(000)=001', cls: 'front' }],
          row2Chips: [{ label: 'Επίπεδο 1: 3 νέες καταστάσεις', cls: 'done' }]
        },
        {
          visualType: 'graph', graph: graph, active: ['101'], activeEdge: '110>101', frontier: ['101', '111', '010'], visited: ['000', '110', '011', '001'], path: ['000', '110', '101'],
          phase: 'Επίπεδο 2 (2 πατήματα)', line: 3,
          text: 'Πατώντας B στην 110 φτάνουμε στην 101. Παρατηρήστε ότι διαφορετικές ακολουθίες (π.χ. A→B και B→A) οδηγούν στον ίδιο κόμβο 101 (Graph vs Tree).',
          row1Chips: [{ label: 'B(110)=101', cls: 'active' }, { label: 'A(011)=101', cls: 'front' }],
          row2Chips: [{ label: 'Μοναδικές καταστάσεις αποφεύγουν κύκλους', cls: 'done' }]
        },
        {
          visualType: 'graph', graph: graph, active: ['100'], activeEdge: '101>100', frontier: [], visited: ['000', '110', '011', '001', '101'], path: ['000', '110', '101', '100'], goalFound: '100',
          phase: 'Επίπεδο 3 (Στόχος 100)', line: 4,
          text: 'Με το Γ στην 101 φτάνουμε στον στόχο 100! Βέλτιστο κόστος διαδρομής (Path Cost) = 3 πατήματα: A → B → Γ.',
          row1Chips: [{ label: 'Γ(101) = 100*', cls: 'done' }],
          row2Chips: [{ label: 'Βέλτιστη λύση: 3 ακμές', cls: 'done' }]
        }
      ];
    }

    // 8-Puzzle prebuilt partial search tree
    var puzzleGraph = {
      undirected: false,
      nodes: [
        { id: 'S0', label: '123|48_|765', x: 500, y: 55 },
        { id: 'L1', label: '123|4_8|765', x: 220, y: 170 },
        { id: 'U1', label: '12_|483|765', x: 500, y: 170 },
        { id: 'D1', label: '123|485|76_', x: 780, y: 170 },
        { id: 'D2', label: '123|456|78_', x: 220, y: 295 },
        { id: 'R2', label: '123|48_|765', x: 430, y: 295 },
        { id: 'G', label: '123|456|78_*', x: 780, y: 295 }
      ],
      edges: [
        { from: 'S0', to: 'L1', label: 'Left' },
        { from: 'S0', to: 'U1', label: 'Up' },
        { from: 'S0', to: 'D1', label: 'Down' },
        { from: 'L1', to: 'D2', label: 'Down' },
        { from: 'L1', to: 'R2', label: 'Right(dup)' },
        { from: 'D1', to: 'G', label: 'Goal...' }
      ]
    };
    return [
      {
        visualType: 'graph', graph: puzzleGraph, active: ['S0'], frontier: ['L1', 'U1', 'D1'], visited: [], path: [],
        phase: '1. Initial State & State Space', line: 0,
        text: 'Τυπική διατύπωση (Problem Formulation) για το 8-Puzzle: Κάθε κατάσταση είναι διάταξη 3×3 πλακιδίων. Μέγεθος χώρου καταστάσεων: 9!/2 = 181.440 προσβάσιμες καταστάσεις.',
        row1Label: '5 Συνιστώσες',
        row1Chips: [{ label: '1. Initial State', cls: 'active' }, { label: '2. Actions', cls: 'front' }, { label: '3. Transition Model', cls: 'front' }, { label: '4. Goal Test', cls: 'front' }, { label: '5. Path Cost', cls: 'front' }],
        row2Label: 'Κόστος & Κλάδος',
        row2Chips: [{ label: 'b ≈ 3 (μέσος βαθμός διακλάδωσης)', cls: 'done' }]
      },
      {
        visualType: 'graph', graph: puzzleGraph, active: ['L1', 'U1', 'D1'], frontier: ['L1', 'U1', 'D1'], visited: ['S0'], path: [],
        phase: '2. Operators & Successor Function', line: 1,
        text: 'Καλύτερη αφαίρεση: Αντί να μετακινούμε 8 πλακίδια, μοντελοποιούμε την κίνηση του κενού (_) προς {Up, Down, Left, Right}. Από S0 παράγονται 3 διάδοχοι.',
        row1Chips: [{ label: 'Left → L1', cls: 'active' }, { label: 'Up → U1', cls: 'front' }, { label: 'Down → D1', cls: 'front' }],
        row2Chips: [{ label: 'Abstraction αφαιρεί άσχετες λεπτομέρειες', cls: 'done' }]
      },
      {
        visualType: 'graph', graph: puzzleGraph, active: ['R2'], activeEdge: 'L1>R2', frontier: ['U1', 'D1', 'D2'], visited: ['S0', 'L1'], path: [],
        phase: '3. Repeated States (Tree vs Graph)', line: 2,
        text: 'Προσοχή στους επαναλαμβανόμενους κόμβους! Από L1 με Right επιστρέφουμε στην S0 (κύκλος). Σε Graph Search το Closed Set αποκόπτει την R2, αποτρέποντας άπειρους βρόχους.',
        row1Chips: [{ label: 'R2 == S0 (Duplicate!)', cls: 'pruned' }],
        row2Chips: [{ label: 'Closed Set αποφεύγει 4^d έκρηξη', cls: 'done' }]
      },
      {
        visualType: 'graph', graph: puzzleGraph, active: ['G'], activeEdge: 'D1>G', frontier: [], visited: ['S0', 'L1', 'U1', 'D1'], path: ['S0', 'D1', 'G'], goalFound: 'G',
        phase: '4. Goal Test & Path Cost', line: 4,
        text: 'Goal Test ελέγχει αν η κατάσταση ισούται με [1,2,3 / 4,5,6 / 7,8,_]. Path Cost = άθροισμα βημάτων (1 ανά κίνηση).',
        row1Chips: [{ label: 'Goal Test = True', cls: 'done' }],
        row2Chips: [{ label: 'Solution = ακολουθία ενεργειών', cls: 'done' }]
      }
    ];
  }

  /**
   * Lecture 08: Knowledge-Based Agent & Entailment
   */
  function getLecture08() {
    return buildConceptFrames('kbAgent', [
      {
        phase: 'Αρχιτεκτονική KB Agent',
        line: 0,
        text: 'Ένας Knowledge-Based Agent χωρίζεται σε δύο μέρη: τη Knowledge Base (KB — δηλωτική γνώση για τον κόσμο) και την Inference Engine (γενικός αλγόριθμος εξαγωγής συμπερασμάτων).',
        data: { step: 0 },
        row1Label: 'Κύρια συστατικά',
        row1Chips: [{ label: 'Knowledge Base (KB)', cls: 'active' }, { label: 'Inference Engine', cls: 'front' }],
        row2Label: 'Συντακτικό vs Σημασιολογία',
        row2Chips: [{ label: 'Syntax = μορφή προτάσεων', cls: 'done' }, { label: 'Semantics = αλήθεια σε κόσμους', cls: 'done' }]
      },
      {
        phase: '1. TELL (Αντίληψη → KB)',
        line: 1,
        text: 'Σε κάθε βήμα χρόνου, ο πράκτορας δέχεται Percept από τους αισθητήρες και εκτελεί TELL(KB, Make-Percept-Sentence) για να καταχωρήσει το νέο γεγονός.',
        data: { step: 1 },
        row1Chips: [{ label: 'Sensors → TELL', cls: 'active' }, { label: 'KB += Sentence', cls: 'front' }],
        row2Chips: [{ label: 'Ενημέρωση πεποιθήσεων', cls: 'done' }]
      },
      {
        phase: '2. ASK (Inference Engine)',
        line: 2,
        text: 'Ο πράκτορας ρωτά ASK(KB, Make-Action-Query). Η Inference Engine παράγει νέες προτάσεις α από την KB (Συντακτική Παραγωγή: KB ⊢_i α) που αντανακλούν τη Λογική Συνεπαγωγή (Entailment: KB ⊨ α).',
        data: { step: 2 },
        row1Chips: [{ label: 'KB ⊢ α (Derivation)', cls: 'active' }, { label: 'KB ⊨ α (Entailment)', cls: 'front' }],
        row2Chips: [{ label: 'Μοντέλα: M(KB) ⊆ M(α)', cls: 'done' }]
      },
      {
        phase: '3. Soundness & Completeness',
        line: 3,
        text: 'Ορθότητα (Soundness): Κάθε τι που παράγεται είναι αληθές (KB ⊢ α ⇒ KB ⊨ α). Πληρότητα (Completeness): Κάθε λογική συνέπεια μπορεί να παραχθεί (KB ⊨ α ⇒ KB ⊢ α).',
        data: { step: 3 },
        row1Chips: [{ label: 'Soundness (Ορθότητα)', cls: 'done' }, { label: 'Completeness (Πληρότητα)', cls: 'done' }],
        row2Chips: [{ label: 'TELL(action) → Actuators', cls: 'active' }]
      }
    ]);
  }

  /**
   * Lecture 09: Propositional Logic (CNF Conversion & Resolution Refutation)
   */
  function getLecture09(mode) {
    if (mode === 'resolution') {
      return buildConceptFrames('resolutionDag', [
        {
          phase: 'Resolution Refutation · Βήμα 0',
          line: 0,
          text: 'Εις άτοπο απαγωγή (Proof by Contradiction): Για να αποδείξουμε KB ⊨ L, προσθέτουμε την άρνηση του στόχου (¬L) στη βάση ρητρών CNF και αναζητούμε την κενή ρήτρα □ (Contradiction).',
          data: {
            clauses: [
              { id: 'c1', text: '1. ¬C ∨ A ∨ L', level: 0, active: false },
              { id: 'c2', text: '2. ¬A ∨ B', level: 0, active: false },
              { id: 'c3', text: '3. ¬B ∨ K', level: 0, active: false },
              { id: 'c4', text: '4. ¬K', level: 0, active: false },
              { id: 'c5', text: '5. C', level: 0, active: false },
              { id: 'c6', text: '6. ¬L  (¬Goal)', level: 0, active: true, isNegGoal: true }
            ],
            links: []
          },
          row1Label: 'Αρχικές Ρήτρες CNF',
          row1Chips: [{ label: '¬C∨A∨L', cls: 'front' }, { label: '¬A∨B', cls: 'front' }, { label: '¬B∨K', cls: 'front' }, { label: '¬K', cls: 'front' }, { label: 'C', cls: 'front' }, { label: '¬L', cls: 'active' }],
          row2Chips: [{ label: 'Στόχος: Παραγωγή □', cls: 'done' }]
        },
        {
          phase: 'Resolution · Βήμα 1',
          line: 1,
          text: 'Ανάλυση των (1) ¬C ∨ A ∨ L και (5) C: τα συμπληρωματικά λεκτικά ¬C και C απαλείφονται, παράγοντας την (7) A ∨ L.',
          data: {
            clauses: [
              { id: 'c1', text: '1. ¬C ∨ A ∨ L', level: 0, used: true },
              { id: 'c5', text: '5. C', level: 0, used: true },
              { id: 'c7', text: '7. A ∨ L', level: 1, active: true },
              { id: 'c6', text: '6. ¬L', level: 1, active: false },
              { id: 'c2', text: '2. ¬A ∨ B', level: 1, active: false },
              { id: 'c3', text: '3. ¬B ∨ K', level: 1, active: false },
              { id: 'c4', text: '4. ¬K', level: 1, active: false }
            ],
            links: [['c1', 'c7'], ['c5', 'c7']]
          },
          row1Chips: [{ label: 'Resolve(1, 5) → A ∨ L', cls: 'active' }],
          row2Chips: [{ label: 'Απαλοιφή: C / ¬C', cls: 'done' }]
        },
        {
          phase: 'Resolution · Βήμα 2',
          line: 2,
          text: 'Ανάλυση των (7) A ∨ L και (6) ¬L: απαλοιφή του ζεύγους L / ¬L, παράγεται η μοναδιαία ρήτρα (8) A.',
          data: {
            clauses: [
              { id: 'c1', text: '1. ¬C ∨ A ∨ L', level: 0, used: true },
              { id: 'c5', text: '5. C', level: 0, used: true },
              { id: 'c7', text: '7. A ∨ L', level: 1, used: true },
              { id: 'c6', text: '6. ¬L', level: 1, used: true },
              { id: 'c8', text: '8. A', level: 2, active: true },
              { id: 'c2', text: '2. ¬A ∨ B', level: 2, active: false }
            ],
            links: [['c1', 'c7'], ['c5', 'c7'], ['c7', 'c8'], ['c6', 'c8']]
          },
          row1Chips: [{ label: 'Resolve(7, 6) → A', cls: 'active' }],
          row2Chips: [{ label: 'Unit Resolution: L / ¬L', cls: 'done' }]
        },
        {
          phase: 'Resolution · Βήμα 3',
          line: 3,
          text: 'Ανάλυση των (8) A και (2) ¬A ∨ B → παράγεται η (9) B. Στη συνέχεια (9) B και (3) ¬B ∨ K → παράγεται η (10) K.',
          data: {
            clauses: [
              { id: 'c8', text: '8. A', level: 0, used: true },
              { id: 'c2', text: '2. ¬A ∨ B', level: 0, used: true },
              { id: 'c9', text: '9. B', level: 1, used: true },
              { id: 'c3', text: '3. ¬B ∨ K', level: 1, used: true },
              { id: 'c10', text: '10. K', level: 2, active: true },
              { id: 'c4', text: '4. ¬K', level: 2, active: false }
            ],
            links: [['c8', 'c9'], ['c2', 'c9'], ['c9', 'c10'], ['c3', 'c10']]
          },
          row1Chips: [{ label: 'Resolve(8,2) → B', cls: 'done' }, { label: 'Resolve(9,3) → K', cls: 'active' }],
          row2Chips: [{ label: 'Αλυσιδωτή απαγωγή', cls: 'done' }]
        },
        {
          phase: 'Resolution · Βήμα 4 (□)',
          line: 4,
          text: 'Τελική ανάλυση (10) K με (4) ¬K: παράγεται η Κενή Ρήτρα □ (Contradiction)! Άρα το KB ∪ {¬L} είναι μη-ικανοποιήσιμο, επομένως KB ⊨ L.',
          data: {
            clauses: [
              { id: 'c9', text: '9. B', level: 0, used: true },
              { id: 'c3', text: '3. ¬B ∨ K', level: 0, used: true },
              { id: 'c10', text: '10. K', level: 1, used: true },
              { id: 'c4', text: '4. ¬K', level: 1, used: true },
              { id: 'box', text: '□ (Αντίφαση!)', level: 2, active: true, isBox: true }
            ],
            links: [['c9', 'c10'], ['c3', 'c10'], ['c10', 'box'], ['c4', 'box']]
          },
          row1Chips: [{ label: 'Resolve(10, 4) → □', cls: 'done' }],
          row2Chips: [{ label: 'Απόδειξη ολοκληρώθηκε: KB ⊨ L', cls: 'done' }]
        }
      ]);
    }

    // CNF 3-Step Pipeline
    return buildConceptFrames('cnfPipeline', [
      {
        phase: 'CNF Μετατροπή · Αρχικός Τύπος',
        line: 0,
        text: 'Στόχος: Μετατροπή του φ = ¬((¬p → ¬q) ∧ ¬r) σε Conjunctive Normal Form (CNF — σύζευξη διαζεύξεων λεκτικών) με τον ντετερμινιστικό αλγόριθμο.',
        data: {
          stages: [
            { title: 'Είσοδος', expr: '¬((¬p → ¬q) ∧ ¬r)', active: true },
            { title: '1. Απαλοιφή ↔ / →', expr: '...', active: false },
            { title: '2. De Morgan & ¬¬', expr: '...', active: false },
            { title: '3. Επιμερισμός ∨ / ∧', expr: '...', active: false }
          ]
        },
        row1Label: 'Τρέχων τύπος',
        row1Chips: [{ label: '¬((¬p → ¬q) ∧ ¬r)', cls: 'active' }],
        row2Chips: [{ label: 'Κανόνας: α → β ≡ ¬α ∨ β', cls: 'front' }]
      },
      {
        phase: 'Βήμα 1 · Απαλοιφή → (Implication Elimination)',
        line: 1,
        text: 'Εφαρμόζουμε (α → β) ≡ (¬α ∨ β) στο (¬p → ¬q): γίνεται (¬¬p ∨ ¬q) ≡ (p ∨ ¬q).',
        data: {
          stages: [
            { title: 'Είσοδος', expr: '¬((¬p → ¬q) ∧ ¬r)', done: true },
            { title: '1. Απαλοιφή →', expr: '¬((p ∨ ¬q) ∧ ¬r)', active: true },
            { title: '2. De Morgan & ¬¬', expr: '...', active: false },
            { title: '3. Επιμερισμός ∨ / ∧', expr: '...', active: false }
          ]
        },
        row1Chips: [{ label: '¬((p ∨ ¬q) ∧ ¬r)', cls: 'active' }],
        row2Chips: [{ label: 'Double Negation: ¬¬p ≡ p', cls: 'done' }]
      },
      {
        phase: 'Βήμα 2 · Μετακίνηση ¬ προς τα μέσα (De Morgan)',
        line: 2,
        text: 'Εφαρμόζουμε De Morgan: ¬(A ∧ B) ≡ ¬A ∨ ¬B. Έτσι ¬((p ∨ ¬q) ∧ ¬r) γίνεται ¬(p ∨ ¬q) ∨ ¬¬r, και με 2ο De Morgan γίνεται (¬p ∧ q) ∨ r.',
        data: {
          stages: [
            { title: 'Είσοδος', expr: '¬((¬p → ¬q) ∧ ¬r)', done: true },
            { title: '1. Απαλοιφή →', expr: '¬((p ∨ ¬q) ∧ ¬r)', done: true },
            { title: '2. De Morgan & ¬¬', expr: '(¬p ∧ q) ∨ r', active: true },
            { title: '3. Επιμερισμός ∨ / ∧', expr: '...', active: false }
          ]
        },
        row1Chips: [{ label: '(¬p ∧ q) ∨ r', cls: 'active' }],
        row2Chips: [{ label: 'Όλες οι αρνήσεις πλέον σε άτομα (NNF)', cls: 'done' }]
      },
      {
        phase: 'Βήμα 3 · Επιμεριστική Ιδιότητα (CNF)',
        line: 3,
        text: 'Επιμερισμός του ∨ πάνω στο ∧: (A ∧ B) ∨ C ≡ (A ∨ C) ∧ (B ∨ C). Τελική CNF: (¬p ∨ r) ∧ (q ∨ r), δηλαδή 2 ρήτρες { {¬p, r}, {q, r} }.',
        data: {
          stages: [
            { title: 'Είσοδος', expr: '¬((¬p → ¬q) ∧ ¬r)', done: true },
            { title: '1. Απαλοιφή →', expr: '¬((p ∨ ¬q) ∧ ¬r)', done: true },
            { title: '2. De Morgan & ¬¬', expr: '(¬p ∧ q) ∨ r', done: true },
            { title: '3. Τελική CNF', expr: '(¬p ∨ r) ∧ (q ∨ r)', active: true, isFinal: true }
          ]
        },
        row1Chips: [{ label: 'Clause 1: ¬p ∨ r', cls: 'done' }, { label: 'Clause 2: q ∨ r', cls: 'done' }],
        row2Chips: [{ label: 'Έτοιμο για SAT / Resolution!', cls: 'done' }]
      }
    ]);
  }

  /**
   * Lecture 10: First-Order Logic (FOL Translation, Unification & FOL Resolution)
   */
  function getLecture10() {
    return buildConceptFrames('resolutionDag', [
      {
        phase: '1. Μετάφραση Φυσικής Γλώσσας → FOL',
        line: 0,
        text: 'Κλασικό παράδειγμα (Marcus & Caesar): (1) man(Marcus), (2) Pompeian(Marcus), (3) ∀x Pompeian(x) → Roman(x), (4) ruler(Caesar), (5) ∀x Roman(x) → loyalto(x,Caesar) ∨ hate(x,Caesar). Στόχος: hate(Marcus, Caesar)?',
        data: {
          clauses: [
            { id: 'f1', text: '1. man(Marcus)', level: 0 },
            { id: 'f2', text: '2. Pompeian(Marcus)', level: 0 },
            { id: 'f3', text: '3. ∀x Pompeian(x)→Roman(x)', level: 0 },
            { id: 'f4', text: '5. ∀x Roman(x)→loyalto(x,C)∨hate(x,C)', level: 0 },
            { id: 'f6', text: '6. ∀x ∀y (man(x)∧ruler(y)∧tryassassinate(x,y))→¬loyalto(x,y)', level: 0 },
            { id: 'f7', text: '7. tryassassinate(Marcus,Caesar)', level: 0 }
          ],
          links: []
        },
        row1Label: 'Συντακτικά στοιχεία FOL',
        row1Chips: [{ label: 'Constants: Marcus, Caesar', cls: 'front' }, { label: 'Predicates: Roman(x), hate(x,y)', cls: 'front' }, { label: 'Quantifiers: ∀x, ∃x', cls: 'active' }],
        row2Chips: [{ label: 'Κανόνας: ∀ → με ∧, ∃ → με ∧ (όχι →!)', cls: 'done' }]
      },
      {
        phase: '2. Μετατροπή σε CNF & Skolemization',
        line: 1,
        text: 'Απαλοιφή ∀, μετατροπή σε ρήτρες CNF, μετονομασία μεταβλητών (Standardize Apart) και προσθήκη της άρνησης του στόχου: ¬hate(Marcus, Caesar).',
        data: {
          clauses: [
            { id: 'c2', text: 'P(M)', level: 0 },
            { id: 'c3', text: '¬P(x1) ∨ R(x1)', level: 0 },
            { id: 'c5', text: '¬R(x2) ∨ L(x2,C) ∨ H(x2,C)', level: 0 },
            { id: 'c6', text: '¬man(x3)∨¬ruler(y)∨¬try(x3,y)∨¬L(x3,y)', level: 0 },
            { id: 'ng', text: '¬H(M, C)  (¬Goal)', level: 0, active: true, isNegGoal: true }
          ],
          links: []
        },
        row1Chips: [{ label: 'Skolemization (αν υπάρχει ∃)', cls: 'front' }, { label: '¬Goal: ¬hate(Marcus,Caesar)', cls: 'active' }],
        row2Chips: [{ label: 'Διαφορετικές μεταβλητές ανά ρήτρα', cls: 'done' }]
      },
      {
        phase: '3. Unification (MGU) & Resolution',
        line: 2,
        text: 'Ενοποίηση (Unification) του ¬H(M, C) με τη ρήτρα (5) ¬R(x2) ∨ L(x2,C) ∨ H(x2,C) με Most General Unifier θ = {x2 / Marcus}. Παράγεται ¬R(M) ∨ L(M, C).',
        data: {
          clauses: [
            { id: 'ng', text: '¬H(M, C)', level: 0, used: true },
            { id: 'c5', text: '¬R(x2) ∨ L(x2,C) ∨ H(x2,C)', level: 0, used: true },
            { id: 'r1', text: '¬R(M) ∨ L(M, C)  [θ={x2/M}]', level: 1, active: true },
            { id: 'c3', text: '¬P(x1) ∨ R(x1)', level: 1 },
            { id: 'c2', text: 'P(M)', level: 1 }
          ],
          links: [['ng', 'r1'], ['c5', 'r1']]
        },
        row1Chips: [{ label: 'MGU θ = {x2 / Marcus}', cls: 'active' }, { label: 'Subst: ¬R(M) ∨ L(M,C)', cls: 'done' }],
        row2Chips: [{ label: 'Unification ταυτίζει λεκτικά με μεταβλητές', cls: 'done' }]
      },
      {
        phase: '4. Αλυσιδωτή Ενοποίηση & Απόδειξη □',
        line: 3,
        text: 'Με θ={x1/M} εξάγεται ¬P(M)∨L(M,C), με P(M) → L(M,C). Τέλος, με την (6) θ={x3/M, y/C} και τα man(M), ruler(C), try(M,C) προκύπτει ¬L(M,C) και άρα □ (Contradiction)!',
        data: {
          clauses: [
            { id: 'r1', text: '¬R(M) ∨ L(M, C)', level: 0, used: true },
            { id: 'r2', text: 'L(M, C)', level: 1, used: true },
            { id: 'r3', text: '¬L(M, C)  [θ={x3/M,y/C}]', level: 1, used: true },
            { id: 'box', text: '□  ⇒  hate(Marcus, Caesar) = True', level: 2, active: true, isBox: true }
          ],
          links: [['r1', 'r2'], ['r2', 'box'], ['r3', 'box']]
        },
        row1Chips: [{ label: 'L(M,C) ∧ ¬L(M,C) → □', cls: 'done' }],
        row2Chips: [{ label: 'Αποδείχθηκε: hate(Marcus, Caesar)', cls: 'done' }]
      }
    ]);
  }

  /**
   * Lecture 11: Forward Chaining, Backward Chaining & Non-Monotonic Reasoning
   */
  function getLecture11(mode) {
    if (mode === 'nonmonotonic') {
      return buildConceptFrames('nonMonotonic', [
        {
          phase: '1. Κλασική Μονότονη vs Μη-Μονότονη Λογική',
          line: 0,
          text: 'Στην κλασική (Μονότονη) λογική: S ⊆ S\' ⇒ F(S) ⊆ F(S\'). Η προσθήκη νέων αξιωμάτων δεν ακυρώνει ποτέ παλιά συμπεράσματα. Στον πραγματικό κόσμο όμως χρειαζόμαστε Default Logic (αναθεώρηση πεποιθήσεων).',
          data: {
            facts: ['bird(Tweety)'],
            defaultRule: 'bird(x) : M flies(x) / flies(x)',
            beliefs: [
              { label: 'bird(Tweety)', status: 'IN' },
              { label: 'flies(Tweety)', status: 'IN', reason: 'Default assumption (συνεπές)' }
            ]
          },
          row1Label: 'Τρέχουσες Πεποιθήσεις (TMS)',
          row1Chips: [{ label: 'bird(Tweety) [IN]', cls: 'done' }, { label: 'flies(Tweety) [IN]', cls: 'active' }],
          row2Chips: [{ label: 'Εύλογη υπόθεση: Τα πουλιά πετούν', cls: 'front' }]
        },
        {
          phase: '2. Άφιξη Εξαίρεσης (Exception)',
          line: 1,
          text: 'Εισάγεται νέο γεγονός: penguin(Tweety), μαζί με τον κανόνα ∀x penguin(x) → ¬flies(x). Η τρέχουσα παραδοχή flies(Tweety) έρχεται σε σύγκρουση!',
          data: {
            facts: ['bird(Tweety)', 'penguin(Tweety)'],
            defaultRule: 'penguin(x) → ¬flies(x)  [Priority!]',
            beliefs: [
              { label: 'bird(Tweety)', status: 'IN' },
              { label: 'penguin(Tweety)', status: 'IN' },
              { label: 'flies(Tweety)', status: 'CONFLICT', reason: 'Αντίφαση με penguin(Tweety)' }
            ]
          },
          row1Chips: [{ label: 'penguin(Tweety) [NEW]', cls: 'active' }, { label: 'Σύγκρουση στο flies(Tweety)', cls: 'pruned' }],
          row2Chips: [{ label: 'Η μονότονη λογική θα κατέρρεε (αντίφαση)', cls: 'pruned' }]
        },
        {
          phase: '3. Ανάκληση Πεποίθησης (Belief Revision / TMS)',
          line: 2,
          text: 'Το Truth Maintenance System (TMS) ανακαλεί το flies(Tweety) σε [OUT] και υιοθετεί το ¬flies(Tweety) [IN], χωρίς να διαγράψει το γενικό default rule για άλλα πουλιά.',
          data: {
            facts: ['bird(Tweety)', 'penguin(Tweety)'],
            defaultRule: 'TMS Justification Check',
            beliefs: [
              { label: 'bird(Tweety)', status: 'IN' },
              { label: 'penguin(Tweety)', status: 'IN' },
              { label: 'flies(Tweety)', status: 'OUT', reason: 'Ανεκλήθη λόγω εξαίρεσης' },
              { label: '¬flies(Tweety)', status: 'IN', reason: 'Απόδειξη από penguin(Tweety)' }
            ]
          },
          row1Chips: [{ label: 'flies(Tweety) [OUT]', cls: 'pruned' }, { label: '¬flies(Tweety) [IN]', cls: 'done' }],
          row2Chips: [{ label: 'Μη-Μονότονη αναθεώρηση ολοκληρώθηκε', cls: 'done' }]
        }
      ]);
    }

    var isBackward = mode === 'backward';
    if (isBackward) {
      return buildConceptFrames('chainingGraph', [
        {
          phase: 'Backward Chaining (Goal-Driven)',
          line: 0,
          text: 'Ανάστροφη αλυσίδα: Ξεκινάμε από τον στόχο Q (π.χ. open_valve(zone1)) και ψάχνουμε κανόνες Horn με κεφαλή το Q.',
          data: {
            direction: 'backward',
            activeNodes: ['Q'],
            knownNodes: ['A', 'B', 'C'],
            goalNode: 'Q'
          },
          row1Label: 'Στοίβα Υποστόχων (Subgoals)',
          row1Chips: [{ label: 'Goal: Q', cls: 'active' }],
          row2Label: 'Γνωστά Γεγονότα (Facts)',
          row2Chips: [{ label: 'A', cls: 'done' }, { label: 'B', cls: 'done' }, { label: 'C', cls: 'done' }]
        },
        {
          phase: 'Backward Chaining · Βήμα 1',
          line: 1,
          text: 'Κανόνας (P ∧ C → Q): Για να αποδειχθεί ο Q, πρέπει να αποδειχθούν οι υποστόχοι P και C (AND-branch).',
          data: {
            direction: 'backward',
            activeNodes: ['P', 'C'],
            activeEdges: ['P>Q', 'C>Q'],
            knownNodes: ['A', 'B', 'C'],
            goalNode: 'Q'
          },
          row1Chips: [{ label: 'Subgoal 1: P', cls: 'active' }, { label: 'Subgoal 2: C', cls: 'front' }],
          row2Chips: [{ label: 'C είναι ήδη Fact (True)!', cls: 'done' }]
        },
        {
          phase: 'Backward Chaining · Βήμα 2',
          line: 2,
          text: 'Ανάπτυξη υποστόχου P μέσω κανόνα (A ∧ B → P): Τίθενται οι νέοι υποστόχοι A και B. Και οι δύο βρίσκονται στα γνωστά γεγονότα (Facts)!',
          data: {
            direction: 'backward',
            activeNodes: ['A', 'B'],
            activeEdges: ['A>P', 'B>P'],
            knownNodes: ['A', 'B', 'C', 'P'],
            goalNode: 'Q'
          },
          row1Chips: [{ label: 'A = Fact (True)', cls: 'done' }, { label: 'B = Fact (True)', cls: 'done' }],
          row2Chips: [{ label: 'Αποδείχθηκε το P!', cls: 'done' }]
        },
        {
          phase: 'Backward Chaining · Επιτυχία',
          line: 3,
          text: 'Εφόσον P=True και C=True, αποδεικνύεται ο στόχος Q=True! Πλεονέκτημα: εξερευνά μόνο ό,τι σχετίζεται με τον στόχο (όπως η Prolog).',
          data: {
            direction: 'backward',
            activeNodes: ['Q'],
            activeEdges: ['A>P', 'B>P', 'P>Q', 'C>Q'],
            knownNodes: ['A', 'B', 'C', 'P', 'Q'],
            goalNode: 'Q'
          },
          row1Chips: [{ label: 'Q = PROVED', cls: 'done' }],
          row2Chips: [{ label: 'Κατευθυνόμενο από στόχο (Goal-driven)', cls: 'done' }]
        }
      ]);
    }

    // Forward Chaining
    return buildConceptFrames('chainingGraph', [
      {
        phase: 'Forward Chaining (Data-Driven)',
        line: 0,
        text: 'Εμπρόσθια αλυσίδα: Ξεκινάμε από τα γνωστά γεγονότα (Facts: A, B, C) και πυροδοτούμε κανόνες Horn των οποίων όλες οι προϋποθέσεις ισχύουν.',
        data: {
          direction: 'forward',
          activeNodes: ['A', 'B', 'C'],
          knownNodes: ['A', 'B', 'C'],
          goalNode: 'Q'
        },
        row1Label: 'Γνωστά Γεγονότα (Working Memory)',
        row1Chips: [{ label: 'A', cls: 'done' }, { label: 'B', cls: 'done' }, { label: 'C', cls: 'done' }],
        row2Label: 'Στόχος (Query)',
        row2Chips: [{ label: 'Q', cls: 'front' }]
      },
      {
        phase: 'Forward Chaining · Βήμα 1',
        line: 1,
        text: 'Πυροδότηση κανόνα (A ∧ B → P): Οι προϋποθέσεις A και B ισχύουν, άρα παράγεται το νέο γεγονός P και προστίθεται στη βάση.',
        data: {
          direction: 'forward',
          activeNodes: ['P'],
          activeEdges: ['A>P', 'B>P'],
          knownNodes: ['A', 'B', 'C', 'P'],
          goalNode: 'Q'
        },
        row1Chips: [{ label: 'A', cls: 'done' }, { label: 'B', cls: 'done' }, { label: 'C', cls: 'done' }, { label: 'P (NEW)', cls: 'active' }],
        row2Chips: [{ label: 'Rule Fired: A ∧ B → P', cls: 'done' }]
      },
      {
        phase: 'Forward Chaining · Βήμα 2 (Στόχος Q)',
        line: 2,
        text: 'Πυροδότηση κανόνα (P ∧ C → Q): Τώρα τόσο το P όσο και το C είναι γνωστά! Παράγεται ο στόχος Q. Χρόνος εκτέλεσης: O(n) για προτασιακές Horn ρήτρες.',
        data: {
          direction: 'forward',
          activeNodes: ['Q'],
          activeEdges: ['A>P', 'B>P', 'P>Q', 'C>Q'],
          knownNodes: ['A', 'B', 'C', 'P', 'Q'],
          goalNode: 'Q'
        },
        row1Chips: [{ label: 'A, B, C, P, Q', cls: 'done' }],
        row2Chips: [{ label: 'Q = PROVED (Data-driven)', cls: 'done' }]
      }
    ]);
  }

  /**
   * Lecture 12: Semantic Networks, Frames & Rule-Based Expert Systems
   */
  function getLecture12(mode) {
    if (mode === 'expert') {
      return buildConceptFrames('expertSystem', [
        {
          phase: 'Αρχιτεκτονική Expert System',
          line: 0,
          text: 'Ένα Σύστημα Κανόνων (Rule-Based Expert System, π.χ. MYCIN, CLIPS) διαχωρίζει ρητά τη Γνώση (Knowledge Base + Working Memory) από τον Μηχανισμό Ελέγχου (Inference Engine).',
          data: { stage: 'overview' },
          row1Label: 'Δομικά Στοιχεία',
          row1Chips: [{ label: 'Knowledge Base (IF-THEN)', cls: 'front' }, { label: 'Working Memory (Facts)', cls: 'front' }, { label: 'Inference Engine', cls: 'active' }],
          row2Chips: [{ label: 'Explanation Facility + User Interface', cls: 'done' }]
        },
        {
          phase: 'Κύκλος 1 · Match (Pattern Matching)',
          line: 1,
          text: 'Match: Η Inference Engine ελέγχει ποιοι κανόνες IF <συνθήκες> ικανοποιούνται από τα τρέχοντα γεγονότα της Working Memory και σχηματίζει το Conflict Set.',
          data: { stage: 'match' },
          row1Chips: [{ label: 'Facts → Rule Conditions', cls: 'active' }, { label: 'Conflict Set = {R2, R5}', cls: 'front' }],
          row2Chips: [{ label: 'Αλγόριθμος Rete επιταχύνει το Match', cls: 'done' }]
        },
        {
          phase: 'Κύκλος 2 · Conflict Resolution',
          line: 2,
          text: 'Conflict Resolution: Όταν ενεργοποιούνται πολλοί κανόνες, επιλέγεται ένας βάσει στρατηγικής (Specificity — πιο εξειδικευμένος κανόνας, Recency — νεότερο γεγονός, ή Salience/Προτεραιότητα).',
          data: { stage: 'resolve' },
          row1Chips: [{ label: 'Specificity', cls: 'active' }, { label: 'Recency', cls: 'front' }, { label: 'Salience', cls: 'front' }],
          row2Chips: [{ label: 'Επιλέχθηκε ο κανόνας R5', cls: 'done' }]
        },
        {
          phase: 'Κύκλος 3 · Act (Fire Rule)',
          line: 3,
          text: 'Act: Εκτελείται το THEN μέρος του κανόνα — προσθέτει/τροποποιεί γεγονότα στη Working Memory (ή εκτελεί ενέργεια) και ο κύκλος επαναλαμβάνεται μέχρι τον στόχο ή κενό Conflict Set.',
          data: { stage: 'act' },
          row1Chips: [{ label: 'Working Memory Updated', cls: 'done' }, { label: 'Explanation Trace Ready', cls: 'active' }],
          row2Chips: [{ label: 'Απαντά στο "Γιατί;" & "Πώς;"', cls: 'done' }]
        }
      ]);
    }

    // Semantic Network + Frame inheritance
    return buildConceptFrames('semanticNet', [
      {
        phase: 'Σημασιολογικό Δίκτυο (Semantic Network)',
        line: 0,
        text: 'Δομημένη αναπαράσταση με κόμβους (έννοιες/στιγμιότυπα) και δεσμούς: AKO (A Kind Of, κλάση→κλάση με νέες ιδιότητες), ISA (κλάση→κλάση χωρίς νέες ιδιότητες), INSTANCE_OF (στιγμιότυπο→κλάση).',
        data: { focus: 'hierarchy', query: null },
        row1Label: 'Ιεραρχικοί Δεσμοί',
        row1Chips: [{ label: 'AKO (Class→Class)', cls: 'front' }, { label: 'ISA (Strict Subclass)', cls: 'front' }, { label: 'INSTANCE_OF (Obj→Class)', cls: 'active' }],
        row2Chips: [{ label: 'Αποφεύγει επανάληψη ιδιοτήτων', cls: 'done' }]
      },
      {
        phase: 'Κληρονομικότητα & Default Values',
        line: 1,
        text: 'Ερώτημα find(Tweety, κίνηση): Το στιγμιότυπο Tweety δεν αποθηκεύει τοπικά την κίνηση. Ανεβαίνει τον δεσμό INSTANCE_OF → Καναρίνι → ISA → Πτηνό και κληρονομεί DEFAULT: πετάει.',
        data: { focus: 'canary', query: 'Tweety -> Καναρίνι -> Πτηνό: πετάει (DEFAULT)' },
        row1Chips: [{ label: 'Tweety INSTANCE_OF Καναρίνι', cls: 'done' }, { label: 'Καναρίνι ISA Πτηνό', cls: 'done' }],
        row2Chips: [{ label: 'Κληρονομημένη τιμή: πετάει', cls: 'done' }]
      },
      {
        phase: 'Παράκαμψη Εξαίρεσης (Override)',
        line: 2,
        text: 'Ερώτημα find(Πιγκουίνος, κίνηση): Ο Πιγκουίνος (ISA Πτηνό) έχει τοπική εξαίρεση κίνηση: δεν πετάει. Η συνάρτηση find() σταματά στον πλησιέστερο κόμβο και υπερισχύει του DEFAULT!',
        data: { focus: 'penguin', query: 'Πιγκουίνος: δεν πετάει (Local Override)' },
        row1Chips: [{ label: 'Local Slot > Inherited Default', cls: 'active' }],
        row2Chips: [{ label: 'Frames: Όλα τα slots σε μία δομή + Daemons (IF-NEEDED)', cls: 'done' }]
      }
    ]);
  }

  AILab.LogicEngine = {
    getLecture01: getLecture01,
    getLecture02: getLecture02,
    getLecture03: getLecture03,
    getLecture08: getLecture08,
    getLecture09: getLecture09,
    getLecture10: getLecture10,
    getLecture11: getLecture11,
    getLecture12: getLecture12
  };
})(window);
