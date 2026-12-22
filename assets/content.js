/* Unisce data.js con i contenuti del sito ufficiale (assets/official.js, generato da 20secondsmag.com). data.js non viene modificato. */
(() => {
  const S = window.SITE, O = window.OFFICIAL || { products: {}, events: [] };
  const P = id => S.products.find(p => p.id === id);
  S.products.forEach(p => {
    const o = O.products[p.id]; if (!o) return;
    if (o.desc.length) p.desc = o.desc;
    if (o.featuring.length) p.featuring = o.featuring.map(f => [f, '']);
    if (o.specs.length) p.specs = [...o.specs, 'English'];
    p.gallery = o.gallery;
    p.officialUrl = o.officialUrl;
    if (p.type === 'vinyl') { p.artist = o.meta.artist; p.img = o.gallery[0]; p.tags = o.tags; }
  });
  P('issue-5') && (P('issue-5').year = 2022);
  const credits = {
    'fgr01-solar-panels': { released: '2020-05-21', year: 2020, preview: ['before dawn', 'aquila', 'eostre'] },
    'fgr02-aurality': { released: '2021-06-30', year: 2021, preview: ['dawn part one', 'crossfade memories no.2', 'early evening part two'] }
  };
  Object.entries(credits).forEach(([id, o]) => P(id) && Object.assign(P(id), o));

  /* eventi: abbina per data (±2 giorni) */
  const used = new Set();
  S.events.forEach(e => {
    const t = +new Date(e.date);
    const m = O.events.find(o => !used.has(o) && Math.abs(+new Date(o.date) - t) <= 2 * 864e5);
    if (!m) return; used.add(m);
    Object.assign(e, { title: m.title || e.title, body: m.body, photo: m.photo || e.photo, venue: m.venue || e.venue, address: m.address || e.address, url: m.url });
  });

  S.distribution = [
    ['UK', 'Public Knowledge Books', 'mailto:sales@publicknowledgebooks.com'],
    ['Rest of world', '20 Seconds', 'mailto:info@20secondsmag.com?subject=20%20Seconds%20Magazine%20Distribution']
  ];
  S.subscribeText = 'Published twice a year, independent of major advertisers and funded by its readers. Subscribe and receive every new issue first.';
})();
