(function (global) {
  'use strict';

  var AILab = global.AILab = global.AILab || {};
  var $ = function (id) { return document.getElementById(id); };

  var state = {
    view: 'lectures',
    lecId: '04',
    lecMode: 'bfs',
    frames: [],
    at: 0,
    timer: null,
    exFilter: 'all',
    exId: 'ex1-1',
    exParts: [],
    exRevealed: 0
  };

  function renderFrameToSvg(svgEl, frame) {
    if (!frame) return;
    if (frame.visualType === 'graph') {
      AILab.SvgGraph.renderGraph(svgEl, frame);
    } else if (frame.visualType === 'maze') {
      AILab.SvgGraph.renderMaze(svgEl, frame);
    } else if (frame.visualType === 'gametree') {
      AILab.SvgGraph.renderGameTree(svgEl, frame);
    } else if (frame.visualType === 'csp') {
      AILab.SvgGraph.renderCSP(svgEl, frame);
    } else if (frame.visualType === 'concept') {
      AILab.SvgConcepts.renderConcept(svgEl, frame);
    }
  }

  function renderChips(container, items) {
    container.replaceChildren();
    if (!items || !items.length) {
      var empty = document.createElement('span');
      empty.className = 'help';
      empty.textContent = 'Κενό';
      container.appendChild(empty);
      return;
    }
    items.forEach(function (item) {
      var chip = document.createElement('span');
      chip.className = 'chip' + (item.cls ? ' ' + item.cls : '');
      chip.textContent = item.label;
      if (item.meta) {
        var sm = document.createElement('small');
        sm.textContent = item.meta;
        chip.appendChild(sm);
      }
      container.appendChild(chip);
    });
  }

  function renderLegend(container, items) {
    container.replaceChildren();
    (items || []).forEach(function (l) {
      var sp = document.createElement('span');
      sp.style.setProperty('--c', l.color);
      sp.textContent = l.label;
      container.appendChild(sp);
    });
  }

  // ---------- Lectures Controller ----------

  function pauseLecture() {
    if (state.timer) {
      clearInterval(state.timer);
      state.timer = null;
    }
    $('lecPlay').textContent = 'Play';
  }

  function buildSprintMenu() {
    var menu = $('sprintMenu');
    menu.replaceChildren();
    AILab.Lectures.sprints.forEach(function (sp) {
      var grp = document.createElement('div');
      grp.className = 'sprint-group';
      var head = document.createElement('div');
      head.className = 'sprint-header';
      head.innerHTML = '<span>' + sp.title + '</span><span class="sprint-time">' + sp.time + '</span>';
      grp.appendChild(head);

      sp.lectures.forEach(function (id) {
        var lec = AILab.Lectures.lectures[id];
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'nav-item';
        btn.dataset.lecId = id;
        btn.innerHTML = '<span class="nav-item-top"><span class="navnum">' + lec.num + '</span><span>' + lec.short + '</span></span><small>' + lec.subShort + '</small>';
        btn.onclick = function () { selectLecture(id); };
        grp.appendChild(btn);
      });
      menu.appendChild(grp);
    });
  }

  function selectLecture(id, forcedMode) {
    pauseLecture();
    state.lecId = id;
    var lec = AILab.Lectures.lectures[id];
    state.lecMode = forcedMode || lec.modes[0].id;
    var isTheory = Boolean(lec.isTheory);

    document.querySelectorAll('#sprintMenu .nav-item').forEach(function (b) {
      b.setAttribute('aria-current', String(b.dataset.lecId === id));
    });

    $('lecEyebrow').textContent = lec.sprint + ' · Διάλεξη ' + lec.num;
    $('lecTitle').textContent = lec.title;
    $('lecSubtitle').textContent = lec.subtitle;
    $('lecNotice').textContent = lec.note;
    $('lecComplexity').textContent = lec.cost;

    // Takeaways
    var ul = document.createElement('ul');
    (lec.takeaways || []).forEach(function (t) {
      var li = document.createElement('li');
      li.textContent = t;
      ul.appendChild(li);
    });
    $('lecTakeaways').replaceChildren(ul);

    renderLegend($('lecLegend'), lec.legend);

    // Mode pills
    var modeBar = $('lecModeBar');
    modeBar.replaceChildren();
    lec.modes.forEach(function (m) {
      var pill = document.createElement('button');
      pill.type = 'button';
      pill.className = 'mode-pill';
      pill.textContent = m.label;
      pill.setAttribute('aria-pressed', String(m.id === state.lecMode));
      pill.onclick = function () { selectLecture(id, m.id); };
      modeBar.appendChild(pill);
    });

    // Toggle static theory mode vs interactive stepping mode
    $('kbdHints').classList.toggle('hidden', isTheory);
    $('lecRow1Wrap').classList.toggle('hidden', isTheory);
    $('lecRow2Wrap').classList.toggle('hidden', isTheory);
    $('lecExplainWrap').classList.toggle('hidden', isTheory);
    $('lecTransportWrap').classList.toggle('hidden', isTheory);
    $('lecStatusWrap').classList.toggle('hidden', isTheory);
    $('lecTheoryCards').classList.toggle('hidden', !isTheory);
    $('lecCodeTitle').textContent = isTheory ? 'Σύνοψη Ενότητας' : 'Algorithm Sketch';

    if (isTheory) {
      var tcBox = $('lecTheoryCards');
      tcBox.replaceChildren();
      (lec.theoryCards || []).forEach(function (card) {
        var el = document.createElement('div');
        el.className = 'theory-card';
        el.innerHTML =
          '<div class="theory-card-tag">' + card.tag + '</div>' +
          '<div class="theory-card-title">' + card.title + '</div>' +
          '<div class="theory-card-body">' + card.body + '</div>';
        tcBox.appendChild(el);
      });
    }

    state.frames = lec.buildFrames(state.lecMode) || [];
    state.at = 0;
    updateLectureFrame();
  }

  function updateLectureFrame() {
    if (!state.frames.length) return;
    var f = state.frames[state.at];
    var lec = AILab.Lectures.lectures[state.lecId];
    var isTheory = Boolean(lec.isTheory);

    renderFrameToSvg($('lecSvg'), f);
    $('lecPhase').textContent = f.phase || 'Επισκόπηση';

    // Pseudocode / summary block
    var codeBox = $('lecCode');
    codeBox.replaceChildren();
    lec.code.forEach(function (lineText, idx) {
      var div = document.createElement('div');
      div.textContent = lineText;
      if (!isTheory && idx === f.line) div.className = 'current';
      codeBox.appendChild(div);
    });

    if (isTheory) return;

    $('lecStepTag').textContent = 'Βήμα ' + (state.at + 1) + ' από ' + state.frames.length;
    $('lecExplain').textContent = f.text || '';
    $('lecCounter').textContent = 'Βήμα ' + (state.at + 1) + ' / ' + state.frames.length;

    $('lecScrub').max = Math.max(0, state.frames.length - 1);
    $('lecScrub').value = state.at;

    $('lecFirst').disabled = state.at === 0;
    $('lecPrev').disabled = state.at === 0;
    $('lecNext').disabled = state.at >= state.frames.length - 1;
    $('lecLast').disabled = state.at >= state.frames.length - 1;
    $('lecPlay').disabled = state.at >= state.frames.length - 1 && !state.timer;

    $('lecRow1Label').textContent = f.row1Label || 'Ενεργά στοιχεία';
    renderChips($('lecRow1Chips'), f.row1Chips);
    $('lecRow2Label').textContent = f.row2Label || 'Ιστορικό / Κατάσταση';
    renderChips($('lecRow2Chips'), f.row2Chips);

    var lo = state.at, hi = state.at;
    while (lo > 0 && state.frames[lo - 1].phase === f.phase) lo--;
    while (hi < state.frames.length - 1 && state.frames[hi + 1].phase === f.phase) hi++;
    $('lecPhaseCount').textContent = f.phase + ': ' + (state.at - lo + 1) + ' / ' + (hi - lo + 1);

    var jump = $('lecJump');
    jump.replaceChildren();
    var pIdx = 0;
    state.frames.forEach(function (fr, idx) {
      if (idx === 0 || fr.phase !== state.frames[idx - 1].phase) {
        var opt = document.createElement('option');
        opt.value = idx;
        opt.textContent = (++pIdx) + '. ' + fr.phase;
        opt.selected = idx === lo;
        jump.appendChild(opt);
      }
    });

    var statusParts = [];
    if (f.visited) statusParts.push('Εξετάστηκαν: ' + f.visited.length);
    if (f.frontier) statusParts.push('Frontier: ' + f.frontier.length);
    if (f.limit != null) statusParts.push('Όριο d=' + f.limit);
    if (f.goalFound) statusParts.push('Στόχος: ' + f.goalFound);
    $('lecStatus').textContent = statusParts.length ? statusParts.join(' · ') : f.phase;
  }

  function goLecture(idx) {
    var lec = AILab.Lectures.lectures[state.lecId];
    if (lec && lec.isTheory) return;
    pauseLecture();
    state.at = Math.max(0, Math.min(state.frames.length - 1, idx));
    updateLectureFrame();
  }

  // ---------- Chat-Style Exercises Controller ----------

  function buildExerciseFilters() {
    var box = $('exFilters');
    box.replaceChildren();
    AILab.Exercises.categories.forEach(function (cat) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'filter-btn';
      btn.textContent = cat.label;
      btn.setAttribute('aria-pressed', String(state.exFilter === cat.id));
      btn.onclick = function () {
        state.exFilter = cat.id;
        buildExerciseFilters();
        buildExerciseMenu();
        selectExercise(state.exId);
      };
      box.appendChild(btn);
    });
  }

  function buildExerciseMenu() {
    var menu = $('exMenu');
    menu.replaceChildren();
    var filtered = AILab.Exercises.items.filter(function (ex) {
      return state.exFilter === 'all' || ex.category === state.exFilter;
    });

    if (filtered.length && !filtered.some(function (x) { return x.id === state.exId; })) {
      state.exId = filtered[0].id;
    }

    filtered.forEach(function (ex) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'nav-item';
      btn.dataset.exId = ex.id;
      btn.setAttribute('aria-current', String(ex.id === state.exId));
      btn.innerHTML = '<span class="nav-item-top"><span>' + ex.title + '</span></span><small>' + ex.source + '</small>';
      btn.onclick = function () { selectExercise(ex.id); };
      menu.appendChild(btn);
    });
  }

  function selectExercise(exId) {
    state.exId = exId;
    var ex = AILab.Exercises.items.find(function (x) { return x.id === exId; }) || AILab.Exercises.items[0];

    document.querySelectorAll('#exMenu .nav-item').forEach(function (b) {
      b.setAttribute('aria-current', String(b.dataset.exId === ex.id));
    });

    $('exEyebrow').textContent = ex.source;
    $('exTitle').textContent = ex.title;
    $('exHeaderBody').innerHTML = ex.headerHtml;

    state.exParts = ex.buildParts();
    state.exRevealed = 0; // Start showing full header + image before user reveals part (a)
    renderExerciseFeed(false);
    if ($('exHeaderCard').scrollIntoView) {
      $('exHeaderCard').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function buildPartCard(part) {
    var card = document.createElement('article');
    card.className = 'ex-part-card';

    var head = document.createElement('div');
    head.className = 'ex-part-head';
    head.innerHTML =
      '<span class="ex-part-badge">' + part.badge + '</span>' +
      '<span class="ex-part-title">' + part.title + '</span>';
    card.appendChild(head);

    var body = document.createElement('div');
    body.className = 'ex-part-body';

    if (part.bodyHtml) {
      var prose = document.createElement('div');
      prose.innerHTML = part.bodyHtml;
      body.appendChild(prose);
    }

    if (part.frame) {
      var svgWrap = document.createElement('div');
      svgWrap.className = 'ex-part-svg-wrap';
      var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('role', 'img');
      svg.setAttribute('aria-label', part.title);
      svgWrap.appendChild(svg);
      renderFrameToSvg(svg, part.frame);
      body.appendChild(svgWrap);
    }

    if (part.tableHeaders && part.tableRows) {
      var scroll = document.createElement('div');
      scroll.className = 'table-scroll';
      var tbl = document.createElement('table');
      tbl.className = 'trace-table';

      var thead = document.createElement('thead');
      var htr = document.createElement('tr');
      part.tableHeaders.forEach(function (h) {
        var th = document.createElement('th');
        th.textContent = h;
        htr.appendChild(th);
      });
      thead.appendChild(htr);
      tbl.appendChild(thead);

      var tbody = document.createElement('tbody');
      part.tableRows.forEach(function (row) {
        var tr = document.createElement('tr');
        if (row.isGoal) tr.className = 'goal-row';
        row.cells.forEach(function (c) {
          var td = document.createElement('td');
          td.textContent = String(c);
          tr.appendChild(td);
        });
        tbody.appendChild(tr);
      });
      tbl.appendChild(tbody);
      scroll.appendChild(tbl);
      body.appendChild(scroll);
    }

    if (part.resultText) {
      var res = document.createElement('div');
      res.className = 'ex-part-result';
      res.textContent = part.resultText;
      body.appendChild(res);
    }

    card.appendChild(body);
    return card;
  }

  function renderExerciseFeed(scrollToNewest) {
    var feed = $('exChatFeed');
    var total = state.exParts.length;
    var count = Math.max(0, Math.min(total, state.exRevealed));

    feed.replaceChildren();
    var lastCard = null;
    for (var i = 0; i < count; i++) {
      lastCard = buildPartCard(state.exParts[i]);
      feed.appendChild(lastCard);
    }

    $('exStepCounter').textContent = count + ' / ' + total + ' μέρη';
    $('exStepPrev').disabled = count <= 0;
    $('exStepNext').disabled = count >= total;
    $('exStepReset').disabled = count <= 0;
    $('exStepAll').disabled = count >= total;

    if (count < total) {
      $('exStepNext').textContent = 'Αποκάλυψη: ' + state.exParts[count].badge + ' →';
    } else {
      $('exStepNext').textContent = 'Ολοκληρώθηκε';
    }

    if (scrollToNewest && lastCard && lastCard.scrollIntoView) {
      lastCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  // ---------- View Switching & Global Bindings ----------

  function switchView(view) {
    pauseLecture();
    state.view = view;
    $('tabLectures').setAttribute('aria-selected', String(view === 'lectures'));
    $('tabExercises').setAttribute('aria-selected', String(view === 'exercises'));
    $('lecturesView').classList.toggle('hidden', view !== 'lectures');
    $('exercisesView').classList.toggle('hidden', view !== 'exercises');

    if (view === 'exercises') {
      $('kbdHints').classList.remove('hidden');
      if (!state.exParts.length) {
        selectExercise(state.exId);
      }
    } else {
      var lec = AILab.Lectures.lectures[state.lecId];
      $('kbdHints').classList.toggle('hidden', Boolean(lec && lec.isTheory));
    }
  }

  function bindEvents() {
    $('tabLectures').onclick = function () { switchView('lectures'); };
    $('tabExercises').onclick = function () { switchView('exercises'); };

    $('lecFirst').onclick = function () { goLecture(0); };
    $('lecPrev').onclick = function () { goLecture(state.at - 1); };
    $('lecNext').onclick = function () { goLecture(state.at + 1); };
    $('lecLast').onclick = function () { goLecture(state.frames.length - 1); };
    $('lecScrub').oninput = function (e) { goLecture(Number(e.target.value)); };
    $('lecJump').onchange = function (e) { goLecture(Number(e.target.value)); };
    $('lecPlay').onclick = function () {
      if (state.timer) {
        pauseLecture();
        return;
      }
      $('lecPlay').textContent = 'Pause';
      state.timer = setInterval(function () {
        if (state.at >= state.frames.length - 1) {
          pauseLecture();
          updateLectureFrame();
          return;
        }
        state.at++;
        updateLectureFrame();
      }, 1100);
    };

    $('exStepPrev').onclick = function () {
      if (state.exRevealed > 0) {
        state.exRevealed--;
        renderExerciseFeed(false);
      }
    };
    $('exStepNext').onclick = function () {
      if (state.exRevealed < state.exParts.length) {
        state.exRevealed++;
        renderExerciseFeed(true);
      }
    };
    $('exStepAll').onclick = function () {
      state.exRevealed = state.exParts.length;
      renderExerciseFeed(true);
    };
    $('exStepReset').onclick = function () {
      state.exRevealed = 0;
      renderExerciseFeed(false);
      if ($('exHeaderCard').scrollIntoView) {
        $('exHeaderCard').scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    document.addEventListener('keydown', function (e) {
      if (e.altKey || e.ctrlKey || e.metaKey || e.target.closest('input,select,textarea,[contenteditable=true]')) return;
      if (state.view === 'lectures') {
        var lec = AILab.Lectures.lectures[state.lecId];
        if (lec && lec.isTheory) return;
        if (e.key === 'ArrowRight') { e.preventDefault(); goLecture(state.at + 1); }
        else if (e.key === 'ArrowLeft') { e.preventDefault(); goLecture(state.at - 1); }
        else if (e.key === 'Home') { e.preventDefault(); goLecture(0); }
        else if (e.key === 'End') { e.preventDefault(); goLecture(state.frames.length - 1); }
      } else {
        if (e.key === 'ArrowRight') { e.preventDefault(); $('exStepNext').click(); }
        else if (e.key === 'ArrowLeft') { e.preventDefault(); $('exStepPrev').click(); }
        else if (e.key === 'Home') { e.preventDefault(); $('exStepReset').click(); }
        else if (e.key === 'End') { e.preventDefault(); $('exStepAll').click(); }
      }
    });
  }

  function init() {
    buildSprintMenu();
    buildExerciseFilters();
    buildExerciseMenu();
    bindEvents();
    selectLecture('04');
  }

  init();
})(window);
