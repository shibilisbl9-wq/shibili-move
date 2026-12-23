/* Everything the site shows lives here. One entry = one "o" in m(ooooo)ve.
   P(picture, words on the cursor)   V(film, words on the cursor)
   To add a project: put its pictures in assets/img, add them to images.js, copy an entry. To hide one: off:true */

/* Who is this link for? Their name goes on the visitor's cursor. '' = says "you". A link can override it: index.html?for=NAME */
const FOR = 'DAMAC';

const P = (k, cap, o) => ({ k, cap, ...o });
const V = (v, cap, o) => ({ v, cap, ...o });

const WORK = [
  {
    key: 'mirage', name: 'mirage', meta: '3D model, renders and film', ink: '#fff',
    hero: { k: 'mirage-hero', pill: [.5, .5], full: [.52, .56] },
    blocks: [
      ['scrub', { bg: '#e8e7e3', n: 110, cap: 'early design, modelled in Blender' }],
      ['guide', { bg: '#dcdcdb', a: 'mirage-line', b: 'mirage-full', la: 'drawing', lb: 'finished' }],
      ['say', { bg: '#efe9e0', ink: '#2b2118', t: 'a house before<br>the <i>first brick</i>', s: 'A private villa: model, materials, light and film.' }],
      ['rows', { bg: '#efe9e0', rows: [[P('mirage-golden', 'golden hour'), P('mirage-blue', 'blue hour'), P('mirage-twilight', 'twilight')]] }],
      ['bloom', { bg: '#efe9e0', p: P('mirage-living', 'living room, open to the garden') }],
      ['rail', { bg: '#cdc7bf', h: .84, items: [P('mirage-cut-ground', 'ground floor'), P('mirage-cut-bed', 'master bedroom'), P('mirage-cut-bath', 'bathroom'), P('mirage-cut-guest', 'guest room'), P('mirage-cut-first', 'first floor')], flat: 1 }],
      ['stack', { items: [P('mirage-w-hall', 'stair court'), P('mirage-w-dining', 'dining'), P('mirage-w-lounge', 'lounge, sunset'), P('mirage-w-bed', 'bedroom'), P('mirage-w-veranda', 'garden veranda')] }],
      ['rows', { bg: '#241a12', rows: [[P('mirage-pool', 'plunge pool'), P('mirage-swing', 'swing on the balcony'), P('mirage-arch', 'the arch')], [P('mirage-stair', 'floating stair'), P('mirage-kitchen', 'kitchen'), P('mirage-dining', 'dining'), P('mirage-bath', 'bathroom')]] }],
    ],
  },
  {
    key: 'ary-maz', name: 'ary & maz', meta: 'AI films and art direction', ink: '#fff', orb: 'ary',
    hero: { wall: [P('ary-swirl', 'the light'), P('ary-balcony', 'the balcony'), V('ary-tower', 'the tower film'), P('ary-night', 'the tower at night'), P('ary-hands', 'the firefly')], pill: [.5, .36], bg: '#0b0703' },
    blocks: [
      ['say', { bg: '#0b0703', ink: '#f3dcae', t: 'a firefly becomes<br><i>a tower</i>', s: 'Two films for ARY &amp; MAZ Developments, directed and made with AI.' }],
      ['rail', { bg: '#0b0703', h: .86, items: [P('ary-firefly', 'one firefly'), P('ary-family', 'a family looks up'), P('ary-light', 'it draws a line'), P('ary-ribbon', 'the line rises'), P('ary-swirl', 'turns to gold'), P('ary-spark', 'takes a shape'), P('ary-build', 'and becomes home')] }],
      ['films', { bg: '#0b0703', items: [V('ary-gold', 'the gold film'), V('ary-tower', 'the tower film')] }],
      ['slices', { bg: '#1b120a', items: [P('ary-facade', 'facade, first light'), P('ary-suit', 'the anchor character'), P('ary-sofa', 'lobby lounge'), P('ary-bar', 'the bar'), P('ary-lounge', 'residence'), P('ary-pool', 'pool deck'), P('ary-rail', 'private pool'), P('ary-levels', 'every level'), P('ary-tower', 'arrival')] }],
    ],
  },
  {
    key: 'zee', name: 'zee real estate', meta: 'campaigns, reels and 3D kiosks', ink: '#fff',
    hero: { wall: [P('zee-samana3', 'samana'), P('zee-starfall1', 'binghatti starfall'), V('zee-dubai2', 'the dubai series'), P('zee-barari1', 'barari palace'), P('zee-samana2', 'samana')], pill: [.5, .52], bg: '#0d0d0f' },
    blocks: [
      ['say', { bg: '#ffffff', ink: '#0d0d0f', t: 'selling the skyline,<br><i>one scroll at a time</i>', s: 'Launch ads, offer sets, reels and stands for a Dubai brokerage.' }],
      ['rail', { bg: '#ffffff', h: .92, gap: .02, items: [P('zee-land0', 'landmark projects'), P('zee-land1', 'burj binghatti'), P('zee-land2', 'burj azizi'), P('zee-land3', 'palm jebel ali'), P('zee-land4', 'six senses')] }],
      ['slices', { bg: '#0d0d0f', items: [V('zee-dubai1', 'the dubai series, one'), V('zee-dubai2', 'the dubai series, two'), V('zee-dubai3', 'the dubai series, three')] }],
      ['rows', { bg: '#0d0d0f', rows: [[P('zee-starfall1', 'binghatti starfall'), P('zee-warsan', 'warsan'), P('zee-samana1', 'samana'), P('zee-barari2', 'barari palace')], [P('zee-samana0', 'samana downtown one'), P('zee-samana2', 'samana'), P('zee-samana3', 'samana'), P('zee-starfall2', 'binghatti starfall')]] }],
      ['bloom', { bg: '#0d0d0f', p: P('zee-kiosk2', 'exhibition stand, 3D') }],
      ['rows', { bg: '#ececec', rows: [[P('zee-road1', 'ramadan roadshow'), P('zee-road2', 'golden visa'), P('zee-show1', 'dubai property show'), P('zee-show2', 'dubai property show')], [P('zee-nd3', 'national day 55'), P('zee-nd1', 'national day 55'), P('zee-nd2', 'national day 55'), P('zee-ar2', 'equiti casa, arabic')]] }],
    ],
  },
  {
    key: 'photography', name: 'photography', meta: 'property and architecture', ink: '#fff', orb: 'spaces',
    hero: { k: 'photo-burj', pill: [.5, .47], full: [.5, .42] },
    blocks: [
      ['say', { bg: '#ffffff', ink: '#1d1d1f', t: 'i wait for<br><i>the light</i>', s: 'Shot on site in Dubai, then graded and retouched.' }],
      ['bloom', { bg: '#ffffff', p: P('photo-curve', 'curved balcony') }],
      ['rows', { bg: '#ffffff', pad: 1, rows: [[P('photo-villa', 'villa'), P('photo-doors', 'front doors')], [P('photo-pool', 'pool from the roof')], [P('photo-chair', 'the good chair'), P('photo-skylight', 'stained glass')]] }],
      ['slices', { bg: '#0f1216', items: [P('photo-t-lit', 'lights on'), P('photo-t-gold', 'last sun'), P('photo-t-face', 'balconies'), P('photo-t-pair', 'neighbours'), P('photo-t-crown', 'the crown'), P('photo-t-edge', 'edge'), P('photo-t-burj', 'burj khalifa'), P('photo-t-minaret', 'minaret')] }],
      ['stack', { items: [P('photo-hero', 'corner apartment'), P('photo-sun', 'late sun'), P('photo-shade', 'pool deck'), P('photo-night', 'mavval house, night')] }],
      ['rows', { bg: '#ffffff', pad: 1, rows: [[P('photo-garden', 'garden villa'), P('photo-corner', 'villa corner')], [P('photo-balcony', 'balcony'), P('photo-room', 'bedroom'), P('photo-garden2', 'garden villa')]] }],
    ],
  },
  {
    key: 'ethra', name: 'ethra', meta: 'perfume campaign, films and packaging', ink: '#fff',
    hero: { k: 'ethra-hero', pill: [.5, .54], full: [.5, .6] },
    blocks: [
      ['slices', { bg: '#160a08', items: [P('ethra-orange', 'orange, blueberry'), P('ethra-pomegranate', 'pomegranate, rose'), P('ethra-vanilla', 'vanilla'), P('ethra-grapefruit', 'grapefruit, cardamom'), P('ethra-pear', 'pear, gardenia'), P('ethra-berries', 'raspberry, blackcurrant'), P('ethra-amber', 'amber, moss'), P('ethra-plum', 'plum'), P('ethra-saffron', 'amber, grapefruit')] }],
      ['say', { bg: '#160a08', ink: '#f6d9c2', t: 'scent you<br>can <i>see</i>', s: 'Art direction, AI image and film, box art and a 3D kiosk for ETHRA perfumes.' }],
      ['slices', { bg: '#160a08', items: [V('ethra-helios', 'helios'), V('ethra-nox', 'nox'), V('ethra-selene', 'selene'), V('ethra-elysia', 'elysia')] }],
      ['rail', { bg: '#0c0f14', h: 1, gap: 0, items: [P('ethra-arabesque', 'the collection'), P('ethra-horizon', 'helios, ice field'), P('ethra-smoke', 'nox, smoke'), P('ethra-lilac', 'selene, dawn'), P('ethra-ice', 'nox, ice'), P('ethra-dhow', 'dhows, sunset'), P('ethra-water', 'helios, still water'), P('ethra-night', 'the collection, night')] }],
      ['rows', { bg: '#e8d5c4', rows: [[P('ethra-knit', 'sunday'), P('ethra-spray', 'before dinner'), P('ethra-vanity', 'late'), P('ethra-gym', 'after training')]] }],
      ['rows', { bg: '#d4497a', pad: 1, rows: [[P('ethra-box1', 'box art, elysia'), P('ethra-box2', 'box art, helios'), P('ethra-box3', 'box art, selene')]] }],
      ['rows', { bg: '#cfcfb9', rows: [[P('ethra-hands', 'first edition'), P('ethra-palm', 'first edition'), P('ethra-reach', 'first edition')], [P('ethra-kiosk', 'mall kiosk, 3D')]] }],
    ],
  },
  {
    key: 'ncl', name: 'ncl', meta: 'identity for New City Light, Baghdad', ink: '#fff',
    hero: { k: 'ncl-truck', pill: [.42, .46], full: [.5, .5] },
    blocks: [
      ['glow', { bg: '#0f1e2a', on: '#f36b24', cap: 'the mark, as a city' }],
      ['say', { bg: '#f36b24', ink: '#ffffff', t: 'a city,<br><i>switched on</i>', s: 'Bilingual identity for a lighting supplier: logo, guidelines, stationery, signage, fleet.' }],
      ['rows', { bg: '#0f1e2a', gap: 0, rows: [[P('ncl-container', 'container'), P('ncl-store', 'storefront')], [P('ncl-uniforms', 'uniforms')], [P('ncl-phone', 'app icon'), P('ncl-bag', 'field bag')]] }],
      ['slices', { bg: '#0f1e2a', items: [P('ncl-p1', 'precision downlight'), P('ncl-p2', 'linear profile'), P('ncl-p3', 'pathway series'), P('ncl-p4', 'wall series')] }],
      ['bloom', { bg: '#0f1e2a', p: P('ncl-windows', 'store windows') }],
      ['rows', { bg: '#dcdde0', gap: 0, rows: [[P('ncl-book', 'guidelines book'), P('ncl-set', 'stationery set')], [P('ncl-quote', 'quotation cover'), P('ncl-carrier', 'carrier bag')]] }],
    ],
  },
  {
    key: 'wrapshap', name: 'wrapshap', meta: 'posters, packaging and social', ink: '#0a0a0a', orb: 'wrap',
    hero: { k: 'wrap-billboard', pill: [.5, .5], full: [.5, .5] }, heroInk: '#fff',
    blocks: [
      ['say', { bg: '#ffd400', ink: '#0a0a0a', t: 'loud,<br><i>on purpose</i>', s: 'Phone wraps for Pakistan and the UAE. The brand wanted noise.' }],
      ['rail', { bg: '#ffd400', h: .9, gap: .018, items: [P('wrap-clear', 'clear!'), P('wrap-shhh', 'shhh!'), P('wrap-tuff', 'tuff!'), P('wrap-glare', 'no glare!'), P('wrap-oops', 'ooops!'), P('wrap-sec', '60 sec!')] }],
      ['bloom', { bg: '#ffd400', p: P('wrap-stickers', 'sticker sheet'), fit: 'contain', fill: '#fbd20e' }],
      ['slices', { bg: '#0a0a0a', items: [V('wrap-mehndi', 'mehndi story'), V('wrap-land', 'film story'), V('wrap-six', 'last ball story')] }],
      ['rows', { bg: '#f8f1e5', pad: 1, rows: [[P('wrap-c1', 'comic post'), P('wrap-c2', 'comic post'), P('wrap-c3', 'comic post'), P('wrap-c4', 'comic post')]] }],
      ['rows', { bg: '#0a0a0a', gap: 0, rows: [[P('wrap-packs', 'packaging'), P('wrap-kiosk', 'mall kiosk'), P('wrap-phones', 'nine phones')], [P('wrap-tee1', 'crew tee'), P('wrap-tee2', 'crew tee'), P('wrap-tee3', 'crew tee')]] }],
    ],
  },
  {
    key: 'doc', name: 'doc', meta: 'content for Dr. Sara Hashemi, dentist', ink: '#071533',
    hero: { wall: [P('doc-m2', 'the repair crew'), P('doc-m8', 'under the dome'), P('doc-m0', 'the painters'), P('doc-m6', 'coffee stains'), P('doc-m9', 'scaffolding')], pill: [.5, .7], bg: '#e6ecec' },
    blocks: [
      ['say', { bg: '#3b6ef5', ink: '#ffffff', t: 'small workers,<br><i>big smiles</i>', s: 'A dentist’s feed, told by a tiny crew that never stops working.' }],
      ['rail', { bg: '#e6ecec', h: 1, gap: 0, items: [P('doc-m1', 'the crane'), P('doc-m3', 'whitening shift'), P('doc-m4', 'checking the bite'), P('doc-m5', 'polish'), P('doc-m7', 'two minutes'), P('doc-m0', 'the painters'), P('doc-m9', 'scaffolding')] }],
      ['rows', { bg: '#ffffff', pad: 1, rows: [[P('doc-a0', 'post'), P('doc-a1', 'post'), P('doc-a2', 'post'), P('doc-a3', 'post')]] }],
      ['rows', { bg: '#071533', pad: 1, rows: [[P('doc-b2', 'carousel'), P('doc-b0', 'carousel'), P('doc-b4', 'carousel')], [P('doc-b1', 'carousel'), P('doc-b5', 'carousel'), P('doc-b3', 'carousel')]] }],
    ],
  },
  {
    key: 'dulight', name: 'dulight', meta: 'rebrand, 2021 to 2024', ink: '#2b2b2b',
    hero: { ring: 1, bg: '#ffffff' },
    blocks: [
      ['say', { bg: '#f79a26', ink: '#1d1d1f', t: 'redefining<br><i>light</i>', s: 'Wordmark, ring, stationery and catalogues for a lighting company in JAFZA.' }],
      ['bloom', { bg: '#f79a26', p: P('dulight-stationery', 'stationery'), fit: 'contain', fill: '#dcdcdc' }],
      ['slices', { bg: '#141414', items: [P('dulight-hall', 'high bay'), P('dulight-facade', 'facade'), P('dulight-office', 'office'), P('dulight-lobby', 'lobby')] }],
      ['rows', { bg: '#e1e1e1', gap: 0, rows: [[P('dulight-cat2', 'catalogue'), P('dulight-cat3', 'catalogue')]] }],
      ['rows', { bg: '#141414', pad: 1, rows: [[P('dulight-pg1', 'product page'), P('dulight-pg2', 'product page'), P('dulight-pg3', 'product page'), P('dulight-pg4', 'product page')]] }],
    ],
  },
  {
    key: 'connectin', name: 'connectin', meta: 'social identity and an AI presenter', ink: '#0b2a5b', orb: 'conn',
    hero: { float: ['conn-i3', 'conn-i1', 'conn-i2', 'conn-i6', 'conn-i4', 'conn-i5', 'conn-i0', 'conn-i7'], bg: '#dfeaff' },
    blocks: [
      ['say', { bg: '#0f6bff', ink: '#ffffff', t: 'paperwork,<br><i>made friendly</i>', s: 'Business setup in Dubai, explained by icons, posts and Sarah, an AI presenter.' }],
      ['slices', { bg: '#0b2a5b', items: [V('conn-09_einvoicing', 'sarah on e-invoicing', { end: 25 }), V('conn-08_ask', 'sarah, five questions', { end: 26 }), V('conn-10_4weeks', 'sarah, the four week plan', { end: 22.5 })] }],
      ['rows', { bg: '#eef4ff', pad: 1, rows: [[P('conn-p0', 'connectin'), P('conn-p1', 'connectin'), P('conn-p2', 'connectin')], [P('conn-p3', 'connectin'), P('conn-p4', 'connectin'), P('conn-p5', 'connectin')]] }],
      ['rows', { bg: '#ffffff', pad: 1, rows: [[P('conn-s0', 'saeed for gilroy'), P('conn-s1', 'saeed for gilroy'), P('conn-s2', 'saeed for gilroy'), P('conn-s3', 'saeed for gilroy')], [P('conn-t0', 'blue tick'), P('conn-t1', 'blue tick'), P('conn-t2', 'blue tick')]] }],
    ],
  },
  {
    key: 'imama', name: 'imama', meta: 'cricket league identity, season two', ink: '#fff', orb: 'icl',
    hero: { k: 'icl-wide', pill: [.5, .58], full: [.5, .62] },
    blocks: [
      ['say', { bg: '#1b1030', ink: '#e9dcff', t: 'new season,<br><i>same rivalries</i>', s: 'Posters, team sheets and the auction film for UAE Imama Cricket League.' }],
      ['slices', { bg: '#ece6ee', items: [P('icl-t0', 'team yazbatheel'), P('icl-t1', 'enhance royals'), P('icl-t2', 'kahkashan'), P('icl-t3', 'smart pass'), P('icl-t4', 'brothers united')] }],
      ['rows', { bg: '#1b1030', rows: [[P('icl-ball', 'teaser'), P('icl-pitch', 'teaser'), P('icl-auction', 'auction night')]] }],
      ['films', { bg: '#1b1030', items: [V('icl-auction', 'auction night film')] }],
    ],
  },
  {
    key: 'more', name: 'more', meta: 'livery, products, packaging, posters', ink: '#fff',
    hero: { k: 'more-van', pill: [.5, .52], full: [.5, .55] },
    blocks: [
      ['say', { bg: '#a8e01c', ink: '#101010', t: 'and i can’t<br><i>sit still</i>', s: 'Master Fixer, Carbix, The District, Lattelyz, Envoy, Gulf Star.' }],
      ['rows', { bg: '#141415', gap: 0, rows: [[P('more-cx2', 'carbix, brake disc'), P('more-cx3', 'carbix, control arm'), P('more-cx4', 'carbix, timing kit')], [P('more-cx1', 'carbix, the full kit'), P('more-cx5', 'carbix, clutch')]] }],
      ['slices', { bg: '#2c1a22', items: [P('more-lt1', 'lattelyz tea'), P('more-lt2', 'lattelyz tea'), P('more-lt3', 'lattelyz tea'), P('more-lt4', 'lattelyz tea')] }],
      ['bloom', { bg: '#2c1a22', p: P('more-envoy', 'envoy, amalia perfumes') }],
      ['rows', { bg: '#efe3d2', pad: 1, rows: [[P('more-dp1', 'the district'), P('more-dp2', 'the district'), P('more-dp3', 'the district')], [P('more-d1', 'the one district'), P('more-d2', 'the one district'), P('more-d3', 'the one district'), P('more-d4', 'the one district')]] }],
      ['slices', { bg: '#8f8b86', items: [P('more-iso1', 'tower map, 3D'), P('more-iso2', 'tower map, 3D'), P('more-iso3', 'tower map, 3D'), P('more-iso4', 'tower map, 3D')] }],
      ['rows', { bg: '#e6ece9', gap: 0, rows: [[P('more-gs2', 'gulf star fleet'), P('more-gs1', 'gulf star stationery')], [P('more-bay1', 'bedroom, 3D'), P('more-bay2', 'bedroom, 3D')]] }],
      ['rows', { bg: '#101010', pad: 1, rows: [[P('more-mf55', 'master fixer'), P('more-om2', 'reunion camp'), P('more-om3', 'reunion camp'), P('more-om1', 'reunion camp')]] }],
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
