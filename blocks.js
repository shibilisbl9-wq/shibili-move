/* The pieces a project page is built from. Each one returns { e: element, lay(w,h), upd(y), tones(h) }.
   lay = measure after a resize, upd = follow the scroll, tones = what colour the tab should take on. */
const el = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; };
const clamp = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x;
const mix = (a, b, t) => a + (b - a) * t;
const seg = (t, a, b) => clamp((t - a) / (b - a));
const ease = {
  out: t => 1 - (1 - t) ** 3,
  io: t => t < .5 ? 4 * t ** 3 : 1 - ((-2 * t + 2) ** 3) / 2,
  soft: t => t * t * (3 - 2 * t),
  quint: t => t < .5 ? 16 * t ** 5 : 1 - ((-2 * t + 2) ** 5) / 2,
  expo: t => t >= 1 ? 1 : 1 - 2 ** (-10 * t),
  back: t => 1 + 2.4 * (t - 1) ** 3 + 1.4 * (t - 1) ** 2,
};
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const imgSrc = k => `assets/img/${k}.webp`;
const lum = c => { const n = parseInt(c.slice(1), 16); return (.299 * (n >> 16) + .587 * (n >> 8 & 255) + .114 * (n & 255)) / 255; };
const inkOn = c => lum(c) > .58 ? '#1d1d1f' : '#ffffff';

/* ---------- pictures and films ---------- */
function pic(p, eager) {
  const m = IMG[p.k], f = el('figure', 'p' + (m[0] / m[1] > 1.15 ? ' wide' : ''));
  f.dataset.cap = p.cap || '';
  f.style.setProperty('--r', (m[0] / m[1]).toFixed(4));
  if (!m[4]) f.style.backgroundColor = m[2];
  f.innerHTML = `<img src="${imgSrc(p.k)}" width="${m[0]}" height="${m[1]}" alt="${p.cap || ''}" decoding="async"${eager ? '' : ' loading="lazy"'}>`;
  return f;
}
function play(v) { if (calm && v.muted) return; if (!v.src) v.src = v.dataset.src; const q = v.play(); if (q) q.catch(() => {}); }
function vid(p) {
  const f = el('figure', 'p v'), v = el('video');
  f.style.setProperty('--r', '.5625'); f.style.backgroundColor = '#111';
  v.muted = v.loop = v.playsInline = true; v.setAttribute('muted', ''); v.setAttribute('playsinline', '');
  v.preload = 'none'; v.poster = `assets/film/${p.v}.jpg`; v.dataset.src = `assets/film/${p.v}.mp4`;
  if (p.end) v.addEventListener('timeupdate', () => { if (v.currentTime > p.end) v.currentTime = 0; });
  const say = () => { f.dataset.cap = p.cap + (v.muted ? ', click for sound' : ', sound on'); f.setAttribute('aria-label', f.dataset.cap); };
  const flip = () => { const on = v.muted; document.querySelectorAll('video').forEach(x => { if (!x.muted) { x.muted = true; x.dispatchEvent(new Event('hush')); } }); v.muted = !on; if (on) play(v); say(); dispatchEvent(new Event('relabel')); };
  v.addEventListener('hush', say); say();
  f.tabIndex = 0; f.setAttribute('role', 'button'); f.addEventListener('click', flip);
  f.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); flip(); } });
  f.append(v); f.film = v; return f;
}
const media = (p, eager) => p.v ? vid(p) : pic(p, eager);
const box = (c, d) => { const e = el('section', 'b ' + c); if (d.bg) e.style.backgroundColor = d.bg; if (d.ink) e.style.color = d.ink; return e; };

