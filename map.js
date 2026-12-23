{
setup();
const $ = id => document.getElementById(id), byId = Object.fromEntries(COUNTRIES.map(c => [c.id, c]));
/* Answers run from easiest to most preparation: light plain, middle striped, dark dotted. */
const TOPICS = tr({
  paper:['Used toilet paper','Where can you flush the paper?',['F','M','B']],
  type:['Sit or squat','Where will you need to squat?',['S','X','Q']],
  clean:['Paper or water','Where do people wash with water?',['P','X','W']],
  supply:['Paper supplied','Where should you bring your own paper?',['Y','M','N']],
  seat:['Toilet seats','Where might the seat be missing?',['Y','N']],
  pay:['Cost','Where do you pay to go?',['F','S','P']]
});
const level = (t, c) => { const o = TOPICS[t][2], i = o.indexOf(c[t].v); return o.length === 2 ? i * 2 : i; };
const defs = (p, s) => `<defs><pattern patternTransform="scale(${s})" id="${p}1" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M0 0h5v5H0z" fill="#3d85c6"/><path d="M-1 6L6-1M-1 1l2-2M4 6l2-2" stroke="#fff" stroke-width="1"/></pattern>
  <pattern patternTransform="scale(${s})" id="${p}2" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M0 0h5v5H0z" fill="#3b0f3f"/><circle cx="2.5" cy="2.5" r=".9" fill="#fff"/></pattern></defs>`;
/* "l" patterns follow the zoom; "k" ones belong to the legend. */
const fill = (i, p = 'l') => i ? `url(#${p}${i})` : '#fbc531';

$('map').innerHTML = `<svg id="svg" role="group" aria-label="${T('World map. Use Tab to move between countries, or read the list below.')}">${defs('l', 1)}${defs('k', 1.5)}
  <path class="other" d="${OTHER_LAND}"/>${COUNTRIES.map(c => `<path class="land" data-id="${c.id}" tabindex="0" role="button" d="${SHAPES[c.id]}"/>`).join('')}
  ${COUNTRIES.filter(c => CENTRES[c.id][2] < 12).map(c => `<circle class="land dot" data-id="${c.id}" cx="${CENTRES[c.id][0]}" cy="${CENTRES[c.id][1]}"/>`).join('')}</svg>`;
$('topic').innerHTML = Object.entries(TOPICS).map(([k,t]) => `<option value="${k}">${t[0]}</option>`).join('');
$('view').innerHTML = Object.keys(VIEWS).map(v => `<option value="${v}">${T(v)}</option>`).join('');
const POINTS = Object.fromEntries(COUNTRIES.map(c => [c.id, SHAPES[c.id].match(/-?[\d.]+,-?[\d.]+/g).map(p => p.split(',').map(Number))]));
const lands = [...document.querySelectorAll('.land')], svg = $('svg');
let picked = '';

function draw(){
  const t = $('topic').value, [, title, order] = TOPICS[t];
  $('title').textContent = title;
  for (const el of lands) { const c = byId[el.dataset.id]; el.style.fill = fill(level(t, c)); el.classList.toggle('dark', level(t, c) === 2); if (el.matches('path')) el.setAttribute('aria-label', `${c.name}: ${LABEL[t][c[t].v]}${c[t].sourced ? '' : T(' (unsourced)')}`); }
  const li = (f, s, cls = '') => `<li><svg viewBox="0 0 34 22" aria-hidden="true"><rect class="${cls}" x="1" y="1" width="32" height="20" rx="4" style="fill:${f}"/></svg>${s}</li>`;
  $('legend').innerHTML = order.map((v, i) => li(fill(order.length === 2 ? i * 2 : i, 'k'), LABEL[t][v])).join('') + li('#fff', T('Not in the guide'), 'none');
  $('list').innerHTML = order.map(v => { const r = COUNTRIES.filter(c => c[t].v === v);
    return `<div><h3>${LABEL[t][v]} (${r.length})</h3><p>${r.map(c => c.name + mark(c[t])).join(', ')}</p></div>`; }).join('');
  info();
}
function zoom(){
  $('tip').hidden = true;
  const [x,y,w,h] = VIEWS[$('view').value]; svg.setAttribute('viewBox', `${x} ${y} ${w} ${h}`);
  const px = w / svg.clientWidth; // map units in one screen pixel: keeps patterns and dots the same size on screen
  for (const id of ['l1','l2']) $(id).setAttribute('patternTransform', `scale(${1.5 * px})`);
  // Countries outside the zoomed view cannot be seen, so leave them out of the Tab order too.
  for (const el of lands) if (el.matches('path')) { const seen = POINTS[el.dataset.id].some(([a,b]) => a >= x && a <= x + w && b >= y && b <= y + h); el.setAttribute('tabindex', seen ? 0 : -1); el.toggleAttribute('aria-hidden', !seen); if (!seen) el.setAttribute('aria-hidden', 'true'); }
  document.querySelectorAll('.dot').forEach(d => d.setAttribute('r', 5 * px));
}
function info(){
  const c = byId[picked], t = $('topic').value;
  lands.forEach(l => l.classList.toggle('on', l.dataset.id === picked));
  lands.forEach(l => l.matches('path') && l.setAttribute('aria-pressed', l.dataset.id === picked));
  $('info').innerHTML = !c ? `<p>${T('Choose a country on the map to see its details.')}</p>`
    : `<h2 tabindex="-1">${c.name}</h2><dl>${Object.keys(TOPICS).map(k => `<div${k === t ? ' class="now"' : ''}><dt>${TOPICS[k][0]}</dt><dd>${LABEL[k][c[k].v]}${mark(c[k])}</dd></div>`).join('')}</dl><p><a href="index.html?to=${c.id}">${T('Compare {c} with home', {c:c.name})}</a></p><button type="button" class="skip" id="back">${T('Back to the map')}</button>`;
}
/* From the keyboard, focus moves to the details, and "Back to the map" returns to the same country. */
const pick = (e, keys) => { const id = e.target.dataset?.id; if (!id) return; picked = id; info();
  if (keys) $('info').querySelector('h2').focus(); else $('said').textContent = T('{c}. Details are below the map.', {c:byId[id].name}); };
$('info').onclick = e => { if (e.target.id === 'back') { const l = svg.querySelector(`path[data-id="${picked}"]`); if (l.getAttribute('tabindex') === '-1') { $('view').value = 'World'; zoom(); } l.focus(); } };
svg.onclick = e => pick(e, e.detail === 0);
svg.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(e, true); } };
const tip = $('tip');
svg.onpointermove = e => { const c = byId[e.target.dataset?.id]; if (!c || e.pointerType === 'touch') { tip.hidden = true; return; }
  const t = $('topic').value, b = tip.parentNode.getBoundingClientRect(); tip.hidden = false; tip.textContent = `${c.name}: ${LABEL[t][c[t].v].toLowerCase()}`;
  const x = e.clientX - b.left; tip.style.top = e.clientY - b.top + 18 + 'px'; tip.style.left = Math.max(4, Math.min(x + 12, b.width - tip.offsetWidth - 6)) + 'px'; };
svg.onpointerleave = () => tip.hidden = true;
$('topic').onchange = draw; $('view').onchange = zoom;
const ro = new ResizeObserver(zoom); ro.observe($('map'));
draw(); zoom();
}
