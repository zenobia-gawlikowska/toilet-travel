/* Language and theme, shared by every page. Loaded in <head> so the theme is set before anything is drawn. */
const store = { get(k){ try { return localStorage.getItem(k); } catch { return null; } }, set(k, v){ try { localStorage.setItem(k, v); } catch {} } };
const LANG = [new URLSearchParams(location.search).get('lang'), store.get('lang'), (navigator.language || '').slice(0, 2)].find(l => l === 'en' || l === 'pl') || 'en';
document.documentElement.lang = LANG;
{ const t = store.get('theme'); if (t === 'dark' || t === 'light') document.documentElement.dataset.theme = t; }

/* T('Text with {name}', {name}) gives the text in the current language. English is the key; Polish is in pl.js. */
const MISSING = new Set();
function T(s, v = {}){
  if (LANG === 'pl') { if (s in PL) s = PL[s]; else MISSING.add(s); }
  return s.replace(/\{(\w+)\}/g, (m, k) => k in v ? v[k] : m);
}
/* tr() translates every known string inside arrays and objects, and leaves codes, links and names alone. */
function tr(x){
  if (LANG === 'en') return x;
  if (typeof x === 'string') { if (x in PL) return PL[x]; if (/[a-z] [a-z]/.test(x) && !/^[<\/]|^https?:/.test(x)) MISSING.add(x); return x; }
  if (Array.isArray(x)) return x.map(tr);
  if (x && typeof x === 'object') return Object.fromEntries(Object.entries(x).map(([k, v]) => [k, tr(v)]));
  return x;
}
/* Polish has three plural forms: 1 kraj, 2 kraje, 5 krajów. English uses the first two. */
const plural = (n, one, few, many) => n === 1 ? one : LANG === 'en' ? few : n % 10 > 1 && n % 10 < 5 && (n % 100 < 12 || n % 100 > 14) ? few : many;
/* The asterisk for unsourced values, with words for screen readers. */
const mark = x => x.sourced ? '' : `<span aria-hidden="true">*</span><span class="sr">${T(' (unsourced)')}</span>`;
/* A source link. Source titles are always in English. */
const cite = k => `<a lang="en" href="${SOURCES[k][1]}">${SOURCES[k][0]}</a>`;
const plain = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ł/g, 'l');

function setup(){
  if (LANG === 'pl') {
    for (const el of document.querySelectorAll('[data-t]')) { const h = PL_PAGE[el.dataset.t]; if (h) el.innerHTML = h; else MISSING.add('page:' + el.dataset.t); }
    for (const el of document.querySelectorAll('[placeholder]')) el.placeholder = T(el.placeholder);
    for (const el of document.querySelectorAll('nav[aria-label]')) el.setAttribute('aria-label', T('Sections'));
    document.title = T(document.title);
    const names = new Intl.DisplayNames('pl', {type:'region'});
    for (const c of COUNTRIES) { c.en = c.name; c.name = {ZA:'RPA', HK:'Hongkong'}[c.id] || names.of(c.id); for (const n of c.notes) n.t = T(n.t); }
    Object.assign(LABEL, tr(LABEL)); Object.assign(KIND_NAMES, tr(KIND_NAMES));
    for (const p of Object.values(PHOTOS)) { p[2] = T(p[2]); if (p[3]) p[3] = T(p[3]); }
    for (const p of Object.values(PIPES)) p.text = T(p.text);
  }
  COUNTRIES.sort((a, b) => a.name.localeCompare(b.name, LANG));

  const lang = document.getElementById('lang'), theme = document.getElementById('theme'), root = document.documentElement, sys = matchMedia('(prefers-color-scheme: dark)');
  lang.textContent = LANG === 'pl' ? 'English' : 'Polski'; lang.lang = LANG === 'pl' ? 'en' : 'pl';
  lang.onclick = () => { const l = lang.lang, u = new URL(location.href); store.set('lang', l); u.searchParams.set('lang', l); if (/^#(main|asList)$/.test(u.hash)) u.hash = ''; /* skip links would take the focus */ try { sessionStorage.setItem('focus', 'lang'); } catch {} location.replace(u); };
  try { if (sessionStorage.getItem('focus')) { sessionStorage.removeItem('focus'); lang.focus({preventScroll:true}); } } catch {} // keep keyboard users where they were
  const dark = () => (root.dataset.theme || (sys.matches ? 'dark' : 'light')) === 'dark';
  const name = () => theme.textContent = T(dark() ? 'Light mode' : 'Dark mode');
  theme.onclick = () => { root.dataset.theme = dark() ? 'light' : 'dark'; store.set('theme', root.dataset.theme); name(); };
  sys.addEventListener('change', name); name();
}
