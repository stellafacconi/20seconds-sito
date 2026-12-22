/* =====================================================================
   20 SECONDS — CONTENUTI DEL SITO
   Modifica solo questo file per cambiare testi, prodotti, eventi, ecc.
   Fonte dei contenuti: 20secondsmag.com (novembre 2026).

   Immagini: `image: 'assets/img/...'` per le copertine, `photo: '...'`
   per eventi / news. Senza immagine viene generata una "pellicola".
   Audio: `src: 'assets/audio/file.mp3'` su un episodio; senza `src`
   il player suona un brano generativo di 20 secondi.
   ===================================================================== */
window.SITE = {
  config: {
    email: 'info@20secondsmag.com',
    currency: '€',
    instagram: 'https://instagram.com/20seconds_mag',
    soundcloud: 'https://soundcloud.com/20-seconds',
    facebook: 'https://www.facebook.com/20Seconds/',
    subscribe: 'https://20-seconds.subsail.com/subscribe/irbiu76x/',
    official: 'https://www.20secondsmag.com',
    // Checkout esterno (es. la pagina prodotto Squarespace). Se vuoto, il
    // carrello prepara un'email d'ordine.
    checkoutUrl: '',
    // COMMENTI DI REVISIONE (tasto C): repo GitHub pubblico dove salvarli.
    comments: { repo: 'stellafacconi/20seconds-sito' }
  },

  ticker: {
    text: '[NOW AVAILABLE WORLDWIDE] 20 SECONDS ISSUE 9: THE ARCHIVE — 204 PAGES — PERFECT BOUND — ORDER ONLINE OR AT 45 STOCKISTS IN 16 COUNTRIES',
    href: '#/product/issue-9'
  },

  home: {
    product: 'issue-10',
    lines: ['20 SECONDS', 'ISSUE 10', '"SILENCE"', 'WINTER 2026'],
    about: '20 Seconds is a print-only magazine for experimental music and art.'
  },

  store: { featured: 'issue-9' },

  /* ---------------------------- PRODOTTI ---------------------------- */
  products: [
    {
      // Concept di Issue 10 (dal mockup): non ancora sul sito ufficiale
      id: 'issue-10', type: 'magazines', issue: 10, year: 2026, title: 'Silence',
      price: 24, status: 'preorder', art: 'silence',
      lead: '20 Seconds Issue 10: Silence',
      desc: ['Coming winter 2026.'],
      specs: ['Perfect bound, softcover', 'English'],
      featuring: [['TO BE ANNOUNCED', '']]
    },
    { id: 'issue-9', image: 'assets/img/covers/issue-9.jpg', type: 'magazines', issue: 9, year: 2025, price: 22,
      title: 'The Archive', lead: '20 Seconds Issue 9: The Archive',
      desc: [
        'gathers the stories of individual archives around the world. Archives are contested places, where histories can be reclaimed and imbalances of power redistributed — and where racist, xenophobic and colonial ideologies were first written down.',
        'Following the microhistory of Giovanni Levi and Carlo Ginzburg, the issue looks at small, singular lives to read larger patterns. To forget is a privilege, and a grave error.'
      ],
      specs: ['204 pages', 'Perfect bound, softcover', 'English'],
      featuring: [["GAUNG", ''], ["PWANI TWAPES", ''], ["JOURNEY INTO THE BLUE DIMENSION", ''], ["MARCELA PANIAK", ''], ["WANDERING TRANSLATORS", ''], ["DÓNAL FOREMAN", ''], ["GIORNO POETRY SYSTEMS", ''], ["ARCHIVIO DEI MOVIMENTI DI VIA AVESELLA", ''], ["A FIDAI FILM", '']]
 },
    { id: 'issue-8', image: 'assets/img/covers/issue-8.jpg', type: 'magazines', issue: 8, year: 2024, price: 22,
      title: 'The Tide', lead: '20 Seconds Issue 8: The Tide',
      desc: [
        'looks at the cyclical nature of social and political movements. Like the moon pulling the tides, we are slow to respond to the mistakes we keep repeating.',
        'Publishing and writing remain forms of resistance. For the artists in this issue the tide is something to confront, to stay aware of, and to channel — even through pain or trauma.'
      ],
      specs: ['156 pages', 'Perfect bound, softcover', 'English'],
      featuring: [["DANIEL FALB", ''], ["ERIC MALTZ", ''], ["GARTH ERASMUS", ''], ["ILONA WITKOWSKA", ''], ["REWINDING BOALÂNDIA", ''], ["NOUR OUAYDA", ''], ["ROSANNA MARIE PONDORF", ''], ["SOKOŁOWSKO", ''], ["STEFANOS LEVIDIS", ''], ["THANDIWE MSEBENZI", ''], ["ZAKIRAH RABANEY", '']]
 },
    { id: 'issue-7', image: 'assets/img/covers/issue-7.jpg', video: 'assets/video/issue-7.mp4', type: 'magazines', issue: 7, year: 2024, price: 22,
      title: 'The Medium', lead: '20 Seconds Issue 7: The Medium',
      desc: ['brings together politically driven artists who use the methods of their own medium to build new narratives and worlds — not to heal trauma, but to give it context while the violence of the present is ignored.'],
      specs: ['240 pages', 'Perfect bound, softcover', 'English'],
      featuring: [["JULIA SCHIMAUTZ", ''], ["MASHARU", ''], ["ANDREA BOLOGNINO", ''], ["SUNN O)))", ''], ["MAZEN KERBAJ", ''], ["GHAYATH ALMADHOUN", ''], ["ASIA BAZDYRIEVA", ''], ["RICHARD MOSSE", ''], ["LARA FLUXÀ", ''], ["NAKAJIMA HIROYUKI", ''], ["MOTUS", ''], ["RAED YASSIN", '']]
 },
    { id: 'issue-6', image: 'assets/img/covers/issue-6.jpg', type: 'magazines', issue: 6, year: 2023, price: 18,
      title: '20(PARA)SECONDS', layout: 'para', ink: 'dark', lead: '20 Seconds Issue 6: 20(PARA)SECONDS',
      desc: ['PARA presents the sixth issue of 20 Seconds: a para-sitic and para-temporal cohabitation with the magazine. Its theme, Non-Present Tense, moves away from linearity and progress.'],
      specs: ['210 pages', 'Perfect bound, softcover', 'English']
 },
    { id: 'issue-5', image: 'assets/img/covers/issue-5.jpg', type: 'magazines', issue: 5, year: 2022, price: 18,
      specs: ['160 pages', 'Perfect bound, softcover', 'English'],
      featuring: [["ANTON VIDOKLE", ''], ["HUBERT KRETSCHMER", ''], ["KAHIL EL'ZABAR", ''], ["ISAIAH COLLIER", ''], ["FRAMES OF KOSOVO", ''], ["KYOKA", ''], ["MAGDALENA WISNIOWSKA", ''], ["PAUL VALENTIN", ''], ["MITCHELL AKIYAMA", ''], ["NADINE MILZNER", ''], ["SILVAIN LAWRENCE", ''], ["SOPHIE THUN", '']]
 },
    { id: 'issue-4', image: 'assets/img/covers/issue-4.jpg', type: 'magazines', issue: 4, year: 2022, price: 18,
      ink: 'dark',
      specs: ['160 pages', 'Perfect bound, softcover', 'English'],
      featuring: [["ALIFIYAH IMANI", ''], ["ANDREW SMITH", ''], ["DAMIAN LENTINI", ''], ["DIANE DRUBAY", ''], ["LORENA FLORIO", ''], ["PEDRO MAIA", ''], ["ROBERTO CHIESI", ''], ["SASHA MARIANNA SALZMANN", ''], ["SIDONIE RONFARD", ''], ["UNLIMITED SUPPLIES", '']]
 },
    { id: 'issue-3', image: 'assets/img/covers/issue-3.jpg', type: 'magazines', issue: 3, year: 2021, price: 18,
      specs: ['152 pages', 'Perfect bound, softcover', 'English'],
      featuring: [["ABDULLAH MINIAWY", ''], ["ALDO TAMBELLINI", ''], ["ALMA ĐELIĆ", ''], ["ATELIER IMPOPULAIRE", ''], ["AUTHORED LANDSCAPES", ''], ["CEDRIK FERMONT", ''], ["KHYAM ALLAMI", ''], ["MANJA RISTIĆ", ''], ["SASHA WALTZ & GUESTS", ''], ["TEMPS ZERO", '']]
 },
    { id: 'issue-2', image: 'assets/img/covers/issue-2.jpg', type: 'magazines', issue: 2, year: 2020, price: 18,
      specs: ['160 pages', 'Perfect bound, softcover', 'English'],
      featuring: [["DANIEL HIGGS", ''], ["JERUSALEM IN MY HEART", ''], ["LEA BERTUCCI", ''], ["MORPHINE RECORDS", ''], ["RHINOÇÉROS BAR", ''], ["RASHA HILWI", ''], ["RAUSCHABSTAND", ''], ["THERESA SCHUBERT", ''], ["VINCENT MOON", ''], ["ZHIJIE CHANG", '']]
 },
    { id: 'issue-1', image: 'assets/img/covers/issue-1.jpg', type: 'magazines', issue: 1, year: 2020, price: 18,
      lead: '20 Seconds Issue 1',
      desc: ['The first issue of 20 Seconds.'],
      spreadPhoto: 'assets/img/photos/toc-1.jpg',
      specs: ['152 pages', 'Perfect bound, softcover', 'English'],
      featuring: [['TUTU', 'interview'], ['ANDREA BELFI', 'interview'], ['MATT THIBIDEAU', 'interview'], ['KATJA HEITMANN', 'interview'], ['TOM CHAPMAN', 'photo essay'], ["ANDREW 'ANDYCAPP' HICKS", 'essay'], ['JOVANA IVANAC', 'poetry'], ['NADAH EL SHAZLY', 'interview'], ["ATHENS' DIY", 'report'], ['GRISCHA LICHTENBERGER', 'interview']]
 },

    // Vinili Famous Grapes Recordings
    { id: 'fgr01-solar-panels', type: 'vinyl', name: 'Solar Panels on the Moon', sub: 'sir o sir — 12" vinyl', label: 'FGR01', price: 25, art: 'clouds',
      lead: 'sir o sir — Solar Panels on the Moon',
      desc: ['The debut release of Timothy Isherwood as sir o sir: restrained ambient soundscapes where field recordings from Athens street performers and Polish markets meet droning chords, warm analogue synths and found instruments. Eight pieces reflecting on the depletion of Earth’s resources.'],
      specs: ['12" vinyl', 'Famous Grapes Recordings — FGR01', 'Released 21 May 2020', 'Cover photo: Elsa Laurent'] },
    { id: 'fgr02-aurality', type: 'vinyl', name: 'Aurality -20°10\'45.3176" -044°04\'01.4329"', sub: 'NikoLFO — 12" vinyl', label: 'FGR02', price: 25, art: 'grass',
      lead: 'NikoLFO — Aurality',
      desc: ['Experimental electronics and field recordings exploring bioacoustics and harmonic space through Time Lag Accumulation, a 1960s tape-loop technique. Recorded on a farm near Belo Horizonte, Brazil, across a 24-hour cycle from dawn to dusk.'],
      specs: ['12" vinyl', 'Famous Grapes Recordings — FGR02', 'Cover photo: Elsa Laurent'] }
  ],

  /* ------------------------------ NEWS ------------------------------ */
  news: [
    { date: '13.11.25', source: 'event', title: 'issue 9 launch: bologna at archivio avesella', caption: 'talks, screenings and a live visual performance by andrea bolognino', photo: 'assets/img/photos/artist-10-1.jpg', href: '#/event/issue-9-launch-bologna' },
    { date: '2025', source: 'store', title: 'issue 9 “the archive” now available worldwide', caption: '204 pages on archives, microhistory and the politics of forgetting', photo: 'assets/img/photos/artist-5-2.jpg', href: '#/product/issue-9' },
    { date: '10.07.26', source: 'radio', title: '20 seconds radio: episode 29', caption: 'on archipel stations community radio — 88.4 berlin / 90.7 potsdam', photo: 'assets/img/photos/radio-29.jpg', href: '#/sounds/podcast' }
  ],

  /* ----------------------------- EVENTI ----------------------------- */
  // city: berlin | milan | toronto | others
  events: [
    { id: 'issue-10-launch', title: 'Issue 10 Launch Show: Silence', city: 'berlin', cityLabel: 'Berlin', date: '2026-11-20', time: '19:00', venue: 'Venue TBA', address: 'Berlin', art: 'silence', tags: ['sound performances', 'physical prints', 'launch'], desc: 'Concept dal mockup: launch of Issue 10 “Silence” with sound performances and physical prints.' },
    { id: 'issue-9-launch-bologna', title: "20 Seconds Issue 9 Launch: Bologna", city: 'others', cityLabel: "Bologna", date: '2025-11-13', time: '', venue: "Archivio Avesella", address: "Archivio Storico dei Movimenti Sociali, Bologna", photo: 'assets/img/photos/artist-4.jpg', tags: ["launch", "talk", "screening", "live visuals"], desc: "Presentation of Issue 9 “The Archive” with talks, screenings, a live visual performance by Andrea Bolognino and a film introduction, closing with an aperitivo.", url: 'https://www.20secondsmag.com/new-events' },
    { id: 'issue-9-launch-naples-2', title: "20 Seconds Issue 9 “The Archive” Launch: Naples Part 2", city: 'others', cityLabel: "Napoli", date: '2025-06-26', time: '22:00', venue: "Perditempo", address: "Napoli", photo: 'assets/img/photos/artist-10-1.jpg', tags: ["launch", "dj sets"], desc: "A free night celebrating Issue 9 with DJ sets by Key Clef and Eks.", url: 'https://www.20secondsmag.com/new-events' },
    { id: 'issue-8-launch-athens', title: "20 Seconds Issue 8 “The Tide” Launch: Athens", city: 'others', cityLabel: "Athens", date: '2025-02-27', time: '21:00', venue: "Stellage", address: "Athens", photo: 'assets/img/photos/artist-5-1.jpg', tags: ["launch", "concert"], desc: "A concert with musicians from the editorial team and guests sir o sir, SHAAN, Kalas Liebfried and A Minimal Pair.", url: 'https://www.20secondsmag.com/new-events' },
    { id: 'issue-8-launch-berlin', title: "20 Seconds Issue 8 “The Tide” Launch: Berlin", city: 'berlin', cityLabel: "Berlin", date: '2025-01-30', time: '', venue: "90mil", address: "Berlin", photo: 'assets/img/photos/artist-8-2.jpg', tags: ["launch", "live", "screenings"], desc: "Live performance by OLVRA, screenings of Boalândia, Stefanos Levidis and Kwanele, and a record selection by Sid Talukdar.", url: 'https://www.20secondsmag.com/new-events' },
    { id: 'issue-8-on-air', title: "20 Seconds Issue 8 On-Air", city: 'berlin', cityLabel: "Berlin", date: '2025-01-25', time: '19:00', venue: "Refuge Worldwide", address: "Berlin-Neukölln", photo: 'assets/img/photos/artist-1.jpg', tags: ["radio"], desc: "Radio takeover by Daniel Melfi and Timothy Isherwood introducing Issue 8, followed by Grischa Plays Pop!.", url: 'https://www.20secondsmag.com/new-events' },
    { id: 'issue-8-launch-munich', title: "20 Seconds Issue 8 Launch: Favoritbar", city: 'others', cityLabel: "München", date: '2025-01-16', time: '', venue: "Favoritbar", address: "München", photo: 'assets/img/photos/artist-6-2.jpg', tags: ["launch", "panel", "screenings"], desc: "A panel on “The Tide”, screenings of Boalândia (with Q&A) and Stefanos Levidis, and records by Daniel Melfi and Damian Lentini.", url: 'https://www.20secondsmag.com/new-events' },
    { id: 'cashmere-radio', title: "20 Seconds x Embraceable Silence / Disappearing Mirror", city: 'berlin', cityLabel: "Berlin", date: '2025-01-14', time: '22:30', venue: "Cashmere Radio", address: "Berlin-Wedding", photo: 'assets/img/photos/artist-7-2.jpg', tags: ["radio"], desc: "A special broadcast with Daniel Melfi and Issue 8 contributor Eric Maltz, tracing the sonic history of the magazine.", url: 'https://www.20secondsmag.com/new-events' },
    { id: '20fps-3', title: "20fps No.3: Film Screening and Concert", city: 'berlin', cityLabel: "Berlin", date: '2024-12-14', time: '20:00', venue: "Morphine Raum", address: "Berlin", photo: 'assets/img/photos/artist-2-1.jpg', tags: ["20fps", "film", "concert"], desc: "Experimental film programme co-curated by Álvaro Feldman, with a sound performance by Grischa Lichtenberger alongside the film RADIANCE.", url: 'https://www.20secondsmag.com/new-events' },
    { id: '20fps-2', title: "20fps No.2: Film Screening and Concert", city: 'berlin', cityLabel: "Berlin", date: '2024-11-18', time: '20:00', venue: "Morphine Raum", address: "Berlin", photo: 'assets/img/photos/artist-5.jpg', tags: ["20fps", "film", "concert"], desc: "Films by Barbara Sternberg, Federica Foglia and Louise Bourque, with a performance by sir o sir.", url: 'https://www.20secondsmag.com/new-events' },
    { id: '20fps-1', title: "20fps No.1: Film Screening and Concert", city: 'berlin', cityLabel: "Berlin", date: '2024-10-23', time: '20:00', venue: "Morphine Raum", address: "Berlin", photo: 'assets/img/photos/artist-8-1.jpg', tags: ["20fps", "film", "concert"], desc: "Works by Nour Ouayda, Basma al-Sharif and Sara Kontar, with a sound performance by Nour Sokhon.", url: 'https://www.20secondsmag.com/new-events' },
    { id: 'issue-7-launch-milano', title: "20 Seconds Issue 7 Launch at Frab’s Milano", city: 'milan', cityLabel: "Milano", date: '2024-06-27', time: '18:30', venue: "Frab’s Magazines", address: "Milano, Porta Venezia", photo: 'assets/img/photos/artist-4-2.jpg', tags: ["launch", "talk", "dj sets"], desc: "Italian release talk by Daniel Melfi with Dario Gaspari, followed by vinyl DJ sets.", url: 'https://www.20secondsmag.com/new-events' },
    { id: 'issue-7-launch', title: "20 Seconds Issue 7 Launch", city: 'berlin', cityLabel: "Berlin", date: '2024-06-25', time: '20:00', venue: "90mil", address: "Berlin", photo: 'assets/img/photos/artist-1-1.jpg', tags: ["launch", "screenings", "live"], desc: "Screenings by Davina Maria and Raed Yassin, a live performance by Marlmalsana and a b2b vinyl set by Maxime L. and Dimitra Zina.", url: 'https://www.20secondsmag.com/new-events' },
    { id: 'refuge-takeover-2024', title: "20 Seconds Takes Over Refuge Worldwide Radio", city: 'berlin', cityLabel: "Berlin", date: '2024-06-20', time: '20:00', venue: "Refuge Worldwide", address: "Berlin-Neukölln", photo: 'assets/img/photos/artist-5-2.jpg', tags: ["radio"], desc: "A radio takeover celebrating the release of Issue 7.", url: 'https://www.20secondsmag.com/new-events' },
    { id: 'eric-maltz-andrea-burelli', title: "20 Seconds Presents: Eric Maltz and Andrea Burelli", city: 'berlin', cityLabel: "Berlin", date: '2024-04-25', time: '20:00', venue: "Rhinoçéros", address: "Berlin", photo: 'assets/img/photos/artist-4.jpg', tags: ["live"], desc: "Two live sound performances to raise funds for Issue 7.", url: 'https://www.20secondsmag.com/new-events' },
    { id: 'chihei-hatakeyama-ale-hop', title: "20 Seconds Presents: Chihei Hatakeyama and Ale Hop", city: 'berlin', cityLabel: "Berlin", date: '2023-11-15', time: '', venue: "Morphine Raum", address: "Berlin", photo: 'assets/img/photos/artist-10-1.jpg', tags: ["live"], desc: "Two solo performances: Ale Hop on guitar and electronics, Chihei Hatakeyama on guitar and pedals.", url: 'https://www.20secondsmag.com/new-events' },
    { id: 'issue-5-release', title: "Issue 5 Release", city: 'berlin', cityLabel: "Berlin", date: '2023-01-19', time: '19:30', venue: "Rhinoçéros", address: "Berlin", photo: 'assets/img/photos/artist-5-1.jpg', tags: ["launch", "records"], desc: "Celebrating Issue 5 and the magazine’s third birthday, with records by Daniel Melfi and Maxime L. and original artwork for sale.", url: 'https://www.20secondsmag.com/new-events' },
    { id: 'amp-wall-monument', title: "AMP Wall Monument Confrontation 2LP Release Show", city: 'others', cityLabel: "München", date: '2022-11-12', time: '21:00', venue: "SVS Studios", address: "München", photo: 'assets/img/photos/artist-8-2.jpg', tags: ["release", "live"], desc: "Live sets by Jay Glass Dubs, Alma Đelić and Kalas Liebfried, plus DJs Bartellow and Slovva.", url: 'https://www.20secondsmag.com/new-events' },
    { id: 'sir-o-sir-kalas-vidokle', title: "20 Seconds Presents: sir o sir, Kalas Liebfried and Anton Vidokle", city: 'berlin', cityLabel: "Berlin", date: '2022-11-06', time: '20:00', venue: "Morphine Raum", address: "Berlin", photo: 'assets/img/photos/artist-1.jpg', tags: ["live", "film"], desc: "Performances by sir o sir and Kalas Liebfried and a screening of Anton Vidokle’s film Autotrofia.", url: 'https://www.20secondsmag.com/new-events' },
    { id: 'zo-oliveira-maia', title: "20 Seconds Presents: ZO, Pedro Oliveira and Pedro Maia", city: 'berlin', cityLabel: "Berlin", date: '2022-08-09', time: '20:00', venue: "Morphine Raum", address: "Berlin", photo: 'assets/img/photos/artist-6-2.jpg', tags: ["live", "film"], desc: "A film by Pedro Maia, electronics by Pedro Oliveira and an audiovisual performance by ZO.", url: 'https://www.20secondsmag.com/new-events' },
    { id: 'miniawy-djelic', title: "20 Seconds Presents: Abdullah Miniawy and Alma Đelić", city: 'milan', cityLabel: "Milano", date: '2022-06-21', time: '21:00', venue: "Standards Studio", address: "Milano", photo: 'assets/img/photos/artist-7-2.jpg', tags: ["live", "poetry"], desc: "A double performance by Abdullah Miniawy and Alma Đelić marking the release of Issue 4.", url: 'https://www.20secondsmag.com/new-events' },
    { id: 'issue-4-launch-toronto', title: "20 Seconds Issue 4 Launch", city: 'toronto', cityLabel: "Toronto", date: '2022-04-29', time: '23:00', venue: "TBA", address: "Toronto", photo: 'assets/img/photos/artist-2-1.jpg', tags: ["launch", "vinyl night"], desc: "An all-vinyl night with Stella Zekri (Berlin) and Raf Reza (Toronto).", url: 'https://www.20secondsmag.com/new-events' },
    { id: 'issue-3-launch', title: "20 Seconds Issue 3 Launch", city: 'berlin', cityLabel: "Berlin", date: '2021-09-14', time: '19:00', venue: "A.L. Berlin", address: "Berlin-Kreuzberg", photo: 'assets/img/photos/artist-5.jpg', tags: ["launch", "live", "reading"], desc: "Projections by Temps Zero, a performance by sir o sir, a reading by Lea Fabrikant and DJ sets.", url: 'https://www.20secondsmag.com/new-events' },
    { id: 'nikolfo-grischa', title: "Famous Grapes and 20 Seconds Present NikoLFO | Grischa Lichtenberger", city: 'berlin', cityLabel: "Berlin", date: '2021-09-11', time: '19:30', venue: "KM28", address: "Berlin", photo: 'assets/img/photos/artist-8-1.jpg', tags: ["live"], desc: "An evening of sound from Famous Grapes Recordings and 20 Seconds.", url: 'https://www.20secondsmag.com/new-events' },
    { id: 'issue-2-launch', title: "20 Seconds Issue 2 Launch", city: 'berlin', cityLabel: "Berlin", date: '2020-09-26', time: '18:30', venue: "Rhinoçéros", address: "Berlin", photo: 'assets/img/photos/artist-4-2.jpg', tags: ["launch"], desc: "Launch of Issue 2, with artwork by Erin Weisgerber.", url: 'https://www.20secondsmag.com/new-events' },
    { id: 'issue-1-launch-toronto', title: "20 Seconds Issue 1 Launch: Toronto", city: 'toronto', cityLabel: "Toronto", date: '2020-02-29', time: '22:30', venue: "Bambi’s", address: "Toronto", photo: 'assets/img/photos/artist-1-1.jpg', tags: ["launch", "dj"], desc: "Issue 1 launch with Cosmic JD and AndyCapp, with artwork by AndyCapp.", url: 'https://www.20secondsmag.com/new-events' },
    { id: 'issue-1-launch-berlin', title: "20 Seconds Issue 1 Launch Berlin", city: 'berlin', cityLabel: "Berlin", date: '2020-01-15', time: '19:30', venue: "Rhinoçéros", address: "Berlin", photo: 'assets/img/photos/artist-5-2.jpg', tags: ["launch"], desc: "The first issue’s launch party, with artwork by AndyCapp.", url: 'https://www.20secondsmag.com/new-events' }
  ],

  /* ------------------------------ SUONI ----------------------------- */
  tracks: [
    { id: 'issue-9-out', lines: ['ISSUE 9', 'OUT NOW'], date: 'THE ARCHIVE', seed: 9 }
  ],
  episodes: [
    { id: 'ep-29', n: 29, title: '20 Seconds Radio: Episode 29', date: '10.07.26', desc: 'on Archipel Stations Community Radio — 88.4 Berlin / 90.7 Potsdam' }
  ],
  // set SoundCloud ufficiali (embed)
  // podcast: set SoundCloud con gli episodi di 20 Seconds Radio
  podcast: { title: '20 Seconds Radio', soundcloud: 'https://soundcloud.com/20-seconds/sets/the-sounds-of-20-seconds' },
  playlists: [
    { id: 'sc-sounds-2', title: 'The Sounds of 20 Seconds', short: 'SOUNDS', soundcloud: 'https://soundcloud.com/20-seconds/sets/the-sounds-of-20-seconds-1' }
  ],

  /* ------------------------------ ABOUT ----------------------------- */
  about: {
    intro: '20 Seconds is a print-only magazine for experimental music and art. It is interested in bold art, fearless music and the real people behind it.',
    paragraphs: [
      'Published twice a year, it stands against formulaic, sponsor-driven media and stock imagery: original photography, long-form journalism, poetry and interviews, with no filler.',
      'Independent from major advertisers and clickbait, it relies on its readers. It is an ongoing dialogue with a community of photographers, poets, musicians, DJs and artists.'
    ],
    // testi dai post "20S_manifesto" (Daniel Melfi)
    manifesto: [
      'Actually, it\'s more than that.',
      'It\'s a manifestation and a declaration.',
      'Independence has always been our means and our goal.',
      'We\'re determined to reflect inward as much as outward.',
      'It\'s a process rife with contradictions. For us, that\'s part of what makes it so real — along with our acquiescence to all its ambiguities.'
    ],
    manifestoSign: 'Daniel Melfi',
    team: [
      { name: 'Daniel Melfi', role: 'Editor-in-Chief' },
      { name: 'Matthew Liegghio', role: 'Art Director & Design' },
      { name: 'Timothy Isherwood', role: 'Senior Editor' },
      { name: 'Jovana Ivanac', role: 'Editor' },
      { name: 'Kalas Liebfried', role: 'Editor' }
    ],
    contributors: ['Richard Mosse', 'Vincent Moon', 'Felicia Atkinson', 'Lawrence English', 'Anton Vidokle', 'Sunn O)))', 'Grischa Lichtenberger', 'Andrea Belfi', 'Mazen Kerbaj', 'Raed Yassin', 'Nour Ouayda', 'Alma Đelić', 'Abdullah Miniawy', 'Khyam Allami', 'Lea Bertucci', 'Jerusalem In My Heart', 'Katja Heitmann', 'Eric Maltz']
  },

  /* ----------------------------- MEDIA ------------------------------ */
  scopeVideo: 'assets/video/scope.mp4',
  radioInfo: '20 Seconds Radio — Archipel Stations Community Radio — 88.4 Berlin / 90.7 Potsdam',
  archive: ['assets/img/photos/artist-1.jpg', 'assets/img/photos/artist-1-1.jpg', 'assets/img/photos/artist-10-1.jpg', 'assets/img/photos/artist-2-1.jpg', 'assets/img/photos/artist-4.jpg', 'assets/img/photos/artist-4-2.jpg', 'assets/img/photos/artist-5.jpg', 'assets/img/photos/artist-5-1.jpg', 'assets/img/photos/artist-5-2.jpg', 'assets/img/photos/artist-6-2.jpg', 'assets/img/photos/artist-7-2.jpg', 'assets/img/photos/artist-8-1.jpg', 'assets/img/photos/artist-8-2.jpg'],

  /* ---------------------------- STOCKIST ---------------------------- */
  stockists: {
    germany: { label: 'Germany', shops: [
      { name: "Do You Read Me?!", address: 'Auguststraße 28,\n10117 Berlin, Germany', url: "https://www.doyoureadme.de", lat: 52.52712, lng: 13.39796 },
      { name: "Echo Bücher", address: 'Köpenicker Str. 70,\nBerlin, Germany', url: "https://www.echobuecher.com", lat: 52.51068, lng: 13.41948 },
      { name: "Hopscotch Reading Room", address: 'Kurfürstenstraße 14,\nBerlin, Germany', url: "https://www.instagram.com/hopscotchreadingroom/", lat: 52.49952, lng: 13.36652 },
      { name: "Morphine Raum", address: 'Köpenicker Straße 147,\nBerlin, Germany', url: "https://www.morphinerecords.com/raum", lat: 52.50644, lng: 13.42911 },
      { name: "Oye Records", address: 'Oderberger Str. 4,\nBerlin, Germany', url: "https://www.oye-records.com", lat: 52.53829, lng: 13.41098 },
      { name: "Pro QM", address: 'Almstadtstraße 48,\nBerlin, Germany', url: "https://www.pro-qm.de", lat: 52.52703, lng: 13.4101 },
      { name: "Unkompress", address: 'Fichtestraße 23,\nBerlin, Germany', url: "https://www.instagram.com/unkompress/", lat: 52.48946, lng: 13.41367 },
      { name: "Zabriskie Buchladen", address: 'Reichenberger Straße 150,\nBerlin, Germany', url: "https://zabriskie.de", lat: 52.49728, lng: 13.42526 }
    ]},
    italy: { label: 'Italy', shops: [
      { name: "Dispaccio", address: 'Via Luigi Settembrini 33,\nNapoli, Italy', url: "https://dispaccio.it", lat: 40.85521, lng: 14.25823 },
      { name: "Frab's", address: 'Via Giuseppe Sirtori 11,\nMilano, Italy', url: "https://www.frabsmagazines.com/en", lat: 45.47301, lng: 9.20814 },
      { name: "Museo MACRO", address: 'Via Nizza 138,\nRoma, Italy', url: "https://www.museomacro.it/pagine/libreria", lat: 41.91316, lng: 12.50306 },
      { name: "Modo Infoshop", address: 'Via Mascarella 24,\nBologna, Italy', url: "https://www.modoinfoshop.com", lat: 44.49875, lng: 11.34948 },
      { name: "Paint It Black", address: 'Via Fratelli Calandra 6,\nTorino, Italy', url: "https://www.paintitblack.ink", lat: 45.06146, lng: 7.68916 },
      { name: "Reading Room", address: 'Via Mincio 10,\nMilano, Italy', url: "https://www.readingroom.it", lat: 45.44008, lng: 9.21545 },
      { name: "Serendeepity", address: 'Corso di Porta Ticinese 100,\nMilano, Italy', url: "https://www.serendeepity.net", lat: 45.45362, lng: 9.18028 },
      { name: "Sunnei", address: 'Via Vincenzo Vela 8,\nMilano, Italy', url: "https://www.sunnei.it", lat: 45.47813, lng: 9.21817 }
    ]},
    uk: { label: 'UK', shops: [
      { name: "Charlotte Street Magazines", address: '66 Charlotte Street,\nLondon, United Kingdom', url: "https://charlottestreetmagazine.com", lat: 51.51951, lng: -0.13582 },
      { name: "Madhatter Bookshop", address: '122 High Street,\nBurford, United Kingdom', url: "https://www.madhatterbookshop.co.uk", lat: 51.80755, lng: -1.63704 },
      { name: "Magalleria", address: '22a Broad Street,\nBath, United Kingdom', url: "https://store.magalleria.co.uk", lat: 51.38478, lng: -2.36046 },
      { name: "magCulture", address: '270 St John Street,\nLondon, United Kingdom', url: "https://www.magculture.com", lat: 51.52658, lng: -0.10372 },
      { name: "OTO Shop Dalston", address: '18-22 Ashwin Street,\nLondon, United Kingdom', url: "https://www.cafeoto.co.uk/shop/", lat: 51.54695, lng: -0.0747 },
      { name: "Rainbow News", address: '63 Golborne Road,\nLondon, United Kingdom', url: "", lat: 51.52222, lng: -0.20763 },
      { name: "Rare Mags", address: '5 Lower Hillgate,\nStockport, United Kingdom', url: "https://www.raremags.co.uk", lat: 53.41075, lng: -2.15616 },
      { name: "Unitom Store", address: '1a Stevenson Square,\nManchester, United Kingdom', url: "https://www.unitom.co.uk", lat: 53.48291, lng: -2.23403 },
      { name: "Village Books", address: 'Thornton\'s Arcade,\nLeeds, United Kingdom', url: "https://villagebooks.co", lat: 53.79869, lng: -1.54274 },
      { name: "World of Echo", address: '128 Columbia Road,\nLondon, United Kingdom', url: "https://worldofechomusic.com", lat: 51.52841, lng: -0.07165 }
    ]},
    france: { label: 'France', shops: [
      { name: "Cahier Central", address: '12 Rue Lacépède,\nParis, France', url: "https://cahiercentral.com", lat: 48.8439, lng: 2.35185 },
      { name: "Palais de Tokyo — Librairie", address: '13 Avenue du Président Wilson,\nParis, France', url: "https://www.palaisdetokyo.com/fr/page/la-librairie-du-palais", lat: 48.86463, lng: 2.29647 },
      { name: "Yvon Lambert", address: '14 Rue des Filles du Calvaire,\nParis, France', url: "https://shop.yvon-lambert.com", lat: 48.8626, lng: 2.36601 }
    ]},
    spain: { label: 'Spain', shops: [
      { name: "Chandal Store", address: 'Carrer de Tantarantana 16,\nBarcelona, Spain', url: "https://www.chandal.tv", lat: 41.38258, lng: 2.17707 },
      { name: "Paperground", address: 'Calle de Medellín 4,\nMadrid, Spain', url: "https://www.instagram.com/paperground.madrid/", lat: 40.4363, lng: -3.70004 },
      { name: "ACME Estudio", address: 'Calle del Corral de Cantos 4,\nMadrid, Spain', url: "https://www.instagram.com/acme.obscura/", lat: 40.39072, lng: -3.66961 }
    ]},
    others: { label: 'Others', shops: [
      { name: "Underflow Records & Art Gallery", address: 'Kallirrois 39,\nAthens, Greece', url: "https://www.underflow.gr", lat: 37.97556, lng: 23.73483 },
      { name: "Canadian Centre for Architecture", address: '1920 Rue Baile,\nMontréal, Canada', url: "https://www.cca.qc.ca/en/", lat: 45.49097, lng: -73.579 },
      { name: "Issues", address: '1489 Dundas St W,\nToronto, Canada', url: "https://www.issuesmagshop.com", lat: 43.64951, lng: -79.43166 },
      { name: "The Library Project", address: '4 Temple Bar,\nDublin, Ireland', url: "https://www.thelibraryproject.ie", lat: 53.34561, lng: -6.264 },
      { name: "Athenaeum", address: 'Spui 14,\nAmsterdam, Netherlands', url: "https://www.athenaeum.nl", lat: 52.3689, lng: 4.88904 },
      { name: "Matéria Prima", address: 'Rua de Miguel Bombarda 232,\nPorto, Portugal', url: "https://www.materiaprima.pt", lat: 41.14986, lng: -8.6197 },
      { name: "Misbits Records", address: 'Strada Făinari 43A,\nBucurești, Romania', url: "https://www.misbits.ro", lat: 44.45125, lng: 26.11875 },
      { name: "Papercut", address: 'Krukmakargatan 24,\nStockholm, Sweden', url: "https://papercutshop.se", lat: 59.31727, lng: 18.05498 },
      { name: "Softcover", address: 'Stumpergasse 53,\nWien, Austria', url: "https://softcover.at", lat: 48.19504, lng: 16.34262 },
      { name: "Chess Club", address: '435 NW 6th Avenue,\nPortland, Oregon, USA', url: "https://chessclub.art", lat: 45.52648, lng: -122.67676 },
      { name: "Head Hi", address: '146 Flushing Avenue,\nBrooklyn, New York, USA', url: "https://www.headhi.net", lat: 40.69772, lng: -73.97095 },
      { name: "Printed Matter", address: '231 11th Avenue,\nNew York, USA', url: "https://www.printedmatter.org", lat: 40.75068, lng: -74.00593 },
      { name: "Basheer Graphic Books", address: '231 Bain Street,\nSingapore, Singapore', url: "https://www.basheergraphic.com", lat: 1.29684, lng: 103.85361 }
    ]}
  },

  /* ------------------------------ INFO ------------------------------ */
  info: {
    shipping: { title: 'Shipping & Terms', body: [
      'Magazines and records ship worldwide from Berlin.',
      'For shipping costs, orders and returns write to info@20secondsmag.com.'
    ]},
    credits: { title: 'Credits & Contact', body: [
      'Editor-in-Chief: Daniel Melfi. Art Director & Design: Matthew Liegghio. Senior Editor: Timothy Isherwood. Editors: Jovana Ivanac, Kalas Liebfried.',
      'Press, stockist and submission enquiries: info@20secondsmag.com.'
    ]}
  },

  searchSuggestions: ['the archive', 'the tide', 'the medium', 'richard mosse', 'sunn o)))', 'vinyl', 'berlin', 'morphine raum']
};
