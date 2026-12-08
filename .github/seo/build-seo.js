// Genera les pàgines que Google pot indexar (la botiga és una app d'una sola pàgina i el seu
// router usa «#», que els cercadors no segueixen). Per a cada idioma crea adreces netes:
//   /  (castellà)  /ca/  /en/  /it/          portada
//   /<idioma>/sorra-de-fosa/ (arena-de-fundicion…)  pàgina de la sorra PetroBond
//   feed-google.xml                          productes per a Google Merchant Center
//   /<idioma>/producte/<slug>/               fitxa de producte (amb dades estructurades de Google)
//   /<idioma>/categoria/<id>/  /servei/...   categories i serveis
//   /<idioma>/guia/  i la pàgina per a joiers
//   sitemap.xml, robots.txt i 404.html
// Cada pàgina és la mateixa botiga amb el text ja escrit: l'app el repinta en carregar.
// Ús:  node tools/build-seo.js <carpeta_de_sortida>
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const content = require('./seo-content');

// SITE_ROOT i SEO_SHELL: per a l'actualització diària dins el repositori de la web, on index.html
// ja és una pàgina generada i el motlle original es guarda a part.
const ROOT = path.resolve(process.env.SITE_ROOT || path.join(__dirname, '..'));
const OUT = path.resolve(process.argv[2] || path.join(ROOT, '..', 'fundicat-site'));
const SITE = 'https://fundicat.store';
const LANGS = ['ca', 'es', 'en', 'it'];
const LOCALE = { ca: 'ca_ES', es: 'es_ES', en: 'en_GB', it: 'it_IT' };

const cfgText = fs.readFileSync(path.join(ROOT, 'js/config.js'), 'utf8');
const BACKEND = { url: /url:\s*'([^']+)'/.exec(cfgText)[1], key: /key:\s*'([^']+)'/.exec(cfgText)[1] };
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const get = async (p) => {
  const res = await fetch(`${BACKEND.url}/rest/v1/${p}`, { headers: { apikey: BACKEND.key } });
  if (!res.ok) throw new Error(`Supabase ${res.status} a ${p}`);
  return res.json();
};

// Traduccions: es carrega el mateix i18n.js que fa servir la botiga.
function loadI18N() {
  const sandbox = {
    window: {}, navigator: { language: 'ca', languages: ['ca'] }, Intl, console, setTimeout, AbortController, Date, JSON,
    location: { pathname: '/', hash: '' },
    localStorage: { getItem: () => null, setItem() {} },
    document: { documentElement: {}, querySelectorAll: () => [] },
  };
  sandbox.window.window = sandbox.window;
  vm.createContext(sandbox);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'js/i18n.js'), 'utf8'), sandbox);
  return sandbox.window.I18N;
}

// Passos de la guia: es treuen del propi app.js perquè hi hagi un sol text.
function loadGuide() {
  const src = fs.readFileSync(path.join(ROOT, 'js/app.js'), 'utf8');
  const m = /const GUIDE = (\[[\s\S]*?\n  \]);/.exec(src);
  return vm.runInNewContext(m[1]);
}

// Constants de la sorra PetroBond: surten d'app.js perquè la botiga i Google diguin el mateix.
function loadSand() {
  const src = fs.readFileSync(path.join(ROOT, 'js/app.js'), 'utf8');
  const read = (name, re) => { const m = re.exec(src); if (!m) throw new Error(`No trobo ${name} a app.js`); return vm.runInNewContext(`(${m[1]})`); };
  return {
    slugs: read('SEO_SLUGS', /const SEO_SLUGS = (\{[^}]*\});/),
    note: read('SAND_NOTE', /const SAND_NOTE = (\{[\s\S]*?\n  \});/),
    faq: read('SAND_FAQ', /const SAND_FAQ = (\{[\s\S]*?\n  \});/),
  };
}
const isPetro = (p) => p.category === 'sorres' && /petrobond/i.test(`${p.name} ${p.id} ${p.slug}`);

