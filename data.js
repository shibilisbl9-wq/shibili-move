/* Everything the site shows lives here. One entry = one "o" in m(ooooo)ve.
   P(picture, words on the cursor)   V(film, words on the cursor)
   To add a project: put its pictures in assets/img, add them to images.js, copy an entry. To hide one: off:true */

/* Who is this link for? Their name goes on the visitor's cursor. '' = says "you". A link can override it: index.html?for=NAME */
const FOR = 'DAMAC';

const P = (k, cap, o) => ({ k, cap, ...o });
const V = (v, cap, o) => ({ v, cap, ...o });

/* brand patterns: drawn once, then printed behind the words of that project only */
const DRAW = (w, h, s) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${w} ${h}'>${s}</svg>`)}")`;
const RINGS = DRAW(900, 900, [109, 196, 283, 370, 457, 544, 631, 718, 805].map((r, i) => `<circle cx='900' cy='900' r='${r}' fill='none' stroke='#000' stroke-width='${2.4 - i * .15}' opacity='${1 - i * .1}'/>`).join(''));

const RIBS = DRAW(26, 26, `<path d='M-4 30 30-4M-17 17 17-17M9 43 43 9' stroke='#000' stroke-width='5' fill='none'/>`);
const TOOTH = DRAW(48, 48, `<g transform='translate(12 12)' fill='none' stroke='#000' stroke-width='1.5' stroke-linejoin='round'><path d='M12 5.5c-1.074-.586-2.583-1.5-4-1.5-2.1 0-4 1.247-4 5 0 4.899 1.056 8.41 2.671 10.537.573.756 1.97.521 2.567-.236.398-.505.819-1.439 1.262-2.801.292-.771.892-1.504 1.5-1.5.602 0 1.21.737 1.5 1.5.443 1.362.864 2.295 1.262 2.8.597.759 2 .993 2.567.237 1.615-2.127 2.671-5.637 2.671-10.537 0-3.74-1.908-5-4-5-1.423 0-2.92.911-4 1.5z'/></g>`);
const FLUTE = DRAW(16, 16, `<path d='M4 0V16M12 0V16' stroke='#000' stroke-width='1.5'/>`);
const SQUARES = DRAW(48, 48, `<path d='M48 .5H.5V48' stroke='#000' fill='none'/>`);
const LINK = DRAW(80, 72, `<path d='M26 18h28a18 18 0 0 1 0 36h-3l-5 7v-7H26a18 18 0 0 1 0-36z' stroke='#000' stroke-width='5' fill='none' stroke-linejoin='round'/>`);
const STREAKS = DRAW(150, 150, `<g stroke='#000' stroke-width='5' stroke-linecap='round'><path d='M30 120 96 54'/><path d='M58 126 100 84'/><path d='M36 86 74 48'/></g><circle cx='112' cy='38' r='13' fill='none' stroke='#000' stroke-width='5'/>`);
const STARS = DRAW(120, 120, `<path d='M30 12c2 12 6 16 18 18-12 2-16 6-18 18-2-12-6-16-18-18 12-2 16-6 18-18z'/><path d='M88 74c1.200 7 3.800 9.500 11 11-7.200 1.500-9.800 4-11 11-1.200-7-3.800-9.500-11-11 7.200-1.500 9.800-4 11-11z'/><circle cx='92' cy='26' r='7' fill='none' stroke='#000' stroke-width='2'/><circle cx='28' cy='90' r='3'/>`);
/* the slides of one carousel: SET('zee-earn', 6) = zee-earn1 ... zee-earn6 */
const SET = (k, n) => Array.from({ length: n }, (_, i) => k + (i + 1));

