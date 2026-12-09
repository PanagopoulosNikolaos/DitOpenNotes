(function (global) {
  'use strict';

  var AILab = global.AILab = global.AILab || {};

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function buildAdjacency(graph) {
    var adj = {};
    graph.nodes.forEach(function (n) { adj[n.id] = []; });
    graph.edges.forEach(function (e) {
      if (adj[e.from]) {
        adj[e.from].push({ to: e.to, cost: e.cost != null ? e.cost : 1 });
      }
      if (graph.undirected && adj[e.to]) {
        adj[e.to].push({ to: e.from, cost: e.cost != null ? e.cost : 1 });
      }
    });
    // Sort neighbors alphabetically by node label for deterministic expansion
    Object.keys(adj).forEach(function (k) {
      adj[k].sort(function (a, b) {
        return a.to.localeCompare(b.to);
      });
    });
    return adj;
  }

  function makeNodeMap(graph) {
    var map = {};
    graph.nodes.forEach(function (n) { map[n.id] = n; });
    return map;
  }

  /**
   * Generate step-by-step frames for BFS, DFS, IDDFS, and Bidirectional Search.
   * All structures start prebuilt so the user can step immediately.
   */
  function runBlindSearch(graph, startId, goalIds, algo, opts) {
    opts = opts || {};
    var adj = buildAdjacency(graph);
    var nodeMap = makeNodeMap(graph);
    var isGoal = function (id) { return goalIds.indexOf(id) !== -1; };
    var useVisited = opts.useVisited !== false;
    var frames = [];

    function pushFrame(patch) {
      frames.push(Object.assign({
        visualType: 'graph',
        graph: graph,
        active: [],
        activeEdge: null,
        frontier: [],
        visited: [],
        path: [],
        goalFound: null,
        limit: null,
        phase: 'Search',
        line: 0,
        text: '',
        row1Label: algo === 'bfs' ? 'Frontier · Queue (FIFO)' : 'Frontier · Stack (LIFO)',
        row1Chips: [],
        row2Label: 'Σειρά επίσκεψης (Visited / Expansion Order)',
        row2Chips: [],
        tableRow: null
      }, patch));
    }

    if (algo === 'bidirectional') {
      var goalId = goalIds[0];
      var fQueue = [{ id: startId, path: [startId] }];
      var bQueue = [{ id: goalId, path: [goalId] }];
      var fVisited = {}; fVisited[startId] = [startId];
      var bVisited = {}; bVisited[goalId] = [goalId];
      var fOrder = [startId];
      var bOrder = [goalId];
      var step = 0;

      // Build undirected adjacency for backward search if directed edges exist
      var revAdj = {};
      graph.nodes.forEach(function (n) { revAdj[n.id] = []; });
      graph.edges.forEach(function (e) {
        if (revAdj[e.to]) revAdj[e.to].push(e.from);
        if (graph.undirected && revAdj[e.from]) revAdj[e.from].push(e.to);
      });
      Object.keys(revAdj).forEach(function (k) { revAdj[k].sort(); });

      pushFrame({
        phase: 'Bidirectional Search',
        active: [startId, goalId],
        frontier: [startId, goalId],
        visited: [],
        line: 0,
        text: 'Ο γράφος είναι έτοιμος. Εκκινούμε ταυτόχρονα εμπρός BFS από ' + startId + ' και ανάστροφο BFS από ' + goalId + '.',
        row1Label: 'Εμπρός & Πίσω Μέτωπο (F-Queue | B-Queue)',
        row1Chips: [{ label: 'F: ' + startId, cls: 'front' }, { label: 'B: ' + goalId, cls: 'active' }],
        row2Label: 'Συναντημένα σύνολα',
        row2Chips: [{ label: startId, cls: 'done' }, { label: goalId, cls: 'done' }]
      });

      while (fQueue.length && bQueue.length) {
        step++;
        var fCur = fQueue.shift();
        var fNeighbors = adj[fCur.id] || [];
        for (var i = 0; i < fNeighbors.length; i++) {
          var nxt = fNeighbors[i].to;
          if (!fVisited[nxt]) {
            fVisited[nxt] = fCur.path.concat([nxt]);
            fOrder.push(nxt);
            fQueue.push({ id: nxt, path: fVisited[nxt] });
            if (bVisited[nxt]) {
              var fullPath = fVisited[nxt].concat(bVisited[nxt].slice(0, -1).reverse());
              pushFrame({
                phase: 'Bidirectional Search',
                active: [nxt],
                activeEdge: fCur.id + '>' + nxt,
                frontier: fQueue.map(function (x) { return x.id; }).concat(bQueue.map(function (x) { return x.id; })),
                visited: fOrder.concat(bOrder),
                path: fullPath,
                goalFound: goalId,
                line: 4,
                text: 'Τομή στον κόμβο ' + nxt + '! Τα δύο μέτωπα συναντήθηκαν στο μέσο. Διαδρομή: ' + fullPath.join(' → ') + '.',
                row1Chips: [{ label: 'Meet: ' + nxt, cls: 'active' }],
                row2Chips: fullPath.map(function (id) { return { label: id, cls: 'done' }; })
              });
              return frames;
            }
          }
        }
        pushFrame({
          phase: 'Bidirectional Search',
          active: [fCur.id],
          frontier: fQueue.map(function (x) { return x.id; }).concat(bQueue.map(function (x) { return x.id; })),
          visited: fOrder.concat(bOrder),
          line: 2,
          text: 'Εμπρός βήμα: επέκταση του ' + fCur.id + '. Εμπρός μέτωπο: [' + fQueue.map(function (x) { return x.id; }).join(', ') + '].',
          row1Chips: fQueue.map(function (x) { return { label: 'F:' + x.id, cls: 'front' }; }).concat(bQueue.map(function (x) { return { label: 'B:' + x.id, cls: 'active' }; })),
          row2Chips: fOrder.concat(bOrder).map(function (id) { return { label: id, cls: 'done' }; })
        });

        var bCur = bQueue.shift();
        var bNeighbors = revAdj[bCur.id] || [];
        for (var j = 0; j < bNeighbors.length; j++) {
          var prev = bNeighbors[j];
          if (!bVisited[prev]) {
            bVisited[prev] = bCur.path.concat([prev]);
            bOrder.push(prev);
            bQueue.push({ id: prev, path: bVisited[prev] });
            if (fVisited[prev]) {
              var fullPathB = fVisited[prev].concat(bVisited[prev].slice(0, -1).reverse());
              pushFrame({
                phase: 'Bidirectional Search',
                active: [prev],
                activeEdge: prev + '>' + bCur.id,
                frontier: fQueue.map(function (x) { return x.id; }).concat(bQueue.map(function (x) { return x.id; })),
                visited: fOrder.concat(bOrder),
                path: fullPathB,
                goalFound: goalId,
                line: 4,
                text: 'Τομή στον κόμβο ' + prev + ' κατά την ανάστροφη επέκταση! Τελική διαδρομή: ' + fullPathB.join(' → ') + '.',
                row1Chips: [{ label: 'Meet: ' + prev, cls: 'active' }],
                row2Chips: fullPathB.map(function (id) { return { label: id, cls: 'done' }; })
              });
              return frames;
            }
          }
        }
        pushFrame({
          phase: 'Bidirectional Search',
          active: [bCur.id],
          frontier: fQueue.map(function (x) { return x.id; }).concat(bQueue.map(function (x) { return x.id; })),
          visited: fOrder.concat(bOrder),
          line: 3,
          text: 'Πίσω βήμα: επέκταση προγόνων του ' + bCur.id + '. Πίσω μέτωπο: [' + bQueue.map(function (x) { return x.id; }).join(', ') + '].',
          row1Chips: fQueue.map(function (x) { return { label: 'F:' + x.id, cls: 'front' }; }).concat(bQueue.map(function (x) { return { label: 'B:' + x.id, cls: 'active' }; })),
          row2Chips: fOrder.concat(bOrder).map(function (id) { return { label: id, cls: 'done' }; })
        });
      }
      return frames;
    }

    if (algo === 'iddfs') {
      var maxDepth = opts.maxDepth || graph.nodes.length;
      pushFrame({
        phase: 'IDDFS',
        active: [startId],
        frontier: [startId],
        visited: [],
        limit: 0,
        line: 0,
        text: 'Ο γράφος είναι έτοιμος. Ο IDDFS εκτελεί επαναληπτικά Depth-Limited DFS για όρια d = 0, 1, 2, ...',
        row1Label: 'Stack (LIFO · κορυφή αριστερά)',
        row1Chips: [{ label: startId, meta: 'd0', cls: 'front' }],
        row2Label: 'Σειρά εξέτασης τρέχουσας επανάληψης',
        row2Chips: []
      });

      for (var limit = 0; limit <= maxDepth; limit++) {
        var stack = [{ id: startId, depth: 0, path: [startId] }];
        var iterOrder = [];
        var cutoff = false;

        pushFrame({
          phase: 'IDDFS · Όριο d = ' + limit,
          active: [startId],
          frontier: [startId],
          visited: [],
          limit: limit,
          line: 1,
          text: 'Επανάληψη d = ' + limit + ': Επαναφορά του Frontier και εκκίνηση DFS από τη ρίζα ' + startId + '.',
          row1Chips: [{ label: startId, meta: 'd0', cls: 'front' }],
          row2Chips: []
        });

        while (stack.length) {
          var item = stack.shift();
          iterOrder.push(item.id);
          var fList = stack.map(function (x) { return x.id; });

          if (isGoal(item.id)) {
            pushFrame({
              phase: 'IDDFS · Όριο d = ' + limit,
              active: [item.id],
              frontier: fList,
              visited: iterOrder.slice(),
              path: item.path.slice(),
              goalFound: item.id,
              limit: limit,
              line: 3,
              text: 'Στόχος ' + item.id + ' εντοπίστηκε στο βάθος d = ' + item.depth + '! Τελική διαδρομή: ' + item.path.join(' → ') + ' (' + (item.path.length - 1) + ' ακμές).',
              row1Chips: stack.map(function (x) { return { label: x.path.join(''), meta: 'd' + x.depth, cls: 'front' }; }),
              row2Chips: iterOrder.map(function (id) { return { label: id, cls: 'done' }; })
            });
            return frames;
          }

          var children = adj[item.id] || [];
          if (item.depth === limit) {
            if (children.length > 0) cutoff = true;
            pushFrame({
              phase: 'IDDFS · Όριο d = ' + limit,
              active: [item.id],
              frontier: fList,
              visited: iterOrder.slice(),
              limit: limit,
              line: 4,
              text: 'Εξέταση ' + item.id + ' (διαδρομή ' + item.path.join('-') + '): βρίσκεται στο όριο d = ' + limit + ', άρα γίνεται αποκοπή (Cutoff).',
              row1Chips: stack.map(function (x) { return { label: x.path.join(''), meta: 'd' + x.depth, cls: 'front' }; }),
              row2Chips: iterOrder.map(function (id) { return { label: id, cls: 'done' }; })
            });
            continue;
          }

          // Push in reverse alphabetical order so left-most child is popped first
          var pushed = [];
          for (var c = children.length - 1; c >= 0; c--) {
            var chId = children[c].to;
            if (item.path.indexOf(chId) === -1) {
              stack.unshift({ id: chId, depth: item.depth + 1, path: item.path.concat([chId]) });
              pushed.unshift(chId);
            }
          }

          pushFrame({
            phase: 'IDDFS · Όριο d = ' + limit,
            active: [item.id],
            frontier: stack.map(function (x) { return x.id; }),
            visited: iterOrder.slice(),
            limit: limit,
            line: 5,
            text: 'Επέκταση ' + item.id + ' (βάθος ' + item.depth + '): προσθήκη στη στοίβα [' + (pushed.length ? pushed.join(', ') : 'κανένας') + '].',
            row1Chips: stack.map(function (x) { return { label: x.path.join(''), meta: 'd' + x.depth, cls: 'front' }; }),
            row2Chips: iterOrder.map(function (id) { return { label: id, cls: 'done' }; })
          });
        }

        if (!cutoff) {
          pushFrame({
            phase: 'IDDFS · Όριο d = ' + limit,
            frontier: [],
            visited: iterOrder.slice(),
            limit: limit,
            line: 6,
            text: 'Εξαντλήθηκαν όλοι οι προσβάσιμοι κόμβοι χωρίς Cutoff. Ο στόχος δεν υπάρχει.',
            row1Chips: [],
            row2Chips: iterOrder.map(function (id) { return { label: id, cls: 'done' }; })
          });
          return frames;
        }
      }
      return frames;
    }

    // Standard BFS or DFS
    var isBfs = algo === 'bfs';
    var frontier = [{ id: startId, depth: 0, path: [startId] }];
    var visitedSet = {};
    var visitedOrder = [];
    var stepIdx = 0;

    pushFrame({
      phase: isBfs ? 'BFS (Queue FIFO)' : 'DFS (Stack LIFO)',
      active: [startId],
      frontier: [startId],
      visited: [],
      line: 0,
      text: 'Το δέντρο/γράφος είναι ήδη κατασκευασμένο. Αρχικοποιούμε το Frontier με τη ρίζα ' + startId + '.',
      row1Chips: [{ label: startId, meta: 'd0', cls: 'front' }],
      row2Chips: [],
      tableRow: {
        step: 0,
        frontier: startId,
        expand: startId,
        paths: '<' + startId + '>'
      }
    });

    while (frontier.length) {
      var cur = frontier.shift();
      var curLabel = cur.path.join('');

      if (useVisited && visitedSet[cur.id]) {
        pushFrame({
          phase: isBfs ? 'BFS (Queue FIFO)' : 'DFS (Stack LIFO)',
          active: [cur.id],
          frontier: frontier.map(function (x) { return x.id; }),
          visited: visitedOrder.slice(),
          line: 2,
          text: 'Ο κόμβος ' + cur.id + ' έχει ήδη επεκταθεί (Closed Set). Παράλειψη.',
          row1Chips: frontier.map(function (x) { return { label: x.path.join(''), meta: 'd' + x.depth, cls: 'front' }; }),
          row2Chips: visitedOrder.map(function (id) { return { label: id, cls: 'done' }; })
        });
        continue;
      }

      if (useVisited) visitedSet[cur.id] = true;
      visitedOrder.push(cur.id);

      if (isGoal(cur.id)) {
        stepIdx++;
        pushFrame({
          phase: isBfs ? 'BFS (Queue FIFO)' : 'DFS (Stack LIFO)',
          active: [cur.id],
          frontier: frontier.map(function (x) { return x.id; }),
          visited: visitedOrder.slice(),
          path: cur.path.slice(),
          goalFound: cur.id,
          line: 3,
          text: 'Επιλέγεται ο ' + cur.id + ' (διαδρομή ' + cur.path.join(' → ') + '). Είναι ΣΤΟΧΟΣ! Μήκος: ' + (cur.path.length - 1) + ' ακμές.',
          row1Chips: frontier.map(function (x) { return { label: x.path.join(''), meta: 'd' + x.depth, cls: 'front' }; }),
          row2Chips: visitedOrder.map(function (id) { return { label: id, cls: 'done' }; }),
          tableRow: {
            step: stepIdx,
            frontier: frontier.length ? frontier.map(function (x) { return x.id; }).join(', ') : '—',
            expand: cur.id + ' (Στόχος)',
            paths: '[' + cur.path.join(',') + ']',
            isGoal: true
          }
        });
        return frames;
      }

      var nbrs = adj[cur.id] || [];
      var added = [];
      if (isBfs) {
        for (var i = 0; i < nbrs.length; i++) {
          var nId = nbrs[i].to;
          var alreadyDisc = useVisited ? (visitedSet[nId] || frontier.some(function (f) { return f.id === nId; })) : false;
          if (!alreadyDisc) {
            frontier.push({ id: nId, depth: cur.depth + 1, path: cur.path.concat([nId]) });
            added.push(nId);
          }
        }
      } else {
        // Push right-to-left so left-most alphabetical child sits at top of stack
        for (var j = nbrs.length - 1; j >= 0; j--) {
          var dId = nbrs[j].to;
          if (!useVisited || !visitedSet[dId]) {
            if (cur.path.indexOf(dId) === -1) {
              frontier.unshift({ id: dId, depth: cur.depth + 1, path: cur.path.concat([dId]) });
              added.unshift(dId);
            }
          }
        }
      }

      stepIdx++;
      pushFrame({
        phase: isBfs ? 'BFS (Queue FIFO)' : 'DFS (Stack LIFO)',
        active: [cur.id],
        frontier: frontier.map(function (x) { return x.id; }),
        visited: visitedOrder.slice(),
        line: isBfs ? 4 : 3,
        text: 'Επέκταση ' + curLabel + ' (' + cur.id + '): ' + (added.length ? 'προστίθενται οι διάδοχοι [' + added.join(', ') + '] στο Frontier.' : 'δεν υπάρχουν νέοι διάδοχοι.'),
        row1Chips: frontier.map(function (x) { return { label: x.path.join(''), meta: 'd' + x.depth, cls: 'front' }; }),
        row2Chips: visitedOrder.map(function (id) { return { label: id, cls: 'done' }; }),
        tableRow: {
          step: stepIdx,
          frontier: frontier.map(function (x) { return x.id; }).join(', ') || '—',
          expand: cur.id,
          paths: frontier.map(function (x) { return '<' + x.path.join(',') + '>'; }).join(', ') || '—'
        }
      });
    }

    pushFrame({
      phase: isBfs ? 'BFS (Queue FIFO)' : 'DFS (Stack LIFO)',
      frontier: [],
      visited: visitedOrder.slice(),
      line: 1,
      text: 'Το Frontier άδειασε χωρίς να εντοπιστεί στόχος.',
      row1Chips: [],
      row2Chips: visitedOrder.map(function (id) { return { label: id, cls: 'done' }; })
    });

    return frames;
  }

  /**
   * Generate frames for Greedy Best-First Search, Hill Climbing, and A*.
   */
  function runHeuristicSearch(graph, startId, goalIds, algo) {
    var adj = buildAdjacency(graph);
    var nodeMap = makeNodeMap(graph);
    var isGoal = function (id) { return goalIds.indexOf(id) !== -1; };
    var frames = [];

    function h(id) {
      return nodeMap[id] && nodeMap[id].h != null ? nodeMap[id].h : 0;
    }

    function pushFrame(patch) {
      frames.push(Object.assign({
        visualType: 'graph',
        graph: graph,
        active: [],
        activeEdge: null,
        frontier: [],
        visited: [],
        path: [],
        goalFound: null,
        scores: {},
        phase: algo === 'astar' ? 'A* Search' : algo === 'hillClimbing' ? 'Hill Climbing' : 'Greedy Best-First Search',
        line: 0,
        text: '',
        row1Label: algo === 'hillClimbing' ? 'Τρέχων κόμβος & υποψήφιοι γείτονες' : 'Frontier (ταξινομημένο κατά ' + (algo === 'astar' ? 'f = g + h' : 'h') + ')',
        row1Chips: [],
        row2Label: algo === 'hillClimbing' ? 'Διαδρομή που έχει ακολουθηθεί' : 'Κλειστό Σύνολο (Closed Set)',
        row2Chips: [],
        tableRow: null
      }, patch));
    }

    if (algo === 'hillClimbing') {
      var cur = startId;
      var hcPath = [startId];
      var scores = {};
      scores[startId] = { g: 0, h: h(startId), f: h(startId) };
      var stepHC = 0;

      pushFrame({
        active: [cur],
        visited: hcPath.slice(),
        path: hcPath.slice(),
        scores: clone(scores),
        line: 0,
        text: 'Hill Climbing (Αναρρίχηση Λόφων): Εκκίνηση από ' + cur + ' (h=' + h(cur) + '). Δεν υπάρχει μέτωπο οπισθοδρόμησης — κρατάμε μόνο την τρέχουσα κατάσταση.',
        row1Chips: [{ label: cur, meta: 'h=' + h(cur), cls: 'active' }],
        row2Chips: hcPath.map(function (id) { return { label: id, cls: 'done' }; }),
        tableRow: {
          step: 0,
          frontier: cur + ':' + h(cur),
          paths: cur,
          current: cur,
          children: '—',
          next: cur
        }
      });

      while (!isGoal(cur)) {
        stepHC++;
        var nbrs = (adj[cur] || []).filter(function (e) { return hcPath.indexOf(e.to) === -1; });
        if (!nbrs.length) {
          pushFrame({
            active: [cur],
            visited: hcPath.slice(),
            path: hcPath.slice(),
            scores: clone(scores),
            line: 2,
            text: 'Αδιέξοδο στον κόμβο ' + cur + ': δεν υπάρχουν μη-επισκεφθέντες διάδοχοι. Ο Hill Climbing τερματίζει με αποτυχία.',
            row1Chips: [{ label: 'STOP (' + cur + ')', cls: 'pruned' }],
            row2Chips: hcPath.map(function (id) { return { label: id, cls: 'done' }; }),
            tableRow: {
              step: stepHC,
              frontier: '—',
              paths: hcPath.join('-'),
              current: cur,
              children: '—',
              next: 'Αποτυχία (Κενό)'
            }
          });
          return frames;
        }

        // Find best neighbor by lowest h(n), tie-break alphabetically
        nbrs.sort(function (a, b) {
          var diff = h(a.to) - h(b.to);
          return diff !== 0 ? diff : a.to.localeCompare(b.to);
        });
        var best = nbrs[0];
        var childrenStr = nbrs.map(function (x) { return x.to + '(h=' + h(x.to) + ')'; }).join(', ');

        if (h(best.to) >= h(cur)) {
          pushFrame({
            active: [cur],
            visited: hcPath.slice(),
            path: hcPath.slice(),
            scores: clone(scores),
            line: 4,
            text: 'Στον κόμβο ' + cur + ' (h=' + h(cur) + '), ο καλύτερος διάδοχος είναι ο ' + best.to + ' (h=' + h(best.to) + '). Εφόσον ' + h(best.to) + ' >= ' + h(cur) + ', ο Hill Climbing εγκλωβίζεται σε τοπικό ελάχιστο!',
            row1Chips: nbrs.map(function (x) { return { label: x.to, meta: 'h=' + h(x.to), cls: 'pruned' }; }),
            row2Chips: hcPath.map(function (id) { return { label: id, cls: 'done' }; }),
            tableRow: {
              step: stepHC,
              frontier: best.to + ':' + h(best.to),
              paths: hcPath.join('-'),
              current: cur + '(h=' + h(cur) + ')',
              children: childrenStr,
              next: 'STOP (Τοπικό ελάχιστο)'
            }
          });
          return frames;
        }

        hcPath.push(best.to);
        scores[best.to] = { g: scores[cur].g + best.cost, h: h(best.to), f: h(best.to) };
        var prev = cur;
        cur = best.to;

        pushFrame({
          active: [cur],
          activeEdge: prev + '>' + cur,
          visited: hcPath.slice(),
          path: hcPath.slice(),
          goalFound: isGoal(cur) ? cur : null,
          scores: clone(scores),
          line: 5,
          text: 'Μετάβαση ' + prev + ' → ' + cur + ' (h=' + h(cur) + ' < ' + h(prev) + ').' + (isGoal(cur) ? ' Βρέθηκε ο στόχος!' : ' Απορρίπτονται όλοι οι υπόλοιποι κλάδοι.'),
          row1Chips: nbrs.map(function (x) { return { label: x.to, meta: 'h=' + h(x.to), cls: x.to === cur ? 'active' : '' }; }),
          row2Chips: hcPath.map(function (id) { return { label: id, cls: 'done' }; }),
          tableRow: {
            step: stepHC,
            frontier: cur + ':' + h(cur),
            paths: hcPath.join('-'),
            current: prev + '(h=' + h(prev) + ')',
            children: childrenStr,
            next: cur
          }
        });
      }
      return frames;
    }

    // BestFS or A*
    var isAstar = algo === 'astar';
    var frontier = [{ id: startId, g: 0, h: h(startId), f: h(startId), path: [startId] }];
    var closed = [];
    var bestScores = {};
    bestScores[startId] = { g: 0, h: h(startId), f: h(startId) };
    var step = 0;

    function sortFrontier() {
      frontier.sort(function (a, b) {
        if (a.f !== b.f) return a.f - b.f;
        return a.id.localeCompare(b.id);
      });
    }

    function fmtItem(item) {
      return item.id + ':' + item.f + (isAstar ? ' (' + item.g + '+' + item.h + ')' : '');
    }

    pushFrame({
      active: [startId],
      frontier: [startId],
      visited: [],
      scores: clone(bestScores),
      line: 0,
      text: (isAstar ? 'A* (f = g + h)' : 'Greedy Best-First Search (f = h)') + ': Τοποθέτηση της ρίζας ' + startId + ' στο μέτωπο.',
      row1Chips: [{ label: startId, meta: (isAstar ? 'f=' : 'h=') + h(startId), cls: 'front' }],
      row2Chips: [],
      tableRow: {
        step: 0,
        frontier: startId + ':' + h(startId),
        paths: startId,
        current: '—',
        children: '—',
        next: startId
      }
    });

    while (frontier.length) {
      sortFrontier();
      var cur = frontier.shift();
      if (closed.indexOf(cur.id) !== -1) {
        continue;
      }
      closed.push(cur.id);
      bestScores[cur.id] = { g: cur.g, h: cur.h, f: cur.f };

      if (isGoal(cur.id)) {
        step++;
        pushFrame({
          active: [cur.id],
          frontier: frontier.map(function (x) { return x.id; }),
          visited: closed.slice(),
          path: cur.path.slice(),
          goalFound: cur.id,
          scores: clone(bestScores),
          line: 3,
          text: 'Εξαγωγή του ' + cur.id + ' από το μέτωπο: είναι ο ΣΤΟΧΟΣ! Διαδρομή: ' + cur.path.join(' → ') + ', συνολικό κόστος g = ' + cur.g + '.',
          row1Chips: frontier.map(function (x) { return { label: x.id, meta: (isAstar ? 'f=' : 'h=') + x.f, cls: 'front' }; }),
          row2Chips: closed.map(function (id) { return { label: id, cls: 'done' }; }),
          tableRow: {
            step: step,
            frontier: frontier.map(fmtItem).join(', ') || '—',
            paths: cur.path.join('-'),
            current: cur.id + ':' + cur.f,
            children: 'Στόχος!',
            next: 'Τέλος (Κόστος ' + cur.g + ')',
            isGoal: true
          }
        });
        return frames;
      }

      var nbrs = adj[cur.id] || [];
      var childLabels = [];
      nbrs.forEach(function (edge) {
        if (closed.indexOf(edge.to) !== -1) return;
        var ng = cur.g + edge.cost;
        var nh = h(edge.to);
        var nf = isAstar ? ng + nh : nh;
        childLabels.push(edge.to + '(' + (isAstar ? ng + '+' + nh + '=' + nf : 'h=' + nh) + ')');
        var existingIdx = -1;
        for (var k = 0; k < frontier.length; k++) {
          if (frontier[k].id === edge.to) { existingIdx = k; break; }
        }
        if (existingIdx === -1) {
          frontier.push({ id: edge.to, g: ng, h: nh, f: nf, path: cur.path.concat([edge.to]) });
          bestScores[edge.to] = { g: ng, h: nh, f: nf };
        } else if (nf < frontier[existingIdx].f) {
          frontier[existingIdx] = { id: edge.to, g: ng, h: nh, f: nf, path: cur.path.concat([edge.to]) };
          bestScores[edge.to] = { g: ng, h: nh, f: nf };
        }
      });

      sortFrontier();
      step++;
      var nextPick = frontier.length ? frontier[0].id : '—';
      pushFrame({
        active: [cur.id],
        frontier: frontier.map(function (x) { return x.id; }),
        visited: closed.slice(),
        scores: clone(bestScores),
        line: 5,
        text: 'Επέκταση ' + cur.id + ' (g=' + cur.g + ', h=' + cur.h + (isAstar ? ', f=' + cur.f : '') + '). Διάδοχοι: ' + (childLabels.length ? childLabels.join(', ') : 'κανένας') + '. Επόμενος επιλεγμένος: ' + nextPick + '.',
        row1Chips: frontier.map(function (x) { return { label: x.id, meta: (isAstar ? 'f=' : 'h=') + x.f, cls: 'front' }; }),
        row2Chips: closed.map(function (id) { return { label: id, cls: 'done' }; }),
        tableRow: {
          step: step,
          frontier: frontier.map(fmtItem).join(', ') || '—',
          paths: frontier.map(function (x) { return x.path.join('-'); }).join(', ') || '—',
          current: cur.id + ':' + cur.f,
          children: childLabels.join(', ') || '—',
          next: nextPick
        }
      });
    }

    return frames;
  }

  /**
   * Generate frames for 4x4 Maze Search (Midterm 12/2025, Thema 2).
   * Tie-breaking rule: smallest row i, then smallest col j.
   */
  function runMazeSearch(maze, algo) {
    var rows = maze.rows;
    var cols = maze.cols;
    var goal = maze.goal;
    var blockedSet = {};
    maze.blocked.forEach(function (c) { blockedSet[c[0] + '-' + c[1]] = true; });

    function key(r, c) { return r + '-' + c; }
    function manhattan(r, c) { return Math.abs(r - goal[0]) + Math.abs(c - goal[1]); }
    function neighbors(r, c) {
      var dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];
      var res = [];
      dirs.forEach(function (d) {
        var nr = r + d[0], nc = c + d[1];
        if (nr >= 1 && nr <= rows && nc >= 1 && nc <= cols && !blockedSet[key(nr, nc)]) {
          res.push({ r: nr, c: nc, k: key(nr, nc), h: manhattan(nr, nc) });
        }
      });
      // Sort by h asc, then row asc, then col asc
      res.sort(function (a, b) {
        if (a.h !== b.h) return a.h - b.h;
        if (a.r !== b.r) return a.r - b.r;
        return a.c - b.c;
      });
      return res;
    }

    var frames = [];
    var isHC = algo === 'hillClimbing';

    function pushMazeFrame(patch) {
      frames.push(Object.assign({
        visualType: 'maze',
        maze: maze,
        activeCell: null,
        frontierCells: [],
        closedCells: [],
        pathCells: [],
        goalFound: false,
        phase: isHC ? 'Hill Climbing (Maze 4×4)' : 'Best-First Search (Maze 4×4)',
        line: 0,
        text: '',
        row1Label: 'Μέτωπο Αναζήτησης (i-j:h)',
        row1Chips: [],
        row2Label: 'Κλειστό Σύνολο',
        row2Chips: [],
        tableRow: null
      }, patch));
    }

    var startK = key(maze.start[0], maze.start[1]);
    var startH = manhattan(maze.start[0], maze.start[1]);

    if (isHC) {
      var cur = { r: maze.start[0], c: maze.start[1], k: startK, h: startH };
      var closed = [];
      var path = [startK];

      while (true) {
        var nbrs = neighbors(cur.r, cur.c).filter(function (n) { return closed.indexOf(n.k) === -1; });
        var childrenStr = nbrs.map(function (n) { return n.k + ':' + n.h; }).join(', ') || '—';

        pushMazeFrame({
          activeCell: cur.k,
          frontierCells: nbrs.map(function (n) { return n.k; }),
          closedCells: closed.slice(),
          pathCells: path.slice(),
          line: 2,
          text: 'Τρέχουσα θέση ' + cur.k + ' (h=' + cur.h + '). Διαθέσιμα παιδιά: ' + childrenStr + '.',
          row1Chips: [{ label: cur.k + ':' + cur.h, cls: 'active' }].concat(nbrs.map(function (n) { return { label: n.k + ':' + n.h, cls: 'front' }; })),
          row2Chips: closed.map(function (k) { return { label: k, cls: 'done' }; }),
          tableRow: {
            frontier: cur.k + ':' + cur.h,
            closed: '{' + closed.join(', ') + '}',
            current: cur.k,
            children: childrenStr
          }
        });

        closed.push(cur.k);
        if (cur.r === goal[0] && cur.c === goal[1]) {
          pushMazeFrame({
            activeCell: cur.k,
            closedCells: closed.slice(),
            pathCells: path.slice(),
            goalFound: true,
            line: 5,
            text: 'Βρέθηκε ο στόχος F(4,4)! Διαδρομή: ' + path.join(' → '),
            row1Chips: [],
            row2Chips: closed.map(function (k) { return { label: k, cls: 'done' }; })
          });
          return frames;
        }

        if (!nbrs.length || nbrs[0].h >= cur.h) {
          pushMazeFrame({
            activeCell: cur.k,
            closedCells: closed.slice(),
            pathCells: path.slice(),
            line: 4,
            text: 'STOP στο κελί ' + cur.k + ' (h=' + cur.h + '): κανένα παιδί δεν έχει αυστηρά μικρότερο h. Ο Hill Climbing κόλλησε σε τοπικό ελάχιστο!',
            row1Chips: [{ label: 'STOP (' + cur.k + ')', cls: 'pruned' }],
            row2Chips: closed.map(function (k) { return { label: k, cls: 'done' }; }),
            tableRow: {
              frontier: '—',
              closed: '{' + closed.join(', ') + '}',
              current: 'STOP',
              children: '—'
            }
          });
          return frames;
        }

        cur = nbrs[0];
        path.push(cur.k);
      }
    }

    // Best-First Search on Maze
    var frontier = [{ r: maze.start[0], c: maze.start[1], k: startK, h: startH, path: [startK] }];
    var closedB = [];

    function sortMazeFrontier() {
      frontier.sort(function (a, b) {
        if (a.h !== b.h) return a.h - b.h;
        if (a.r !== b.r) return a.r - b.r;
        return a.c - b.c;
      });
    }

    while (frontier.length) {
      sortMazeFrontier();
      var frontSnapshot = frontier.map(function (x) { return x.k + ':' + x.h; }).join(', ');
      var closedSnapshot = '{' + closedB.join(', ') + '}';
      var curB = frontier.shift();
      if (closedB.indexOf(curB.k) !== -1) continue;

      if (curB.r === goal[0] && curB.c === goal[1]) {
        closedB.push(curB.k);
        pushMazeFrame({
          activeCell: curB.k,
          frontierCells: frontier.map(function (x) { return x.k; }),
          closedCells: closedB.slice(),
          pathCells: curB.path.slice(),
          goalFound: true,
          line: 4,
          text: 'Εξαγωγή του ' + curB.k + ' (h=0): ΣΤΟΧΟΣ F(4,4)! Διαδρομή: ' + curB.path.join(' → ') + '.',
          row1Chips: frontier.map(function (x) { return { label: x.k + ':' + x.h, cls: 'front' }; }),
          row2Chips: closedB.map(function (k) { return { label: k, cls: 'done' }; }),
          tableRow: {
            frontier: frontSnapshot,
            closed: closedSnapshot,
            current: curB.k,
            children: '— (Στόχος)',
            isGoal: true
          }
        });
        return frames;
      }

      var nbrsB = neighbors(curB.r, curB.c).filter(function (n) {
        return closedB.indexOf(n.k) === -1;
      });

      var childDisplay = nbrsB.map(function (n) { return n.k + ':' + n.h; }).join(', ') || '—';

      pushMazeFrame({
        activeCell: curB.k,
        frontierCells: frontier.map(function (x) { return x.k; }).concat(nbrsB.map(function (n) { return n.k; })),
        closedCells: closedB.slice(),
        pathCells: curB.path.slice(),
        line: 3,
        text: 'Τρέχουσα κατάσταση ' + curB.k + ' (h=' + curB.h + '). Παιδιά εκτός κλειστού συνόλου: ' + childDisplay + '.',
        row1Chips: frontier.map(function (x) { return { label: x.k + ':' + x.h, cls: 'front' }; }),
        row2Chips: closedB.map(function (k) { return { label: k, cls: 'done' }; }),
        tableRow: {
          frontier: frontSnapshot,
          closed: closedSnapshot,
          current: curB.k,
          children: childDisplay
        }
      });

      closedB.push(curB.k);
      nbrsB.forEach(function (n) {
        if (!frontier.some(function (f) { return f.k === n.k; })) {
          frontier.push({ r: n.r, c: n.c, k: n.k, h: n.h, path: curB.path.concat([n.k]) });
        }
      });
    }

    return frames;
  }

  AILab.SearchEngine = {
    runBlindSearch: runBlindSearch,
    runHeuristicSearch: runHeuristicSearch,
    runMazeSearch: runMazeSearch
  };
})(window);
