(() => {
const S = window.SITE, R = [...window.RADIO].sort((a, b) => b.n - a.n);
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
// testi: niente trattini lunghi, apici tipografici
const smart = s => /^(https?:|mailto:|assets\/|#)/.test(s) ? s : s.replace(/\s*—\s*/g, ', ').replace(/(^|[\s(\[])"/g, '$1“').replace(/"/g, '”').replace(/(^|[\s(\[])'/g, '$1‘').replace(/'/g, '’');
const esc = s => smart(String(s ?? '')).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
// ruoli dei font: Acumin titoli, serif nomi/date/opere, mono sottile testi lunghi
const nm = s => `<span class="t-name">${esc(s)}</span>`;
const wk = s => `<i class="t-work">${esc(s)}</i>`;
const dt = s => `<span class="t-date">${esc(s)}</span>`;
const short = t => { const m = String(t).match(/^(.*?[.!?])\s+(.*?[.!?])(\s|$)/); return m && m[0].length < String(t).length ? m[1] + ' ' + m[2] : t; };
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const ldate = d => { const [y, m, g] = d.split('-'); return `${+g} ${MON[m - 1]} ${y}`; };
const money = n => n == null ? 'Coming soon' : '€' + n;
const app = $('#app');

/* ---------- dati ---------- */
// Merch (foto di Virginia, testi provvisori)
S.products.push(
  { id: 'tee-ambient', type: 'merch', code: 'M01', title: 'Ambient Track T-shirt', price: null, image: 'assets/img/merch/tee-ambient.webp',
    desc: ['Black heavyweight cotton tee. Front print: “A lot of record labels don’t want to hear that this is going to be an ambient track.”'], specs: ['100% cotton', 'Screen printed', 'Sizes S–XL'] },
  { id: 'tee-spiral', type: 'merch', code: 'M02', title: 'Tracklist Spiral T-shirt', price: null, image: 'assets/img/merch/tee-spiral.webp',
    desc: ['Black heavyweight cotton tee. Back print: the full tracklist of 20 Seconds Radio, set in a spiral like the grooves of a record.'], specs: ['100% cotton', 'Screen printed', 'Sizes S–XL'] },
  { id: 'cap-print-only', type: 'merch', code: 'M03', title: 'Print-Only Cap', price: null, image: 'assets/img/merch/cap-print-only.png',
    desc: ['Black six-panel cap with embroidered PRINT-ONLY on the front.'], specs: ['Cotton twill', 'Adjustable strap', 'One size'] }
);
const P = id => S.products.find(p => p.id === id);
const title = p => p.title || p.name;
const pimg = p => p.image || p.img || (p.gallery || [])[0] || '';
const code = p => p.type === 'magazines' ? String(p.issue).padStart(3, '0') : (p.label || p.code || '');
// dai PDF: indice (featuring con tipo di contributo) e apertura dell'editoriale per i numeri senza descrizione
const PDFDATA = { feat: {"2": [["LEA BERTUCCI", "interview"], ["RHINOÇÉROS BAR", "spotlight"], ["THERESA SCHUBERT", "interview"], ["JERUSALEM IN MY HEART", "interview"], ["ZHIJIE CHANG", "photo essay"], ["RASHA HILWI", "interview"], ["RAUSCHABSTAND", "text"], ["DANIEL HIGGS", "poetry"], ["MORPHINE RECORDS", "feature"], ["VINCENT MOON", "interview"]], "3": [["KHYAM ALLAMI", "interview"], ["MANJA RISTIĆ", "essay"], ["SASHA WALTZ & GUESTS", "interview"], ["AUTHORED LANDSCAPES", "essay"], ["TEMPS ZERO", "photo essay"], ["ABDULLAH MINIAWY", "poetry"], ["CEDRIK FERMONT", "essay"], ["ALDO TAMBELLINI", ""], ["ATELIER IMPOPULAIRE", "spotlight"], ["ALMA ĐELIĆ", "poetry"]], "4": [["PEDRO MAIA", "interview"], ["DAMIAN LENTINI", "essay"], ["DIANE DRUBAY", "interview"], ["SIDONIE RONFARD", "photo essay"], ["SASHA MARIANNA SALZMANN", "interview"], ["LORENA FLORIO", "photo essay"], ["ALIFIYAH IMANI", "essay"], ["ROBERTO CHIESI", "interview"], ["ANDREW SMITH", "poetry"], ["UNLIMITED SUPPLIES", "spotlight"]], "5": [["KYOKA", "interview"], ["MITCHELL AKIYAMA", "essay"], ["ANTON VIDOKLE", "interview"], ["MAGDALENA WISNIOWSKA AND PAUL VALENTIN", "essay"], ["NADINE MILZNER", "photo essay"], ["HUBERT KRETSCHMER", "interview"], ["SOPHIE THUN", "photo essay"], ["SILVAIN LAWRENCE", "poetry"], ["FRAMES OF KOSOVO", "feature"], ["KAHIL EL'ZABAR AND ISAIAH COLLIER", "interview"]], "7": [["JULIA SCHIMAUTZ", "interview"], ["MASHARU", "interview"], ["ANDREA BOLOGNINO", "gallery"], ["SUNN O)))", "interview"], ["MAZEN KERBAJ", "spotlight"], ["GHAYATH ALMADHOUN", "poetry"], ["ASIA BAZDYRIEVA", "essay"], ["RICHARD MOSSE", "spotlight"], ["LARA FLUXÀ", "interview"], ["NAKAJIMA HIROYUKI", "gallery"], ["MOTUS", "interview"], ["RAED YASSIN", "film stills"]], "8": [["ROSANNA MARIE PONDORF", "spotlight"], ["STEFANOS LEVIDIS", "interview"], ["REWINDING BOALÂNDIA", "essay"], ["THANDIWE MSEBENZI/ZAKIRAH RABANEY", "photo essay"], ["DANIEL FALB", "poetry"], ["GARTH ERASMUS", "interview"], ["SOKOŁOWSKO", "feature"], ["ILONA WITKOWSKA", "poetry"], ["ONE SEA, 10 SEAS", "film stills"], ["MIDNIGHT FRAGMENTS", "sound"]]},
  desc: {"2": "I am doubtful of a ubiquitously technological view of the future. Like a hollow optimism, it appears lustrous and weightless. In its essence, though, it’s falsified. We live in a world where we can volunteer to eat (and share) meat grown from cells of our own flesh, like German artist Theresa Schubert, but humans will always be hungry. As a species, we don’t need a computer to tell us that, either. Art, music and society continue to race forward, build more towers and connect more people.", "3": "What is it about the act of binding, literally, by means of weaving, stitching, wrapping, compressing, heating or cooling that symbolizes so effectively the fusion of many ideas into the appearance of one? They are acts, or signs, of transformation, of (almost chemical) reactions that cannot be reversed. It’s a matter of fundamental context and how, like tree roots growing around a discarded brick in a quarry, characteristics of relationships grow and shape themselves around and in relation to one another.", "4": "Narratives, like monuments, are not impervious (to the wear of time). Stories, like statues, reinvent themselves with the death of each generation. New eyes interpret old words and young hands scrape against soft stones; meanings shapeshift and sway the foundations of their ideologies, opening cracks into which critical context slips quietly, necessitating bridges for the splicing of disparate details.", "5": "Contemporaneity is a process of conscious excavation. Often, out of frustration with an unchallenged reality, we seek to create a new understanding of our sense of modernity. How, though, is this concept of the now sculpted out of the rubble that furnishes the landscapes in which we excavate these ideas? This archaeological process locates its foundation in the movements and artists that came before us. Instead of disregarding them, we encourage ourselves to engage their ghostly presence."} };
S.products.forEach(p => { if (p.type !== 'magazines') return; const k = String(p.issue);
  if (PDFDATA.feat[k]) p.featuring = PDFDATA.feat[k];
  if (PDFDATA.desc[k] && !(p.desc || []).length) p.desc = [PDFDATA.desc[k]]; });
{ const i9 = S.products.find(p => p.id === 'issue-9'); if (i9) {
  i9.desc = ['20 Seconds Issue 9: The Archive details the stories of individual archives all over the world. It is in the archive that we fight to reclaim histories and to act as allies to those who no longer have the means to do so, often as a result of colonial violence.',
    '20 Seconds Issue 9 is a reminder that archives are contentious places, worthy of our attention and action. They are reflections of a very basic concept: To forget is a privilege, and a grave error.'];
  i9.specs = ['165x235 mm', '204 pages', 'Softcover', 'Printed by KOPA', 'English'];
  i9.featuring = [['Gaung', 'interview'], ['Pwani Tapes', 'interview'], ['Journey into the Blue Dimension', 'essay'], ['Marcela Paniak', 'interview'], ['Wandering Translators', 'poetry'],
    ['Dónal Foreman', 'interview'], ['Giorno Poetry Systems', 'archive'], ['Archivio dei Movimenti di Via Avesella', 'archive'], ['A Fidai Film', 'film stills']]; } }
// cover e retro dai PDF (dal 2 al 9; il PDF del numero 1 non ha la copertina stampata)
S.products.forEach(p => { if (p.type !== 'magazines') return;
  if (p.issue >= 2 && p.issue <= 9) { p.image = `assets/img/cb/issue-${p.issue}-front.jpg`; p.back = `assets/img/cb/issue-${p.issue}-back.jpg`; }
  else if (p.issue === 1) p.image = 'assets/img/covers-cut/issue-1.png'; });
const issues = S.products.filter(p => p.type === 'magazines').sort((a, b) => b.issue - a.issue);
const latest = issues.find(p => pimg(p)) || issues[0];
const events = S.events.filter(e => e.id !== 'issue-10-launch').sort((a, b) => b.date.localeCompare(a.date));
const fdate = d => { const [y, m, g] = d.split('-'); return `${m} ${g} ${y}`; };
const today = '2026-12-22';

const cover = p => pimg(p) ? `<img src="${esc(pimg(p))}" alt="${esc(title(p))}" loading="lazy">`
  : `<div class="tcover"><span class="cap">20 Seconds<i class="sep"></i>${esc(p.issue || '')}</span><b>${esc(title(p))}</b><span class="cap">${esc(p.status || '')}</span></div>`;
const LOGO = `<svg class="logo__svg" viewBox="0 0 66 31" aria-hidden="true"><path fill="currentColor" d="M0 29.9295V29.7977C0 26.1343 3.05515 21.631 8.89816 17.1277C13.8991 13.2436 15.1838 12.0512 15.1838 8.38777C15.1838 5.25468 13.4564 2.51717 9.25167 2.51717C5.3113 2.51717 3.27645 4.4148 2.52344 8.60849H0.178193C0.753009 3.74977 3.80528 0.350098 9.25167 0.350098C15.1838 0.350098 17.7072 4.36607 17.7072 8.25304C17.7072 12.7563 15.8046 14.3014 10.4042 18.6728C6.15628 22.1613 3.54374 24.896 2.65853 27.6793H18.9028L18.5033 29.9295H0Z"/><path fill="currentColor" d="M39.7311 14.9178C39.7311 21.6661 37.9996 30.2795 30.1922 30.2795C22.3847 30.2795 20.6532 22.332 20.6532 15.1398C20.6532 7.94751 22.693 0 30.3247 0C37.9564 0 39.7311 7.94751 39.7311 14.9178ZM23.226 15.183C23.226 20.8647 24.4244 28.057 30.1922 28.057C35.9599 28.057 37.2016 21.1761 37.2016 14.9149C37.2016 9.32255 36.0924 2.17353 30.3679 2.17353C24.6434 2.17353 23.226 8.69989 23.226 15.1801V15.183Z"/><path fill="currentColor" d="M47.7994 21.1533C48.4733 24.0652 50.5382 25.376 53.9051 25.376C57.272 25.376 58.706 24.0249 58.706 21.915C58.706 19.5091 57.315 18.4944 52.3478 17.356C44.4296 15.4991 42.4938 12.5872 42.4938 8.66063C42.4938 3.59573 46.2851 0.175049 53.148 0.175049C60.854 0.175049 63.9284 4.31148 64.35 8.57439H58.032C57.6965 6.76057 56.7271 4.8174 52.9788 4.8174C50.4092 4.8174 48.8949 5.87234 48.8949 7.942C48.8949 10.0117 50.1166 10.8136 54.8343 11.8686C63.2573 13.8951 65.11 17.0197 65.11 21.1562C65.11 26.4338 61.1093 30.1045 53.4434 30.1045C45.7775 30.1045 42.1554 26.474 41.4814 21.1562H47.7994V21.1533Z"/></svg>`;
const L20S = `<span class="l20s">${LOGO}</span>`;
const when = p => p.status === 'preorder' ? 'Winter 2026' : p.released ? ldate(p.released) : (p.year || '');
const pnameH = p => p.issue ? `${L20S} Issue ${p.issue}` : esc(pname(p));
const pname = p => p.issue ? `20S Issue ${p.issue}` : p.type === 'vinyl' ? `Famous Grapes ${p.label || ''}` : `20S ${p.code || ''}`;
const cov = p => `<a class="cov" href="#/product/${p.id}"><div class="cov__img${p.back ? ' has-back' : ''}">${cover(p)}${p.back ? `<img class="cov__back" src="${esc(p.back)}" alt="" loading="lazy">` : ''}</div>
  <div class="cov__t"><b class="t-ttl">${pnameH(p)}</b><span class="t-gdate">${esc(when(p))}</span></div></a>`;
const card = p => { const g = p.gallery || [], b = p.type === 'magazines' ? g[1] : (p.type === 'vinyl' ? g[1] : '');
  return `<a class="card" href="#/product/${p.id}" data-big="${esc(pimg(p))}" data-cap="${esc(pname(p) + ', ' + title(p))}">
  <div class="card__img">${pimg(p) ? `<img class="a${b ? '' : ' solo'}" src="${esc(pimg(p))}" alt="" loading="lazy">${b ? `<img class="b" src="${esc(b)}" alt="" loading="lazy">` : ''}` : cover(p)}</div>
  <div class="card__t"><span><b class="t-ttl">${esc(pname(p))}</b>${wk(title(p))}</span><span class="t-date">${money(p.price)}</span></div></a>`; };
const head = (h, right = '') => `<div class="mod__head"><h2>${h}</h2>${right}</div>`;

/* Polaroid */
const eventPics = events.filter(e => e.photo).map(e => e.photo);
const art = e => e.a ? 'https://i1.sndcdn.com/' + e.a : eventPics[e.n % eventPics.length];
const pola = (src, n, capt, top = 'radio') => `<figure class="pola"><div class="pola__top"><span>#${n}</span><span class="logo">${LOGO}</span><span>${esc(top)}</span></div>
  <div class="pola__img"><img src="${esc(src)}" alt="" loading="lazy"></div><figcaption class="pola__cap">${esc(capt)}</figcaption></figure>`;
// una sola polaroid: copertina, conduttore sotto, città in alto a destra
const pols = e => pola(art(e), e.n, e.h || '20 Seconds', e.f || 'radio');

/* ---------- pagine ---------- */
const V = {};

V.home = () => {
  const ep = R[0], ev = events.find(e => e.id === `issue-${latest.issue}-launch-bologna`) || events[0];
  // fotogrammi del numero che scorrono come un video sopra lo sfondo
  const frames = Array.from({ length: 17 }, (_, i) => `assets/img/frames9/${String(i).padStart(2, '0')}.jpg`);
  return `
  <section class="stack stack--1"><div class="stack__pin">
    <div class="slide hero"><div class="slide__media">
      <div class="hero__frames">${frames.map((f, i) => `<img src="${esc(f)}" alt="" class="${i ? '' : 'on'}">`).join('')}</div></div>
      <div class="slide__in"><h1>${L20S} Issue ${latest.issue}</h1>
        <a class="more" href="#/product/${latest.id}">Get the last issue</a></div></div>
  </div></section>
  <section class="band band--ev">
    <a class="slide" href="#/event/${ev.id}"><div class="slide__media"><img src="assets/img/home/event-c.jpg" alt=""></div>
      <div class="slide__in"><h1>Launch event</h1>
        <span class="more">Issue ${latest.issue}, ${esc(ev.cityLabel)}</span></div></a>
  </section>
  <section class="band band--radio">
    <a class="slide" href="#/radio/${ep.n}"><div class="slide__media"><img src="assets/img/home/radio.jpg" alt="" style="object-position:50% 30%"></div>
      <div class="slide__in"><h1>Radio Ep. ${ep.n}</h1>
        <span class="more">Listen now</span></div></a>
  </section>
  <section class="mod home-archive"><h2 class="sec">Magazines</h2><div class="hscroll"><div class="hscroll__track">${issues.map(cov).join('')}</div></div>
    <a class="more" href="#/archive">All issues</a></section>
  <section class="mod home-merch"><h2 class="sec">Shop</h2><div class="shopgrid">${shopMix().map(mcard).join('')}</div>
    <a class="more" href="#/store">Shop all</a></section>
  <section class="radio home-radio home-fg">
    <h2 class="home-fg__logo"><span class="fg">Famous<br>Grapes</span></h2>
    <div class="home-fg__cols">
      <div class="home-fg__col fg-radio"><h3 class="sec">Radio</h3><div class="fg-radio__in">
        <a href="#/radio/${ep.n}" class="fg-ep"><span class="cap" style="color:var(--hl)">New episode</span>
          <h4>Episode ${ep.n}</h4><span class="home-radio__date">${esc(ldate(ep.d))}</span>
          <p class="home-radio__host">Hosted by ${nm(ep.h)}, from ${nm(ep.f)}</p></a>
        <div class="fg-polas">${pola(art(ep), ep.n, ep.h)}${pola(eventPics[0], ep.n, ep.f)}</div>
        </div><div class="ttable">${tracks(ep, 99)}</div><a class="more" href="#/radio">All episodes</a></div>
      <div class="home-fg__col fg-shopcol"><h3 class="sec">Shop</h3>
        <div class="shopgrid shopgrid--dark">${S.products.filter(p => p.type === 'vinyl').map(mcard).join('').replace(/assets\/img\/official\//g, 'assets/img/official-trim/')}</div>
        <a class="more" href="#/label">All releases</a></div>
    </div>
  </section>`;
};

/* tracklist “smarmellata”: numero mono, artista Acumin, opera serif */
const tracks = (e, max = 99) => `<ol class="tlist">${(e.t || []).slice(0, max).map((t, i) => {
  const [a, ...r] = t.split(' – '); const rest = r.join(' – '), k = rest.endsWith(')') ? rest.lastIndexOf(' (') : -1;
  const work = k > 0 ? rest.slice(0, k) : rest, info = k > 0 ? rest.slice(k + 2, -1) : '';
  return `<li class="tr"><span class="tr__n">${String(i + 1).padStart(3, '0')}</span> <b>${esc(a)}</b> ${wk(work)}${info ? `<sup>${esc(info)}</sup>` : ''}</li>`; }).join('')}</ol>`;

const mini = p => `<a class="mini__i" href="#/product/${p.id}"><div class="mini__img"><img src="${esc(pimg(p))}" alt="" loading="lazy"></div>
  <div class="mini__t"><span>${esc(title(p))}</span>${p.price == null ? '<span class="soon">Soon</span>' : `<span>${money(p.price)}</span>`}</div></a>`;
// card del merch: i vinili Famous Grapes hanno il riquadro nero, il resto bianco
const mcard = p => `<a class="mcard${p.type === 'vinyl' ? ' mcard--dark' : ''}" href="#/product/${p.id}"><div class="mcard__img"><img src="${esc(pimg(p))}" alt="" loading="lazy"></div>
  <div class="mcard__t"><span>${esc(title(p) || pname(p))}</span>${p.price == null ? '<span class="soon">Soon</span>' : `<span>${money(p.price)}</span>`}</div></a>`;
// forma d'onda disegnata (non quella di SoundCloud): barre verticali con altezze stabili per episodio
const waveSVG = seed => { let x = seed * 7919, b = '';
  for (let i = 0; i < 140; i++) { x = (x * 9301 + 49297) % 233280; const r = x / 233280, h = 8 + 92 * (.35 + .65 * Math.abs(Math.sin(i / 9 + seed))) * (.45 + .55 * r);
    b += `<rect x="${i * 5}" y="${(100 - h) / 2}" width="2.2" height="${h}"/>`; }
  return `<svg viewBox="0 0 700 100" preserveAspectRatio="none" aria-hidden="true">${b}</svg>`; };
// shop in home: 8 pezzi, i vinili (riquadro nero) sparsi come nello schizzo
const shopMix = () => { const m = S.products.filter(p => p.type === 'merch'), v = S.products.filter(p => p.type === 'vinyl'), mg = issues.filter(p => p.price != null && p.image);
  return [m[0], mg[0], m[1], m[2], mg[1], mg[2], mg[3], mg[4]].filter(Boolean); };
// onda fitta per la barra radio: tante barre sottili, picchi esagerati ogni tanto
const waveDense = seed => { let x = seed * 7919 + 13, b = ''; const N = 900;
  for (let i = 0; i < N; i++) { x = (x * 9301 + 49297) % 233280; const r = x / 233280;
    const env = .7 + .3 * Math.abs(Math.sin(i / 53 + seed));
    let h = 6 + 70 * env * (.3 + .7 * r); if (r > .965) h = 92 + 8 * r; if (r < .04) h = 3;
    b += `<rect x="${i}" y="${(100 - h) / 2}" width=".62" height="${h.toFixed(1)}"/>`; }
  return `<svg viewBox="0 0 ${N} 100" preserveAspectRatio="none" aria-hidden="true">${b}</svg>`; };
const split = list => `<div class="split"><div class="split__big"><span class="cap" data-bigcap>${esc(pname(list[0]) + ', ' + title(list[0]))}</span><img data-bigimg src="${esc(pimg(list[0]))}" alt=""></div>
  <div class="grid">${list.map(card).join('')}</div></div>`;

V.archive = () => `<div class="pagehead i6ph"><h1>Magazines</h1><p class="i6ph__s"><span>${issues.length} issues</span><span>2019 to 2026</span></p></div>
  <section class="mod"><div class="covers">${issues.map(cov).join('')}</div></section>`;

// merch: per ora prodotti duplicati e segnaposto (5 shirt, 5 felpe, 5 cap, 5 tote, 2 sciarpe)
// in hover scorrono a scatti le foto ambientate (PROVVISORIE: nostre foto in attesa degli shooting del merch)
const HOVER = ['assets/img/home/event-a.jpg', 'assets/img/home/event-b.jpg', 'assets/img/home/event-c.jpg', 'assets/img/home/radio.jpg',
  ...[0, 3, 5, 8, 11, 14].map(n => `assets/img/frames9/${String(n).padStart(2, '0')}.jpg`)];
// riferimenti di stile mandati per Daniel: segnaposto da sostituire con gli scatti veri, non pubblicare
const RF = n => `assets/img/merch/ref/${n}.jpg`;
const REF = { 'T-shirt': [RF('tee-a'), ...[0, 1, 2, 3, 4, 5].map(k => RF('tee-v' + k)), RF('tee-b')],
  Hoodie: [0, 2, 4, 1, 3, 5].map(k => RF('tee-v' + k)), Cap: [RF('tee-b'), RF('tee-a')], 'Tote bag': [RF('tote')], Scarf: [RF('scarf')] };
const MERCH = (() => { const P_ = id => S.products.find(p => p.id === id) || {};
  const a = P_('tee-ambient'), sp = P_('tee-spiral'), cap = P_('cap-print-only');
  const row = (kind, n, base) => Array.from({ length: n }, (_, k) => {
    const src = Array.isArray(base) ? base[k % base.length] : base;
    return { kind, name: src && src.title ? src.title : `${kind} ${String(k + 1).padStart(2, '0')}`, img: src ? pimg(src) : '', id: src ? src.id : '',
      hov: REF[kind] || HOVER }; });
  // mescolati: le categorie si alternano invece di stare a gruppi
  const G = [row('T-shirt', 5, [a, sp]), row('Cap', 5, cap), row('Hoodie', 5, null), row('Tote bag', 5, null), row('Scarf', 2, null)], out = [];
  const max = Math.max(...G.map(g => g.length)); for (let k = 0; k < max; k++) G.forEach(g => { if (g[k]) out.push(g[k]); });
  return out; })();
const mtile = m => `<a class="mcard mtile" data-k="${m.kind}" href="${m.id ? `#/product/${m.id}` : '#/store'}" data-hov="${m.hov.join('|')}">
  <div class="mcard__img">${m.img ? `<img src="${esc(m.img)}" alt="" loading="lazy">` : `<span class="mtile__ph">${esc(m.kind)}<br>photo soon</span>`}<img class="mtile__hov" alt="" loading="lazy"></div>
  <div class="mcard__t"><span>${esc(m.name)}</span><span>Soon</span></div></a>`;
const MK = [['all', 'All'], ['Magazine', 'Magazines'], ['T-shirt', 'T-shirts'], ['Hoodie', 'Hoodies'], ['Cap', 'Caps'], ['Tote bag', 'Tote bags'], ['Scarf', 'Scarves']];
V.store = () => `<div class="pagehead i6ph"><h1>Store</h1><p class="i6ph__s"><span class="i6st" style="--k:0">Magazines</span><span class="i6st" style="--k:1">T-shirts, hoodies, caps</span><span class="i6st" style="--k:2">tote bags and scarves</span></p></div>
  <div class="tabs mtabs">${MK.map(([k, l], i) => `<button data-mk="${k}" class="${i ? '' : 'on'}">${l}</button>`).join('')}</div>
  <section class="mod"><div class="shopgrid mgrid">${mgrid()}</div></section>`;
// foto ambientate e video mescolati alla griglia dei prodotti (posizioni fisse ma sparse)
// store unico: i magazine (dal piu' recente) si alternano al merch, uno ogni tre
const magTile = p => `<a class="mcard mtile mtile--mag" data-k="Magazine" href="#/product/${p.id}" data-hov="${esc(p.back || pimg(p))}">
  <div class="mcard__img">${cover(p)}<img class="mtile__hov" alt="" loading="lazy"></div>
  <div class="mcard__t"><span>${esc(title(p) || pname(p))}</span>${p.price == null ? '<span class="soon">Soon</span>' : `<span>${money(p.price)}</span>`}</div></a>`;
function mgrid() { const m = MERCH.map(mtile), g = issues.map(magTile), t = [];
  while (m.length || g.length) { if (g.length) t.push(g.shift()); t.push(...m.splice(0, 2)); }
  const ed = (src, cls = '', k = '') => `<div class="medit ${cls}" data-k="${k}">${/\.mp4$/.test(src) ? `<video src="${src}" autoplay muted loop playsinline></video>` : `<img src="${src}" alt="" loading="lazy">`}</div>`;
  const ins = [[2, ed(RF('tee-a'), 'medit--tall', 'T-shirt')], [5, ed('assets/img/merch/ref/video.mp4', 'medit--big', 'T-shirt')], [11, ed(RF('tote'), 'medit--wide', 'Tote bag')], [15, ed(RF('tee-b'), 'medit--tall', 'T-shirt')], [18, ed(RF('scarf'), 'medit--big', 'Scarf')]];
  ins.reverse().forEach(([k, h]) => t.splice(Math.min(k, t.length), 0, h)); return t.join(''); }
// close-up di dettagli estratti dai PDF
const DETAILS = { 'issue-9': Array.from({ length: 16 }, (_, i) => `assets/img/frames9/${String(i + 1).padStart(2, '0')}.jpg`) };
V.product = id => {
  const p = P(id); if (!p) return V.home();
  const mag = p.type === 'magazines';
  const tr = g => /assets\/img\/official\//.test(g) ? g.replace('assets/img/official/', 'assets/img/official-trim/').replace(/\.(png|webp|jpeg)$/i, '.jpg') : g;
  const img = mag ? pimg(p) : tr(pimg(p) || '');
  const mocks = (p.gallery || []).filter(g => g && g !== img).slice(mag ? 1 : 0).map(tr);
  const det = DETAILS[p.id] || [];
  const mix = det.map((d, k) => [((k * 7919) % 97), d]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
  const shots = []; mocks.forEach((m, k) => { const a = `<img class="mock" src="${esc(m)}" alt="" loading="lazy">`, b = mix[k] ? `<div class="det"><img src="${esc(mix[k])}" alt="" loading="lazy"></div>` : ''; shots.push(...(k % 2 ? [b, a] : [a, b]).filter(Boolean)); });
  const feat = (p.featuring || []).map(f => Array.isArray(f) ? f : [f, '']).filter(f => f[0]);
  const buy = p.price != null;
  const name = mag ? `${L20S} Issue ${p.issue}` : esc(p.title || p.name || pname(p));
  const lead = mag ? `20 Seconds Issue ${p.issue}${title(p) && p.issue !== 6 ? `: ${title(p)}` : p.issue === 6 ? ': 20(PARA)SECONDS' : ''}` : (p.title || p.name || '');
  const para = (t, k) => { if (k || !lead) return `<p>${esc(t)}</p>`;
    if (t.startsWith(lead)) return `<p><b>${esc(lead)}</b>${esc(t.slice(lead.length))}</p>`;
    const m = t.match(/^Issue \d+, “[^”]+,” /); if (m) return `<p><b>${esc(lead)}</b> ${esc(t.slice(m[0].length))}</p>`;
    return mag ? `<p><b>${esc(lead)}</b> ${esc(t)}</p>` : `<p>${esc(t)}</p>`; };
  return `<section class="pdz${mag ? '' : ' pdz--x'}">
  <div class="pdz__l">
    <div class="pdz__hero"><div class="pdz__bg">${img ? `<img src="${esc(img)}" alt="">` : ''}</div>
      <div class="pdz__obj">${img ? `<img src="${esc(img)}" alt="${esc(pname(p))}">` : cover(p)}</div></div>
    ${shots.length ? `<div class="pdz__shots">${shots.join('')}</div>` : ''}
  </div>
  <aside class="pdz__r"><div class="pdz__in"><div class="pdz__head"><div><b>${name}</b>${p.type === 'vinyl' ? '' : `<span>${esc(when(p) || '')}</span>`}</div>
      <div class="r"><span>${buy ? money(p.price) : 'Soon'}</span><button class="pdz__add" ${buy ? `data-add="${p.id}"` : 'disabled'}>${buy ? (p.status === 'preorder' ? 'Preorder' : 'Add to cart') : 'Available soon'}</button></div></div>
    <div class="pdz__first">
    <div class="pdz__txt${mag ? '' : ' clamp'}">${(mag ? (p.desc || []).filter((t, k, A) => k === 0 || k === A.length - 1) : (p.desc || [])).map(para).join('')}</div>${mag ? '' : '<button class="pdz__more" hidden>Show more</button>'}
    </div>
    ${(p.specs || []).length ? `<p class="pdz__specs">${p.specs.map(esc).join('<br>')}</p>` : ''}
    ${feat.length ? `<div class="pdz__feat"><span class="pdz__k">Featuring</span><ul>${feat.map(f => `<li><span>${esc(f[0])}</span><span>${esc(f[1] || '')}</span></li>`).join('')}</ul></div>` : ''}
    <div class="pdz__foot">
      <details><summary>Shipping &amp; Terms</summary><p>Shipping worldwide from Berlin.<br>UK: Public Knowledge Books.</p></details>
      <details><summary>Credits &amp; Contact</summary><p><a href="mailto:info@20secondsmag.com">info@20secondsmag.com</a></p></details>
    </div>
  </div></aside>
</section>
${more(p)}`;
};
// in fondo a ogni prodotto: scorrimento orizzontale con gli altri della stessa categoria
function more(p) { const same = S.products.filter(x => x.type === p.type && x.id !== p.id && pimg(x));
  if (!same.length && p.type !== 'merch') return '';
  const h = { magazines: 'More Magazines', vinyl: 'More from <span class="fg fg--in">Famous Grapes</span>', merch: 'More Merch' }[p.type] || 'More';
  const items = p.type === 'magazines' ? same.sort((a, b) => b.issue - a.issue).map(cov) : p.type === 'merch' ? MERCH.filter(m => m.id !== p.id).map(mtile) : same.map(mcard);
  return `<section class="pmore${p.type === 'vinyl' ? ' pmore--dark' : ''}"><div class="pmore__in mod"><h2 class="sec">${h}</h2><div class="hscroll"><div class="hscroll__track" data-n="${items.length}">${(items.join('')).repeat(3)}</div></div></div></section>`; }

V.radio = n => {
  const e = R.find(x => x.n === +n) || R[0];
  const url = 'https://soundcloud.com/20-seconds/' + e.u;
  const tr = (e.t || []).map(t => { const [a, ...r] = t.split(' – '); return `<li><span><b>${esc(a)}</b>${esc(r.join(' – '))}</span></li>`; }).join('');
  return `<div class="radio" style="padding-bottom:62px"><div class="i6score" aria-hidden="true"><img src="assets/img/score/s1.png" alt=""><img src="assets/img/score/s3.png" alt=""><img src="assets/img/score/s2.png" alt=""></div>
  <div class="pagehead" style="padding-top:60px"><h1>Radio <span class="fg i6fg">Famous<br>Grapes</span></h1><span class="cap mute" style="text-align:right">Since 2023<i class="sep"></i>${R.length} episodes<br>Broadcast with <span class="fg fg--in">Famous Grapes</span></span></div>
  <div class="rlay"><div class="rlist">${R.map(x => `<a class="rcard${x.n === e.n ? ' on' : ''}" href="#/radio/${x.n}">
      <div class="rcard__t">${nm(x.h || '20 Seconds')}<small>EP${x.n}</small></div>
      <div class="rcard__m">${dt(ldate(x.d))}<span class="mute">${esc(x.f || '')}</span><span class="mute">${(x.t || []).length} tracks</span></div>
      <div class="pols">${pols(x)}</div></a>`).join('')}</div>
    <div class="rdetail"><span class="cap" style="color:var(--hl)">Episode ${e.n}<i class="sep"></i>${fdate(e.d)}</span>
      <h1 style="margin-top:10px">Episode ${e.n}</h1><p style="font-size:24px;text-transform:none;margin-top:8px">Hosted by ${nm(e.h || '20 Seconds')}</p>
      <div class="pols">${pols(e)}</div>
      <div class="rlinks"><span class="mute">From ${nm(e.f || '')}</span><a target="_blank" rel="noopener" href="${url}">SoundCloud</a><a href="#/radio/${(R[R.indexOf(e) + 1] || R[0]).n}">Next</a></div>
      <div class="ttable">${tracks(e)}</div></div></div></div>`;
};

V.label = () => `<div class="label"><div class="pagehead" style="padding-top:60px"><span class="fg">Famous<br>Grapes</span>
  <p class="mono" style="max-width:360px">Record label and event series exploring the aural and visual articulations of experimental music.<br><br><a class="more" target="_blank" rel="noopener" href="https://famous-grapes.com/">famous-grapes.com</a></p></div>
  <section class="mod"><div class="shopgrid shopgrid--dark">${S.products.filter(p => p.type === 'vinyl').map(mcard).join('').replace(/assets\/img\/official\//g, 'assets/img/official-trim/')}</div></section></div>`;

const edate = d => new Date(d + 'T12:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
// eventi: strisce di foto; il singolo evento mostra i dettagli se deve ancora accadere, le foto se è passato
const EVGAL = {
  'issue-9-launch-bologna': ['assets/img/home/event-a.jpg', 'assets/img/home/event-b.jpg', 'assets/img/home/event-c.jpg'],
  'miniawy-djelic': ['assets/img/events/ev-milan-1.jpg', 'assets/img/events/ev-milan-2.jpg', 'assets/img/events/ev-milan-3.jpg', 'assets/img/events/ev-milan-4.jpg', 'assets/img/events/ev-milan-5.jpg', 'assets/img/events/ev-milan-6.jpg', 'assets/img/events/ev-milan-7.jpg'],
  'issue-7-launch-milano': ['assets/img/events/ev-frabs-1.jpg', 'assets/img/events/ev-frabs-2.jpg', 'assets/img/events/ev-frabs-3.jpg'],
  'issue-9-launch-naples-2': ['assets/img/events/ev-napoli-1.jpg', 'assets/img/events/ev-napoli-2.jpg'],
  'issue-4-launch-toronto': ['assets/img/events/ev-toronto-1.jpg'],
  '20fps-1': ['assets/img/events/ev-20fps-1.jpg', 'assets/img/events/ev-20fps-2.jpg', 'assets/img/events/ev-20fps-3.jpg', 'assets/img/events/ev-20fps-4.jpg']
};
const evImg = e => (EVGAL[e.id] || [])[0] || e.photo || '';
const estrip = (e, big) => `<a class="estrip${big ? ' estrip--big' : ''}${evImg(e) ? '' : ' estrip--none'}" href="#/event/${e.id}">
  <div class="estrip__media">${evImg(e) ? `<img src="${esc(evImg(e))}" alt="" loading="lazy">` : ''}</div>
  <div class="estrip__in"><h2>${esc(e.title)}</h2><span class="more">${edate(e.date)}, ${esc(e.cityLabel || '')}</span></div></a>`;
V.events = () => {
  const up = events.filter(e => e.date >= today).sort((a, b) => a.date < b.date ? -1 : 1);
  const past = events.filter(e => e.date < today).sort((a, b) => a.date < b.date ? 1 : -1);
  return `<div class="pagehead i6ph"><h1>Events</h1><p class="i6ph__s"><span>${up.length} upcoming</span><span>${past.length} past</span></p></div>
  ${up.length ? `<section class="evsec"><h2 class="sec">Upcoming</h2><div class="estrips">${up.map(e => estrip(e)).join('')}</div></section>` : ''}
  <section class="evsec"><h2 class="sec">Past</h2><div class="estrips">${past.map(e => estrip(e)).join('')}</div></section>`;
};

V.event = id => {
  const e = events.find(x => x.id === id); if (!e) return V.events();
  const body = [].concat(e.body || e.desc || []).flatMap(t => String(t).split('\n')).map(t => t.trim()).filter(t => t && !/[{}]|^#block|--[a-z-]+\s*:|^[a-z-]+\s*:\s*[^ ]+;$/i.test(t)), soon = e.date >= today;
  const gal = EVGAL[e.id] ? EVGAL[e.id] : [...new Set([...(e.gallery || []), e.photo].filter(Boolean))];
  const info = `<div class="evd__grid">
      <div><span class="pdz__k">When</span><p>${edate(e.date)}${e.time ? `<br>${esc(e.time)}` : ''}</p></div>
      <div><span class="pdz__k">Where</span><p>${esc(e.venue || 'TBA')}${e.address ? `<br>${esc(e.address)}` : ''}</p></div>
      ${(e.tags || []).length ? `<div><span class="pdz__k">Programme</span><p>${e.tags.map(esc).join('<br>')}</p></div>` : ''}
    </div>`;
  return `<div class="evd">${estrip(e, true)}
  <section class="evd__body">
    <div class="evd__txt">${body.map(t => `<p>${esc(t)}</p>`).join('')}
      ${soon && e.url ? `<div class="evd__btns"><a class="more" target="_blank" rel="noopener" href="${esc(e.url)}">Tickets and info</a></div>` : ''}</div>
    ${info}
  </section>
  ${!soon ? (gal.length ? `<section class="evd__gal">${gal.map((g, k) => `<figure class="evd__ph${k % 3 === 0 ? ' evd__ph--w' : ''}"><img src="${esc(g)}" alt="" loading="lazy"></figure>`).join('')}</section>` : `<section class="evd__gal"><p class="mtile__ph" style="position:static;padding:80px 0">Photos soon</p></section>`) : ''}
  </div>`;
};

V.about = () => {
  const A = S.about || {};
  const lines = ['20 Seconds is a', 'print-only <i>magazine</i>', 'for experimental', 'music and art.', 'Twice a year,', 'no filler, <i>no ads,</i>', 'only people.'];
  const words = lines.map(l => `<span class="ab-line">${l.split(' ').map(w => `<span class="ab-w">${w}</span>`).join(' ')}</span>`).join('');
  const names = [...new Set([...(window.CREDITS || []), ...S.products.filter(p => p.type === 'magazines').sort((a, b) => (parseInt(String(a.id).replace(/\D/g, '')) || 0) - (parseInt(String(b.id).replace(/\D/g, '')) || 0)).flatMap(p => (p.featuring || []).map(f => Array.isArray(f) ? f[0] : f))]
    .flatMap(n => String(n || '').split(/\s+(?:and|&)\s+|\//i)).map(n => n.trim()).filter(n => n && n.length < 40 && !/announced/i.test(n)))]
    .filter((n, i, a) => a.findIndex(m => m.toLowerCase().replace(/\s+/g, ' ') === n.toLowerCase().replace(/\s+/g, ' ')) === i);
  // ordine alfabetico
  // ogni tanto un nome da solo, quasi al centro della pagina
  const rows = []; for (let i = 0, k = 0; i < names.length; k++) {
    const h = Math.sin(k * 78.233) * 43758.5453 % 1;
    if (k % 7 === 3 || k % 11 === 8) { rows.push([names[i], null, Math.round(h * 90)]); i += 1; }
    else { const n = 3 + Math.floor(Math.abs(h) * 4), a = names.slice(i, i + n); i += n; const c = Math.ceil(a.length / 2); rows.push([a.slice(0, c), a.slice(c)]); }
  }
  const st = i => 's' + [1, 5, 3, 1, 6, 2, 1, 4, 3, 5, 1, 2, 6][i % 13];
  const spl = n => String(n || '').split(' ').map(w => `<span class="fw">${[...w].map(c => `<span class="fl">${esc(c)}</span>`).join('')}</span>`).join(' ');
  const rnd = i => { const x = Math.sin(i * 12.9898) * 43758.5453; return x - Math.floor(x); };
  // lettera: mesostico (come Cage) che scrive TWENTY SECONDS lungo l'asse
  const ws = smart([...(A.manifesto || []), A.intro || '', ...(A.paragraphs || [])].join(' ')).split(/\s+/).filter(Boolean);
  let k = 0; const meso = [];
  for (const L of 'TWENTYSECONDS') {
    const buf = [];
    while (k < ws.length) { const w = ws[k++]; buf.push(w); if (w.toUpperCase().includes(L) && buf.join(' ').length > 3) break; }
    const line = buf.join(' '), off = line.length - buf[buf.length - 1].length + buf[buf.length - 1].toUpperCase().indexOf(L);
    if (off < line.length - buf[buf.length - 1].length) break;
    // parole in eccesso: righe in più, allineate all'asse, senza lettera
    while (buf.length > 3) { const ch = buf.splice(0, Math.min(3, buf.length - 2)).join(' '); meso.push(`<div class="meso__l"><span>${esc(ch.toLowerCase())}</span><b></b><span></span></div>`); }
    const ln = buf.join(' '), of2 = off - (line.length - ln.length);
    meso.push(`<div class="meso__l"><span>${esc(ln.slice(0, of2).toLowerCase())}</span><b>${L}</b><span>${esc(ln.slice(of2 + 1).toLowerCase())}</span></div>`);
    if (k >= ws.length) break; continue;
    meso.push(`<div class="meso__l"><span>${esc(line.slice(0, off).toLowerCase())}</span><b>${L}</b><span>${esc(line.slice(off + 1).toLowerCase())}</span></div>`);
    if (k >= ws.length) break;
  }
  const issOf = n => { const o = new Set((window.CREDIT_ISSUES || {})[n] || []);
    S.products.filter(p => p.type === 'magazines').forEach(p => { const k = parseInt(String(p.id).replace(/\D/g, '')); if ((p.featuring || []).some(f => (Array.isArray(f) ? f[0] : f) === n)) o.add(k); });
    return [...o].filter(Boolean).sort((a, b) => a - b); };
  const team = (A.team || []).map(t => `<div><dt>${esc(t.role || '')}</dt><dd>${nm(t.name || t)}</dd></div>`).join('');
  const typed = [A.intro || '', (A.manifesto || []).find(t => /^Independence/.test(t)) || ''].map(t => smart(t).replace(/\s*[—–]\s*/g, ', ')).filter(Boolean);
  return `${abText(typed, A.manifestoSign || 'Daniel Melfi', Object.assign({}, A, { _wheel: cv === 'flusso' ? flusso(names) : cv === 'velo' ? velo(names) : cv === 'fine' ? flussoFine(names, issOf) : cv === 'disco' ? '' : ['onda', 'seguito'].includes(cv) ? '' : wheelDuo(names), _cvc: 'abtype--cv-' + cv, _n: cv === 'fine' ? names.length : 0 }))}



  ${cv === 'onda' ? wave(names) : cv === 'seguito' ? seguito(names) : cv === 'disco' ? `<section class="dsc" id="cdisc"><div class="dsc__pin">${discoNames(names)}</div></section>` : ''}`;
};

V.stockist = () => `<div class="stock"><div id="map"></div><div class="shops">${Object.entries(S.stockists).map(([k, c]) =>
  `<h4>${esc(c.label)}</h4>` + c.shops.map((s, i) => `<button data-shop="${k}:${i}">${esc(s.name)}<small>${esc(s.address || '')}</small></button>`).join('')).join('')}</div></div>`;

/* ---------- mappa 3D b/n (dalla versione precedente) ---------- */
const INK = '#000', PAPER = '#fff', roadW = (lo, hi) => ['interpolate', ['exponential', 1.5], ['zoom'], 5, lo, 18, hi];
const MAP_STYLE = { version: 8, light: { anchor: 'viewport', color: '#fff', intensity: .55, position: [1.3, 210, 35] },
  glyphs: 'https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf',
  sources: { omt: { type: 'vector', url: 'https://tiles.openfreemap.org/planet', attribution: '<a href="https://openfreemap.org" target="_blank">OpenFreeMap</a> © <a href="https://www.openmaptiles.org/" target="_blank">OpenMapTiles</a> © <a href="https://www.openstreetmap.org/copyright" target="_blank">OpenStreetMap</a>' } },
  layers: [
    { id: 'bg', type: 'background', paint: { 'background-color': PAPER } },
    { id: 'water', type: 'fill', source: 'omt', 'source-layer': 'water', paint: { 'fill-color': '#d4d4d4' } },
    { id: 'river', type: 'line', source: 'omt', 'source-layer': 'waterway', paint: { 'line-color': INK, 'line-width': ['interpolate', ['linear'], ['zoom'], 8, .5, 16, 6] } },
    { id: 'park', type: 'fill', source: 'omt', 'source-layer': 'park', minzoom: 11, paint: { 'fill-color': PAPER, 'fill-outline-color': INK } },
    { id: 'building', type: 'fill', source: 'omt', 'source-layer': 'building', minzoom: 14, paint: { 'fill-color': PAPER, 'fill-outline-color': INK } },
    { id: 'rail', type: 'line', source: 'omt', 'source-layer': 'transportation', minzoom: 9, filter: ['==', ['get', 'class'], 'rail'], paint: { 'line-color': INK, 'line-width': 1, 'line-dasharray': [3, 2] } },
    { id: 'road-minor', type: 'line', source: 'omt', 'source-layer': 'transportation', minzoom: 12, filter: ['in', ['get', 'class'], ['literal', ['minor', 'service', 'tertiary']]], layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': INK, 'line-width': roadW(.2, 5) } },
    { id: 'road-main', type: 'line', source: 'omt', 'source-layer': 'transportation', minzoom: 6, filter: ['in', ['get', 'class'], ['literal', ['primary', 'secondary', 'trunk']]], layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': INK, 'line-width': roadW(.4, 10) } },
    { id: 'road-motorway', type: 'line', source: 'omt', 'source-layer': 'transportation', minzoom: 5, filter: ['==', ['get', 'class'], 'motorway'], layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': INK, 'line-width': roadW(.6, 14) } },
    { id: 'border', type: 'line', source: 'omt', 'source-layer': 'boundary', filter: ['all', ['==', ['get', 'admin_level'], 2], ['!=', ['get', 'maritime'], 1]], paint: { 'line-color': INK, 'line-width': 1.2, 'line-dasharray': [4, 2] } },
    { id: 'building-3d', type: 'fill-extrusion', source: 'omt', 'source-layer': 'building', minzoom: 14, filter: ['!=', ['get', 'hide_3d'], true], paint: {
      'fill-extrusion-color': '#f4f4f2', 'fill-extrusion-height': ['interpolate', ['linear'], ['zoom'], 14, 0, 15, ['coalesce', ['get', 'render_height'], 10]],
      'fill-extrusion-base': ['coalesce', ['get', 'render_min_height'], 0], 'fill-extrusion-opacity': 1, 'fill-extrusion-vertical-gradient': true } },
    { id: 'street-name', type: 'symbol', source: 'omt', 'source-layer': 'transportation_name', minzoom: 14, layout: { 'symbol-placement': 'line', 'text-field': ['get', 'name'], 'text-font': ['Noto Sans Regular'], 'text-size': 11 }, paint: { 'text-color': INK, 'text-halo-color': PAPER, 'text-halo-width': 2 } },
    { id: 'place', type: 'symbol', source: 'omt', 'source-layer': 'place', filter: ['in', ['get', 'class'], ['literal', ['city', 'town', 'suburb', 'country']]], layout: { 'text-field': ['coalesce', ['get', 'name:en'], ['get', 'name']], 'text-font': ['Noto Sans Regular'], 'text-size': ['match', ['get', 'class'], 'country', 13, 'city', 13, 11], 'text-transform': ['match', ['get', 'class'], 'country', 'uppercase', 'none'], 'text-letter-spacing': ['match', ['get', 'class'], 'country', .15, 0] }, paint: { 'text-color': INK, 'text-halo-color': PAPER, 'text-halo-width': 2 } }
  ] };
let map = null, markers = {};
const loadMap = () => window.maplibregl ? Promise.resolve() : new Promise((res, rej) => {
  const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'https://cdnjs.cloudflare.com/ajax/libs/maplibre-gl/4.7.1/maplibre-gl.min.css'; document.head.appendChild(l);
  const s = document.createElement('script'); s.src = 'https://cdnjs.cloudflare.com/ajax/libs/maplibre-gl/4.7.1/maplibre-gl.min.js'; s.onload = res; s.onerror = rej; document.head.appendChild(s); });
function setShop(key, fly) {
  $$('.shops button').forEach(b => b.classList.toggle('on', b.dataset.shop === key));
  Object.entries(markers).forEach(([k, m]) => m.getElement().classList.toggle('on', k === key));
  const m = markers[key]; if (fly && m && map) map.flyTo({ center: m.getLngLat(), zoom: 15.6, pitch: 58, bearing: -18, duration: 1800, essential: true });
}
function initMap() {
  if (map) { map.remove(); map = null; } markers = {};
  loadMap().then(() => {
    const el = $('#map'); if (!el) return;
    map = new maplibregl.Map({ container: el, style: MAP_STYLE, center: [9, 49.5], zoom: 3.6, pitch: 30, attributionControl: false, dragRotate: false });
    map.addControl(new maplibregl.AttributionControl({ compact: true }));
    map.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'bottom-left');
    Object.entries(S.stockists).forEach(([k, c]) => c.shops.forEach((s, i) => {
      if (s.lat == null) return; const key = k + ':' + i;
      const pin = document.createElement('button'); pin.className = 'pin'; pin.setAttribute('aria-label', s.name); pin.innerHTML = `<span></span><em class="pin__t"><b>${esc(s.name)}</b>${esc(s.address || '').replace(/\n/g, '<br>')}</em>`;
      pin.addEventListener('click', ev => { ev.stopPropagation(); setShop(key, true); const b = $(`.shops button[data-shop="${key}"]`); b && b.scrollIntoView({ behavior: 'smooth', block: 'center' }); });
      markers[key] = new maplibregl.Marker({ element: pin }).setLngLat([s.lng, s.lat]).addTo(map);
    }));
  }).catch(() => { const el = $('#map'); if (el) el.innerHTML = '<p class="empty" style="padding:var(--g)">Map unavailable offline.</p>'; });
}

/* ---------- router ---------- */
let route = '';
// la foto del prodotto finisce dove finisce il primo blocco della colonna
document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('.pdz__more'); if (!b) return;
  const t = $('.pdz__txt'), open = t.classList.toggle('clamp'); b.textContent = open ? 'Show more' : 'Show less'; });
function fitPdz() { const t = $('.pdz--x .pdz__txt.clamp'), mb = $('.pdz__more'); if (t && mb) mb.hidden = t.scrollHeight <= t.clientHeight + 2;
  const h = $('.pdz__hero'), hd = $('.pdz__head'), f = $('.pdz__first'); if (!h || !hd || !f || $('.pdz--x')) return; f.style.minHeight = (h.offsetHeight - hd.offsetHeight) + 'px'; }
addEventListener('resize', fitPdz);
/* ABOUT, versioni del testo (nomi per richiamarle): macchina, scala, partitura, disco, eco, deriva. "Carta" = fondo carta su tutto il sito */
const ABV = [['colonna', 'Colonna'], ['macchina', 'Macchina'], ['scala', 'Scala'], ['partitura', 'Partitura'], ['disco', 'Disco'], ['eco', 'Eco'], ['deriva', 'Deriva']];
const lsg = k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, lss = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
let abv = 'colonna', cv = (document.documentElement.classList.contains('prove') && lsg('cv')) || 'fine';
function abText(typed, sign, AB = {}) {
  const words = typed.join(' ').split(/\s+/), w = x => `<span class="tc">${esc(x)}</span>`;
  let body = '';
  if (abv === 'colonna') {
    const L = ['20 Seconds', 'is a print-only magazine', 'for experimental', 'music and art.', 'It is interested', 'in bold art,', 'fearless music', 'and the real', 'people behind it.', '', 'Independence has always been', 'our means', 'and our goal.'];
    const X = [0, 2, 1, 3, 0, 2, 4, 1, 3, 0, 1, 5, 2];
    const ln = (t, x) => t ? `<span class="ab2__l" style="--x:${x}em">${[...t].map(w).join('')}</span>` : '<span class="ab2__l">&nbsp;</span>';
    const C = [...(AB.team || []).map(t => [t.role, t.name || t]), ['Based in', 'Berlin and Bologna'], ['Published', 'Twice a year, since 2019'], ['Format', 'Print only, perfect bound'], ['Distribution UK', 'Public Knowledge Books'], ['Submissions, press', 'info@20secondsmag.com'], ['Stockists', 'info@20secondsmag.com']];
    const sh = Object.values(S.stockists || {}).reduce((t, c) => t + c.shops.length, 0), M = AB._n ? ['Every issue starts', 'from a single word', 'and listens to it', 'until it becomes a book.', '', ['9 issues,', 'the 10th on its way'], [String(AB._n), 'contributors'], [String(sh), 'stockists, two cities']] : [];
    const colo = C.map(([r, n], i) => `<span class="ab2__l" style="--x:${[0, 3, 1, 4, 2, 0, 3, 1, 4, 2][i % 10]}em">${[...r].map(w).join('')}<b>${[...' ' + n].map(w).join('')}</b></span>`).join('');
    const meta = M.map((m, i) => Array.isArray(m) ? `<span class="ab2__l" style="--x:${[1, 3, 0, 2, 4][i % 5]}em">${[...m[0]].map(w).join('')}<b>${[...(m[0] ? ' ' : '') + m[1]].map(w).join('')}</b></span>` : ln(m, [2, 0, 3, 1, 0][i % 5])).join('');
    // colonna centrale sfalsata: intro, firma, colophon mezzo sotto a destra, metodo a sinistra, ringraziamento a destra
    if (AB._n) body = `<div class="ab2wrap ab2wrap--col"><div class="ab2 ab2--intro">${L.map((t, i) => ln(t, X[i])).join('')}</div><div class="abtype__sign"><span class="hand">${esc(sign)}</span></div>
      <div class="ab2 ab2--colo"><span class="ab2__l ab2__h">${[...'Colophon'].map(w).join('')}</span>${colo}</div><div class="ab2 ab2--meta">${meta}</div>
      <div class="ab2 ab2--thx"><span class="ab2__l"><b>${[...'Made possible thanks to'].map(w).join('')}</b></span></div></div><span class="abtype__caret"></span>`;
    else body = `<div class="ab2wrap"><div class="ab2">${L.map((t, i) => ln(t, X[i])).join('')}</div>
      <div class="ab2 ab2--colo">${C.map(([r, n], i) => `<span class="ab2__l" style="--x:${[0, 3, 1, 4, 2, 0, 3, 1, 4, 2][i % 10]}em">${[...r].map(w).join('')}<b>${[...' ' + n].map(w).join('')}</b></span>`).join('')}</div>${M.length ? `<div class="ab2 ab2--meta">${M.map((m, i) => Array.isArray(m) ? `<span class="ab2__l" style="--x:${[1, 3, 0, 2, 4][i % 5]}em">${[...m[0]].map(w).join('')}<b>${[...(m[0] ? ' ' : '') + m[1]].map(w).join('')}</b></span>` : ln(m, [2, 0, 3, 1, 0][i % 5])).join('')}</div>` : ''}</div><span class="abtype__caret"></span>`; }
  if (abv === 'macchina') body = `<div class="abtype__txt">${typed.map(t => `<p>${[...t].map(w).join('')}</p>`).join('')}<span class="abtype__caret"></span></div>`;
  if (abv === 'scala') body = `<div class="v-scala">${words.map((x, i) => `<span class="tc" style="--i:${(1 - i / (words.length - 1)).toFixed(3)}">${esc(x)}</span>`).join('')}</div>`;
  if (abv === 'partitura') { const c = []; let k = 0; for (let i = 0; k < words.length; i++) { const h = Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1; c.push(h < .32 ? '<span></span>' : w(words[k++])); } body = `<div class="v-part">${c.join('')}</div>`; }
  if (abv === 'disco') body = `<div class="v-disco">${typed.map((t, p) => { const ch = [...t + '   '], st = 360 / (typed[0].length + 3) * 30 / (30 - p * 7); return ch.map((x, i) => `<span class="tc" style="transform:rotate(${(i * st).toFixed(2)}deg) translateY(-${30 - p * 7}vmin)">${esc(x)}</span>`).join(''); }).join('')}</div>`;
  if (abv === 'eco') { const out = [], per = 5, reps = Math.ceil(words.length / per); for (let r = 0; r < reps; r++) words.forEach((x, i) => out.push(Math.floor(i / per) === r ? w(x) : `<i>${esc(x)}</i>`)); body = `<div class="v-eco">${out.join(' ')}</div>`; }
  if (abv === 'deriva') body = [0, 1, 2].map(k => `<div class="v-der" style="--k:${k}">${typed.map(t => `<p>${t.split(' ').map(w).join(' ')}</p>`).join('')}</div>`).join('');
  const nav = !document.documentElement.classList.contains('prove') ? '' : `<nav class="abv">${[['raggi', 'Raggi'], ['flusso', 'Flusso'], ['fine', 'Flusso fine'], ['velo', 'Velo'], ['disco', 'Disco'], ['seguito', 'Seguito']].map(([k, l]) => `<button data-cv="${k}"${k === cv ? ' class="on"' : ''}>${l}</button>`).join('')}</nav>`;
  return `${nav}<section class="abtype abtype--${abv} ${AB._cvc || ''}" id="abType"><div class="abtype__in">${body}
    ${AB._n ? '' : `<div class="abtype__sign"><span class="hand">${esc(sign)}</span></div>`}${AB._wheel || ''}</div></section>`;
}
document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('.abv button'); if (!b) return;
  if (b.dataset.cv) { cv = b.dataset.cv; lss('cv', cv); }
  const y = scrollY; render(); scrollTo(0, y); });
/* ruota dei contributors (due ruote in fila): nomi a raggio su due anelli, i nomi lunghi vanno su due righe */
function wheelS(list, T) {
  const G = 84, C = -125, two = n => { if (n.length <= 20) return [n]; const m = n.length / 2; let k = -1; [...n].forEach((c, i) => { if (c === ' ' && (k < 0 || Math.abs(i - m) < Math.abs(k - m))) k = i; }); return k < 0 ? [n] : [n.slice(0, k), n.slice(k + 1)]; };
  const ring = (L, k) => L.map((n, i) => `<span class="ring__n" data-k="${k}" data-a="${(C + G / 2 + i * (360 - G) / L.length).toFixed(3)}">${two(n).map(l => [...l].map(x => `<span class="tc">${esc(x)}</span>`).join('')).join('<br>')}</span>`).join('');
  const inn = [], out = []; list.forEach(n => (n.length <= 16 && inn.length < list.length * .4 ? inn : out).push(n));
  return `<section class="ring"><div class="ring__pin"><div class="ring__in">${T.map((t, l) => [...t].map((x, i) => `<span class="ring__n ring__ch tc" data-l="${T.length - 1 - l}" data-o="${(i - (t.length - 1) / 2).toFixed(1)}">${esc(x)}</span>`).join('')).join('')}${ring(out, 0)}${ring(inn, 1)}</div></div></section>`;
}
/* contributors: una ruota al centro (titolo in alto, nomi a raggio che si scrivono da sopra verso i due lati)
   + due archi ai lati, sinistra e destra, che continuano i nomi. Tutto sta nello schermo e la pagina si ferma finche' non e' scritto */
function wheelOne(names) {
  const R = 170, R2 = 345, GAP = 60, two = n => { if (n.length <= 20) return [n]; const m = n.length / 2; let k = -1; [...n].forEach((c, i) => { if (c === ' ' && (k < 0 || Math.abs(i - m) < Math.abs(k - m))) k = i; }); return k < 0 ? [n] : [n.slice(0, k), n.slice(k + 1)]; };
  const T = ['Contributors,', 'issues one to nine.', 'Writers, photographers,', 'translators, artists', 'and musicians.', `${names.length} names.`];
  const chs = l => [...l].map(x => `<span class="tc">${esc(x)}</span>`).join('');
  const span = (n, a, r, d, g) => `<span class="ring__n" data-a="${a.toFixed(2)}" data-r="${r}" data-d="${d}" data-g="${g}">${two(n).map(chs).join('<br>')}</span>`;
  // posti dall'alto verso il basso, alternando destra e sinistra
  const alt = c => Array.from({ length: c }, (_, i) => { const k = Math.floor(i / 2) + .5, s = i % 2 ? -1 : 1; return -90 + s * (GAP / 2 + k * (180 - GAP / 2) / Math.ceil(c / 2)); });
  const cOut = 77, inner = names.filter(n => n.length <= 12).slice(0, 34), rest = names.filter(n => !inner.includes(n));
  const out = rest.slice(0, cOut), arcs = rest.slice(cOut);
  let h = '';
  h += T.map((t, l) => [...t].map((x, i) => `<span class="ring__n ring__ch tc" data-l="${T.length - 1 - l}" data-o="${(i - (t.length - 1) / 2).toFixed(1)}">${esc(x)}</span>`).join('')).join('');
  const aOut = alt(out.length); h += out.map((n, i) => span(n, aOut[i], R, 'o', 1)).join('');
  const aIn = alt(inner.length); h += inner.map((n, i) => span(n, aIn[i], R - 14, 'i', 1)).join('');
  const half = Math.ceil(arcs.length / 2); h += arcs.map((n, i) => { const j = Math.floor(i / 2), m = i % 2 ? arcs.length - half : half, a = -48 + (j + .5) * 96 / m; return span(n, i % 2 ? 180 - a : a, R2, 'o', 2); }).join('');
  return `<section class="ring ring--one"><div class="ring__pin"><div class="ring__in" data-r1="${R}" data-r2="${R2}">${h}</div></div></section>`;
}
// scrive i caratteri delle prove: tocca solo quelli cambiati (il disco ne ha migliaia)
function xvTick(xv, xp) {
  if (xv.classList.contains('xv--disco')) return discoDraw(xv, xp);
  const xc = xv._cs || (xv._cs = [...xv.querySelectorAll('.tc')]), xn = Math.round(xp * xc.length), o = xv._n || 0;
  if (xn > o) for (let i = o; i < xn; i++) xc[i].classList.add('on'); else for (let i = xn; i < o; i++) xc[i].classList.remove('on');
  xv._n = xn;
  if (xv.classList.contains('xv--flusso') && !xv._placed && xv.offsetWidth) placeFlusso(xv);

}
// disco: i caratteri si aggiungono su un canvas fermo (solo i nuovi), la rotazione e' del canvas intero (css, leggera)
function discoDraw(xv, xp) {
  const c = xv.firstElementChild, W = xv.clientWidth, H = xv.clientHeight, R = +xv.dataset.r, dpr = Math.min(2, devicePixelRatio || 1);
  const sc = Math.min(1, (H - 20) / (2 * R + 24), W / (2 * R + 24)), D = Math.round((2 * R + 24) * sc), n = Math.round(xp * DISC.length);
  const ro = ((1 - xp) * -60).toFixed(1); if (xv._ro !== ro) { c.style.rotate = ro + 'deg'; xv._ro = ro; }
  let g = c.getContext('2d');
  if (xv._D !== D) { xv._D = D; c.width = c.height = D * dpr; c.style.width = c.style.height = D + 'px'; xv._n = 0; }
  if (n === xv._n) return;
  const set = () => { g.setTransform(dpr * sc, 0, 0, dpr * sc, D * dpr / 2, D * dpr / 2); g.font = `500 12px ${getComputedStyle(xv).fontFamily}`; g.fillStyle = getComputedStyle(xv).color; g.textAlign = 'center'; };
  let from = xv._n || 0; if (n < from) { g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, c.width, c.height); from = 0; }
  set();
  for (let i = from; i < n; i++) { const [ch, th, r] = DISC[i], a = th + Math.PI / 2, co = Math.cos(a), si = Math.sin(a);
    g.setTransform(dpr * sc * co, dpr * sc * si, -dpr * sc * si, dpr * sc * co, D * dpr / 2, D * dpr / 2); g.fillText(ch, 0, -r); }
  xv._n = n;
}
// flusso: ogni blocco prova tante posizioni e tiene quella che si sovrappone meno ai testi e ai blocchi gia' messi
function placeFlusso(xv) {
  xv._placed = 1; const box = xv.getBoundingClientRect(), stage = xv.closest('.abtype__in'), rr = [];
  const rel = r => ({ l: r.left - box.left, t: r.top - box.top, r: r.right - box.left, b: r.bottom - box.top });
  stage.querySelectorAll('.ab2__l, .abtype__sign .hand').forEach(e => { const r = rel(e.getBoundingClientRect()); if (r.r > r.l) rr.push({ ...r, w: 3 }); });
  const W = box.width, H = box.height, top = 70, bot = H - 60;
  const ov = (a, b) => Math.max(0, Math.min(a.r, b.r) - Math.max(a.l, b.l)) * Math.max(0, Math.min(a.b, b.b) - Math.max(a.t, b.t));
  [...xv.querySelectorAll('.xb')].forEach((bl, k) => { let best = null;
    for (let c = 0; c < 70; c++) { const x = 10 + hsh(k * 131 + c * 7.3) * (W - 20), y = top + hsh(k * 77 + c * 3.1 + 5) * (bot - top);
      bl.style.left = x + 'px'; bl.style.top = y + 'px';
      const sp = [...bl.children].map(e => rel(e.getBoundingClientRect())); let sc = 0;
      for (const a of sp) { if (a.l < 0 || a.r > W || a.t < top - 10 || a.b > bot + 10) sc += 4000; for (const b of rr) sc += ov(a, b) * (b.w || 1); }
      if (!best || sc < best.sc) best = { sc, x, y, sp }; if (sc === 0) break; }
    bl.style.left = best.x + 'px'; bl.style.top = best.y + 'px'; best.sp.forEach(a => rr.push(a)); });
}
/* flusso fine: blocchi per issue (I1, I2...) su una griglia di 12 colonne e righe da 17px, tre direzioni (orizzontale, verticale, -30 gradi)
   e una sola raggiera. Si scrivono uno dopo l'altro scorrendo, senza sovrapposizioni; alla fine resta il cursore */
function flussoFine(names, issOf) {
  const G = {}; names.forEach(n => { const k = (issOf(n)[0]) || 9; (G[k] = G[k] || []).push(n); });
  const B = []; Object.keys(G).sort((a, b) => a - b).forEach(k => { const L = G[k]; for (let i = 0; i < L.length; i += 7) B.push({ k, L: L.slice(i, i + 7), first: i === 0 }); });
  const big = B.findIndex((b, i) => i > 3 && b.L.length >= 7 && Math.max(...b.L.map(n => n.length)) <= 18);
  const dirs = ['v', 'h', 'h', 'd', 'v', 'h', 'v', 'h', 'h', 'd', 'v', 'h'];
  const lab = b => b.first ? `<span class="xl xl--k">${tcs('I' + b.k)}</span>` : '';
  return `<div class="xv xv--fine">${B.map((b, i) => { let d = i === big ? 'f' : dirs[i % dirs.length]; if (d !== 'f' && Math.max(...b.L.map(n => n.length)) > 22) d = 'h';
    if (d === 'f') return `<div class="xb xb--r xb--f" data-d="f">${b.first ? `<span class="xn xn--k">${tcs('I' + b.k)}</span>` : ''}${b.L.map((n, j) => `<span class="xn" style="transform:rotate(${(-150 + (j + .5) * 120 / b.L.length).toFixed(1)}deg) translate(46px,-50%)">${tcs(n)}</span>`).join('')}</div>`;
    return `<div class="xb" data-d="${d}" style="rotate:${d === 'v' ? 90 : d === 'd' ? -30 : 0}deg">${lab(b)}${b.L.map(n => `<span class="xl">${tcs(n)}</span>`).join('')}</div>`; }).join('')}<span class="abtype__caret xcar"></span></div>`;
}
// tutto in una sola schermata ferma: i blocchi si incastrano intorno ai testi; se non ci stanno, la scena intera (testi compresi) si riduce
function placeFine(xv) {
  xv._placed = 1; const inn = xv.closest('.abtype__in'); inn.style.scale = ''; inn.style.width = ''; inn.style.height = ''; inn.style.top = ''; inn.style.paddingTop = '';
  const avail = innerHeight - 56, top0 = 62, bl = [...xv.querySelectorAll('.xb')], N = bl.length, old = bl.map(e => [e.style.left, e.style.top]), fin = [];
  xv.classList.add('xv--ms');
  // la colonna dei testi (da 20 Seconds a Made possible thanks to) sta al centro dello schermo, in verticale
  const col = inn.querySelector('.ab2wrap--col'); if (col) { const r = col.getBoundingClientRect(), d = (top0 + avail) / 2 - r.height / 2 - r.top; if (d > 0) inn.style.paddingTop = (parseFloat(getComputedStyle(inn).paddingTop) + d) + 'px'; }
  let rrT = [];
  const ov = (a, b) => Math.max(0, Math.min(a.r, b.r) - Math.max(a.l, b.l)) * Math.max(0, Math.min(a.b, b.b) - Math.max(a.t, b.t));
  const pass = (Wv, sw = .25, alt = 0, spread = 0) => { xv.style.width = Wv + 'px'; const box = xv.getBoundingClientRect(), W = Wv, cw = W / 48, rh = 13, rr = [];
    const rel = r => ({ l: r.left - box.left, t: r.top - box.top, r: r.right - box.left, b: r.bottom - box.top });
    inn.querySelectorAll('.ab2__l').forEach(e => { if (!e.textContent.trim()) return; const r = rel(e.getBoundingClientRect()); rr.push({ l: r.l - 8, t: r.t - 3, r: r.r + 8, b: r.b + 3 }); });
    const sg = inn.querySelector('.abtype__sign .hand'); if (sg) { const r = rel(sg.getBoundingClientRect()); rr.push({ l: r.l - 12, t: r.t - 8, r: r.r + 20, b: r.b + 10 }); }
    rrT = rr.slice(); let bot = Math.max(0, ...rr.map(r => r.b)), bad = 0;
    const ordK = spread ? bl.map((e, k) => k).sort((a, b) => bl[b].textContent.length - bl[a].textContent.length) : bl.map((e, k) => k);
    ordK.forEach(k => { const e = bl[k]; let best = null; const side = (k + alt) % 2, ty = top0 + (k + .5) / N * (avail - top0); e.style.left = '0px'; e.style.top = '0px'; const sp0 = [...e.children].map(c => rel(c.getBoundingClientRect()));
      const bx = { l: Math.min(...sp0.map(q => q.l)), r: Math.max(...sp0.map(q => q.r)), t: Math.min(...sp0.map(q => q.t)), b: Math.max(...sp0.map(q => q.b)) };
      for (let ry = 0; ry * rh < 2000; ry++) { const y = ry * rh; if (best && !spread && (bx.b + y) * 4 > best.sc) break; if (spread && bx.b + y > avail) break; if (spread && ry % 2) continue;
        for (let cx = 0; cx <= 48; cx++) { const x = cx * cw + (e.dataset.d === 'v' ? 20 : 0);
          if (bx.l + x < 8 || bx.r + x > W - 8 || bx.t + y < top0) continue;
          const B = { l: bx.l + x - 4, r: bx.r + x + 4, t: bx.t + y - 2, b: bx.b + y + 2 }, near = rr.filter(q => ov(B, q) > 0); let sc = 0;
          if (near.length) for (const q of sp0) { const a = { l: q.l + x - 4, r: q.r + x + 4, t: q.t + y - 2, b: q.b + y + 2 }; for (const o of near) sc += ov(a, o) * 1e4; }
          if (spread) { if (sc > 0 || B.b > avail) continue; let dm = 1e9; for (const o of rr) { const dx = Math.max(0, o.l - B.r, B.l - o.r), dy = Math.max(0, o.t - B.b, B.t - o.b); const dd = dx * dx + dy * dy * 2.2; if (dd < dm) dm = dd; }
            const de = Math.min(B.l - 8, W - 8 - B.r, B.t - top0, avail - B.b) * 2.4; sc = -Math.min(Math.sqrt(dm), de + 30); }
          else sc += (bx.b + y) * 4 + (side ? (W - x) : x) * sw;
          if (!best || sc < best.sc) best = { sc, x, y, sp: sp0.map(q => ({ l: q.l + x, r: q.r + x, t: q.t + y, b: q.b + y })) }; } }
      if (!best) { best = { x: 0, y: bot, sp: sp0, sc: 1e9 }; bad = 1; } if (best.sc >= 1e4) bad = 1;
      fin[k] = [best.x, best.y, best.sp]; best.sp.forEach(a => { rr.push(a); bot = Math.max(bot, a.b); }); });
    return bot + 16 + bad * 1e5; };
  const W0 = inn.getBoundingClientRect().width; let bv = null; const t0 = performance.now();
  for (const [sw, alt, sp] of [[.25, 0], [.25, 1], [.6, 0], [.05, 0], [1.2, 1], [.6, 1]]) { const h = pass(W0, sw, alt, sp); const ok = h <= avail && fin.every(Boolean); if (!bv || (ok && !bv.ok) || (ok === bv.ok && h < bv.h && !bv.ok)) bv = { h, ok, fin: fin.slice() }; if (ok || performance.now() - t0 > 900) break; }
  xv._h = bv.h; fin.splice(0, fin.length, ...bv.fin);
  xv.style.width = W0 + 'px';
  // se avanza spazio in basso, i blocchi si allargano verso il basso (solo le posizioni): la pagina resta piena fino in fondo
  // se avanza spazio in basso, le posizioni si allargano in verticale (tutte insieme); si prova la piu' ampia che non crea sovrapposizioni
  if (bv.ok) { const H = Math.max(...fin.map(f => Math.max(...f[2].map(q => q.b)))), sMax = (avail - top0) / Math.max(1, H - top0);
    const tops = fin.map(f => Math.min(...f[2].map(q => q.t)));
    const okS = sv => { const mv = fin.map((f, k) => { const dy = (tops[k] - top0) * (sv - 1); return f[2].map(q => ({ l: q.l - 1.5, r: q.r + 1.5, t: q.t + dy - 1, b: q.b + dy + 1 })); });
      for (let k = 0; k < mv.length; k++) for (const a of mv[k]) { if (a.b > avail + 2) return false; if (rrT.some(o => ov(a, o) > 0)) return false;
        for (let j = k + 1; j < mv.length; j++) for (const c of mv[j]) if (ov(a, c) > 0) return false; } return true; };
    // rilassamento: ogni blocco si sposta nel punto libero dove ha piu' aria intorno (piu' lontano dai testi, dagli altri e dai bordi),
    // cosi' i vuoti si riempiono e la distribuzione diventa uniforme. Confronto tra rettangoli: se non si toccano, non si sovrappone niente
    const bb = fin.map(f => ({ l: Math.min(...f[2].map(q => q.l)), r: Math.max(...f[2].map(q => q.r)), t: Math.min(...f[2].map(q => q.t)), b: Math.max(...f[2].map(q => q.b)) }));
    const W = W0, cw = W / 48, dist = (a, o) => { const dx = Math.max(0, o.l - a.r, a.l - o.r), dy = Math.max(0, o.t - a.b, a.t - o.b); return Math.hypot(dx, dy * 1.4); };
    const clr = (k, a) => { let m = Math.min(a.l - 8, W - 8 - a.r, a.t - top0, avail - a.b) * 2.2;
      for (const o of rrT) { const d = dist(a, o) / .55; if (d < m) m = d; } for (let j = 0; j < bb.length; j++) if (j !== k) { const d = dist(a, bb[j]); if (d < m) m = d; } return m; };
    for (let it = 0; it < 4; it++) { const order = bb.map((_, k) => [k, clr(k, bb[k])]).sort((x, y) => x[1] - y[1]);
      for (const [k] of order) { const w = bb[k].r - bb[k].l, h = bb[k].b - bb[k].t; let best = { c: clr(k, bb[k]), dx: 0, dy: 0 };
        for (let y = top0; y + h <= avail; y += 13) for (let x = 8; x + w <= W - 8; x += cw) { const a = { l: x, r: x + w, t: y, b: y + h };
          if (rrT.some(o => ov(a, o) > 0)) continue; const c = clr(k, a); if (c > best.c + 4 && c > 0) best = { c, dx: x - bb[k].l, dy: y - bb[k].t }; }
        if (best.dx || best.dy) { fin[k][0] += best.dx; fin[k][1] += best.dy; bb[k] = { l: bb[k].l + best.dx, r: bb[k].r + best.dx, t: bb[k].t + best.dy, b: bb[k].b + best.dy }; } } } }
  fin.forEach((f, k) => { fin[k] = [f[0] + 'px', f[1] + 'px']; });
  // schermi piccoli: niente riduzione, la scena intera sale un poco tutta insieme e poi si ferma
  if (xv._h > avail) { inn.style.height = (xv._h + 56) + 'px'; inn.style.top = (avail - xv._h) + 'px'; }
  bl.forEach((e, k) => { e.style.left = old[k][0]; e.style.top = old[k][1]; }); xv.offsetWidth; xv.classList.remove('xv--ms');
  bl.forEach((e, k) => { e.style.left = fin[k][0]; e.style.top = fin[k][1]; });
}
// si scrive un blocco alla volta, solo quando e' sullo schermo; il cursore segue l'ultima lettera
(() => { const tick = () => { const xv = document.querySelector('.xv--fine');
  if (xv) { const wk = innerWidth + 'x' + innerHeight; if (!xv._w) xv._w = wk;
    if (xv._w !== wk) { xv._w = wk; xv._er = 1; xv._still = performance.now(); }
    if (xv._er && performance.now() - xv._still > 200 && !(xv._g || []).some(g => g.n)) { xv._er = 0; placeFine(xv); xv._cap = 0; }
    if (!xv._placed && xv.offsetWidth) placeFine(xv);
    const G = xv._g || (xv._g = [...xv.querySelectorAll('.xb')].map(e => ({ e, cs: [...e.querySelectorAll('.tc')], n: 0 })));
    const ab = xv.closest('.abtype').getBoundingClientRect(), q = Math.min(1, Math.max(0, -ab.top / (ab.height - innerHeight))), pr = Math.min(1, Math.max(0, (q - .34) / .6));
    const tot = G.tot || (G.tot = G.reduce((t, g) => t + g.cs.length, 0)); let want = Math.round(pr * tot);
    const now = performance.now(), dt = Math.min(1000, now - (xv._t || now)); xv._t = now;
    if (xv._er) { const cur = G.reduce((t, g) => t + g.n, 0); want = Math.max(0, cur - Math.ceil(dt * 4)); } else if (xv._cap != null) { xv._cap += Math.ceil(dt * 3); if (xv._cap >= want) xv._cap = null; else want = xv._cap; }
    for (const g of G) { const w = Math.min(g.cs.length, Math.max(0, want)); want -= g.cs.length;
      if (w > g.n) for (let i = g.n; i < w; i++) g.cs[i].classList.add('on'); else for (let i = w; i < g.n; i++) g.cs[i].classList.remove('on'); g.n = w; }
    const lg = [...G].reverse().find(g => g.n), car = xv.querySelector('.xcar'); if (lg && car && car.previousSibling !== lg.cs[lg.n - 1]) lg.cs[lg.n - 1].after(car); }
  requestAnimationFrame(tick); }; requestAnimationFrame(tick); })();
/* prove contributors (solo prove.html): flusso, velo, disco. Si scrivono dentro la scena dell'about, dopo intro e colophon */
const hsh = i => Math.abs(Math.sin(i * 12.9898 + 4.1) * 43758.5453) % 1;
const tcs = t => [...t].map(x => `<span class="tc">${esc(x)}</span>`).join('');
// flusso: blocchi di nomi che si scrivono in direzioni diverse, prima in verticale, poi in diagonale, poi a raggiera, anche sopra i testi
function flusso(names) {
  const B = [{ t: 'l', x: 3, y: 46, a: 90 }, { t: 'l', x: 95, y: 9, a: 90 }, { t: 'l', x: 60, y: 44, a: -32 }, { t: 'l', x: 9, y: 16, a: -14 },
    { t: 'f', x: 50, y: 62, a0: -170, a1: -95, r: 34 }, { t: 'l', x: 40, y: 33, a: 24 }, { t: 'c', x: 24, y: 104, r: 150, a0: -165, a1: -25 },
    { t: 'f', x: 86, y: 88, a0: 185, a1: 265, r: 28 }, { t: 'l', x: 28, y: 66, a: 0 }, { t: 'f', x: 62, y: 74, a0: -15, a1: 70, r: 30 },
    { t: 'l', x: 80, y: 60, a: 180 }, { t: 'c', x: 44, y: 46, r: 110, a0: 15, a1: 165 }];
  const per = Math.ceil(names.length / B.length) - 4;
  for (let k = 0; names.length > per * B.length; k++) B.push({ ...B[k % 12], a: (B[k % 12].a || 0) + 15, a0: (B[k % 12].a0 || 0) + 40, a1: (B[k % 12].a1 || 0) + 40 });
  return `<div class="xv xv--flusso">${B.map((b, k) => { const L = names.slice(k * per, (k + 1) * per); if (!L.length) return '';
    if (b.t === 'l') return `<div class="xb" style="left:${b.x}%;top:${b.y}%;rotate:${b.a}deg">${L.map((n, i) => `<span class="xl" style="--x:${(hsh(k * 50 + i) * 5).toFixed(1)}em">${tcs(n)}</span>`).join('')}</div>`;
    return `<div class="xb xb--r" style="left:${b.x}%;top:${b.y}%">${L.map((n, i) => { const a = b.a0 + (i + .5) * (b.a1 - b.a0) / L.length;
      return `<span class="xn" style="transform:rotate(${a.toFixed(1)}deg) translate(${(b.r + (b.t === 'f' ? hsh(k * 70 + i) * 40 : 0)).toFixed(0)}px,-50%)">${tcs(n)}</span>`; }).join('')}</div>`; }).join('')}</div>`;
}
// velo: i nomi riempiono la pagina e si sovrappongono anche ai testi, ognuno un po' piu' sbiadito del precedente
function velo(names) {
  const N = names.length;
  return `<div class="xv xv--velo">${names.map((n, i) => `<span class="xw" style="left:${(2 + hsh(i) * 80).toFixed(1)}%;top:${(9 + hsh(i + 999) * 82).toFixed(1)}%;opacity:${(1 - .86 * i / (N - 1)).toFixed(3)}">${tcs(n)}</span>`).join('')}</div>`;
}
// disco: tutti i nomi in un'unica spirale, come la stampa di un cd: dal centro verso fuori, tangente alla circonferenza
let DISC = [];
function discoNames(names) {
  const S = [...(names.join('  |  ') + '  |').toUpperCase()], adv = 7.3, gap = 14, r0 = 46; let r = r0, th = -Math.PI / 2; DISC = [];
  for (const c of S) { DISC.push([c, th, r]); const d = adv / r; th += d; r += gap * d / (2 * Math.PI); }
  return `<div class="xv xv--disco" data-r="${Math.ceil(r + 8)}"><canvas class="xcan"></canvas></div>`;
}
/* contributors dentro la scena dell'about: una ruota a destra (titolo che segue la circonferenza) e un semicerchio a sinistra,
   si scrivono insieme girando; se escono sotto lo schermo si scrivono quando la pagina riprende a scorrere */
function wheelDuo(names) {
  const two = n => { if (n.length <= 20) return [n]; const m = n.length / 2; let k = -1; [...n].forEach((c, i) => { if (c === ' ' && (k < 0 || Math.abs(i - m) < Math.abs(k - m))) k = i; }); return k < 0 ? [n] : [n.slice(0, k), n.slice(k + 1)]; };
  const chs = l => [...l].map(x => `<span class="tc">${esc(x)}</span>`).join('');
  const sp = (n, a, r, d, g) => `<span class="ring__n" data-a="${a.toFixed(2)}" data-r="${r}" data-d="${d}" data-g="${g}">${two(n).map(chs).join('<br>')}</span>`;
  const T = ['Contributors, issues one to nine:', 'writers, photographers, translators,', 'artists and musicians.'];
  const R = 150, GAP = 70, TA = -55;   // la ruota: apertura in alto a destra per il titolo
  const R2 = 230, R3 = 170;            // il semicerchio a sinistra e un terzo cerchio sotto, che si scrive quando la pagina riparte
  const short = names.filter(n => n.length <= 12), inA = short.slice(0, 26), inB = short.slice(26, 46);
  const rest = names.filter(n => !inA.includes(n) && !inB.includes(n)), oA = rest.slice(0, 62), oB = rest.slice(62, 93), oC = rest.slice(93);
  const ring = (L, from, span_) => L.map((_, i) => from + (i + .5) * span_ / L.length);
  const A1 = ring(oA, TA + GAP / 2, 360 - GAP), A2 = ring(inA, TA + GAP / 2, 360 - GAP), B1 = ring(oB, 205, 95), B2 = ring(inB, 207, 90), C1 = ring(oC, -90, 360);
  const gA = oA.map((n, i) => sp(n, A1[i], R, 'o', 1)).concat(inA.map((n, i) => sp(n, A2[i], R - 14, 'i', 1)));
  const gB = oB.map((n, i) => sp(n, B1[i], R2, 'o', 2)).concat(inB.map((n, i) => sp(n, B2[i], R2 - 14, 'i', 2)));
  const gC = oC.map((n, i) => sp(n, C1[i], R3, 'o', 3));
  const tt = T.map((t, l) => [...t].map((x, i) => `<span class="ring__n ring__ch tc" data-l="${T.length - 1 - l}" data-o="${(i - (t.length - 1) / 2).toFixed(1)}" data-ta="${TA}">${esc(x)}</span>`).join('')).join('');
  return `<div class="ring ring--stage"><div class="ring__in ring__in--a" data-r1="${R}">${tt}${gA.join('')}</div><div class="ring__in ring__in--b">${gB.join('')}</div><div class="ring__in ring__in--c">${gC.join('')}</div></div>`;
}
/* cerchio contributors: si compone con lo scroll, si scrive solo cio' che e' intero nello schermo, a fine scroll resta fermo */
(() => {
  const tick = () => { for (const ring of document.querySelectorAll('.ring')) { const box = ring.getBoundingClientRect();
      if (box.bottom > 0 && box.top < innerHeight) {
        const stage = ring.classList.contains('ring--stage'), pin = ring.firstElementChild, inn = stage ? ring.querySelector('.ring__in') : pin.firstElementChild;
        const it = ring._it || (ring._it = [...ring.querySelectorAll('.ring__n')].map(e => ({ e, a: +e.dataset.a, r: +e.dataset.r, d: e.dataset.d, g: e.dataset.g, l: e.dataset.l, o: +e.dataset.o, w: e.offsetWidth })));
        const ext = ring._ext || (ring._ext = Math.max(...it.filter(o => o.d === 'o').map(o => o.r + o.w)) + 10, ring._ext);
        const ey = ring._ey || (ring._ey = Math.max(...it.filter(o => o.d === 'o').map(o => Math.abs(Math.sin(o.a * Math.PI / 180)) * (o.r + o.w))) + 14);
        let p;
        if (stage) { const ab = ring.closest('.abtype').getBoundingClientRect(), q = Math.min(1, Math.max(0, -ab.top / ab.height)); p = Math.min(1, Math.max(0, (q - .3) / .6)); }
        else { const sc = Math.min(1, pin.clientHeight / 2 / ey, pin.clientWidth / 2 / ext); inn.style.scale = sc.toFixed(3); p = Math.min(1, Math.max(0, (innerHeight * .6 - box.top) / (box.height - innerHeight * .4) / .85)); }
        const th = (1 - p) * -90, R = +inn.dataset.r1;
        for (const o of it) { if (o.l !== undefined) { const r = R + 6 + o.l * 17, a = (o.e.dataset.ta ? +o.e.dataset.ta : -90) + o.o * 7.3 / r * 57.296;
            o.e.style.transform = `rotate(${a + (stage ? th : 0)}deg) translateX(${r}px) rotate(90deg) translateX(-50%)`; }
          else { const a = o.a + (o.g === '1' ? th : stage && o.g === '2' ? -th * .5 : stage && o.g === '3' ? th * .8 : 0); o.e.style.transform = `rotate(${a}deg) translateX(${o.d === 'i' ? o.r - o.w : o.r}px)`; } }
        const G = ring._g || (ring._g = (() => { const g = [], tl = {};
          ring.querySelectorAll('.ring__ch').forEach(c => { const l = c.dataset.l; if (!tl[l]) g.push(tl[l] = { cs: [] }); tl[l].cs.push(c); });
          const ns = [...ring.querySelectorAll('.ring__n:not(.ring__ch)')], na = ns.filter(e => e.dataset.g !== '2'), nb = ns.filter(e => e.dataset.g === '2');
          for (let i = 0; i < Math.max(na.length, nb.length); i++) [na[i], nb[i]].forEach(e => e && g.push({ el: e, cs: [...e.querySelectorAll('.tc')] }));
          g.forEach(x => x.n = 0); g.tot = g.reduce((a, x) => a + x.cs.length, 0); return g; })());
        const vis = x => { const a = (x.el || x.cs[0]).getBoundingClientRect(), b = x.el ? a : x.cs[x.cs.length - 1].getBoundingClientRect();
          return Math.min(a.top, b.top) > 60 && Math.max(a.bottom, b.bottom) < innerHeight - 52; };
        let done = G.reduce((a, x) => a + x.n, 0), want = Math.round(p * G.tot), bud = 60;
        if (done < want) { for (const x of G) { if (bud <= 0 || done >= want) break; if (x.n >= x.cs.length || !vis(x)) continue;
            while (x.n < x.cs.length && bud > 0) { x.cs[x.n++].classList.add('on'); bud--; done++; } } }
        else if (done > want) { for (let i = G.length - 1; i >= 0 && bud > 0 && done > want; i--) { const x = G[i]; while (x.n > 0 && bud > 0 && done > want) { x.cs[--x.n].classList.remove('on'); bud--; done--; } } }
      } }
    requestAnimationFrame(tick); };
  requestAnimationFrame(tick); })();
/* contributors, variante "onda": nomi in verticale centrati su una linea, come una forma d'onda */
function wave(names) {
  return `<section class="cwv" id="cwave"><div class="cwv__h">Contributors, issues one to nine. ${names.length} names, in order of appearance.</div>
    <div class="cwv__b" style="--h:${Math.max(...names.map(n => n.length))}">${(() => { const t = n => [...n].map(x => `<span class="tc">${esc(x)}</span>`).join(''), o = [];
      for (let i = 0; i < names.length; i += 2) o.push(`<span class="cwv__c"><span class="cwv__u">${t(names[i])}</span><span class="cwv__d">${names[i + 1] ? t(names[i + 1]) : ''}</span></span>`); return o.join(''); })()}</div></section>`;
}
/* contributors, variante "seguito": i nomi continuano il testo di intro e colophon, stesso carattere, battuti a macchina, righe che si sovrappongono un po' */
function seguito(names) {
  const rn = i => { const x = Math.sin(i * 51.31) * 43758.5453; return x - Math.floor(x); }, t = n => [...n].map(x => `<span class="tc">${esc(x)}</span>`).join(''), L = ['Contributors, issues one to nine,', `${names.length} names in order of appearance.`, ''];
  for (let i = 0, k = 0; i < names.length; k++) { const n = 2 + Math.floor(rn(k) * 4); L.push(names.slice(i, i + n).join('   ')); i += n; }
  return `<section class="cseg" id="cseg"><div class="ab2 cwv__b">${L.map((l, k) => l ? `<span class="ab2__l" style="--x:${(rn(k + 9) * 34).toFixed(1)}em;margin-top:${k > 2 ? (-rn(k + 4) * .8).toFixed(2) : 0}em;translate:${((rn(k + 2) - .5) * 6).toFixed(1)}px 0">${t(l)}</span>` : '<span class="ab2__l">&nbsp;</span>').join('')}</div></section>`;
}
/* contributors, variante "crollo": colonne di nomi con i numeri (I1, I2...), scorrendo le lettere si staccano e colano a fili */
function crollo(names, issOf) {
  return `<section class="crollo" id="crollo"><div class="crollo__in"><div class="crollo__h">Contributors, issues one to nine</div><div class="crollo__cols">${names.map(n => `<div class="cr__r"><span class="cr__n">${[...n].map(x => `<span class="cf">${esc(x)}</span>`).join('')}</span><span class="cr__i">${(() => { const a = issOf(n), o = []; for (let i = 0; i < a.length; i++) { let j = i; while (a[j + 1] === a[j] + 1) j++; o.push(j > i + 1 ? `I${a[i]}-${a[j]}` : j > i ? `I${a[i]} I${a[j]}` : `I${a[i]}`); i = j; } return o.join(' '); })()}</span></div>`).join('')}</div></div></section>`;
}
(() => { const rn = i => { const x = Math.sin(i * 12.9898) * 43758.5453; return x - Math.floor(x); }; let lw = -1, lc = -1;
  const tick = () => {
    const wv = document.getElementById('cwave') || document.getElementById('cseg');
    if (wv) { const b = wv.getBoundingClientRect(), bb = wv.querySelector('.cwv__b').getBoundingClientRect(), p = Math.min(1, Math.max(0, (innerHeight * .92 - bb.top) / bb.height));
      if (p !== lw) { lw = p; const cs = wv._cs || (wv._cs = wv.querySelectorAll('.tc')), m = Math.round(p * cs.length); let n = wv._n || 0;
        while (n < m) cs[n++].classList.add('on'); while (n > m) cs[--n].classList.remove('on'); wv._n = n; } }
    const cr = document.getElementById('crollo');
    if (cr) { const b = cr.getBoundingClientRect(), p = Math.min(1, Math.max(0, -b.top / (b.height - innerHeight)));
      if (p !== lc) { lc = p;
        const it = cr._it || (cr._it = [...cr.querySelectorAll('.cr__n')].flatMap((nm, k) => { const s0 = .03 + rn(k) * .5, A = 10 + rn(k + 5) * 40, ph = rn(k + 2) * 6.28, dy = 500 + rn(k + 3) * 700, L = nm.children.length;
          return [...nm.children].map((e, j) => ({ e, s: s0 + (L - j) * .012, A, ph, dy })); }));
        for (const o of it) { const q = Math.min(1, Math.max(0, (p - o.s) / .4));
          o.e.style.transform = q ? `translate(${(o.A * Math.sin(q * 4 + o.ph) - o.A * Math.sin(o.ph)).toFixed(1)}px,${(o.dy * q * q).toFixed(1)}px)` : ''; } } }
    requestAnimationFrame(tick); };
  requestAnimationFrame(tick); })();
function render() {
  const [r = '', a] = location.hash.replace(/^#\/?/, '').split('/');
  // tra un episodio e l'altro della radio: cambia solo il dettaglio, la pagina resta ferma
  if (r === 'radio' && route === 'radio' && $('.rdetail')) {
    const tmp = document.createElement('div'); tmp.innerHTML = V.radio(a);
    $('.rdetail').replaceWith($('.rdetail', tmp));
    $$('.rcard').forEach(c => c.classList.toggle('on', c.getAttribute('href') === $('.rcard.on', tmp)?.getAttribute('href')));
    $$('.ttable .tr').forEach((el, i) => { el.style.transitionDelay = (i % 13) * 70 + 'ms'; trIO.observe(el); });
    setEpisode(+a || R[0].n); return; }
  route = r;
  app.innerHTML = (V[r] || V.home)(a);
  app.classList.remove('page-in'); void app.offsetWidth; app.classList.add('page-in');
  $$('.nav ul .nav__a, .tools a.nav__a').forEach(n => n.classList.toggle('on', n.getAttribute('href') === '#/' + r));
  if (r === 'stockist') initMap(); else if (map) { map.remove(); map = null; }
  scrollTo(0, 0); onScroll();
  $$('.ttable .tr').forEach((el, i) => { el.style.transitionDelay = (i % 13) * 70 + 'ms'; trIO.observe(el); });
  colMan = 0;   fitPdz(); document.fonts.ready.then(fitPdz);
  if (r === 'radio') setEpisode(+a || R[0].n);
  document.title = '20 Seconds' + (r ? ' ' + ({ archive: 'Magazines', store: 'Store' }[r] || r[0].toUpperCase() + r.slice(1)) : '');
}
addEventListener('hashchange', render);

/* nav: trasparente sulla home, nero su radio/label, si nasconde scendendo */
let last = 0;
// tracklist: le righe compaiono una alla volta quando entrano nello schermo
const trIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); trIO.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
// rotella sopra la colonna dettagli: muove solo la colonna
let colMan = 0;
addEventListener('wheel', e => { const pr = e.target.closest && e.target.closest('.pdz__r'); if (!pr || pr.closest('.pdz--x')) return; e.preventDefault(); colMan += e.deltaY; onScroll(); }, { passive: false });
// merch: filtri per categoria
document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-mk]'); if (!b) return;
  const k = b.dataset.mk; $$('[data-mk]').forEach(x => x.classList.toggle('on', x === b));
  $$('.mgrid > *').forEach(t => t.classList.toggle('mhide', k !== 'all' && t.dataset.k !== k)); });
// merch: in hover le foto ambientate cambiano a scatti
let hovT = null;
document.addEventListener('mouseover', e => { const t = e.target.closest && e.target.closest('.mtile'); if (!t || t.classList.contains('hov')) return;
  $$('.mtile.hov').forEach(x => x.classList.remove('hov')); clearInterval(hovT);
  const L = t.dataset.hov.split('|'), im = $('.mtile__hov', t); let k = 0; im.src = L[0]; t.classList.add('hov');
  hovT = setInterval(() => { k = (k + 1) % L.length; im.src = L[k]; }, 420);
  const out = ev => { if (t.contains(ev.relatedTarget)) return; t.classList.remove('hov'); clearInterval(hovT); t.removeEventListener('mouseout', out); };
  t.addEventListener('mouseout', out); });
// movimento morbido: la fila insegue la posizione con un'inerzia leggera
function pmoreLoop(hs) { hs._cur = hs._cur || 0;
  const step = () => { const d = (hs._tgt || 0) + (hs._man || 0) - hs._cur; hs._cur += d * .06;
    const n = +hs.dataset.n, kids = hs.children, setW = n && kids[n] ? kids[n].offsetLeft - kids[0].offsetLeft : 1;
    const x = ((hs._cur % setW) + setW) % setW - setW; hs.style.transform = `translate3d(${x.toFixed(2)}px,0,0)`;
    hs._raf = Math.abs(d) > .3 && hs.isConnected ? requestAnimationFrame(step) : 0; };
  hs._raf = requestAnimationFrame(step); }
// trackpad o rotella orizzontale sopra la fila: la fa girare (all'infinito)
addEventListener('wheel', e => { const w = e.target.closest && e.target.closest('.pmore .hscroll'); if (!w || Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
  e.preventDefault(); const hs = w.firstElementChild; hs._man = (hs._man || 0) - e.deltaX; if (!hs._raf) pmoreLoop(hs); }, { passive: false });
function onScroll() {
  const y = scrollY, nav = $('#nav'), dark = route === 'radio' || route === 'label';
  const st = $('.stack');
  const px = $('.pdz');
  // colonna dettagli: scorre più lenta delle foto e si ferma quando arriva in fondo; titolo fermo in alto
  const pr = $('.pdz__r'), pi = $('.pdz__in');
  if (pr && pi) { const max = Math.max(0, pi.scrollHeight - pr.clientHeight); colMan = Math.min(max - y * .2, Math.max(-y * .2, colMan));
    pi.style.setProperty('--py', (-Math.min(max, Math.max(0, y * .2 + colMan))).toFixed(1) + 'px'); }

  nav.classList.toggle('clear', (!route && !!st && y < st.offsetTop + st.offsetHeight - 64));
  // A24: la schermata coperta sale piano e si scurisce
  // archivio: scorrendo in verticale le copertine scivolano un po' in orizzontale
  // in fondo al prodotto: parte solo quando la fila è ben dentro lo schermo e finisce a fine pagina
  // in fondo al prodotto: parte piano e poi accelera fino a fine pagina (non scorre tutto, si continua a mano)
  $$('.pmore .hscroll__track').forEach(hs => { const w = hs.parentElement, r = w.getBoundingClientRect(), maxY = document.documentElement.scrollHeight - innerHeight;
    const a = Math.max(0, innerHeight - r.top); hs._tgt = -(a * a) / (innerHeight * 1.6); if (!hs._raf) pmoreLoop(hs); });
  $$('.hscroll__track').forEach(hs => { if (hs.closest('.pmore')) return; const r = hs.parentElement.getBoundingClientRect(), p = Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight + r.height)));
    hs.style.transform = `translateX(${(-p * Math.max(0, hs.scrollWidth - hs.parentElement.clientWidth) * .45).toFixed(1)}px)`; });
  // schermate che entrano da destra e si sovrappongono (--q entrata, --p uscita)
  // pellicola: il rullino resta fermo e poi scatta al fotogramma dopo
  if (st && st.matches('.stack--f')) { const n = $$('.slide', st).length - 1, raw = Math.min(n, Math.max(0, (y - st.offsetTop) / innerHeight)),
    seg = Math.min(n - 1, Math.floor(raw)), fr = Math.min(1, Math.max(0, (raw - seg - .3) / .4)), f = raw >= n ? n : seg + fr * fr * (3 - 2 * fr);
    st.style.setProperty('--f', f.toFixed(4)); }
  if (st && st.matches('.stack--h,.stack--p')) $$('.slide', st).forEach((sl, i) => { const k = v => Math.min(1, Math.max(0, v));
    const q = i ? k((y - st.offsetTop - (i - 1) * innerHeight) / innerHeight) : 1, p = k((y - st.offsetTop - i * innerHeight) / innerHeight);
    sl.style.setProperty('--q', q.toFixed(3)); sl.style.setProperty('--p', p.toFixed(3)); });
  nav.classList.toggle('dark', dark);
  nav.classList.remove('hide');
  last = y;
  const at = $('#abType');
  const dk = $('#cdisc'); if (dk) { const b = dk.getBoundingClientRect(); xvTick(dk.querySelector('.xv'), Math.min(1, Math.max(0, (innerHeight * .7 - b.top) / (b.height - innerHeight * .3) / .9))); }
  if (at) { const r = at.getBoundingClientRect(), p = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
    const cs = at._cs || (at._cs = $$('.ab2wrap .tc, .abtype__txt .tc, .v-scala .tc, .v-part .tc, .v-disco .tc, .v-eco .tc, .v-der .tc', at)), n = Math.round(Math.min(1, p / (at.querySelector('.ring, .xv') ? .3 : .82)) * cs.length);
    if (at._n !== n) { cs.forEach((c, i) => c.classList.toggle('on', i < n)); at._n = n;
      const last = cs[Math.max(0, n - 1)], car = $('.abtype__caret', at); if (last && car) last.after(car); }
    const xv = at.querySelector('.xv'); if (xv) xvTick(xv, Math.min(1, Math.max(0, (p - .36) / .58)));
    at.style.setProperty('--p', p.toFixed(3)); at.style.setProperty('--sig', (at.querySelector('.ring, .xv') ? Math.min(1, Math.max(0, (p - .3) / .07)) : Math.min(1, Math.max(0, (p - .84) / .14))).toFixed(3)); }
}
let tick = 0;
addEventListener('scroll', () => { if (!tick) tick = requestAnimationFrame(() => { tick = 0; onScroll(); }); }, { passive: true });

/* ---------- carrello ---------- */
let cart = []; try { cart = JSON.parse(localStorage.getItem('20s-v3-cart') || '[]').filter(i => P(i.id)); } catch (e) {}
const save = () => { try { localStorage.setItem('20s-v3-cart', JSON.stringify(cart)); } catch (e) {} renderCart(); };
function renderCart() {
  $('#cartN').textContent = cart.reduce((s, i) => s + i.q, 0);
  $('#cartBody').innerHTML = cart.length ? cart.map(i => { const p = P(i.id); return `<div class="ci"><div class="cov__img${p.back ? ' has-back' : ''}">${cover(p)}${p.back ? `<img class="cov__back" src="${esc(p.back)}" alt="" loading="lazy">` : ''}</div>
    <div>${esc(title(p))}<div class="qty mono" style="margin-top:8px"><button data-cq="${p.id}:-1">−</button>${i.q}<button data-cq="${p.id}:1">+</button></div></div><span>${money(p.price * i.q)}</span></div>`; }).join('') : '<p class="empty">empty ;(</p>';
  const tot = cart.reduce((s, i) => s + P(i.id).price * i.q, 0);
  $('#cartFoot').innerHTML = `<div style="display:flex;justify-content:space-between"><span class="cap">Subtotal</span><span>${money(tot)}</span></div>
    <a class="fill" href="${cart.length ? 'mailto:' + S.config.email + '?subject=20%20Seconds%20order' : '#/store'}" ${cart.length ? '' : 'data-close'}><span>${cart.length ? 'Checkout' : 'Shop'}</span><span>→</span></a>`;
}
const open = id => { closeAll(); $(id).hidden = false; if (id === '#cart') { renderCart(); $('#scrim').hidden = false; } else { $('#q').focus(); search(''); } };
function closeAll() { ['#cart', '#scrim', '#search'].forEach(s => $(s).hidden = true); }

function search(q) {
  q = q.trim().toLowerCase(); const hit = s => String(s || '').toLowerCase().includes(q);
  if (!q) { $('#qRes').innerHTML = '<p class="cap mute">Try: archive, silence, berlin, vinyl, Melfi</p>'; return; }
  const row = (h, a, b, c) => `<a href="${h}" data-close><span class="mono">${a}</span><span>${esc(b)}</span><span class="mute">${esc(c)}</span><span>→</span></a>`;
  const out = [
    ...S.products.filter(p => hit(title(p)) || hit((p.desc || []).join(' ')) || hit(JSON.stringify(p.featuring || ''))).map(p => row('#/product/' + p.id, esc(code(p)), title(p), p.type)),
    ...events.filter(e => hit(e.title) || hit(e.cityLabel) || hit(e.venue)).map(e => row('#/event/' + e.id, fdate(e.date), e.title, e.cityLabel)),
    ...R.filter(e => hit(e.h) || hit(e.f) || hit((e.t || []).join(' '))).map(e => row('#/radio/' + e.n, 'EP' + e.n, e.h, e.f))];
  $('#qRes').innerHTML = out.length ? `<div class="rows">${out.join('')}</div>` : '<p class="empty">nothing ;(</p>';
}
$('#q').addEventListener('input', e => search(e.target.value));
$('#ftSearch').addEventListener('submit', e => { e.preventDefault(); const v = $('#ftQ').value; open('#search'); $('#q').value = v; search(v); });

/* ---------- interazioni ---------- */
document.addEventListener('click', ev => {
  const t = ev.target.closest('[data-close],[data-add],[data-q],[data-qs],[data-cq],[data-tab],[data-shop],#searchBtn,#cartBtn'); if (!t) return;
  const d = t.dataset;
  if (t.id === 'searchBtn') return open('#search');
  if (t.id === 'cartBtn') return open('#cart');
  if ('close' in d) return closeAll();
  if (d.qs) { $('#qn').textContent = d.qs; $$('[data-qs]').forEach(b => b.classList.toggle('on', b === t)); return; }
  if (d.q) { const n = $('#qn'); n.textContent = Math.max(1, +n.textContent + +d.q); return; }
  if (d.add) { const q = +($('#qn') || {}).textContent || 1, it = cart.find(i => i.id === d.add); it ? it.q += q : cart.push({ id: d.add, q }); save(); return open('#cart'); }
  if (d.cq) { const [id, k] = d.cq.split(':'), it = cart.find(i => i.id === id); it.q += +k; if (it.q < 1) cart = cart.filter(i => i !== it); return save(); }
  if (d.tab) { app.innerHTML = V.store(d.tab); inkAll(); return; }
  if (d.shop) return setShop(d.shop, true);
});
document.addEventListener('keydown', e => e.key === 'Escape' && closeAll());
// store: il prodotto grande a sinistra segue il mouse
document.addEventListener('mouseover', ev => { const c = ev.target.closest('.card[data-big]'); if (!c) return; const s = c.closest('.split'); if (!s) return;
  const im = $('[data-bigimg]', s); if (im && c.dataset.big && im.getAttribute('src') !== c.dataset.big) im.src = c.dataset.big; $('[data-bigcap]', s).textContent = c.dataset.cap; });
// eventi: l'immagine segue il cursore
document.addEventListener('mousemove', ev => { const r = ev.target.closest('.erow'); if (!r) return; const pk = $('.peek', r); if (pk) { pk.style.left = ev.clientX + 24 + 'px'; pk.style.top = ev.clientY - 90 + 'px'; } });

const inkAll = () => {};
setInterval(() => { const f = $$('.hero__frames img'); if (!f.length) return; const i = f.findIndex(x => x.classList.contains('on')); f[i].classList.remove('on'); f[(i + 1) % f.length].classList.add('on'); }, 110);
// apertura: ogni schermata dura 20 secondi, poi entra la successiva da destra
const SLIDE_MS = 20000; let slideI = 0, slideT0 = performance.now();
const showSlide = i => { const sl = $$('.stack--t .slide'); if (!sl.length) return; slideI = (i + sl.length) % sl.length; slideT0 = performance.now();
  sl.forEach((s, j) => { s.classList.toggle('on', j === slideI); s.classList.toggle('past', j < slideI); }); };
setInterval(() => { const st = $('.stack--t'); if (!st) return;
  if (!$('.slide.on', st)) showSlide(0);
  const t = performance.now() - slideT0; if (t >= SLIDE_MS) return showSlide(slideI + 1);
  $('.timer__n', st).textContent = '00:' + String(Math.ceil((SLIDE_MS - t) / 1000)).padStart(2, '0');
  $$('.timer__b', st).forEach((b, j) => b.style.setProperty('--t', j < slideI ? 1 : j === slideI ? (t / SLIDE_MS).toFixed(4) : 0)); }, 100);
document.addEventListener('click', e => { const b = e.target.closest('.timer__b'); if (b) { e.preventDefault(); showSlide(+b.dataset.slide); } });
// barra radio fissa in basso, come il menu ma sotto
(() => { const e = R[0], bar = document.createElement('div'); bar.className = 'rbar'; bar.id = 'rbar';
  bar.innerHTML = `<div class="wave" data-wave><button class="rbar__ep" data-play title="Play / pause">Ep.${e.n}</button>
    <div class="wave__bars">${waveDense(e.n)}<div class="wave__on">${waveDense(e.n)}</div><i class="wave__line"></i></div></div>
    <button class="rbar__x" aria-label="Close radio" title="Close"><svg viewBox="0 0 16 16" width="16" height="16"><path d="M2 2L14 14M14 2L2 14" stroke="currentColor" stroke-width="1.6" fill="none"/></svg></button>`;
  document.body.append(bar);
  if (sessionStorage.getItem('rbarClosed')) { bar.classList.add('closed'); document.body.classList.add('rbar-closed'); }
  bar.querySelector('.rbar__x').addEventListener('click', ev => { ev.stopPropagation(); bar.classList.add('closed'); document.body.classList.add('rbar-closed');
    sessionStorage.setItem('rbarClosed', '1'); RP.asked = true; if (RP.w) RP.w.pause(); }); })();
// radio in sottofondo: lettore SoundCloud nascosto, parte al primo clic o tasto sul sito
const RP = { w: null, pos: 0, dur: 1, paused: true, asked: false };
(() => { const f = document.createElement('iframe'); f.id = 'radioFrame'; f.allow = 'autoplay'; f.title = 'Radio';
  f.style.cssText = 'position:fixed;width:1px;height:1px;left:-10px;bottom:0;border:0;opacity:0;pointer-events:none';
  f.src = 'https://w.soundcloud.com/player/?url=' + encodeURIComponent('https://soundcloud.com/20-seconds/' + R[0].u) + '&auto_play=false&visual=false';
  document.body.append(f);
  const sc = document.createElement('script'); sc.src = 'https://w.soundcloud.com/player/api.js';
  sc.onload = () => { RP.w = window.SC.Widget(f); RP.w.bind(window.SC.Widget.Events.READY, () => { RP.w.getDuration(d => RP.dur = d || 1); if (RP.asked) RP.w.play(); }); };
  document.head.append(sc); })();
let curEp = R[0].n, wantPlay = false;
// clic su un episodio della lista: riapre la barra e fa partire quell'episodio
document.addEventListener('click', e => { const c = e.target.closest('.rcard'); if (!c) return;
  const bar = $('#rbar'); bar.classList.remove('closed'); document.body.classList.remove('rbar-closed'); sessionStorage.removeItem('rbarClosed');
  wantPlay = true; if (+c.getAttribute('href').split('/').pop() === curEp) radioPlay(); });
function setEpisode(n) { const e = R.find(x => x.n === n) || R[0]; if (e.n === curEp) return; curEp = e.n;
  const b = $('#rbar'); if (b) { $('.rbar__ep', b).textContent = 'Ep.' + e.n; $$('.wave__bars svg', b).forEach(sv => sv.outerHTML = waveDense(e.n)); }
  if (!RP.w) return; RP.w.isPaused(p => { const go = !p || wantPlay; wantPlay = false; RP.w.load('https://soundcloud.com/20-seconds/' + e.u, { auto_play: go, visual: false });
    RP.w.bind(window.SC.Widget.Events.READY, () => { RP.w.getDuration(d => RP.dur = d || 1); if (go) radioPlay(); }); }); }
const radioPlay = () => { RP.asked = true; if (RP.w) RP.w.play(); };
// TEMPORANEO: la radio non parte da sola al primo clic (silenziata durante i lavori). Rimettere true per riattivarla
const RADIO_AUTOSTART = false;
const startOnce = e => { if (!RADIO_AUTOSTART || e.target.closest('[data-play],[data-wave],.rbar__x') || sessionStorage.getItem('rbarClosed')) return; radioPlay(); removeEventListener('pointerdown', startOnce); removeEventListener('keydown', startOnce); };
addEventListener('pointerdown', startOnce); addEventListener('keydown', startOnce);
document.addEventListener('click', e => { const w = e.target.closest('[data-wave]'); if (!w || e.target.closest('a')) return; e.preventDefault(); e.stopPropagation();
  if (!RP.w) return radioPlay();
  if (e.target.closest('[data-play]')) return RP.w.isPaused(p => p ? radioPlay() : RP.w.pause());
  const r = $('.wave__bars', w).getBoundingClientRect(), k = (e.clientX - r.left) / r.width; if (k >= 0 && k <= 1) { RP.w.seekTo(k * RP.dur); radioPlay(); } }, true);
const mmss = ms => { const t = Math.floor(ms / 1000); return String(Math.floor(t / 60)).padStart(2, '0') + ':' + String(t % 60).padStart(2, '0'); };
setInterval(() => { if (!RP.w) return; RP.w.getPosition(p => RP.pos = p); RP.w.isPaused(p => RP.paused = p);
  $$('.rcard').forEach(c => c.classList.toggle('play', !RP.paused && c.getAttribute('href') === '#/radio/' + curEp));
  $$('[data-wave]').forEach(w => { w.style.setProperty('--w', (100 * RP.pos / RP.dur).toFixed(2) + '%'); w.classList.toggle('playing', !RP.paused);
    const t = $('.wave__t', w), b = $('.wave__btn', w); if (t) t.textContent = mmss(RP.pos) + ' / ' + mmss(RP.dur); if (b) b.textContent = RP.paused ? 'Play' : 'Pause'; }); }, 250);

/* ===== VERSIONE ALTERNATIVA "ISSUE 6": stile brutale del numero 20(para)seconds ===== */
document.body.classList.add('i6');
const FGL = '<span class="fg fg--in">Famous Grapes</span>';
const st = (txt, k) => `<span class="i6st" style="--k:${k}">${txt}</span>`;
V.home = () => {
  const ep = R[0], ev = events.find(e => e.id === `issue-${latest.issue}-launch-bologna`) || events[0];
  const pics = [...Array.from({ length: 17 }, (_, i) => `assets/img/frames9/${String(i).padStart(2, '0')}.jpg`), ...eventPics.slice(0, 8)];
  const roll = pics.map(f => `<img src="${esc(f)}" alt="" loading="lazy">`).join('');
  const rows = [
    ['Issue', `20 Seconds Issue ${latest.issue},`, title(latest) || 'out now', `#/product/${latest.id}`],
    ['Launch', `${ev.title},`, `${ev.cityLabel || ''}`, `#/event/${ev.id}`],
    ['Radio', `Episode ${ep.n},`, `hosted by ${ep.h || '20 Seconds'}`, `#/radio/${ep.n}`],
    ['Store', 'Magazines, T-shirts, Hoodies,', 'caps, tote bags and scarves', '#/store'],
    ['Label', '__FG__', 'records and tapes', '#/label'],
    ['Events', `${events.length} events,`, 'Berlin, Bologna and elsewhere', '#/events'],
    ['About', '20 Seconds,', 'a print-only magazine since 2019', '#/about'],
    ['Stockist', '45 shops,', 'two cities', '#/stockist']];
  return `<section class="i6cov">
    <div class="i6run" style="left:18%"><b>20 Seconds</b><span>Issue ${latest.issue}</span></div>
    <div class="i6run" style="left:68%"><b>${esc(title(latest) || 'New issue')}</b><span>Issue ${latest.issue}</span></div>
    <div class="i6cov__roll"><div class="i6cov__track">${roll}${roll}</div></div>
    <div class="i6band"><span>20 Seconds<br>Magazine</span><b>Index</b><span>${new Date().getFullYear()}</span><span>Issue ${latest.issue}_</span></div>
    <div class="i6cov__mid"><h1 class="i6cov__logo i6ol">${L20S}</h1>
      <p class="i6ub i6cov__sub">Magazine for experimental music<br>and art</p>
      <a class="i6cov__code" href="#/product/${latest.id}">Issue ${latest.issue} → get it_</a></div>
    <a class="i6cov__ean" href="#/product/${latest.id}">${i6ean()}</a>
    <div class="i6vert" style="left:calc(50% - 6px);top:120px">20 Seconds</div>
    <div class="i6vert" style="left:calc(50% - 6px);bottom:70px">Issue ${latest.issue}</div>
  </section>
  <section class="i6idx"><span class="i6lab">Index<br>(in order of<br>appearance)</span>
    ${rows.map((r, k) => `<a class="i6idx__r" href="${r[3]}" style="--k:${k}"><small>${String(k + 1).padStart(2, '0')}_ ${r[0]}</small><b>${r[1] === '__FG__' ? FGL + ',' : esc(r[1])}</b> <i>${esc(r[2])}</i></a>`).join('')}
  </section>
  <section class="mod home-archive"><div class="i6band i6band--s"><span>Archive</span><b>Magazines</b><span>2019</span><span>${issues.length} issues</span></div>
    <div class="hscroll"><div class="hscroll__track">${issues.map(cov).join('')}</div></div></section>`;
};
V.product = id => {
  const p = P(id); if (!p) return V.home();
  const mag = p.type === 'magazines';
  const tr = g => /assets\/img\/official\//.test(g) ? g.replace('assets/img/official/', 'assets/img/official-trim/').replace(/\.(png|webp|jpeg)$/i, '.jpg') : g;
  const img = mag ? pimg(p) : tr(pimg(p) || '');
  const pics = [...new Set([img, ...(p.gallery || []).map(tr), ...(DETAILS[p.id] || [])].filter(Boolean))];
  const bgp = pics.length ? pics : issues.map(pimg).filter(Boolean), bg = bgp.length ? Array.from({ length: 6 }, (_, k) => bgp[(k + 1) % bgp.length]) : [];
  const buy = p.price != null, feat = (p.featuring || []).map(f => Array.isArray(f) ? f : [f, '']).filter(f => f[0]);
  const name = mag ? `20 Seconds Issue ${p.issue}` : (p.title || p.name || pname(p));
  const code = mag ? `20S_${String(p.issue).padStart(2, '0')}` : p.type === 'vinyl' ? `FG_${(p.label || '').replace(/\D/g, '') || '00'}` : `M_${String(MERCH.findIndex(m => m.id === p.id) + 1).padStart(2, '0')}`;
  const cols = [['ID', code], ['Titel', `<b>${esc(name)}${mag && title(p) ? ` - ${esc(title(p))}` : ''}</b>`], ['Ort', 'Berlin'], ['Jahr', esc(when(p) || '')],
    ['Format', esc((p.specs || [])[0] || (mag ? 'Print' : p.type === 'vinyl' ? 'Vinyl' : 'Merch'))], ['Preis', buy ? money(p.price) : 'Soon'], ['Bild', img ? `<img src="${esc(img)}" alt="">` : '']];
  return `<section class="i6pd">
    <div class="i6band i6band--fix"><span>${esc(pname(p))}</span><b>${esc(title(p) || name)}</b><span>${esc(when(p) || '')}</span><span>${buy ? money(p.price) : 'Soon'}</span></div>
    <div class="i6pd__bg">${bg.map(g => `<img src="${esc(g)}" alt="">`).join('')}</div>
    <div class="i6pd__gal">${pics.slice(0, 13).map(g => `<img src="${esc(g)}" alt="" loading="lazy">`).join('')}</div>
    <div class="i6run" style="left:22%"><b>${p.type === 'magazines' ? 'Magazines' : p.type === 'vinyl' ? FGL : 'Merch'}</b><span>Store</span></div>
    <div class="i6pd__box">
      <table class="i6tab"><tr>${cols.map(c => `<th>${c[0]}</th>`).join('')}</tr><tr>${cols.map(c => `<td>${c[1]}</td>`).join('')}</tr></table>
      <div class="i6pd__txt">${(p.desc || []).slice(0, mag ? 2 : 9).map((t, k) => `<p style="--k:${k}">${esc(t)}</p>`).join('')}</div>
      ${feat.length ? `<div class="i6pd__feat"><span class="i6lab">Featuring</span>${feat.map((f, k) => `<span class="i6st" style="--k:${k % 6}"><b>${esc(f[0])}</b>${f[1] ? `, <i>${esc(f[1])}</i>` : ''}</span>`).join('')}</div>` : ''}
      <button class="i6pd__add" ${buy ? `data-add="${p.id}"` : 'disabled'}>${buy ? (p.status === 'preorder' ? 'Preorder_' : 'Add to cart_') : 'Available soon_'}</button>
    </div>
  </section>${more(p)}`;
};

// puntini: si leggono dalla griglia vera della pagina (store, copertine...), altrimenti 4 colonne sui margini del sito
const i6grid = () => { const box = document.querySelector('.i6dots'); if (!box) return;
  const W = document.documentElement.clientWidth, gEl = [...document.querySelectorAll('#app .mgrid, #app .shopgrid, #app .covers, #app .grid')].find(e => e.offsetParent && getComputedStyle(e).display === 'grid');
  let xs = [];
  if (gEl) { const it = [...gEl.children].filter(e => e.offsetParent).map(e => e.getBoundingClientRect()).filter(r => r.width), t0 = Math.min(...it.map(r => r.top));
    const row = it.filter(r => Math.abs(r.top - t0) < 4).sort((a, b) => a.left - b.left);
    // la prima riga puo' avere pezzi larghi: le colonne vere si leggono dalla misura minima
    const cw = Math.min(...row.map(r => r.width)), gap = row.length > 1 ? row[1].left - row[0].right : 0, n = Math.round((row[row.length - 1].right - row[0].left + gap) / (cw + gap));
    xs.push(row[0].left); for (let k = 1; k < n; k++) xs.push(row[0].left + k * (cw + gap) - gap / 2); xs.push(row[0].left + n * (cw + gap) - gap); }
  else { const g = parseFloat(getComputedStyle(document.querySelector('#app .mod') || document.body).paddingLeft) || 24, cw = (W - 2 * g - 72) / 4; xs = [g, g + cw + 12, g + 2 * cw + 36, g + 3 * cw + 60, W - g]; }
  box.querySelectorAll('i').forEach(e => e.remove());
  const dot = (x, y) => { const i = document.createElement('i'); i.style.cssText = `left:${x - 2}px;top:${y};right:auto;bottom:auto`; box.prepend(i); };
  xs.forEach(x => dot(x, '50%')); dot(xs[0], '40px'); dot(xs[xs.length - 1], 'calc(100% - 66px)');
  box.style.setProperty('--x1', xs[1] + 'px'); };
addEventListener('hashchange', () => setTimeout(i6grid, 60)); addEventListener('resize', () => setTimeout(i6grid, 60)); setTimeout(i6grid, 300);

// ricerca: ogni risultato e' una riga-scheda bianca come il prodotto, con due immagini piccole ai lati
function search(q) {
  q = q.trim().toLowerCase(); const hit = s => String(s || '').toLowerCase().includes(q);
  if (!q) { $('#qRes').innerHTML = '<p class="i6sr__hint">Try <i>archive, silence, berlin, vinyl, Melfi</i></p>'; return; }
  const im = g => g ? `<img src="${esc(g)}" alt="" loading="lazy">` : '<span></span>';
  const row = (h, a, b, c, d, e, g1, g2) => `<a class="i6sr" href="${h}" data-close>${im(g1)}<table class="i6tab"><tr><th>ID</th><th>Titel</th><th>Art</th><th>Ort</th><th>Jahr</th></tr>
    <tr><td>${a}</td><td><b>${esc(b)}</b></td><td>${c === 'Famous Grapes' ? FGL : esc(c)}</td><td>${esc(d || '')}</td><td>${esc(e || '')}</td></tr></table>${im(g2)}</a>`;
  const out = [
    ...S.products.filter(p => hit(title(p)) || hit(pname(p)) || hit((p.desc || []).join(' ')) || hit(JSON.stringify(p.featuring || ''))).map(p => { const g = [pimg(p), ...(p.gallery || []), ...(DETAILS[p.id] || [])].filter(Boolean);
      return row('#/product/' + p.id, esc(code(p)), title(p) || pname(p), { magazines: 'Magazine', vinyl: 'Famous Grapes', merch: 'Merch' }[p.type] || p.type, 'Berlin', when(p), g[0], g[1] || g[0]); }),
    ...events.filter(e => hit(e.title) || hit(e.cityLabel) || hit(e.venue)).map(e => row('#/event/' + e.id, fdate(e.date), e.title, 'Event', e.cityLabel, e.date.slice(0, 4), evImg(e), (e.gallery || [])[0] || evImg(e))),
    ...R.filter(e => hit(e.h) || hit(e.f) || hit((e.t || []).join(' '))).map(e => row('#/radio/' + e.n, 'EP' + e.n, 'Episode ' + e.n + ', ' + (e.h || ''), 'Radio', e.f, String(e.d || '').slice(0, 4), art(e), eventPics[(e.n * 3) % eventPics.length]))];
  $('#qRes').innerHTML = out.length ? `<div class="i6srs">${out.join('')}</div>` : '<p class="i6sr__hint"><i>nothing found</i></p>';
}

// RADIO in stile numero 6: episodi come righe-scheda bianche (come la ricerca), dettaglio a destra con scaletta a gradino
V.radio = n => {
  const e = R.find(x => x.n === +n) || R[0], url = 'https://soundcloud.com/20-seconds/' + e.u;
  const pic2 = x => eventPics[(x.n * 3) % eventPics.length];
  const row = x => `<a class="i6sr i6rr${x.n === e.n ? ' on' : ''}" href="#/radio/${x.n}"><img src="${esc(art(x))}" alt="" loading="lazy">
    <table class="i6tab"><tr><th>EP</th><th>Host</th><th>From</th><th>Datum</th><th>Tracks</th></tr>
    <tr><td>${x.n}</td><td><b>${esc(x.h || '20 Seconds')}</b></td><td>${esc(x.f || '')}</td><td>${esc(ldate(x.d))}</td><td>${(x.t || []).length}</td></tr></table>
    <img src="${esc(pic2(x))}" alt="" loading="lazy"></a>`;
  const tk = (e.t || []).map((t, i) => { const [a, ...r] = t.split(' – '); const rest = r.join(' – ');
    return `<li><span class="i6toc__n">${i + 1}</span><b>${esc(a)}</b><i class="i6toc__d"></i><small>${esc(rest)}</small></li>`; }).join('');
  return `<div class="radio i6radio" style="padding-bottom:62px"><div class="i6rbg" aria-hidden="true"><img src="assets/img/home/event-c.jpg" alt=""></div>
  <div class="pagehead i6ph" style="padding-top:60px"><h1>Radio</h1><p class="i6ph__s"><span class="i6st" style="--k:0">Since 2023, ${R.length} episodes</span><span class="i6st" style="--k:1">broadcast with ${FGL}</span></p></div>
  <div class="i6band"><span>20 Seconds Radio</span><b>Episode ${e.n}</b><span>${esc(fdate(e.d))}</span><span>${esc(e.f || '')}_</span></div>
  <div class="i6rlay"><div class="i6rlist">${R.map(row).join('')}</div>
    <div class="i6vtx"><span>20 Seconds Radio, Episode ${e.n}, ${esc(fdate(e.d))}</span></div>
    <div class="i6rdet"><span class="i6lab">Hosted by</span><h1><span class="i6toc__n">${e.n}</span>${esc(e.h || '20 Seconds')}<i class="i6toc__d"></i></h1><p class="i6rdet__f">from ${esc(e.f || '')}, ${esc(ldate(e.d))}</p>
      <figure class="i6rdet__img"><img src="${esc(art(e))}" alt=""></figure>
      <div class="i6rdet__links"><a target="_blank" rel="noopener" href="${url}">SoundCloud_</a><a href="#/radio/${(R[R.indexOf(e) + 1] || R[0]).n}">Next episode_</a></div>
      <span class="i6lab">Tracklist<br>(in order of<br>appearance)</span><ol class="i6toc">${tk}</ol></div></div></div>`;
};

// codice a barre EAN-13 dell'ISSN (977 + 2698667 + 00 + controllo), come sulla copertina
const i6ean = () => { const d = '977269866700'.split('').map(Number), c = (10 - d.reduce((a, x, i) => a + x * (i % 2 ? 3 : 1), 0) % 10) % 10, n = [...d, c];
  const L = ['0001101','0011001','0010011','0111101','0100011','0110001','0101111','0111011','0110111','0001011'], G = L.map(x => [...x].reverse().map(b => b === '1' ? '0' : '1').join('')), R = L.map(x => [...x].map(b => b === '1' ? '0' : '1').join(''));
  const par = ['LLLLLL','LLGLGG','LLGGLG','LLGGGL','LGLLGG','LGGLLG','LGGGLL','LGLGLG','LGLGGL','LGGLGL'][n[0]];
  let bits = '101'; for (let i = 1; i < 7; i++) bits += (par[i - 1] === 'L' ? L : G)[n[i]]; bits += '01010'; for (let i = 7; i < 13; i++) bits += R[n[i]]; bits += '101';
  const guard = i => i < 3 || (i >= 45 && i < 50) || i >= 92;
  const rects = [...bits].map((b, i) => b === '1' ? `<rect x="${i + 9}" y="0" width="1" height="${guard(i) ? 56 : 50}"/>` : '').join('');
  const txt = `<text x="2" y="62">${n[0]}</text><text x="13" y="62" textLength="40">${n.slice(1, 7).join('')}</text><text x="59" y="62" textLength="40">${n.slice(7).join('')}</text>`;
  return `<svg class="i6ean" viewBox="0 0 112 64" aria-label="ISSN 2698-6671">${rects}${txt}</svg>`; };

// ABOUT come l'imprint del numero 6: due pagine grigie, etichette piccole e nomi a onda
V.about = () => {
  const A = S.about || {};
  const names = [...new Set([...(window.CREDITS || []), ...S.products.filter(p => p.type === 'magazines').flatMap(p => (p.featuring || []).map(f => Array.isArray(f) ? f[0] : f))]
    .flatMap(n => String(n || '').split(/\s+(?:and|&)\s+|\//i)).map(n => n.trim()).filter(n => n && n.length < 40 && !/announced/i.test(n)))]
    .filter((n, i, a) => a.findIndex(m => m.toLowerCase().replace(/\s+/g, ' ') === n.toLowerCase().replace(/\s+/g, ' ')) === i);
  const issOf = n => { const o = new Set((window.CREDIT_ISSUES || {})[n] || []);
    S.products.filter(p => p.type === 'magazines').forEach(p => { const k = parseInt(String(p.id).replace(/\D/g, '')); if ((p.featuring || []).some(f => (Array.isArray(f) ? f[0] : f) === n)) o.add(k); });
    return [...o].filter(Boolean).sort((a, b) => a - b); };
  const by = {}; names.forEach(n => { const k = issOf(n)[0] || 0; (by[k] = by[k] || []).push(n); });
  const keys = Object.keys(by).map(Number).sort((a, b) => (a || 99) - (b || 99));
  // onda: ogni riga scivola a destra e torna indietro
  const wave = (L, ph = 0, amp = 12) => L.map((t, i) => `<span class="i6w" style="--x:${(amp * (1 - Math.cos((i + ph) * .42)) / 2).toFixed(2)}em">${t}</span>`).join('');
  const blk = (lab, L, ph, amp, k) => `<div class="i6imp__b" style="--k:${k}"><span class="i6lab">${esc(lab)}</span>${wave(L.map(esc), ph, amp)}</div>`;
  const C = [...(A.team || []).map(t => [t.role, t.name || t]), ['Based in', 'Berlin and Bologna'], ['Published', 'Twice a year, since 2019'], ['Format', 'Print only, perfect bound'], ['Distribution UK', 'Public Knowledge Books']];
  const roles = {}; C.forEach(([r, v]) => (roles[r] = roles[r] || []).push(v));
  const intro = smart(A.intro || '20 Seconds is a print-only magazine for experimental music and art.').replace(/\s*[—–]\s*/g, ', ');
  const indep = smart((A.manifesto || []).find(t => /^Independence/.test(t)) || '');
  // le issue divise in due colonne con piu' o meno lo stesso numero di nomi
  const colA = [], colB = []; let nA = 0, nB = 0; keys.forEach(k => { if (nA <= nB) { colA.push(k); nA += by[k].length + 3; } else { colB.push(k); nB += by[k].length + 3; } });
  const iss = (ks, ph) => ks.map((k, j) => blk(k ? `Issue ${k}:` : 'Radio, events and friends:', by[k], ph + j * 5, 11, j % 3)).join('');
  return `<section class="i6imp">
    <div class="i6imp__p i6imp__p--l">
      <div class="i6run" style="left:22%"><b>20 Seconds</b><span>About</span></div>
      <div class="i6imp__st"><span class="i6lab">Statement:</span><p>${esc(intro)}</p>${indep ? `<p class="i6imp__it">${esc(indep)}</p>` : ''}</div>
      <div class="i6imp__m"><span class="i6lab">Method:</span>${wave(['Every issue starts', '<i>from a single word</i>', 'and listens to it', '<i>until it becomes a book.</i>'], 0, 6)}</div>
      <div class="i6imp__colo">${Object.entries(roles).map(([r, v], j) => blk(r + ':', v, j * 2, 8, j % 4)).join('')}</div>
      <div class="i6imp__iss">${iss(colA, 0)}</div>
    </div>
    <div class="i6imp__p i6imp__p--r">
      <div class="i6imp__head"><div><b>20 Seconds Magazine</b><b>Issue ${latest.issue}, Berlin and Bologna, ${new Date().getFullYear()}</b><b>ISSN 2698-6671</b><b>www.20secondsmag.com</b></div>
        <div><span class="i6lab">Founders:</span><b>Daniel Melfi</b><b>Matthew Liegghio</b></div></div>
      <div class="i6imp__c"><span class="i6lab">Contributors (${names.length}, in order of appearance):</span></div>
      <div class="i6imp__iss">${iss(colB, 3)}</div>
      <div class="i6imp__pub">${blk('Published by:', ['20 Seconds Magazine', 'info@20secondsmag.com', 'Berlin', 'Bologna'], 0, 10, 0)}</div>
      <div class="i6imp__fine"><span class="i6lab">Printed by:</span><p>The work of contributors does not guarantee a representation of the publisher's beliefs or opinions. Reproduction of any and all material is prohibited without the permission of the publisher. (c) 20 Seconds Magazine ${new Date().getFullYear()}. All Rights Reserved.</p>${i6ean()}</div>
    </div>
    <div class="i6band i6band--mid"><span>20 Seconds</span><b>Imprint</b><span>${new Date().getFullYear()}</span><span>About_</span></div>
  </section>`;
};

// LABEL in stile numero 6: logo FG, testo a gradino, dischi come schede con copertina grande
V.label = () => {
  const vin = S.products.filter(p => p.type === 'vinyl');
  const card = (p, i) => { const g = (p.gallery || []).filter(x => x !== pimg(p)).slice(0, 3);
    const [art, ...fmt] = String(p.sub || '').split(/\s+[—–-]\s+/);
    return `<article class="i6fgr${i % 2 ? ' i6fgr--r' : ''}">
      <a class="i6fgr__cov" href="#/product/${p.id}"><img src="${esc(pimg(p).replace(/assets\/img\/official\//, "assets/img/official-trim/"))}" alt=""></a>
      <div class="i6fgr__box">
        <div class="i6fgr__h"><span class="i6toc__n">${esc(p.label || '')}</span><h2>${esc(p.name)}</h2><i class="i6toc__d"></i></div>
        <p class="i6fgr__a">${esc(art || '')}</p>
        <table class="i6tab"><tr><th>Cat</th><th>Format</th><th>Preis</th></tr><tr><td>${esc(p.label || '')}</td><td>${esc(fmt.join(' ') || 'Vinyl')}</td><td>${money(p.price)}</td></tr></table>
        <p class="i6fgr__d">${esc(smart((p.desc || [])[0] || ''))}</p>
        <div class="i6fgr__btn"><button class="i6pd__add" data-add="${p.id}">Add to cart_</button><a class="i6pd__add" href="#/product/${p.id}">More_</a></div>
        ${g.length ? `<div class="i6fgr__g">${g.map(x => `<img src="${esc(x)}" alt="" loading="lazy">`).join('')}</div>` : ''}
      </div></article>`; };
  return `<div class="label i6fg">
    <div class="pagehead i6ph"><span class="fg">Famous<br>Grapes</span>
      <p class="i6ph__s"><span>Record label and event series</span><span>exploring the aural and visual articulations</span><span>of <i>experimental music</i></span></p></div>
    <div class="i6band"><b>Famous Grapes</b><span>Label</span><span>${vin.length} releases</span><a href="https://famous-grapes.com/" target="_blank" rel="noopener">famous-grapes.com_</a></div>
    <section class="i6fg__list">${vin.map(card).join('')}</section></div>`;
};

// testata a scaletta: ogni riga parte dove finisce la precedente, con underscore
const i6stair = () => document.querySelectorAll('.i6 .pagehead.i6ph, .i6 .i6fg .pagehead').forEach(ph => {
  const L = [ph.querySelector('h1, .fg'), ...ph.querySelectorAll('.i6ph__s > span')].filter(Boolean);
  let x = 0; const W = ph.clientWidth - 60;
  L.forEach((el, i) => { el.style.marginLeft = Math.min(x, Math.max(0, W - el.scrollWidth)) + 'px'; const r = el.getBoundingClientRect(), b = ph.getBoundingClientRect();
    x = r.left - b.left - parseFloat(getComputedStyle(ph).paddingLeft) + el.scrollWidth - 18; });
});
new MutationObserver(() => requestAnimationFrame(i6stair)).observe(document.getElementById('app'), { childList: true });
addEventListener('resize', i6stair); document.fonts && document.fonts.ready.then(i6stair);
renderCart(); render();

// quando la barra radio si chiude o si riapre, la pagina si riadatta
new MutationObserver(() => { try { fitPdz(); } catch (e) {} dispatchEvent(new Event('scroll')); }).observe(document.body, { attributes: true, attributeFilter: ['class'] });

// contributors: il mouse e' "allergico" al testo. Spinge le parole in orizzontale,
// ogni parola resta intera (nome e cognome si possono separare), gli spazi possono solo allargarsi.
(() => {
  const R = 70, S = 55, H = 48; let mx = -1e4, my = -1e4, on = false, run = false, L = [], W = [], N = [], RW = [], LN = [];
  const measure = () => {
    L = []; W = []; N = []; RW = []; LN = [];
    document.querySelectorAll('.flag__row').forEach(rowEl => { const row = []; RW.push(row);
    rowEl.querySelectorAll('.fnm').forEach(ne => {
      const name = { ls: [] }; N.push(name);
      ne.querySelectorAll('.fw').forEach(we => {
        const word = { ls: [] }; W.push(word);
        we.querySelectorAll('.fl').forEach(el => {
          el.style.transform = ''; const r = el.getBoundingClientRect();
          const l = { el, x: (r.left + r.right) / 2 + scrollX, x0: r.left + scrollX, x1: r.right + scrollX, y: (r.top + r.bottom) / 2 + scrollY, t: 0, c: 0, word, name };
          L.push(l); word.ls.push(l); name.ls.push(l); row.push(l);
        });
      });
    });
    row.sort((a, b) => a.x - b.x);
    row.forEach((l, i) => { const p = row[i - 1]; l.w = !p || p.name !== l.name ? 1 : 0; });
    }); 
    LN = []; const byY = new Map();
    W.forEach(n => { if (!n.ls.length) return; n.cx = n.ls.reduce((a, l) => a + l.x, 0) / n.ls.length; n.x0 = Math.min(...n.ls.map(l => l.x0)); n.x1 = Math.max(...n.ls.map(l => l.x1)); n.y = n.ls[0].y; n.t = 0;
      const key = Math.round(n.y / 6); if (!byY.has(key)) byY.set(key, { y: n.y, ns: [] }); byY.get(key).ns.push(n); });
    byY.forEach(v => { v.ns.sort((a, b) => a.cx - b.cx); LN.push(v); });
  };
  const step = () => {
    // ogni parola si muove intera; il buco si apre solo tra una parola e l'altra
    for (const line of LN) {
      const vy = on ? Math.exp(-(((line.y - my) / 80) ** 2)) : 0;
      const f = x => (x < mx ? -1 : 1) * (H + S * (1 - Math.exp(-Math.abs(x - mx) / R))) * vy;
      const ns = line.ns; let k = ns.findIndex(n => n.cx >= mx); if (k < 0) k = ns.length;
      for (let i = k; i < ns.length; i++) ns[i].t = vy < .01 ? 0 : i === k ? f(ns[i].x0) : ns[i - 1].t + f(ns[i].x0) - f(ns[i - 1].x0);
      for (let i = k - 1; i >= 0; i--) ns[i].t = vy < .01 ? 0 : i === k - 1 ? f(ns[i].x1) : ns[i + 1].t - (f(ns[i + 1].x1) - f(ns[i].x1));
      ns.forEach(n => n.ls.forEach(l => { l.t = n.t; }));
    }
    let moving = false;
    for (const l of L) {
      l.c += (l.t - l.c) * .12; if (Math.abs(l.t - l.c) > .15) moving = true;
      l.el.style.transform = Math.abs(l.c) < .05 ? '' : `translateX(${l.c.toFixed(1)}px)`;
    }
    if (moving || on) requestAnimationFrame(step); else run = false;
  };
  const go = () => { if (!run) { run = true; requestAnimationFrame(step); } };
  document.addEventListener('mousemove', e => {
    const f = e.target.closest && e.target.closest('.flag');
    if (f) { if (!L.length || !L[0].el.isConnected) measure(); on = true; mx = e.pageX; my = e.pageY; go(); }
    else if (on) { on = false; go(); }
  });
  addEventListener('resize', () => { L = []; });
})();
})();