const WORK = [
  {
    key: 'mirage', name: 'mirage', meta: '3D model, renders and film', ink: '#fff',
    hero: { k: 'mirage-hero', pill: [.5, .5], full: [.52, .56] },
    blocks: [
      ['say', { bg: '#efe9e0', ink: '#2b2118', t: 'a house before the <i>first brick</i>', s: 'A private villa: model, materials, light and film.' }],
      ['rows', { bg: '#efe9e0', rows: [[P('mirage-golden', 'golden hour'), P('mirage-blue', 'blue hour'), P('mirage-twilight', 'twilight')]] }],
      ['bloom', { bg: '#efe9e0', p: P('mirage-living', 'living room, open to the garden') }],
      ['rail', { bg: '#cdc7bf', h: .84, items: [P('mirage-cut-ground', 'ground floor'), P('mirage-cut-bed', 'master bedroom'), P('mirage-cut-bath', 'bathroom'), P('mirage-cut-guest', 'guest room'), P('mirage-cut-first', 'first floor')], flat: 1 }],
      ['stack', { items: [P('mirage-w-hall', 'stair court'), P('mirage-w-dine', 'dining'), P('mirage-w-lounge', 'lounge, sunset'), P('mirage-w-bed', 'bedroom')] }],
      ['rows', { bg: '#241a12', rows: [[P('mirage-pool2', 'plunge pool'), P('mirage-swing', 'swing on the balcony'), P('mirage-arch', 'the arch')], [P('mirage-stair', 'floating stair'), P('mirage-dining', 'dining'), P('mirage-bath', 'bathroom')]] }],
    ],
  },
  {
    key: 'zee', name: 'zee real estate', meta: 'carousels, reels and 3D stands', ink: '#fff', pat: { pi: RIBS, ps: '26px 26px', po: .05 },
    hero: { bg: '#0d0d0f', pill: [.5, .3], decks: [
      { c: SET('zee-earn', 6), cap: 'four ways to build wealth', ig: 'zee real estate' }, { c: SET('zee-rent', 5), cap: 'dubai versus the world', ig: 'zee real estate' }, { c: SET('zee-where', 8), cap: 'where to invest', ig: 'zee real estate' },
      { c: SET('zee-top', 6), cap: 'top five resale areas', ig: 'zee real estate' }, { c: SET('zee-calm', 3), cap: 'dubai stands strong', ig: 'zee real estate' }] },
    blocks: [
      ['say', { bg: '#ffffff', ink: '#0d0d0f', t: 'selling the skyline, <i>one scroll at a time</i>', s: 'Carousels, reels and exhibition stands for a Dubai brokerage.' }],
      ['say', { small: 1, bg: '#0b0703', ink: '#f3dcae', t: 'a tower, <i>before it exists</i>', s: 'Reel for ARY &amp; MAZ Developments, directed and made with AI.' }],
      ['films', { bg: '#0b0703', items: [V('ary-tower', 'the tower reel')] }],
      ['slices', { bg: '#1b120a', items: [P('ary-balcony', 'the balcony'), P('ary-facade', 'facade, first light'), P('ary-suit', 'the anchor character'), P('ary-sofa', 'lobby lounge'), P('ary-bar', 'the bar'), P('ary-lounge', 'residence'), P('ary-pool', 'pool deck'), P('ary-rail', 'private pool'), P('ary-levels', 'every level'), P('ary-tower', 'arrival')] }],
      ['say', { small: 1, bg: '#0d0d0f', ink: '#ffffff', t: 'the dubai <i>series</i>' }],
      ['slices', { bg: '#0d0d0f', items: [V('zee-dubai1', 'the dubai series, one'), V('zee-dubai2', 'the dubai series, two'), V('zee-dubai3', 'the dubai series, three')] }],
      ['say', { small: 1, bg: '#ffffff', ink: '#0d0d0f', t: 'the stand, <i>Basanth Festival</i>', s: 'Designed and rendered in 3D: three by three metres, three metres high.' }],
      ['rows', { bg: '#ffffff', gap: 0, rows: [[P('zee-stand1', 'the stand'), P('zee-stand2', 'measured drawings'), P('zee-stand3', 'side'), P('zee-stand4', 'from behind'), P('zee-stand5', 'from above')]] }],
      ['rows', { bg: '#ececec', pad: 1, rows: [[{ c: SET('zee-road', 3), cap: 'ramadan roadshow' }, { c: SET('zee-show', 2), cap: 'dubai property show' }, { c: ['zee-ar2', 'zee-ar1'], cap: 'equiti casa, arabic' }]] }],
    ],
  },
  {
    key: 'dulight', name: 'dulight', meta: 'rebrand, 2021 to 2024', ink: '#2b2b2b', pat: { pi: RINGS, pp: '100% 100%', ps: 'min(64vw,94vh)', pr: 'no-repeat', po: .34 },
    hero: { ring: 1, bg: '#ffffff' },
    blocks: [
      ['rebrand', { bg: '#ffffff', cap: 'old logo to new', steps: ['the old logo', 'the ring stays', 'drawn again', 'the letters grow out of it', 'switched on'] }],
      ['say', { bg: '#f79a26', ink: '#1d1d1f', t: 'redefining <i>light</i>', s: 'A lighting company in JAFZA, rebranded: logo, stationery, datasheets, product photos and the software that lays out the catalogue.' }],
      ['pieces', { bg: '#dcdddf', items: [
        P('dulight-letter', 'letterhead', { at: [-.3, 0, .33], m: [-.23, -.42, .5] }), P('dulight-c4', 'C4 envelope', { at: [.025, 0, .27], m: [.26, -.5, .42] }),
        P('dulight-dl1', 'envelope, back', { at: [.335, -.158, .27], m: [.22, .02, .5] }), P('dulight-dl2', 'envelope, front', { at: [.335, .012, .27], m: [-.22, .32, .5] }), P('dulight-card', 'business card', { at: [.335, .172, .21], m: [.26, .33, .38] })] }],
      ['say', { small: 1, bg: '#e1e1e1', ink: '#1d1d1f', t: 'the datasheet, <i>redrawn</i>' }],
      ['guide', { bg: '#e1e1e1', a: 'dulight-old', b: 'dulight-new', la: 'before', lb: 'after' }],
      ['rail', { bg: '#e1e1e1', h: .96, gap: 0, items: [P('dulight-ds3', 'datasheet'), P('dulight-ds2', 'datasheet'), P('dulight-ds1', 'datasheet')] }],
      ['say', { small: 1, bg: '#1d1d1d', ink: '#ffffff', t: 'the app that <i>writes the catalogue</i>', s: 'DuLight Catalogue Studio, for Mac and Windows. The team types a product in once, the app lays out every page, ready to print or email.' }],
      ['pieces', { bg: '#1d1d1d', items: [
        P('dulight-app2', 'chapter opener', { at: [-.36, .01, .225, -4], m: [-.24, -.47, .46, -3] }), P('dulight-app3', 'chapter photo', { at: [-.12, -.012, .225, -1.4], m: [.24, -.44, .46, 3] }),
        P('dulight-app1', 'led strips', { at: [.12, -.012, .225, 1.4], m: [-.24, .27, .46, 2] }), P('dulight-app4', 'decorative lights', { at: [.36, .01, .225, 4], m: [.24, .3, .46, -2] })] }],
      ['say', { small: 1, bg: '#d8d9dd', ink: '#1d1d1f', t: 'product <i>photography</i>' }],
      ['rows', { bg: '#d8d9dd', gap: 0, rows: [[P('dulight-ph2', 'spotlight'), P('dulight-ph3', 'spotlight'), P('dulight-ph6', 'spotlight')], [P('dulight-ph1', 'spotlight'), P('dulight-ph4', 'spotlight'), P('dulight-ph5', 'spotlight')]] }],
      ['bloom', { bg: '#0a0f14', p: P('dulight-dark', 'facade') }],
    ],
  },
  {
    key: 'photography', name: 'photography', meta: 'property and architecture', ink: '#fff', orb: 'spaces',
    hero: { k: 'photo-burj', pill: [.5, .47], full: [.5, .42] },
    blocks: [
      ['say', { bg: '#ffffff', ink: '#1d1d1f', t: 'i wait for <i>the light</i>', s: 'Shot on site in Dubai, then graded and retouched.' }],
      ['bloom', { bg: '#ffffff', p: P('photo-curve', 'curved balcony') }],
      ['rows', { bg: '#ffffff', pad: 1, rows: [[P('photo-villa', 'villa'), P('photo-doors', 'front doors')], [P('photo-pool', 'pool from the roof')], [P('photo-chair', 'the good chair'), P('photo-skylight', 'stained glass')]] }],
      ['slices', { bg: '#0f1216', items: [P('photo-t-lit', 'lights on'), P('photo-t-gold', 'last sun'), P('photo-t-face', 'balconies'), P('photo-t-pair', 'neighbours'), P('photo-t-crown', 'the crown'), P('photo-t-edge', 'edge'), P('photo-t-burj', 'burj khalifa'), P('photo-t-minaret', 'minaret')] }],
      ['stack', { items: [P('photo-hero', 'corner apartment'), P('photo-sun', 'late sun'), P('photo-shade', 'pool deck')] }],
      ['rows', { bg: '#ffffff', pad: 1, rows: [[P('photo-garden', 'garden villa'), P('photo-corner', 'villa corner')], [P('photo-balcony', 'balcony'), P('photo-room', 'bedroom'), P('photo-garden2', 'garden villa')]] }],
    ],
  },
  {
    key: 'ethra', name: 'ethra', meta: 'perfume campaign, films, packaging, kiosk', ink: '#fff', pat: { pi: STARS, ps: '132px 132px', po: .06 },
    hero: { k: 'ethra-home', pill: [.5, .62], full: [.5, .6] },
    blocks: [
      ['slices', { bg: '#160a08', items: [P('ethra-orange', 'orange, blueberry'), P('ethra-pomegranate', 'pomegranate, rose'), P('ethra-vanilla', 'vanilla'), P('ethra-grapefruit', 'grapefruit, cardamom'), P('ethra-pear', 'pear, gardenia'), P('ethra-berries', 'raspberry, blackcurrant'), P('ethra-amber', 'amber, moss'), P('ethra-plum', 'plum'), P('ethra-saffron', 'amber, grapefruit')] }],
      ['say', { bg: '#160a08', ink: '#f6d9c2', t: 'scent you can <i>see</i>', s: 'Art direction, AI image and film, box art and a 3D kiosk for ETHRA perfumes.' }],
      ['slices', { bg: '#160a08', items: [V('ethra-helios', 'helios'), V('ethra-nox', 'nox'), V('ethra-selene', 'selene'), V('ethra-elysia', 'elysia')] }],
      ['rail', { bg: '#0c0f14', h: 1, gap: 0, items: [P('ethra-celestial', 'the collection'), P('ethra-horizon', 'helios, ice field'), P('ethra-smoke', 'nox, smoke'), P('ethra-lilac', 'selene, dawn'), P('ethra-ice', 'nox, ice'), P('ethra-dhow', 'dhows, sunset'), P('ethra-water', 'helios, still water'), P('ethra-night', 'the collection, night')] }],
      ['rows', { bg: '#e8d5c4', rows: [[P('ethra-knit', 'sunday'), P('ethra-spray', 'before dinner'), P('ethra-vanity', 'late'), P('ethra-gym', 'after training')]] }],
      ['rows', { bg: '#d4497a', pad: 1, rows: [[P('ethra-box1', 'box art, elysia'), P('ethra-box2', 'box art, helios'), P('ethra-box3', 'box art, selene')]] }],
      ['rows', { bg: '#cfcfb9', rows: [[P('ethra-hands', 'first edition'), P('ethra-palm', 'first edition'), P('ethra-reach', 'first edition')], [P('ethra-symphony', 'first edition')]] }],
      ['say', { small: 1, bg: '#a9a5a1', ink: '#1c1a18', t: 'the kiosk, <i>walk around it</i>' }],
      ['views', { bg: '#a9a5a1', thumb: 'ethra-wt', step: .28, fit: ['#a9a5a1', '#c4c4c2'], items: [P('ethra-w3', 'front'), P('ethra-w6', 'open corner'), P('ethra-w5', 'inside'), P('ethra-w9', 'back corner'), P('ethra-w2', 'back wall'), P('ethra-w7', 'sales side, corner'), P('ethra-w4', 'sales side'), P('ethra-w10', 'logo wall'), P('ethra-w11', 'counter, close'), P('ethra-w1', 'from above')] }],
      ['views', { bg: '#35332f', thumb: 'ethra-kt', step: .2, fit: ['#3a3833', '#4b4842'], items: [P('ethra-k3', 'version two, front'), P('ethra-k4', 'version two'), P('ethra-k8', 'version two'), P('ethra-k0', 'version two, at work'), P('ethra-k9', 'version two'), P('ethra-k6', 'version two'), P('ethra-k2', 'version two, side'), P('ethra-k1', 'version two, back'), P('ethra-k7', 'version two'), P('ethra-k5', 'version two'), P('ethra-k10', 'version two, from above'), P('ethra-k11', 'version two, close'), P('ethra-k12', 'version two, plan')] }],
    ],
  },
  {
    key: 'wrapshap', name: 'wrapshap', meta: 'posters, packaging and social', ink: '#0a0a0a', orb: 'wrap', pat: { pi: 'url(assets/img/wrap-marks.webp)', ps: '420px 420px', po: .09 },
    hero: { k: 'wrap-billboard', pill: [.5, .42], full: [.5, .5] }, heroInk: '#fff',
    blocks: [
      ['say', { bg: '#ffd400', ink: '#0a0a0a', t: 'loud, <i>on purpose</i>', s: 'Phone wraps for Pakistan and the UAE. The brand wanted noise.' }],
      ['board', { bg: '#ffd400', k: 'wrap-board', cap: 'the mood board', stops: [[0, 0, 1, .36, 1], [0, .269, .62, .539], [.38, .269, 1, .539], [0, .48, 1, .84, 1], [0, .64, 1, 1, 1]], m: [[.1, 0, .93, .27], [0, .269, .198, .539], [.802, .269, 1, .539], [.66, .541, 1, .776], [.28, .541, .71, .776, 1], [0, .78, .48, 1, 1], [.475, .78, .86, 1, 1]] }],
      ['rail', { bg: '#ffd400', h: .9, gap: .018, items: [P('wrap-clear', 'clear!'), P('wrap-shhh', 'shhh!'), P('wrap-tuff', 'tuff!'), P('wrap-glare', 'no glare!'), P('wrap-oops', 'ooops!'), P('wrap-sec', '60 sec!')] }],
      ['bloom', { bg: '#ffd400', p: P('wrap-stickers', 'sticker sheet'), fit: 'contain', fill: '#fbd20e' }],
      ['slices', { bg: '#0a0a0a', items: [V('wrap-mehndi', 'mehndi story'), V('wrap-land', 'film story'), V('wrap-six', 'last ball story')] }],
      ['rows', { bg: '#f8f1e5', pad: 1, rows: [[P('wrap-c1', 'comic post'), P('wrap-c2', 'comic post'), P('wrap-c3', 'comic post'), P('wrap-c4', 'comic post')]] }],
      ['rows', { bg: '#0a0a0a', gap: 0, rows: [[P('wrap-packs', 'packaging'), P('wrap-kiosk', 'mall kiosk'), P('wrap-phones', 'nine phones')], [P('wrap-tee1', 'crew tee'), P('wrap-tee2', 'crew tee'), P('wrap-tee3', 'crew tee')]] }],
    ],
  },
  {
    key: 'ncl', name: 'ncl', meta: 'stationery and brand pattern', ink: '#fff', pat: { pi: 'url(assets/img/ncl-petals.svg)', ps: '88px 72px', po: .07 },
    hero: { k: 'ncl-hero', pill: [.5, .45], full: [.5, .5] },
    blocks: [
      ['glow', { bg: '#0f1e2a', on: '#f36b24', cap: 'the pattern, lit by your cursor' }],
      ['say', { bg: '#f36b24', ink: '#ffffff', t: 'a city, <i>switched on</i>', s: 'Pattern and stationery for New City Light, a lighting supplier in Baghdad. The logo was already theirs.' }],
      ['pieces', { bg: '#f36b24', items: [
        P('ncl-letter', 'letterhead', { at: [-.3255, 0, .285], m: [-.24, -.3, .46] }), P('ncl-quo', 'quotation, Arabic and English', { at: [-.0155, 0, .285], m: [.24, -.3, .46] }),
        P('ncl-c4b', 'C4 envelope', { at: [.31, -.09, .316], m: [0, .235, .78] }), P('ncl-dla', 'small envelope', { at: [.31, .1227, .316], m: [0, .59, .6] })] }],
      ['rows', { bg: '#f36b24', gap: 0, rows: [[P('ncl-bags', 'carrier bags'), P('ncl-folder', 'quotation folder')]] }],
      ['rows', { bg: '#ffffff', pad: 1, rows: [[P('ncl-stamp1', 'round stamp'), P('ncl-stamp2', 'company stamp'), P('ncl-sign', 'email signature')]] }],
    ],
  },
  {
    key: 'doc', name: 'doc', meta: 'content for Dr. Sara Hashemi, dentist', ink: '#071533', heroInk: '#071533', pat: { pi: TOOTH, ps: '58px 58px', po: .09 },
    hero: { bg: '#dfe9fb', pill: [.5, .38], decks: [
      { c: SET('doc-clean', 5), cap: 'cleaning or whitening?', ig: 'sara.thedentist' },
      { c: SET('doc-fam', 5), cap: 'one dentist for your family', ig: 'sara.thedentist' },
      { c: SET('doc-book', 5), cap: 'before you book', ig: 'sara.thedentist' },
    ] },
    blocks: [
      ['say', { bg: '#3b6ef5', ink: '#ffffff', t: 'small workers, <i>big smiles</i>', s: 'A dentist’s feed, told by a tiny crew that never stops working.' }],
      ['rail', { bg: '#e6ecec', h: 1, gap: 0, items: [P('doc-m2', 'the repair crew'), P('doc-m1', 'the crane'), P('doc-m8', 'under the dome'), P('doc-m4', 'checking the bite'), P('doc-m6', 'coffee stains'), P('doc-m5', 'polish'), P('doc-m9', 'scaffolding')] }],
      ['rows', { bg: '#ffffff', pad: 1, rows: [[P('doc-a0', 'post'), { c: SET('doc-baby', 3), cap: 'baby teeth' }, P('doc-a2', 'post'), P('doc-a3', 'post')]] }],
      ['say', { bg: '#071533', ink: '#ffffff', small: 1, t: 'the doctor, <i>on camera</i>' }],
      ['films', { bg: '#071533', items: [V('doc-sayless', 'say less'), V('doc-glam', 'mask on, mask off'), V('doc-monday', 'monday to saturday')] }],
      ['rows', { bg: '#071533', pad: 1, rows: [[P('doc-b2', 'carousel'), P('doc-b0', 'carousel'), P('doc-b4', 'carousel')], [P('doc-b1', 'carousel'), P('doc-b5', 'carousel'), P('doc-b3', 'carousel')]] }],
    ],
  },
  {
    key: 'district', name: 'the district', meta: 'identity and ads, serviced offices in Lahore', ink: '#17170e', heroInk: '#f2ecdd', pat: { pi: SQUARES, ps: '48px 48px', po: .07 },
    hero: { k: 'dist-hero', pill: [.5, .5], full: [.5, .5] },
    blocks: [
      ['mark', { bg: '#f2ecdd', ink: '#17170e', cap: 'the district', say: ['small capitals to large, 1 : 3.07', 'icon 1 : 1.65. the gap is half the door', 'clear space, one icon on every side'] }],
      ['logos', { bg: '#f2ecdd', n: [4, 2], items: [{ l: 'district-ink', cap: 'paper', bg: '#F2ECDD', ink: '#17170E', w: 88, t: 'Paper<br>#F2ECDD' }, { l: 'district-ink', cap: 'white', bg: '#FFFFFF', ink: '#17170E', w: 88, t: 'White<br>#FFFFFF' }, { l: 'district-paper', cap: 'ink', bg: '#17170E', ink: '#F2ECDD', w: 88, t: 'Ink<br>#17170E' }, { l: 'district-paper', cap: 'olive', bg: '#6B7443', ink: '#F2ECDD', w: 88, t: 'Olive<br>#6B7443' }] }],
      ['faces', { bg: '#ffffff', ink: '#17170e', rows: [["900 100px 'Archivo D'", 'Lahore’s address', 'Archivo'], ["400 100px 'Work D'", 'Room for a growing team', 'Work Sans'], ["500 100px 'Plex D'", 'Level 4 · Suite 402', 'Plex Mono']] }],
      ['rows', { bg: '#17170e', pad: 1, rows: [[P('more-d1', 'work hard, play harder'), P('more-d2', 'the break room')], [P('more-d3', 'great teams'), P('more-d4', 'one-day tour')]] }],
    ],
  },
  {
    key: 'bedroom', name: 'bedroom', meta: 'interior design, modelled and rendered in 3D', ink: '#3a2416', pat: { pi: FLUTE, ps: '18px 18px', po: .05 },
    hero: { k: 'bed-bay', pill: [.5, .56], full: [.5, .5] },
    blocks: [
      ['say', { bg: '#e9dfd4', ink: '#3a2416', t: 'one small room, <i>nothing wasted</i>', s: '347 × 372 cm. The bed sits in the bay, one full wall is storage.' }],
      ['guide', { bg: '#e9dfd4', full: 1, la: 'before', lb: 'design', cap: 'the bay', a: 'bed-bay-a', b: 'bed-bay-b', pos: '58% 82%' }],
      ['guide', { bg: '#e9dfd4', full: 1, la: 'before', lb: 'design', cap: 'storage wall', a: 'bed-wall-a', b: 'bed-wall-b', pos: '7% 20%' }],
      ['guide', { bg: '#e9dfd4', la: 'before', lb: 'design', duo: [{ cap: 'window seat', a: 'bed-win-a', b: 'bed-win-b', pos: '50% 70%' }, { cap: 'mirror wall', a: 'bed-ac-a', b: 'bed-ac-b', pos: '50% 60%' }] }],
      ['views', { bg: '#bfbfbf', thumb: 'bed-rt', step: .34, fit: ['#bfbfbf', '#bfbfbf'], items: [P('bed-r1', 'the whole room', { pos: '50% 0' }), P('bed-r2', 'storage wall'), P('bed-r3', 'mirror wall'), P('bed-r4', 'from the window seat'), P('bed-r5', 'the bay'), P('bed-r6', 'balcony wall')] }],
      ['stack', { items: [P('bed-all', 'the whole room'), P('bed-mirror', 'mirror wall'), P('bed-near', 'the bay')] }],
      ['rows', { bg: '#e9dfd4', rows: [[P('bed-door', 'the door'), P('bed-seat', 'window seat'), P('bed-robe', 'wardrobe and shelves')]] }],
    ],
  },
  {
    key: 'connectin', name: 'connectin', meta: 'social for three companies, and an AI presenter', ink: '#0b2a5b', heroInk: '#fff', orb: 'conn', pat: { pi: LINK, ps: '92px 83px', po: .07 },
    hero: { wall: [P('conn-sarah', 'sarah, for connectin', { pos: '50% 24%' }), P('conn-saeed', 'saeed, for gilroy', { pos: '41% 26%' }), P('conn-suit', 'the suit, for blue tick', { pos: '50% 12%' })], pill: [.5, .17], bg: '#dfeaff' },
    blocks: [
      ['say', { bg: '#0f6bff', ink: '#ffffff', t: 'three companies, <i>three characters</i>', s: 'Business setup in the UAE, explained by Sarah, Saeed and a mannequin in a good suit.' }],
      ['say', { bg: '#0b2a5b', ink: '#ffffff', small: 1, t: 'connectin, <i>with sarah</i>', s: 'Sarah is an AI presenter.' }],
      ['slices', { bg: '#0b2a5b', items: [V('conn-09_einvoicing', 'sarah on e-invoicing', { end: 25 }), V('conn-08_ask', 'sarah, five questions', { end: 26 }), V('conn-10_4weeks', 'sarah, the four week plan', { end: 22.5 })] }],
      ['rows', { bg: '#eef4ff', pad: 1, rows: [[{ c: SET('conn-err', 8), cap: 'seven costly mistakes' }, { c: SET('conn-doc', 3), cap: 'what documents you need' }, { c: SET('conn-base', 3), cap: 'a stronger foundation' }, { c: SET('conn-tax', 2), cap: 'tax-smart' }], [P('conn-p0', 'wrong in dubai'), P('conn-p1', 'people who move with clarity'), P('conn-p2', 'which license fits'), P('conn-zones', 'top 7 free zones')]] }],
      ['say', { bg: '#cfe5f8', ink: '#12406b', small: 1, t: 'gilroy, <i>with saeed</i>' }],
      ['bloom', { bg: '#cfe5f8', p: P('conn-saeed', 'saeed') }],
      ['rows', { bg: '#cfe5f8', pad: 1, rows: [[P('conn-s0', 'ten years without a sponsor'), P('conn-s1', 'pro services'), P('conn-s2', 'the difference'), P('conn-s3', 'legal translation')]] }],
      ['say', { bg: '#1c55e0', ink: '#ffffff', small: 1, t: 'blue tick, <i>in a good suit</i>' }],
      ['rows', { bg: '#1c55e0', pad: 1, rows: [[{ c: SET('conn-three', 7), cap: 'three decisions' }, P('conn-t1', 'the hidden cost')]] }],
      ['rows', { bg: '#1c55e0', pad: 1, mini: 1, rows: [['conn-m1', 'conn-m2', 'conn-m3', 'conn-m4', 'conn-m5', 'conn-m6'].map(k => P(k, 'blue tick')), ['conn-m7', 'conn-m8', 'conn-m9', 'conn-m10', 'conn-m11', 'conn-m12'].map(k => P(k, 'blue tick'))] }],
    ],
  },
  {
    key: 'imama', name: 'imama', meta: 'cricket league identity, season two', ink: '#fff', orb: 'icl', pat: { pi: STREAKS, ps: '170px 170px', po: .08 },
    hero: { k: 'icl-wide', pill: [.5, .46], full: [.5, .62] },
    blocks: [
      ['say', { bg: '#1b1030', ink: '#e9dcff', t: 'new season, <i>same rivalries</i>', s: 'Posters and team sheets for UAE Imama Cricket League.' }],
      ['slices', { bg: '#ece6ee', items: [P('icl-t0', 'team yazbatheel'), P('icl-t1', 'enhance royals'), P('icl-t2', 'kahkashan'), P('icl-t3', 'smart pass'), P('icl-t4', 'brothers united')] }],
      ['rows', { bg: '#1b1030', rows: [[P('icl-ball', 'teaser'), P('icl-pitch', 'teaser'), P('icl-auction', 'auction night')], [P('icl-g1', 'coming soon'), P('icl-g2', 'round two'), P('icl-g3', 'pads on')]] }],
    ],
  },
  {
    key: 'lattelys', name: 'lattelys', meta: 'product images for a tea', ink: '#fff',
    hero: { wall: [P('more-lt1', 'lattelys tea', { pos: '50% 60%' }), P('more-lt2', 'lattelys tea')], pill: [.5, .65], bg: '#2c1a22' },
    blocks: [
      ['say', { bg: '#2c1a22', ink: '#f3d3c2', t: 'tea, <i>in full bloom</i>' }],
      ['rows', { bg: '#2c1a22', pad: 1, rows: [[P('more-lt3', 'lattelys tea'), P('more-lt4', 'lattelys tea')]] }],
    ],
  },
  {
    key: 'logos', name: 'logos', meta: 'logo design', ink: '#1d1d1f', heroInk: '#fff',
    hero: { wall: [P('logo-wrapshap', 'wrapshap'), P('logo-icl', 'imama cricket league'), P('logo-dulight', 'dulight'), P('logo-district', 'the district')], pill: [.5, .5], bg: '#ffffff' },
    blocks: [
      ['say', { bg: '#ffffff', ink: '#1d1d1f', t: 'four marks, <i>out in the world</i>' }],
      ['rows', { bg: '#ffffff', rows: [[P('wrap-billboard', 'wrapshap')], [P('dulight-card', 'dulight'), P('icl-g1', 'imama cricket league')]] }],
    ],
  },
  {
    key: 'me', orb: 'face', name: 'me', meta: 'Shibili Nuhman, visual designer', ink: '#1d1d1f',
    hero: { me: 'me-portrait', pill: [.54, .42], full: [.52, .42] },
    blocks: [['me', { bg: '#ffffff', ink: '#1d1d1f' }]],
  },
].filter(w => !w.off);

const ME = {
  jobs: [
    ['2025, now', 'MODUS Digital Marketing', 'Visual and content creator, Bay Square, Dubai'],
    ['2021, 2024', 'DuLight FZE', 'Graphic designer, JAFZA, Dubai'],
    ['2019, 2020', 'Government ITI, Kasaragod', 'Multimedia and special effects'],
  ],
  does: 'branding, art direction, motion, film, photography, 3D, typography, packaging, social',
  tools: 'Photoshop, Illustrator, After Effects, Premiere Pro, Lightroom, InDesign, Blender, Figma, Higgsfield, Claude',
  speaks: 'English, Arabic, Malayalam',
  linkedin: 'https://www.linkedin.com/in/shibili-nuhman/',
};