const BLOCK = {
  /* one line of words */
  say(d) { const e = box('say', d); e.innerHTML = `<h2>${d.t}</h2>${d.s ? `<p>${d.s}</p>` : ''}`; return { e }; },

  /* rows of pictures that always line up */
  rows(d) {
    const e = box('rows' + (d.pad ? ' pad' : d.gap === 0 ? '' : ' gap'), d);
    e.style.setProperty('--gap', d.gap === 0 ? '0px' : d.pad ? 'clamp(10px,1.5vw,24px)' : 'clamp(5px,.65vw,10px)');
    for (const r of d.rows) { const w = el('div', 'r' + (r.length > 2 ? ' many' : '')); w.append(...r.map(p => media(p))); e.append(w); }
    return { e };
  },

  /* one picture that opens from a pill to the full width */
  bloom(d) {
    const e = box('bloom' + (d.fit ? ' ' + d.fit : ''), d), f = media(d.p); if (d.fill) f.style.backgroundColor = d.fill; e.append(f); let top, h;
    return { e, lay(w, H) { top = e.offsetTop; h = H; },
      upd(y) { const t = ease.soft(seg(y, top - h * .92, top - h * .12)); f.style.clipPath = t >= 1 ? 'none' : `inset(${mix(36, 0, t).toFixed(2)}% ${mix(39, 0, t).toFixed(2)}% round ${mix(h * .3, 0, t).toFixed(1)}px)`; },
      tones: () => [[0, d.fill || (d.p.k ? IMG[d.p.k][3] : d.bg)]] };
  },

  /* a long strip that travels sideways while you scroll down */
  rail(d) {
    const flush = d.gap === 0, e = box('rail' + (flush ? ' flush' : '') + (d.flat ? ' flat' : ''), d), pin = el('div', 'pin'), tr = el('div', 'tr'), it = d.items.map(p => media(p));
    tr.append(...it); pin.append(tr); e.append(pin); let top, len;
    return { e, lay(w, h) {
      const g = flush ? 0 : Math.max(8, w * (d.gap || .012)), side = flush ? 0 : Math.max(16, w * .055);
      it.forEach(f => { const r = +f.style.getPropertyValue('--r'), H = Math.min(h * (d.h || .86), r > 1 ? w * .92 / r : 1e9); f.style.height = H + 'px'; f.style.width = H * r + 'px'; });
      tr.style.gap = g + 'px'; tr.style.padding = `0 ${side}px`; len = Math.max(0, tr.offsetWidth - w); e.style.height = h + len + 'px'; },
      place() { top = e.offsetTop; }, upd(y) { tr.style.transform = `translate3d(${-clamp(y - top, 0, len).toFixed(1)}px,0,0)`; } };
  },

  /* tall slices: the one you touch stretches, like the o's */
  slices(d) {
    const e = box('slices' + (d.items.length > 5 ? ' lots' : ''), d), it = d.items.map(p => media(p)), n = it.length; e.append(...it); let top, h, hand = -1, now = -1;
    const set = i => { if (i === now) return; if (now >= 0) it[now].classList.remove('on'); now = i; if (i >= 0) it[i].classList.add('on'); };
    e.addEventListener('pointermove', x => { const i = it.indexOf(x.target.closest('.p')); if (i >= 0) set(hand = i); });
    e.addEventListener('pointerleave', () => { hand = -1; });
    return { e, lay(w, H) {
      top = e.offsetTop; h = e.offsetHeight; const cs = getComputedStyle(e), pad = parseFloat(cs.paddingLeft), gap = parseFloat(cs.columnGap) || 0, free = w - 2 * pad - gap * (n - 1), r = Math.min(1.1, +it[0].style.getPropertyValue('--r')), want = Math.min((h - 2 * pad) * r * 1.12, free * .64);
      const grow = Math.max(1.12, want * (n - 1) / Math.max(1, free - want)); e.style.setProperty('--grow', grow.toFixed(3)); e.style.setProperty('--iw', Math.ceil(free * grow / (n - 1 + grow)) + 'px'); },
      upd(y) { if (hand < 0) set(clamp(Math.floor(seg(y, top - h * .62, top + h * .62) * n), 0, n - 1)); } };
  },

  /* full pages that slide over each other */
  stack(d) {
    const e = el('section', 'b stack'), it = d.items.map(p => { const s = el('div', 'st'), f = media(p); s.append(f); e.append(s); return f; }); let top, h, tall;
    return { e, lay(w, H) { top = e.offsetTop; h = H; tall = w < 690; },
      upd(y) { if (tall) return; it.forEach((f, i) => { const t = i === it.length - 1 ? 0 : seg(y, top + i * h, top + (i + 1) * h); f.style.transform = t ? `scale(${1 - .07 * t})` : ''; f.style.setProperty('--k', (.5 * t).toFixed(3)); }); },
      tones: H => tall ? [[0, '#ffffff']] : d.items.map((p, i) => [i * H, IMG[p.k][3]]) };
  },

  films(d) { const e = box('films', d); e.append(...d.items.map(p => media(p))); return { e }; },

  /* the house that builds itself under your scroll */
  scrub(d) {
    const e = box('scrub', d), pin = el('div', 'pin'), c = el('canvas'), x = c.getContext('2d'), fr = []; pin.append(c); pin.dataset.cap = d.cap; e.append(pin); let top, len, w, h, k = 1, last = -1, asked = false;
    const load = () => { asked = true; const order = []; for (const s of [16, 8, 4, 2, 1]) for (let i = 0; i < d.n; i += s) if (!order.includes(i)) order.push(i); let q = 0; const next = () => { if (q >= order.length) return; const i = order[q++], m = new Image(); m.onload = () => { fr[i] = m; if (last < 0 || Math.abs(i - last) < 9) draw(Math.max(0, last), true); next(); }; m.onerror = next; m.src = `assets/seq/b${String(i).padStart(3, '0')}.webp`; }; for (let i = 0; i < 6; i++) next(); };
    const draw = (i, again) => { if (i === last && !again) return; last = i; let m = fr[i]; for (let o = 1; !m && o < d.n; o++) m = fr[i - o] || fr[i + o]; if (!m) return; const s = Math.max(w / m.width, w < 690 ? w * 1.42 / m.width : h / m.height * .98) * k, W = m.width * s, H = m.height * s; x.fillStyle = d.bg; x.fillRect(0, 0, w * k, h * k); x.drawImage(m, (w * k - W) / 2, (h * k - H) / 2, W, H); };
    return { e, lay(W, H) { w = W; h = H; k = Math.min(2, devicePixelRatio || 1); c.width = w * k; c.height = h * k; len = h * 2.6; e.style.height = h + len + 'px'; if (asked) draw(Math.max(0, last), true); },
      place() { top = e.offsetTop; }, upd(y) { if (!asked && y > top - h * 1.6) load(); if (asked) draw(Math.round(seg(y, top - h * .25, top + len * .94) * (d.n - 1))); } };
  },

  /* the blue guide wipes the drawing into the finished house */
  guide(d) {
    const e = box('guide', d), im = el('div', 'im'), a = el('img'), cut = el('div', 'cut'), b = el('img'), hr = el('hr'); a.src = imgSrc(d.a); b.src = imgSrc(d.b); a.alt = d.la; b.alt = d.lb; a.loading = b.loading = 'lazy'; cut.append(b); im.append(a, cut); hr.dataset.l = d.la; hr.dataset.r = d.lb; e.append(im, hr); e.dataset.cap = 'move';
    let top, w, h, L, iw, cur = .5, goal = .5, hand = false;
    const put = () => { const X = cur * w, r = clamp(X - L, 0, iw); a.style.clipPath = `inset(0 ${(iw - r).toFixed(1)}px 0 0)`; cut.style.clipPath = `inset(0 0 0 ${r.toFixed(1)}px)`; hr.style.transform = `translateX(${X.toFixed(1)}px)`; };
    e.addEventListener('pointermove', v => { hand = true; goal = clamp((v.clientX - e.getBoundingClientRect().left) / w, .03, .97); }); e.addEventListener('pointerleave', () => { hand = false; }); e.style.touchAction = 'pan-y';
    return { e, lay(W, H) { top = e.offsetTop; w = W; h = e.offsetHeight; iw = im.offsetWidth; L = (w - iw) / 2; put(); }, upd(y) { if (!hand) goal = mix(.9, .16, ease.soft(seg(y, top - h * .75, top + h * .45))); }, tick(dt) { if (Math.abs(goal - cur) > .0004) { cur = mix(cur, goal, 1 - Math.exp(-dt * 11)); put(); } } };
  },

  /* a field of marks that lights up around the cursor */
  glow(d) {
    const e = box('glow', d), pin = el('div', 'pin'), c = el('canvas'), x = c.getContext('2d'), spr = document.createElement('canvas'); pin.append(c); pin.dataset.cap = d.cap; e.append(pin); let top, w, h, k, s, px, py, tx, ty, hand = false, t = 0;
    e.addEventListener('pointermove', v => { const r = pin.getBoundingClientRect(); hand = true; tx = v.clientX - r.left; ty = v.clientY - r.top; }); e.addEventListener('pointerleave', () => { hand = false; });
    return { e, lay(W, H) { w = W; h = H; k = Math.min(2, devicePixelRatio || 1); c.width = w * k; c.height = h * k; s = Math.max(44, Math.min(78, w / 18)); px = px ?? w * .3; py = py ?? h * .5; const q = Math.round(s * .74 * k); spr.width = spr.height = q; const g = spr.getContext('2d'), v = NCL_MARK.vb, z = q / Math.max(v[2], v[3]); g.scale(z, z); g.translate(-v[0], -v[1]); g.fillStyle = d.on; g.fill(new Path2D(NCL_MARK.d)); e.style.height = h * 1.5 + 'px'; },
      place() { top = e.offsetTop; },
      tick(dt) { t += dt; if (!hand) { tx = w * (.5 + .4 * Math.sin(t * .6)); ty = h * (.5 + .34 * Math.sin(t * .93 + 1)); } const a = 1 - Math.exp(-dt * 6); px = mix(px, tx, a); py = mix(py, ty, a); x.clearRect(0, 0, c.width, c.height); const nx = Math.ceil(w / s), ny = Math.ceil(h / s), ox = (w - nx * s) / 2, oy = (h - ny * s) / 2, R = Math.max(w, h) * .2; for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const X = ox + (i + .5) * s, Y = oy + (j + .5) * s, g = Math.exp(-((X - px) ** 2 + (Y - py) ** 2) / (2 * R * R)), q = spr.width * (.55 + .5 * g); x.globalAlpha = .1 + .9 * g; x.drawImage(spr, X * k - q / 2, Y * k - q / 2, q, q); } x.globalAlpha = 1; } };
  },

  /* the end of every page: m(o)ve, where the o is the next project */
  next(d, go) {
    const e = el('section', 'b next'), w = WORK[d.i], still = d.still, b = el('button', '', `<span>m</span><span class="pill"><img alt="" src="${still}"><img alt="" src="${imgSrc('o-' + (w.orb || w.key))}"></span><span>ve</span>`), pill = b.querySelector('.pill'), im = pill.children; let grow = 0; b.setAttribute('aria-label', 'Next: ' + w.name); b.dataset.cap = w.name; e.append(b, el('small', '', w.name)); let top, h, f, max; const fy = w.hero.pill || [.5, .5];
    b.addEventListener('click', () => go(d.i, pill.getBoundingClientRect()));
    return { e, lay(W, H) { h = H; f = Math.min(W * (W < 690 ? .2 : .17), H * .5); max = Math.max(f * 1.2, W * .9 - f * 2.2); e.style.setProperty('--f', f + 'px'); pill.style.setProperty('--pw', max * 1.04 + 'px'); im[0].style.transform = `translate(${-fy[0] * 100}%,${-fy[1] * 100}%)`; if (w.hero.ring) { im[0].style.width = '.56em'; im[0].style.borderRadius = '50%'; pill.style.background = w.hero.pillBg || '#f79a26'; } },
      place() { top = e.offsetTop; }, upd(y) { const t = ease.io(seg(y, top - h * .62, top - h * .04)); pill.style.width = mix(f * .56, max, t) + 'px'; im[1].style.opacity = t > .12 ? 0 : 1; }, fire: () => go(d.i, pill.getBoundingClientRect()), charge(c) { if (c === grow) return; grow = c; b.style.transform = c ? `scale(${1 + .16 * ease.out(c)})` : ''; } };
  },

  /* who made all this */
  me(d) {
    const e = el('div', 'b'), dam = FOR_WHO.toUpperCase() === 'DAMAC', c = typeof CONTACT === 'undefined' ? null : CONTACT, row = (a, b) => `<dt>${a}</dt><dd>${b}</dd>`;
    e.innerHTML = `<section class="mine"><h2>I live in Dubai and I make brands <i>move.</i> Idea, shoot, design, edit, delivery: <i>one pair of hands.</i></h2><dl>${ME.jobs.map(j => row(j[0].replace(', ', ' to '), `<b>${j[1]}</b>${j[2]}`)).join('')}${row('I do', ME.does)}${row('I use', ME.tools)}${row('I speak', ME.speaks)}</dl></section>
      <section class="move${dam ? ' sky' : ''}"><div><h2>my next<br><i>move?</i></h2><p><a href="${ME.linkedin}" target="_blank" rel="noopener" data-cap="open linkedin">LinkedIn</a>${c ? `<a href="mailto:${c.mail}" data-cap="write to me">${c.mail}</a><a href="tel:${c.phone.replace(/ /g, '')}" data-cap="call me">${c.phone}</a>` : ''}</p></div></section>`;
    const mv = e.querySelector('.move'); mv.prepend(pic(dam ? { k: 'me-damac', cap: 'damac, sunset. my photo' } : { k: 'photo-t-lit', cap: 'lights on. my photo' }));
    return { e, tones: () => [[0, '#ffffff'], [mv.offsetTop, dam ? '#cb9c87' : IMG['photo-t-lit'][3]]] };
  },
};
