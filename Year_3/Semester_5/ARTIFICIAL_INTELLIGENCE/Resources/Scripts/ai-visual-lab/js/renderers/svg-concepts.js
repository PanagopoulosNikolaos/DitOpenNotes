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

  function renderConcept(svgEl, frame) {
    var kind = frame.conceptKind;
    var d = frame.data || {};
    svgEl.setAttribute('viewBox', '0 0 960 380');

    if (kind === 'quadrant') return renderQuadrant(svgEl, d);
    if (kind === 'turing') return renderTuring(svgEl, d);
    if (kind === 'timeline') return renderTimeline(svgEl, d);
    if (kind === 'paradigmCompare') return renderParadigmCompare(svgEl, d);
    if (kind === 'kbAgent') return renderKbAgent(svgEl, d);
    if (kind === 'cnfPipeline') return renderCnfPipeline(svgEl, d);
    if (kind === 'resolutionDag') return renderResolutionDag(svgEl, d);
    if (kind === 'chainingGraph') return renderChainingGraph(svgEl, d);
    if (kind === 'nonMonotonic') return renderNonMonotonic(svgEl, d);
    if (kind === 'semanticNet') return renderSemanticNet(svgEl, d);
    if (kind === 'expertSystem') return renderExpertSystem(svgEl, d);
  }

  function renderQuadrant(svgEl, d) {
    var cells = [
      { title: 'Thinking Humanly', sub: 'Cognitive Modeling & Ενδοσκόπηση', x: 140, y: 75 },
      { title: 'Thinking Rationally', sub: 'Laws of Thought (Τυπική Λογική)', x: 540, y: 75 },
      { title: 'Acting Humanly', sub: 'Turing Test (NLP, KR, Reasoning, ML)', x: 140, y: 220 },
      { title: 'Acting Rationally', sub: 'Rational Agent (PEAS · Κυρίαρχο)', x: 540, y: 220 }
    ];
    var parts = [
      '<text x="320" y="42" text-anchor="middle" fill="#9aa6b8" font-size="13" font-weight="700">HUMAN-CENTERED (Μίμηση ανθρώπου)</text>',
      '<text x="720" y="42" text-anchor="middle" fill="#5c9aff" font-size="13" font-weight="700">RATIONALITY (Ορθολογικότητα)</text>',
      '<text x="70" y="140" text-anchor="middle" fill="#9aa6b8" font-size="13" font-weight="700">THINKING</text>',
      '<text x="70" y="285" text-anchor="middle" fill="#9aa6b8" font-size="13" font-weight="700">ACTING</text>'
    ];
    cells.forEach(function (c, idx) {
      var act = d.activeCell === idx;
      var fill = act ? '#143252' : '#1e2430';
      var stroke = act ? '#2e7bff' : '#3b4558';
      parts.push('<rect x="' + c.x + '" y="' + c.y + '" width="360" height="122" rx="12" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + (act ? 3 : 1.5) + '"/>');
      parts.push('<text x="' + (c.x + 180) + '" y="' + (c.y + 48) + '" text-anchor="middle" fill="#ffffff" font-size="17" font-weight="700">' + esc(c.title) + '</text>');
      parts.push('<text x="' + (c.x + 180) + '" y="' + (c.y + 82) + '" text-anchor="middle" fill="#dfd7c8" font-size="13">' + esc(c.sub) + '</text>');
    });
    svgEl.innerHTML = parts.join('');
  }

  function renderTuring(svgEl, d) {
    var parts = [
      '<rect x="70" y="70" width="210" height="220" rx="12" fill="#1e2430" stroke="#3dd6a5" stroke-width="2"/>',
      '<text x="175" y="110" text-anchor="middle" fill="#3dd6a5" font-size="15" font-weight="700">Human (B)</text>',
      '<text x="175" y="145" text-anchor="middle" fill="#cbd5e1" font-size="12.5">Απαντά ειλικρινά</text>',

      '<rect x="70" y="70" width="210" height="220" rx="12" fill="none"/>',
      '<rect x="375" y="95" width="210" height="170" rx="12" fill="#143252" stroke="#ffb84d" stroke-width="2.4"/>',
      '<text x="480" y="140" text-anchor="middle" fill="#ffb84d" font-size="15" font-weight="700">Interrogator (C)</text>',
      '<text x="480" y="175" text-anchor="middle" fill="#edf1f7" font-size="12.5">Μόνο Teletype (Κείμενο)</text>',
      '<text x="480" y="200" text-anchor="middle" fill="#9aa6b8" font-size="11.5">Δεν βλέπει ποιος απαντά</text>',

      '<rect x="680" y="70" width="210" height="220" rx="12" fill="#1e2430" stroke="#a78bfa" stroke-width="2"/>',
      '<text x="785" y="110" text-anchor="middle" fill="#a78bfa" font-size="15" font-weight="700">Machine (A)</text>',
      '<text x="785" y="145" text-anchor="middle" fill="#cbd5e1" font-size="12.5">NLP · KR · Reasoning · ML</text>',

      '<line x1="280" y1="180" x2="375" y2="180" stroke="#3dd6a5" stroke-width="2.5" stroke-dasharray="5 4"/>',
      '<line x1="585" y1="180" x2="680" y2="180" stroke="#a78bfa" stroke-width="2.5" stroke-dasharray="5 4"/>',

      '<rect x="200" y="312" width="560" height="44" rx="8" fill="#1a1d24" stroke="#414b5f"/>',
      '<text x="480" y="334" text-anchor="middle" dominant-baseline="central" fill="#dfd7c8" font-size="13" font-weight="600">' +
        esc(d.highlight === 'critique' ? 'Total Turing Test: +Computer Vision & Robotics | Chinese Room: Σύνταξη ≠ Σημασία' : 'Επιτυχία: Ο ανακριτής (C) δεν ξεχωρίζει τη μηχανή (A) από τον άνθρωπο (B)') +
      '</text>'
    ];
    svgEl.innerHTML = parts.join('');
  }

  function renderTimeline(svgEl, d) {
    var nodes = [
      { yr: '1956', lbl: 'Dartmouth', sub: 'LISP & GOFAI', x: 100 },
      { yr: '1974', lbl: '1st Winter', sub: 'XOR & Explosion', x: 290 },
      { yr: '1980', lbl: 'Expert Sys', sub: 'MYCIN / Rules', x: 480 },
      { yr: '1987', lbl: '2nd Winter', sub: 'LISP Collapse', x: 670 },
      { yr: '2012+', lbl: 'Deep Learning', sub: 'Neural + Search', x: 860 }
    ];
    var parts = ['<line x1="80" y1="185" x2="880" y2="185" stroke="#414b5f" stroke-width="4"/>'];
    nodes.forEach(function (n, idx) {
      var act = d.activeIdx === idx;
      var fill = act ? '#2e7bff' : '#1e2430';
      var stroke = act ? '#93c5fd' : '#64748b';
      parts.push('<circle cx="' + n.x + '" cy="185" r="' + (act ? 16 : 11) + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="3"/>');
      parts.push('<rect x="' + (n.x - 76) + '" y="70" width="152" height="82" rx="10" fill="' + (act ? '#143252' : '#1e2430') + '" stroke="' + stroke + '" stroke-width="' + (act ? 2.5 : 1.4) + '"/>');
      parts.push('<text x="' + n.x + '" y="95" text-anchor="middle" fill="#5c9aff" font-size="13" font-weight="800">' + esc(n.yr) + '</text>');
      parts.push('<text x="' + n.x + '" y="118" text-anchor="middle" fill="#ffffff" font-size="14" font-weight="700">' + esc(n.lbl) + '</text>');
      parts.push('<text x="' + n.x + '" y="138" text-anchor="middle" fill="#9aa6b8" font-size="11.5">' + esc(n.sub) + '</text>');
    });
    svgEl.innerHTML = parts.join('');
  }

  function renderParadigmCompare(svgEl, d) {
    var sAct = d.focus === 'symbolic' || d.focus === 'both';
    var nAct = d.focus === 'neural' || d.focus === 'both';
    var parts = [
      '<rect x="70" y="55" width="380" height="250" rx="12" fill="' + (sAct ? '#143252' : '#1e2430') + '" stroke="' + (sAct ? '#38bdf8' : '#3b4558') + '" stroke-width="2.4"/>',
      '<text x="260" y="95" text-anchor="middle" fill="#38bdf8" font-size="18" font-weight="700">Symbolic AI (GOFAI)</text>',
      '<text x="260" y="135" text-anchor="middle" fill="#edf1f7" font-size="13.5">• Ρητά σύμβολα, LISP, Prolog, Rules</text>',
      '<text x="260" y="165" text-anchor="middle" fill="#edf1f7" font-size="13.5">• Υψηλή ερμηνευσιμότητα (Explainable)</text>',
      '<text x="260" y="195" text-anchor="middle" fill="#edf1f7" font-size="13.5">• Ιδανικό για Λογική & Αναζήτηση</text>',
      '<text x="260" y="235" text-anchor="middle" fill="#f87171" font-size="13">− Εύθραυστο (Brittle) σε θόρυβο</text>',
      '<text x="260" y="262" text-anchor="middle" fill="#f87171" font-size="13">− Knowledge Acquisition Bottleneck</text>',

      '<rect x="510" y="55" width="380" height="250" rx="12" fill="' + (nAct ? '#1b352c' : '#1e2430') + '" stroke="' + (nAct ? '#3dd6a5' : '#3b4558') + '" stroke-width="2.4"/>',
      '<text x="700" y="95" text-anchor="middle" fill="#3dd6a5" font-size="18" font-weight="700">Connectionist (Neural)</text>',
      '<text x="700" y="135" text-anchor="middle" fill="#edf1f7" font-size="13.5">• Κατανεμημένα βάρη & Δεδομένα</text>',
      '<text x="700" y="165" text-anchor="middle" fill="#edf1f7" font-size="13.5">• Ισχυρό σε Vision, NLP, Pattern Rec.</text>',
      '<text x="700" y="195" text-anchor="middle" fill="#edf1f7" font-size="13.5">• Ανθεκτικό σε θόρυβο & γενίκευση</text>',
      '<text x="700" y="235" text-anchor="middle" fill="#f87171" font-size="13">− Black Box (Χαμηλή εξηγησιμότητα)</text>',
      '<text x="700" y="262" text-anchor="middle" fill="#f87171" font-size="13">− Υψηλές απαιτήσεις δεδομένων/GPU</text>',

      '<rect x="260" y="325" width="440" height="36" rx="8" fill="#1a1d24" stroke="#414b5f"/>',
      '<text x="480" y="343" text-anchor="middle" dominant-baseline="central" fill="#dfd7c8" font-size="13" font-weight="600">Neuro-Symbolic AI: Νευρωνική Αντίληψη + Συμβολικός Συλλογισμός</text>'
    ];
    svgEl.innerHTML = parts.join('');
  }

  function renderKbAgent(svgEl, d) {
    var st = d.step || 0;
    var parts = [
      '<rect x="60" y="120" width="160" height="90" rx="10" fill="#1e2430" stroke="' + (st === 1 ? '#ffb84d' : '#414b5f') + '" stroke-width="2"/>',
      '<text x="140" y="158" text-anchor="middle" fill="#ffffff" font-size="15" font-weight="700">Environment</text>',
      '<text x="140" y="182" text-anchor="middle" fill="#9aa6b8" font-size="12">Sensors / Actuators</text>',

      '<rect x="330" y="65" width="240" height="115" rx="12" fill="' + (st >= 1 ? '#143252' : '#1e2430') + '" stroke="#2e7bff" stroke-width="2.2"/>',
      '<text x="450" y="108" text-anchor="middle" fill="#ffffff" font-size="16" font-weight="700">Knowledge Base (KB)</text>',
      '<text x="450" y="135" text-anchor="middle" fill="#cbd5e1" font-size="12">Δηλωτικές Προτάσεις (Sentences)</text>',

      '<rect x="330" y="220" width="240" height="100" rx="12" fill="' + (st >= 2 ? '#12382c' : '#1e2430') + '" stroke="#3dd6a5" stroke-width="2.2"/>',
      '<text x="450" y="260" text-anchor="middle" fill="#ffffff" font-size="16" font-weight="700">Inference Engine</text>',
      '<text x="450" y="286" text-anchor="middle" fill="#cbd5e1" font-size="12">TELL / ASK · Sound & Complete</text>',

      '<rect x="650" y="95" width="250" height="190" rx="12" fill="#1a1d24" stroke="' + (st >= 2 ? '#a78bfa' : '#414b5f') + '" stroke-width="2"/>',
      '<text x="775" y="126" text-anchor="middle" fill="#a78bfa" font-size="14" font-weight="700">Entailment: KB ⊨ α</text>',
      '<ellipse cx="775" cy="205" rx="85" ry="55" fill="rgba(46,123,255,0.12)" stroke="#5c9aff" stroke-width="1.8"/>',
      '<text x="775" y="166" text-anchor="middle" fill="#93c5fd" font-size="11.5">M(α)</text>',
      '<ellipse cx="775" cy="214" rx="46" ry="28" fill="rgba(61,214,165,0.22)" stroke="#3dd6a5" stroke-width="1.8"/>',
      '<text x="775" y="214" text-anchor="middle" dominant-baseline="central" fill="#ffffff" font-size="12" font-weight="700">M(KB)</text>',

      '<line x1="220" y1="145" x2="330" y2="122" stroke="#ffb84d" stroke-width="2.2"/>',
      '<text x="275" y="122" text-anchor="middle" fill="#ffb84d" font-size="11.5" font-weight="700">TELL</text>',
      '<line x1="330" y1="255" x2="220" y2="185" stroke="#3dd6a5" stroke-width="2.2"/>',
      '<text x="275" y="236" text-anchor="middle" fill="#3dd6a5" font-size="11.5" font-weight="700">ASK</text>',
      '<line x1="450" y1="180" x2="450" y2="220" stroke="#9aa6b8" stroke-width="2"/>'
    ];
    svgEl.innerHTML = parts.join('');
  }

  function renderCnfPipeline(svgEl, d) {
    var stages = d.stages || [];
    var parts = [];
    stages.forEach(function (st, idx) {
      var x = 45 + idx * 226;
      var fill = st.isFinal ? '#12382c' : st.active ? '#143252' : st.done ? '#1e2430' : '#171a21';
      var stroke = st.isFinal ? '#3dd6a5' : st.active ? '#2e7bff' : st.done ? '#3dd6a5' : '#334155';
      parts.push('<rect x="' + x + '" y="95" width="200" height="170" rx="12" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + (st.active ? 2.8 : 1.6) + '"/>');
      parts.push('<text x="' + (x + 100) + '" y="130" text-anchor="middle" fill="#9aa6b8" font-size="12.5" font-weight="700">' + esc(st.title) + '</text>');
      parts.push('<text x="' + (x + 100) + '" y="190" text-anchor="middle" fill="#ffffff" font-size="14.5" font-weight="700">' + esc(st.expr) + '</text>');
      if (idx < stages.length - 1) {
        parts.push('<line x1="' + (x + 202) + '" y1="180" x2="' + (x + 224) + '" y2="180" stroke="#5c9aff" stroke-width="2.5"/>');
      }
    });
    svgEl.innerHTML = parts.join('');
  }

  function renderResolutionDag(svgEl, d) {
    var clauses = d.clauses || [];
    var byLevel = { 0: [], 1: [], 2: [] };
    clauses.forEach(function (c) {
      var lvl = c.level || 0;
      if (!byLevel[lvl]) byLevel[lvl] = [];
      byLevel[lvl].push(c);
    });

    var pos = {};
    [0, 1, 2].forEach(function (lvl) {
      var list = byLevel[lvl] || [];
      var y = 65 + lvl * 120;
      var stepX = 900 / Math.max(1, list.length);
      list.forEach(function (c, idx) {
        pos[c.id] = { x: 30 + stepX * (idx + 0.5), y: y, item: c };
      });
    });

    var parts = [];
    (d.links || []).forEach(function (lnk) {
      var a = pos[lnk[0]];
      var b = pos[lnk[1]];
      if (!a || !b) return;
      parts.push('<line x1="' + a.x + '" y1="' + (a.y + 22) + '" x2="' + b.x + '" y2="' + (b.y - 22) + '" stroke="#5c9aff" stroke-width="2"/>');
    });

    Object.keys(pos).forEach(function (id) {
      var p = pos[id];
      var c = p.item;
      var wBox = Math.min(260, Math.max(120, c.text.length * 7.8 + 20));
      var fill = c.isBox ? '#12382c' : c.isNegGoal ? '#3b1c24' : c.active ? '#453214' : c.used ? '#143252' : '#1e2430';
      var stroke = c.isBox ? '#3dd6a5' : c.isNegGoal ? '#f87171' : c.active ? '#ffb84d' : c.used ? '#5c9aff' : '#414b5f';
      parts.push('<rect x="' + (p.x - wBox / 2) + '" y="' + (p.y - 22) + '" width="' + wBox + '" height="44" rx="8" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + (c.active || c.isBox ? 2.6 : 1.6) + '"/>');
      parts.push('<text x="' + p.x + '" y="' + p.y + '" text-anchor="middle" dominant-baseline="central" fill="#ffffff" font-size="12.5" font-weight="700">' + esc(c.text) + '</text>');
    });

    svgEl.innerHTML = parts.join('');
  }

  function renderChainingGraph(svgEl, d) {
    var nodes = [
      { id: 'A', label: 'A (Fact)', x: 140, y: 90 },
      { id: 'B', label: 'B (Fact)', x: 140, y: 210 },
      { id: 'C', label: 'C (Fact)', x: 360, y: 290 },
      { id: 'P', label: 'P', x: 430, y: 150 },
      { id: 'Q', label: 'Q (Goal)', x: 760, y: 210 }
    ];
    var edges = [
      { from: 'A', to: 'P' },
      { from: 'B', to: 'P' },
      { from: 'P', to: 'Q' },
      { from: 'C', to: 'Q' }
    ];
    var map = {};
    nodes.forEach(function (n) { map[n.id] = n; });
    var parts = [];
    edges.forEach(function (e) {
      var a = map[e.from], b = map[e.to];
      var key = e.from + '>' + e.to;
      var act = (d.activeEdges || []).indexOf(key) !== -1;
      parts.push('<line x1="' + a.x + '" y1="' + a.y + '" x2="' + b.x + '" y2="' + b.y + '" stroke="' + (act ? '#3dd6a5' : '#414b5f') + '" stroke-width="' + (act ? 3 : 1.8) + '"/>');
    });
    // AND-arc labels
    parts.push('<rect x="255" y="138" width="52" height="22" rx="5" fill="#16181d" stroke="#5c9aff"/>');
    parts.push('<text x="281" y="149" text-anchor="middle" dominant-baseline="central" fill="#93c5fd" font-size="11" font-weight="700">AND</text>');
    parts.push('<rect x="570" y="198" width="52" height="22" rx="5" fill="#16181d" stroke="#5c9aff"/>');
    parts.push('<text x="596" y="209" text-anchor="middle" dominant-baseline="central" fill="#93c5fd" font-size="11" font-weight="700">AND</text>');

    nodes.forEach(function (n) {
      var act = (d.activeNodes || []).indexOf(n.id) !== -1;
      var known = (d.knownNodes || []).indexOf(n.id) !== -1;
      var stroke = act ? '#ffb84d' : known ? '#3dd6a5' : '#64748b';
      var fill = act ? '#453214' : known ? '#12382c' : '#1e2430';
      parts.push('<rect x="' + (n.x - 58) + '" y="' + (n.y - 24) + '" width="116" height="48" rx="10" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + (act ? 2.8 : 1.8) + '"/>');
      parts.push('<text x="' + n.x + '" y="' + n.y + '" text-anchor="middle" dominant-baseline="central" fill="#ffffff" font-size="14" font-weight="700">' + esc(n.label) + '</text>');
    });
    svgEl.innerHTML = parts.join('');
  }

  function renderNonMonotonic(svgEl, d) {
    var parts = [
      '<rect x="50" y="45" width="380" height="80" rx="10" fill="#1e2430" stroke="#5c9aff" stroke-width="1.8"/>',
      '<text x="240" y="75" text-anchor="middle" fill="#93c5fd" font-size="13" font-weight="700">Κανόνας Default / Προτεραιότητα</text>',
      '<text x="240" y="102" text-anchor="middle" fill="#ffffff" font-size="13.5" font-weight="600">' + esc(d.defaultRule || '') + '</text>',

      '<rect x="50" y="150" width="380" height="150" rx="10" fill="#1a1d24" stroke="#414b5f" stroke-width="1.6"/>',
      '<text x="240" y="182" text-anchor="middle" fill="#dfd7c8" font-size="13.5" font-weight="700">Γνωστά Γεγονότα (KB Facts)</text>'
    ];
    (d.facts || []).forEach(function (f, i) {
      parts.push('<text x="240" y="' + (218 + i * 32) + '" text-anchor="middle" fill="#3dd6a5" font-size="14" font-weight="700">• ' + esc(f) + '</text>');
    });

    parts.push('<text x="690" y="42" text-anchor="middle" fill="#dfd7c8" font-size="14" font-weight="700">Κατάσταση Πεποιθήσεων (TMS Nodes)</text>');
    (d.beliefs || []).forEach(function (b, idx) {
      var y = 65 + idx * 72;
      var isOut = b.status === 'OUT';
      var isConf = b.status === 'CONFLICT';
      var stroke = isConf ? '#f87171' : isOut ? '#f87171' : '#3dd6a5';
      var fill = isConf ? '#3b1c24' : isOut ? '#221a1e' : '#12382c';
      parts.push('<rect x="480" y="' + y + '" width="430" height="58" rx="10" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.8"/>');
      parts.push('<text x="500" y="' + (y + 24) + '" fill="#ffffff" font-size="13.5" font-weight="700">' + esc(b.label) + '</text>');
      parts.push('<text x="500" y="' + (y + 44) + '" fill="#cbd5e1" font-size="11.5">' + esc(b.reason || '') + '</text>');
      parts.push('<rect x="820" y="' + (y + 15) + '" width="74" height="26" rx="6" fill="#16181d" stroke="' + stroke + '"/>');
      parts.push('<text x="857" y="' + (y + 28) + '" text-anchor="middle" dominant-baseline="central" fill="' + stroke + '" font-size="11" font-weight="800">' + esc(b.status) + '</text>');
    });
    svgEl.innerHTML = parts.join('');
  }

  function renderSemanticNet(svgEl, d) {
    var nodes = [
      { id: 'bird', lbl: 'Πτηνό', slot: 'DEFAULT: πετάει', x: 480, y: 70 },
      { id: 'canary', lbl: 'Καναρίνι', slot: 'χρώμα: κίτρινο', x: 250, y: 190 },
      { id: 'penguin', lbl: 'Πιγκουίνος', slot: 'OVERRIDE: δεν πετάει', x: 710, y: 190 },
      { id: 'tweety', lbl: 'Tweety (Obj)', slot: 'ιδιοκτήτης: Μαρία', x: 250, y: 315 }
    ];
    var parts = [
      '<line x1="250" y1="165" x2="460" y2="95" stroke="#5c9aff" stroke-width="2.2"/>',
      '<text x="340" y="120" fill="#93c5fd" font-size="11.5" font-weight="700">ISA</text>',
      '<line x1="710" y1="165" x2="500" y2="95" stroke="#ffb84d" stroke-width="2.2"/>',
      '<text x="615" y="120" fill="#ffb84d" font-size="11.5" font-weight="700">ISA</text>',
      '<line x1="250" y1="290" x2="250" y2="215" stroke="#3dd6a5" stroke-width="2.2"/>',
      '<text x="262" y="255" fill="#3dd6a5" font-size="11.5" font-weight="700">INSTANCE_OF</text>'
    ];
    nodes.forEach(function (n) {
      var hl = (d.focus === 'canary' && (n.id === 'tweety' || n.id === 'canary' || n.id === 'bird')) ||
               (d.focus === 'penguin' && n.id === 'penguin');
      var stroke = n.id === 'penguin' && d.focus === 'penguin' ? '#f87171' : hl ? '#3dd6a5' : '#414b5f';
      parts.push('<rect x="' + (n.x - 110) + '" y="' + (n.y - 26) + '" width="220" height="52" rx="10" fill="#1e2430" stroke="' + stroke + '" stroke-width="' + (hl ? 2.6 : 1.6) + '"/>');
      parts.push('<text x="' + n.x + '" y="' + (n.y - 6) + '" text-anchor="middle" fill="#ffffff" font-size="13.5" font-weight="700">' + esc(n.lbl) + '</text>');
      parts.push('<text x="' + n.x + '" y="' + (n.y + 14) + '" text-anchor="middle" fill="#dfd7c8" font-size="11.5">' + esc(n.slot) + '</text>');
    });
    if (d.query) {
      parts.push('<rect x="440" y="305" width="470" height="42" rx="8" fill="#143252" stroke="#2e7bff"/>');
      parts.push('<text x="675" y="326" text-anchor="middle" dominant-baseline="central" fill="#ffffff" font-size="13" font-weight="700">' + esc(d.query) + '</text>');
    }
    svgEl.innerHTML = parts.join('');
  }

  function renderExpertSystem(svgEl, d) {
    var st = d.stage || 'overview';
    var parts = [
      '<rect x="70" y="65" width="240" height="105" rx="12" fill="' + (st === 'match' ? '#143252' : '#1e2430') + '" stroke="#5c9aff" stroke-width="2"/>',
      '<text x="190" y="105" text-anchor="middle" fill="#ffffff" font-size="15" font-weight="700">Knowledge Base</text>',
      '<text x="190" y="132" text-anchor="middle" fill="#cbd5e1" font-size="12">Κανόνες IF-THEN</text>',

      '<rect x="70" y="210" width="240" height="105" rx="12" fill="' + (st === 'act' ? '#12382c' : '#1e2430') + '" stroke="#3dd6a5" stroke-width="2"/>',
      '<text x="190" y="250" text-anchor="middle" fill="#ffffff" font-size="15" font-weight="700">Working Memory</text>',
      '<text x="190" y="277" text-anchor="middle" fill="#cbd5e1" font-size="12">Τρέχοντα Γεγονότα (Facts)</text>',

      '<rect x="400" y="105" width="250" height="170" rx="14" fill="#1a1d24" stroke="#ffb84d" stroke-width="2.4"/>',
      '<text x="525" y="136" text-anchor="middle" fill="#ffb84d" font-size="15" font-weight="700">Inference Engine</text>',
      '<text x="525" y="168" text-anchor="middle" fill="' + (st === 'match' ? '#ffb84d' : '#9aa6b8') + '" font-size="13" font-weight="700">1. Match (Rete)</text>',
      '<text x="525" y="198" text-anchor="middle" fill="' + (st === 'resolve' ? '#ffb84d' : '#9aa6b8') + '" font-size="13" font-weight="700">2. Conflict Resolution</text>',
      '<text x="525" y="228" text-anchor="middle" fill="' + (st === 'act' ? '#3dd6a5' : '#9aa6b8') + '" font-size="13" font-weight="700">3. Act (Fire THEN)</text>',

      '<rect x="720" y="135" width="180" height="110" rx="12" fill="#1e2430" stroke="#a78bfa" stroke-width="2"/>',
      '<text x="810" y="178" text-anchor="middle" fill="#ffffff" font-size="14" font-weight="700">User & Explanation</text>',
      '<text x="810" y="206" text-anchor="middle" fill="#cbd5e1" font-size="12">"Γιατί;" & "Πώς;"</text>',

      '<line x1="310" y1="120" x2="400" y2="160" stroke="#5c9aff" stroke-width="2"/>',
      '<line x1="310" y1="260" x2="400" y2="215" stroke="#3dd6a5" stroke-width="2"/>',
      '<line x1="650" y1="190" x2="720" y2="190" stroke="#a78bfa" stroke-width="2"/>'
    ];
    svgEl.innerHTML = parts.join('');
  }

  AILab.SvgConcepts = {
    renderConcept: renderConcept
  };
})(window);
