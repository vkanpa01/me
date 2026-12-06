/* Research Map — loaded by index.html. */
(function () {
  'use strict';

  /* =================================================================
     MAP DATA — edit here.
     coords: [longitude, latitude]
     label:  'left' | 'right' | 'top' | 'bottom' — where the city name sits
     zoom:   how far the globe zooms in when this stop is selected (1 = whole globe)
     collaborator: true draws a hollow marker (a partner site, not a base)
     entries[]: one row per organization in the list, titled by org, with its city underneath.
       city:  optional, overrides the location's city for this row (e.g. 'Cambridge, MA')
       dates: shown on the right of the row
     entries[].graph: id of a project on the research graph → adds a link that opens it there
     entries[].links: [{ type: 'Paper', label: 'Cells, 2026', url: 'https://...' }]
     education: { school, degree } adds a training row just above this stop in the list
     ================================================================= */
  const LOCATIONS = [
    {
      id: 'boston', city: 'Boston & Cambridge, MA', short: 'Boston', coords: [-71.08, 42.36],
      dates: '2021 – 2023', label: 'right', zoom: 2.2,
      education: { school: 'Northeastern University', degree: 'BS, Data Science & Biology' },
      entries: [
        {
          org: 'Takeda Pharmaceuticals', city: 'Cambridge, MA', dates: '2021',
          role: 'Bioanalytics & Automation Sciences Co-op · Jul 2021 – Dec 2021',
          summary: ['Built and automated high-throughput assay fulfillment and data management tools for immunotherapeutic discovery, including Django web apps for protein quantification and HPLC data processing, and a translator that turns a scientist\'s planned 96/384-well plate layout into liquid-handler instructions.'],
          links: []
        },
        {
          org: 'Apfeld Lab, Northeastern University', city: 'Boston, MA', dates: '2022 – 2023',
          role: 'Undergraduate Research Assistant · Jan 2022 – Apr 2023',
          summary: ['Studied non-canonical TGF-β signaling in oxidative stress resilience in C. elegans, a model for neuronal resilience in Alzheimer\'s disease, combining lifespan and behavioral assays on TGF-β knockouts with analysis of public smad-knockout bulk RNA-seq data.'],
          links: [{ type: 'Published work', label: 'Dr. Servello\'s Dissertation (Chapter 4)', url: 'https://repository.library.northeastern.edu/files/neu:4f18p5737' },
                  { type: 'Fellowship award', label: 'Northeastern PEAK Summit Research Award', url: 'https://undergraduate.northeastern.edu/research/news/spring-peak-awardees2023/' }
          ]
        }
      ]
    },
    {
      id: 'redwood', city: 'Redwood City, CA', short: 'Redwood City', coords: [-122.24, 37.49],
      dates: '2022 – 2023', label: 'right', zoom: 2.2,
      entries: [
        {
          org: 'Revolution Medicines', dates: '2022 – 2023',
          role: 'Bioinformatics & Cancer Technology Co-op · Data Science Research Intern · Jul 2022 – Jun 2023',
          summary: [
            'Built a graph convolutional network for Caco-2 drug permeability prediction, performed next-target identification by clustering AlphaFold-predicted structures of 600+ cancer driver proteins, and ran in vitro validation studies of daraxonrasib combination therapies on Myc/KRAS expression.'
          ],
          links: []
        }
      ]
    },
    {
      id: 'dublin', city: 'Dublin, Ireland', short: 'Dublin', coords: [-6.26, 53.35],
      dates: '2023 – present', label: 'left', zoom: 3.2,
      education: { school: 'University College Dublin', degree: 'MSc, Artificial Intelligence for Medicine' },
      entries: [
        {
          org: 'AI_PREMie', dates: '2023 – present',
          role: 'ML Research Assistant · Oct 2023 – present',
          summary: ['Preeclampsia research: building and benchmarking a first-trimester AI diagnostic aid and maternal risk stratification tool for preterm preeclampsia, and evaluating preventive strategies for risk attenuation.'],
          graph: 'aspirinPe',
          links: []
        },
        {
          org: 'UCD Conway Institute',
          role: 'In collaboration with the Lämmerhofer Group in Tübingen, Germany',
          summary: ['Platelet lipidomic networks distinguishing acute from chronic coronary syndromes.'],
          graph: 'lipidomicCad',
          links: [{ type: 'Paper', label: 'Cells, 2026', url: 'https://www.mdpi.com/2073-4409/15/13/1190' }]
        }
      ]
    },
    {
      id: 'belfast', city: 'Belfast, Northern Ireland', short: 'Belfast', coords: [-5.93, 54.60],
      dates: '', label: 'top', zoom: 3.2, collaborator: true,
      entries: [
        {
          org: 'Queen\'s University Belfast, Centre for Cancer Research and Cell Biology',
          role: 'With Prof. Mark Lawler',
          summary: ['We evaluated whether orphan drug incentives enable development of precision medicines in oncology. We found that 92% of precision oncology drugs with orphan drug designation received their designation after Phase II had already begun (median lag +18 months), versus only 37% of true orphan drugs for rare diseases (median lag -2 months). 84% of tracked precision oncology drugs with orphan designation expanded from their initial orphan indication to broad non-orphan populations within a median of 2.1 years post-approval, with 70% of supplemental approvals targeting non-orphan indications.'],
          links: [{ type: 'GitHub', label: 'Repo', url: 'https://github.com/vkanpa01/Orphan_drug_precision_oncology_economic_analysis' }
          ]
        }
      ]
    },
    {
      id: 'nyc', city: 'New York, NY', short: 'New York', coords: [-73.95, 40.79],
      dates: '2024 – present', label: 'bottom', zoom: 2.2, current: true,
      education: { school: 'Icahn School of Medicine at Mount Sinai', degree: 'PhD, Biomedical Sciences: AI & Emerging Technologies' },
      entries: [
        {
          org: 'Precision -Omics Lab, Icahn School of Medicine at Mount Sinai', dates: '2024 – present',
          role: 'Doctoral Research Student · Aug 2024 – present',
          summary: ['Population-scale plasma proteomics for preclinical detection and heterogeneous disease trajectories in chronic kidney disease, liver disease, and cardiovascular-kidney-metabolic syndromes.'],
          graph: 'ckdProteomics',
          links: []
        },
        {
          org: 'EHHOP Student-Run Free Clinic',
          role: 'Chief Research Chair · East Harlem',
          summary: ['Clinical research focused on quality improvement and longitudinal care outcomes at a student-run free clinic.'],
          graph: 'peth',
          links: []
        }
      ]
    }
  ];

  // Dashed path, in chronological order of when each base started.
  const JOURNEY = ['boston', 'redwood', 'dublin', 'nyc'];
  // Dotted orange collaboration arcs.
  const COLLABS = [['dublin', 'belfast']];

  const HOME = { rotate: [45, -32, 0], scale: 1 };   // opening view: North Atlantic

  /* ================================================================= */

  const W = 600, R = 268;
  const svg = d3.select('#globe');
  const projection = d3.geoOrthographic().translate([W / 2, W / 2]).scale(R).clipAngle(90).precision(0.3);
  const path = d3.geoPath(projection);
  const byId = Object.fromEntries(LOCATIONS.map(l => [l.id, l]));

  let rotation = HOME.rotate.slice();
  let zoom = HOME.scale;
  let selected = null, flight = null;
  // Camera mode: 'sway' (idle swing) · 'user' (dragging) · 'flight' (flying to a stop)
  //              'parked' (resting on a selected stop) · 'returning' (easing back into the sway)
  let mode = 'sway';
  const RESUME_DELAY = 500;   // ms after a drag ends before the globe resets itself
  const SWAY = { amplitude: 18, period: 6000 };

  /* ---- static layers ---- */
  const base = d3.select('#globe-base');
  const sphere = base.append('path').attr('class', 'sphere').datum({ type: 'Sphere' });
  const graticule = base.append('path').attr('class', 'graticule').datum(d3.geoGraticule10());
  const land = base.append('path').attr('class', 'land');
  const borders = base.append('path').attr('class', 'borders');

  const lines = d3.select('#globe-lines');
  const journeyPaths = d3.pairs(JOURNEY).map(([a, b]) =>
    lines.append('path').attr('class', 'journey')
      .datum({ type: 'LineString', coordinates: [byId[a].coords, byId[b].coords] }));
  const collabPaths = COLLABS.map(([a, b]) =>
    lines.append('path').attr('class', 'collab')
      .datum({ type: 'LineString', coordinates: [byId[a].coords, byId[b].coords] }));

  /* ---- hand-drawn globe outline (same style as the research graph) ---- */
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
  function sketchCircle(rand) {          // unit circle loop, scaled at render time
    const start = rand() * Math.PI * 2, sweep = Math.PI * 2 + 0.3 + rand() * 0.3;
    const ph = rand() * 6.28, drift = (rand() - 0.5) * 0.02, pts = [];
    for (let i = 0; i <= 48; i++) {
      const t = i / 48, a = start + sweep * t;
      const f = 1 + 0.008 * Math.sin(3 * a + ph) + drift * t;
      pts.push([Math.cos(a) * f, Math.sin(a) * f]);
    }
    return d3.line().curve(d3.curveCatmullRom)(pts);
  }
  const rand = seededRandom('globe');
  const outline = d3.select('#globe-outline');
  const sketches = [1, 2].map(p => outline.append('path')
    .attr('class', 'globe-sketch' + (p === 2 ? ' pass2' : ''))
    .attr('d', sketchCircle(rand)));

  /* ---- markers ---- */
  const markers = d3.select('#globe-markers').selectAll('g.marker')
    .data(LOCATIONS).join('g')
    .attr('class', d => 'marker' + (d.collaborator ? ' collaborator' : ''))
    .on('mouseenter', (e, d) => setHot(d.id, true))
    .on('mouseleave', (e, d) => setHot(d.id, false))
    .on('click', (e, d) => {
      e.stopPropagation();
      select(d.id);
      const rows = ROWS.filter(r => r.loc === d);
      if (rows.length === 1) setOpenRow(rows[0].key);   // one organization here: show its details
    });

  markers.append('circle').attr('class', 'hit').attr('r', 14);
  markers.filter(d => d.current).append('circle').attr('class', 'pulse').attr('r', 5);
  markers.append('circle').attr('class', 'dot').attr('r', 5);
  markers.append('text').attr('class', 'label').text(d => d.short)
    .attr('text-anchor', d => d.label === 'left' ? 'end' : d.label === 'right' ? 'start' : 'middle')
    .attr('x', d => d.label === 'left' ? -10 : d.label === 'right' ? 10 : 0)
    .attr('y', d => d.label === 'top' ? -11 : d.label === 'bottom' ? 19 : 4);

  /* ---- render ---- */
  function render() {
    projection.rotate(rotation).scale(R * zoom);
    sphere.attr('d', path);
    graticule.attr('d', path);
    land.attr('d', path);
    borders.attr('d', path);
    journeyPaths.forEach(p => p.attr('d', path));
    collabPaths.forEach(p => p.attr('d', path));
    sketches.forEach(s => s.attr('transform', `translate(${W / 2},${W / 2}) scale(${R})`)
      .style('vector-effect', 'non-scaling-stroke'));

    const center = [-rotation[0], -rotation[1]];
    markers
      .style('display', d => d3.geoDistance(d.coords, center) > Math.PI / 2 - 0.02 ? 'none' : null)
      .attr('transform', d => { const [x, y] = projection(d.coords); return `translate(${x},${y})`; });
  }

  /* ---- itinerary list ---- */
  function esc(s) {
    return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  // Details shown when an organization row is opened (the org name is already the row title).
  function entryHtml(e) {
    const links = (e.links || []).map(l =>
      `<li>${l.type ? `<span class="link-type">${esc(l.type)}</span>` : ''}<a href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.label)} ↗</a></li>`);
    if (e.graph) links.push(`<li><a class="graph-link" href="#graph/${encodeURIComponent(e.graph)}" data-graph="${esc(e.graph)}">View on research graph →</a></li>`);
    return `<div class="entry-block">
        ${e.role ? `<div class="eb-role">${esc(e.role)}</div>` : ''}
        <div class="eb-body">${(e.summary || []).map(p => `<p>${esc(p)}</p>`).join('')}</div>
        ${links.length ? `<ul class="eb-links">${links.join('')}</ul>` : ''}
      </div>`;
  }

  // One list row per organization; several rows can share a city (and a globe marker).
  const ROWS = LOCATIONS.flatMap(loc => loc.entries.map((e, i) => ({ key: `${loc.id}-${i}`, loc, e })));
  let openRow = null;                 // key of the row whose details are showing

  const stops = d3.select('#stops').selectAll('li.stop')
    .data(ROWS).join('li')
    .attr('class', d => 'stop' + (d.loc.collaborator ? ' collaborator' : ''))
    .html(d => `
      <button class="stop-head" aria-expanded="false">
        <span class="stop-dot"></span>
        <span>
          <span class="stop-org">${esc(d.e.org)}</span>
          <span class="stop-city">${esc(d.e.city || d.loc.city)}</span>
        </span>
        <span class="stop-dates">${esc(d.e.dates || '')}</span>
      </button>
      <div class="stop-detail">${entryHtml(d.e)}</div>`)
    .on('mouseenter', (e, d) => setHot(d.loc.id, true))
    .on('mouseleave', (e, d) => setHot(d.loc.id, false));

  // Training rows: a school/degree header placed above the first organization of its city.
  // Each school opens a group: the rows after it, up to the next school. All groups start closed.
  stops.filter((d, i) => d.loc.education && (i === 0 || ROWS[i - 1].loc !== d.loc)).each(function (d) {
    const li = document.createElement('li');
    li.className = 'edu';
    li.innerHTML = `
      <button class="edu-head" aria-expanded="false">
        <span>
          <span class="edu-school">${esc(d.loc.education.school)}</span>
          <span class="edu-degree">${esc(d.loc.education.degree)}</span>
        </span>
        <span class="edu-chevron" aria-hidden="true"></span>
      </button>`;
    this.parentNode.insertBefore(li, this);
  });

  const groupOf = {};                 // location id → index of the school above it
  {
    let g = -1;
    for (const li of document.getElementById('stops').children) {
      if (li.classList.contains('edu')) li.dataset.group = ++g;
      else groupOf[d3.select(li).datum().loc.id] = g;
    }
  }

  function setGroup(g, open) {
    if (open) {                       // only one school open at a time
      d3.selectAll('#stops li.edu.open').each(function () {
        if (+this.dataset.group !== g) setGroup(+this.dataset.group, false);
      });
    }
    d3.select(`#stops li.edu[data-group="${g}"]`).classed('open', open)
      .select('.edu-head').attr('aria-expanded', open);
    stops.filter(d => groupOf[d.loc.id] === g).classed('in-closed-group', !open);
    if (!open && selected && groupOf[selected] === g) select(null);   // don't leave a hidden row selected
  }

  stops.classed('in-closed-group', d => groupOf[d.loc.id] >= 0);
  d3.selectAll('#stops li.edu').each(function () {
    const g = +this.dataset.group;
    this.querySelector('.edu-head').addEventListener('click', () => setGroup(g, !this.classList.contains('open')));
  });

  // "View on research graph" scrolls to the graph and opens that project there.
  document.getElementById('stops').addEventListener('click', e => {
    const a = e.target.closest('.graph-link');
    if (!a) return;
    e.preventDefault();
    document.getElementById('graph').scrollIntoView({ behavior: 'smooth' });
    if (window.openGraphProject) window.openGraphProject(a.dataset.graph);
  });

  function setOpenRow(key) {
    openRow = key;
    stops.classed('open', d => d.key === key)
      .select('.stop-head').attr('aria-expanded', d => d.key === key);
  }

  // Clicking an organization opens its details and flies the globe to its city.
  stops.select('.stop-head').on('click', (e, d) => {
    if (openRow === d.key) { setOpenRow(null); select(null); return; }
    setOpenRow(d.key);
    if (selected !== d.loc.id) select(d.loc.id);
  });

  function setHot(id, on) {
    markers.classed('hot', d => on && d.id === id);
    stops.classed('hot', d => on && d.loc.id === id);
  }

  /* ---- camera ---- */
  // Cancel an in-progress fly-to (transitions are cancelled via their selection).
  function stopFlight() {
    if (flight) { flight.selection().interrupt(); flight = null; }
  }

  function flyTo(targetRotate, targetZoom) {
    mode = 'flight';
    stopFlight();
    const r0 = rotation.slice(), z0 = zoom;
    // take the short way around in longitude
    const dl = ((targetRotate[0] - r0[0] + 540) % 360) - 180;
    const r1 = [r0[0] + dl, targetRotate[1], 0];
    const ir = d3.interpolate(r0, r1), iz = d3.interpolate(z0, targetZoom);
    // pull back a little mid-flight on long hops
    const dist = d3.geoDistance([-r0[0], -r0[1]], [-r1[0], -r1[1]]);
    const dip = Math.min(0.5, dist / Math.PI) * Math.max(z0, targetZoom);
    flight = d3.transition().duration(900 + dist * 500).ease(d3.easeCubicInOut)
      .tween('fly', () => t => {
        rotation = ir(t);
        zoom = Math.max(1, iz(t) - dip * Math.sin(Math.PI * t));
        render();
      })
      .on('end', () => { if (mode === 'flight') mode = 'parked'; });
  }

  function flyToStop(id) {
    const loc = byId[id];
    flyTo([-loc.coords[0], -loc.coords[1] + 8 / (loc.zoom || 1)], loc.zoom || 1.6);
  }

  // Ease from wherever the globe is back into the idle sway (tracks the moving sway target).
  let ret = null;
  function returnToSway() {
    stopFlight();
    const dist = d3.geoDistance([-rotation[0], -rotation[1]], [-HOME.rotate[0], -HOME.rotate[1]]);
    ret = { from: rotation.slice(), zoom: zoom, start: null, duration: 900 + dist * 600 };
    mode = 'returning';
  }

  // Select a city: its marker and the city line of each of its rows turn orange.
  function select(id) {
    selected = id;
    markers.classed('active', d => d.id === id);
    stops.classed('active', d => d.loc.id === id);
    if (!id || (openRow && !openRow.startsWith(id + '-'))) setOpenRow(null);
    if (id && groupOf[id] >= 0) setGroup(groupOf[id], true);   // e.g. a globe marker for a closed school
    id ? flyToStop(id) : returnToSway();
  }

  document.getElementById('globe-reset').addEventListener('click', () => { select(null); });

  /* ---- drag to rotate ---- */
  let resumeTimer = null, modeBeforeDrag = null, moved = false;
  svg.call(d3.drag()
    .on('start', () => {
      clearTimeout(resumeTimer);
      modeBeforeDrag = mode;
      moved = false;
    })
    .on('drag', e => {
      if (!moved) {                       // first real movement: take over the camera
        moved = true;
        mode = 'user';
        stopFlight();
        svg.classed('dragging', true);
      }
      const k = 75 / (R * zoom);
      rotation = [rotation[0] + e.dx * k * 3.2, Math.max(-75, Math.min(75, rotation[1] - e.dy * k * 3.2)), 0];
      render();
    })
    .on('end', () => {
      svg.classed('dragging', false);
      if (!moved) return;                 // a plain click: leave the camera as it was
      // After a pause, go back to the selected stop, or home into the sway.
      resumeTimer = setTimeout(() => {
        if (mode !== 'user') return;      // something else took over meanwhile
        selected ? flyToStop(selected) : returnToSway();
      }, RESUME_DELAY);
    }));

  /* ---- idle sway + return easing (one loop for the page's lifetime) ---- */
  let swayClock = 0, lastTick = 0, globeVisible = true;
  new IntersectionObserver(([entry]) => { globeVisible = entry.isIntersecting; })
    .observe(document.getElementById('globe'));
  const swayTarget = () =>
    [HOME.rotate[0] + SWAY.amplitude * Math.sin(swayClock / SWAY.period), HOME.rotate[1], 0];

  d3.timer(now => {
    const dt = now - lastTick;
    lastTick = now;
    if (!globeVisible) return;            // off screen: don't spend frames on it
    if (mode !== 'sway' && mode !== 'returning') return;
    swayClock += dt;                      // the sway only advances while it is in charge
    const target = swayTarget();

    if (mode === 'sway') {
      rotation = target;
      zoom = HOME.scale;
    } else {
      if (ret.start === null) ret.start = now;
      const e = d3.easeCubicInOut(Math.min(1, (now - ret.start) / ret.duration));
      const dl = ((target[0] - ret.from[0] + 540) % 360) - 180;
      rotation = [ret.from[0] + dl * e, ret.from[1] + (target[1] - ret.from[1]) * e, 0];
      zoom = ret.zoom + (HOME.scale - ret.zoom) * e;
      if (e >= 1) mode = 'sway';
    }
    render();
  });

  /* ---- load land ---- */
  render();
  d3.json('https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json').then(world => {
    land.datum(topojson.feature(world, world.objects.land));
    borders.datum(topojson.mesh(world, world.objects.countries, (a, b) => a !== b));
    render();
  });
})();
