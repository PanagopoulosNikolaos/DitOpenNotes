(function (global) {
  'use strict';

  var AILab = global.AILab = global.AILab || {};

  function esc(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function svgDefs() {
    return [
      '<defs>',
      '<marker id="arr-def" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b"/></marker>',
      '<marker id="arr-act" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#ffb84d"/></marker>',
      '<marker id="arr-path" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#38bdf8"/></marker>',
      '<marker id="arr-prune" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#f87171"/></marker>',
      '</defs>'
    ].join('');
  }

  function isPathEdge(path, a, b, undirected) {
    if (!path || path.length < 2) return false;
    for (var i = 1; i < path.length; i++) {
      if (path[i - 1] === a && path[i] === b) return true;
      if (undirected && path[i - 1] === b && path[i] === a) return true;
    }
    return false;
  }

  /**
   * Render a directed/undirected state-space graph or search tree.
   */
  function renderGraph(svgEl, frame) {
    var g = frame.graph;
    var w = g.width || 960;
    var h = g.height || 390;
    svgEl.setAttribute('viewBox', '0 0 ' + w + ' ' + h);

    var nodeMap = {};
    g.nodes.forEach(function (n) { nodeMap[n.id] = n; });

    var parts = [svgDefs()];

    // Draw edges
    g.edges.forEach(function (e) {
      var a = nodeMap[e.from];
      var b = nodeMap[e.to];
      if (!a || !b) return;
      var dx = b.x - a.x;
      var dy = b.y - a.y;
      var dist = Math.hypot(dx, dy) || 1;
      var r = g.nodeRadius || 23;
      var x1 = a.x + (dx / dist) * r;
      var y1 = a.y + (dy / dist) * r;
      var x2 = b.x - (dx / dist) * (g.undirected ? r : r + 4);
      var y2 = b.y - (dy / dist) * (g.undirected ? r : r + 4);

      var edgeKey = e.from + '>' + e.to;
      var revKey = e.to + '>' + e.from;
      var isActive = frame.activeEdge === edgeKey || (g.undirected && frame.activeEdge === revKey);
      var onPath = isPathEdge(frame.path, e.from, e.to, g.undirected);

      var stroke = isActive ? '#ffb84d' : onPath ? '#38bdf8' : '#536278';
      var sw = (isActive || onPath) ? 3 : 1.7;
      var marker = g.undirected ? '' : (isActive ? 'marker-end="url(#arr-act)"' : onPath ? 'marker-end="url(#arr-path)"' : 'marker-end="url(#arr-def)"');

      var dStr;
      var mx = (x1 + x2) / 2;
      var my = (y1 + y2) / 2;
      if (e.curve) {
        var nx = -dy / dist;
        var ny = dx / dist;
        var cx = mx + nx * e.curve;
        var cy = my + ny * e.curve;
        mx = (x1 + 2 * cx + x2) / 4;
        my = (y1 + 2 * cy + y2) / 4;
        dStr = 'M ' + x1 + ' ' + y1 + ' Q ' + cx + ' ' + cy + ' ' + x2 + ' ' + y2;
      } else {
        dStr = 'M ' + x1 + ' ' + y1 + ' L ' + x2 + ' ' + y2;
      }

      parts.push('<path d="' + dStr + '" fill="none" stroke="' + stroke + '" stroke-width="' + sw + '" ' + marker + '/>');

      var lbl = e.label != null ? e.label : (e.cost != null ? String(e.cost) : '');
      if (lbl !== '') {
        parts.push('<rect x="' + (mx - 12) + '" y="' + (my - 10) + '" width="24" height="18" rx="5" fill="#16181d" stroke="' + stroke + '" stroke-width="1"/>');
        parts.push('<text x="' + mx + '" y="' + my + '" text-anchor="middle" dominant-baseline="central" fill="#dfd7c8" font-size="11" font-weight="600">' + esc(lbl) + '</text>');
      }
    });

    // Draw nodes
    var rNode = g.nodeRadius || 23;
    g.nodes.forEach(function (n) {
      var isGoal = frame.goalFound === n.id || (frame.path && frame.path.length && frame.path[frame.path.length - 1] === n.id && n.isGoal);
      var isAct = (frame.active || []).indexOf(n.id) !== -1;
      var isFront = (frame.frontier || []).indexOf(n.id) !== -1;
      var isVis = (frame.visited || []).indexOf(n.id) !== -1;
      var onPath = (frame.path || []).indexOf(n.id) !== -1;

      var stroke = isGoal ? '#38bdf8' : isAct ? '#ffb84d' : onPath ? '#38bdf8' : isVis ? '#3dd6a5' : isFront ? '#a78bfa' : '#64748b';
      var fill = isGoal ? '#0f344d' : isAct ? '#453214' : onPath ? '#14334b' : isVis ? '#12382c' : isFront ? '#2b2447' : '#1e2430';
      var sw = (isAct || isGoal || onPath) ? 2.8 : 1.7;

      var badge = isGoal ? 'G' : isAct ? 'A' : isVis ? 'V' : isFront ? 'F' : '';
      var lbl = n.label || n.id;
      var fontSize = lbl.length > 6 ? 10 : lbl.length > 3 ? 12 : 14;

      parts.push('<g transform="translate(' + n.x + ',' + n.y + ')">');
      parts.push('<circle r="' + rNode + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + sw + '"/>');
      parts.push('<text text-anchor="middle" dominant-baseline="central" fill="#edf1f7" font-size="' + fontSize + '" font-weight="700">' + esc(lbl) + '</text>');

      if (badge) {
        parts.push('<circle cx="' + (rNode - 2) + '" cy="' + (-rNode + 2) + '" r="8" fill="#16181d" stroke="' + stroke + '" stroke-width="1.3"/>');
        parts.push('<text x="' + (rNode - 2) + '" y="' + (-rNode + 2) + '" text-anchor="middle" dominant-baseline="central" fill="' + stroke + '" font-size="9" font-weight="800">' + badge + '</text>');
      }

      // Heuristic / A* score pill underneath node
      var sc = frame.scores && frame.scores[n.id];
      if (n.h != null || sc) {
        var pillText = sc && sc.g != null && frame.phase && frame.phase.indexOf('A*') !== -1
          ? 'f=' + sc.f + ' (' + sc.g + '+' + sc.h + ')'
          : (n.h != null ? 'h=' + n.h : '');
        if (pillText) {
          var pw = Math.max(36, pillText.length * 6.5 + 10);
          parts.push('<rect x="' + (-pw / 2) + '" y="' + (rNode + 5) + '" width="' + pw + '" height="17" rx="5" fill="#16181d" stroke="#334155" stroke-width="1"/>');
          parts.push('<text x="0" y="' + (rNode + 14) + '" text-anchor="middle" dominant-baseline="central" fill="#cbd5e1" font-size="10" font-weight="600">' + esc(pillText) + '</text>');
        }
      }
      parts.push('</g>');
    });

    svgEl.innerHTML = parts.join('');
  }

  /**
   * Render 4x4 Maze Grid with coordinates, obstacles, and Manhattan h(i,j).
   */
  function renderMaze(svgEl, frame) {
    var m = frame.maze;
    svgEl.setAttribute('viewBox', '0 0 760 360');
    var cellSize = 72;
    var startX = 230;
    var startY = 44;

    var blockedMap = {};
    m.blocked.forEach(function (b) { blockedMap[b[0] + '-' + b[1]] = true; });

    var parts = [];
    // Column headers 1..4
    for (var c = 1; c <= m.cols; c++) {
      parts.push('<text x="' + (startX + (c - 0.5) * cellSize) + '" y="' + (startY - 14) + '" text-anchor="middle" fill="#9aa6b8" font-size="13" font-weight="700">Στήλη ' + c + '</text>');
    }
    // Row headers 1..4
    for (var r = 1; r <= m.rows; r++) {
      parts.push('<text x="' + (startX - 18) + '" y="' + (startY + (r - 0.5) * cellSize) + '" text-anchor="end" dominant-baseline="central" fill="#9aa6b8" font-size="13" font-weight="700">Γραμμή ' + r + '</text>');
    }

    for (var row = 1; row <= m.rows; row++) {
      for (var col = 1; col <= m.cols; col++) {
        var k = row + '-' + col;
        var x = startX + (col - 1) * cellSize;
        var y = startY + (row - 1) * cellSize;
        var isBlocked = Boolean(blockedMap[k]);
        var isStart = row === m.start[0] && col === m.start[1];
        var isGoal = row === m.goal[0] && col === m.goal[1];
        var isActive = frame.activeCell === k;
        var isPath = (frame.pathCells || []).indexOf(k) !== -1;
        var isClosed = (frame.closedCells || []).indexOf(k) !== -1;
        var isFront = (frame.frontierCells || []).indexOf(k) !== -1;

        var fill = '#1e2430';
        var stroke = '#3b4558';
        var sw = 1.5;

        if (isBlocked) {
          fill = '#0c0e12';
          stroke = '#272c36';
        } else if (isActive) {
          fill = '#453214';
          stroke = '#ffb84d';
          sw = 3;
        } else if (isGoal && frame.goalFound) {
          fill = '#0f344d';
          stroke = '#38bdf8';
          sw = 3;
        } else if (isPath) {
          fill = '#15324a';
          stroke = '#38bdf8';
          sw = 2.4;
        } else if (isClosed) {
          fill = '#12382c';
          stroke = '#3dd6a5';
          sw = 2;
        } else if (isFront) {
          fill = '#2b2447';
          stroke = '#a78bfa';
          sw = 2;
        }

        parts.push('<rect x="' + x + '" y="' + y + '" width="' + (cellSize - 4) + '" height="' + (cellSize - 4) + '" rx="8" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + sw + '"/>');

        if (isBlocked) {
          parts.push('<line x1="' + (x + 12) + '" y1="' + (y + 12) + '" x2="' + (x + cellSize - 16) + '" y2="' + (y + cellSize - 16) + '" stroke="#334155" stroke-width="2"/>');
          parts.push('<line x1="' + (x + cellSize - 16) + '" y1="' + (y + 12) + '" x2="' + (x + 12) + '" y2="' + (y + cellSize - 16) + '" stroke="#334155" stroke-width="2"/>');
        } else {
          var hVal = Math.abs(row - m.goal[0]) + Math.abs(col - m.goal[1]);
          parts.push('<text x="' + (x + 8) + '" y="' + (y + 16) + '" fill="#9aa6b8" font-size="10" font-weight="600">(' + row + ',' + col + ')</text>');
          var centerLbl = isStart ? 'S' : isGoal ? 'F' : '';
          if (centerLbl) {
            parts.push('<text x="' + (x + (cellSize - 4) / 2) + '" y="' + (y + 37) + '" text-anchor="middle" dominant-baseline="central" fill="#ffffff" font-size="18" font-weight="800">' + centerLbl + '</text>');
          }
          parts.push('<text x="' + (x + cellSize - 10) + '" y="' + (y + cellSize - 12) + '" text-anchor="end" fill="#dfd7c8" font-size="11.5" font-weight="700">h=' + hVal + '</text>');
        }
      }
    }

    svgEl.innerHTML = parts.join('');
  }

  /**
   * Render Game Tree (Minimax / Alpha-Beta Pruning) with MAX/MIN shapes and pruned slashes.
   */
  function renderGameTree(svgEl, frame) {
    var tree = frame.tree;
    var w = tree.width || 1000;
    var h = tree.height || 410;
    svgEl.setAttribute('viewBox', '0 0 ' + w + ' ' + h);

    var nodeMap = {};
    tree.nodes.forEach(function (n) { nodeMap[n.id] = n; });
    var parts = [svgDefs()];

    // Level indicator labels on left margin
    if (tree.levelLabels) {
      tree.levelLabels.forEach(function (lbl) {
        parts.push('<text x="12" y="' + lbl.y + '" dominant-baseline="central" fill="#9aa6b8" font-size="11" font-weight="700">' + esc(lbl.text) + '</text>');
        parts.push('<line x1="70" y1="' + lbl.y + '" x2="' + (w - 15) + '" y2="' + lbl.y + '" stroke="#232936" stroke-dasharray="4 4" stroke-width="1"/>');
      });
    }

    // Draw edges
    tree.nodes.forEach(function (p) {
      (p.children || []).forEach(function (cid, idx) {
        var c = nodeMap[cid];
        if (!c) return;
        var edgeKey = p.id + '>' + cid;
        var isPruned = (frame.prunedEdges || []).indexOf(edgeKey) !== -1 || (frame.prunedNodes || []).indexOf(cid) !== -1;
        var isOpt = isPathEdge(frame.optimalPath, p.id, cid, false);
        var isAct = frame.activeEdge === edgeKey;

        var stroke = isPruned ? '#f87171' : isAct ? '#ffb84d' : isOpt ? '#38bdf8' : '#526178';
        var sw = (isOpt || isAct) ? 3 : 1.6;
        var dash = isPruned ? 'stroke-dasharray="5 4" opacity="0.45"' : '';

        parts.push('<line x1="' + p.x + '" y1="' + (p.y + 18) + '" x2="' + c.x + '" y2="' + (c.y - 18) + '" stroke="' + stroke + '" stroke-width="' + sw + '" ' + dash + '/>');

        if (isPruned) {
          var mx = (p.x + c.x) / 2;
          var my = (p.y + c.y) / 2;
          parts.push('<line x1="' + (mx - 8) + '" y1="' + (my - 8) + '" x2="' + (mx + 8) + '" y2="' + (my + 8) + '" stroke="#f87171" stroke-width="2.5"/>');
          parts.push('<line x1="' + (mx + 8) + '" y1="' + (my - 8) + '" x2="' + (mx - 8) + '" y2="' + (my + 8) + '" stroke="#f87171" stroke-width="2.5"/>');
        } else if (p.edgeLabels && p.edgeLabels[idx]) {
          var lx = (p.x + c.x) / 2;
          var ly = (p.y + c.y) / 2;
          parts.push('<rect x="' + (lx - 13) + '" y="' + (ly - 9) + '" width="26" height="16" rx="4" fill="#16181d" stroke="#334155"/>');
          parts.push('<text x="' + lx + '" y="' + (ly - 1) + '" text-anchor="middle" dominant-baseline="central" fill="#dfd7c8" font-size="10" font-weight="700">' + esc(p.edgeLabels[idx]) + '</text>');
        }
      });
    });

    // Draw nodes
    tree.nodes.forEach(function (n) {
      var isPruned = (frame.prunedNodes || []).indexOf(n.id) !== -1;
      var isAct = (frame.active || []).indexOf(n.id) !== -1;
      var isOpt = (frame.optimalPath || []).indexOf(n.id) !== -1;
      var val = frame.values && frame.values[n.id] != null ? frame.values[n.id] : (n.type === 'leaf' ? n.value : null);

      var stroke = isPruned ? '#f87171' : isAct ? '#ffb84d' : isOpt ? '#38bdf8' : val != null ? '#3dd6a5' : '#64748b';
      var fill = isPruned ? '#2a181c' : isAct ? '#453214' : isOpt ? '#11344d' : val != null ? '#12382c' : '#1e2430';
      var opacity = isPruned ? 'opacity="0.48"' : '';

      parts.push('<g transform="translate(' + n.x + ',' + n.y + ')" ' + opacity + '>');
      if (n.type === 'max') {
        // Upward triangle for MAX
        parts.push('<polygon points="0,-20 21,16 -21,16" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + (isAct || isOpt ? 2.6 : 1.7) + '"/>');
      } else if (n.type === 'min') {
        // Downward triangle for MIN
        parts.push('<polygon points="-21,-16 21,-16 0,20" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + (isAct || isOpt ? 2.6 : 1.7) + '"/>');
      } else {
        // Rounded box for Leaf
        parts.push('<rect x="-20" y="-15" width="40" height="30" rx="6" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + (isAct || isOpt ? 2.6 : 1.7) + '"/>');
      }

      var displayText = val != null ? String(val) : n.label;
      var textY = n.type === 'max' ? 4 : n.type === 'min' ? -3 : 0;
      parts.push('<text x="0" y="' + textY + '" text-anchor="middle" dominant-baseline="central" fill="#ffffff" font-size="12" font-weight="700">' + esc(displayText) + '</text>');

      // Label above or below node
      if (n.type === 'leaf') {
        parts.push('<text x="0" y="27" text-anchor="middle" fill="#9aa6b8" font-size="10.5" font-weight="600">' + esc(n.label) + '</text>');
      } else {
        parts.push('<text x="25" y="-10" fill="#dfd7c8" font-size="11" font-weight="700">' + esc(n.label) + '</text>');
      }

      // Alpha / Beta badge if available
      if (frame.alphas && frame.alphas[n.id] !== undefined && n.type !== 'leaf') {
        var aStr = frame.alphas[n.id] === -Infinity ? '-∞' : frame.alphas[n.id];
        var bStr = frame.betas[n.id] === Infinity ? '+∞' : frame.betas[n.id];
        parts.push('<text x="25" y="6" fill="#a78bfa" font-size="9.5" font-weight="600">[' + aStr + ',' + bStr + ']</text>');
      }

      parts.push('</g>');
    });

    svgEl.innerHTML = parts.join('');
  }

  /**
   * Render CSP Constraint Graph with live domains and assignments.
   */
  function renderCSP(svgEl, frame) {
    var csp = frame.csp;
    var w = csp.width || 960;
    var h = csp.height || 380;
    svgEl.setAttribute('viewBox', '0 0 ' + w + ' ' + h);

    var varMap = {};
    csp.vars.forEach(function (v) { varMap[v.id] = v; });

    var colorPalette = {
      R: { fill: '#7f1d1d', stroke: '#f87171', text: '#fee2e2' },
      G: { fill: '#14532d', stroke: '#4ade80', text: '#dcfce7' },
      B: { fill: '#1e3a8a', stroke: '#60a5fa', text: '#dbeafe' }
    };

    var parts = [svgDefs()];

    // Constraint edges
    csp.constraints.forEach(function (c) {
      var a = varMap[c.a];
      var b = varMap[c.b];
      if (!a || !b) return;
      var k1 = c.a + '>' + c.b;
      var k2 = c.b + '>' + c.a;
      var isAct = frame.activeArc === k1 || frame.activeArc === k2;
      var stroke = isAct ? '#ffb84d' : '#536278';
      parts.push('<line x1="' + a.x + '" y1="' + a.y + '" x2="' + b.x + '" y2="' + b.y + '" stroke="' + stroke + '" stroke-width="' + (isAct ? 3 : 1.7) + '"/>');
      if (c.label) {
        var mx = (a.x + b.x) / 2;
        var my = (a.y + b.y) / 2;
        parts.push('<rect x="' + (mx - 22) + '" y="' + (my - 10) + '" width="44" height="18" rx="4" fill="#16181d" stroke="' + stroke + '"/>');
        parts.push('<text x="' + mx + '" y="' + my + '" text-anchor="middle" dominant-baseline="central" fill="#dfd7c8" font-size="10.5" font-weight="600">' + esc(c.label) + '</text>');
      }
    });

    // Variable nodes
    csp.vars.forEach(function (v) {
      var dom = frame.domains[v.id] || v.domain;
      var asgn = frame.assigned && frame.assigned[v.id];
      var isAct = (frame.active || []).indexOf(v.id) !== -1;
      var isWipeout = (frame.prunedVars || []).indexOf(v.id) !== -1 || dom.length === 0;

      var fill = '#1e2430';
      var stroke = isWipeout ? '#f87171' : isAct ? '#ffb84d' : '#64748b';
      if (asgn && colorPalette[asgn]) {
        fill = colorPalette[asgn].fill;
        stroke = colorPalette[asgn].stroke;
      }

      parts.push('<g transform="translate(' + v.x + ',' + v.y + ')">');
      parts.push('<circle r="24" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + (isAct || isWipeout ? 3 : 2) + '"/>');
      parts.push('<text text-anchor="middle" dominant-baseline="central" fill="#ffffff" font-size="13" font-weight="700">' + esc(v.label || v.id) + '</text>');

      var domText = isWipeout ? '∅' : asgn ? asgn : '{' + dom.join(',') + '}';
      var pw = Math.max(38, domText.length * 7 + 12);
      parts.push('<rect x="' + (-pw / 2) + '" y="29" width="' + pw + '" height="18" rx="5" fill="#16181d" stroke="' + (isWipeout ? '#f87171' : '#3b4558') + '"/>');
      parts.push('<text x="0" y="38" text-anchor="middle" dominant-baseline="central" fill="' + (isWipeout ? '#fecaca' : '#cbd5e1') + '" font-size="10.5" font-weight="600">' + esc(domText) + '</text>');
      parts.push('</g>');
    });

    svgEl.innerHTML = parts.join('');
  }

  AILab.SvgGraph = {
    renderGraph: renderGraph,
    renderMaze: renderMaze,
    renderGameTree: renderGameTree,
    renderCSP: renderCSP
  };
})(window);
