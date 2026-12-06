/* Research Graph — loaded by index.html. */
(function () {
  'use strict';

  /* =================================================================
     GRAPH DATA — edit here.
     Domains (rectangles): x/y = center, w/h = size.
     Projects (ellipses):  x/y = center, rx/ry = radii.
     lines: text lines rendered inside the shape.
     ehhop: true adds the ★ marker (EHHOP Student-Run Free Clinic).
     links: [{ type: 'Pre-print', label: 'medRxiv 2026', url: 'https://...' }]
     ================================================================= */
  const DOMAINS = {
    liver: { label: 'Liver Disease', lines: ['LIVER DISEASE'], x: 250, y: 320, w: 230, h: 56 },
    ckm:   { label: 'Cardiovascular-Kidney-Metabolic Syndrome',
             lines: ['CARDIOVASCULAR-KIDNEY-', 'METABOLIC SYNDROME'], x: 800, y: 290, w: 300, h: 76 },
    ckd:   { label: 'Chronic Kidney Disease', lines: ['CHRONIC KIDNEY DISEASE'], x: 500, y: 520, w: 270, h: 56 }
  };

  const PROJECTS = {
    peth: {
      lines: ['Role of PEth testing', 'over AST/ALT at SRFC'],
      x: 300, y: 70, rx: 135, ry: 42, ehhop: true,
      title: 'Role of PEth testing over AST/ALT at a student-run free clinic',
      status: 'In progress',
      // TODO: replace with your own motivation / abstract
      motivation: [
        'Phosphatidylethanol (PEth) is a direct biomarker of alcohol use, whereas AST/ALT are indirect markers of liver injury. This project asks how PEth testing changes clinical decision-making relative to standard liver enzymes and self-reported alcohol consumption in an under-resourced free-clinic population.'
      ],
      links: []
    },
    maslRuleIn: {
      lines: ['Focused testing for', 'MASLD rule-in diagnosis'],
      x: 150, y: 195, rx: 105, ry: 40, ehhop: true,
      title: 'Focused testing for MASLD rule-in diagnosis',
      status: 'In progress',
      motivation: [
        'Metabolic dysfunction-associated steatotic liver disease (MASLD) is highly prevalent in low-income Hispanic populations, and previous "diagnosis by exclusion" guidelines were extensive yet expensive. Here, we evaluate whether a focused liver clinic work-up can rule-in MASLD diagnosis with high specificity and low cost.'
      ],
      links: [    { type: 'Paper',  label: 'In preparation for Digestive Diseases, 2027', url: 'https://www.mdpi.com/2073-4409/15/13/1190' },
                  { type: 'GitHub', label: 'Repo', url: 'https://github.com/vkanpa01/EHHOP-Liver-Clinic-focused-MASLD-workflow' }]
    },
    prevent: {
      lines: ['AST/ALT-modified PREVENT', 'for CVD risk prediction in MASLD'],
      x: 520, y: 190, rx: 150, ry: 36,
      title: 'AST/ALT-mediated PREVENT',
      status: 'In progress',
      motivation: [
        'The AHA PREVENT equations estimate cardiovascular risk from cardiovascular-kidney-metabolic factors. CVD is the most common cause of death for patients with MASLD, yet no liver-specific traits are included in the PREVENT equations. This project examines whether augmenting PREVENT with FIB-4 score or AST/ALT improve discrimination or calibration for CVD endpoint prediction among MASLD patients.'
      ],
      links: []
    },
    maslFibrosis: {
      lines: ['MASLD → severe liver disease', 'w/ proteomics'],
      x: 123, y: 430, rx: 120, ry: 38,
      title: 'MASLD → fibrosis with proteomics',
      status: 'In progress',
      motivation: ['MASLD patients who are at the greatest risk for progression to MASH, fibrosis, cirrhosis, HCC, and liver failure should be monitored for the earliest possible transition to MASH to initiate resmetirom or GLP-1 RA’s. However, population-wide screening tools (i.e FIB-4) and liver imaging (elastography, ultrasound) are poorly calibrated for pre-fibrotic risk stratification, and only detect chronic liver disease once fibrosis has begun.'],
      results: ['Here, we find that a panel of 20 proteins (measured 1-10 years before diagnosis) predicts which MASLD patients progress to downstream liver disease better than FIB-4 alone in the indeterminate zone (AUROC 0.815 v.s 0.616), which captures a third of all MASLD patients. This signal replicates in external cohorts, is selective to liver disease over CVD, and has causal evidence from AST/ALT GWAS MR.'],
      links: [    { type: 'Paper',  label: 'In preparation, Journal of Hepatology', url: 'temp' },
                  { type: 'GitHub', label: 'Repo', url: 'temp' }]
    },
    maslCvd: {
      lines: ['MASLD → CVD', 'w/ proteomics'],
      x: 350, y: 430, rx: 95, ry: 38,
      title: 'MASLD → cardiovascular disease with proteomics',
      status: 'In progress',
      motivation: ['We previously found that the AHA PREVENT risk equations underpredicts CVD risk among MASLD patients. Here, we will examine whether a panel of plasma proteins can improve CVD risk prediction among MASLD patients, and whether these proteins are causal for CVD endpoints.'],
      links: []
    },
    ckdProteomics: {
      lines: ['Plasma proteomic signature of', 'CKD onset and progression'],
      x: 390, y: 655, rx: 120, ry: 45,
      title: 'Population-scale plasma proteomics for CKD onset and progression',
      status: 'Doctoral thesis · Aug 2024 – present',
      motivation: [
        'Chronic kidney disease (CKD) affects more than 1 in 7 U.S. adults, yet as many as 9 in 10 affected individuals do not know they have it because clinical management rests on monitoring eGFR and albuminuria, biomarkers of residual kidney function that are subject to huge intrapatient variability and often remain normal until substantial damage has occurred.',
        'This project aims to address eGFR and UACR\'s limitations using population-scale plasma proteomics from UK Biobank, NIH All of Us, and the Kidney Precision Medicine Project. First, how does cardiometabolic context shape the molecular trajectory toward CKD onset and progression? Second, which CKD-associated molecular signatures reflect causal disease biology rather than downstream consequences of kidney injury, and what kidney cell states express them?',
      ],
      links: []
    },
    sglt2: {
      lines: ['Proteomic characterization of', 'SGLT2 inhibitor treatment response'],
      x: 640, y: 655, rx: 120, ry: 45,
      title: 'SGLT2 inhibitor treatment response prediction',
      status: 'In progress',
      motivation: ['This work builds on the plasma proteiomic CKD signature to propose molecular predictors of SGLT2 inhibitor treatment response, with the goal of enabling precision therapy for patients with CKD and comorbid diabetes.'],
      links: []
    },
    egfrVar: {
      lines: ['eGFR/uACR intrapatient', 'variability and treatment eligibility'],
      x: 840, y: 555, rx: 140, ry: 44,
      title: 'eGFR/uACR intra-patient variability and KDIGO staging',
      status: 'In progress',
      motivation: ['KDIGO risk categories integrate eGFR and UACR to guide kidney-protective therapy and nephrology referral, yet are often assigned from single measurements despite biological and analytical variability in both. We examined how often KDIGO risk category and treatment eligibility changes between short-term repeat tests in the All of Us database.'],
      results: ['Of 3,936 (7.6%) patients with a short-term repeat pair, 47% of moderate and 45% high risk patients changed categories, predominantly to lower risk tiers. Among patients not on guideline-directed therapies at baseline, 22–27% eligible for each drug at the first test no longer met criteria on repeat, as did 26% of those initially meeting nephrology referral criteria. Eligibility loss was most common in moderate-risk patients (41%), tiers where UACR variability alone drove 69% of reclassifications. With eGFR < 60, nephrology referral eligibility at the KFRE threshold changed in 14% of patients, similar to the KDIGO heatmap (16%).'],
      links: [
        { type: 'Paper',  label: 'In preparation, Kidney360', url: 'temp' },
        { type: 'GitHub', label: 'Repo', url: 'https://github.com/Huang-lab/AoU-KDIGO-intrapatient-variability' }
      ]
    },
    lipidomicCad: {
      lines: ['Platelet lipidomics in', 'coronary artery disease'],
      x: 860, y: 80, rx: 125, ry: 40,
      title: 'Lipidomic networks in acute vs. chronic coronary artery disease',
      status: 'Published',
      motivation: ['Platelet lipidomics offers a window into the specific thromboinflammatory responses to acute (ACS) versus chronic coronary syndromes (CCS). Here, untargeted platelet lipidomics from 19 ACS and 57 CCS patients were analyzed to characterize CAD subtype molecular differences.'],
      results: ['We found 81 lipid features significantly altered between ACS and CCS (FDR q < 0.05), predominantly involving phosphatidylcholines, lysophosphatidylcholines, and ceramides. Previous studies implicated ceramides in ACS risk stratification, and here we show species-specfic differences in platelet ceramides between ACS and CCS. Although untargeted lipidomics did not meaningfully outperform a routine clinical trait benchmark in ACS classification, phosphatidylcholine-trained models achieved modest gains in AUROC.'],
      links: [    { type: 'Paper',  label: 'Cells, 2026', url: 'https://www.mdpi.com/2073-4409/15/13/1190' },
                  { type: 'GitHub', label: 'Repo', url: 'https://github.com/vkanpa01/network-lipidomics-in-acute-coronary-syndrome' }]
    },
    aspirinPe: {
      lines: ['Aspirin prophylaxis and', 'preeclampsia risk'],
      x: 855, y: 445, rx: 125, ry: 38,
      title: 'Does aspirin prophlyaxis attenuate preeclampsia severity uniformly?',
      status: 'Submitted',
      motivation: [
        'Preeclampsia (PE) is a dangerous maternal hypertensive disorder that claims the lives of 50,000 mothers and 500,000 babies annually. The only treatment is pre-term delivery, so early detection and high PPV are essential. The American College of Obstetricians and Gynecologists (ACOG) recommends women with 1+ high-risk or 2+ moderate-risk factors initiate aspirin to promote placental reperfusion, but its effectiveness in attenuating PE severity is not well established.'
      ],
      results: ['Among 173 pregnant women recruited at an Irish maternity hospital for suspected or confirmed preterm PE, aspirin use was associated with significantly reduced odds of more severe PET outcomes (OR 0.30 [0.13–0.73], p=0.007), an association that did not vary significantly across risk strata (all interaction p>0.4). ACOG-defined risk groups themselves did not meaningfully discriminate severity (χ²=6.27, p=0.180), suggesting that the association may extend beyond women classified as high-risk by current guidelines, and that categorical risk factors may not fully discriminate risk of severe disease.'],
      links: [  { type: 'Paper',  label: 'Under review, Pregnancy Hypertension', url: 'temp' },
                { type: 'GitHub', label: 'Repo', url: 'https://github.com/vkanpa01/preeclampsia-severity-aspirin-prophylaxis' }]
    }
  };

  /* from → to. bend: curvature (+/-). style: 'double' for ⇒, 'dotted' for a dotted line. both: arrowheads both ends. */
  const EDGES = [
    { from: 'liver',      to: 'maslRuleIn',    bend: 0.15 },
    { from: 'liver',      to: 'prevent',       bend: -0.25 },
    { from: 'liver',      to: 'maslFibrosis',  bend: 0 },
    { from: 'liver',      to: 'maslCvd',       bend: 0 },
    { from: 'ckm',        to: 'prevent',       bend: 0.3 },
    { from: 'ckm',        to: 'ckd',           bend: 0.12 },
    { from: 'ckd',        to: 'ckdProteomics', bend: 0 },
    { from: 'ckd',        to: 'sglt2',         bend: 0 },
    { from: 'ckd',        to: 'egfrVar',       bend: 0, style: 'double' },
    { from: 'ckm',        to: 'lipidomicCad',  bend: -0.1 },
    { from: 'ckm',        to: 'aspirinPe',     bend: 0, style: 'dotted' },
    { from: 'prevent',    to: 'peth',          bend: 0.1 },
    { from: 'maslRuleIn', to: 'peth',          bend: -0.2, both: true }
  ];

  /* ================================================================= */

  const SVG_NS = 'http://www.w3.org/2000/svg';
  const svg = document.getElementById('research-graph');
  const edgeLayer = document.getElementById('edges');
  const nodeLayer = document.getElementById('nodes');
  const panel = document.getElementById('project-panel');
  const panelContent = document.getElementById('panel-content');
  const panelHint = document.getElementById('panel-hint');

  const nodes = {};
  Object.entries(DOMAINS).forEach(([id, d]) => nodes[id] = { ...d, id, kind: 'domain' });
  Object.entries(PROJECTS).forEach(([id, p]) => nodes[id] = { ...p, id, kind: 'project' });

  const neighbors = {};
  Object.keys(nodes).forEach(id => neighbors[id] = new Set());
  EDGES.forEach(e => { neighbors[e.from].add(e.to); neighbors[e.to].add(e.from); });

  function el(tag, attrs, parent) {
    const n = document.createElementNS(SVG_NS, tag);
    Object.entries(attrs || {}).forEach(([k, v]) => n.setAttribute(k, v));
    if (parent) parent.appendChild(n);
    return n;
  }

  // Point on a node's boundary in direction (dx, dy) from its center.
  function boundary(n, dx, dy, pad) {
    let t;
    if (n.kind === 'domain') {
      t = Math.min((n.w / 2) / Math.abs(dx || 1e-9), (n.h / 2) / Math.abs(dy || 1e-9));
    } else {
      t = 1 / Math.sqrt((dx / n.rx) ** 2 + (dy / n.ry) ** 2);
    }
    const len = Math.hypot(dx, dy);
    const extra = pad / len;
    return { x: n.x + dx * (t + extra), y: n.y + dy * (t + extra) };
  }

  /* ---- hand-drawn shape generators ---- */
  // Small deterministic PRNG (mulberry32) seeded from a string.
  function seededRandom(str) {
    let h = 1779033703;
    for (let i = 0; i < str.length; i++) h = Math.imul(h ^ str.charCodeAt(i), 3432918353), h = (h << 13) | (h >>> 19);
    return function () {
      h = (h + 0x6D2B79F5) | 0;
      let t = Math.imul(h ^ (h >>> 15), 1 | h);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  const jitter = (rand, amt) => (rand() - 0.5) * 2 * amt;

  // Smooth open path through points (Catmull-Rom → cubic Bézier).
  function smoothPath(pts) {
    let d = `M${pts[0].x.toFixed(1)},${pts[0].y.toFixed(1)}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
      const c1 = { x: p1.x + (p2.x - p0.x) / 6, y: p1.y + (p2.y - p0.y) / 6 };
      const c2 = { x: p2.x - (p3.x - p1.x) / 6, y: p2.y - (p3.y - p1.y) / 6 };
      d += ` C${c1.x.toFixed(1)},${c1.y.toFixed(1)} ${c2.x.toFixed(1)},${c2.y.toFixed(1)} ${p2.x.toFixed(1)},${p2.y.toFixed(1)}`;
    }
    return d;
  }

  // Ellipse drawn in one stroke that wobbles and overshoots its start, like a marker loop.
  function sketchEllipse(n, rand) {
    const start = rand() * Math.PI * 2;
    const sweep = Math.PI * 2 + 0.25 + rand() * 0.35;
    const ph1 = rand() * 6.28, ph2 = rand() * 6.28;
    const cx = n.x + jitter(rand, 1.5), cy = n.y + jitter(rand, 1.5);
    const drift = jitter(rand, 0.04);           // ends spiral slightly in or out
    const steps = 28, pts = [];
    for (let i = 0; i <= steps; i++) {
      const t = i / steps, a = start + sweep * t;
      const f = 1 + 0.03 * Math.sin(2 * a + ph1) + 0.015 * Math.sin(3 * a + ph2) + drift * t + jitter(rand, 0.006);
      pts.push({ x: cx + Math.cos(a) * n.rx * f, y: cy + Math.sin(a) * n.ry * f });
    }
    return smoothPath(pts);
  }

  // Rectangle drawn as four slightly bowed strokes whose ends overshoot the corners.
  function sketchRect(n, rand) {
    const hw = n.w / 2, hh = n.h / 2;
    const corners = [[-hw, -hh], [hw, -hh], [hw, hh], [-hw, hh]]
      .map(([dx, dy]) => ({ x: n.x + dx + jitter(rand, 2.5), y: n.y + dy + jitter(rand, 2.5) }));
    let d = '';
    for (let i = 0; i < 4; i++) {
      const a = corners[i], b = corners[(i + 1) % 4];
      const len = Math.hypot(b.x - a.x, b.y - a.y), ux = (b.x - a.x) / len, uy = (b.y - a.y) / len;
      const o1 = 1 + rand() * 6, o2 = 1 + rand() * 6;   // overshoot past each corner
      const s = { x: a.x - ux * o1, y: a.y - uy * o1 }, e = { x: b.x + ux * o2, y: b.y + uy * o2 };
      const bow = jitter(rand, 2.2), m = 0.35 + rand() * 0.3;
      const c = { x: s.x + (e.x - s.x) * m - uy * bow, y: s.y + (e.y - s.y) * m + ux * bow };
      d += `M${s.x.toFixed(1)},${s.y.toFixed(1)} Q${c.x.toFixed(1)},${c.y.toFixed(1)} ${e.x.toFixed(1)},${e.y.toFixed(1)} `;
    }
    return d;
  }

  /* ---- edges ---- */
  const edgeEls = EDGES.map(e => {
    const a = nodes[e.from], b = nodes[e.to];
    const dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy);
    // control point offset perpendicular to the chord
    const cx = (a.x + b.x) / 2 - dy * (e.bend || 0);
    const cy = (a.y + b.y) / 2 + dx * (e.bend || 0);
    const p1 = boundary(a, cx - a.x, cy - a.y, 4);
    const p2 = boundary(b, cx - b.x, cy - b.y, 6);
    const d = `M${p1.x},${p1.y} Q${cx},${cy} ${p2.x},${p2.y}`;

    const g = el('g', { class: 'edge' + (e.style ? ' ' + e.style : '') }, edgeLayer);
    g.dataset.from = e.from;
    g.dataset.to = e.to;
    if (e.style === 'double') {
      el('path', { d, class: 'outer' }, g);
      el('path', { d, class: 'inner' }, g);
      el('path', { d, class: 'head', 'stroke-opacity': 0, 'marker-end': 'url(#arrow)' }, g);
    } else {
      const p = el('path', { d, 'marker-end': 'url(#arrow)' }, g);
      if (e.both) p.setAttribute('marker-start', 'url(#arrow)');
    }
    return g;
  });

  /* ---- nodes ---- */
  Object.values(nodes).forEach(n => {
    const g = el('g', { class: `node ${n.kind}`, tabindex: 0, role: 'button',
                        'aria-label': n.kind === 'domain' ? n.label : n.title }, nodeLayer);
    g.dataset.id = n.id;
    if (n.kind === 'domain') {
      el('rect', { class: 'shape', x: n.x - n.w / 2, y: n.y - n.h / 2, width: n.w, height: n.h }, g);
    } else {
      el('ellipse', { class: 'shape', cx: n.x, cy: n.y, rx: n.rx, ry: n.ry }, g);
    }
    // Two hand-drawn passes, seeded per node so the wobble is stable across loads.
    const rand = seededRandom(n.id);
    [1, 2].forEach(pass => {
      const d = n.kind === 'domain' ? sketchRect(n, rand) : sketchEllipse(n, rand);
      el('path', { class: 'sketch' + (pass === 2 ? ' pass2' : ''), d }, g);
    });
    const lh = n.kind === 'domain' ? 20 : 17;
    const text = el('text', { x: n.x, 'text-anchor': 'middle' }, g);
    n.lines.forEach((line, i) => {
      const t = el('tspan', { x: n.x, y: n.y + (i - (n.lines.length - 1) / 2) * lh, 'dominant-baseline': 'central' }, text);
      t.textContent = line;
    });
    if (n.ehhop) {
      const s = el('text', { class: 'ehhop-star', x: n.x - n.rx * 0.78, y: n.y - n.ry * 0.62, 'text-anchor': 'middle' }, g);
      s.textContent = '★';
    }
    n.el = g;
    n.kind === 'domain' ? bindDomain(n) : bindProject(n);
  });

  /* ---- focus / dimming ---- */
  function focusOn(id) {
    svg.classList.add('focusing');
    const lit = new Set([id, ...neighbors[id]]);
    Object.values(nodes).forEach(n => n.el.classList.toggle('lit', lit.has(n.id)));
    edgeEls.forEach(g => {
      const on = g.dataset.from === id || g.dataset.to === id;
      g.classList.toggle('lit', on);
      g.querySelectorAll('path').forEach(p => {
        ['marker-end', 'marker-start'].forEach(m => {
          if (p.hasAttribute(m)) p.setAttribute(m, on ? 'url(#arrow-lit)' : 'url(#arrow)');
        });
      });
    });
  }

  function clearFocus() {
    svg.classList.remove('focusing');
    Object.values(nodes).forEach(n => n.el.classList.remove('lit'));
    edgeEls.forEach(g => {
      g.classList.remove('lit');
      g.querySelectorAll('path').forEach(p => {
        ['marker-end', 'marker-start'].forEach(m => { if (p.hasAttribute(m)) p.setAttribute(m, 'url(#arrow)'); });
      });
    });
  }

  // Re-apply focus on the pinned project (if any) after a transient hover ends.
  function restoreFocus() {
    pinned ? focusOn(pinned) : clearFocus();
  }

  function bindDomain(n) {
    n.el.addEventListener('mouseenter', () => focusOn(n.id));
    n.el.addEventListener('mouseleave', restoreFocus);
    n.el.addEventListener('focus', () => focusOn(n.id));
    n.el.addEventListener('blur', restoreFocus);
  }

  /* ---- side panel ---- */
  let pinned = null;
  let closeTimer = null;

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function renderPanel(n) {
    const domains = [...neighbors[n.id]].filter(id => nodes[id].kind === 'domain').map(id => nodes[id].label);
    const tags = [];
    if (n.status) tags.push(`<span class="panel-tag">${escapeHtml(n.status)}</span>`);
    if (n.ehhop) tags.push('<span class="panel-tag ehhop">★ EHHOP Free Clinic</span>');
    const links = (n.links || []).length
      ? `<ul class="panel-links">${n.links.map(l =>
          `<li>${l.type ? `<span class="link-type">${escapeHtml(l.type)}</span>` : ''}` +
          `<a href="${escapeHtml(l.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(l.label)} ↗</a></li>`).join('')}</ul>`
      : '<p class="panel-empty">Pre-prints and abstracts coming soon.</p>';

    panelContent.innerHTML = `
      ${domains.length ? `<div class="panel-domain">${domains.map(escapeHtml).join(' · ')}</div>` : ''}
      <h2 class="panel-title">${escapeHtml(n.title)}</h2>
      <div class="panel-tags">${tags.join('')}</div>
      <div class="panel-heading">Pre-prints &amp; abstracts</div>
      ${links}
      <div class="panel-heading">Motivation</div>
      <div class="panel-body">${n.motivation.map(p => `<p>${escapeHtml(p)}</p>`).join('')}</div>
      ${(n.results || []).length ? `
      <div class="panel-heading">Results</div>
      <div class="panel-body">${n.results.map(p => `<p>${escapeHtml(p)}</p>`).join('')}</div>` : ''}`;
  }

  function openPanel(n, pin) {
    clearTimeout(closeTimer);
    renderPanel(n);
    panel.classList.add('open');
    panel.setAttribute('aria-hidden', 'false');
    window.dispatchEvent(new CustomEvent('sidepanel:open', { detail: 'graph' }));
    panelHint.textContent = pin ? '' : 'Click node to pin';
  }

  function closePanel() {
    clearTimeout(closeTimer);
    pinned = null;
    Object.values(nodes).forEach(n => n.el.classList.remove('selected'));
    panel.classList.remove('open');
    panel.setAttribute('aria-hidden', 'true');
    clearFocus();
  }

  function scheduleClose() {
    if (pinned) return;
    clearTimeout(closeTimer);
    closeTimer = setTimeout(closePanel, 350);
  }

  function pin(n) {
    if (pinned === n.id) { closePanel(); return; }
    Object.values(nodes).forEach(m => m.el.classList.toggle('selected', m.id === n.id));
    pinned = n.id;
    focusOn(n.id);
    openPanel(n, true);
  }

  function bindProject(n) {
    n.el.addEventListener('mouseenter', () => {
      focusOn(n.id);
      if (!pinned) openPanel(n, false);
    });
    n.el.addEventListener('mouseleave', () => { restoreFocus(); scheduleClose(); });
    n.el.addEventListener('click', e => { e.stopPropagation(); pin(n); });
    n.el.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pin(n); }
    });
  }

  panel.addEventListener('mouseenter', () => clearTimeout(closeTimer));
  panel.addEventListener('mouseleave', scheduleClose);
  document.getElementById('project-close').addEventListener('click', closePanel);
  svg.addEventListener('click', e => { if (!e.target.closest('.node')) closePanel(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closePanel(); });

  // Other sections (e.g. the research map) can open a project: window.openGraphProject('lipidomicCad').
  window.openGraphProject = id => {
    const n = nodes[id];
    if (n && n.kind === 'project' && pinned !== id) pin(n);
  };

  // Deep link: index.html#graph/lipidomicCad scrolls to the graph and opens that project.
  const deep = location.hash.match(/^#graph\/(.+)$/);
  if (deep) {
    window.openGraphProject(decodeURIComponent(deep[1]));
    document.getElementById('graph').scrollIntoView();
  }

  // Only one side panel open at a time across the page.
  window.addEventListener('sidepanel:open', e => {
    if (e.detail !== 'graph' && panel.classList.contains('open')) closePanel();
  });
})();
