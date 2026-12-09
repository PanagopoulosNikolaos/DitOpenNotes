(function (global) {
  'use strict';

  var AILab = global.AILab = global.AILab || {};

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  /**
   * Generate step-by-step frames for Minimax and Alpha-Beta Pruning on an already-built game tree.
   * Node shape: { id, label, type: 'max'|'min'|'leaf', value?: number, children?: string[], x, y, sub?: string }
   */
  function runGameTree(tree, algo, opts) {
    opts = opts || {};
    var useAB = algo === 'alphabeta';
    var reverseRoot = Boolean(opts.reverseRootOrder);
    var nodeMap = {};
    tree.nodes.forEach(function (n) { nodeMap[n.id] = n; });

    var values = {};
    var alphas = {};
    var betas = {};
    var evaluated = [];
    var prunedNodes = [];
    var prunedEdges = [];
    var frames = [];
    var leafCount = 0;

    function fmtBound(v) {
      if (v === -Infinity) return '-∞';
      if (v === Infinity) return '+∞';
      return String(v);
    }

    function markSubtreePruned(nodeId) {
      if (prunedNodes.indexOf(nodeId) === -1) prunedNodes.push(nodeId);
      var n = nodeMap[nodeId];
      if (n && n.children) {
        n.children.forEach(function (cid) {
          prunedEdges.push(nodeId + '>' + cid);
          markSubtreePruned(cid);
        });
      }
    }

    function pushGameFrame(patch) {
      frames.push(Object.assign({
        visualType: 'gametree',
        tree: tree,
        values: clone(values),
        alphas: clone(alphas),
        betas: clone(betas),
        active: [],
        activeEdge: null,
        evaluated: evaluated.slice(),
        prunedNodes: prunedNodes.slice(),
        prunedEdges: prunedEdges.slice(),
        optimalPath: [],
        phase: useAB ? 'Alpha-Beta Pruning' : 'Minimax',
        line: 0,
        text: '',
        row1Label: useAB ? 'Τρέχοντα όρια (α, β) & αποτιμημένα φύλλα' : 'Αποτιμημένοι κόμβοι',
        row1Chips: [],
        row2Label: useAB ? 'Κλαδεμένοι κόμβοι (Pruned)' : 'Βέλτιστη διαδρομή',
        row2Chips: []
      }, patch));
    }

    pushGameFrame({
      active: [tree.root],
      line: 0,
      text: 'Το δέντρο παιγνίου είναι ήδη κατασκευασμένο. Η ρίζα ' + nodeMap[tree.root].label + ' ανήκει στον παίκτη MAX.' + (reverseRoot ? ' (Σειρά στη ρίζα: Δ → Α)' : '')
    });

    function solve(id, alpha, beta, depth) {
      var n = nodeMap[id];
      if (useAB) {
        alphas[id] = alpha;
        betas[id] = beta;
      }

      if (n.type === 'leaf') {
        leafCount++;
        values[id] = n.value;
        evaluated.push(id);
        pushGameFrame({
          active: [id],
          line: 1,
          text: 'Αξιολόγηση φύλλου ' + n.label + ' με τιμή χρησιμότητας U = ' + n.value + '. (Αξιολογημένα φύλλα: ' + leafCount + ')',
          row1Chips: [{ label: n.label + '=' + n.value, cls: 'active' }, { label: 'Φύλλα: ' + leafCount, cls: 'done' }],
          row2Chips: prunedNodes.map(function (pid) { return { label: nodeMap[pid].label, cls: 'pruned' }; })
        });
        return n.value;
      }

      var isMax = n.type === 'max';
      var v = isMax ? -Infinity : Infinity;
      var kids = (n.children || []).slice();
      if (depth === 0 && reverseRoot) {
        kids.reverse();
      }

      for (var i = 0; i < kids.length; i++) {
        var cid = kids[i];
        pushGameFrame({
          active: [id, cid],
          activeEdge: id + '>' + cid,
          line: isMax ? 2 : 4,
          text: 'Επίσκεψη παιδιού ' + nodeMap[cid].label + ' από τον κόμβο ' + n.label + ' (' + (isMax ? 'MAX' : 'MIN') + ')' + (useAB ? ' με α=' + fmtBound(alpha) + ', β=' + fmtBound(beta) + '.' : '.'),
          row1Chips: useAB ? [{ label: 'α=' + fmtBound(alpha), cls: 'front' }, { label: 'β=' + fmtBound(beta), cls: 'front' }] : [],
          row2Chips: prunedNodes.map(function (pid) { return { label: nodeMap[pid].label, cls: 'pruned' }; })
        });

        var childVal = solve(cid, alpha, beta, depth + 1);
        if (isMax) {
          if (childVal > v) v = childVal;
          values[id] = v;
          if (useAB && v > alpha) {
            alpha = v;
            alphas[id] = alpha;
          }
          if (useAB && alpha >= beta) {
            // Beta cutoff on remaining siblings
            var remaining = kids.slice(i + 1);
            if (remaining.length) {
              remaining.forEach(function (rem) {
                prunedEdges.push(id + '>' + rem);
                markSubtreePruned(rem);
              });
              pushGameFrame({
                active: [id],
                line: 3,
                text: 'Beta cut-off (κλάδεμα β) στον MAX κόμβο ' + n.label + ': α (' + fmtBound(alpha) + ') >= β (' + fmtBound(beta) + '). Παραλείπεται: ' + remaining.map(function (r) { return nodeMap[r].label; }).join(', ') + '.',
                row1Chips: [{ label: 'β-cutoff', cls: 'active' }, { label: 'α=' + fmtBound(alpha), cls: 'front' }, { label: 'β=' + fmtBound(beta), cls: 'front' }],
                row2Chips: prunedNodes.map(function (pid) { return { label: nodeMap[pid].label, cls: 'pruned' }; })
              });
            }
            break;
          }
        } else {
          if (childVal < v) v = childVal;
          values[id] = v;
          if (useAB && v < beta) {
            beta = v;
            betas[id] = beta;
          }
          if (useAB && beta <= alpha) {
            // Alpha cutoff on remaining siblings
            var remainingMin = kids.slice(i + 1);
            if (remainingMin.length) {
              remainingMin.forEach(function (rem) {
                prunedEdges.push(id + '>' + rem);
                markSubtreePruned(rem);
              });
              pushGameFrame({
                active: [id],
                line: 5,
                text: 'Alpha cut-off (κλάδεμα α) στον MIN κόμβο ' + n.label + ': β (' + fmtBound(beta) + ') <= α (' + fmtBound(alpha) + '). Παραλείπεται: ' + remainingMin.map(function (r) { return nodeMap[r].label; }).join(', ') + '.',
                row1Chips: [{ label: 'α-cutoff', cls: 'active' }, { label: 'α=' + fmtBound(alpha), cls: 'front' }, { label: 'β=' + fmtBound(beta), cls: 'front' }],
                row2Chips: prunedNodes.map(function (pid) { return { label: nodeMap[pid].label, cls: 'pruned' }; })
              });
            }
            break;
          }
        }

        pushGameFrame({
          active: [id],
          line: isMax ? 2 : 4,
          text: 'Ενημέρωση κόμβου ' + n.label + ' (' + (isMax ? 'MAX' : 'MIN') + ') -> v = ' + v + (useAB ? ' (α=' + fmtBound(alpha) + ', β=' + fmtBound(beta) + ')' : '') + '.',
          row1Chips: [{ label: n.label + '=' + v, cls: 'done' }],
          row2Chips: prunedNodes.map(function (pid) { return { label: nodeMap[pid].label, cls: 'pruned' }; })
        });
      }

      evaluated.push(id);
      return v;
    }

    var rootVal = solve(tree.root, -Infinity, Infinity, 0);

    // Reconstruct optimal path from root
    var optPath = [tree.root];
    var curr = nodeMap[tree.root];
    while (curr && curr.type !== 'leaf' && curr.children && curr.children.length) {
      var targetVal = values[curr.id];
      var chosen = null;
      for (var k = 0; k < curr.children.length; k++) {
        var childId = curr.children[k];
        if (prunedNodes.indexOf(childId) === -1 && values[childId] === targetVal) {
          chosen = childId;
          break;
        }
      }
      if (!chosen) break;
      optPath.push(chosen);
      curr = nodeMap[chosen];
    }

    pushGameFrame({
      active: [tree.root],
      optimalPath: optPath,
      line: 6,
      text: 'Ολοκλήρωση! Τιμή ρίζας = ' + rootVal + '. Βέλτιστη διαδρομή: ' + optPath.map(function (id) { return nodeMap[id].label; }).join(' → ') + '. Αξιολογημένα φύλλα: ' + leafCount + (useAB ? ' (Κλαδεμένοι κόμβοι: ' + prunedNodes.length + ')' : '') + '.',
      row1Chips: [{ label: 'Ρίζα=' + rootVal, cls: 'done' }, { label: 'Φύλλα: ' + leafCount, cls: 'front' }],
      row2Chips: useAB
        ? prunedNodes.map(function (pid) { return { label: nodeMap[pid].label, cls: 'pruned' }; })
        : optPath.map(function (pid) { return { label: nodeMap[pid].label, cls: 'done' }; })
    });

    return frames;
  }

  /**
   * Generate step-by-step frames for AC-3 and Backtracking + Forward Checking.
   */
  function runCSP(csp, algo) {
    var frames = [];
    var domains = {};
    csp.vars.forEach(function (v) { domains[v.id] = v.domain.slice(); });
    var assigned = {};

    function pushCspFrame(patch) {
      frames.push(Object.assign({
        visualType: 'csp',
        csp: csp,
        domains: clone(domains),
        assigned: clone(assigned),
        active: [],
        activeArc: null,
        prunedVars: [],
        phase: algo === 'ac3' ? 'AC-3 (Arc Consistency)' : 'Backtracking + Forward Checking',
        line: 0,
        text: '',
        row1Label: algo === 'ac3' ? 'Ουρά τόξων (Arc Queue Q)' : 'Πεδία τιμών / Αναθέσεις',
        row1Chips: [],
        row2Label: 'Τελευταία αλλαγή / Διάδοση',
        row2Chips: [],
        tableRow: null
      }, patch));
    }

    if (algo === 'ac3') {
      // Build directed arcs from constraints
      var queue = [];
      if (csp.initialQueue) {
        queue = csp.initialQueue.map(function (pair) { return { xi: pair[0], xj: pair[1] }; });
      } else {
        csp.constraints.forEach(function (c) {
          queue.push({ xi: c.a, xj: c.b });
          queue.push({ xi: c.b, xj: c.a });
        });
      }

      function checkPair(xi, vi, xj, vj) {
        for (var i = 0; i < csp.constraints.length; i++) {
          var c = csp.constraints[i];
          if (c.a === xi && c.b === xj) {
            if (!c.fn(vi, vj)) return false;
          } else if (c.a === xj && c.b === xi) {
            if (!c.fn(vj, vi)) return false;
          }
        }
        return true;
      }

      function incomingArcs(xi, xj) {
        var inc = [];
        csp.constraints.forEach(function (c) {
          var neighbor = null;
          if (c.a === xi && c.b !== xj) neighbor = c.b;
          else if (c.b === xi && c.a !== xj) neighbor = c.a;
          if (neighbor) inc.push({ xi: neighbor, xj: xi });
        });
        return inc;
      }

      pushCspFrame({
        line: 0,
        text: 'Ο γράφος περιορισμών (Constraint Graph) είναι έτοιμος. Αρχικοποίηση της ουράς Q με ' + queue.length + ' κατευθυνόμενα τόξα.',
        row1Chips: queue.map(function (a) { return { label: a.xi + '→' + a.xj, cls: 'front' }; }),
        row2Chips: csp.vars.map(function (v) { return { label: v.id + ':{' + domains[v.id].join(',') + '}', cls: 'done' }; })
      });

      var step = 0;
      while (queue.length) {
        step++;
        var arc = queue.shift();
        var domI = domains[arc.xi];
        var domJ = domains[arc.xj];
        var removed = [];
        var kept = [];

        for (var idx = 0; idx < domI.length; idx++) {
          var valI = domI[idx];
          var hasSupport = false;
          for (var jdx = 0; jdx < domJ.length; jdx++) {
            if (checkPair(arc.xi, valI, arc.xj, domJ[jdx])) {
              hasSupport = true;
              break;
            }
          }
          if (hasSupport) kept.push(valI);
          else removed.push(valI);
        }

        var readded = [];
        if (removed.length) {
          domains[arc.xi] = kept;
          if (kept.length === 0) {
            pushCspFrame({
              active: [arc.xi, arc.xj],
              activeArc: arc.xi + '>' + arc.xj,
              prunedVars: [arc.xi],
              line: 4,
              text: 'Εξαγωγή τόξου (' + arc.xi + ', ' + arc.xj + '): διαγράφονται [' + removed.join(', ') + ']. Το πεδίο D(' + arc.xi + ') άδειασε (Domain Wipeout)! Αδύνατη ικανοποίηση.',
              row1Chips: queue.map(function (a) { return { label: a.xi + '→' + a.xj, cls: 'front' }; }),
              row2Chips: [{ label: arc.xi + ': ∅ (Wipeout)', cls: 'pruned' }],
              tableRow: {
                step: step,
                arc: '(' + arc.xi + ', ' + arc.xj + ')',
                deleted: removed.join(', '),
                newDomain: '∅',
                requeued: 'STOP (Ασυνεπές)'
              }
            });
            return frames;
          }
          var inc = incomingArcs(arc.xi, arc.xj);
          inc.forEach(function (na) {
            var exists = queue.some(function (q) { return q.xi === na.xi && q.xj === na.xj; });
            if (!exists) {
              queue.push(na);
              readded.push('(' + na.xi + ',' + na.xj + ')');
            }
          });
        }

        pushCspFrame({
          active: [arc.xi, arc.xj],
          activeArc: arc.xi + '>' + arc.xj,
          line: removed.length ? 3 : 2,
          text: removed.length
            ? 'Έλεγχος τόξου (' + arc.xi + ', ' + arc.xj + '): διαγράφονται {' + removed.join(', ') + '} από D(' + arc.xi + ') → {' + kept.join(', ') + '}. Επανεισαγωγή εισερχόμενων τόξων: ' + (readded.length ? readded.join(', ') : 'κανένα (ήδη στην Q)') + '.'
            : 'Έλεγχος τόξου (' + arc.xi + ', ' + arc.xj + '): κάθε τιμή του D(' + arc.xi + ') υποστηρίζεται. Καμία διαγραφή.',
          row1Chips: queue.map(function (a) { return { label: a.xi + '→' + a.xj, cls: 'front' }; }),
          row2Chips: [{ label: arc.xi + ':{' + kept.join(',') + '}', cls: removed.length ? 'active' : 'done' }],
          tableRow: {
            step: step,
            arc: '(' + arc.xi + ', ' + arc.xj + ')',
            deleted: removed.length ? removed.join(', ') : '—',
            newDomain: '{' + kept.join(', ') + '}',
            requeued: readded.length ? readded.join(', ') : '—'
          }
        });
      }

      pushCspFrame({
        line: 5,
        text: 'Η ουρά Q άδειασε! Ο AC-3 τερμάτισε με όλα τα πεδία συνεπή κατά τόξο (Arc Consistent).',
        row1Chips: [{ label: 'Q = ∅', cls: 'done' }],
        row2Chips: csp.vars.map(function (v) { return { label: v.id + ':{' + domains[v.id].join(',') + '}', cls: 'done' }; })
      });
      return frames;
    }

    // Scripted Backtracking + Forward Checking + MRV/LCV demonstration
    var script = csp.btScript || [];
    pushCspFrame({
      line: 0,
      text: 'Χάρτης Αυστραλίας (CSP): Χρωματισμός με {R, G, B}. Εφαρμόζουμε Backtracking + Forward Checking + ευρετικές MRV (μεταβλητή) & LCV (τιμή).',
      row1Chips: csp.vars.map(function (v) { return { label: v.id + ':{' + domains[v.id].join(',') + '}', cls: 'front' }; }),
      row2Chips: []
    });

    script.forEach(function (ev) {
      if (ev.assign) {
        assigned[ev.assign.varId] = ev.assign.val;
        domains[ev.assign.varId] = [ev.assign.val];
      }
      if (ev.prune) {
        Object.keys(ev.prune).forEach(function (vid) {
          domains[vid] = ev.prune[vid].slice();
        });
      }
      if (ev.unassign) {
        delete assigned[ev.unassign];
      }
      pushCspFrame({
        active: ev.active || [],
        activeArc: ev.arc || null,
        prunedVars: ev.wipeout ? [ev.wipeout] : [],
        line: ev.line != null ? ev.line : 1,
        text: ev.text,
        row1Chips: csp.vars.map(function (v) {
          var isAsgn = assigned[v.id] != null;
          return {
            label: v.id + (isAsgn ? '=' + assigned[v.id] : ':{' + domains[v.id].join(',') + '}'),
            cls: isAsgn ? 'done' : (domains[v.id].length === 0 ? 'pruned' : 'front')
          };
        }),
        row2Chips: ev.tag ? [{ label: ev.tag, cls: ev.wipeout ? 'pruned' : 'active' }] : []
      });
    });

    return frames;
  }

  AILab.GamesCSPEngine = {
    runGameTree: runGameTree,
    runCSP: runCSP
  };
})(window);
