(function (global) {
  'use strict';

  var AILab = global.AILab = global.AILab || {};

  // Prebuilt graph for Lecture 04 (Blind Search)
  var blindGraph = {
    width: 960,
    height: 370,
    undirected: false,
    nodes: [
      { id: 'S', label: 'S', x: 480, y: 55 },
      { id: 'A', label: 'A', x: 250, y: 150 },
      { id: 'B', label: 'B', x: 710, y: 150 },
      { id: 'C', label: 'C', x: 140, y: 260 },
      { id: 'D', label: 'D', x: 360, y: 260 },
      { id: 'E', label: 'E', x: 600, y: 260 },
      { id: 'F', label: 'F', x: 820, y: 260 },
      { id: 'G', label: 'G*', x: 600, y: 335, isGoal: true }
    ],
    edges: [
      { from: 'S', to: 'A' },
      { from: 'S', to: 'B' },
      { from: 'A', to: 'C' },
      { from: 'A', to: 'D' },
      { from: 'B', to: 'E' },
      { from: 'B', to: 'F' },
      { from: 'E', to: 'G' },
      { from: 'C', to: 'S', curve: -55, label: 'cycle' }
    ]
  };

  // Prebuilt graph for Lecture 05 (Heuristic Search)
  var heuristicGraph = {
    width: 960,
    height: 370,
    undirected: false,
    nodes: [
      { id: 'S', label: 'S', h: 6, x: 100, y: 190 },
      { id: 'A', label: 'A', h: 2, x: 340, y: 95 },
      { id: 'B', label: 'B', h: 5, x: 340, y: 285 },
      { id: 'C', label: 'C', h: 1, x: 610, y: 95 },
      { id: 'D', label: 'D', h: 2, x: 610, y: 285 },
      { id: 'G', label: 'G*', h: 0, x: 850, y: 190, isGoal: true }
    ],
    edges: [
      { from: 'S', to: 'A', cost: 2 },
      { from: 'S', to: 'B', cost: 2 },
      { from: 'A', to: 'C', cost: 3 },
      { from: 'C', to: 'G', cost: 10 },
      { from: 'B', to: 'D', cost: 2 },
      { from: 'D', to: 'G', cost: 3 }
    ]
  };

  // Prebuilt game tree for Lecture 06 (Adversarial Search)
  var demoGameTree = {
    width: 960,
    height: 380,
    root: 'A',
    levelLabels: [
      { y: 55, text: 'MAX' },
      { y: 175, text: 'MIN' },
      { y: 310, text: 'LEAVES' }
    ],
    nodes: [
      { id: 'A', label: 'A', type: 'max', x: 480, y: 55, children: ['B', 'C', 'D'], edgeLabels: ['b1', 'b2', 'b3'] },
      { id: 'B', label: 'B', type: 'min', x: 200, y: 175, children: ['L1', 'L2', 'L3'] },
      { id: 'C', label: 'C', type: 'min', x: 480, y: 175, children: ['L4', 'L5', 'L6'] },
      { id: 'D', label: 'D', type: 'min', x: 760, y: 175, children: ['L7', 'L8', 'L9'] },
      { id: 'L1', label: 'L1', type: 'leaf', value: 3, x: 110, y: 310 },
      { id: 'L2', label: 'L2', type: 'leaf', value: 12, x: 200, y: 310 },
      { id: 'L3', label: 'L3', type: 'leaf', value: 8, x: 290, y: 310 },
      { id: 'L4', label: 'L4', type: 'leaf', value: 2, x: 390, y: 310 },
      { id: 'L5', label: 'L5', type: 'leaf', value: 4, x: 480, y: 310 },
      { id: 'L6', label: 'L6', type: 'leaf', value: 6, x: 570, y: 310 },
      { id: 'L7', label: 'L7', type: 'leaf', value: 14, x: 670, y: 310 },
      { id: 'L8', label: 'L8', type: 'leaf', value: 5, x: 760, y: 310 },
      { id: 'L9', label: 'L9', type: 'leaf', value: 2, x: 850, y: 310 }
    ]
  };

  // Prebuilt Australia Map CSP
  var australiaCsp = {
    width: 900,
    height: 360,
    vars: [
      { id: 'WA', label: 'WA', domain: ['R', 'G', 'B'], x: 150, y: 185 },
      { id: 'NT', label: 'NT', domain: ['R', 'G', 'B'], x: 330, y: 95 },
      { id: 'SA', label: 'SA', domain: ['R', 'G', 'B'], x: 390, y: 230 },
      { id: 'Q', label: 'Q', domain: ['R', 'G', 'B'], x: 580, y: 105 },
      { id: 'NSW', label: 'NSW', domain: ['R', 'G', 'B'], x: 640, y: 225 },
      { id: 'V', label: 'V', domain: ['R', 'G', 'B'], x: 560, y: 310 }
    ],
    constraints: [
      { a: 'WA', b: 'NT', label: '≠' },
      { a: 'WA', b: 'SA', label: '≠' },
      { a: 'NT', b: 'SA', label: '≠' },
      { a: 'NT', b: 'Q', label: '≠' },
      { a: 'SA', b: 'Q', label: '≠' },
      { a: 'SA', b: 'NSW', label: '≠' },
      { a: 'SA', b: 'V', label: '≠' },
      { a: 'Q', b: 'NSW', label: '≠' },
      { a: 'NSW', b: 'V', label: '≠' }
    ],
    btScript: [
      {
        active: ['SA'],
        tag: 'Degree / MRV Heuristic',
        text: 'Αρχικά όλες οι περιοχές έχουν πεδίο {R,G,B}. Η SA έχει 5 γείτονες (μέγιστο Degree), οπότε επιλέγεται πρώτη και ανατίθεται WA = R, NT = G για επίδειξη.',
        assign: { varId: 'WA', val: 'R' },
        prune: { NT: ['G', 'B'], SA: ['G', 'B'] },
        line: 1
      },
      {
        active: ['NT', 'SA'],
        arc: 'NT>SA',
        tag: 'Forward Checking',
        text: 'Ανάθεση NT = G. Το Forward Checking διαγράφει το G από τους γείτονες της NT: SA → {B}, Q → {R, B}.',
        assign: { varId: 'NT', val: 'G' },
        prune: { SA: ['B'], Q: ['R', 'B'] },
        line: 2
      },
      {
        active: ['SA'],
        tag: 'MRV επιλέγει SA (|D|=1)',
        text: 'Η MRV (Minimum Remaining Values) επιλέγει την SA επειδή έχει μόνο 1 διαθέσιμη τιμή {B} (fail-fast). Ανατίθεται SA = B.',
        assign: { varId: 'SA', val: 'B' },
        prune: { Q: ['R'], NSW: ['R', 'G'], V: ['R', 'G'] },
        line: 3
      },
      {
        active: ['Q'],
        tag: 'Μοναδική τιμή Q = R',
        text: 'Αφού SA = B και NT = G, το πεδίο της Q περιορίστηκε σε {R}. Ανατίθεται Q = R, διαγράφοντας R από την NSW → {G}.',
        assign: { varId: 'Q', val: 'R' },
        prune: { NSW: ['G'] },
        line: 4
      },
      {
        active: ['NSW', 'V'],
        tag: 'Ολοκλήρωση χωρίς Backtrack!',
        text: 'Ανατίθεται NSW = G, που περιορίζει την V σε {R} (V = R). Ο χάρτης λύθηκε αμέσως χάρη σε MRV + Forward Checking!',
        assign: { varId: 'NSW', val: 'G' },
        prune: { V: ['R'] },
        line: 5
      }
    ]
  };

  // Prebuilt AC-3 CSP for Lecture 07
  var demoAc3Csp = {
    width: 860,
    height: 340,
    vars: [
      { id: 'X', label: 'X', domain: [1, 2, 3], x: 200, y: 170 },
      { id: 'Y', label: 'Y', domain: [1, 2, 3], x: 460, y: 95 },
      { id: 'Z', label: 'Z', domain: [1, 2, 3], x: 700, y: 170 }
    ],
    constraints: [
      { a: 'X', b: 'Y', label: 'X < Y', fn: function (x, y) { return x < y; } },
      { a: 'Y', b: 'Z', label: 'Y < Z', fn: function (y, z) { return y < z; } }
    ],
    initialQueue: [['X', 'Y'], ['Y', 'Z'], ['Y', 'X'], ['Z', 'Y']]
  };

  var sprints = [
    { id: 's1', title: 'Sprint 1 · Θεμέλια AI', time: '~22–33 min', lectures: ['01', '02'] },
    { id: 's2', title: 'Sprint 2 · Αναζήτηση', time: '~33–50 min', lectures: ['03', '04', '05'] },
    { id: 's3', title: 'Sprint 3 · Παίγνια & CSP', time: '~18–27 min', lectures: ['06', '07'] },
    { id: 's4', title: 'Sprint 4 · Λογική & Γνώση', time: '~40–60 min', lectures: ['08', '09', '10', '11', '12'] }
  ];

  var lectures = {
    '01': {
      num: '01',
      isTheory: true,
      sprint: 'Sprint 1 · Θεμέλια AI',
      short: 'Εισαγωγή στην AI',
      subShort: '4 Προσεγγίσεις & Turing Test',
      title: '01 · Τι είναι AI: Οι 4 Προσεγγίσεις & το Turing Test',
      subtitle: 'Ο πίνακας Russell & Norvig (Thinking/Acting × Humanly/Rationally) και το Imitation Game του Alan Turing.',
      modes: [
        { id: 'quadrant', label: '4 Προσεγγίσεις (2×2)' },
        { id: 'turing', label: 'Turing Test (Imitation Game)' }
      ],
      legend: [
        { color: '#2e7bff', label: 'Κυρίαρχη προσέγγιση' },
        { color: '#3dd6a5', label: 'Human / Capability' }
      ],
      code: [
        '1. Thinking Humanly -> Cognitive Modeling',
        '2. Thinking Rationally -> Laws of Thought',
        '3. Acting Humanly -> Turing Test (4 skills)',
        '4. Acting Rationally -> Rational Agent (PEAS)'
      ],
      theoryCards: [
        { tag: '1. Thinking Humanly', title: 'Cognitive Modeling', body: 'Μοντελοποίηση του ανθρώπινου εγκεφάλου μέσω ενδοσκόπησης, πειραμάτων γνωστικής ψυχολογίας και νευροεπιστήμης (π.χ. GPS).' },
        { tag: '2. Thinking Rationally', title: 'Laws of Thought', body: 'Αλάνθαστοι λογικοί συλλογισμοί (Aristotle, FOL). Περιορισμός: η αβεβαιότητα και το υπολογιστικό κόστος δυσκολεύουν την τυποποίηση.' },
        { tag: '3. Acting Humanly', title: 'Turing Test (1950)', body: 'Ανθρώπινη συμπεριφορά μέσω κειμένου (NLP, Knowledge Representation, Reasoning, Machine Learning). Total Turing Test προσθέτει Vision & Robotics.' },
        { tag: '4. Acting Rationally', title: 'Rational Agent (Κυρίαρχο)', body: 'Επιλογή της ενέργειας που μεγιστοποιεί το αναμενόμενο Performance Measure δεδομένων των Percepts & γνώσης (PEAS).' }
      ],
      note: 'Κυρίαρχο παράδειγμα στη σύγχρονη AI είναι ο Rational Agent (Acting Rationally): επιλέγει την ενέργεια που μεγιστοποιεί το Performance Measure, χωρίς να περιορίζεται μόνο σε ανθρώπινη μίμηση ή άκαμπτη τυπική λογική.',
      cost: 'PEAS: Performance · Environment · Actuators · Sensors',
      takeaways: [
        '4 ικανότητες για Turing Test: NLP, Knowledge Representation, Automated Reasoning, Machine Learning.',
        'Chinese Room (Searle): η συντακτική μίμηση (Acting Humanly) δεν εγγυάται κατανόηση.',
        'Rationality ≠ Omniscience: Ορθολογικότητα με βάση τα διαθέσιμα Percepts, όχι παντογνωσία.'
      ],
      buildFrames: function (mode) {
        var fr = AILab.LogicEngine.getLecture01(mode);
        return [fr[fr.length - 1]];
      }
    },
    '02': {
      num: '02',
      isTheory: true,
      sprint: 'Sprint 1 · Θεμέλια AI',
      short: 'Ιστορία & Παραδείγματα',
      subShort: 'AI Winters & Symbolic vs Neural',
      title: '02 · Ιστορία της AI, Χειμώνες & Symbolic vs Connectionist',
      subtitle: 'Από το Dartmouth (1956) στους δύο AI Winters, τα Expert Systems και τη σύγχρονη Neuro-Symbolic σύνθεση.',
      modes: [
        { id: 'timeline', label: 'Ιστορική Γραμμή (1956–Σήμερα)' },
        { id: 'paradigms', label: 'Symbolic (GOFAI) vs Neural' }
      ],
      legend: [
        { color: '#2e7bff', label: 'Ορόσημο / Symbolic' },
        { color: '#3dd6a5', label: 'Neural / Σύγχρονη AI' },
        { color: '#f87171', label: 'AI Winter / Περιορισμός' }
      ],
      code: [
        '1956: Dartmouth Conference (LISP, GPS)',
        '1974: 1st AI Winter (Explosion, XOR)',
        '1980: Expert Systems (MYCIN, Rules)',
        '1987: 2nd AI Winter (LISP Machines)',
        '2012+: Deep Learning & Neuro-Symbolic'
      ],
      theoryCards: [
        { tag: '1956 · Dartmouth', title: 'Γέννηση & Πρώιμη Αισιοδοξία', body: 'McCarthy, Minsky, Shannon, Rochester καθιερώνουν τον όρο AI. Εμφάνιση της LISP (1958) και των πρώτων συμβολικών λυτών (Logic Theorist, GPS).' },
        { tag: '1974 & 1987', title: 'Οι Δύο AI Winters', body: '1ος Χειμώνας: Συνδυαστική έκρηξη, έκθεση Lighthill και όρια των Perceptrons (πρόβλημα XOR). 2ος Χειμώνας: Κατάρρευση LISP Machines & Knowledge Bottleneck.' },
        { tag: 'Symbolic (GOFAI)', title: 'Κανόνες & Λογική (LISP/Prolog)', body: 'Ρητά σύμβολα, υψηλή ερμηνευσιμότητα (Explainability), ιδανικό για αναζήτηση/λογική, αλλά εύθραυστο (brittle) σε θορυβώδη δεδομένα.' },
        { tag: 'Connectionist (Neural)', title: 'Δεδομένα & Νευρωνικά', body: 'Κατανεμημένα βάρη, αντοχή στον θόρυβο και μάθηση προτύπων (Deep Learning), αλλά λειτουργεί ως Black Box. Σήμερα συνδυάζονται σε Neuro-Symbolic AI.' }
      ],
      note: 'Οι δύο AI Winters προκλήθηκαν από υπερβολικές υποσχέσεις απέναντι σε εκθετική συνδυαστική έκρηξη, υπολογιστικούς περιορισμούς (XOR στο perceptron) και το Knowledge Acquisition Bottleneck των Expert Systems.',
      cost: 'GOFAI (Explainable) vs Connectionism (Data-driven)',
      takeaways: [
        'Symbolic AI: Ρητοί κανόνες (LISP/Prolog), υψηλή ερμηνευσιμότητα, ευθραυστότητα.',
        'Connectionism: Νευρωνικά δίκτυα με βάρη, αντοχή στον θόρυβο, "Black Box".',
        'Neuro-Symbolic AI: Συνδυάζει αντίληψη (Neural) με σχεδιασμό/αναζήτηση (Symbolic).'
      ],
      buildFrames: function (mode) {
        var fr = AILab.LogicEngine.getLecture02(mode);
        return [fr[fr.length - 1]];
      }
    },
    '03': {
      num: '03',
      sprint: 'Sprint 2 · Αναζήτηση',
      short: 'Χώρος Καταστάσεων',
      subShort: '5 Συνιστώσες & 8-Puzzle / Λαμπτήρες',
      title: '03 · Επίλυση Προβλημάτων & Χώρος Καταστάσεων',
      subtitle: 'Τυπική διατύπωση P = (I, G, T, S, Cost), αφαίρεση (Abstraction) και αποφυγή επαναλαμβανόμενων καταστάσεων.',
      modes: [
        { id: 'lamps', label: 'Γράφος 8 Καταστάσεων (Λαμπτήρες)' },
        { id: 'puzzle', label: 'Δέντρο 8-Puzzle & Κύκλοι' }
      ],
      legend: [
        { color: '#ffb84d', label: 'Active / Τρέχουσα' },
        { color: '#a78bfa', label: 'Frontier' },
        { color: '#3dd6a5', label: 'Visited' },
        { color: '#38bdf8', label: 'Goal / Optimal Path' }
      ],
      code: [
        '1. Initial State (I): Αρχική κατάσταση',
        '2. Actions & Transition Model (T): Διάδοχοι',
        '3. Repeated State Check: Closed Set',
        '4. Goal Test (G): Έλεγχος στόχου',
        '5. Path Cost (Cost): Άθροισμα ακμών'
      ],
      note: 'Ένα πρόβλημα αναζήτησης ορίζεται αυστηρά από τις 5 συνιστώσες του. Σε γράφους με αντιστρέψιμους τελεστές, το δέντρο αναζήτησης επαναλαμβάνει τις ίδιες καταστάσεις — γι\' αυτό το Graph Search κρατά Closed Set.',
      cost: '8-Puzzle: 9!/2 = 181.440 καταστάσεις · b ≈ 3',
      takeaways: [
        'State Space ≠ Search Tree: Ο γράφος καταστάσεων έχει κάθε κατάσταση 1 φορά· το δέντρο την επαναλαμβάνει ανά διαδρομή.',
        'Συνδυαστική έκρηξη: Μέγεθος δέντρου O(b^d) αν αγνοούνται οι κύκλοι.'
      ],
      buildFrames: function (mode) { return AILab.LogicEngine.getLecture03(mode); }
    },
    '04': {
      num: '04',
      sprint: 'Sprint 2 · Αναζήτηση',
      short: 'Τυφλή Αναζήτηση',
      subShort: 'BFS, DFS, IDDFS & Bidirectional',
      title: '04 · Αλγόριθμοι Τυφλής Αναζήτησης (Uninformed Search)',
      subtitle: 'Έτοιμος κατευθυνόμενος γράφος με κύκλο C→S. Συγκρίνετε Queue (BFS), Stack (DFS), IDDFS και Bidirectional Search.',
      modes: [
        { id: 'bfs', label: 'BFS (Queue FIFO)' },
        { id: 'dfs', label: 'DFS (Stack LIFO)' },
        { id: 'iddfs', label: 'IDDFS (Iterative Deepening)' },
        { id: 'bidirectional', label: 'Bidirectional Search' }
      ],
      legend: [
        { color: '#ffb84d', label: 'Active (A)' },
        { color: '#a78bfa', label: 'Frontier (F)' },
        { color: '#3dd6a5', label: 'Visited (V)' },
        { color: '#38bdf8', label: 'Goal / Path (G)' }
      ],
      code: [
        '0. Αρχικοποίηση Frontier = [Start]',
        '1. Αν Frontier = ∅ -> Αποτυχία',
        '2. Εξαγωγή κόμβου (FIFO / LIFO)',
        '3. Αν Goal(node) -> Επιστροφή διαδρομής',
        '4. Επέκταση διαδόχων & προσθήκη στο Frontier',
        '5. (IDDFS) Cutoff στο όριο d · αύξηση d++'
      ],
      note: 'Ο IDDFS συνδυάζει τη βελτιστότητα/πληρότητα του BFS (για ομοιόμορφο κόστος) με τη γραμμική μνήμη O(bd) του DFS! Η επανάληψη των ρηχών επιπέδων προσθέτει αμελητέο overhead (~11% για b=10).',
      cost: 'BFS: O(b^d) χρόνος & μνήμη | IDDFS: O(b^d) χρόνος, O(bd) μνήμη',
      takeaways: [
        'BFS: Πλήρης & Βέλτιστος (σε σταθερό κόστος), αλλά εκθετική μνήμη O(b^d).',
        'DFS: Γραμμική μνήμη O(bm), αλλά μη-βέλτιστος και μη-πλήρης σε κύκλους/άπειρο βάθος.',
        'Bidirectional: Μειώνει τον χρόνο σε O(b^(d/2)).'
      ],
      buildFrames: function (mode) { return AILab.SearchEngine.runBlindSearch(blindGraph, 'S', ['G'], mode, { useVisited: mode !== 'iddfs' }); }
    },
    '05': {
      num: '05',
      sprint: 'Sprint 2 · Αναζήτηση',
      short: 'Ευρετική Αναζήτηση',
      subShort: 'Greedy Best-First, Hill Climbing & A*',
      title: '05 · Ευρετική Αναζήτηση: Greedy Best-First, Hill Climbing & A*',
      subtitle: 'Δείτε πώς το h(A)=2, h(C)=1 παραπλανά τον Greedy Best-First σε κόστος 15, ενώ ο A* (f=g+h) βρίσκει το βέλτιστο κόστος 7.',
      modes: [
        { id: 'astar', label: 'A* Search (f = g + h)' },
        { id: 'gbfs', label: 'Greedy Best-First (f = h)' },
        { id: 'hillClimbing', label: 'Hill Climbing' }
      ],
      legend: [
        { color: '#ffb84d', label: 'Active (A)' },
        { color: '#a78bfa', label: 'Frontier (F)' },
        { color: '#3dd6a5', label: 'Closed (V)' },
        { color: '#38bdf8', label: 'Optimal Path (G)' }
      ],
      code: [
        '0. Frontier = [Start], Closed = ∅',
        '1. Εξαγωγή best από Frontier (min f ή min h)',
        '2. Αν Goal(cur) κατά την εξαγωγή -> Λύση!',
        '3. Προσθήκη cur στο Closed',
        '4. (HC) Αν κανένας γείτονας δεν έχει h < h(cur) -> STOP',
        '5. Υπολογισμός g, h, f και ταξινόμηση Frontier'
      ],
      note: 'Κρίσιμος κανόνας εξετάσεων: Ο A* ελέγχει για στόχο ΚΑΤΑ ΤΗΝ ΕΞΑΓΩΓΗ από το Frontier, όχι όταν παράγεται το παιδί! Αν h(n) <= h*(n) (Admissible), ο A* εγγυάται τη βέλτιστη λύση.',
      cost: 'A*: Βέλτιστος & Πλήρης αν h(n) <= h*(n) (Admissible)',
      takeaways: [
        'Greedy Best-First: f(n) = h(n) — γρήγορος, αλλά αγνοεί το g(n) και δεν είναι βέλτιστος.',
        'Hill Climbing: Μνήμη O(1), κολλάει σε Local Maxima / Plateaus / Ridges.',
        'Consistency (Μονοτονία): h(n) <= c(n,n\') + h(n\') => το f(n) δεν μειώνεται ποτέ.'
      ],
      buildFrames: function (mode) { return AILab.SearchEngine.runHeuristicSearch(heuristicGraph, 'S', ['G'], mode); }
    },
    '06': {
      num: '06',
      sprint: 'Sprint 3 · Παίγνια & CSP',
      short: 'Ανταγωνιστική Αναζήτηση',
      subShort: 'Minimax & Alpha-Beta Pruning',
      title: '06 · Παίγνια: Minimax & Κλάδεμα Alpha-Beta (α–β)',
      subtitle: 'Δείτε ζωντανά πώς ο MIN κόμβος D κλαδεύεται (α-cutoff / β-cutoff) χωρίς να αλλάζει η βέλτιστη τιμή 3 στη ρίζα A.',
      modes: [
        { id: 'alphabeta', label: 'Alpha-Beta Pruning' },
        { id: 'minimax', label: 'Minimax (Χωρίς Κλάδεμα)' }
      ],
      legend: [
        { color: '#ffb84d', label: 'Active' },
        { color: '#3dd6a5', label: 'Αποτιμημένος' },
        { color: '#f87171', label: 'Pruned (Κλαδεμένος)' },
        { color: '#38bdf8', label: 'Βέλτιστη Διαδρομή' }
      ],
      code: [
        '0. MAX(node, α, β): v = -∞ | MIN: v = +∞',
        '1. Αν terminal(node) -> επιστροφή Utility(node)',
        '2. MAX: v = max(v, MIN(child, α, β)); α = max(α, v)',
        '3. Αν α >= β -> Beta Cut-off (return v)',
        '4. MIN: v = min(v, MAX(child, α, β)); β = min(β, v)',
        '5. Αν β <= α -> Alpha Cut-off (return v)',
        '6. Τελική τιμή ρίζας & βέλτιστη στρατηγική'
      ],
      note: 'Το Alpha-Beta Pruning επιστρέφει ΠΑΝΤΑ την ίδια τιμή με το Minimax! Το α είναι η καλύτερη εγγυημένη τιμή για τον MAX (κάτω όριο) και το β η καλύτερη για τον MIN (άνω όριο). Κλάδεμα συμβαίνει μόλις α >= β.',
      cost: 'Minimax: O(b^m) | Alpha-Beta (ιδανική διάταξη): O(b^(m/2))',
      takeaways: [
        'MAX ενημερώνει α (προς τα πάνω), MIN ενημερώνει β (προς τα κάτω).',
        'Η σειρά εξέτασης κλαδιών (Move Ordering) καθορίζει πόσα φύλλα κλαδεύονται, ποτέ το τελικό αποτέλεσμα.'
      ],
      buildFrames: function (mode) { return AILab.GamesCSPEngine.runGameTree(demoGameTree, mode); }
    },
    '07': {
      num: '07',
      sprint: 'Sprint 3 · Παίγνια & CSP',
      short: 'Περιορισμοί (CSP)',
      subShort: 'Backtracking, MRV, FC & AC-3',
      title: '07 · Προβλήματα Ικανοποίησης Περιορισμών (CSP)',
      subtitle: 'Ανάθεση μεταβλητών με Forward Checking + MRV/LCV στον χάρτη Αυστραλίας και διάδοση περιορισμών με τον αλγόριθμο AC-3.',
      modes: [
        { id: 'backtrackingFC', label: 'Backtracking + FC (MRV/LCV)' },
        { id: 'ac3', label: 'AC-3 (Arc Consistency)' }
      ],
      legend: [
        { color: '#ffb84d', label: 'Ενεργό Τόξο / Μεταβλητή' },
        { color: '#3dd6a5', label: 'Συνεπές / Ανατεθειμένο' },
        { color: '#f87171', label: 'Wipeout (∅)' }
      ],
      code: [
        '0. Αρχικοποίηση πεδίων D_i & ουράς τόξων Q',
        '1. Επιλογή μεταβλητής (MRV + Degree Heuristic)',
        '2. Εξαγωγή τόξου (X_i, X_j) από Q',
        '3. Αν διαγραφεί τιμή από D_i -> επανεισαγωγή (X_k, X_i)',
        '4. Αν D_i = ∅ -> Domain Wipeout (Backtrack!)',
        '5. Τερματισμός: όλα τα τόξα συνεπή'
      ],
      note: 'MRV (fail-fast): επιλέγει τη μεταβλητή με τις λιγότερες διαθέσιμες τιμές. LCV (succeed-fast): επιλέγει την τιμή που διαγράφει τις λιγότερες επιλογές από γείτονες. Ο AC-3 επανεισάγει ΜΟΝΟ τα εισερχόμενα τόξα (X_k, X_i)!',
      cost: 'AC-3: O(e·d³) = O(n²d³) | Δενδρικό CSP: O(nd²)',
      takeaways: [
        'Forward Checking ελέγχει μόνο άμεσους γείτονες· ο AC-3 διαδίδει αλυσιδωτά.',
        'Μη κενά πεδία μετά τον AC-3 ΔΕΝ εγγυώνται λύση — μπορεί να χρειάζεται Backtracking.'
      ],
      buildFrames: function (mode) {
        return mode === 'ac3'
          ? AILab.GamesCSPEngine.runCSP(demoAc3Csp, 'ac3')
          : AILab.GamesCSPEngine.runCSP(australiaCsp, 'backtrackingFC');
      }
    },
    '08': {
      num: '08',
      isTheory: true,
      sprint: 'Sprint 4 · Λογική & Γνώση',
      short: 'Λογικοί Πράκτορες',
      subShort: 'KB + Inference Engine & Entailment',
      title: '08 · Αναπαράσταση Γνώσης & Λογικοί Πράκτορες',
      subtitle: 'Διαχωρισμός Knowledge Base (KB) και Inference Engine, Συντακτικό vs Σημασιολογία, Entailment (⊨), Soundness & Completeness.',
      modes: [{ id: 'kb', label: 'Αρχιτεκτονική KB Agent & Entailment' }],
      legend: [
        { color: '#2e7bff', label: 'Knowledge Base / M(α)' },
        { color: '#3dd6a5', label: 'Inference / M(KB)' },
        { color: '#ffb84d', label: 'TELL / Percepts' }
      ],
      code: [
        'KB Agent = Knowledge Base + Inference Engine',
        'TELL(KB, Make-Percept-Sentence(percept, t))',
        'action = ASK(KB, Make-Action-Query(t))',
        'Sound: KB ⊢ α => KB ⊨ α | Complete: KB ⊨ α => KB ⊢ α'
      ],
      theoryCards: [
        { tag: 'Δομή Πράκτορα', title: 'KB + Inference Engine', body: 'Η Knowledge Base (KB) αποθηκεύει δηλωτικά γεγονότα/κανόνες ανεξάρτητα από τον γενικό αλγόριθμο εξαγωγής συμπερασμάτων (Inference Engine).' },
        { tag: 'Κύκλος Λειτουργίας', title: 'TELL & ASK', body: 'Ο πράκτορας καταγράφει νέα δεδομένα αισθητήρων (TELL), ρωτά ποια ενέργεια συνάγεται (ASK) και ενημερώνει την KB για την ενέργεια.' },
        { tag: 'Σημασιολογία', title: 'Entailment (KB ⊨ α)', body: 'Μια πρόταση α έπεται λογικά της KB αν και μόνο αν σε κάθε μοντέλο (κόσμο) όπου αληθεύει η KB αληθεύει και η α: M(KB) ⊆ M(α).' },
        { tag: 'Εγγυήσεις Αλγορίθμου', title: 'Soundness & Completeness', body: 'Soundness (Ορθότητα): εξάγει μόνο αληθή συμπεράσματα (KB ⊢ α ⇒ KB ⊨ α). Completeness (Πληρότητα): εξάγει κάθε λογική συνέπεια (KB ⊨ α ⇒ KB ⊢ α).' }
      ],
      note: 'Η Λογική Συνεπαγωγή KB ⊨ α (Entailment) σημαίνει ότι σε κάθε κόσμο (Model) όπου αληθεύει η KB, αληθεύει υποχρεωτικά και η α: M(KB) ⊆ M(α).',
      cost: 'Syntax (⊢) vs Semantics (⊨)',
      takeaways: [
        'Model Checking: Έλεγχος όλων των ερμηνειών — ορθό & πλήρες, αλλά εκθετικό O(2^n).',
        'Syntax = μορφή τύπων (wff) | Semantics = αλήθεια στους πιθανούς κόσμους.'
      ],
      buildFrames: function () {
        var fr = AILab.LogicEngine.getLecture08();
        return [fr[fr.length - 1]];
      }
    },
    '09': {
      num: '09',
      sprint: 'Sprint 4 · Λογική & Γνώση',
      short: 'Προτασιακή Λογική',
      subShort: 'CNF & Resolution Refutation',
      title: '09 · Προτασιακή Λογική (PL): Μετατροπή CNF & Resolution',
      subtitle: 'Ο ντετερμινιστικός αλγόριθμος 3 βημάτων για CNF και απόδειξη KB ⊨ L μέσω εις άτοπο απαγωγής (Resolution Refutation → □).',
      modes: [
        { id: 'cnf', label: 'Βήματα Μετατροπής σε CNF' },
        { id: 'resolution', label: 'Resolution Refutation (□)' }
      ],
      legend: [
        { color: '#2e7bff', label: 'Χρησιμοποιημένη ρήτρα' },
        { color: '#ffb84d', label: 'Ενεργό βήμα' },
        { color: '#f87171', label: '¬Goal' },
        { color: '#3dd6a5', label: '□ / Τελική CNF' }
      ],
      code: [
        '0. Είσοδος προτασιακού τύπου ή KB ∪ {¬Goal}',
        '1. Απαλοιφή ↔ και → (α → β ≡ ¬α ∨ β)',
        '2. De Morgan & Διπλή άρνηση (¬¬p ≡ p)',
        '3. Επιμερισμός ∨ πάνω στο ∧ -> Ρήτρες CNF',
        '4. Resolution: (A ∨ P), (B ∨ ¬P) ⊢ (A ∨ B) έως □'
      ],
      note: 'Η Απευθείας Ανάλυση (Direct Resolution) είναι ορθή αλλά ΜΗ πλήρης. Μόνο η Ανάλυση με Εις Άτοπο Απαγωγή (Resolution Refutation, προσθέτοντας ¬Goal) είναι και Ορθή και Πλήρης για την PL!',
      cost: 'SAT: NP-complete | HORN-SAT: O(n) (Unit Propagation)',
      takeaways: [
        'Propositional Logic είναι Decidable (τερματίζει πάντα).',
        'Προσοχή: Από (P∨Q) και (¬P∨¬Q) απαλείφεται ΜΟΝΟ ένα ζεύγος τη φορά (δίνει ταυτολογία, όχι □).'
      ],
      buildFrames: function (mode) { return AILab.LogicEngine.getLecture09(mode); }
    },
    '10': {
      num: '10',
      sprint: 'Sprint 4 · Λογική & Γνώση',
      short: 'Κατηγορηματική Λογική (FOL)',
      subShort: 'Ποσοδείκτες, Unification & FOL Resolution',
      title: '10 · Λογική Πρώτης Τάξης (FOL): Ποσοδείκτες, Unification & Resolution',
      subtitle: 'Το κλασικό παράδειγμα Marcus & Caesar: από τη φυσική γλώσσα στην ενοποίηση (MGU θ) και την παραγωγή της κενής ρήτρας □.',
      modes: [{ id: 'fol', label: 'Marcus/Caesar · Unification & Resolution' }],
      legend: [
        { color: '#ffb84d', label: 'Ενεργό βήμα / MGU' },
        { color: '#f87171', label: '¬Goal' },
        { color: '#3dd6a5', label: 'Απόδειξη □' }
      ],
      code: [
        '0. Μετάφραση Φυσικής Γλώσσας σε wff (∀ με →, ∃ με ∧)',
        '1. Prenex CNF + Skolemization + ¬Goal',
        '2. Unification: εύρεση Most General Unifier θ',
        '3. FOL Resolution με θ έως □'
      ],
      note: 'Συχνή παγίδα εξετάσεων: Με καθολικό ποσοδείκτη ∀x χρησιμοποιούμε σχεδόν πάντα συνεπαγωγή (→), ενώ με υπαρξιακό ∃x χρησιμοποιούμε σύζευξη (∧) — ποτέ →!',
      cost: 'FOL: Semi-decidable (αν ισχύει, το βρίσκει· αν όχι, μπορεί να μην τερματίσει)',
      takeaways: [
        'Standardize Apart: Πριν την ενοποίηση, κάθε ρήτρα έχει ανεξάρτητα ονόματα μεταβλητών.',
        'Occurs Check: Μια μεταβλητή x δεν ενοποιείται με όρο f(x) που περιέχει την ίδια.'
      ],
      buildFrames: function () { return AILab.LogicEngine.getLecture10(); }
    },
    '11': {
      num: '11',
      sprint: 'Sprint 4 · Λογική & Γνώση',
      short: 'Μηχανισμοί & Μη-Μονότονη',
      subShort: 'Forward/Backward Chaining & Default Logic',
      title: '11 · Forward/Backward Chaining & Μη-Μονότονη Λογική',
      subtitle: 'Εμπρόσθια (Data-driven) vs Ανάστροφη (Goal-driven) αλυσίδα σε ρήτρες Horn και αναθεώρηση πεποιθήσεων (Tweety/Πιγκουίνος).',
      modes: [
        { id: 'forward', label: 'Forward Chaining (Data-Driven)' },
        { id: 'backward', label: 'Backward Chaining (Goal-Driven)' },
        { id: 'nonmonotonic', label: 'Non-Monotonic / Default Logic' }
      ],
      legend: [
        { color: '#3dd6a5', label: 'Fact / Proved [IN]' },
        { color: '#ffb84d', label: 'Active Rule / Subgoal' },
        { color: '#f87171', label: 'Retracted [OUT] / Conflict' }
      ],
      code: [
        '0. Βάση Horn: ρήτρες με το πολύ 1 θετικό λεκτικό',
        '1. Forward: από Facts πυροδοτούμε κανόνες -> Goal',
        '2. Backward: από Goal διασπούμε υποστόχους -> Facts',
        '3. Default Logic: bird(x):M flies(x)/flies(x) & TMS [IN/OUT]'
      ],
      note: 'Το Generalized Modus Ponens είναι ορθό και πλήρες ΜΟΝΟ για βάσεις Horn (σε γραμμικό/πολυωνυμικό χρόνο). Η Non-Monotonic Logic επιτρέπει την ανάκληση συμπερασμάτων [IN → OUT] όταν εμφανίζονται εξαιρέσεις.',
      cost: 'Horn Chaining: O(n) | ATMS: παράλληλοι κόσμοι & NOGOOD sets',
      takeaways: [
        'Forward Chaining = ιδανικό για παρακολούθηση/αισθητήρες (Data-driven).',
        'Backward Chaining = αποφεύγει άσχετα συμπεράσματα (Goal-driven, Prolog SLD).'
      ],
      buildFrames: function (mode) { return AILab.LogicEngine.getLecture11(mode); }
    },
    '12': {
      num: '12',
      isTheory: true,
      sprint: 'Sprint 4 · Λογική & Γνώση',
      short: 'Δομημένη Γνώση & Κανόνες',
      subShort: 'Semantic Networks, Frames & Expert Systems',
      title: '12 · Σημασιολογικά Δίκτυα, Πλαίσια & Συστήματα Κανόνων',
      subtitle: 'Κληρονομικότητα (AKO, ISA, INSTANCE_OF), παρακάμψεις εξαιρέσεων, Frames (Slots & Daemons) και κύκλος Match-Resolve-Act.',
      modes: [
        { id: 'semantic', label: 'Semantic Networks & Frames' },
        { id: 'expert', label: 'Rule-Based Expert Systems' }
      ],
      legend: [
        { color: '#5c9aff', label: 'KB / ISA' },
        { color: '#3dd6a5', label: 'Inherited / Working Memory' },
        { color: '#ffb84d', label: 'Inference Engine' },
        { color: '#f87171', label: 'Exception Override' }
      ],
      code: [
        'AKO (Class->Class, +slots) vs ISA (όχι νέα slots)',
        'find(Frame, Slot): έλεγχος τοπικά -> αλλιώς BFS άνω',
        'Expert System: Match (Rete) -> Conflict Res -> Act',
        'Εξηγησιμότητα: "Γιατί;" & "Πώς;"'
      ],
      theoryCards: [
        { tag: 'Ιεραρχικοί Δεσμοί', title: 'AKO · ISA · INSTANCE_OF', body: 'AKO (Class→Class, επιτρέπει νέες ιδιότητες), ISA (Class→Class, μόνο αλλαγή τιμών, όχι νέες ιδιότητες), INSTANCE_OF (Αντικείμενο→Κλάση, πάντα τερματικός κόμβος).' },
        { tag: 'Κληρονομικότητα & Εξαιρέσεις', title: 'Default Values & Override', body: 'Τα Πτηνά έχουν DEFAULT: πετάει. Το Καναρίνι το κληρονομεί, ενώ ο Πιγκουίνος το παρακάμπτει τοπικά (δεν πετάει). Σε πολλαπλή κληρονομικότητα χρησιμοποιείται BFS.' },
        { tag: 'Πλαίσια (Minsky)', title: 'Frames, Slots & Daemons', body: 'Συγκεντρώνουν όλα τα Slots μιας έννοιας σε μία δομή (περιορίζοντας τη συνδυαστική έκρηξη). Οι Daemons (IF-NEEDED, IF-ADDED) ενεργοποιούνται αυτόματα.' },
        { tag: 'Rule-Based Expert Systems', title: 'Match → Conflict Resolution → Act', body: 'Η Inference Engine (π.χ. MYCIN, CLIPS) ταιριάζει Facts της Working Memory με κανόνες IF-THEN (Rete), επιλέγει κανόνα (Specificity/Recency) και εκτελεί το THEN.' }
      ],
      note: 'Σε πολλαπλή κληρονομικότητα (Multiple Inheritance), η αναζήτηση κατά πλάτος (BFS) στη συνάρτηση find() εγγυάται ότι επιστρέφεται η τιμή από τον πιο κοντινό (ειδικότερο) πρόγονο!',
      cost: 'Frames vs Objects: Χαλαρό template vs αυστηρός τύπος δεδομένων',
      takeaways: [
        'INSTANCE_OF συνδέει στιγμιότυπο -> κλάση και είναι πάντα τερματικός κόμβος.',
        'Expert Systems: διαχωρίζουν KB (γνώση) από Inference Engine και προσφέρουν Explanation ("Γιατί;"/"Πώς;").'
      ],
      buildFrames: function (mode) {
        var fr = AILab.LogicEngine.getLecture12(mode);
        return [fr[fr.length - 1]];
      }
    }
  };

  AILab.Lectures = {
    sprints: sprints,
    lectures: lectures
  };
})(window);
