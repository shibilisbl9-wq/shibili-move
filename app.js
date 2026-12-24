/* app.js: the word m(ooooo)ve, the pill that becomes a tab that becomes a page, the cursors and the intro. */
const FOR_WHO = (new URLSearchParams(location.search).get('for') ?? FOR).trim().slice(0, 24);
const APP = (() => {
  const $ = s => document.querySelector(s), body = document.body, N = WORK.length, YOU = FOR_WHO || 'you';
  /* every word of the paragraph after the first line gets its own box, so they can come up one after another */
  document.querySelectorAll('#para .ln:not(.a):not(.mv)').forEach(l => [...l.childNodes].forEach(c => { if (c.nodeType !== 3) return; c.replaceWith(...c.data.split(/(\s+)/).filter(Boolean).map(w => w.trim() ? el('span', 'w', w) : w)); }));
  const words = [...document.querySelectorAll('#para .w, #para .em')];
  const S = { W: 0, H: 0, t: 0, mode: 'intro', it: 0, rate: 1, frozen: false, q: 0, qt: 0, open: -1, hover: -1, side: -1, px: -99, py: -99, mouse: false, over: null, idle: 0, demo: -1, land: 0, lo: 1, off: 0, tall: false, roll: null, acc: 0, wheelAt: -1e4 };
  const M = {}, row = $('#row'), sheets = $('#sheets'), grid = $('#grid'), port = $('#port'), portImg = port.firstElementChild, para = $('#para'), px = $('#px'), ctx = px.getContext('2d');
  const put = (e, k, v) => { const c = e._c || (e._c = {}); if (c[k] !== v) { c[k] = v; e.style[k] = v; } };
  const mixR = (a, b, t) => ({ x: mix(a.x, b.x, t), y: mix(a.y, b.y, t), w: mix(a.w, b.w, t), h: mix(a.h, b.h, t) });
  const spring = (o, k, goal, dt, st, da) => { const v = '_' + k; o[v] = o[v] || 0; const n = Math.ceil(dt / .005), h = dt / n; for (let i = 0; i < n; i++) { o[v] += ((goal - o[k]) * st - o[v] * da) * h; o[k] += o[v] * h; } };
  const tapped = () => S.tap && performance.now() - S.tap < 600; /* a finger already opened it on release: ignore the click that follows, or it closes again */

  /* ---------- the letters and the o's ---------- */
  const L = {}; for (const [k, t] of [['m', 'm'], ['o', 'o'], ['v', 've']]) { L[k] = el('span', 'l', t); L[k].setAttribute('aria-hidden', 'true'); row.append(L[k]); }
  const O = WORK.map((w, i) => {
    const b = el('button', 'o', `<img alt="" src="${imgSrc('o-' + (w.orb || w.key))}">`); b.setAttribute('aria-label', `${w.name}: ${w.meta}`); row.append(b);
    b.addEventListener('click', () => { if (tapped()) return; if (S.mode === 'open' && i === S.open) close(); else open(S.mode === 'home' && S.roll >= 0 && S.roll !== null ? S.roll : i); });
    b.addEventListener('focus', () => { if (body.classList.contains('key') && S.mode === 'home') S.hover = i; });
    b.addEventListener('blur', () => { if (S.hover === i && !S.mouse) S.hover = -1; });
    return { i, w, b, r: 1, tall: 1, s: 36, pop: 0, R: { x: 0, y: 0, w: 0, h: 0 }, sh: null };
  });

  function measure() {
    const t = el('div', '', '<span>m</span><span>ve</span><span>o</span><i style="display:inline-block;width:1px;height:1ex"></i><i style="display:inline-block;width:1px;height:0"></i>');
    t.style.cssText = 'position:absolute;visibility:hidden;font:500 200px/1 var(--sans);letter-spacing:-.02em;white-space:pre;left:0;top:0'; body.append(t);
    const r = i => t.children[i].getBoundingClientRect(); M.m = r(0).width / 200; M.ve = r(1).width / 200; M.o = r(2).width / 200; M.xh = r(3).height / 200; M.base = (r(4).bottom - t.getBoundingClientRect().top) / 200; t.remove();
  }
  function size() {
    S.W = innerWidth; S.H = innerHeight; const { W, H } = S; S.tall = W < 700 && H > W * 1.15; const small = W < 700;
    const dR = M.xh * 1.08, gR = .08;
    if (!S.tall) { S.K = 4.8; S.F = Math.min(W * .94 / (M.m + M.ve + N * dR + (N + 1) * gR + (S.K - 1) * dR), H * .34); S.D = S.F * dR; S.g = S.F * gR; }
    else { S.D = Math.min(60, H * .86 / (N + 2.4) * .87); S.g = S.D * .15; S.F = S.D / dR; S.K = W * .8 / S.D; }
    S.by = H * .5 + M.xh * S.F / 2;
    S.sy = small ? 8 : 10; S.sd = small ? 30 : 36; S.sg = small ? 6 : 8; S.m = small ? 6 : 10; S.rp = small ? 18 : 22; S.ear = small ? 10 : 13; S.tabW = small ? 128 : 186;
    S.T = S.sy + S.sd + 8; S.Le = S.m; S.Ri = W - S.m; S.B = H - S.m; S.PW = S.Ri - S.Le; S.PH = S.B - S.T; S.FH = S.B - S.sy;
    S.cell = Math.max(11, Math.round(W / 1600 * 15.7)); if (small) S.cell = 13;
    for (const k in L) { L[k].style.fontSize = S.F + 'px'; } drawGrid();
    S.pf = Math.min(W * .9 / 15.5, H * .075, 92); para.style.setProperty('--pf', S.pf + 'px');
    px.width = W; px.height = H; para.querySelectorAll('.ln').forEach(l => { l.style.transform = 'none'; }); const mv = para.querySelector('.mv').getBoundingClientRect(), th = para.querySelector('.th').getBoundingClientRect();
    S.pcx = mv.left + mv.width / 2; S.pby = mv.top + mv.height / 2 + S.pf * .255; S.th = { x: th.left, y: th.top, w: th.width, h: th.height };
    const l1 = para.querySelector('.a').getBoundingClientRect(), tag = para.querySelector('.lab').getBoundingClientRect(); S.l0 = H / 2 - (l1.top + l1.bottom) / 2 + S.pf * .3; S.tag = [tag.right - S.pf * .1, tag.bottom + S.pf * .12];
    words.forEach(w => { w.style.transform = 'none'; }); S.wp = words.map(w => { const r = w.getBoundingClientRect(); return [r.right, r.bottom - S.pf * .12]; });
    S.fw = [0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => { vd.style.cssText = `visibility:hidden;font-size:100px;${i ? `font-family:Face${i};font-style:normal` : ''}`; return vd.offsetWidth / 100; });
    for (const o of O) if (o.sh) { sizeHero(o.sh); if (o.sh.blocks) layBlocks(o.sh); }
  }
  function drawGrid() {
    const g = S.cell, n = g * 5, l = [0, 1, 2, 3, 4].map(i => `M${i * g + .5} 0V${n}M0 ${i * g + .5}H${n}`).join('');
    grid.style.backgroundImage = `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${n}' height='${n}'><path d='${l}' stroke='#c1c1c1' stroke-width='.5' fill='none'/><path d='M${2 * g + .5} ${2 * g - 1.7}v4.4M${2 * g - 1.7} ${2 * g + .5}h4.4' stroke='#6b6b6b' stroke-width='.7'/></svg>`)}")`; grid.style.backgroundSize = n + 'px ' + n + 'px';
  }
  function layH(F, cx, by) {
    const D = F * M.xh * 1.08, g = F * .08; let sum = (M.m + M.ve + S.lo * M.o) * F, any = 0; for (const o of O) { sum += (D * o.r + g) * o.pop; any = Math.max(any, o.pop); } sum += g * any;
    let x = cx - sum / 2; const cy = by - M.xh * F / 2, r = [], k = F / S.F, m = { x, y: by, k }; x += M.m * F; const oo = { x, y: by, k }; x += S.lo * M.o * F;
    for (const o of O) { x += g * o.pop; const w = D * o.r * o.pop, h = D * Math.min(1.15, o.pop); r.push({ x, y: cy - h / 2, w, h }); x += w; } x += g * any;
    return { m, o: oo, v: { x, y: by, k }, r };
  }
  function layV() {
    const { D, g, F, W } = S, lh = M.xh * F, gap = g * 1.7; let sum = 2 * lh + 2 * gap - g; for (const o of O) sum += D * o.tall + g; let y = (S.H - sum) / 2; const r = [], m = { x: W / 2 - M.m * F / 2, y: y + lh, k: 1 }; y += lh + gap;
    for (const o of O) { const w = D * o.r, h = D * o.tall; r.push({ x: W / 2 - w / 2, y, w, h }); y += h + g; } y += gap - g;
    return { m, o: { x: -999, y: 0, k: 1 }, v: { x: W / 2 - M.ve * F / 2, y: y + lh, k: 1 }, r };
  }
  function strip(dt) {
    let sum = -S.sg; for (const o of O) sum += o.s + S.sg; let x = (S.W - sum) / 2; const pad = S.m + S.rp;
    if (sum > S.W - 2 * pad) { let c = 0; for (const o of O) { if (o.i === Math.max(0, S.open)) { c += o.s / 2; break; } c += o.s + S.sg; } const goal = clamp(S.W / 2 - c, S.W - pad - sum, pad); S.off = S.offOn ? mix(S.off, goal, 1 - Math.exp(-dt * 9)) : goal; S.offOn = S.q > 0; x = S.off; }
    return O.map(o => { const r = { x, y: S.sy, w: o.s, h: S.sd }; x += o.s + S.sg; return r; });
  }
  const letter = (e, p, a) => { put(e, 'transform', `translate(${p.x.toFixed(2)}px,${(p.y - M.base * S.F * p.k).toFixed(2)}px) scale(${p.k.toFixed(4)})`); put(e, 'opacity', a.toFixed(3)); };

  /* ---------- sheets ---------- */
  function sheet(i) {
    if (O[i].sh) return O[i].sh; const w = WORK[i], e = el('section', 'sheet'), hero = el('div', 'hero'), fill = el('div', 'fill'), sc = el('div', 'scroll'), tab = el('div', 'tab', `<span>${w.name}</span><button aria-label="Close ${w.name}" data-cap="close"></button>`);
    e.setAttribute('aria-label', w.name); sc.tabIndex = -1; e.append(hero, fill, sc, tab); sheets.append(e); tab.querySelector('button').addEventListener('click', x => { x.stopPropagation(); close(); }); tab.addEventListener('dblclick', close);
    const sh = O[i].sh = { i, w, e, hero, fill, sc, tab, c: 0, ct: 0, tb: 1, tbt: 1, from: null, films: [], y: 0, ly: -1 }; makeHero(sh); sizeHero(sh); return sh;
  }
  function makeHero(sh) {
    const d = sh.w.hero, h = sh.hero; let bg = d.bg;
    if (d.k || d.me) { const k = d.k || d.me, m = IMG[k]; bg = m[2]; sh.nat = m; h.innerHTML = `<img alt="${sh.w.name}" src="${imgSrc(k)}" decoding="async">`; if (d.me) { h.append(el('div', 'pg'), sh.pc = el('canvas')); sh.dots = []; } }
    if (d.wall) { h.classList.add('wall'); d.wall.forEach((p, j) => { const f = media(p, true); if (f.film) { sh.films.push(f.film); if (j === d.wall.length >> 1) sh.main = f.film; } h.append(f); }); }
    if (d.decks) { h.classList.add('decks'); d.decks.forEach(p => h.append(deck(p, true))); }
    if (d.ring) { h.classList.add('ring'); h.innerHTML = '<svg viewBox="-100 -100 200 200" preserveAspectRatio="xMidYMid meet"><circle r="29.6" fill="#2b2b2b"/><circle r="22.2" fill="#fff"/><circle r="19.4" fill="none" stroke="#f5a033" stroke-width="1.5"/><circle class="dot" r="10" fill="#f79a26"/></svg>'; sh.dot = h.querySelector('.dot'); }
    if (d.float) { h.classList.add('float'); h.style.background = 'linear-gradient(160deg,#f4f8ff,#cfe0ff)'; const at = [[50, 50, 40], [27, 47, 32], [73, 48, 32], [89, 26, 24], [10, 28, 24], [88, 78, 26], [11, 80, 26], [50, 12, 22]]; d.float.forEach((k, j) => { const m = el('img'), a = at[j]; m.src = imgSrc(k); m.alt = ''; m.dataset.a = a.join(); m.style.animationDelay = -j * 1.7 + 's'; m.style.animationDuration = 4 + j % 3 + 's'; h.append(m); }); }
    sh.e.style.setProperty('--bg', bg || '#ddd'); sh.base = d.wall ? bg : null; sh.ti = inkOn(d.k || d.me ? IMG[d.k || d.me][3] : bg || '#eaf1ff');
  }
  function sizeHero(sh) {
    const d = sh.w.hero, { PW, PH, FH } = S; let w = PW, h = FH, f = null; const full = d.full || [.5, .5];
    if (sh.nat) { const s = Math.max(PW / sh.nat[0], FH / sh.nat[1]); w = sh.nat[0] * s; h = sh.nat[1] * s; }
    if (d.wall) { const n = d.wall.length, m = n >> 1, col = n < 5 && S.W < 700, g = 6 * (n - 1), cw = col ? PW : Math.max(n < 5 ? 0 : FH * .5625, (PW - g) / n), ch = col ? (FH - g) / n : h; if (!col) w = cw * n + g; sh.hero.style.flexDirection = col ? 'column' : ''; [...sh.hero.children].forEach(c => { c.style.width = cw + 'px'; c.style.height = col ? ch + 'px' : ''; }); f = col ? { x: 0, y: m * (ch + 6), w, h: ch } : { x: m * (cw + 6), y: 0, w: cw, h }; }
    if (d.decks) { const n = d.decks.length, small = S.W < 700, c0 = sh.hero.children[0], r = +c0.style.getPropertyValue('--r'), sr = +c0.style.getPropertyValue('--sr'), cw = small ? Math.min(PW * .76, PH * .66 * r) : Math.min(PW * .83 / n, PH * (n > 3 ? .62 : .76) * r), gp = small ? 14 : cw * .11, x0 = small ? (PW - cw) / 2 : (PW - n * cw - (n - 1) * gp) / 2, y0 = (PH - cw / r) / 2 - (small ? 10 : 6), top = S.T - S.sy, j = small ? 0 : n >> 1;
      [...sh.hero.children].forEach((c, i) => { c.style.width = cw + 'px'; c.style.left = x0 + i * (cw + gp) + 'px'; c.style.top = y0 + top + 'px'; }); f = { x: x0 + j * (cw + gp), y: y0 + top + (r === sr ? 0 : cw * .105), w: cw, h: cw / sr }; const st = sh.sc.style; st.setProperty('--cw', cw + 'px'); st.setProperty('--cg', gp + 'px'); st.setProperty('--cx', x0 + 'px'); st.setProperty('--cy', y0 + 'px'); }
    if (d.ring) { const R = Math.min(PW, FH) * .296; f = { x: w / 2 - R * 1.08, y: h / 2 - R, w: R * 2.16, h: R * 2 }; sh.cover = Math.hypot(PW, FH) / 2 / (Math.min(PW, FH) / 200) / 10 * 1.03; }
    if (d.float) { const u = Math.min(PW, FH); [...sh.hero.children].forEach(c => { const a = c.dataset.a.split(',').map(Number), z = u * a[2] / 100; c.style.width = c.style.height = z + 'px'; c.style.left = `calc(${a[0]}% - ${z / 2}px)`; c.style.top = `calc(${a[1]}% - ${z / 2}px)`; }); f = { x: w * (PW > FH ? .16 : .02), y: h * .3, w: w * (PW > FH ? .68 : .96), h: h * .4 }; }
    sh.hw = w; sh.hh = h; sh.f = f || { x: 0, y: 0, w, h }; sh.hero.style.width = w + 'px'; sh.hero.style.height = h + 'px';
    sh.x1 = clamp(S.Le + PW / 2 - full[0] * w, S.Ri - w, S.Le); sh.y1 = clamp(S.sy + FH / 2 - full[1] * h, S.B - h, S.sy);
    const c = sh.sc.style; c.left = S.Le + 'px'; c.top = S.T + 'px'; c.width = S.PW + 'px'; c.height = S.PH + 'px'; c.setProperty('--w', S.PW + 'px'); c.setProperty('--h', S.PH + 'px'); sh.fill.style.height = S.T + 1 + 'px';
    if (sh.pc) { sh.pc.width = w; sh.pc.height = h; const g = sh.hero.querySelector('.pg'); g.style.background = `${grid.style.backgroundImage} 0 0/${S.cell * 5}px ${S.cell * 5}px`; }
  }
  function build(sh) {
    if (sh.blocks) return; const w = sh.w, sp = el('div', 'spacer', w.hero.me ? '' : `<p>${w.meta}</p>`); sp.style.setProperty('--hi', w.heroInk || w.ink); sp.dataset.cap = 'scroll'; if ((w.heroInk || w.ink) === '#fff') sh.e.classList.add('shade'); if (w.hero.ring) sp.style.height = 'calc(var(--h)*1.9)';
    if (w.hero.decks) { const t = el('div', 'strip'); t.append(...w.hero.decks.map(p => deck(p))); sp.append(t); sp.removeAttribute('data-cap'); }
    if (w.pat) { sh.sc.classList.add('pt'); for (const k in w.pat) sh.sc.style.setProperty('--' + k, w.pat[k]); }
    sh.sc.append(sp); sh.sp = sp; const list = [...w.blocks]; if (!w.hero.me) list.push(['next', { i: (sh.i + 1) % N, still: still((sh.i + 1) % N) }]);
    sh.blocks = list.map(([k, d]) => { const b = BLOCK[k](d, open); b.d = d; sh.sc.append(b.e); return b; });
    const io = new IntersectionObserver(a => a.forEach(x => { x.target.film.vis = x.isIntersecting; if (x.isIntersecting && sh.ct) play(x.target.film); else x.target.film.pause(); }), { root: sh.sc, threshold: .12 });
    sh.sc.querySelectorAll('.p.v').forEach(f => { sh.films.push(f.film); io.observe(f); }); sh.sc.addEventListener('scroll', () => { if (S.mouse) S.over = document.elementFromPoint(S.px, S.py); }, { passive: true }); layBlocks(sh);
  }
  const still = i => { const h = WORK[i].hero; if (h.wall) { const p = h.wall[h.wall.length >> 1]; return p.v ? `assets/film/${p.v}.jpg` : imgSrc(p.k); } if (h.decks) return imgSrc(h.decks[h.decks.length >> 1].c[0]); return h.k || h.me ? imgSrc(h.k || h.me) : h.float ? 'assets/img/conn-still.webp' : imgSrc('o-' + (WORK[i].orb || WORK[i].key)); };
  function layBlocks(sh) {
    sh.stops = []; for (const b of sh.blocks) { b.lay && b.lay(S.PW, S.PH); b.place && b.place(); b.top = b.e.offsetTop; b.bot = b.top + b.e.offsetHeight; for (const [y, c] of b.tones ? b.tones(S.PH) : [[0, b.d.bg || '#ffffff']]) sh.stops.push([b.top + y, c]); } sh.ly = -1;
  }

  const TO = .98, TC = .74;
  function drawSheet(sh, dt) {
    const o = O[sh.i], R = o.R, e = sh.e; if (sh.c !== sh.ct) { sh.c = sh.ct > sh.c ? Math.min(sh.ct, sh.c + dt / TO) : Math.max(sh.ct, sh.c - dt / TC); if (sh.c === sh.ct) settled(sh); }
    sh.tb += clamp(sh.tbt - sh.tb, -dt / .3, dt / .3); const c = sh.c, a = c > 0 ? 1 : seg(R.w / Math.max(1, R.h), 1.05, 1.75);
    if (a <= 0) { put(e, 'visibility', 'hidden'); if (sh.main && !sh.main.paused && !sh.ct) sh.main.pause(); return; }
    put(e, 'visibility', 'visible'); put(e, 'opacity', a.toFixed(3)); if (sh.main && sh.main.paused && (c > 0 || o.i === hot())) play(sh.main);
    const r = sh.from ? mixR(sh.from, R, ease.io(seg(c, 0, .72))) : R, h = r.h, pt = ease.io(seg(c, .04, .42)), pw = ease.io(seg(c, .14, .95)), ph = ease.io(seg(c, .1, 1)), p = ease.io(seg(c, .04, 1));
    const x1 = r.x, x2 = r.x + r.w, off = mix(h / 2, h + 8, pt), T = r.y + off, y1 = T - off * sh.tb, l = mix(x1, S.Le, pw), rr = mix(x2, S.Ri, pw), b = T + mix(h / 2, S.PH, ph), n = v => v.toFixed(1);
    if (c === 0) put(e, 'clipPath', `inset(${n(r.y)}px ${n(S.W - x2)}px ${n(S.H - r.y - h)}px ${n(x1)}px round ${n(h / 2)}px)`);
    else {
      const rt = Math.min(h / 2, T - y1), rb = Math.min(mix(h / 2, S.rp, p), (rr - l) / 2, b - T), up = Math.max(0, T - y1 - rt), room = Math.max(0, b - T - rb), side = d => { d = Math.max(0, d); const g = Math.min(S.ear, d * .5, up); return [g, Math.min(S.rp, d - g, room)]; }, [eL, cL] = side(x1 - l), [eR, cR] = side(rr - x2), A = (z, s, X, Y) => `A${n(z)} ${n(z)} 0 0 ${s} ${n(X)} ${n(Y)}`;
      put(e, 'clipPath', `path("M${n(x1 + rt)} ${n(y1)}H${n(x2 - rt)}${A(rt, 1, x2, y1 + rt)}V${n(T - eR)}${A(eR, 0, x2 + eR, T)}H${n(rr - cR)}${A(cR, 1, rr, T + cR)}V${n(b - rb)}${A(rb, 1, rr - rb, b)}H${n(l + rb)}${A(rb, 1, l, b - rb)}V${n(T + cL)}${A(cL, 1, l + cL, T)}H${n(x1 - eL)}${A(eL, 0, x1, T - eL)}V${n(y1 + rt)}${A(rt, 1, x1 + rt, y1)}Z")`);
    }
    /* the picture: covers the pill, ends up covering the page, never shows a gap */
    const d = sh.w.hero, f = sh.f, pf = d.pill || [.5, .5], wide = sh.from ? sh.from.w : mix(S.tall ? S.W * .8 : S.D * S.K, Math.max(S.tabW, r.w), S.q), s0 = Math.max(wide / f.w, h / f.h) * 1.08; let s = s0 * (1 / s0) ** p; s = Math.max(s, (rr - l) / sh.hw, (b - y1) / sh.hh);
    const pan = c === 0 && S.mouse && o.i === hot() ? clamp((S.px - x1) / r.w) - .5 : 0; sh.pan = mix(sh.pan || 0, pan, 1 - Math.exp(-dt * 7)); const fx = f.x + f.w * (pf[0] + sh.pan * .06), fy = f.y + f.h * pf[1], X1 = S.Le + S.PW / 2, Y1 = S.sy + S.FH / 2;
    let X = mix(x1 + r.w / 2 - fx * s, X1 - (X1 - sh.x1) * s, p), Y = mix(r.y + h / 2 - fy * s, Y1 - (Y1 - sh.y1) * s, p); X = clamp(X, rr - sh.hw * s, l); Y = clamp(Y, b - sh.hh * s, y1);
    const y = sh.blocks ? sh.sc.scrollTop : 0, back = sh.ct ? 1 : ease.io(c); if (!sh.dot) Y -= y * .28 * back; else sh.dot.setAttribute('transform', `scale(${(1 + (sh.cover - 1) * seg(y * back, 0, S.PH * .92) ** 2.2).toFixed(3)})`);
    put(sh.hero, 'transform', `translate(${X.toFixed(2)}px,${Y.toFixed(2)}px) scale(${s.toFixed(4)})`);
    put(sh.tab, 'transform', `translate(${n(x1)}px,${n(y1)}px)`); put(sh.tab, 'width', n(r.w) + 'px'); put(sh.tab, 'height', n(h) + 'px'); put(sh.tab, 'opacity', (seg(c, .55, .92) * seg(sh.tb, .4, 1)).toFixed(2));
    if (sh.blocks && sh.ct) {
      if (y !== sh.ly) { sh.ly = y; for (const q of sh.blocks) q.upd && q.upd(y); let tone = null; for (const q of sh.stops) if (y >= q[0] - 3) tone = q[1]; const past = tone && y >= sh.stops[0][0] - 3; const solid = past ? tone : sh.base; sh.fill.classList.toggle('on', !!solid); if (solid) sh.fill.style.backgroundColor = solid; sh.e.style.setProperty('--ti', past ? inkOn(tone) : sh.ti); put(sh.hero, 'visibility', y > sh.stops[0][0] + 4 ? 'hidden' : 'inherit'); }
      for (const q of sh.blocks) if (q.tick && q.bot > y && q.top < y + S.PH) q.tick(dt);
    } else put(sh.hero, 'visibility', 'inherit');
    if (sh.pc && c === 1) dots(sh, y, dt);
  }
  function dots(sh, y, dt) { /* the portrait: blue squares light up on the grid under the cursor */
    if (y > S.PH) return; const g = S.cell, x = sh.pc.getContext('2d'), Yo = sh.y1 - y * .28; if (S.mouse && S.py > S.T && (Math.abs(S.px - (sh.dx || 0)) + Math.abs(S.py - (sh.dy || 0)) > 3)) { sh.dx = S.px; sh.dy = S.py; for (let k = 0; k < 2; k++) sh.dots.push([Math.floor((S.px - sh.x1 + (Math.random() - .5) * g * 9) / g) * g, Math.floor((S.py - Yo + (Math.random() - .5) * g * 9) / g) * g, 1, ['#0066ff', '#0066ff', '#5e9bff', '#1417a8', '#00c3ff'][Math.random() * 5 | 0]]); }
    if (!S.mouse && Math.random() < dt * 5) sh.dots.push([Math.floor((S.PW * Math.random() - sh.x1) / g) * g, Math.floor(S.PH * Math.random() / g) * g, 1.4, '#0066ff']); if (!sh.dots.length && !sh.dirty) return; x.clearRect(0, 0, sh.pc.width, sh.pc.height); sh.dots = sh.dots.filter(d => (d[2] -= dt * .9) > 0).slice(-90); sh.dirty = sh.dots.length; for (const d of sh.dots) { x.globalAlpha = Math.min(1, d[2] * 2); x.fillStyle = d[3]; x.fillRect(d[0] + 1, d[1] + 1, g - 1, g - 1); } x.globalAlpha = 1;
  }
  let Z = 1;
  function open(i, from) {
    if (S.mode === 'intro') return; if (S.open === i && O[i].sh.ct) return; S.roll = null; S.charge = 0; S.armed = false; const sh = sheet(i); build(sh); stopDemo(true); const prev = S.open; if (prev >= 0 && prev !== i) { const p = O[prev].sh; p.tbt = 0; p.under = true; p.e.classList.remove('live'); p.e.classList.add('under'); p.films.forEach(v => v.pause()); hush(p); }
    if (sh.under || sh.c > 0) { sh.under = false; sh.c = 0; } sh.e.classList.remove('under'); sh.from = from ? { x: from.left, y: from.top, w: from.width, h: from.height } : null; sh.tb = sh.tbt = 1; sh.ct = 1; sh.sc.scrollTop = 0; sh.ly = -1; sh.e.style.zIndex = ++Z;
    if (prev < 0) { S.offOn = false; for (const o of O) { o.s = o.i === i ? S.tabW : S.sd; o._s = 0; } if (!S.tall) O[i].r = Math.max(O[i].r, 1.4); } S.open = i; S.mode = 'open'; S.qt = 1; S.hover = S.side = -1; hash(WORK[i].key); body.classList.add('opened'); label();
  }
  function close() {
    if (S.mode !== 'open') return; const o = O[S.open], sh = o.sh; if (!sh) return; for (const q of O) if (q.sh && q.sh !== sh) { q.sh.c = q.sh.ct = 0; q.sh.under = false; q.sh.e.classList.remove('under'); q.sh.tb = q.sh.tbt = 1; } sh.ct = 0; sh.from = null; sh.e.classList.remove('live'); sh.fill.classList.remove('on'); sh.films.forEach(v => { if (v !== sh.main) v.pause(); }); hush(sh); o.r = S.K; o._r = 0; S.last = S.open; S.open = -1; S.mode = 'home'; S.qt = 0; S.hover = -1; S.idle = -4; hash(''); body.classList.remove('opened'); o.b.focus({ preventScroll: true }); label();
  }
  function settled(sh) { if (sh.c === 1) { sh.from = null; sh.e.classList.add('live'); sh.sc.focus({ preventScroll: true }); for (const o of O) if (o.sh && o.sh.under) { o.sh.under = false; o.sh.e.classList.remove('under'); o.sh.c = o.sh.ct = 0; o.sh.tb = o.sh.tbt = 1; put(o.sh.e, 'visibility', 'hidden'); } sh.films.forEach(v => { if (v.vis || sh.hero.contains(v)) play(v); }); if (S.mouse) S.over = document.elementFromPoint(S.px, S.py); label(); } else { sh.sc.scrollTop = 0; sh.films.forEach(v => { if (v !== sh.main) v.pause(); }); } }
  const hush = sh => sh.films.forEach(v => { if (!v.muted) { v.muted = true; v.dispatchEvent(new Event('hush')); } });
  const hash = k => { try { if (location.hash.slice(1) !== k) history.replaceState(null, '', k ? '#' + k : location.pathname + location.search); } catch { /* some frames forbid it */ } };

  /* ---------- pointer, hover, names ---------- */
  const hot = () => S.mode === 'open' ? S.side : S.hover;
  function pick(x, y, near) { const cur = hot(), inR = (o, m, v) => x > o.R.x - m && x < o.R.x + o.R.w + m && y > o.R.y - v && y < o.R.y + o.R.h + v; const m = (S.mode === 'open' ? S.sg : S.g) / 2; if (cur >= 0 && inR(O[cur], m, near)) return cur; for (const o of O) if (inR(o, m, near)) return o.i; return -1; }
  function hit() {
    if (S.roll !== null && S.mode === 'home') { S.hover = S.roll; return; } if (!S.mouse || S.demo >= 0) return; if (S.mode === 'home') { if (S.q > .03) return; S.hover = pick(S.px, S.py, Math.min(30, S.D * .4)); } else if (S.mode === 'open') { const i = S.py < S.T ? pick(S.px, S.py, 6) : -1; S.side = i === S.open ? -1 : i; }
  }
  const arrow = '<svg viewBox="-1 -1 19 22"><path d="M0 0L17 10.7L7.9 12.2L3.4 20.4Z" fill="#0062ff" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" paint-order="stroke"/></svg><b><span></span></b>';
  const cur = id => { const e = $(id); e.innerHTML = arrow; return { e, b: e.querySelector('b'), s: e.querySelector('span'), x: 0, y: 0, t: null, say(t) { if (t === this.t) return; this.t = t; this.s.textContent = t; this.w = this.s.offsetWidth; this.b.style.width = this.w + 'px'; }, at(x, y) { this.x = x; this.y = y; put(e, 'transform', `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0)`); e.classList.toggle('flip', x > S.W - (this.w || 0) - 26); }, on(v) { e.classList.toggle('on', v); } }; };
  const me = cur('#me'), ghost = cur('#ghost'); ghost.say('shibili nuhman');
  function label() { const h = hot(); let t = YOU; if (h >= 0) t = WORK[h].name; else if (S.mode === 'open' && S.over && S.over.closest) { const c = S.over.closest('[data-cap]'); if (c && c.dataset.cap) t = c.dataset.cap; } me.say(t); }
  addEventListener('relabel', label);
  addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; if (!S.mouse) { S.mouse = true; body.classList.add('mouse'); } body.classList.remove('key'); if (S.roll !== null && Math.hypot(e.clientX - S.rx, e.clientY - S.ry) > 6) S.roll = null; S.px = e.clientX; S.py = e.clientY; S.over = e.target; S.idle = Math.min(S.idle, 0) === 0 ? 0 : S.idle; if (S.demo >= 0) stopDemo(); });
  document.documentElement.addEventListener('pointerleave', () => { if (S.mode === 'home') S.hover = -1; S.px = S.py = -99; S.side = -1; });
  addEventListener('pointerdown', e => { if (S.mode === 'intro') { if (e.pointerType === 'mouse') skip(); else { S.drag = e.clientY; S.drag0 = e.clientY; } return; } S.idle = -6; if (S.demo >= 0) stopDemo(); if (e.pointerType === 'mouse' || S.mode !== 'home') return; S.tx = e.clientX; S.ty = e.clientY; S.slid = false; S.hover = pick(e.clientX, e.clientY, S.tall ? 5 : 26); });
  addEventListener('pointermove', e => { if (e.pointerType === 'mouse' || S.mode !== 'home' || S.tx == null) return; if (Math.hypot(e.clientX - S.tx, e.clientY - S.ty) > 9) S.slid = true; S.hover = pick(e.clientX, e.clientY, S.tall ? 5 : 40); });
  addEventListener('pointerup', e => { if (e.pointerType === 'mouse' || S.mode !== 'home') return; S.tx = null; S.tap = performance.now(); if (!S.slid && S.hover >= 0) open(S.hover); });
  row.addEventListener('click', e => { if (!tapped() && S.mode === 'home' && S.hover >= 0 && !e.target.closest('.o')) open(S.hover); });
  /* ---------- scrolling runs the show: intro beats, then one circle at a time, then project to project ---------- */
  addEventListener('wheel', e => {
    if (e.ctrlKey) return; const d = (Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX) * (e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? S.H : 1), now = performance.now(), fresh = now - S.wheelAt > 170; S.wheelAt = now; if (!d) return;
    if (S.mode === 'intro') nudge(clamp(d, -140, 140) * .0042, fresh); else if (S.mode === 'home') roll(d, now, fresh); else pull(d, fresh);
  }, { passive: true });
  addEventListener('pointermove', e => { if (S.mode !== 'intro' || S.drag == null || e.pointerType === 'mouse') return; const d = S.drag - e.clientY; if (Math.abs(d) < 3) return; S.drag = e.clientY; nudge(d * .012, S.fresh !== false); S.fresh = false; });
  const lift = e => { if (S.drag == null) return; const still = Math.abs(e.clientY - S.drag0) < 9; S.drag = null; S.fresh = true; if (still && e.type === 'pointerup' && S.mode === 'intro') { S.tap = performance.now(); skip(); } };
  addEventListener('pointerup', lift); addEventListener('pointercancel', lift);
  function roll(d, now, fresh) {
    if (S.q > .03 || now < (S.quiet || 0)) return; if (S.demo >= 0) stopDemo(); S.idle = -6; if (fresh || d * S.acc < 0) S.acc = 0; S.acc += d; if (Math.abs(S.acc) < (S.roll === null && fresh ? 30 : 90) || now - (S.rollAt || 0) < 95) return;
    const v = Math.sign(S.acc); S.acc = 0; S.rollAt = now; if (S.hover < 0 && v < 0) { rewind(); return; } S.rx = S.px; S.ry = S.py; S.roll = Math.min(N - 1, S.hover < 0 ? 0 : S.hover + v); if (S.roll < 0) S.roll = -1;
  }
  /* at the very end of a page a second push opens the next project */
  const last$ = sh => sh && sh.blocks && sh.blocks[sh.blocks.length - 1], ended = sh => sh.sc.scrollTop + sh.sc.clientHeight >= sh.sc.scrollHeight - 2;
  function pull(d, fresh) { const sh = O[S.open].sh, b = last$(sh); if (!b || !b.fire || sh.c < 1) return; if (d < 0 || !ended(sh)) { S.charge = 0; S.armed = false; return; } if (fresh) S.armed = true; if (!S.armed) return; S.charge = (S.charge || 0) + Math.min(d, 120); if (S.charge > 460) { S.charge = 0; S.armed = false; b.fire(); } }
  addEventListener('touchstart', e => { const sh = S.mode === 'open' && O[S.open].sh; S.ty0 = sh && last$(sh)?.fire && ended(sh) ? e.touches[0].clientY : null; }, { passive: true });
  addEventListener('touchmove', e => { if (S.ty0 != null) { S.charge = Math.max(0, S.ty0 - e.touches[0].clientY) * 3.4; S.wheelAt = performance.now(); } }, { passive: true });
  addEventListener('touchend', () => { if (S.ty0 != null && S.charge > 460 && S.mode === 'open') { S.charge = 0; last$(O[S.open].sh).fire(); } S.ty0 = null; }, { passive: true });
  addEventListener('keydown', e => {
    if (e.metaKey || e.ctrlKey || e.altKey) return; body.classList.add('key'); if (S.mode === 'intro') { const f = e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' ' || e.key === 'ArrowRight', b = e.key === 'ArrowUp' || e.key === 'PageUp' || e.key === 'ArrowLeft'; if (f || b) { e.preventDefault(); nudge(f ? .3 : -.3, true); } else if (e.key !== 'Shift' && e.key !== 'Tab') skip(); return; } S.roll = null; S.idle = -9; if (S.demo >= 0) stopDemo(); const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (S.mode === 'home') { const v = S.tall && !d ? (e.key === 'ArrowDown') - (e.key === 'ArrowUp') : d; if (v) { e.preventDefault(); S.mouse = false; const i = S.hover < 0 ? (v > 0 ? 0 : N - 1) : (S.hover + v + N) % N; S.hover = i; O[i].b.focus(); } else if (e.key === 'Enter' && S.hover >= 0) { e.preventDefault(); open(S.hover); } }
    else { if (d) { e.preventDefault(); open((S.open + d + N) % N); } else if (e.key === 'Escape') close(); }
  });
  addEventListener('hashchange', () => { const i = WORK.findIndex(w => w.key === location.hash.slice(1)); if (S.mode === 'intro') return; if (i >= 0) open(i); else if (S.mode === 'open') close(); });

  /* ---------- when nobody moves, Shibili's cursor shows how it works ---------- */
  const TOUR = ['mirage','zee','dulight','photography','ethra','wrapshap','district','me'].map(k => WORK.findIndex(w => w.key === k)).filter(i => i >= 0);
  function demo(dt) {
    if (S.mode !== 'home' || S.q > 0) return; S.idle += dt; if (S.demo < 0) { if (S.idle > 1.6 && S.hover < 0 && !calm) { S.demo = 0; S.dt = 0; ghost.on(true); ghost.at(S.W * .78, S.H * .72); } return; }
    S.dt += dt; const i = TOUR[S.demo % TOUR.length], o = O[i], R = o.R, gx = R.x + R.w * .62, gy = R.y + R.h * .7, a = 1 - Math.exp(-dt * 6.5); ghost.at(mix(ghost.x, gx, a), mix(ghost.y, gy, a)); if (S.dt > .55) { S.hover = i; ghost.say(WORK[i].name); } if (S.dt > 2.7) { S.demo++; S.dt = 0; S.hover = -1; ghost.say('shibili nuhman'); if (S.demo > 15) stopDemo(); }
  }
  function stopDemo(quiet) { if (S.demo >= 0) { S.demo = -1; if (!quiet) S.hover = -1; } S.idle = -6; ghost.on(false); ghost.say('shibili nuhman'); }

  /* ---------- every frame ---------- */
  function step(dt) {
    S.t += dt; S.fd = dt; if (S.mode === 'intro') { if (!S.frozen) drive(dt); intro(S.it); } hit(); demo(dt);
    for (const o of O) { const on = o.i === S.hover, busy = o.sh && o.sh.c > 0; spring(o, 'r', on || busy && S.open !== o.i || busy ? S.K : 1, dt, 190, 23); spring(o, 'tall', S.tall && (on || busy) ? 1.75 : 1, dt, 190, 23); spring(o, 's', o.i === S.open ? S.tabW : o.i === S.side ? S.sd * 3.4 : S.sd, dt, 230, 26); o.r = Math.max(1, o.r); }
    if (S.q !== S.qt) S.q = S.qt > S.q ? Math.min(1, S.q + dt / .74) : Math.max(0, S.q - dt / .66);
    let A = S.tall ? layV() : layH(S.F, S.W / 2, S.by); if (S.land < 1) { const B = layH(S.pf, S.pcx, S.pby + (S.lift || 0)), t = S.land, ml = (a, b) => ({ x: mix(a.x, b.x, t), y: mix(a.y, b.y, t), k: mix(a.k, b.k, t) }); A = { m: ml(B.m, A.m), o: ml(B.o, A.o), v: ml(B.v, A.v), r: B.r.map((r, i) => mixR(r, A.r[i], t)) }; }
    const Zs = S.q > 0 ? strip(dt) : null, act = S.open >= 0 ? S.open : S.last ?? 0, eq = ease.io(S.q);
    for (const o of O) {
      const k = Zs ? ease.io(clamp(S.q * 1.22 - .22 * Math.min(1, Math.abs(o.i - act) / 9))) : 0, R = o.R = k ? mixR(A.r[o.i], Zs[o.i], k) : A.r[o.i]; put(o.b, 'transform', `translate(${R.x.toFixed(2)}px,${R.y.toFixed(2)}px)`); put(o.b, 'width', R.w.toFixed(2) + 'px'); put(o.b, 'height', R.h.toFixed(2) + 'px');
      const back = S.mode === 'open' && o.i === S.open ? seg(1 - (o.sh ? o.sh.c : 0), .2, 1) : 1; put(o.b, 'opacity', (o.pop > .02 ? Math.max(back, 0) : 0).toFixed(2));
    }
    S.la = S.la ?? 0; const la = S.la * (1 - seg(eq, 0, .45)), gone = S.W * .1 * eq, up = S.tall ? S.H * .06 * eq : 0; letter(L.m, { ...A.m, x: A.m.x - (S.tall ? 0 : gone), y: A.m.y - up }, la); letter(L.o, A.o, la * S.lo); letter(L.v, { ...A.v, x: A.v.x + (S.tall ? 0 : gone), y: A.v.y + up }, la);
    for (const o of O) { if (o.i === hot() || o.sh && (o.sh.c > 0 || o.sh.ct > 0)) sheet(o.i); if (o.sh) drawSheet(o.sh, dt); }
    if (S.mode !== 'intro') { const g = S.mode === 'home' && S.hover < 0 && S.q < .02 ? 1 : 0; S.gr = mix(S.gr ?? 1, g, 1 - Math.exp(-dt * (g ? 5 : 11))); put(grid, 'opacity', S.gr < .004 ? '0' : S.gr.toFixed(3)); $('#sign').classList.toggle('on', S.mode === 'home' && S.q < .3); }
    if (S.charge && performance.now() - S.wheelAt > 260 && S.ty0 == null) S.charge = S.charge < 2 ? 0 : S.charge * Math.exp(-dt * 7); if (S.mode === 'open') { const b = last$(O[S.open].sh); if (b && b.charge) b.charge(clamp((S.charge || 0) / 460)); }
    label(); if (S.mouse && S.roll !== null && S.mode === 'home') { const R = S.hover >= 0 ? O[S.hover].R : null, a = 1 - Math.exp(-dt * 14); me.at(mix(me.x, R ? R.x + R.w * .7 : S.px, a), mix(me.y, R ? R.y + R.h * .72 : S.py, a)); me.on(true); }
    else if (S.mouse) { me.at(S.px, S.py); me.on(S.px > -50 && S.demo < 0 && S.mode !== 'intro'); } else if (S.mode === 'home' && S.hover >= 0 && S.demo < 0) { const R = O[S.hover].R; me.at(R.x + R.w - S.D * .35, R.y + R.h - S.D * .2); me.on(true); } else me.on(false);
  }

  /* ---------- the intro, drawn from the original nine pages ---------- */
  const text = $('#text'), gd = $('#guides'), lines = [...para.querySelectorAll('.ln')], lab = para.querySelector('.lab'), hi = $('#hi'), G = {}; hi.innerHTML = HI.map(d => `<path d="${d}"/>`).join('');
  for (const k of ['v0', 'v1', 'v2', 'v3', 'h0', 'h1', 'h2']) { G[k] = el('i', k[0]); gd.append(G[k]); }
  text.innerHTML = `<div class="box"></div><div class="box two"></div><svg id="mt">${MEET.map(m => `<path d="${m[2]}"/>`).join('')}</svg><b>Visual Designer</b><s></s>`; const [bx1, bx2, mt, vd, caret] = text.children;
  const rnd = (i, j) => { const s = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return s - Math.floor(s); };
  const DOTS = [[376, 121, 1, 0, 470, 215], [783, 121, 1, 0, 485, 215], [658, 230, 1, 1, 877, 293], [877, 293, 1, 0, 799, 387], [1144, 324, 2, 0, 1112, 340], [533, 356, 2, 3, 439, 622], [736, 387, 1, 0, 689, 481], [439, 438, 1, 4, 439, 438], [924, 450, 1, 1, 924, 528], [658, 544, 1, 2, 721, 544], [361, 622, 1, 0, 1190, 560], [788, 622, 1, 1, 612, 300], [1018, 762, 1, 1, 1018, 640]], TINT = ['#0066ff', '#1551b8', '#1417a8', '#0a1aff', '#b8d4ff'];
  /* the beats: the first line alone (to 8), then word by word from W0 (when one is fully there the next is halfway), then the o's open inside the paragraph from P0, then the word flies to the middle from LA */
  const W0 = 8.1, WS = .13, WE = W0 + (words.length + 2) * WS, P0 = WE + .2, PE = P0 + .5 + (N - 1) * .062, LA = PE + .2, END = LA + 1.05;
  function portrait(t) { /* where the portrait sits, from full screen to the thumbnail to the last o */
    const { W, H, th } = S, big = W > H, z0 = big ? 1.4 : 1.04, fw = big ? W * .636 : W * .86, fh = big ? H * .574 : W * .86 * .56, sq = big ? H * .54 : W * .56, K = [{ x: 0, y: 0, w: W, h: H, z: z0, fx: .53, fy: big ? .36 : .42, px: .515, py: .45 }, { x: (W - fw) / 2, y: (H - fh) / 2, w: fw, h: fh, z: 1, fx: .5, fy: .5, px: .5, py: .5 }, { x: (W - sq) / 2, y: (H - sq) / 2, w: sq, h: sq, z: 1, fx: .52, fy: .5, px: .5, py: .5 }, { ...th, y: th.y + (S.lift || 0), z: 1, fx: .5, fy: .5, px: .5, py: .5 }], at = [4.7, 5.4, 5.6, 6.15, 6.3, 7]; let k = K[0]; const m = (a, b, u) => { const o = {}; for (const q in a) o[q] = mix(a[q], b[q], u); return o; };
    if (t > at[0]) k = m(K[0], K[1], ease.io(seg(t, at[0], at[1]))); if (t > at[2]) k = m(K[1], K[2], ease.io(seg(t, at[2], at[3]))); if (t > at[4]) k = m(K[2], K[3], ease.io(seg(t, at[4], at[5]))); k = { ...k, rad: 0 }; const f = ease.io(seg(t, LA, LA + .85)); if (f) { const R = O[N - 1].R; k = { ...m(k, { x: R.x, y: R.y, w: R.w, h: R.h, z: 1.9, fx: .525, fy: .33, px: .5, py: .5, rad: 0 }, f), rad: f * Math.max(k.w, k.h) }; }
    const I = IMG['me-portrait'], s = Math.max(k.w / I[0], k.h / I[1]) * k.z * (1 + .035 * seg(t, 3.2, 4.8) * (1 - seg(t, 4.7, 5.4))), iw = I[0] * s, ih = I[1] * s; return { ...k, s, ix: clamp(k.w * k.px - iw * k.fx, k.w - iw, 0), iy: clamp(k.h * k.py - ih * k.fy, k.h - ih, 0), iw, ih };
  }
  function intro(t) {
    const { W, H, cell: g } = S, big = W > H, A = big ? W * 39.5 / 1920 : W * .072, B = A * 1.815, cx = W * .503, y0 = H * .519, x = ease.expo; para.style.visibility = row.style.visibility = 'visible';
    /* grid and guides */
    const wide = seg(t, 5.4, 7.2); grid.style.opacity = (seg(t, 0, .5) * mix(1, .92, wide)).toFixed(3); grid.style.setProperty('--a', mix(0, 52, wide).toFixed(1) + '%'); grid.style.setProperty('--b', mix(0.01, 118, wide).toFixed(1) + '%');
    S.lift = (S.l0 || 0) * (1 - ease.io(seg(t, W0, WE - .25)));
    const n = t < .95 ? 0 : t < 1.4 ? Math.min(4, 1 + Math.floor((t - .95) / .09)) : Math.min(8, 4 + Math.floor(seg(t, 1.42, 1.86) * 4.01)), tw = (n < 5 ? [0, .81, 1.33, 1.84, 2.17][n] : [2.9, 3.45, 3.98, 4.33][n - 5]) * A; const real = vd.offsetWidth || B * 6; if (S.frozen || S.tw == null) { S.tw = tw; S.vw = real; } else { spring(S, 'tw', tw, S.fd, 800, 40); spring(S, 'vw', real, S.fd, 900, 37); }
    const w1 = S.tw + A * .62, X1 = cx - w1 / 2, X2 = cx + w1 / 2, VW = S.vw, w2 = (VW + B * .16) * ease.io(seg(t, 1.98, 2.55)), Xa = cx - (VW + B * .16) / 2, Xb = Xa + w2, two = t > 1.98, y1 = y0 - A * 1.06, y2 = y0 + B * .99, fade = 1 - seg(t, 3.15, 3.5);
    const V = (e, X, p, a) => { put(e, 'transform', `translateX(${X.toFixed(1)}px) scaleY(${p.toFixed(3)})`); put(e, 'opacity', a.toFixed(2)); }, Q = (e, Y, p, a) => { put(e, 'transform', `translateY(${Y.toFixed(1)}px) scaleX(${p.toFixed(3)})`); put(e, 'opacity', a.toFixed(2)); }, bo = seg(t, .82, .95), k2 = two ? 1 : 0;
    V(G.v0, mix(W * .5106, X1, x(seg(t, .85, 1.2))), x(seg(t, .15, .95)), .75 * fade); V(G.v1, X2, 1, .75 * bo * fade); V(G.v2, Xa, 1, .75 * k2 * fade); V(G.v3, Xb, 1, .75 * k2 * fade); Q(G.h0, y0, x(seg(t, .25, 1.05)), .75 * fade); Q(G.h1, y1, 1, .75 * bo * fade); Q(G.h2, y2, 1, .75 * k2 * fade);
    /* meet your visual designer */
    put(text, 'visibility', t < 4.1 ? 'visible' : 'hidden'); bx1.style.cssText = `left:${X1}px;top:${y1}px;width:${w1}px;height:${y0 - y1}px;opacity:${bo}`; bx2.style.cssText = `left:${Xa}px;top:${y0}px;width:${Math.max(0, w2)}px;height:${y2 - y0}px;opacity:${k2}`; mt.style.cssText = `left:0;top:0;width:1px;height:1px;transform:translate(${cx - S.tw / 2}px,${y0 - A * .29}px) scale(${A},${-A})`; [...mt.children].forEach((p, i) => { p.setAttribute('transform', `translate(${MEET[i][1]} 0)`); p.style.opacity = i < n ? 1 : 0; });
    const face = S.frozen || S.fixed || !two ? 0 : 1 + Math.floor(S.spun / .16) % 8; /* the title tries on other faces until the page has loaded; the box snaps to every width */
    const fs = face && S.fw ? Math.min(B, W * .92 / S.fw[face]) : B; vd.style.cssText = `font-size:${fs}px;left:${Xa + B * .07}px;top:${y0 + B * .01 + (B - fs) * .6}px;opacity:${k2};${face ? `font-family:Face${face};font-style:normal;` : ''}clip-path:${t < 2.55 ? `inset(-20% ${Math.max(0, VW - w2)}px -30% -10%)` : 'none'}`; const cxr = two ? Xb - B * .08 : cx + S.tw / 2 + 3; caret.style.cssText = `left:${cxr}px;top:${two ? y0 + B * .12 : y1 + A * .12}px;height:${two ? B * .78 : A * .82}px;opacity:${t > .85 && t < 3.3 && ((S.still ? S.t : t) % .7 < .42 || t > 1.98 && t < 2.6) ? 1 : 0}`;
    /* the portrait arrives cell by cell */
    const P = portrait(t); ctx.clearRect(0, 0, W, H); const p = seg(t, 3.12, 3.98) * 1.36, solid = t >= 3.98, nx = Math.ceil(W / g), ny = Math.ceil(H / g); const gone = t >= LA + 1.01; put(port, 'visibility', solid && !gone ? 'visible' : 'hidden');
    if (p > 0 && !solid && portImg.complete) { const far = Math.hypot(W, H) * .62, blue = []; ctx.beginPath(); for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const d = p - (.72 * Math.hypot(i * g - W * .62, j * g - H * .58) / far + .3 * rnd(i, j)); if (d > .085) ctx.rect(i * g, j * g, g, g); else if (d > 0) blue.push([i, j, rnd(j, i)]); } ctx.fillStyle = '#fff'; ctx.fill(); ctx.globalCompositeOperation = 'source-atop'; ctx.drawImage(portImg, P.x + P.ix, P.y + P.iy, P.iw, P.ih); ctx.globalCompositeOperation = 'source-over'; for (const [i, j, c] of blue) { ctx.fillStyle = c > .86 ? '#1417a8' : c > .7 ? '#5e9bff' : c > .62 ? '#b8d4ff' : '#0066ff'; ctx.fillRect(i * g, j * g, g, g); } }
    if (t > 3.7 && t < 6.7) DOTS.forEach((d, i) => { const on = seg(t, 3.7 + i * .03, 3.9 + i * .03) * (1 - seg(t, 5.9 + i * .05, 6.1 + i * .05)); if (on <= 0) return; const h = t > 4.35 + i * .085, X = (h ? d[4] : d[0]) / 1600 * W, Y = (h ? d[5] : d[1]) / 900 * H; ctx.globalAlpha = on; ctx.fillStyle = TINT[d[3]]; ctx.fillRect(Math.floor(X / g) * g, Math.floor(Y / g) * g, g * d[2], g * d[2]); ctx.globalAlpha = 1; });
    port.style.cssText = `visibility:${solid && !gone ? 'visible' : 'hidden'};transform:translate(${P.x}px,${P.y}px);width:${P.w}px;height:${P.h}px;border-radius:${P.rad}px;z-index:${t > 6.3 ? 5 : 'auto'};box-shadow:0 ${P.w * .05}px ${P.w * .12}px rgba(20,20,60,${.16 * seg(t, 6.6, 7.1) * (1 - seg(t, LA - .05, LA + .35))});opacity:${1 - seg(t, LA + .77, LA + .99)};--e:${seg(t, 4.7, 4.85) * (1 - seg(t, P0 - .3, P0))}`; portImg.style.transform = `translate(${P.ix}px,${P.iy}px) scale(${P.s})`;
    /* the paragraph */
    const up = i => ease.soft(seg(t, W0 + i * WS, W0 + (i + 2) * WS));
    lines.forEach((l, i) => { const a = i ? 1 : ease.out(seg(t, 6.5, 7.05)), b = ease.io(seg(t, LA - .1 + i * .05, LA + .4 + i * .05)); l.style.opacity = (a * (1 - b)).toFixed(3); l.style.transform = `translateY(${(S.lift + (1 - a) * S.pf * .35 - b * S.pf * 1.1).toFixed(1)}px)`; });
    words.forEach((w, i) => { const a = up(i), pop = w.className === 'em'; w.style.opacity = a.toFixed(3); w.style.transform = a >= 1 ? 'none' : `translateY(${((1 - a) * S.pf * .62).toFixed(1)}px)` + (pop ? ` scale(${mix(.5, 1, a).toFixed(3)}) rotate(${((1 - a) * -24).toFixed(1)}deg)` : ''); }); hi.style.clipPath = `inset(-20% ${((1 - ease.soft(seg(t, 7, 7.75))) * 108).toFixed(1)}% -20% -5%)`; [lab.firstElementChild, ...lab.lastElementChild.children].forEach((e, i) => { const a = ease.back(seg(t, 7.1 + i * .08, 7.4 + i * .08)); e.style.transform = `scale(${Math.max(0, a).toFixed(3)})`; e.style.transformOrigin = '0 50%'; });
    /* move becomes m(ooooo)ve */
    S.rise = S.lift;     const last = up(words.length); S.la = last; S.lift += (1 - last) * S.pf * .62 * (t > W0 ? 1 : 0); S.lo = 1 - ease.io(seg(t, P0, P0 + .35)); O.forEach((o, i) => { const a = seg(t, P0 + .05 + i * .062, P0 + .47 + i * .062); o.pop = a <= 0 ? 0 : ease.back(a); }); S.land = ease.io(seg(t, LA, LA + .9));
    /* his cursor does the work */
    const vx = S.vEnd || [W * .6, H * .7], pts = [[0, W * 1.04, H * .86], [.8, W * .5106, y0], [1, X2, y0 + 2], [1.95, X2, y0 + 2], [2.02, Xa + 2, y2], [2.6, Xb, y2], [3.3, Xb, y2], [4.05, W * .86, H * .8], [4.7, W - 3, H - 3]]; let c; if (t < 4.7) { c = pts[0].slice(1); for (let i = 1; i < pts.length; i++) if (t > pts[i - 1][0]) { const u = ease.io(seg(t, pts[i - 1][0], pts[i][0])); c = [mix(pts[i - 1][1], pts[i][1], u), mix(pts[i - 1][2], pts[i][2], u)]; } if (t > 1.98 && t < 3.3) c = [Xb, y2]; } else { const br = [P.x + P.w, P.y + P.h], tr = [P.x + P.w, P.y], u = ease.io(seg(t, 6.75, 7.2)); c = [mix(br[0], tr[0], u), mix(br[1], tr[1], u)]; const v = ease.io(seg(t, 7.2, 7.85)); if (v) c = [mix(P.x + P.w, S.tag[0], v), mix(P.y, S.tag[1] + S.rise, v)]; }
    if (t > W0) { const at = [[S.tag[0], S.tag[1]], ...S.wp, [vx[0], vx[1] - S.rise]], q = Math.min((t - W0) / WS, at.length - 1), j = Math.min(at.length - 2, Math.floor(q)), u = ease.soft(q - j); c = [mix(at[j][0], at[j + 1][0], u), mix(at[j][1], at[j + 1][1], u) + S.rise]; }
    if (t > WE) c = vx; const ask = S.still > .55; ghost.say(ask ? 'scroll' : 'shibili nuhman'); ghost.at(c[0], c[1] + (ask ? Math.max(0, Math.sin((S.still - .55) * 4.2)) * 9 : 0)); ghost.on(t > .05 && t < LA + .45);
    if (t >= END && !S.frozen) finish();
  }
  /* the first line types itself; after that every beat waits for a scroll. each push moves one beat and settles there */
  const REST = [2.9, 4.3, 5.5, 7.95, WE + .1, PE + .1, END]; S.goal = REST[0]; S.v = 0; S.still = 0;
  function nudge(d, fresh) {
    if (S.skip) return; S.asked = true; const dir = Math.sign(d), at = S.it, g = Math.max(S.goal, REST[0]);
    if (at < REST[0]) { if (dir > 0) { S.goal = REST[1]; S.cap = 1; S.dir = 1; S.set = false; } return; }
    if (fresh || dir !== S.dir || S.cap == null || S.still > .22) { S.dir = dir; S.cap = dir > 0 ? REST.findIndex(r => r > at + .03) : REST.length - 1 - [...REST].reverse().findIndex(r => r < at - .03); if (S.cap < 0 || S.cap >= REST.length) S.cap = dir > 0 ? REST.length - 1 : 0; S.goal = at; }
    S.set = false; S.goal = dir > 0 ? Math.min(REST[S.cap], Math.max(S.goal, at) + d) : Math.max(REST[S.cap], Math.min(S.goal, at) + d); void g;
  }
  const HOLD = 2.56; S.spun = 0; S.fixed = false; S.loaded = false;
  function drive(dt) {
    if (S.it > 1.98) S.spun += dt; if (S.it >= HOLD && S.loaded && (S.asked || S.skip || S.spun > 1.9)) S.fixed = true; const wall = S.fixed ? END + 1 : HOLD;
    if (S.skip) { S.it = Math.min(wall, S.it + dt * S.rate); return; } if (S.it < REST[0]) { S.it = Math.min(REST[0], wall, S.it + dt * (S.goal > REST[0] ? 2.6 : 1)); return; }
    if (!S.set && S.drag == null && performance.now() - S.wheelAt > 150 && S.cap != null) { S.set = true; S.goal = REST[S.cap]; }
    const gap = S.goal - S.it, lim = S.set ? 1.75 : 4.5; S.v = mix(S.v, clamp(gap * 9, -lim, lim), 1 - Math.exp(-dt * 13)); if (Math.abs(gap) < .006) { S.it = S.goal; S.v = 0; S.still += dt; } else { S.it = clamp(S.it + S.v * dt, REST[0], END); S.still = 0; }
  }
  function rewind() { /* scrolling up from the row goes back into the intro */
    if (calm) return; S.mode = 'intro'; S.skip = false; S.fixed = S.asked = true; S.rate = 1; S.it = END - .04; S.cap = REST.length - 2; S.goal = REST[S.cap]; S.dir = -1; S.set = true; S.v = 0; S.still = 0; S.roll = null; S.hover = -1; S.acc = 0; me.on(false); $('#sign').classList.remove('on'); for (const e of [gd, px]) e.style.visibility = 'visible';
  }
  function skip() { S.skip = true; S.goal = END; if (S.it < LA - .25) S.rate = Math.max(1.6, (LA - .25 - S.it) / .9); }
  function finish() { S.mode = 'home'; S.la = 1; S.lo = 0; S.land = 1; S.rate = 1; S.skip = false; S.still = 0; S.roll = null; S.hover = -1; S.acc = 0; S.quiet = performance.now() + 420; grid._c = {}; S.gr = 1; ghost.say('shibili nuhman'); for (const o of O) o.pop = 1; put(text, 'visibility', 'hidden'); for (const e of [gd, px, port]) e.style.visibility = 'hidden'; para.style.visibility = 'hidden'; row.style.visibility = 'visible'; grid.style.setProperty('--a', '52%'); grid.style.setProperty('--b', '118%'); ghost.on(false); S.idle = 0; if (!S.warm) { S.warm = true; warm(); } }
  function warm() { let i = 0; const next = () => { if (i >= N) return; const s = sheet(i++), m = s.hero.querySelector('img'); (m && m.decode ? m.decode().catch(() => {}) : Promise.resolve()).then(() => setTimeout(next, 60)); }; setTimeout(next, 200); }

  /* ---------- go ---------- */
  measure(); size(); addEventListener('resize', () => { measure(); size(); });
  const first = WORK.findIndex(w => w.key === location.hash.slice(1)); if (first >= 0 || calm) { finish(); if (first >= 0) { open(first); S.q = 1; O[first].sh.c = .999; } }
  let last = 0; const loop = t => { if (last) { try { step(Math.min(.045, (t - last) / 1000)); after(); } catch (e) { console.error(e); } } last = t; requestAnimationFrame(loop); };
  const after = () => { if (S.mode === 'intro') { const r = L.v.getBoundingClientRect(); S.vEnd = [r.right - r.width * .04, r.bottom - r.height * .12]; } };
  for (let i = 1; i < 9; i++) document.fonts.load(`20px Face${i}`, 'V').catch(() => {});
  document.fonts.ready.then(() => { measure(); size(); requestAnimationFrame(loop); });
  Promise.all([document.readyState === 'complete' ? 0 : new Promise(r => addEventListener('load', r, { once: true })), portImg.decode ? portImg.decode().catch(() => {}) : 0]).then(() => { S.loaded = true; }); setTimeout(() => { S.loaded = true; }, 9000); /* never stuck, however slow the line */
  return { S, O, M, open, close, step: (ms = 16) => { for (let a = ms; a > 0; a -= 16) { step(.016); after(); } }, seek: t => { S.frozen = true; S.it = t; step(.001); after(); step(.001); }, play: () => { S.frozen = false; }, home: () => { if (S.mode === 'intro') finish(); } };
})();