const write = (rel, text) => {
  const file = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, text);
};
const urlOf = (lang, kind, key) => {
  const prefix = lang === 'ca' ? '' : `/${lang}`;
  const seg = content.paths[lang];
  // La portada principal (/) és la castellana: és l'idioma per defecte de la botiga.
  if (kind === 'home') return lang === 'es' ? '/' : `/${lang}/`;
  if (kind === 'sand') return `${prefix}/${seg.sand}/`;
  if (kind === 'landing') return `${prefix}/${seg.landing}/`;
  if (kind === 'guide') return `${prefix}/${seg.guide}/`;
  return `${prefix}/${seg[kind]}/${key}/`;
};

async function main() {
  const [store, products] = await Promise.all([get('store?select=key,value'), get('products?select=data&status=eq.active&order=position.asc')]);
  const S = Object.fromEntries(store.map((r) => [r.key, r.value]));
  // Sense productes alguna cosa va malament: millor deixar les pàgines com estaven.
  if (!S.config || !products.length) throw new Error('el catàleg ha arribat buit');
  // Només s'esborren les carpetes que genera aquest mateix script dins de la carpeta de sortida.
  for (const d of ['producte', 'categoria', 'servei', 'guia', 'sorra-de-fosa', 'ca', 'es', 'en', 'it']) fs.rmSync(path.join(OUT, d), { recursive: true, force: true });
  const base = {
    config: S.config, categories: (S.categories || []).filter((c) => products.some((r) => r.data.category === c.id)), // només les que tenen productes actius
    services: S.services || [], customParts: S.customParts || [], home: S.home || {},
    products: products.map((r) => r.data), announcements: [],
  };
  const I18N = loadI18N();
  const GUIDE = loadGuide();
  const SAND = loadSand();
  const slugOf = (p) => SAND.slugs[p.id] || p.slug;
  const label = (p) => (/\d\s*kg/i.test(p.name) ? p.name : `${p.name} ${p.variant || ''}`.trim());
  const pictures = {}; // imatges de cada pàgina, per al sitemap
  const shell = fs.readFileSync(path.resolve(process.env.SEO_SHELL || path.join(ROOT, 'index.html')), 'utf8');
  const today = new Date().toISOString().slice(0, 10);

  // Catàleg ja traduït per a cada idioma (el català primer: és el que fixa l'original).
  const catalogs = {};
  for (const lang of LANGS) {
    I18N.set(lang);
    const d = JSON.parse(JSON.stringify(base));
    I18N.localizeData(d);
    catalogs[lang] = d;
  }
  const t = (lang, key, vars) => { I18N.set(lang); return I18N.t(key, vars); };
  const money = (lang, n) => new Intl.NumberFormat({ ca: 'ca-ES', es: 'es-ES', en: 'en-GB', it: 'it-IT' }[lang], { style: 'currency', currency: 'EUR' }).format(n);

  const sitemap = [];
  const alternates = (kind, key, available) => LANGS.filter((l) => available(l)).map((l) => ({ lang: l, url: SITE + urlOf(l, kind, key) }));

  // ---- Envoltori comú: la botiga amb el cap i el text preescrit ----
  function page({ lang, kind, key, title, description, body, jsonld = [], image, noindexSpa = false, mainKey }) {
    // Una variant apunta a la pàgina del producte principal: Google en veu una de sola.
    const url = SITE + urlOf(lang, kind, mainKey || key);
    const alts = alternates(kind, mainKey || key, () => true);
    const head = [
      `<title>${esc(title)}</title>`,
      `<meta name="description" content="${esc(description)}">`,
      '<meta name="robots" content="index, follow, max-image-preview:large">',
      `<link rel="canonical" href="${url}">`,
      ...alts.map((a) => `<link rel="alternate" hreflang="${a.lang}" href="${a.url}">`),
      `<link rel="alternate" hreflang="x-default" href="${SITE + urlOf('es', kind, mainKey || key)}">`,
      '<meta property="og:type" content="website">',
      '<meta property="og:site_name" content="Fundicat">',
      `<meta property="og:title" content="${esc(title)}">`,
      `<meta property="og:description" content="${esc(description)}">`,
      `<meta property="og:url" content="${url}">`,
      `<meta property="og:locale" content="${LOCALE[lang]}">`,
      `<meta property="og:image" content="${esc(image || SITE + '/marca/apple-touch-icon.png')}">`,
      '<meta name="twitter:card" content="summary_large_image">',
      ...jsonld.map((j) => `<script type="application/ld+json">${JSON.stringify(j).replace(/</g, '\\u003c')}</script>`),
    ].join('\n  ');
    let html = shell
      .replace('<html lang="ca">', `<html lang="${lang}">`)
      .replace(/<title>[\s\S]*?<\/title>\s*<meta name="description"[^>]*>/, `<base href="/">\n  ${head}`)
      .replace('<main id="main" tabindex="-1"></main>', `<main id="main" class="seo-pre" tabindex="-1">${body}</main>`)
      .replace('<body>', `<body${noindexSpa ? ' data-static="1"' : ''}>`)
      // Enllaç del peu cap a la pàgina de la sorra, en l'idioma de la pàgina.
      .replace(/<a href="[^"]*" data-sand data-i18n="([^"]*)">[^<]*<\/a>/, (_, k) => `<a href="${urlOf(lang, 'sand')}" data-sand data-i18n="${k}">${esc(t(lang, k))}</a>`);
    if (!html.includes('<base href="/">') || !html.includes(body.slice(0, 20))) throw new Error('El motlle de index.html ha canviat: revisa tools/build-seo.js');
    const rel = urlOf(lang, kind, key).replace(/^\//, '') + 'index.html';
    write(rel, html);
    if (!mainKey) sitemap.push({ kind, key, lang });
  }

  const org = {
    '@context': 'https://schema.org', '@type': 'Organization', '@id': `${SITE}/#organization`, name: 'Fundicat', url: SITE, logo: `${SITE}/marca/apple-touch-icon.png`,
    email: 'fundicatsl@gmail.com', telephone: '+34623008521',
    address: { '@type': 'PostalAddress', addressLocality: 'Manresa', addressRegion: 'Barcelona', addressCountry: 'ES' },
  };
  const crumbs = (items) => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items.map(([name, url], i) => ({ '@type': 'ListItem', position: i + 1, name, item: url })) });
  const nav = (lang) => `<p class="wrap muted small"><a href="${urlOf(lang, 'home')}">Fundicat</a></p>`;

  for (const lang of LANGS) {
    const D = catalogs[lang];
    const tt = (k, v) => t(lang, k, v);
    const H = content.home[lang];
    const L = content.landing[lang];
    const seg = content.paths[lang];

    // Variants: a les llistes surt un sol anunci per producte («Des de») i les mides a dins.
    const familyOf = (p) => D.products.filter((x) => x.id === (p.variantOf || p.id) || x.variantOf === (p.variantOf || p.id)).sort((a, b) => a.price - b.price);
    const mains = (list) => list.filter((p) => !p.variantOf || !list.some((x) => x.id === p.variantOf));
    const nameOf = (p) => (familyOf(p).length > 1 ? p.name : label(p));
    const priceOf = (p) => { const f = familyOf(p); return f.length > 1 ? `${tt('Des de')} ${money(lang, f[0].price)}` : money(lang, p.price); };
    const sizeLinks = (p, current) => (familyOf(p).length > 1 ? `<div class="sizes"><div class="sizes-row">${familyOf(p).map((x) => `<a class="size${x.id === current ? ' is-on' : ''}" href="${urlOf(lang, 'product', slugOf(x))}"><span class="size-name">${esc(x.variant || '')}</span><span class="size-price">${money(lang, x.price)}</span></a>`).join('')}</div></div>` : '');

    // ---- Portada ----
    const cats = D.categories.map((c) => `<li><a href="${urlOf(lang, 'category', c.id)}">${esc(c.name)}</a> · ${esc(c.blurb || '')}</li>`).join('');
    const svcs = D.services.map((s) => `<li><a href="${urlOf(lang, 'service', s.slug)}">${esc(s.name)}</a> · ${esc(s.short || '')}</li>`).join('');
    page({
      lang, kind: 'home', title: H.title, description: H.description, jsonld: [
        org, { '@context': 'https://schema.org', '@type': 'WebSite', url: SITE, name: 'Fundicat', inLanguage: lang, publisher: { '@id': `${SITE}/#organization` } },
      ],
      body: `<section class="wrap page-head"><h1>${esc(H.h1)}</h1><p class="lead">${esc(H.lead)}</p>
        <p><a class="btn btn-lg" href="${urlOf(lang, 'sand')}">${esc(tt(SAND.note.link))}</a></p></section>
        <section class="wrap"><h2>${esc(content.sand[lang].h1)}</h2><p>${esc(content.sand[lang].intro)}</p>
        <ul>${mains(D.products.filter(isPetro)).map((p) => `<li><a href="${urlOf(lang, 'product', slugOf(p))}">${esc(nameOf(p))}</a> · ${priceOf(p)}</li>`).join('')}</ul></section>
        <section class="wrap"><ul>${cats}</ul><ul>${svcs}</ul>
        <p><a href="${urlOf(lang, 'landing')}">${esc(L.h1)}</a> · <a href="${urlOf(lang, 'guide')}">${esc(tt('Guia de fosa en sorra'))}</a></p></section>`,
    });

    // ---- Pàgina per a joiers (aterratge) ----
    page({
      lang, kind: 'landing', noindexSpa: true, title: L.title, description: L.description,
      jsonld: [
        org,
        { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: L.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
        crumbs([['Fundicat', SITE + urlOf(lang, 'home')], [L.h1, SITE + urlOf(lang, 'landing')]]),
      ],
      body: `${nav(lang)}<article class="wrap legal"><h1>${esc(L.h1)}</h1><p class="lead">${esc(L.intro)}</p>
        ${L.sections.map(([h, ps]) => `<h2>${esc(h)}</h2>${ps.map((p) => `<p>${esc(p)}</p>`).join('')}`).join('')}
        <h2>${lang === 'ca' ? 'Preguntes freqüents' : lang === 'es' ? 'Preguntas frecuentes' : lang === 'en' ? 'Frequently asked questions' : 'Domande frequenti'}</h2>
        ${L.faq.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('')}
        <p><a class="btn" href="${urlOf(lang, 'category', 'sorres')}">${esc(L.cta)}</a> <a class="btn btn-ghost" href="${urlOf(lang, 'guide')}">${esc(L.guide)}</a></p>
        <p><a class="link" href="${urlOf(lang, 'sand')}">${esc(tt(SAND.note.link))}</a></p></article>`,
    });

    // ---- Sorra de fosa PetroBond ----
    const A = content.sand[lang];
    const formats = D.products.filter(isPetro).sort((a, b) => a.price - b.price);
    const delft = D.products.find((p) => /delft/i.test(p.name));
    pictures[`sand|`] = formats.map((p) => (p.images || [])[0]).filter(Boolean);
    const faqTitle = { ca: 'Preguntes freqüents', es: 'Preguntas frecuentes', en: 'Frequently asked questions', it: 'Domande frequenti' }[lang];
    page({
      lang, kind: 'sand', noindexSpa: true, title: `${A.title} | Fundicat`, description: A.description, image: pictures[`sand|`][0],
      jsonld: [
        org,
        { '@context': 'https://schema.org', '@type': 'ItemList', name: A.h1, itemListElement: formats.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: label(p), url: SITE + urlOf(lang, 'product', slugOf(p)) })) },
        { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: A.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
        crumbs([['Fundicat', SITE + urlOf(lang, 'home')], [A.h1, SITE + urlOf(lang, 'sand')]]),
      ],
      body: `${nav(lang)}<article class="wrap legal sand-page"><h1>${esc(A.h1)}</h1><p class="lead">${esc(A.intro)}</p>
        <h2>${esc(A.formats)}</h2>
        ${mains(formats).map((p) => `<div class="sand-one">${(p.images || [])[0] ? `<a href="${urlOf(lang, 'product', slugOf(p))}"><img src="${esc(p.images[0])}" alt="${esc(`${tt(SAND.note.title)}: ${nameOf(p)}`)}" loading="lazy"></a>` : ''}<div><a href="${urlOf(lang, 'product', slugOf(p))}"><b>${esc(nameOf(p))}</b></a><p>${priceOf(p)}</p>${sizeLinks(p)}</div></div>`).join('')}
        ${A.sections.map(([h, ps]) => `<h2>${esc(h)}</h2>${ps.map((x) => `<p>${esc(x)}</p>`).join('')}${delft && /delft/i.test(h) ? `<p><a class="link" href="${urlOf(lang, 'product', slugOf(delft))}">${esc(label(delft))}</a></p>` : ''}`).join('')}
        <h2>${faqTitle}</h2>
        ${A.faq.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('')}
        <p><a class="btn" href="${urlOf(lang, 'category', 'sorres')}">${esc(L.cta)}</a> <a class="btn btn-ghost" href="${urlOf(lang, 'guide')}">${esc(L.guide)}</a></p></article>`,
    });

    // ---- Guia ----
    page({
      lang, kind: 'guide', title: `${tt('Guia de fosa en sorra')} | Fundicat`, description: tt('Sis passos per a la primera colada amb PetroBond. Treballa sempre amb ulleres, guants i bona ventilació.'),
      jsonld: [crumbs([['Fundicat', SITE + urlOf(lang, 'home')], [tt('Guia de fosa en sorra'), SITE + urlOf(lang, 'guide')]])],
      body: `${nav(lang)}<section class="wrap page-head"><h1>${esc(tt('Guia de fosa en sorra'))}</h1><p class="lead">${esc(tt('Sis passos per a la primera colada amb PetroBond. Treballa sempre amb ulleres, guants i bona ventilació.'))}</p></section>
        <section class="wrap guide">${GUIDE.map(([h, p], i) => `<article class="guide-step"><span class="n">${esc(tt('Pas {n}', { n: i + 1 }))}</span><h3>${esc(tt(h))}</h3><p>${esc(tt(p))}</p></article>`).join('')}</section>
        <p class="wrap"><a class="link" href="${urlOf(lang, 'sand')}">${esc(tt(SAND.note.link))}</a></p>`,
    });

    // ---- Categories ----
    for (const c of D.categories) {
      const items = D.products.filter((p) => p.category === c.id);
      page({
        lang, kind: 'category', key: c.id, title: `${c.name} | Fundicat`, description: c.blurb || c.name,
        jsonld: [crumbs([['Fundicat', SITE + urlOf(lang, 'home')], [c.name, SITE + urlOf(lang, 'category', c.id)]])],
        body: `${nav(lang)}<section class="wrap page-head"><h1>${esc(c.name)}</h1><p class="lead">${esc(c.blurb || '')}</p>
          ${c.id === 'sorres' ? `<p><a class="link" href="${urlOf(lang, 'sand')}">${esc(tt(SAND.note.link))}</a></p>` : ''}</section>
          <section class="wrap"><ul>${mains(items).map((p) => `<li><a href="${urlOf(lang, 'product', slugOf(p))}">${esc(nameOf(p))}</a> · ${priceOf(p)}</li>`).join('')}</ul></section>`,
      });
    }

    // ---- Productes ----
    for (const p of D.products) {
      const full = `${p.name} ${p.variant || ''}`.trim();
      const cat = D.categories.find((c) => c.id === p.category);
      const slug = slugOf(p);
      const url = SITE + urlOf(lang, 'product', slug);
      const seo = content.products[lang]?.[p.id];
      const petro = isPetro(p);
      const fam = familyOf(p);
      const byWeight = [...fam].sort((a, b) => (Number(a.weight) || 0) - (Number(b.weight) || 0));
      const fill = (s) => s.replace('{price}', money(lang, p.price)).replace('{min}', byWeight[0]?.variant || '').replace('{max}', byWeight[byWeight.length - 1]?.variant || '').replace('{from}', money(lang, fam[0]?.price ?? p.price));
      const desc = seo ? fill(seo[1]) : [p.short, `${money(lang, p.price)}.`].filter(Boolean).join(' ');
      const mainOfSand = petro && !p.variantOf;
      const faq = SAND.faq[lang];
      pictures[`product|${slug}`] = p.images || [];
      const img = (p.images || [])[0];
      const ld = {
        '@context': 'https://schema.org', '@type': 'Product', name: full, description: [p.short, ...(p.description || [])].filter(Boolean).join(' '), sku: p.sku, brand: { '@type': 'Brand', name: 'Fundicat' },
        ...(img ? { image: p.images } : {}),
        ...(petro ? { color: tt('Vermell'), material: 'PetroBond' } : {}),
        offers: {
          '@type': 'Offer', url, priceCurrency: 'EUR', price: Number(p.price).toFixed(2), itemCondition: 'https://schema.org/NewCondition', seller: { '@id': `${SITE}/#organization` },
          availability: Number(p.stock) > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
          hasMerchantReturnPolicy: { '@type': 'MerchantReturnPolicy', applicableCountry: 'ES', returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow', merchantReturnDays: 14, returnMethod: 'https://schema.org/ReturnByMail' },
        },
      };
      // Un producte amb mides: Google rep el grup sencer (nom, mides i preus de cadascuna).
      const offerOf = (x) => ({ ...ld.offers, url: SITE + urlOf(lang, 'product', slugOf(x)), price: Number(x.price).toFixed(2), availability: Number(x.stock) > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock' });
      const group = !p.variantOf && fam.length > 1 ? {
        '@context': 'https://schema.org', '@type': 'ProductGroup', name: petro ? `${tt(SAND.note.title)} PetroBond` : p.name, description: ld.description, url, brand: ld.brand, productGroupID: p.id,
        ...(img ? { image: p.images } : {}), variesBy: ['https://schema.org/size'],
        hasVariant: byWeight.map((x) => ({ '@type': 'Product', name: `${petro ? `${tt(SAND.note.title)} PetroBond` : x.name} ${x.variant}`, sku: x.sku, size: x.variant, description: ld.description, image: (x.images || [])[0] || img, ...(petro ? { color: ld.color, material: ld.material } : {}), offers: offerOf(x) })),
      } : null;
      const faqLd = mainOfSand ? { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) } : null;
      const parent = p.variantOf && D.products.find((x) => x.id === p.variantOf);
      page({
        lang, kind: 'product', key: slug, mainKey: parent ? slugOf(parent) : undefined, title: seo ? fill(seo[0]) : `${full} | Fundicat`, description: desc, image: img, jsonld: [group || ld, ...(faqLd ? [faqLd] : []), org, crumbs([['Fundicat', SITE + urlOf(lang, 'home')], [cat?.name || '', SITE + urlOf(lang, 'category', p.category)], [full, url]])],
        body: `${nav(lang)}<section class="wrap pdp"><div class="pdp-info"><h1>${esc(petro ? `${tt(SAND.note.title)} PetroBond` : p.name)}</h1><p class="muted">${esc(p.variant || '')}</p>
          ${img ? `<img class="seo-img" src="${esc(img)}" alt="${esc(petro ? `${tt(SAND.note.title)}: ${label(p)}` : full)}">` : ''}
          ${sizeLinks(p, p.id)}
          <p class="price">${money(lang, p.price)}</p><p>${esc(Number(p.stock) > 0 ? tt('En estoc.') : '')}</p>
          ${(p.description || []).map((d) => `<p>${esc(d)}</p>`).join('')}
          <dl>${Object.entries(p.specs || {}).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
          ${petro ? `<div class="sand-note"><h2>${esc(tt(SAND.note.title))}</h2><p>${esc(tt(SAND.note.text))}</p><ul>${SAND.note.points.map((x) => `<li>${esc(tt(x))}</li>`).join('')}</ul><a class="link" href="${urlOf(lang, 'sand')}">${esc(tt(SAND.note.link))}</a></div>` : ''}
          ${mainOfSand ? `<div class="sand-faq"><h2>${esc(faq.title)}</h2>${faq.items.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('')}</div>` : ''}
          <p><a class="btn btn-lg" href="/#/producte/${esc(p.slug)}">${esc(tt('Afegeix a la cistella'))}</a></p></div></section>`,
      });
      // L'adreça antiga continua funcionant (la pàgina diu quina és la bona).
      if (slug !== p.slug) {
        const old = urlOf(lang, 'product', p.slug).slice(1);
        write(`${old}index.html`, fs.readFileSync(path.join(OUT, urlOf(lang, 'product', slug).slice(1), 'index.html'), 'utf8'));
      }
    }

    // ---- Serveis ----
    for (const s of D.services) {
      const url = SITE + urlOf(lang, 'service', s.slug);
      page({
        lang, kind: 'service', key: s.slug, title: `${s.name} | Fundicat`, description: s.short || s.lead,
        jsonld: [{ '@context': 'https://schema.org', '@type': 'Service', name: s.name, description: s.lead, provider: { '@id': `${SITE}/#organization` }, areaServed: 'ES', url }, org,
          crumbs([['Fundicat', SITE + urlOf(lang, 'home')], [s.name, url]])],
        body: `${nav(lang)}<section class="wrap page-head"><h1>${esc(s.name)}</h1><p class="lead">${esc(s.lead || '')}</p>
          <ul>${(s.points || []).map((pt) => `<li><b>${esc(pt[0])}</b> ${esc(pt[1] || '')}</li>`).join('')}</ul>
          <p><a class="btn btn-lg" href="/#/servei/${esc(s.slug)}">${esc(tt('Demana pressupost'))}</a></p></section>`,
      });
    }
  }

  // ---- sitemap, robots, 404 ----
  const entries = {};
  for (const e of sitemap) (entries[`${e.kind}|${e.key || ''}`] ||= []).push(e.lang);
  const xml = Object.entries(entries).map(([k, langs]) => {
    const [kind, key] = k.split('|');
    const alts = langs.map((l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${SITE + urlOf(l, kind, key)}"/>`).join('') + `<xhtml:link rel="alternate" hreflang="x-default" href="${SITE + urlOf('es', kind, key)}"/>`;
    const imgs = (pictures[`${kind}|${key}`] || []).map((src) => `<image:image><image:loc>${esc(src)}</image:loc></image:image>`).join('');
    return langs.map((l) => `<url><loc>${SITE + urlOf(l, kind, key)}</loc><lastmod>${today}</lastmod>${alts}${imgs}</url>`).join('\n');
  }).join('\n');
  write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${xml}\n</urlset>\n`);
  write('robots.txt', `User-agent: *\nAllow: /\nDisallow: /admin.html\nDisallow: /marca.html\n\nSitemap: ${SITE}/sitemap.xml\n`);
  write('404.html', `<!doctype html><html lang="ca"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>Fundicat</title><meta http-equiv="refresh" content="0; url=/"></head><body><a href="/">Fundicat</a></body></html>\n`);
  // /es/ continua existint per als enllaços antics; la pàgina bona és «/».
  write('es/index.html', fs.readFileSync(path.join(OUT, 'index.html'), 'utf8'));

  // Productes per a Google Merchant Center (fitxes gratuïtes a Google Shopping), en castellà.
  const feed = catalogs.es.products.filter((p) => (p.images || []).length && Number(p.price) > 0 && !(p.variantOf && catalogs.es.products.some((x) => x.id === p.variantOf))).map((p) => {
    const seo = content.products.es[p.id];
    const title = isPetro(p) && !p.variantOf ? `Arena roja de fundición PetroBond ${p.variant} para moldes de aluminio, bronce y plata` : seo ? seo[0].replace(' | Fundicat', '') : `${p.name} ${p.variant || ''}`.trim();
    const text = [p.short, ...(p.description || [])].filter(Boolean).join(' ');
    const f = {
      id: p.id, title, description: text || title, link: SITE + urlOf('es', 'product', slugOf(p)), image_link: p.images[0],
      availability: Number(p.stock) > 0 ? 'in_stock' : 'out_of_stock', price: `${Number(p.price).toFixed(2)} EUR`,
      condition: 'new', brand: 'Fundicat', identifier_exists: 'no',
      ...(p.weight ? { shipping_weight: `${p.weight} kg` } : {}),
      ...(isPetro(p) ? { color: 'Rojo', material: 'PetroBond' } : {}),
    };
    return `<item>${Object.entries(f).map(([k, v]) => `<g:${k}>${esc(v)}</g:${k}>`).join('')}</item>`;
  });
  write('feed-google.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0"><channel><title>Fundicat</title><link>${SITE}</link><description>Fundicat</description>\n${feed.join('\n')}\n</channel></rss>\n`);
  console.log(`SEO: ${sitemap.length} pàgines en ${LANGS.length} idiomes -> ${OUT}`);
}

main().catch((e) => { console.error('ERROR del SEO:', e.message); process.exit(1); });
