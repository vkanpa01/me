/* Fun: Mixes, Miles, Memories — loaded by index.html. */
(function () {
  'use strict';

  /* =================================================================
     MEMORIES DATA — edit here. Keys must match the map's country names
     (e.g. 'Czechia', 'Bosnia and Herz.'). The UK is split into
     'England', 'Scotland', 'Wales' and 'Northern Ireland'.
     photos: [{ src: 'img/travel/ireland/cliffs.jpg', caption: 'Cliffs of Moher', wide: true }]
     journal: paragraphs; dates: free text shown under the country name.
     title: optional display name for the side panel (e.g. 'Bosnia & Herzegovina').
     Countries listed here are highlighted and clickable.
     ================================================================= */
  const TRAVEL = {
    'Ireland':          { dates: '2023 – 2024', photos: [], journal: [] },
    'Northern Ireland': { dates: '', photos: [], journal: [] },
    'England':          { dates: '', photos: [], journal: [] },
    'Wales':            { dates: '', photos: [], journal: [] },
    'Scotland':         { dates: '', photos: [], journal: [] },
    'Iceland':          { dates: '', photos: [], journal: [] },
    'France':           { dates: '', photos: [], journal: [] },
    'Belgium':          { dates: '', photos: [], journal: [] },
    'Netherlands':      { dates: '', photos: [], journal: [] },
    'Spain':            { dates: '', photos: [], journal: [] },
    'Portugal':         { dates: '', photos: [], journal: [] },
    'Italy':            { dates: '', photos: [], journal: [] },
    'Croatia':          { dates: '', photos: [], journal: [] },
    'Hungary':          { dates: '', photos: [], journal: [] },
    'Switzerland':      { dates: '', photos: [], journal: [] },
    'Greece':           { dates: '', photos: [], journal: [] },
    'Bosnia and Herz.': { title: 'Bosnia & Herzegovina', dates: '', photos: [], journal: [] }
  };

  // Map labels: shorter text and nudges (in px) where labels would collide.
  const LABELS = {
    'Northern Ireland': { text: 'N. Ireland', dx: -16, dy: -4 },
    'Bosnia and Herz.': { text: 'Bosnia & Herz.', dy: 8 },
    'Ireland':          { dy: 6 },
    'Scotland':         { dy: -10 },
    'Wales':            { dx: -16, dy: 2 },
    'England':          { dx: 10, dy: 6 },
    'Netherlands':      { dx: 2, dy: -4 },
    'Belgium':          { dx: -2, dy: 6 }
  };

  /* ================================================================= */
  const S = window.STRAVA;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmt = d3.format(',');
  const lightbox = document.getElementById('lightbox');
  function openLightbox(src, caption) {
    lightbox.querySelector('img').src = src;
    lightbox.querySelector('p').textContent = caption || '';
    lightbox.classList.add('open');
  }
  lightbox.addEventListener('click', () => lightbox.classList.remove('open'));
  document.querySelectorAll('.dj-row figure').forEach(f => f.addEventListener('click', () => {
    const img = f.querySelector('img');
    openLightbox(img.src, img.alt);
  }));

  const statHtml = items => items.map(([n, l]) => `<div class="stat"><div class="stat-num">${n}</div><div class="stat-label">${l}</div></div>`).join('');

  /* ================= 02 · CENTRAL PARK TIMELAPSE ================= */
  (function centralPark() {
    const park = S.park;
    const W = 1000, H = 250, PAD = 24;
    const svg = d3.select('#park');

    // Rotate the map so the park runs left → right (north on the right).
    const fitTarget = { type: 'MultiPoint', coordinates: park.outline };
    let projection;
    for (const angle of [61, -61, 119, -119]) {
      projection = d3.geoMercator().angle(angle).fitExtent([[PAD, PAD + 6], [W - PAD, H - PAD]], fitTarget);
      const south = projection([-73.9775, 40.7662]), north = projection([-73.9537, 40.7987]);
      if (north[0] > south[0] && Math.abs(north[1] - south[1]) < 40) break;
    }
    const P = c => projection(c);
    const line = d3.line();

    // Heat: run counts per ~10 m cell, bucketed into a few shades.
    const h = park.heat, cells = h.cells;
    const maxN = d3.max(cells.filter((_, i) => i % 3 === 2));
    const shade = d3.scaleLog().domain([1, maxN]).range([0, 1]).clamp(true);
    const BUCKETS = 6, paths = Array.from({ length: BUCKETS }, () => []);
    const cellPx = Math.max(1.6, Math.abs(P([h.lon0, h.lat0])[1] - P([h.lon0, h.lat0 + h.dlat])[1]) * 1.15);
    for (let k = 0; k < cells.length; k += 3) {
      const lat = h.lat0 + (cells[k] + 0.5) * h.dlat, lon = h.lon0 + (cells[k + 1] + 0.5) * h.dlon;
      const [x, y] = P([lon, lat]);
      const b = Math.min(BUCKETS - 1, Math.floor(shade(cells[k + 2]) * BUCKETS));
      paths[b].push(`M${(x - cellPx / 2).toFixed(1)},${(y - cellPx / 2).toFixed(1)}h${cellPx.toFixed(1)}v${cellPx.toFixed(1)}h${(-cellPx).toFixed(1)}z`);
    }
    const heatColor = d3.interpolateRgb('#ebe7e3', '#8f8781');
    svg.append('g').attr('class', 'park-heat').selectAll('path').data(paths).join('path')
      .attr('d', d => d.join('')).attr('fill', (_, i) => heatColor(i / (BUCKETS - 1)));

    svg.append('path').attr('class', 'park-outline').attr('d', line(park.outline.map(P)) + 'Z');
    const loopPx = park.loop.map(P);
    svg.append('path').attr('class', 'park-loop').attr('d', line(loopPx) + 'Z');

    // Street-end labels and a north arrow.
    const southMid = P([-73.9775, 40.7662]), northMid = P([-73.9537, 40.7987]);
    svg.append('text').attr('class', 'park-label').attr('x', southMid[0] - 6).attr('y', H - 6).attr('text-anchor', 'start').text('59th St');
    svg.append('text').attr('class', 'park-label').attr('x', northMid[0] + 6).attr('y', H - 6).attr('text-anchor', 'end').text('110th St');
    const n0 = P([-73.965, 40.780]), n1 = P([-73.965, 40.7815]);
    const ang = Math.atan2(n1[1] - n0[1], n1[0] - n0[0]);
    const cmp = svg.append('g').attr('class', 'compass').attr('transform', `translate(${W - 30},${30})`);
    cmp.append('path').attr('d', `M${-Math.cos(ang) * 10},${-Math.sin(ang) * 10}L${Math.cos(ang) * 10},${Math.sin(ang) * 10}`)
      .attr('marker-end', null);
    cmp.append('circle').attr('r', 2).attr('cx', Math.cos(ang) * 10).attr('cy', Math.sin(ang) * 10).attr('fill', '#999');
    cmp.append('text').attr('x', Math.cos(ang) * 20).attr('y', Math.sin(ang) * 20 + 3.5).attr('text-anchor', 'middle').text('N');

    // Arc-length parameterisation of the loop, in pixels.
    const segLen = [0];
    for (let i = 1; i <= loopPx.length; i++) {
      const a = loopPx[i - 1], b = loopPx[i % loopPx.length];
      segLen.push(segLen[i - 1] + Math.hypot(b[0] - a[0], b[1] - a[1]));
    }
    const LOOP = segLen[segLen.length - 1];
    function pointAt(f) {                       // f in [0,1) → [x,y]
      const s = ((f % 1) + 1) % 1 * LOOP;
      const i = Math.max(1, d3.bisectRight(segLen, s));
      const a = loopPx[i - 1], b = loopPx[i % loopPx.length], t = (s - segLen[i - 1]) / (segLen[i] - segLen[i - 1] || 1);
      return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
    }

    const trail = svg.append('path').attr('class', 'park-trail');
    const halo = svg.append('circle').attr('class', 'park-dot-halo').attr('r', 11);
    const dot = svg.append('circle').attr('class', 'park-dot').attr('r', 5.5);

    // ---- runs → cumulative loops ----
    const parse = d3.timeParse('%Y-%m-%d');
    const runs = park.runs.map(([d, l]) => ({ date: parse(d), loops: l }));
    let acc = 0;
    runs.forEach(r => { r.before = acc; acc += r.loops; r.after = acc; });
    const TOTAL = acc;

    // ---- timeline ----
    const tl = d3.select('#timeline');
    const TW = 1000, TH = 86, TM = { l: 6, r: 6, t: 6, b: 22 };
    const start = d3.timeWeek.floor(runs[0].date), end = d3.timeWeek.offset(d3.timeWeek.floor(runs[runs.length - 1].date), 1);
    const x = d3.scaleTime().domain([start, end]).range([TM.l, TW - TM.r]);
    const weeks = d3.timeWeeks(start, end).map(w => ({ week: w, loops: 0 }));
    const weekIdx = new Map(weeks.map((w, i) => [+w.week, i]));
    runs.forEach(r => { weeks[weekIdx.get(+d3.timeWeek.floor(r.date))].loops += r.loops; });
    const y = d3.scaleLinear().domain([0, d3.max(weeks, w => w.loops)]).range([TH - TM.b, TM.t + 4]);
    const bw = Math.max(1, x(d3.timeWeek.offset(start, 1)) - x(start) - 1);
    const bars = tl.append('g').selectAll('rect').data(weeks).join('rect')
      .attr('class', 'tl-bar').attr('x', d => x(d.week)).attr('width', bw)
      .attr('y', d => y(d.loops)).attr('height', d => y(0) - y(d.loops));
    tl.append('g').attr('class', 'tl-axis').attr('transform', `translate(0,${TH - TM.b})`)
      .call(d3.axisBottom(x).ticks(d3.timeMonth.every(3)).tickSize(4)
        .tickFormat(d => d.getMonth() === 0 ? d3.timeFormat('%Y')(d) : d3.timeFormat('%b')(d)));
    const head = tl.append('line').attr('class', 'tl-head').attr('y1', TM.t).attr('y2', TH - TM.b);
    const knob = tl.append('circle').attr('class', 'tl-knob').attr('r', 4).attr('cy', TM.t);

    // ---- playback clock (in loops) ----
    const SPEEDS = [1, 2, 5, 10];               // loops per second
    let speed = 2, progress = 0, playing = true, inView = false, lastT = null;
    const playBtn = document.getElementById('play');
    const icons = { play: '<svg viewBox="0 0 12 12"><path d="M2 1l9 5-9 5z"/></svg>', pause: '<svg viewBox="0 0 12 12"><path d="M2 1h3v10H2zM7 1h3v10H7z"/></svg>' };
    d3.select('#speeds').selectAll('button').data(SPEEDS).join('button')
      .text(d => d + '×').classed('on', d => d === speed)
      .on('click', function (e, d) { speed = d; d3.selectAll('#speeds button').classed('on', s => s === d); });

    const dateFmt = d3.timeFormat('%b %-d, %Y');
    const afters = runs.map(r => r.after);

    function draw() {
      const i = Math.min(runs.length - 1, d3.bisectRight(afters, progress));
      const r = runs[i], prev = runs[i - 1];
      const frac = r.loops ? Math.max(0, Math.min(1, (progress - r.before) / r.loops)) : 1;
      const t0 = prev ? +prev.date : +r.date;
      const when = new Date(t0 + (+r.date - t0) * frac);
      const hx = x(when);
      head.attr('x1', hx).attr('x2', hx);
      knob.attr('cx', hx);
      bars.classed('past', d => d.week <= when);

      const [dx, dy] = pointAt(progress);
      dot.attr('cx', dx).attr('cy', dy);
      halo.attr('cx', dx).attr('cy', dy);
      const tail = Math.min(0.12, progress);
      const pts = d3.range(0, 25).map(k => pointAt(progress - tail * (1 - k / 24)));
      trail.attr('d', tail > 0 ? line(pts) : null).attr('opacity', 0.55);

      document.getElementById('now-date').textContent = dateFmt(progress >= TOTAL ? runs[runs.length - 1].date : r.date);
      const done = progress >= TOTAL ? runs.length : i;
      document.getElementById('park-stats').innerHTML = statHtml([
        [Math.floor(progress), 'Loops'],
        [fmt(Math.round(progress * park.loopKm)), 'Km on the drive'],
        [done, 'Park runs']
      ]);
      playBtn.innerHTML = playing && progress < TOTAL ? icons.pause : icons.play;
      playBtn.setAttribute('aria-label', playing && progress < TOTAL ? 'Pause' : 'Play');
    }

    d3.timer(t => {
      const dt = lastT === null ? 0 : (t - lastT) / 1000;
      lastT = t;
      if (!playing || !inView || progress >= TOTAL) return;
      progress = Math.min(TOTAL, progress + dt * speed);
      draw();
    });

    playBtn.addEventListener('click', () => {
      if (progress >= TOTAL) progress = 0;
      playing = !playing || progress === 0;
      draw();
    });

    // Scrub: drag along the timeline to jump to a date.
    function scrubTo(evt) {
      const [mx] = d3.pointer(evt, tl.node());
      const when = x.invert(Math.max(TM.l, Math.min(TW - TM.r, mx)));
      const i = d3.bisectRight(runs.map(r => +r.date), +when);
      progress = i === 0 ? 0 : runs[i - 1].after;
      draw();
    }
    let wasPlaying = false;
    tl.call(d3.drag()
      .container(tl.node())
      .on('start', e => { wasPlaying = playing; playing = false; scrubTo(e.sourceEvent); })
      .on('drag', e => scrubTo(e.sourceEvent))
      .on('end', () => { playing = wasPlaying; draw(); }));

    // Only animate while on screen.
    new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; }, { threshold: 0.25 })
      .observe(document.getElementById('park'));

    draw();
  })();

  /* ================= 03 · MEMORIES (EUROPE MAP) ================= */
  (function europe() {
    const svg = d3.select('#europe-map');
    const W = 1000, H = 680;
    const projection = d3.geoAzimuthalEqualArea().rotate([-12, -52])
      .fitExtent([[0, 0], [W, H]], { type: 'MultiPoint', coordinates: [[-11, 36], [32, 36], [15, 35.5], [-10, 60], [30, 64], [-24, 64], [-18, 67.2], [40, 52]] });
    const path = d3.geoPath(projection);
    svg.append('defs').append('clipPath').attr('id', 'europe-clip').append('rect').attr('width', W).attr('height', H);
    const g = svg.append('g').attr('clip-path', 'url(#europe-clip)');

    const panel = document.getElementById('travel-panel');
    const content = document.getElementById('travel-content');
    let selected = null;

    function slug(name) { return name.toLowerCase().replace(/[^a-z]+/g, '-').replace(/^-|-$/g, ''); }

    function openCountry(name) {
      const t = TRAVEL[name];
      selected = name;
      g.selectAll('.country').classed('selected', d => d.properties.name === name);
      const photos = t.photos.length
        ? `<div class="photo-grid">${t.photos.map((p, i) => `
            <figure class="${p.wide ? 'wide' : ''}" data-i="${i}">
              <img src="${esc(p.src)}" alt="${esc(p.caption || name)}" loading="lazy">
              ${p.caption ? `<figcaption>${esc(p.caption)}</figcaption>` : ''}
            </figure>`).join('')}</div>`
        : `<div class="photo-grid template" aria-hidden="true">
             <figure class="wide"><div class="tile-empty"></div></figure>
             <figure><div class="tile-empty"></div></figure>
             <figure><div class="tile-empty"></div></figure>
           </div>
           <p class="template-hint">Photos coming soon. Add images to <code>img/travel/${slug(t.title || name)}/</code> and list them in <code>TRAVEL['${esc(name)}'].photos</code>.</p>`;
      const journal = t.journal.length
        ? `<div class="journal">${t.journalDate ? `<div class="journal-date">${esc(t.journalDate)}</div>` : ''}${t.journal.map(p => `<p>${esc(p)}</p>`).join('')}</div>`
        : `<div class="journal-template" aria-hidden="true"><span></span><span></span><span></span><span class="short"></span></div>
           <p class="template-hint">Journal entry coming soon.</p>`;
      content.innerHTML = `
        <div class="panel-kicker">${esc(t.dates || 'Visited')}</div>
        <h2 class="panel-title">${esc(t.title || name)}</h2>
        <div class="panel-heading">Favorite photos</div>${photos}
        <div class="panel-heading">From the journal</div>${journal}`;
      content.querySelectorAll('figure[data-i]').forEach(f => f.addEventListener('click', () => {
        const p = t.photos[+f.dataset.i];
        openLightbox(p.src, p.caption);
      }));
      panel.classList.add('open');
      panel.setAttribute('aria-hidden', 'false');
      window.dispatchEvent(new CustomEvent('sidepanel:open', { detail: 'travel' }));
    }

    function closePanel() {
      selected = null;
      g.selectAll('.country').classed('selected', false);
      panel.classList.remove('open');
      panel.setAttribute('aria-hidden', 'true');
    }

    document.getElementById('travel-close').addEventListener('click', closePanel);
    document.addEventListener('keydown', e => {
      if (e.key !== 'Escape') return;
      lightbox.classList.contains('open') ? lightbox.classList.remove('open') : closePanel();
    });
    window.addEventListener('sidepanel:open', e => {
      if (e.detail !== 'travel' && panel.classList.contains('open')) closePanel();
    });
    svg.on('click', e => { if (!e.target.classList.contains('visited')) closePanel(); });

    d3.json('https://cdn.jsdelivr.net/npm/world-atlas@2/countries-50m.json').then(w => {
      const countries = topojson.feature(w, w.objects.countries).features
        .filter(f => f.properties.name !== 'United Kingdom')
        .concat(window.UK_NATIONS.features);
      g.selectAll('path').data(countries).join('path')
        .attr('class', d => 'country' + (TRAVEL[d.properties.name] ? ' visited' : ''))
        .attr('d', path)
        .attr('tabindex', d => TRAVEL[d.properties.name] ? 0 : null)
        .attr('role', d => TRAVEL[d.properties.name] ? 'button' : null)
        .attr('aria-label', d => TRAVEL[d.properties.name] ? d.properties.name : null)
        .on('click', (e, d) => { if (TRAVEL[d.properties.name]) { e.stopPropagation(); selected === d.properties.name ? closePanel() : openCountry(d.properties.name); } })
        .on('keydown', (e, d) => { if (TRAVEL[d.properties.name] && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); openCountry(d.properties.name); } });

      // Label visited countries at the centroid of their largest landmass.
      const labelAt = f => {
        if (f.geometry.type !== 'MultiPolygon') return path.centroid(f);
        const biggest = d3.greatest(f.geometry.coordinates, c => d3.geoArea({ type: 'Polygon', coordinates: c }));
        return path.centroid({ type: 'Polygon', coordinates: biggest });
      };
      g.selectAll('text').data(countries.filter(d => TRAVEL[d.properties.name])).join('text')
        .attr('class', 'country-label').attr('text-anchor', 'middle')
        .attr('transform', d => {
          const [x, y] = labelAt(d), o = LABELS[d.properties.name] || {};
          return `translate(${x + (o.dx || 0)},${y + (o.dy || 0)})`;
        })
        .attr('dy', '0.35em')
        .text(d => (LABELS[d.properties.name] || {}).text || d.properties.name);
    });
    svg.append('rect').attr('class', 'europe-frame').attr('width', W).attr('height', H);
  })();
})();
