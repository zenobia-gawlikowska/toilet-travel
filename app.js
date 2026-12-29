{
setup();
const $ = id => document.getElementById(id), byId = Object.fromEntries(COUNTRIES.map(c => [c.id, c]));
const RULE = tr({
  paper:{
    B:['Put used paper in the bin, not the toilet','Paper can block the drain. Fold it, drop it in the bin beside the toilet and close the lid.'],
    M:['Check before you flush paper','It varies by building. If there is a bin beside the toilet or a sign on the wall, use the bin.'],
    F:['Flush your toilet paper','Paper goes down the toilet. Any bin is for pads, wipes and packaging.']},
  type:{
    Q:['Be ready to squat','Most public toilets are pans set in the floor. Feet on the footrests, face the hood, stay close to the front.'],
    X:['You may meet a squat toilet','Both kinds are in use. Stand on the footrests of a squat toilet, but never on a seat. Try other cubicles if you want to sit.'],
    S:['Sit on it. Do not stand on it','Toilets are made for sitting. Feet on the seat can break it, or the bowl, under you.']},
  clean:{
    W:['Expect to wash with water','Water does the cleaning and paper is only for drying. Dry off before you dress.'],
    X:['You may wash with water as well as paper','You will often find both. Paper on its own is fine if you prefer it.'],
    P:['Expect paper only','There is usually no hose or bidet. If you prefer water, carry a small bottle or travel bidet.']},
  supply:{
    N:['Bring your own paper','Assume public toilets have none. Check before you sit or squat.'],
    M:['Carry a pack of tissues','Paper is not guaranteed, especially in public toilets.'],
    Y:['Paper is normally there','Toilets usually supply it. A spare tissue still helps.']},
  seat:{
    N:['There may be no toilet seat','Public toilets often have a bare rim. Hover, or wipe it and line it with paper.'],
    Y:['Expect a normal seat','Sit-down toilets normally have one.']},
  pay:{
    P:['Keep small change for the toilet','You often pay at the door, at a turnstile or to an attendant.'],
    S:['Some toilets charge','Keep a few coins, mainly for stations and busy places.'],
    F:['Most toilets are free','You rarely need coins.']}
});
const TOOL = tr({
  hose:['Try the hose gently first','Point it into the bowl and press softly to test the pressure. Aim from front to back.'],
  bucket:['Use the bucket and dipper','Scoop clean water to wash, then pour several scoops into the pan to flush. Refill it for the next person.'],
  bidet:['That second basin is a bidet','It is for washing after you use the toilet. Never flush or drop paper in it.'],
  washlet:['Find the stop button first','Electronic seats spray and dry. Stay seated until the spray has stopped.'],
  nozzle:['Find the tap for the built-in jet','A small pipe in the bowl sprays water when you open a tap beside you. Open it slowly.']
});

const esc = s => s.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
const photo = (k, cap = '') => { const p = PHOTOS[k]; return `<figure class="ph"><img src="photos/${k}.jpg" alt="${esc(p[2])}" loading="lazy"><figcaption>${cap ? cap + ' ' : ''}${p[3] ? p[3] + '. ' : ''}${T('Photo')}: <a href="${p[1]}">${esc(p[0])}</a></figcaption></figure>`; };
const OFTEN = tr({c:'Common',s:'Sometimes',r:'Mainly rural or remote'});

/* Scene: what the cubicle looks like */
function scene(c){
  const t = c.type.v, b = c.paper.v, two = t === 'X', o = [];
  const E = 'stroke="var(--edge)" stroke-width="3" stroke-linejoin="round"';
  const sit = x => `<g transform="translate(${x} 0)"><ellipse cx="62" cy="292" rx="66" ry="8" fill="#0003"/>
    <path d="M22 112h80v84H22z" fill="var(--china)" ${E}/><path d="M82 114h18v80H82z" fill="var(--shade)"/><rect x="16" y="102" width="92" height="14" rx="5" fill="var(--china)" ${E}/><circle cx="62" cy="109" r="4" fill="var(--water)" ${E}/>
    <path d="M10 208h104q0 44-30 56l4 28H36l4-28Q10 252 10 208z" fill="var(--china)" ${E}/><path d="M112 212q-2 40-30 51l4 27H72q8-46 28-78z" fill="var(--shade)"/>
    ${c.seat.v==='N' ? `<ellipse cx="62" cy="208" rx="52" ry="13" fill="var(--china)" ${E}/><ellipse cx="62" cy="208" rx="40" ry="7" fill="var(--water)"/>`
      : `<ellipse cx="62" cy="206" rx="58" ry="16" fill="#1553b5" ${E}/><ellipse cx="62" cy="206" rx="36" ry="8" fill="var(--water)" ${E}/>`}</g>`;
  const squat = x => `<g transform="translate(${x} 0)"><path d="M14 236h100l20 56H-6z" fill="var(--china)" ${E}/><path d="M22 242l-14 44h24l6-44zM106 242l14 44H96l-6-44z" fill="var(--shade)"/>
    <path d="M22 250h12M20 260h13M17 270h14M94 250h12M95 260h13M97 270h14" stroke="var(--edge)" stroke-width="2"/>
    <path d="M50 246h28l8 38q-22 8-44 0z" fill="var(--water)" ${E}/><path d="M46 252q0-26 18-26t18 26z" fill="var(--china)" ${E}/>
    <path d="M64 226V120" stroke="var(--shade)" stroke-width="7"/><rect x="34" y="84" width="60" height="38" rx="5" fill="var(--china)" ${E}/></g>`;
  if (two) o.push(sit(20), squat(172)); else o.push(t === 'S' ? sit(84) : squat(84));
  // paper roll
  const rx = two ? 158 : 232;
  o.push(c.supply.v === 'Y' ? `<path d="M${rx-22} 146h40v46h-40z" fill="var(--china)" ${E}/><circle cx="${rx-2}" cy="146" r="22" fill="var(--china)" ${E}/><circle cx="${rx-2}" cy="146" r="7" fill="var(--edge)"/>`
    : `<circle cx="${rx-2}" cy="146" r="${two?18:22}" fill="none" stroke="var(--ink)" stroke-width="3" stroke-dasharray="6 5"/><text x="${rx-2}" y="152" text-anchor="middle">?</text>`);
  // bin
  if (b !== 'F') o.push(`<path d="M318 236h52l-6 56h-40z" fill="${b==='B'?'#c8152b':'var(--china)'}" ${E}/><path d="M312 224h64v13h-64z" fill="var(--shade)" ${E}/><path d="M336 224q0-22 10-30t14 12-6 18" fill="var(--china)" ${E}/>`);
  if (['hose','nozzle'].includes(c.tool)) o.push(`<path d="M340 150q44 50 0 62t-30-50" fill="none" stroke="var(--shade)" stroke-width="7"/><path d="M328 112h24l-5 40h-14z" fill="var(--china)" ${E}/><path d="M322 100h30v14h-30z" fill="var(--shade)" ${E}/>`);
  if (c.tool === 'bucket') o.push(`<path d="M306 140h60l-7 48h-46z" fill="#1553b5" ${E}/><ellipse cx="336" cy="140" rx="30" ry="8" fill="var(--water)" ${E}/><path d="M340 138l40-22" stroke="var(--edge)" stroke-width="7"/><path d="M322 124h24v16h-24z" fill="var(--china)" ${E}/><path d="M298 190h78" stroke="var(--edge)" stroke-width="5"/>`);
  if (c.tool === 'washlet') o.push(`<rect x="300" y="108" width="82" height="46" rx="7" fill="var(--china)" ${E}/><circle cx="318" cy="131" r="8" fill="#c8152b"/><circle cx="341" cy="131" r="8" fill="var(--water)"/><circle cx="364" cy="131" r="8" fill="#f3aaa4"/>`);
  if (c.tool === 'bidet') o.push(`<path d="M${b==='F'?290:238} 226h72q0 32-22 40v26h-28v-26q-22-8-22-40z" transform="${two?'translate(16 0)':''}" fill="var(--china)" ${E}/>`);
  if (c.pay.v === 'P') o.push(`<rect x="300" y="30" width="82" height="46" rx="6" fill="var(--floor)"/><circle cx="341" cy="53" r="15" fill="#ffd24a"/><path d="M341 45v16" stroke="var(--edge)" stroke-width="4"/>`);
  return `<svg viewBox="0 20 400 280" role="img" aria-label="${T('{c}: {t} toilet, used paper: {p}', {c:c.name, t:LABEL.type[t].toLowerCase(), p:LABEL.paper[b].toLowerCase()})}">${o.join('')}</svg>`;
}

/* Door signs: figures unless the country uses other shapes or colours. */
const SYM = {
  man:'<circle cx="20" cy="7" r="5"/><path d="M12 14h16v13h-3v12h-4V28h-2v11h-4V27h-3z"/>', woman:'<circle cx="20" cy="7" r="5"/><path d="M15 14h10l7 16h-6v9h-4v-9h-4v9h-4v-9H8z"/>',
  down:'<path d="M4 7h32L20 35z"/>', up:'<path d="M4 34h32L20 6z"/>', circle:'<circle cx="20" cy="20" r="15"/>',
  sun:'<circle cx="20" cy="20" r="8"/><path d="M20 3v7M20 30v7M3 20h7M30 20h7M8 8l5 5M27 27l5 5M32 8l-5 5M13 27l-5 5" stroke="currentColor" stroke-width="3"/>', moon:'<path d="M26 5a16 16 0 1 0 8 25A14 14 0 0 1 26 5z"/>'
};
const sym = (k, woman) => { const c = {blue:'#1553b5', red:'#b01224'}[k], s = c || !k ? (woman ? 'woman' : 'man') : k; return `<svg class="door${c ? ' tint' : ''}" viewBox="0 0 40 42" aria-hidden="true"${c ? ` style="color:${c}"` : ''}><g fill="currentColor">${SYM[s]}</g></svg>`; };
function doors(c){
  const [words, , s, notes] = DOORS[c.id], pair = s.split(' ');
  const side = i => words.split('|').map(w => { const [, l, m, f] = w.match(/^(\S+) (.+)\/(.+)$/); return `<bdi lang="${l}">${[m, f][i]}</bdi>`; }).join('<br>');
  return `<h3 style="margin-top:26px">${T('Which door is yours?')}</h3><dl class="doors">${['Men', 'Women'].map((n, i) => `<div>${sym(pair[i] || '', i)}<dt>${T(n)}</dt><dd>${side(i)}</dd></div>`).join('')}</dl>
    ${notes ? `<ul>${notes.split('|').map(n => `<li>${T(n)}</li>`).join('')}</ul>` : ''}<p class="small"><a href="#signs">${T('Signs that confuse travellers')}</a></p>`;
}

let ready = false; // the short summary is announced on changes, not on page load
function compare(){
  const a = byId[$('from').value], b = byId[$('to').value];
  $('sceneA').innerHTML = scene(a); $('sceneB').innerHTML = scene(b);
  $('capA').textContent = a.name + ': ' + LABEL.paper[a.paper.v].toLowerCase(); $('capB').textContent = b.name + ': ' + LABEL.paper[b.paper.v].toLowerCase();
  // Sections about one country show only when it is the destination.
  for (const el of document.querySelectorAll('[data-only]')) el.hidden = el.dataset.only !== b.id;
  const keys = Object.keys(RULE), diff = [], same = [];
  for (const k of keys) (a[k].v === b[k].v ? same : diff).push(k);
  const item = k => { const r = RULE[k][b[k].v];
    return `<li><h3>${r[0]}</h3><p>${r[1]}</p><p class="was">${T('In {c}', {c:a.name})}: ${LABEL[k][a[k].v].toLowerCase()}</p></li>`; };
  let list = diff.map(item);
  if (b.tool && b.tool !== a.tool) { const r = TOOL[b.tool]; list.splice(diff.filter(k => ['paper','type','clean'].includes(k)).length, 0, `<li><h3>${r[0]}</h3><p>${r[1]}</p></li>`); }
  const n = list.length, pack = ['Hand sanitiser'];
  if (b.supply.v !== 'Y') pack.unshift('Tissues or a flattened toilet roll');
  if (b.paper.v !== 'F') pack.push('Small bags for used paper');
  if (b.pay.v !== 'F') pack.push('Coins and small notes');
  if (b.type.v !== 'S') pack.push('Shoes with grip, and trousers you can roll up');
  if (b.clean.v === 'P' && a.clean.v !== 'P') pack.push('A travel bidet or small water bottle');
  if (b.clean.v === 'W') pack.push('A small quick-dry towel');
  const p = PIPES[b.id], all = [...keys.map(k => b[k].sourced)], got = all.filter(Boolean).length;
  const at = {c:b.name, n};
  const head = a === b ? T('Toilets in {c}', at) : n ? T(plural(n, '{n} thing changes in {c}', '{n} things change in {c}', '{n} things change in {c} '), at) : T('{c} works like home', at);
  const sum = b.paper.v !== a.paper.v ? {B:'The big one: do not flush toilet paper.',M:'The big one: look for a bin before you flush paper.',F:'The big one: here, toilet paper goes down the toilet.'}[b.paper.v]
    : {B:'As at home, toilet paper goes in the bin.',M:'As at home, check for a bin before you flush paper.',F:'As at home, you can flush toilet paper.'}[b.paper.v];
  $('result').innerHTML = `<h2>${head}</h2><p class="sum">${T(a === b ? 'Choose a different destination to compare. These are the local rules.' : sum)}</p>
  <h3>${T('Toilets you may meet in {c}', at)}</h3>
  <div class="kinds">${KINDS[b.id].split(' ').map(x => { const [k,o] = x.split(':'); return `<article>${photo(k)}<h4>${KIND_NAMES[k]}</h4><p>${OFTEN[o]}</p></article>`; }).join('')}</div>
  <p class="small">${T('Photos show each type of toilet. They were not all taken in {c}. How common each type is comes partly from general knowledge.', at)}${b.id==='JP'?` <a href="#japan">${T('See what the Japanese buttons do.')}</a>`:b.id==='CN'?` <a href="#china">${T('See what the Chinese buttons do.')}</a>`:''}</p>
  <div class="cols"><div>${n ? `<ol class="changes" role="list">${list.join('')}</ol>` : ''}
    ${doors(b)}
    ${b.notes.length ? `<h3 style="margin-top:26px">${T('Good to know in {c}', at)}</h3><ul>${b.notes.map(x => `<li>${x.t}</li>`).join('')}</ul>` : ''}
    ${same.length ? `<h3 style="margin-top:26px">${T(a === b ? 'The local rules' : 'Same as home')}</h3><ul>${same.map(k => `<li>${RULE[k][b[k].v][0]}</li>`).join('')}</ul>` : ''}</div>
  <aside><h3>${T('Pack')}</h3><ul>${pack.map(x => `<li>${T(x)}</li>`).join('')}</ul>
    <h3>${T('Pipe size')}</h3><p>${p ? p.text[0].toUpperCase() + p.text.slice(1) + '.' : T('No reliable figure found.')}</p>
    <h3>${T('Evidence')}</h3><p>${T('{n} of {m} basics are sourced for {c}.', {n:got, m:all.length, c:b.name})}${got < 3 ? ' ' + T('Treat this entry as a starting point.') : ''}</p>
    ${b.src.length ? `<ul class="small">${[...new Set([...b.src, ...DOORS[b.id][1].split(' ').filter(Boolean)])].map(s => `<li>${cite(s)}</li>`).join('')}</ul>` : ''}
    <button type="button" id="print">${T('Print this list')}</button></aside></div>`;
  if (ready) $('said').textContent = `${head}. ${T(a === b ? 'Choose a different destination to compare. These are the local rules.' : sum)}`;
  ready = true;
  if (window !== top) $('print').hidden = true; // print is blocked inside frames
  $('print').onclick = () => print();
  try { localStorage.setItem('toilet-travel', a.id + b.id); } catch {}
  try { history.replaceState(null, '', `?from=${a.id}&to=${b.id}&lang=${LANG}${location.hash}`); } catch {}
}

/* Selects */
$('from').innerHTML = $('to').innerHTML = COUNTRIES.map(c => `<option value="${c.id}">${c.name}</option>`).join('');
let saved = ''; try { saved = localStorage.getItem('toilet-travel') || ''; } catch {}
const q = new URLSearchParams(location.search), ok = (...x) => x.find(i => byId[i]);
$('from').value = ok(q.get('from'), saved.slice(0,2), 'PL'); $('to').value = ok(q.get('to'), {'#japan':'JP','#china':'CN'}[location.hash], saved.slice(2), 'GR');
$('from').onchange = $('to').onchange = compare; $('pick').onsubmit = e => e.preventDefault();
$('swap').onclick = () => { const f = $('from').value; $('from').value = $('to').value; $('to').value = f; compare(); };

/* Signs: [where, men, women]. A value in SYM or a colour is drawn; anything else is a letter. */
const SIGNS = [
  ['Most of the world','man','woman'],['Japan and South Korea','blue','red'],['Poland','down','circle'],['Lithuania and Estonia','down','up'],['California','up','circle'],['Mexico, sometimes','sun','moon'],
  ['Spanish','H, C','M, D, S'],['Irish','F','M'],['Lithuanian','V','M'],['Hungarian','F','N'],['Finnish and Estonian','M','N'],['French','H','F'],['German, Dutch and Scandinavian languages','H','D'],['Russian and Bulgarian','М','Ж']
];
const SIGN_NAME = tr({man:'figure in trousers',woman:'figure in a skirt',blue:'blue',red:'red',down:'triangle pointing down',up:'triangle pointing up',circle:'circle',sun:'sun',moon:'moon'});
const signCell = (v, w) => SIGN_NAME[v] ? `${sym(['man','woman'].includes(v) ? '' : v, w)}<span>${SIGN_NAME[v]}</span>` : `<b class="letter">${v}</b>`;
$('signRows').innerHTML = SIGNS.map(([p, m, w]) => `<tr><th scope="row">${T(p)}</th><td>${signCell(m, 0)}</td><td>${signCell(w, 1)}</td></tr>`).join('');

/* Toilet types: side cut-aways */
const W = 'fill="var(--water)"', C = 'fill="#fff" stroke="#261317" stroke-width="3" stroke-linejoin="round"', H = 'fill="#8d6b70"';
const sitBody = `<path d="M150 8h32v50h-32z" ${C}/><path d="M28 48h140v84H84q0-26-24-38-30-14-32-46z" ${C}/>`;
const trap = w => `<path d="M100 92q10 28 24 10t24 6v26" fill="none" stroke="#8d6b70" stroke-width="${w}"/><path d="M100 92q10 28 24 10" fill="none" stroke="var(--water)" stroke-width="${w}"/>`;
const TYPES = [
  ['Washdown','Common in Europe. A short, wide outlet and a low pool of water. It rarely blocks but needs the brush.', sitBody + trap(16) + `<path d="M42 54h94q-4 34-26 42H90Q46 86 42 54z" ${H}/><path d="M69 84h56q-6 9-15 12H90q-12-4-21-12z" ${W}/>`],
  ['Siphonic','The North American bowl. High water and a narrower outlet that sucks the bowl empty. If it rises, do not flush again.', sitBody + trap(9) + `<path d="M42 54h94q-4 34-26 42H90Q46 86 42 54z" ${H}/><path d="M46 66h87q-6 24-23 30H90Q54 88 46 66z" ${W}/>`],
  ['Shelf','Older buildings in Germany, Austria, the Netherlands and Denmark. Waste lands on a dry ledge until you flush.', sitBody + trap(14) + `<path d="M42 54h94v40h-32V76H56Q44 68 42 54z" ${H}/><path d="M104 84h32v10h-32zM58 72h44v4H58z" ${W}/>`],
  ['Washlet','Japan and South Korea. An electric seat that sprays, dries and warms. Stay seated until it stops.', sitBody + trap(14) + `<path d="M42 54h94q-4 34-26 42H90Q46 86 42 54z" ${H}/><path d="M69 84h56q-6 9-15 12H90q-12-4-21-12z" ${W}/><rect x="24" y="40" width="126" height="10" rx="4" fill="#1553b5"/><path d="M134 62q-26-14-44 0" fill="none" stroke="var(--water)" stroke-width="5" stroke-dasharray="7 4"/>`],
  ['Flush squat','Asia, the Middle East, Africa, and parts of southern and eastern Europe. Step clear before you flush.', `<path d="M10 96h180v36H10z" ${C}/><path d="M40 96h110v14q-20 14-40 12H64q-20-6-24-26z" ${H}/><path d="M60 114h76q-12 9-26 8H70z" ${W}/><path d="M150 96q4-34-26-34 8 14 6 34z" ${C}/><path d="M172 96V34" stroke="#fff" stroke-width="7"/><path d="M156 8h32v28h-32z" ${C}/>`],
  ['Pour-flush','South and Southeast Asia. No lever: pour scoops of water until the pan clears, then refill the bucket.', `<path d="M10 96h180v36H10z" ${C}/><path d="M30 96h84v12q-16 16-34 14H56q-20-6-26-26z" ${H}/><path d="M44 114h62q-10 9-24 8H56z" ${W}/><path d="M134 52h46l-6 44h-34z" fill="#1553b5" stroke="#261317" stroke-width="3"/><ellipse cx="157" cy="52" rx="23" ry="6" ${W}/><path d="M70 34h32v22H70z" ${C}/><path d="M102 40h32" stroke="#261317" stroke-width="6"/><path d="M74 58q-8 20-6 48" fill="none" stroke="var(--water)" stroke-width="7"/>`],
  ['Pit latrine','Rural areas and campsites. Nothing to flush. Take a torch, secure your phone and put the lid back.', `<path d="M0 74h200v76H0z" fill="#7b4a35"/><path d="M66 74h68v76H66z" fill="#261317"/><path d="M24 66h52v12H24zM124 66h52v12h-52z" ${C}/><path d="M40 66V14h120v52" fill="none" stroke="#7b4a35" stroke-width="7"/><path d="M28 18L100-2l72 20z" fill="#7b4a35"/>`],
  ['Vacuum','Planes, and many trains and ships. A loud suction flush with very little water. Close the lid first; paper only.', `<path d="M30 40h140v92H92q0-26-26-40-32-16-36-52z" fill="#dfe4ea" stroke="#261317" stroke-width="3"/><path d="M46 46h98q-6 44-42 50Q54 88 46 46z" ${H}/><path d="M102 92v20h98" fill="none" stroke="#261317" stroke-width="13"/><path d="M118 112h66m-10-7 10 7-10 7" fill="none" stroke="#fff" stroke-width="3"/><rect x="150" y="10" width="34" height="24" rx="5" ${C}/><circle cx="167" cy="22" r="6" fill="#1553b5"/>`]
];
$('typeList').innerHTML = tr(TYPES).map((t,i) => `<article>${photo(['washdown','siphonic','shelf','washlet','squat','pour','pit','vacuum'][i])}<svg viewBox="0 0 200 142" aria-hidden="true">${t[2]}</svg><h3>${t[0]}</h3><p>${t[1]}</p></article>`).join('');

$('signPhoto').innerHTML = photo('sign');

/* Japan and China */
const src = s => `<span class="small">${T('Source')}: ${s.split(' ').map(k => cite(k)).join('; ')}</span>`;
const keys = (l, r) => tr(r).map(k => `<div><dt lang="${l}">${k[0]}</dt><dd><strong>${k[1]}</strong> ${k[2].replace(/[\u3040-\u30ff\u4e00-\u9fff]+/g, `<span lang="${l}">$&</span>`)}</dd></div>`).join('');
const feats = r => tr(r).map(f => `<article>${f[3] ? photo(f[3]) : ''}<h3>${f[0]}</h3><p>${f[1]}</p>${f[2] ? src(f[2]) : ''}</article>`).join('');
$('jpanel').innerHTML = photo('jpanel') + src('jpcoto jpfun jpmanners');
$('jkeys').innerHTML = keys('ja', [
  ['止','Stop.','Ends the spray or dryer at once. Learn this one first.'],
  ['流す 大・小','Flush.','大 is a full flush, 小 a small one. Here they are on the top edge.'],
  ['おしり','Rear wash.','パワフル is strong and マイルド is gentle.'],
  ['ビデ','Front wash.','A softer spray, set further forward.'],
  ['乾燥','Dryer.','Warm air. Slow, so most people also use paper.'],
  ['洗浄強さ','Water pressure.','Turn towards − before your first try.'],
  ['洗浄位置 前・後','Nozzle position.','前 moves it forward, 後 moves it back.'],
  ['ワイド洗浄','Wide wash.','The nozzle moves to cover a larger area.'],
  ['マッサージ','Massage.','The pressure pulses.'],
  ['便座開/閉','Seat up or down.','Opens and closes the seat without touching it.'],
  ['音','Flushing sound.','On other panels. Plays water noise for privacy, without wasting a flush.'],
  ['呼出','Emergency call.','On other panels. It calls staff. Do not press it to flush.']
]);
$('jfeat').innerHTML = feats([
  ['A sink on top of the tank','Clean water refilling the tank runs through a tap first, so you wash your hands with it and it is then used for the next flush. The tap starts by itself when you flush.','jpsink jpnpr','jsink'],
  ['The hooded squat toilet','Older stations, parks and schools still have them. Face the hood, not the door, and stay close to it. Some sit on a raised step: stand on the step.','jpguide','jsquat'],
  ['The multipurpose room','A big room for wheelchair users, families and people with a stoma, who use the low sink with the shower head. Leave it free if you do not need it.','','jmulti'],
  ['Glass walls that turn opaque','Two park toilets in Shibuya, Tokyo, are see-through until you lock the door. Check that the glass has clouded before you undress.','jptokyo']
]);
$('cphoto').innerHTML = photo('csquat') + src('cnmoen cnbaidu');
$('ckeys').innerHTML = keys('zh-Hans', [
  ['停止','Stop.','Ends washing or drying.'],
  ['冲水','Flush.','On some models one key does both: it stops the spray while washing and flushes when idle.'],
  ['臀洗','Rear wash.','Works only while you are seated.'],
  ['妇洗','Front wash.','Works only while you are seated.'],
  ['烘干','Dryer.','Warm air.'],
  ['旋钮','Side knob.','On some models: turn one way for front wash, the other for rear wash, and press to stop or flush.']
]);
$('cfeat').innerHTML = feats([
  ['Kick to open, kick to flush','Many smart toilets have a foot sensor at the base. One tap lifts the lid, the next flushes. The lid may also open by itself as you walk up.','cnkick'],
  ['Toilets that listen','Some models obey spoken commands such as "open the lid" and "close the lid". Expect them to understand Chinese.','cndabai'],
  ['Paper from a machine','Some public toilets hand out paper after a face scan. Others ask you to scan a QR code and watch an advert, or pay a few cents. Tissues in your pocket avoid all of it.','cnface cnad'],
  ['Occupied lights','Some modern public toilets show which cubicles are taken, and a few offer Wi-Fi and phone charging.','cnabacus'],
  ['Low walls and shared troughs','Some rural and older toilets have no doors, waist-high partitions, or one long channel under every place. These are being replaced, but be ready for less privacy.','cnrural cnnpr'],
  ['The bucket is for paper','Used paper goes in the bucket beside the pan, as in the photo above, unless a sign asks you to flush it.','cnhigh cncheap']
]);

/* Pipes, drawn to scale with each other */
$('pipeList').innerHTML = tr([[50,'50 mm','Greece, as repeated by travel sites. No plumbing source confirms it.',1],[75,'75 mm','3 inch: the smaller usual size in US homes.'],[100,'100 mm','4 inch: the larger US size, and the figure given for Australia.'],[110,'110 mm','The usual size in the UK and much of Europe, measured outside.']])
  .map(p => `<div><span class="ring${p[3]?' claim':''}" style="width:${p[0]*1.5}px;height:${p[0]*1.5}px"></span><b>${p[1]}</b>${p[2]}</div>`).join('');

/* Table */
function table(){
  const s = plain($('q').value.trim()), cell = (c,k) => LABEL[k][c[k].v] + mark(c[k]);
  const r = COUNTRIES.filter(c => plain(c.name + ' ' + (c.en || '')).includes(s) && (!$('fp').value || c.paper.v === $('fp').value) && (!$('ft').value || c.type.v === $('ft').value));
  $('count').textContent = r.length ? `${r.length} ${T(plural(r.length, 'country', 'countries', 'countries '))}. ${T('Choose one to compare it with home.')}` : T('No country matches. Clear a filter or try another spelling.');
  $('rows').innerHTML = r.map(c => `<tr><th scope="row"><button type="button" data-id="${c.id}">${c.name}</button></th><td class="${c.paper.v}">${cell(c,'paper')}</td><td>${cell(c,'type')}</td>${['clean','supply','pay'].map(k => `<td class="w">${cell(c,k)}</td>`).join('')}</tr>`).join('');
}
$('q').oninput = $('fp').onchange = $('ft').onchange = table;
$('rows').onclick = e => { const id = e.target.dataset.id; if (!id) return; $('to').value = id; compare(); $('compare').scrollIntoView(); $('to').focus({preventScroll:true}); };
$('srcList').innerHTML = Object.keys(SOURCES).map(k => `<li>${cite(k)}</li>`).join('');
$('photoList').innerHTML = Object.entries(PHOTOS).map(([k,p]) => `<li>${esc(p[2])}: <a href="${p[1]}">${esc(p[0])}</a></li>`).join('');
table(); compare();
}
