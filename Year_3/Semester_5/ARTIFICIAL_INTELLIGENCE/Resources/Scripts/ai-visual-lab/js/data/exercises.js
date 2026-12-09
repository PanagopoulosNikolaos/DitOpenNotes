(function (global) {
  'use strict';

  var AILab = global.AILab = global.AILab || {};

  // ---------- Shared Prebuilt Graphs / Trees / Mazes ----------

  var ex11Graph = {
    width: 920,
    height: 360,
    undirected: true,
    nodes: [
      { id: '000', label: '000', x: 100, y: 185 },
      { id: '110', label: '110', x: 320, y: 75 },
      { id: '011', label: '011', x: 320, y: 185 },
      { id: '001', label: '001', x: 320, y: 295 },
      { id: '101', label: '101', x: 590, y: 75 },
      { id: '111', label: '111', x: 590, y: 185 },
      { id: '010', label: '010', x: 590, y: 295 },
      { id: '100', label: '100*', x: 820, y: 185, isGoal: true }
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

  var ex12Graph = {
    width: 900,
    height: 350,
    undirected: false,
    nodes: [
      { id: 'A', label: 'A', x: 110, y: 180 },
      { id: 'C', label: 'C', x: 290, y: 80 },
      { id: 'B', label: 'B', x: 290, y: 280 },
      { id: 'D', label: 'D', x: 490, y: 80 },
      { id: 'F', label: 'F', x: 570, y: 185 },
      { id: 'E', label: 'E', x: 590, y: 290 },
      { id: 'G', label: 'G*', x: 790, y: 185, isGoal: true }
    ],
    edges: [
      { from: 'A', to: 'B' },
      { from: 'A', to: 'C' },
      { from: 'C', to: 'B' },
      { from: 'C', to: 'F' },
      { from: 'B', to: 'D' },
      { from: 'B', to: 'E' },
      { from: 'D', to: 'F' },
      { from: 'F', to: 'E' },
      { from: 'F', to: 'G' },
      { from: 'E', to: 'G' }
    ]
  };

  var ex21Graph = {
    width: 920,
    height: 365,
    undirected: false,
    nodes: [
      { id: 'S', label: 'S', h: 4, x: 95, y: 185 },
      { id: 'B', label: 'B', h: 2, x: 265, y: 100 },
      { id: 'C', label: 'C', h: 5, x: 265, y: 280 },
      { id: 'E', label: 'E', h: 1, x: 455, y: 50 },
      { id: 'D', label: 'D', h: 4, x: 485, y: 160 },
      { id: 'F', label: 'F', h: 3, x: 455, y: 280 },
      { id: 'K', label: 'K', h: 3, x: 645, y: 50 },
      { id: 'H', label: 'H', h: 2, x: 645, y: 280 },
      { id: 'G', label: 'G*', h: 0, x: 830, y: 185, isGoal: true }
    ],
    edges: [
      { from: 'S', to: 'B', cost: 2 },
      { from: 'S', to: 'C', cost: 2 },
      { from: 'B', to: 'E', cost: 1 },
      { from: 'B', to: 'D', cost: 3 },
      { from: 'E', to: 'K', cost: 1 },
      { from: 'K', to: 'G', cost: 14 },
      { from: 'D', to: 'G', cost: 7 },
      { from: 'C', to: 'F', cost: 2 },
      { from: 'F', to: 'H', cost: 1 },
      { from: 'H', to: 'G', cost: 2 }
    ]
  };

  var cardsGameTree = {
    width: 980,
    height: 410,
    root: 'R',
    levelLabels: [
      { y: 48, text: 'MAX' },
      { y: 145, text: 'MIN' },
      { y: 250, text: 'MAX' },
      { y: 355, text: 'U = MAX-MIN' }
    ],
    nodes: [
      { id: 'R', label: '[8,15,3,7]', type: 'max', x: 490, y: 48, children: ['M1', 'M2'], edgeLabels: ['Α(8)', 'Δ(7)'] },
      { id: 'M1', label: '[15,3,7]', type: 'min', x: 265, y: 145, children: ['X1', 'X2'], edgeLabels: ['Α(15)', 'Δ(7)'] },
      { id: 'M2', label: '[8,15,3]', type: 'min', x: 715, y: 145, children: ['X3', 'X4'], edgeLabels: ['Α(8)', 'Δ(3)'] },
      { id: 'X1', label: '[3,7]', type: 'max', x: 155, y: 250, children: ['L1', 'L2'], edgeLabels: ['Α(3)', 'Δ(7)'] },
      { id: 'X2', label: '[15,3]', type: 'max', x: 375, y: 250, children: ['L3', 'L4'], edgeLabels: ['Α(15)', 'Δ(3)'] },
      { id: 'X3', label: '[15,3]', type: 'max', x: 605, y: 250, children: ['L5', 'L6'], edgeLabels: ['Α(15)', 'Δ(3)'] },
      { id: 'X4', label: '[8,15]', type: 'max', x: 825, y: 250, children: ['L7', 'L8'], edgeLabels: ['Α(8)', 'Δ(15)'] },
      { id: 'L1', label: 'Δ(7)→-11', type: 'leaf', value: -11, x: 100, y: 355 },
      { id: 'L2', label: 'Α(3)→-3', type: 'leaf', value: -3, x: 210, y: 355 },
      { id: 'L3', label: 'Δ(3)→+13', type: 'leaf', value: 13, x: 320, y: 355 },
      { id: 'L4', label: 'Α(15)→-11', type: 'leaf', value: -11, x: 430, y: 355 },
      { id: 'L5', label: 'Δ(3)→+11', type: 'leaf', value: 11, x: 550, y: 355 },
      { id: 'L6', label: 'Α(15)→-13', type: 'leaf', value: -13, x: 660, y: 355 },
      { id: 'L7', label: 'Δ(15)→-3', type: 'leaf', value: -3, x: 770, y: 355 },
      { id: 'L8', label: 'Α(8)→+11', type: 'leaf', value: 11, x: 880, y: 355 }
    ]
  };

  var midterm1Graph = {
    width: 880,
    height: 360,
    undirected: false,
    nodes: [
      { id: 'S', label: 'S', x: 120, y: 195 },
      { id: 'A', label: 'A', x: 320, y: 110 },
      { id: 'B', label: 'B', x: 370, y: 205 },
      { id: 'C', label: 'C', x: 290, y: 300 },
      { id: 'E', label: 'E', x: 510, y: 55 },
      { id: 'D', label: 'D', x: 540, y: 145 },
      { id: 'F', label: 'F', x: 580, y: 235 },
      { id: 'G1', label: 'G1*', x: 750, y: 95, isGoal: true },
      { id: 'G2', label: 'G2*', x: 550, y: 320, isGoal: true }
    ],
    edges: [
      { from: 'S', to: 'A' },
      { from: 'S', to: 'B' },
      { from: 'S', to: 'C' },
      { from: 'A', to: 'D' },
      { from: 'A', to: 'E' },
      { from: 'D', to: 'G1' },
      { from: 'B', to: 'F' },
      { from: 'C', to: 'G2' }
    ]
  };

  var midterm2Maze = {
    rows: 4,
    cols: 4,
    start: [1, 1],
    goal: [4, 4],
    blocked: [[1, 3], [2, 2], [3, 4], [4, 1]]
  };

  var midterm3Tree = {
    width: 1020,
    height: 410,
    root: 'A',
    levelLabels: [
      { y: 45, text: 'MAX' },
      { y: 135, text: 'MIN' },
      { y: 240, text: 'MAX' },
      { y: 350, text: 'LEAVES' }
    ],
    nodes: [
      { id: 'A', label: 'A', type: 'max', x: 520, y: 45, children: ['B', 'C', 'D'] },
      { id: 'B', label: 'B', type: 'min', x: 205, y: 135, children: ['E', 'F', 'G'] },
      { id: 'C', label: 'C', type: 'min', x: 555, y: 135, children: ['H', 'I'] },
      { id: 'D', label: 'D', type: 'min', x: 845, y: 135, children: ['J', 'K'] },
      { id: 'E', label: 'E', type: 'max', x: 105, y: 240, children: ['L', 'M'] },
      { id: 'F', label: 'F', type: 'max', x: 215, y: 240, children: ['N', 'O'] },
      { id: 'G', label: 'G', type: 'max', x: 325, y: 240, children: ['P', 'Q'] },
      { id: 'H', label: 'H', type: 'max', x: 475, y: 240, children: ['R', 'S'] },
      { id: 'I', label: 'I', type: 'max', x: 615, y: 240, children: ['T', 'U'] },
      { id: 'J', label: 'J', type: 'max', x: 775, y: 240, children: ['V', 'W'] },
      { id: 'K', label: 'K', type: 'max', x: 915, y: 240, children: ['X', 'Y'] },
      { id: 'L', label: 'L', type: 'leaf', value: 1, x: 75, y: 350 },
      { id: 'M', label: 'M', type: 'leaf', value: 2, x: 135, y: 350 },
      { id: 'N', label: 'N', type: 'leaf', value: 9, x: 185, y: 350 },
      { id: 'O', label: 'O', type: 'leaf', value: 6, x: 245, y: 350 },
      { id: 'P', label: 'P', type: 'leaf', value: 9, x: 295, y: 350 },
      { id: 'Q', label: 'Q', type: 'leaf', value: -2, x: 355, y: 350 },
      { id: 'R', label: 'R', type: 'leaf', value: -4, x: 445, y: 350 },
      { id: 'S', label: 'S', type: 'leaf', value: 9, x: 505, y: 350 },
      { id: 'T', label: 'T', type: 'leaf', value: -2, x: 585, y: 350 },
      { id: 'U', label: 'U', type: 'leaf', value: 5, x: 645, y: 350 },
      { id: 'V', label: 'V', type: 'leaf', value: -5, x: 745, y: 350 },
      { id: 'W', label: 'W', type: 'leaf', value: 1, x: 805, y: 350 },
      { id: 'X', label: 'X', type: 'leaf', value: 9, x: 885, y: 350 },
      { id: 'Y', label: 'Y', type: 'leaf', value: -3, x: 945, y: 350 }
    ]
  };

  var synthAc3Csp = {
    width: 880,
    height: 360,
    vars: [
      { id: 'VA', label: 'V_A', domain: [1, 2, 3, 4], x: 240, y: 110 },
      { id: 'VB', label: 'V_B', domain: [1, 2, 3, 4], x: 620, y: 110 },
      { id: 'VΓ', label: 'V_Γ', domain: [1, 2, 3, 4], x: 620, y: 265 },
      { id: 'VΔ', label: 'V_Δ', domain: [1, 2, 3, 4], x: 240, y: 265 }
    ],
    constraints: [
      { a: 'VB', b: 'VA', label: 'VB < VA', fn: function (b, a) { return b < a; } },
      { a: 'VΓ', b: 'VB', label: 'VΓ < VB', fn: function (g, b) { return g < b; } },
      { a: 'VΔ', b: 'VA', label: 'VΔ < VA', fn: function (d, a) { return d < a; } }
    ],
    initialQueue: [['VB', 'VA'], ['VA', 'VB'], ['VΓ', 'VB'], ['VB', 'VΓ'], ['VΔ', 'VA'], ['VA', 'VΔ']]
  };

  // ---------- Helpers to extract complete traces ----------

  function extractRows(frames, mapFn) {
    var rows = [];
    frames.forEach(function (f) {
      if (f.tableRow) {
        rows.push({ cells: mapFn(f.tableRow), isGoal: Boolean(f.tableRow.isGoal || f.goalFound) });
      }
    });
    return rows;
  }

  var categories = [
    { id: 'all', label: 'Όλες' },
    { id: 'set1', label: '1ο Σετ' },
    { id: 'set2', label: '2ο Σετ' },
    { id: 'midterm', label: 'Πρόοδος 12/2025' },
    { id: 'synth', label: 'CSP & Λογική' }
  ];

  var items = [
    // 1. Exercise 1.1
    {
      id: 'ex1-1',
      category: 'set1',
      source: '1ο Σετ Προαιρετικών Ασκήσεων · Άσκηση 1.1',
      title: 'Λαμπτήρες Λ1, Λ2, Λ3 & Διακόπτες Α, Β, Γ',
      headerHtml: [
        '<p>Σε έναν χώρο υπάρχουν τρεις λαμπτήρες <strong>Λ1, Λ2 και Λ3</strong>. Κάθε λαμπτήρας μπορεί να είναι σβηστός (<code>0</code>) ή αναμμένος (<code>1</code>). Υπάρχουν τρεις διακόπτες <strong>Α, Β και Γ</strong>, με την εξής λειτουργία:</p>',
        '<table class="ex-inline-table"><thead><tr><th>Διακόπτης</th><th>Επίδραση με ένα πάτημα</th></tr></thead><tbody>',
        '<tr><td><strong>Α</strong></td><td>Αντιστρέφει την κατάσταση των Λ1 και Λ2.</td></tr>',
        '<tr><td><strong>Β</strong></td><td>Αντιστρέφει την κατάσταση των Λ2 και Λ3.</td></tr>',
        '<tr><td><strong>Γ</strong></td><td>Αντιστρέφει την κατάσταση μόνο του Λ3.</td></tr>',
        '</tbody></table>',
        '<p>Με τον όρο «αντιστρέφει» εννοούμε ότι ο λαμπτήρας αλλάζει από 0 σε 1 ή από 1 σε 0. Κάθε πάτημα αντιστοιχεί σε μία ενέργεια. Οι διακόπτες μπορούν να πατηθούν περισσότερες από μία φορές.<br><strong>Αρχική κατάσταση:</strong> <code>(0, 0, 0)</code> — όλοι οι λαμπτήρες σβηστοί.<br><strong>Κατάσταση-στόχος:</strong> <code>(1, 0, 0)</code> — μόνο ο Λ1 αναμμένος.</p>',
        '<figure class="exercise-figure"><img src="assets/ex1_1_lamps.png" alt="Σχηματικό λαμπτήρων Λ1, Λ2, Λ3 και διακοπτών Α, Β, Γ"><figcaption>Σχήμα Άσκησης 1.1 (1ο Σετ Προαιρετικών Ασκήσεων)</figcaption></figure>',
        '<ul><li><strong>(α)</strong> Να ορίσετε το πρόβλημα ως <code>P = (I, G, T, S)</code>, με αναπαράσταση κατάστασης <code>(x1, x2, x3)</code>.</li><li><strong>(β)</strong> Να σχεδιάσετε τον γράφο των προσβάσιμων καταστάσεων από την αρχική κατάσταση. Σημειώστε τις επιτρεπόμενες μεταβάσεις και τον αντίστοιχο διακόπτη. Κάθε διαφορετική κατάσταση να εμφανίζεται μία φορά στον γράφο.</li><li><strong>(γ)</strong> Να βρείτε μια ακολουθία ενεργειών που οδηγεί στον στόχο με τον ελάχιστο αριθμό πατημάτων.</li></ul>'
      ].join(''),
      buildParts: function () {
        var fGraph = { visualType: 'graph', graph: ex11Graph, active: ['000'], frontier: ['110', '011', '001', '101', '111', '010'], visited: [], path: [] };
        var fGoal = { visualType: 'graph', graph: ex11Graph, active: ['100'], frontier: [], visited: ['000', '110', '011', '001', '101'], path: ['000', '110', '101', '100'], goalFound: '100' };
        return [
          {
            badge: 'Λύση (α)',
            title: 'Τυπικός Ορισμός Προβλήματος P = (I, G, T, S)',
            bodyHtml: [
              '<ul>',
              '<li><strong>Αναπαράσταση κατάστασης:</strong> <code>s = (x1, x2, x3)</code> με <code>xi ∈ {0, 1}</code> (0 = σβηστός, 1 = αναμμένος ο λαμπτήρας Λi).</li>',
              '<li><strong>Χώρος καταστάσεων (S):</strong> <code>S = {0, 1}³</code>, συνολικά <code>2³ = 8</code> δυνατές καταστάσεις.</li>',
              '<li><strong>Αρχική κατάσταση (I):</strong> <code>I = (0, 0, 0)</code>.</li>',
              '<li><strong>Κατάσταση-στόχος (G):</strong> <code>G = {(1, 0, 0)}</code> (Goal Test: <code>s == (1, 0, 0)</code>).</li>',
              '<li><strong>Τελεστές μετάβασης (T):</strong> Χωρίς προϋποθέσεις σε κάθε κατάσταση:<ul>',
              '<li><code>A(x1, x2, x3) = (1 - x1, 1 - x2, x3)</code></li>',
              '<li><code>B(x1, x2, x3) = (x1, 1 - x2, 1 - x3)</code></li>',
              '<li><code>Γ(x1, x2, x3) = (x1, x2, 1 - x3)</code></li>',
              '</ul></li>',
              '<li><strong>Κόστος:</strong> <code>c = 1</code> ανά πάτημα διακόπτη.</li>',
              '</ul>'
            ].join(''),
            resultText: 'Παρατήρηση: Κάθε διακόπτης είναι αυτοαντίστροφος (A∘A = id), άρα όλες οι ακμές στον γράφο είναι αμφίδρομες.'
          },
          {
            badge: 'Λύση (β)',
            title: 'Γράφος Προσβάσιμων Καταστάσεων (8 κόμβοι · 12 ακμές)',
            bodyHtml: '<p>Ξεκινώντας από <code>000</code>, επεκτείνουμε ανά επίπεδο (BFS) καταγράφοντας κάθε μοναδική κατάσταση μία φορά:</p><ul><li><strong>Επίπεδο 0:</strong> <code>000</code></li><li><strong>Επίπεδο 1:</strong> <code>110</code> (A), <code>011</code> (B), <code>001</code> (Γ)</li><li><strong>Επίπεδο 2:</strong> <code>101</code> (B από 110 / A από 011), <code>111</code> (Γ από 110 / A από 001), <code>010</code> (Γ από 011 / B από 001)</li><li><strong>Επίπεδο 3:</strong> <code>100</code> (Γ από 101 / B από 111 / A από 010)</li></ul>',
            frame: fGraph,
            resultText: 'Και οι 8 καταστάσεις είναι προσβάσιμες. Ο γράφος είναι 3-κανονικός με 8·3 / 2 = 12 αμφίδρομες ακμές.'
          },
          {
            badge: 'Λύση (γ)',
            title: 'Ελάχιστη Ακολουθία Ενεργειών',
            bodyHtml: '<p>Ο στόχος <code>(1, 0, 0)</code> εμφανίζεται για πρώτη φορά στο <strong>επίπεδο 3</strong> του γράφου BFS, άρα δεν είναι εφικτός σε 1 ή 2 πατήματα.</p><p><strong>Επαλήθευση:</strong> <code>(0,0,0) —A→ (1,1,0) —B→ (1,0,1) —Γ→ (1,0,0)</code>.</p>',
            frame: fGoal,
            resultText: 'Ελάχιστος αριθμός πατημάτων = 3 (ισοδύναμες βέλτιστες λύσεις είναι και οι 6 μεταθέσεις των A, B, Γ).'
          }
        ];
      }
    },

    // 2. Exercise 1.2
    {
      id: 'ex1-2',
      category: 'set1',
      source: '1ο Σετ Προαιρετικών Ασκήσεων · Άσκηση 1.2',
      title: 'Αναζήτηση σε Κατευθυνόμενο Γράφο (A → G)',
      headerHtml: [
        '<p>Δίνεται ο παρακάτω κατευθυνόμενος γράφος, στον οποίο ζητείται να βρεθεί μια διαδρομή από τον κόμβο <strong>A</strong> (αρχική κατάσταση) έως τον κόμβο <strong>G</strong> (στόχος).</p>',
        '<figure class="exercise-figure"><img src="assets/ex1_2_graph.png" alt="Κατευθυνόμενος γράφος A έως G"><figcaption>Γράφος Άσκησης 1.2 (1ο Σετ Προαιρετικών Ασκήσεων)</figcaption></figure>',
        '<ul><li><strong>(α)</strong> Να μετατρέψετε τον γράφο σε δέντρο αναζήτησης, θεωρώντας ότι η αναζήτηση ξεκινά από τον κόμβο A και οι κόμβοι-διάδοχοι επεκτείνονται με αλφαβητική σειρά.</li><li><strong>(β)</strong> Να εκτελέσετε αναζήτηση πρώτα κατά βάθος (<strong>DFS</strong>) και αναζήτηση πρώτα κατά πλάτος (<strong>BFS</strong>) πάνω στο δέντρο αναζήτησης (βήμα, σύνορο, κόμβος, διαδρομές, μήκος).</li><li><strong>(γ)</strong> Να εκτελέσετε τον αλγόριθμο Επαναληπτικής Εμβάθυνσης (<strong>IDS</strong>) ξεκινώντας από όριο <code>d = 0</code>.</li></ul>'
      ].join(''),
      buildParts: function () {
        var dfsFrames = AILab.SearchEngine.runBlindSearch(ex12Graph, 'A', ['G'], 'dfs', { useVisited: false });
        var bfsFrames = AILab.SearchEngine.runBlindSearch(ex12Graph, 'A', ['G'], 'bfs', { useVisited: false });
        var idsFrames = AILab.SearchEngine.runBlindSearch(ex12Graph, 'A', ['G'], 'iddfs', { useVisited: false, maxDepth: 4 });
        return [
          {
            badge: 'Λύση (α)',
            title: 'Δέντρο Αναζήτησης & Πίνακας Διαδόχων',
            bodyHtml: '<p>Ο γράφος είναι κατευθυνόμενος και άκυκλος (DAG). Ταξινομώντας τους διαδόχους κάθε κόμβου αλφαβητικά:</p><ul><li><code>A → B, C</code></li><li><code>B → D, E</code></li><li><code>C → B, F</code></li><li><code>D → F</code></li><li><code>E → G</code></li><li><code>F → E, G</code></li></ul><p>Χωρίς έλεγχο επαναλαμβανόμενων καταστάσεων (Tree Search), το δέντρο έχει συνολικά 22 κόμβους (βάθος 0 έως 6), όπου ο <code>G</code> δεν επεκτείνεται περαιτέρω.</p>',
            frame: { visualType: 'graph', graph: ex12Graph, active: ['A'], frontier: ['B', 'C'], visited: [], path: [] },
            resultText: 'Ρίζα A → Επίπεδο 1: AB, AC → Επίπεδο 2: ABD, ABE, ACB, ACF → ...'
          },
          {
            badge: 'Λύση (β · DFS)',
            title: 'Αναζήτηση Πρώτα κατά Βάθος (DFS · Stack LIFO)',
            bodyHtml: '<p>Εκτέλεση <code>DFS</code> στο δέντρο αναζήτησης (ο έλεγχος στόχου γίνεται κατά την εξαγωγή, οι διάδοχοι μπαίνουν στη στοίβα ώστε ο αλφαβητικά πρώτος να βρίσκεται στην κορυφή αριστερά):</p>',
            frame: dfsFrames[dfsFrames.length - 1],
            tableHeaders: ['Βήμα', 'Σύνορο (LIFO)', 'Κόμβος που επεκτείνεται', 'Διαδρομές'],
            tableRows: extractRows(dfsFrames, function (r) { return [r.step, r.frontier, r.expand, r.paths]; }),
            resultText: 'Διαδρομή DFS: A → B → D → F → E → G (μήκος 5 ακμές). Δεν είναι βέλτιστη.'
          },
          {
            badge: 'Λύση (β · BFS)',
            title: 'Αναζήτηση Πρώτα κατά Πλάτος (BFS · Queue FIFO)',
            bodyHtml: '<p>Εκτέλεση <code>BFS</code> στο δέντρο αναζήτησης (ουρά FIFO, κεφαλή αριστερά):</p>',
            frame: bfsFrames[bfsFrames.length - 1],
            tableHeaders: ['Βήμα', 'Σύνορο (FIFO)', 'Κόμβος που επεκτείνεται', 'Διαδρομές'],
            tableRows: extractRows(bfsFrames, function (r) { return [r.step, r.frontier, r.expand, r.paths]; }),
            resultText: 'Διαδρομή BFS: A → B → E → G (μήκος 3 ακμές). Εγγυημένα βέλτιστη σε πλήθος ακμών.'
          },
          {
            badge: 'Λύση (γ · IDS)',
            title: 'Επαναληπτική Εμβάθυνση (Iterative Deepening Search · IDS)',
            bodyHtml: '<ul><li><strong>d = 0:</strong> Εξέταση: <code>A</code> (Cutoff — στόχος: Όχι)</li><li><strong>d = 1:</strong> Εξέταση: <code>A, B, C</code> (Cutoff — στόχος: Όχι)</li><li><strong>d = 2:</strong> Εξέταση: <code>A, B, D, E, C, B, F</code> (Cutoff — στόχος: Όχι)</li><li><strong>d = 3:</strong> Εξέταση: <code>A, B, D, F</code> (Cutoff στο d=3) → <code>E → G</code> (<strong>ΣΤΟΧΟΣ!</strong>)</li></ul>',
            frame: idsFrames[idsFrames.length - 1],
            resultText: 'Πρώτος εντοπισμός στο βάθος d = 3. Τελική διαδρομή IDS: A → B → E → G (3 ακμές).'
          }
        ];
      }
    },

    // 3. Exercise 2.1
    {
      id: 'ex2-1',
      category: 'set2',
      source: '2ο Σετ Προαιρετικών Ασκήσεων · Άσκηση 2.1',
      title: 'Αυτόνομο Όχημα (S → G): BestFS, Hill Climbing & A*',
      headerHtml: [
        '<p>Ένα αυτόνομο όχημα ξεκινά από τον σταθμό <strong>S</strong> και πρέπει να φτάσει στη θέση <strong>G</strong>. Οι αριθμοί στα τόξα είναι τα πραγματικά κόστη μετακίνησης.</p>',
        '<figure class="exercise-figure"><img src="assets/ex2_1_graph.png" alt="Κατευθυνόμενο δίκτυο αυτόνομου οχήματος S προς G"><figcaption>Δίκτυο Άσκησης 2.1 (2ο Σετ Προαιρετικών Ασκήσεων)</figcaption></figure>',
        '<table class="ex-inline-table"><thead><tr><th>Κόμβος</th><th>S</th><th>B</th><th>C</th><th>D</th><th>E</th><th>F</th><th>H</th><th>K</th><th>G</th></tr></thead><tbody>',
        '<tr><td><strong>h(n)</strong></td><td>4</td><td>2</td><td>5</td><td>4</td><td>1</td><td>3</td><td>2</td><td>3</td><td>0</td></tr>',
        '</tbody></table>',
        '<p><em>Σημείωση:</em> Οι διάδοχοι επεκτείνονται αλφαβητικά. Σε ισοβαθμία επιλέγεται ο αλφαβητικά πρώτος κόμβος.</p>',
        '<ul><li><strong>(α)</strong> Εκτελέστε <strong>Best-First Search</strong> από το S (πίνακας εκτέλεσης & τελική λύση).</li><li><strong>(β)</strong> Εφαρμόστε <strong>Hill Climbing</strong> από το S στον ίδιο τύπο πίνακα.</li><li><strong>(γ)</strong> Εφαρμόστε τον αλγόριθμο <strong>A*</strong> από το S στον ίδιο τύπο πίνακα.</li><li><strong>(δ)</strong> Βρείτε το πραγματικό ελάχιστο κόστος <code>h*(n)</code>. Ισχύει <code>h(n) <= h*(n)</code>;</li><li><strong>(ε)</strong> Συγκρίνετε διαδρομή/κόστος και εξηγήστε πώς παραπλανά το <code>h(E) = 1</code>.</li></ul>'
      ].join(''),
      buildParts: function () {
        var fBest = AILab.SearchEngine.runHeuristicSearch(ex21Graph, 'S', ['G'], 'gbfs');
        var fHC = AILab.SearchEngine.runHeuristicSearch(ex21Graph, 'S', ['G'], 'hillClimbing');
        var fAstar = AILab.SearchEngine.runHeuristicSearch(ex21Graph, 'S', ['G'], 'astar');
        return [
          {
            badge: 'Λύση (α)',
            title: 'Best-First Search (Greedy · f(n) = h(n))',
            bodyHtml: '<p>Ο αλγόριθμος ταξινομεί το μέτωπο αποκλειστικά κατά <code>h(n)</code>, αγνοώντας το κόστος διαδρομής <code>g(n)</code>:</p>',
            frame: fBest[fBest.length - 1],
            tableHeaders: ['Βήμα', 'Σύνορο', 'Διαδρομές', 'Τρέχων', 'Διάδοχοι', 'Επόμενος'],
            tableRows: extractRows(fBest, function (r) { return [r.step, r.frontier, r.paths, r.current, r.children, r.next]; }),
            resultText: 'Λύση BestFS: S → B → E → K → G με συνολικό πραγματικό κόστος 2 + 1 + 1 + 14 = 18.'
          },
          {
            badge: 'Λύση (β)',
            title: 'Αναρρίχηση Λόφων (Hill Climbing)',
            bodyHtml: '<p>Ο Hill Climbing μεταβαίνει μόνο σε άμεσο διάδοχο με αυστηρά μικρότερο <code>h(n)</code> και δεν διατηρεί μέτωπο οπισθοδρόμησης:</p>',
            frame: fHC[fHC.length - 1],
            tableHeaders: ['Βήμα', 'Σύνορο', 'Διαδρομές', 'Τρέχων', 'Διάδοχοι', 'Επόμενος'],
            tableRows: extractRows(fHC, function (r) { return [r.step, r.frontier, r.paths, r.current, r.children, r.next]; }),
            resultText: 'Κολλάει στον κόμβο E (h=1): ο μοναδικός διάδοχος K έχει h(K)=3 >= 1 (τοπικό ελάχιστο). Δεν βρίσκει λύση!'
          },
          {
            badge: 'Λύση (γ)',
            title: 'Αλγόριθμος A* (f(n) = g(n) + h(n))',
            bodyHtml: '<p>Συνδυάζει το διανυθέν κόστος <code>g(n)</code> με την ευρετική <code>h(n)</code> (έλεγχος στόχου κατά την εξαγωγή από το μέτωπο):</p>',
            frame: fAstar[fAstar.length - 1],
            tableHeaders: ['Βήμα', 'Σύνορο (f)', 'Διαδρομές', 'Τρέχων', 'Διάδοχοι', 'Επόμενος'],
            tableRows: extractRows(fAstar, function (r) { return [r.step, r.frontier, r.paths, r.current, r.children, r.next]; }),
            resultText: 'Βέλτιστη λύση A*: S → C → F → H → G με ελάχιστο κόστος 2 + 2 + 1 + 2 = 7.'
          },
          {
            badge: 'Λύση (δ)',
            title: 'Πραγματικό Ελάχιστο Κόστος h*(n) & Αποδεκτότητα',
            bodyHtml: '<p>Υπολογίζουμε το <code>h*(n)</code> ανάστροφα από τον G:</p>',
            tableHeaders: ['Κόμβος', 'S', 'B', 'C', 'D', 'E', 'F', 'H', 'K', 'G'],
            tableRows: [
              { cells: ['h(n)', 4, 2, 5, 4, 1, 3, 2, 3, 0] },
              { cells: ['h*(n)', 7, 10, 5, 7, 15, 3, 2, 14, 0] },
              { cells: ['h(n) <= h*(n)', 'Ναι', 'Ναι', 'Ναι', 'Ναι', 'Ναι', 'Ναι', 'Ναι', 'Ναι', 'Ναι'], isGoal: true }
            ],
            resultText: 'Ισχύει h(n) <= h*(n) για όλους τους κόμβους — η ευρετική είναι αποδεκτή (Admissible).'
          },
          {
            badge: 'Λύση (ε)',
            title: 'Σύγκριση & Γιατί Παραπλανά το h(E) = 1',
            bodyHtml: '<p>Ο <strong>BestFS</strong> βρήκε διαδρομή κόστους <strong>18</strong>, ο <strong>Hill Climbing</strong> απέτυχε, ενώ ο <strong>A*</strong> βρήκε τη βέλτιστη διαδρομή κόστους <strong>7</strong>.</p><p>Η τιμή <code>h(E) = 1</code> είναι εξαιρετικά αισιόδοξη απέναντι στο πραγματικό <code>h*(E) = 15</code> (λόγω της ακριβής ακμής <code>K → G = 14</code>). Επειδή BestFS και HC αγνοούν το <code>g(n)</code>, παρασύρονται στον κλάδο <code>S→B→E</code>. Ο A* όμως, όταν φτάσει στον <code>K</code> (<code>f = 4+3 = 7</code>), το συγκρίνει με τον <code>C</code> (<code>f = 2+5 = 7</code>), αλφαβητικά εξερευνά τον <code>C</code> και καταλήγει στο βέλτιστο κόστος 7.</p>',
            resultText: 'Ο A* εγγυάται βελτιστότητα (κόστος 7) εφόσον η ευρετική είναι αποδεκτή.'
          }
        ];
      }
    },

    // 4. Exercise 2.2 & 2.3
    {
      id: 'ex2-2',
      category: 'set2',
      source: '2ο Σετ Προαιρετικών Ασκήσεων · Ασκήσεις 2.2 & 2.3',
      title: 'Παίγνιο Καρτών [8, 15, 3, 7]: Minimax & Κλάδεμα α–β',
      headerHtml: [
        '<p>Δύο αντίπαλοι, <strong>MAX</strong> και <strong>MIN</strong>, παίζουν με τέσσερις κάρτες επιλέγοντας εναλλάξ είτε την αριστερή (<strong>Α</strong>) είτε τη δεξιά (<strong>Δ</strong>) κάρτα της τρέχουσας σειράς. Ο MAX παίζει πρώτος. Συνάρτηση χρησιμότητας: <code>U = (Άθροισμα MAX) - (Άθροισμα MIN)</code>. Σε ισοδύναμες επιλογές προτιμάται η Α.</p>',
        '<figure class="exercise-figure"><img src="assets/ex2_2_cards.png" alt="Τέσσερις κάρτες [8, 15, 3, 7]"><figcaption>Αρχική σειρά καρτών [8, 15, 3, 7] — Άσκηση 2.2</figcaption></figure>',
        '<ul><li><strong>2.2 (α–β)</strong> Κατασκευάστε ολόκληρο το δέντρο παιγνίου και εφαρμόστε <strong>Minimax</strong> χωρίς κλάδεμα.</li><li><strong>2.2 (γ–δ)</strong> Ποια κάρτα επιλέγει πρώτα ο MAX, ποια η βέλτιστη ακολουθία, και ελέγξτε τον ισχυρισμό «ο MAX πρέπει πάντα να παίρνει τη μεγαλύτερη ακραία κάρτα».</li><li><strong>2.3 (α)</strong> Εφαρμόστε <strong>κλάδεμα α–β</strong> με σειρά <strong>Α–Δ</strong> σε κάθε κόμβο.</li><li><strong>2.3 (β–γ)</strong> Επαναλάβετε εξετάζοντας στη ρίζα πρώτα τη δεξιά (<strong>Δ–Α</strong>) και συγκρίνετε πόσα φύλλα αξιολογούνται.</li></ul>'
      ].join(''),
      buildParts: function () {
        var fMinimax = AILab.GamesCSPEngine.runGameTree(cardsGameTree, 'minimax');
        var fAbLR = AILab.GamesCSPEngine.runGameTree(cardsGameTree, 'alphabeta', { reverseRootOrder: false });
        var fAbRL = AILab.GamesCSPEngine.runGameTree(cardsGameTree, 'alphabeta', { reverseRootOrder: true });
        return [
          {
            badge: '2.2 (α–γ)',
            title: 'Δέντρο Παιγνίου & Minimax (Χωρίς Κλάδεμα)',
            bodyHtml: '<ul><li><strong>Αριστερό υποδέντρο Α(8) → MIN [15,3,7]:</strong><ul><li>Α(15) → MAX [3,7] = <code>max(-11, -3) = -3</code></li><li>Δ(7) → MAX [15,3] = <code>max(+13, -11) = +13</code></li><li>Άρα <code>MIN([15,3,7]) = min(-3, +13) = -3</code></li></ul></li><li><strong>Δεξί υποδέντρο Δ(7) → MIN [8,15,3]:</strong><ul><li>Α(8) → MAX [15,3] = <code>max(+11, -13) = +11</code></li><li>Δ(3) → MAX [8,15] = <code>max(-3, +11) = +11</code></li><li>Άρα <code>MIN([8,15,3]) = min(+11, +11) = +11</code></li></ul></li></ul>',
            frame: fMinimax[fMinimax.length - 1],
            resultText: 'Ρίζα MAX = max(-3, +11) = +11. Ο MAX επιλέγει πρώτα Δ(7). Βέλτιστη ακολουθία: MAX Δ(7) → MIN Α(8) → MAX Α(15) → MIN Δ(3).'
          },
          {
            badge: '2.2 (δ)',
            title: 'Έλεγχος του Άπληστου Ισχυρισμού',
            bodyHtml: '<p>Ο ισχυρισμός «ο MAX πρέπει πάντα να παίρνει τη μεγαλύτερη από τις δύο ακραίες κάρτες» είναι <strong>ΛΑΝΘΑΣΜΕΝΟΣ</strong>.</p><p>Αν στην 1η κίνηση ο MAX πάρει τη μεγαλύτερη κάρτα <code>Α(8)</code> (αντί για <code>7</code>), αποκαλύπτει το <code>15</code> στον MIN, οπότε ο MIN παίρνει το <code>15</code> και περιορίζει τον MAX σε χρησιμότητα <strong>-3</strong>. Αντίθετα, επιλέγοντας <code>Δ(7)</code>, ο MAX εξασφαλίζει το <code>15</code> στον επόμενο γύρο και πετυχαίνει <strong>+11</strong>.</p>',
            resultText: 'Η βέλτιστη στρατηγική στο Minimax απαιτεί πρόβλεψη (lookahead), όχι άπληστη τοπική επιλογή.'
          },
          {
            badge: '2.3 (α)',
            title: 'Κλάδεμα α–β (Σειρά Α–Δ παντού)',
            bodyHtml: '<p>Αριστερά προς δεξιά: Στο <code>[15,3,7]</code> (MIN), μετά το <code>[3,7] = -3</code> ενημερώνεται <code>β = -3</code>. Στον κόμβο <code>[15,3]</code> (MAX), το πρώτο φύλλο δίνει <code>+13</code> (<code>α = 13</code>). Εφόσον <code>α (13) >= β (-3)</code>, γίνεται <strong>β-cutoff</strong> και παραλείπεται το 8ο φύλλο του κλάδου (<code>Α(15)→-11</code>).</p>',
            frame: fAbLR[fAbLR.length - 1],
            resultText: 'Αξιολογούνται 7 από τα 8 φύλλα (1 κλαδεμένο φύλλο). Τιμή ρίζας = +11.'
          },
          {
            badge: '2.3 (β–γ)',
            title: 'Κλάδεμα α–β (Σειρά Δ–Α στη ρίζα)',
            bodyHtml: '<p>Εξετάζοντας πρώτα τη δεξιά κίνηση στη ρίζα (<code>Δ(7)</code>), αξιολογούνται τα 4 δεξιά φύλλα και η ρίζα MAX ενημερώνει <code>α = +11</code>. Μετάβαση στο αριστερό υποδέντρο <code>[15,3,7]</code> (MIN): το <code>[3,7]</code> αποτιμάται σε <code>-3</code>, άρα ο MIN παίρνει <code>β = -3</code>. Επειδή <code>β (-3) <= α (+11)</code>, γίνεται <strong>α-cutoff</strong> και κλαδεύεται ολόκληρος ο κλάδος <code>[15,3]</code> (2 φύλλα)!</p>',
            frame: fAbRL[fAbRL.length - 1],
            resultText: 'Αξιολογούνται 6 από τα 8 φύλλα (έναντι 7 στην Α–Δ και 8 στο Minimax). Η αλλαγή σειράς δεν μεταβάλλει ποτέ τη βέλτιστη τιμή (+11), μόνο την αποδοτικότητα του κλαδέματος.'
          }
        ];
      }
    },

    // 5. Midterm 12/2025 Thema 1
    {
      id: 'mid-1',
      category: 'midterm',
      source: 'ΠΑΝΕΠΙΣΤΗΜΙΟ ΙΩΑΝΝΙΝΩΝ · Πρόοδος Μαθήματος (3 Δεκεμβρίου 2025) · Θέμα 1 (40%)',
      title: 'Θέμα 1 · Οδικό Δίκτυο S → G1 ή G2 (DFS, BFS, IDS)',
      headerHtml: [
        '<p>Θεωρήστε το παρακάτω τμήμα οδικού δικτύου, όπου κάθε κόμβος αντιστοιχεί σε πόλη και κάθε κατευθυνόμενη ακμή σε μονόδρομο. Η αναζήτηση ξεκινά από την πόλη <strong>S</strong> και στόχος είναι να φτάσουμε σε μία από τις πόλεις <strong>G1</strong> ή <strong>G2</strong>.</p>',
        '<figure class="exercise-figure"><img src="assets/midterm_1_graph.png" alt="Οδικό δίκτυο S προς G1, G2"><figcaption>Διάγραμμα Θέματος 1 (Πρόοδος 3/12/2025)</figcaption></figure>',
        '<p>Αφού μετατρέψετε τον γράφο σε δέντρο αναζήτησης (διάδοχοι αλφαβητικά):</p>',
        '<ul><li><strong>(Α)</strong> Εφαρμόστε <strong>DFS</strong> από τον κόμβο S σε πίνακα (Βήμα | Σύνορο | Κόμβος | Διαδρομές) και δώστε τη λύση.</li><li><strong>(Β)</strong> Εφαρμόστε <strong>BFS</strong> από τον κόμβο S στον ίδιο τύπο πίνακα και δώστε τη λύση.</li><li><strong>(Γ)</strong> Εφαρμόστε <strong>IDS</strong> (όριο d, σειρά εξερεύνησης, εντοπισμός στόχου, τελική λύση).</li><li><strong>(Δ)</strong> Εξηγήστε γιατί ο IDS, παρότι επαναλαμβάνει την αναζήτηση, δεν είναι σημαντικά πιο αργός από τον BFS.</li></ul>'
      ].join(''),
      buildParts: function () {
        var dfsF = AILab.SearchEngine.runBlindSearch(midterm1Graph, 'S', ['G1', 'G2'], 'dfs', { useVisited: false });
        var bfsF = AILab.SearchEngine.runBlindSearch(midterm1Graph, 'S', ['G1', 'G2'], 'bfs', { useVisited: false });
        var idsF = AILab.SearchEngine.runBlindSearch(midterm1Graph, 'S', ['G1', 'G2'], 'iddfs', { useVisited: false, maxDepth: 3 });
        return [
          {
            badge: 'Θέμα 1 (Α)',
            title: 'Αναζήτηση Πρώτα κατά Βάθος (DFS)',
            bodyHtml: '<p>Από τον γράφο προκύπτει το δέντρο αναζήτησης με ρίζα <code>S → (A, B, C)</code>, <code>A → (D, E)</code>, <code>D → G1</code>, <code>B → F</code>, <code>C → G2</code>:</p>',
            frame: dfsF[dfsF.length - 1],
            tableHeaders: ['Βήμα', 'Σύνορο', 'Κόμβος που επεκτείνεται', 'Διαδρομές'],
            tableRows: extractRows(dfsF, function (r) { return [r.step, r.frontier, r.expand, r.paths]; }),
            resultText: 'Η διαδρομή <S, A, D, G1> επιστρέφεται ως η λύση του DFS.'
          },
          {
            badge: 'Θέμα 1 (Β)',
            title: 'Αναζήτηση Πρώτα κατά Πλάτος (BFS)',
            bodyHtml: '<p>Εκτελώντας BFS επίπεδο προς επίπεδο (FIFO):</p>',
            frame: bfsF[bfsF.length - 1],
            tableHeaders: ['Βήμα', 'Σύνορο', 'Κόμβος που επεκτείνεται', 'Διαδρομές'],
            tableRows: extractRows(bfsF, function (r) { return [r.step, r.frontier, r.expand, r.paths]; }),
            resultText: 'Η διαδρομή <S, C, G2> επιστρέφεται ως η λύση του BFS (βάθος 2).'
          },
          {
            badge: 'Θέμα 1 (Γ)',
            title: 'Αλγόριθμος Επαναληπτικής Εμβάθυνσης (IDS)',
            bodyHtml: '<ul><li><strong>Επανάληψη d = 0:</strong> <code>S</code> (δεν εντοπίζεται στόχος)</li><li><strong>Επανάληψη d = 1:</strong> <code>S, A, B, C</code> (δεν εντοπίζεται στόχος)</li><li><strong>Επανάληψη d = 2:</strong> <code>S, A, D, E, B, F, C, G2</code> (<strong>εντοπίζεται ο G2 ως 8ος κόμβος!</strong>)</li></ul>',
            frame: idsF[idsF.length - 1],
            resultText: 'Εντοπίζεται πρώτος ο στόχος G2 στο όριο d = 2. Τελική λύση IDS: <S, C, G2>.'
          },
          {
            badge: 'Θέμα 1 (Δ)',
            title: 'Γιατί ο IDS δεν είναι σημαντικά πιο αργός από τον BFS',
            bodyHtml: '<p>Παρότι ο IDS επανεξερευνά τα ρηχά επίπεδα, το επιπλέον κόστος τους είναι αμελητέο μπροστά στο κόστος του βαθύτερου επιπέδου <code>d</code> (όπου βρίσκεται η πλειονότητα των κόμβων και εξετάζεται <strong>μόνο μία φορά</strong>). Έτσι η χρονική πολυπλοκότητα παραμένει <code>O(b^d)</code> (ίδια τάξη με τον BFS), ενώ η μνήμη παραμένει βέλτιστη <code>O(b·d)</code>.</p>',
            resultText: 'Χρόνος O(b^d) (ίδιος με BFS), χώρος O(b·d) (γραμμικός όπως ο DFS).'
          }
        ];
      }
    },

    // 6. Midterm 12/2025 Thema 2
    {
      id: 'mid-2',
      category: 'midterm',
      source: 'ΠΑΝΕΠΙΣΤΗΜΙΟ ΙΩΑΝΝΙΝΩΝ · Πρόοδος Μαθήματος (3 Δεκεμβρίου 2025) · Θέμα 2 (30%)',
      title: 'Θέμα 2 · Λαβύρινθος 4×4 (S → F): Best-First & Hill Climbing',
      headerHtml: [
        '<p>Δίνεται ο ακόλουθος λαβύρινθος 4×4, όπου <strong>S(1,1)</strong> η αρχική θέση του πράκτορα και <strong>F(4,4)</strong> ο τελικός στόχος. Επιτρέπονται μόνο ορθογώνιες κινήσεις (Πάνω, Κάτω, Αριστερά, Δεξιά), χωρίς επανεπίσκεψη του ίδιου κελιού.</p>',
        '<figure class="exercise-figure"><img src="assets/midterm_2_maze.png" alt="Λαβύρινθος 4x4 από S σε F"><figcaption>Λαβύρινθος 4×4 — Θέμα 2 (Πρόοδος 3/12/2025)</figcaption></figure>',
        '<p>Ως ευρετική συνάρτηση χρησιμοποιείται η απόσταση Manhattan: <code>h(i, j) = |i - 4| + |j - 4|</code>. Σε ισοβαθμία στο μέτωπο επιλέγεται η κατάσταση με τη μικρότερη γραμμή <code>i</code> (και σε ίδια γραμμή, τη μικρότερη στήλη <code>j</code>). Κάθε κελί συμβολίζεται ως <code>i-j:h</code>.</p>',
        '<ul><li><strong>(Α)</strong> Εφαρμόστε <strong>Best-First Search</strong> από το S (πίνακας + τελική διαδρομή).</li><li><strong>(Β)</strong> Εφαρμόστε <strong>Hill Climbing</strong> από το S και καταγράψτε τη διαδρομή.</li></ul>'
      ].join(''),
      buildParts: function () {
        var fBest = AILab.SearchEngine.runMazeSearch(midterm2Maze, 'gbfs');
        var fHC = AILab.SearchEngine.runMazeSearch(midterm2Maze, 'hillClimbing');
        return [
          {
            badge: 'Θέμα 2 (Α)',
            title: 'Best-First Search στον Λαβύρινθο 4×4',
            bodyHtml: '<p>Ευρετικές τιμές ελεύθερων κελιών: <code>(1,1)=6, (1,2)=5, (1,4)=3, (2,1)=5, (2,3)=3, (2,4)=2, (3,1)=4, (3,2)=3, (3,3)=2, (4,2)=2, (4,3)=1, (4,4)=0</code>.</p><p>Στο 1ο βήμα ισοβαθμούν <code>1-2:5</code> και <code>2-1:5</code>: προηγείται το <code>1-2</code> (μικρότερη γραμμή 1), δεν έχει παιδιά, οπότε ο BestFS οπισθοδρομεί μέσω του μετώπου στο <code>2-1:5</code>!</p>',
            frame: fBest[fBest.length - 1],
            tableHeaders: ['Μέτωπο Αναζήτησης', 'Κλειστό Σύνολο', 'Τρέχουσα Κατάσταση', 'Παιδιά εκτός κλειστού'],
            tableRows: extractRows(fBest, function (r) { return [r.frontier, r.closed, r.current, r.children]; }),
            resultText: 'Διαδρομή Best-First Search: 1-1 → 2-1 → 3-1 → 3-2 → 3-3 → 4-3 → 4-4.'
          },
          {
            badge: 'Θέμα 2 (Β)',
            title: 'Hill Climbing στον Λαβύρινθο 4×4',
            bodyHtml: '<p>Ακολουθώντας τον ίδιο κανόνα ισοβαθμίας, στο 1ο βήμα ο Hill Climbing μετακινείται στο <code>(1,2)</code> (μικρότερη γραμμή από το <code>(2,1)</code>). Επειδή δεν διατηρεί μέτωπο για οπισθοδρόμηση και το <code>(1,2)</code> δεν έχει ελεύθερα παιδιά με καλύτερο <code>h</code>, σταματά αμέσως!</p>',
            frame: fHC[fHC.length - 1],
            tableHeaders: ['Μέτωπο Αναζήτησης', 'Κλειστό Σύνολο', 'Τρέχουσα Κατάσταση', 'Παιδιά εκτός κλειστού'],
            tableRows: extractRows(fHC, function (r) { return [r.frontier, r.closed, r.current, r.children]; }),
            resultText: 'Ο Hill Climbing κολλάει στο τοπικό ελάχιστο (1,2) με h = 5 και δεν φτάνει ποτέ στο F.'
          }
        ];
      }
    },

    // 7. Midterm 12/2025 Thema 3
    {
      id: 'mid-3',
      category: 'midterm',
      source: 'ΠΑΝΕΠΙΣΤΗΜΙΟ ΙΩΑΝΝΙΝΩΝ · Πρόοδος Μαθήματος (3 Δεκεμβρίου 2025) · Θέμα 3 (30%)',
      title: 'Θέμα 3 · Δέντρο Παιγνίου A..Y (Minimax & Κλάδεμα α–β)',
      headerHtml: [
        '<p>Δίνεται το παρακάτω δέντρο παιχνιδιού, στο οποίο η ρίζα <strong>A</strong> ανήκει στον παίκτη <strong>MAX</strong>. Τα επίπεδα εναλλάσσονται: Επίπεδο 0: MAX (A), Επίπεδο 1: MIN (B, C, D), Επίπεδο 2: MAX (E..K), Επίπεδο 3: Φύλλα (L..Y).</p>',
        '<figure class="exercise-figure"><img src="assets/midterm_3_tree.png" alt="Δέντρο παιχνιδιού A έως Y"><figcaption>Δέντρο Παιγνίου Θέματος 3 (Πρόοδος 3/12/2025)</figcaption></figure>',
        '<ul><li><strong>(Α)</strong> Εφαρμόστε τον αλγόριθμο <strong>Minimax</strong>, σημειώστε την τιμή σε κάθε κόμβο και γράψτε τη βέλτιστη διαδρομή.</li><li><strong>(Β)</strong> Εφαρμόστε <strong>κλάδεμα α–β</strong> (από αριστερά προς τα δεξιά). Γράψτε τους κόμβους που δεν θα εξεταστούν και αιτιολογήστε.</li></ul>'
      ].join(''),
      buildParts: function () {
        var fMini = AILab.GamesCSPEngine.runGameTree(midterm3Tree, 'minimax');
        var fAB = AILab.GamesCSPEngine.runGameTree(midterm3Tree, 'alphabeta');
        return [
          {
            badge: 'Θέμα 3 (Α)',
            title: 'Εφαρμογή Minimax & Βέλτιστη Διαδρομή',
            bodyHtml: '<ul><li><strong>Επίπεδο 2 (MAX):</strong> <code>E=max(1,2)=2</code>, <code>F=max(9,6)=9</code>, <code>G=max(9,-2)=9</code>, <code>H=max(-4,9)=9</code>, <code>I=max(-2,5)=5</code>, <code>J=max(-5,1)=1</code>, <code>K=max(9,-3)=9</code>.</li><li><strong>Επίπεδο 1 (MIN):</strong> <code>B=min(2,9,9)=2</code>, <code>C=min(9,5)=5</code>, <code>D=min(1,9)=1</code>.</li><li><strong>Επίπεδο 0 (MAX):</strong> <code>A=max(2,5,1)=5</code>.</li></ul>',
            frame: fMini[fMini.length - 1],
            resultText: 'Βέλτιστη κίνηση στη ρίζα: C (τιμή 5). Βέλτιστη διαδρομή: A → C → I → U.'
          },
          {
            badge: 'Θέμα 3 (Β)',
            title: 'Κλάδεμα α–β (Αριστερά προς Δεξιά)',
            bodyHtml: '<ul><li><strong>Κόμβος E → B:</strong> <code>E = max(1,2) = 2</code> ⇒ ο MIN κόμβος <code>B</code> ενημερώνει <code>β = 2</code>.</li><li><strong>Κόμβος F (MAX):</strong> Εξετάζει <code>N = 9</code> (<code>α = 9</code>). Εφόσον <code>α (9) >= β (2)</code> στον MIN πρόγονο B, γίνεται <strong>β-cutoff</strong>: το φύλλο <strong>O</strong> δεν εξετάζεται.</li><li><strong>Κόμβος G (MAX):</strong> Εξετάζει <code>P = 9</code> (<code>α = 9</code>). Πάλι <code>α (9) >= β (2)</code> ⇒ <strong>β-cutoff</strong>: το φύλλο <strong>Q</strong> δεν εξετάζεται.</li><li><strong>Κόμβος C → A:</strong> Ο <code>C</code> δίνει <code>min(9, 5) = 5</code>, άρα η ρίζα <code>A</code> ενημερώνει <code>α = 5</code>.</li><li><strong>Κόμβος J → D:</strong> <code>J = max(-5, 1) = 1</code> ⇒ ο MIN κόμβος <code>D</code> ενημερώνει <code>β = 1</code>. Επειδή για τον MAX πρόγονο A ισχύει <code>β (1) <= α (5)</code>, γίνεται <strong>α-cutoff</strong>: ολόκληρος ο κλάδος <strong>K</strong> και τα φύλλα <strong>X, Y</strong> δεν εξετάζονται.</li></ul>',
            frame: fAB[fAB.length - 1],
            resultText: 'Κόμβοι που ΔΕΝ εξετάζονται: O, Q, K, X, Y.'
          }
        ];
      }
    },

    // 8. Synthetic: AC-3 Trace
    {
      id: 'synth-ac3',
      category: 'synth',
      source: 'Επιπλέον Εξάσκηση · Διάλεξη 07 (CSP)',
      title: 'Προγραμματισμός Ελασματουργείου: Ιχνηλάτηση AC-3',
      headerHtml: [
        '<p>Τέσσερις εργασίες <code>V_A, V_B, V_Γ, V_Δ</code> έχουν αρχικά πεδία τιμών <code>D_i = {1, 2, 3, 4}</code> (<code>4⁴ = 256</code> συνδυασμοί), περιορισμούς διαφορετικότητας ανά ζεύγος και τρεις περιορισμούς διάταξης: <code>V_A &gt; V_Δ</code>, <code>V_Γ &lt; V_B</code>, <code>V_B &lt; V_A</code>.</p>',
        '<ul><li><strong>(α)</strong> Εκτελέστε τον <strong>AC-3</strong> στα 6 κατευθυνόμενα τόξα διάταξης με αρχική σειρά ουράς <code>(V_B, V_A), (V_A, V_B), (V_Γ, V_B), (V_B, V_Γ), (V_Δ, V_A), (V_A, V_Δ)</code>.</li><li><strong>(β)</strong> Υπολογίστε το μειωμένο μέγεθος χώρου και καταγράψτε τις έγκυρες πλήρεις λύσεις.</li></ul>'
      ].join(''),
      buildParts: function () {
        var ac3F = AILab.GamesCSPEngine.runCSP(synthAc3Csp, 'ac3');
        return [
          {
            badge: 'Λύση (α)',
            title: 'Πίνακας Ιχνηλάτησης AC-3',
            bodyHtml: '<p>Κάθε φορά που διαγράφεται έστω μία τιμή από το <code>D(Xi)</code> κατά τον έλεγχο του <code>(Xi, Xj)</code>, επανεισάγονται στην ουρά <code>Q</code> όλα τα εισερχόμενα τόξα <code>(Xk, Xi)</code> (με <code>Xk ≠ Xj</code>):</p>',
            frame: ac3F[ac3F.length - 1],
            tableHeaders: ['Βήμα', 'Τόξο', 'Διαγραφείσες τιμές', 'Νέο Πεδίο', 'Επανεισαγωγή στην Q'],
            tableRows: extractRows(ac3F, function (r) { return [r.step, r.arc, r.deleted, r.newDomain, r.requeued]; }),
            resultText: 'Τελικά πεδία: D(V_A)={3,4}, D(V_B)={2,3}, D(V_Γ)={1,2}, D(V_Δ)={1,2,3}.'
          },
          {
            badge: 'Λύση (β)',
            title: 'Μείωση Χώρου & Έγκυρες Λύσεις',
            bodyHtml: '<p>Ο χώρος συνδυασμών μειώθηκε από <code>256</code> σε <code>2 × 2 × 2 × 3 = 24</code> (ή <code>36</code> προ της τελικής διάδοσης), δηλαδή μείωση > 85%. Εφαρμόζοντας και τη διαφορετικότητα ανά ζεύγος <code>(V_A, V_B, V_Γ, V_Δ)</code>, οι μοναδικές έγκυρες λύσεις είναι:</p><ul><li><code>(4, 3, 2, 1)</code></li><li><code>(4, 3, 1, 2)</code></li><li><code>(4, 2, 1, 3)</code></li></ul>',
            resultText: 'Ο AC-3 περιόρισε δραστικά τα πεδία πριν ξεκινήσει οποιοδήποτε Backtracking!'
          }
        ];
      }
    },

    // 9. Synthetic: CNF & Resolution
    {
      id: 'synth-res',
      category: 'synth',
      source: 'Επιπλέον Εξάσκηση · Διάλεξη 09 (Propositional Logic)',
      title: 'Διάγνωση Εξυπηρετητή: CNF & Resolution Refutation',
      headerHtml: [
        '<p>Θεωρήστε τη βάση γνώσης <code>KB</code>:</p>',
        '<p><code>(1) C → (A ∨ L) &nbsp;·&nbsp; (2) A → B &nbsp;·&nbsp; (3) B ↔ K &nbsp;·&nbsp; (4) ¬K &nbsp;·&nbsp; (5) C</code></p>',
        '<ul><li><strong>(α)</strong> Μετατρέψτε κάθε τύπο της <code>KB</code> σε ρήτρες <strong>CNF</strong>.</li><li><strong>(β)</strong> Αποδείξτε <code>KB ⊨ L</code> με <strong>Resolution Refutation</strong> (εις άτοπο απαγωγή).</li></ul>'
      ].join(''),
      buildParts: function () {
        var resF = AILab.LogicEngine.getLecture09('resolution');
        return [
          {
            badge: 'Λύση (α)',
            title: 'Μετατροπή της KB σε Ρήτρες CNF',
            bodyHtml: '<ul><li><code>(1) C → (A ∨ L)</code> ≡ <code>¬C ∨ A ∨ L</code></li><li><code>(2) A → B</code> ≡ <code>¬A ∨ B</code></li><li><code>(3) B ↔ K</code> ≡ <code>(B → K) ∧ (K → B)</code> ⇒ δύο ρήτρες: <code>(3a) ¬B ∨ K</code> και <code>(3b) ¬K ∨ B</code></li><li><code>(4) ¬K</code></li><li><code>(5) C</code></li></ul>',
            frame: resF[0],
            resultText: 'Όλες οι προτάσεις μετατράπηκαν σε σύνολο 6 ρητρών CNF.'
          },
          {
            badge: 'Λύση (β)',
            title: 'Απόδειξη KB ⊨ L με Resolution Refutation (□)',
            bodyHtml: '<ol><li>Προσθέτουμε την άρνηση του στόχου: <code>(6) ¬L</code>.</li><li>Από <code>(1) ¬C ∨ A ∨ L</code> και <code>(5) C</code> ⇒ <code>(7) A ∨ L</code>.</li><li>Από <code>(7) A ∨ L</code> και <code>(6) ¬L</code> ⇒ <code>(8) A</code>.</li><li>Από <code>(8) A</code> και <code>(2) ¬A ∨ B</code> ⇒ <code>(9) B</code>.</li><li>Από <code>(9) B</code> και <code>(3a) ¬B ∨ K</code> ⇒ <code>(10) K</code>.</li><li>Από <code>(10) K</code> και <code>(4) ¬K</code> ⇒ <strong><code>□</code> (Κενή Ρήτρα / Contradiction)</strong>!</li></ol>',
            frame: resF[4],
            resultText: 'Η υπόθεση ¬L οδήγησε σε αντίφαση (□), επομένως KB ⊨ L.'
          }
        ];
      }
    },

    // 10. Synthetic: Horn Chaining
    {
      id: 'synth-horn',
      category: 'synth',
      source: 'Επιπλέον Εξάσκηση · Διάλεξη 11 (Inference Mechanisms)',
      title: 'Έξυπνο Θερμοκήπιο: Horn Clauses, Forward & Backward Chaining',
      headerHtml: [
        '<p>Βάση γνώσης ελέγχου άρδευσης: <code>(1) dry(zone1)</code>, <code>(2) hot(zone1)</code>, <code>(3) sensor_ok(s1)</code>, <code>(4) monitors(s1, zone1)</code>, <code>(5) dry(Z) ∧ hot(Z) → water_needed(Z)</code>, <code>(6) water_needed(Z) ∧ monitors(S,Z) ∧ sensor_ok(S) → open_valve(Z)</code>, <code>(7) dry(Z) ∧ monitors(S,Z) ∧ sensor_ok(S) → log_alert(Z)</code>.</p>',
        '<ul><li><strong>(α)</strong> Ελέγξτε αν είναι βάση Horn και εκτελέστε <strong>Forward Chaining (Bottom-Up)</strong> για το <code>open_valve(zone1)</code>.</li><li><strong>(β)</strong> Εκτελέστε <strong>Backward Chaining (Top-Down)</strong> για το <code>open_valve(zone1)</code>.</li></ul>'
      ].join(''),
      buildParts: function () {
        var fwdF = AILab.LogicEngine.getLecture11('forward');
        var bwdF = AILab.LogicEngine.getLecture11('backward');
        return [
          {
            badge: 'Λύση (α)',
            title: 'Έλεγχος Horn & Forward Chaining (Data-Driven)',
            bodyHtml: '<p>Κάθε ρήτρα περιέχει <strong>ακριβώς 1 θετικό λεκτικό</strong> (κεφαλή), άρα είναι οριστική βάση Horn (πολυωνυμικός χρόνος).</p><ol><li>Γνωστά Facts: <code>dry(zone1), hot(zone1), sensor_ok(s1), monitors(s1,zone1)</code>.</li><li>Με <code>θ = {Z / zone1}</code>, ενεργοποιείται ο κανόνας (5) ⇒ παράγεται <code>water_needed(zone1)</code>.</li><li>Με <code>θ = {Z / zone1, S / s1}</code>, ενεργοποιείται ο κανόνας (6) ⇒ παράγεται ο στόχος <strong><code>open_valve(zone1)</code></strong>!</li></ol>',
            frame: fwdF[fwdF.length - 1],
            resultText: 'Ο Forward Chaining παράγει όλα τα συμπεράσματα από τα δεδομένα έως τον στόχο.'
          },
          {
            badge: 'Λύση (β)',
            title: 'Backward Chaining (Goal-Driven / SLD)',
            bodyHtml: '<ol><li>Στόχος: <code>open_valve(zone1)</code>. Ενοποίηση με κανόνα (6) (<code>θ1 = {Z / zone1}</code>) ⇒ υποστόχοι <code>water_needed(zone1)</code>, <code>monitors(S, zone1)</code>, <code>sensor_ok(S)</code>.</li><li>Ανάπτυξη <code>water_needed(zone1)</code> με κανόνα (5) ⇒ <code>dry(zone1)</code> (Fact) και <code>hot(zone1)</code> (Fact).</li><li>Ταίριασμα <code>monitors(S, zone1)</code> με (4) (<code>θ2 = {S / s1}</code>) και έλεγχος <code>sensor_ok(s1)</code> με (3) (Fact).</li></ol>',
            frame: bwdF[bwdF.length - 1],
            resultText: 'Ο Backward Chaining αποφεύγει άσχετους κανόνες (όπως τον (7) log_alert) εξερευνώντας μόνο τον στόχο.'
          }
        ];
      }
    }
  ];

  AILab.Exercises = {
    categories: categories,
    items: items
  };
})(window);
