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
  f.innerHTML = `<img src="${imgSrc(p.k)}" width="${m[0]}" height="${m[1]}" alt="${p.cap || ''}" decoding="async"${eager ? '' : ' loading="lazy"'}>`; if (p.pos) f.firstChild.style.objectPosition = p.pos;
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
/* a post you can page through: arrows, dots, a tap or a swipe. While the cursor rests on it, it pages by itself.
   p.c = the slides, p.ig = the name to print in an Instagram frame, still = just the cover (used behind the opening) */
const ICO = { h: '<path d="M12 20.3S3.6 15.4 3.6 9.3a4.5 4.5 0 0 1 8.4-2.2 4.5 4.5 0 0 1 8.4 2.2c0 6.1-8.4 11-8.4 11z" fill="#ff3040"/>', c: '<path d="M20.4 12a8.4 8.4 0 1 0-3.6 6.9l3.4 1-1-3.4a8.3 8.3 0 0 0 1.2-4.5z"/>', s: '<path d="M21 3.5 10.3 14.2M21 3.5l-6.5 17-4.2-6.3L4 10z"/>', b: '<path d="M6 3.7h12v16.800l-6-5.2-6 5.2z"/>' };
const ico = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" aria-hidden="true">${ICO[k]}</svg>`;
function deck(p, still) {
  const n = p.c.length, m = IMG[p.c[0]], r = m[0] / m[1], f = el('figure', 'p deck' + (p.ig ? ' ig' : '')); let i = 0, run = 0, back = 0, mine = false, x0 = null, slid = false, woke = false;
  f.style.setProperty('--r', (p.ig ? r / (1 + .235 * r) : r).toFixed(4)); f.style.setProperty('--sr', r.toFixed(4)); if (!p.ig) f.style.backgroundColor = m[2];
  const im = (k, j) => `<img alt="${j ? '' : p.cap}" width="${m[0]}" height="${m[1]}" decoding="async" ${j ? 'data-' : ''}src="${imgSrc(k)}">`, dots = `<span class="dots">${p.c.map((_, j) => `<i${j ? '' : ' class="on"'}></i>`).join('')}</span>`;
  f.innerHTML = `${p.ig ? `<div class="hd"><b>${p.ig[0]}</b><span>${p.ig}</span><em></em></div>` : ''}<div class="win"><div class="sl">${(still ? p.c.slice(0, 1) : p.c).map(im).join('')}</div></div>${p.ig ? `<div class="ft">${ico('h') + ico('c') + ico('s') + dots + ico('b')}</div>` : dots}`;
  if (still) return f;
  const sl = f.querySelector('.sl'), ds = [...f.querySelectorAll('.dots i')], wake = () => { if (woke) return; woke = true; sl.querySelectorAll('img[data-src]').forEach(q => { q.src = q.dataset.src; q.removeAttribute('data-src'); }); };
  const go = (j, soft) => { wake(); i = (j + n) % n; sl.style.transform = `translate3d(${-100 * i}%,0,0)`; ds.forEach((q, k) => q.classList.toggle('on', k === i)); f.dataset.cap = `${p.cap}, ${i + 1} of ${n}`; if (!soft) mine = true; dispatchEvent(new Event('relabel')); };
  const arrow = (c, t, d) => { const b = el('button', 'ar ' + c); b.type = 'button'; b.setAttribute('aria-label', `${t}, ${p.cap}`); b.addEventListener('click', e => { e.stopPropagation(); clearInterval(run); go(i + d); }); return b; };
  f.querySelector('.win').append(arrow('l', 'previous slide', -1), arrow('r', 'next slide', 1)); f.setAttribute('role', 'group'); f.setAttribute('aria-label', `${p.cap}, ${n} slides`); f.dataset.cap = `${p.cap}, 1 of ${n}`;
  f.addEventListener('pointerenter', e => { wake(); if (e.pointerType !== 'mouse') return; clearTimeout(back); f.classList.add('on'); mine = false; clearInterval(run); if (!calm) run = setInterval(() => go(i + 1, true), 1250); });
  f.addEventListener('pointerleave', e => { if (e.pointerType !== 'mouse') return; clearInterval(run); f.classList.remove('on'); if (!mine) back = setTimeout(() => go(0, true), 500); });
  f.addEventListener('pointerdown', e => { x0 = e.pointerType === 'mouse' ? null : e.clientX; slid = false; wake(); });
  f.addEventListener('pointercancel', () => { x0 = null; });
  f.addEventListener('pointerup', e => { if (x0 == null) return; const d = e.clientX - x0; x0 = null; if (Math.abs(d) > 26) { slid = true; go(clamp(i - Math.sign(d), 0, n - 1)); } });
  f.addEventListener('click', () => { if (slid) { slid = false; return; } clearInterval(run); go(i + 1); });
  f.wake = wake; return f;
}
const media = (p, eager) => p.v ? vid(p) : p.c ? deck(p) : pic(p, eager);
/* one line, always: the words shrink to the width. Only when that gets too small to read (phones) they may break */
function oneLine(h, w, max, least = 23) {
  const s = h.style; s.whiteSpace = 'nowrap'; s.fontSize = '100px'; const q = document.createRange(); q.selectNodeContents(h); const full = q.getBoundingClientRect().width || 1, fit = w * .88 / full * 100;
  if (fit >= least) s.fontSize = Math.min(fit, max).toFixed(1) + 'px'; else { s.whiteSpace = ''; s.fontSize = Math.min(w * .105, max).toFixed(1) + 'px'; }
}
const box = (c, d) => { const e = el('section', 'b ' + c); if (d.bg) e.style.backgroundColor = d.bg; if (d.ink) e.style.color = d.ink; return e; };

const BLOCK = {
  /* one line of words. small:1 = a chapter heading inside a page */
  say(d) { const e = box('say' + (d.small ? ' small' : ''), d); e.innerHTML = `<h2>${d.t}</h2>${d.s ? `<p>${d.s}</p>` : ''}`; const h = e.firstChild; return { e, lay(w, H) { oneLine(h, w, d.small ? Math.min(96, w * .06) : Math.min(170, w * .092)); } }; },

  /* rows of pictures that always line up */
  rows(d) {
    const e = box('rows' + (d.pad ? ' pad' : d.gap === 0 ? '' : ' gap'), d);
    e.style.setProperty('--gap', d.gap === 0 ? '0px' : d.pad ? 'clamp(10px,1.5vw,24px)' : 'clamp(5px,.65vw,10px)');
    for (const r of d.rows) { const w = el('div', 'r' + (r.length > 2 ? ' many' : '') + (d.mini ? ' mini' : '')); w.append(...r.map(p => media(p))); e.append(w); }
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

  /* the blue guide wipes the old picture into the new one. full: edge to edge, and it holds still while it wipes. duo: two of those side by side */
  guide(d) {
    const big = d.full || d.duo, e = box('guide' + (big ? ' full' : '') + (d.duo ? ' duo' : ''), d), pin = big ? el('div', 'pin') : e, set = d.duo || [d], HOLD = .7; let top, H, tall; if (big) e.append(pin); e.dataset.cap = 'move';
    const all = set.map((p, i) => {
      const g = d.duo ? el('div', 'half') : pin, im = el('div', 'im'), a = el('img'), cut = el('div', 'cut'), b = el('img'), hr = el('hr'), of = p.cap ? p.cap + ', ' : ''; a.src = imgSrc(p.a); b.src = imgSrc(p.b); a.alt = of + d.la; b.alt = of + d.lb; a.loading = b.loading = 'lazy'; if (p.pos) a.style.objectPosition = b.style.objectPosition = p.pos;
      cut.append(b); im.append(a, cut); hr.dataset.l = d.la; hr.dataset.r = d.lb; g.append(im, hr); if (d.duo) pin.append(g);
      let t0, w, h, L, iw, cur = .5, goal = .5, hand = false, from = 0, last = 0;
      const put = () => { const X = cur * w, r = clamp(X - L, 0, iw); a.style.clipPath = `inset(0 ${(iw - r).toFixed(1)}px 0 0)`; cut.style.clipPath = `inset(0 0 0 ${r.toFixed(1)}px)`; hr.style.transform = `translateX(${X.toFixed(1)}px)`; if (big) { hr.style.setProperty('--a', X > 76 ? 1 : 0); hr.style.setProperty('--b', w - X > 76 ? 1 : 0); } };
      g.addEventListener('pointermove', v => { hand = true; from = last; goal = clamp((v.clientX - g.getBoundingClientRect().left) / w, .03, .97); }); g.addEventListener('pointerleave', () => { hand = false; }); g.style.touchAction = 'pan-y';
      const at = y => !big ? mix(.9, .16, ease.soft(seg(y, t0 - h * .75, t0 + h * .45))) : tall ? mix(.94, .06, ease.soft(seg(y, t0 + h - H * .98, t0 - H * .04))) : mix(.95, .05, ease.soft(seg(y, t0 + H * (i * .14 - .1), t0 + H * (HOLD * .92 - (set.length - 1 - i) * .14))));
      return {
        lay() { t0 = top + (d.duo ? g.offsetTop : 0); w = g.offsetWidth; h = g.offsetHeight; iw = im.offsetWidth; L = (w - iw) / 2; put(); },
        upd(y) { last = y; if (big && Math.abs(y - from) > 40) hand = false; if (!hand) goal = at(y); },
        tick(dt) { if (Math.abs(goal - cur) > .0004) { cur = mix(cur, goal, 1 - Math.exp(-dt * 11)); put(); } },
        tone: () => tall ? [[t0 - top, IMG[p.b][3]]] : i ? [] : [[0, IMG[p.a][3]], [H * HOLD * .5, IMG[p.b][3]]] };
    });
    return { e, lay(W, PH) { H = PH; tall = W < 690; if (big) e.style.height = tall ? '' : H * (1 + HOLD) + 'px'; top = e.offsetTop; all.forEach(s => s.lay()); }, upd(y) { all.forEach(s => s.upd(y)); }, tick(dt) { all.forEach(s => s.tick(dt)); }, tones: () => big ? all.flatMap(s => s.tone()) : [[0, d.bg]] };
  },

  /* a logo being rebuilt: the old one, the ring that stayed, the letters growing out of it */
  rebrand(d) {
    const e = box('rebrand', d), pin = el('div', 'pin'), D = DU, path = (k, c) => `<path class="${c || ''}" d="${D.p[k]}"/>`, ab = ['D', 'U', 'L', 'i', 'h', 'T'], ord = { i: 0, h: .3, L: 1, T: 1.4, U: 2, D: 3 }, mid = { D: 64, U: 223, L: 366, i: 462, h: 761, T: 922 };
    pin.innerHTML = `<svg role="img" aria-label="${d.cap}"><g class="rip">${'<circle/>'.repeat(9)}</g><g class="was"><image href="assets/img/dulight-old.svg" width="292" height="126"/></g><g class="ab">${ab.map(k => `<g>${path(k)}${k === 'h' ? path('h2') : ''}</g>`).join('')}<g>${path('tail')}</g></g><g class="ring"><circle class="hole"/><circle class="rim"/><circle class="thin"/><circle class="core"/></g><g class="dot">${path('dot')}</g><g class="tag">${D.p.tag.map(q => `<path d="${q}"/>`).join('')}</g></svg><p></p>`;
    pin.dataset.cap = d.cap; e.append(pin); const g = c => pin.querySelector(c), svg = g('svg'), was = g('.was'), let6 = [...g('.ab').children], rim = g('.rim'), hole = g('.hole'), thin = g('.thin'), core = g('.core'), dot = g('.dot'), tag = g('.tag'), tags = [...tag.children], rip = [...g('.rip').children], cap = g('p'); let top, len, w, h, A, N, big, now = -1, lit = null;
    const hex = (a, b, t) => { const p = [a, b].map(c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16))); return `rgb(${p[0].map((v, i) => Math.round(mix(v, p[1][i], t))).join()})`; };
    const at = [[0, .1], [.15, .3], [.32, .46], [.52, .72], [.84, 1.1]];
    return { e, lay(W, H) { w = W; h = H; len = h * 3.4; e.style.height = h + len + 'px'; svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
      const a = Math.min(w * .74, h * .98, 780) / 292, n = Math.min(w * .84, h * 1.42, 1180) / 988, cy = h * .47; A = { s: a, x: w / 2 - 146 * a, y: cy - 63 * a }; N = { s: n, x: w / 2 - 494 * n, y: cy - 112 * n }; big = Math.min(w * .3, h * .3); now = -1; },
      place() { top = e.offsetTop; },
      upd(y) {
        const t = seg(y, top, top + len * .97), a = ease.io(seg(t, .1, .27)), b = ease.io(seg(t, .47, .64)), m = ease.io(seg(t, .3, .45)), dk = ease.soft(seg(t, .83, .9)), on = '#f79a26', cy = h * .47;
        const X = mix(mix(A.x + D.old[0] * A.s, w / 2, a), N.x + D.o[0] * N.s, b), Y = mix(mix(A.y + D.old[1] * A.s, cy, a), N.y + D.o[1] * N.s, b), R = mix(mix(D.old[2] * A.s, big, a), D.o[2] * N.s, b), ink = hex('#2b2b2b', '#ffffff', dk);
        was.setAttribute('transform', `translate(${A.x} ${A.y}) scale(${A.s})`); was.style.opacity = 1 - seg(t, .1, .19);
        const put = (c, r, f, st, sw) => { c.setAttribute('cx', X); c.setAttribute('cy', Y); c.setAttribute('r', Math.max(0, r * R)); c.setAttribute('fill', f); c.setAttribute('stroke', st); c.setAttribute('stroke-width', sw * R); };
        put(hole, mix(.86, .62, m), hex('#ffffff', '#1d1d1d', dk), 'none', 0); put(rim, mix(.925, .7975, m), 'none', dk > 0 ? ink : hex('#24356b', '#2b2b2b', m), mix(.15, .405, m)); put(thin, mix(.825, .5915, m), 'none', on, mix(.045, .05, m)); put(core, mix(.489, .294, m), on, 'none', 0);
        rip.forEach((c, i) => { const q = ease.out(seg(t, .27 + i * .014, .5 + i * .02)); c.setAttribute('cx', X); c.setAttribute('cy', Y); c.setAttribute('r', R + (i + 1) * big * .42 * q + b * i * big * .1); c.style.opacity = q * (1 - i / 10) * mix(.5, .62, dk); });
        let6.forEach((q, i) => { const k = ab[i]; if (!k) { const u = ease.out(seg(t, .67, .75)); q.setAttribute('transform', `translate(${N.x} ${N.y}) scale(${N.s}) rotate(${-95 * (1 - u)} ${D.o[0]} ${D.o[1]})`); q.style.opacity = u > .02 ? 1 : 0; return; }
          const u = ease.out(seg(t, .5 + ord[k] * .035, .66 + ord[k] * .035)), z = mix(.25, 1, u), cx = mid[k], fx = N.x + cx * N.s, x = mix(X, fx, u), yy = mix(Y, N.y + 85 * N.s, u); q.setAttribute('transform', `translate(${x} ${yy}) scale(${N.s * z}) translate(${-cx} -85)`); q.style.opacity = u > .01 ? 1 : 0; });
        const u = ease.back(seg(t, .74, .8)), lift = 1 - ease.out(seg(t, .74, .79)); dot.setAttribute('transform', `translate(${N.x} ${N.y}) scale(${N.s}) translate(462 ${21 - 90 * lift}) scale(${Math.max(0, u)}) translate(-462 -21)`); dot.style.opacity = t > .741 ? 1 : 0;
        tag.setAttribute('transform', `translate(${N.x} ${N.y}) scale(${N.s})`); tags.forEach((q, i) => { q.style.opacity = seg(t, .77 + i * .005, .8 + i * .005); }); svg.style.setProperty('--k', ink); pin.style.backgroundColor = hex(d.bg, '#1d1d1d', dk); cap.style.color = dk > .5 ? '#ffffff' : '#1d1d1f';
        let s = -1; at.forEach(([p, q], i) => { if (t >= p && t < q) s = i; }); if (s !== now) { now = s; cap.classList.toggle('on', s >= 0); if (s >= 0) cap.textContent = d.steps[s]; }
      }, tones: H => [[0, d.bg], [H * 3.4 * .97 * .865, '#1d1d1d']] };
  },

  /* things laid out one by one: they arrive as one pile and spread as you scroll. at = [x, y, width] from the middle, in units of the stage; m = the same on a phone */
  pieces(d) {
    const e = box('pieces', d), pin = el('div', 'pin tex'), it = d.items.map(p => { const f = pic(p); f.classList.add('pc'); if (IMG[p.k][4]) f.classList.add('cut'); pin.append(f); return f; }); e.append(pin); let top, len, w, h, u, ph;
    const q = p => ph && p.m || p.at;
    return { e, lay(W, H) { w = W; h = H; ph = W < 690; u = ph ? Math.min(w, h / 1.72) : Math.min(w, h * 1.78); len = h * (d.len || 1.15); e.style.height = h + len + 'px'; it.forEach((f, i) => { f.style.width = q(d.items[i])[2] * u + 'px'; }); }, place() { top = e.offsetTop; },
      upd(y) { const t = seg(y, top - h * .4, top + len * .72), n = it.length; it.forEach((f, i) => { const p = q(d.items[i]), a = ease.io(clamp(t * 1.7 - i / n * .7)), r = (i % 2 ? 1 : -1) * (2.5 + i * 1.6) * (1 - a) + (p[3] || 0) * a, fl = (1 - seg(y, top - h * .9, top - h * .1)) * h * .16 * (i + 1) / n; f.style.transform = `translate(-50%,-50%) translate3d(${(p[0] * u * mix(.1, 1, a)).toFixed(1)}px,${(p[1] * u * mix(.1, 1, a) + fl).toFixed(1)}px,0) rotate(${r.toFixed(2)}deg)`; }); } };
  },

  /* walk around something: one view fills the stage, every other view waits below as an o. The one you are on is the long one */
  views(d) {
    const e = box('views' + (d.fit ? ' fit' : ''), d), pin = el('div', 'pin'), st = el('div', 'st'), bar = el('div', 'bar'), n = d.items.length, big = d.items.map((p, i) => { const f = el('img'); f.alt = p.cap; f.decoding = 'async'; f.dataset.src = imgSrc(p.k); if (p.pos) f.style.objectPosition = p.pos; st.append(f); return f; }), small = d.items.map((p, i) => { const b = el('button', '', d.thumb ? `<i style="background-image:url(${imgSrc(d.thumb)});background-size:${n * 100}% 100%;background-position:${n > 1 ? i / (n - 1) * 100 : 0}% 0"></i>` : ''); b.type = 'button'; b.setAttribute('aria-label', p.cap); b.dataset.cap = p.cap; bar.append(b); return b; });
    if (d.fit) pin.style.setProperty('--sky', `linear-gradient(${d.fit[0]} 0 35%,${d.fit[1]} 65%)`); pin.append(st, bar); e.append(pin); let top, len, h, now = -1, hand = -1, near = false;
    const load = i => { const f = big[i]; if (f && !f.src) f.src = f.dataset.src; }, set = i => { if (i === now) return; load(i); load(i + 1); load(i - 1); load(i + 2); if (now >= 0) { big[now].classList.remove('on'); small[now].classList.remove('on'); } now = i; big[i].classList.add('on'); small[i].classList.add('on'); st.dataset.cap = d.items[i].cap; dispatchEvent(new Event('relabel')); };
    small.forEach((b, i) => { b.addEventListener('pointerenter', () => { hand = i; set(i); }); b.addEventListener('click', () => { hand = i; set(i); }); b.addEventListener('focus', () => { hand = i; set(i); }); }); bar.addEventListener('pointerleave', v => { if (v.pointerType === 'mouse') hand = -1; });
    let at = -1; return { e, lay(W, H) { h = H; len = h * Math.min(3.6, n * (d.step || .3)); e.style.height = h + len + 'px'; }, place() { top = e.offsetTop; },
      upd(y) { if (!near && y < top - h * 1.8) return; near = true; const i = clamp(Math.floor(seg(y, top - h * .1, top + len) * n), 0, n - 1); if (i !== at) { at = i; hand = -1; } if (hand < 0) set(i); } };
  },

  /* a camera over one big board: it starts with the whole thing, then travels from part to part. stops = [x0, y0, x1, y1, how much closer it may go] in fractions of the board; m = the same on a phone */
  board(d) {
    const e = box('board', d), pin = el('div', 'pin tex'), f = el('img'), m = IMG[d.k]; f.src = imgSrc(d.k); f.alt = d.cap; f.loading = 'lazy'; f.decoding = 'async'; f.style.backgroundColor = m[2]; pin.dataset.cap = d.cap; pin.append(f); e.append(pin); let top, len, w, h, K, Z;
    return { e, lay(W, H) { w = W; h = H; const R = m[1] / m[0], st = w < 690 && d.m || d.stops, fit = (r, a) => { const bw = r[2] - r[0], bh = (r[3] - r[1]) * R, z = a ? Math.min(w * .9 / bw, h * .9 / bh) : Math.max(w / bw, Math.min(h / bh, w / bw * (r[4] || 1.6))); return [z, (r[0] + r[2]) / 2, (r[1] + r[3]) / 2]; };
      K = [fit([0, 0, 1, 1], true), ...st.map(r => { const c = fit(r), hw = w / c[0] / 2, hh = h / (c[0] * R) / 2; return [c[0], hw >= .5 ? .5 : clamp(c[1], hw, 1 - hw), hh >= .5 ? .5 : clamp(c[2], hh, 1 - hh)]; })]; Z = Math.max(...K.map(c => c[0])); f.style.width = Z + 'px'; f.style.height = Z * R + 'px'; len = h * (.5 + .8 * (K.length - 1)); e.style.height = h + len + 'px'; },
      place() { top = e.offsetTop; },
      upd(y) { const n = K.length - 1, t = seg(y, top - h * .1, top + len) * n, i = Math.min(n - 1, Math.floor(t)), q = ease.io(clamp((t - i) * 1.35 - .17)), a = K[i], b = K[i + 1], z = a[0] * (b[0] / a[0]) ** q, cx = mix(a[1], b[1], q), cy = mix(a[2], b[2], q), R = m[1] / m[0]; f.style.transform = `translate3d(${(w / 2 - cx * z).toFixed(1)}px,${(h / 2 - cy * z * R).toFixed(1)}px,0) scale(${(z / Z).toFixed(4)})`; f.style.borderRadius = (1 - seg(y, top - h * .1, top + len / n * .7)) * 18 * Z / z + 'px'; } };
  },

  /* a logo on the drawing table: the construction lines are measured on the artwork itself (DIST in art.js) and draw themselves while you scroll */
  mark(d) {
    const e = box('mark', d), pin = el('div', 'pin tex', `<svg role="img" aria-label="${d.cap}"><g><g fill="#17170E">${DIST.s}</g>${DIST.g.map(g => `<g class="g">${g}</g>`).join('')}</g></svg><p><span></span></p>`), svg = pin.firstChild, cam = svg.firstChild, word = svg.querySelector('.w'), gs = [...svg.querySelectorAll('.g')], p = pin.querySelector('span'), [x0, y0, x1, y1] = DIST.box, X = DIST.x; pin.dataset.cap = d.cap; e.append(pin); let top, len, w, h, K, now = -1;
    return { e, lay(W, H) { w = W; h = H; const sm = W < 690, fit = (bw, bh, a, b) => Math.min(W * a / bw, H * b / bh), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2; K = [[fit(x1 - x0, y1 - y0, sm ? .78 : .62, .5), cx, cy], [fit(sm ? 440 : 600, 640, .92, .86), ...DIST.icon], [fit(x1 - x0 + 2 * X, y1 - y0 + 2 * X, .88, .78), cx, cy]]; pin.style.setProperty('--f', sm ? 12 : 17); len = h * 3; e.style.height = h + len + 'px'; },
      place() { top = e.offsetTop; },
      upd(y) { const t = seg(y, top - h * .12, top + len), a = ease.io(seg(t, .3, .43)), b = ease.io(seg(t, .66, .79)), q = i => mix(mix(K[0][i], K[1][i], a), K[2][i], b), z = K[0][0] * (K[1][0] / K[0][0]) ** a * (K[2][0] / K[1][0]) ** b, n = t < .37 ? 0 : t < .72 ? 1 : 2;
        cam.setAttribute('transform', `translate(${(w / 2).toFixed(1)} ${(h / 2).toFixed(1)}) scale(${z.toFixed(4)}) translate(${(-q(1)).toFixed(1)} ${(-q(2)).toFixed(1)})`); cam.style.setProperty('--u', (1 / z).toFixed(4)); word.style.opacity = (1 - .92 * a * (1 - b)).toFixed(3);
        [[.05, .28, .3, .38], [.4, .62, .66, .74], [.76, .97, 2, 3]].forEach((s, i) => { gs[i].style.setProperty('--p', seg(t, s[0], s[1]).toFixed(3)); gs[i].style.opacity = 1 - seg(t, s[2], s[3]); }); if (n !== now) { now = n; p.textContent = d.say[n]; } } };
  },

  /* typefaces: each line as wide as the page, set in itself */
  faces(d) { const e = box('faces', d); e.innerHTML = d.rows.map(r => `<div><h3 style="font:${r[0]}">${r[1]}</h3><p>${r[2]}</p></div>`).join(''); const hs = [...e.querySelectorAll('h3')], fit = () => hs.forEach(h => oneLine(h, e.offsetWidth, 400, 26)); if (document.fonts) Promise.all(d.rows.map(r => document.fonts.load(r[0], r[1]))).then(() => { fit(); dispatchEvent(new Event('resize')); }).catch(() => {}); return { e, lay: fit }; },

  /* logos on their own grounds. n = how many side by side, on a wide screen and on a phone */
  logos(d) { const e = box('logos', d); e.style.setProperty('--n', d.n[0]); e.style.setProperty('--m', d.n[1]); e.append(...d.items.map(p => { const f = el('figure', 'lg', `<img src="assets/logo/${p.l}.svg" alt="${p.cap}" loading="lazy" style="width:${p.w || 62}%">${p.t ? `<figcaption>${p.t}</figcaption>` : ''}`); f.style.background = p.bg; f.style.color = p.ink; f.dataset.cap = p.cap; return f; })); return { e, tones: () => [[0, d.items[0].bg]] }; },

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
    e.innerHTML = `<section class="mine"><h2>Idea, shoot, design, edit, delivery: <i>one pair of hands.</i></h2><dl>${ME.jobs.map(j => row(j[0].replace(', ', ' to '), `<b>${j[1]}</b>${j[2]}`)).join('')}${row('I do', ME.does)}${row('I use', ME.tools)}${row('I speak', ME.speaks)}</dl></section>
      <section class="move${dam ? ' sky' : ''}"><div><h2>my next<br><i>move?</i></h2><p><a href="${ME.linkedin}" target="_blank" rel="noopener" data-cap="open linkedin">LinkedIn</a>${c ? `<a href="mailto:${c.mail}" data-cap="write to me">${c.mail}</a><a href="tel:${c.phone.replace(/ /g, '')}" data-cap="call me">${c.phone}</a>` : ''}</p></div></section>`;
    const mv = e.querySelector('.move'); mv.prepend(pic(dam ? { k: 'me-damac', cap: 'damac, sunset. my photo' } : { k: 'photo-t-lit', cap: 'lights on. my photo' }));
    return { e, tones: () => [[0, '#ffffff'], [mv.offsetTop, dam ? '#cb9c87' : IMG['photo-t-lit'][3]]] };
  },
};
