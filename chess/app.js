const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const root = document.documentElement;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const wide = matchMedia('(min-width: 1180px)');
const store = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch {} } };
const RATING = { brilliant: '#3CB9C8', great: '#45B36B', best: '#7CBF5A', good: '#7FAE7A', book: '#B09A7C', forced: '#8F999D', dubious: '#E3BC3F', mistake: '#E8893A', blunder: '#E5645C' };
const SIGN = { brilliant: '!!', great: '!', best: '★', good: '✓', book: '≡', forced: '□', dubious: '?!', mistake: '?', blunder: '??' };
const SCREENS = { play: 16, rivals: 19, game: 1, coach: 18, report: 22, puzzle: 11, lesson: 17, win: 17 };
const BACK = [1, 16, 18, 17];
const theme = id => GAME.themes.find(t => t.id === id);
let lang = TEXT[store.get('lang')] ? store.get('lang') : 'ru', T = TEXT[lang], picked = null, zoom = 1;

// Фигура из игры: обводка, тело, линии поверх
function piece(set, letter, white) {
  const s = GAME.sets[set], k = letter.toLowerCase();
  return `<svg class="pc set-${set} ${white ? 'wp' : 'bp'}" viewBox="${s.view}" aria-hidden="true"><g class="rim">${s.shape[k]}</g><g class="body">${s.shape[k]}</g><g class="mark">${s.mark[k] || ''}</g></svg>`;
}
const vars = t => Object.entries(t.c).map(([k, v]) => `--${k}:${v}`).join(';');
const frame = (id, name, size, body, cls = '', style = '') => `<figure class="fr ${cls}" id="${id}" data-size="${size || ''}" style="${style}"><figcaption>${name}</figcaption><div class="art" tabindex="0" role="button" aria-label="${name}">${body}</div></figure>`;
const section = (id, body, cls = '') => `<section id="${id}"><header><h2>${T[id]}</h2><p>${T[id + 'D']}</p></header><div class="row ${cls}">${body}</div></section>`;
const shot = k => `img/${k}-${lang === 'en' ? 'en' : 'ru'}.webp?v=13`;

function draw() {
  const stripes = GAME.themes.map((t, i) => `<div style="${vars(t)}" data-scene="${t.id}">${piece([1, 3, 0, 2, 0, 3, 1, 0, 2][i], 'krbqnqnkr'[i], i % 2 === 0)}</div>`).join('');
  const themes = GAME.themes.map((t, i) => {
    const cells = [...'rnqkRNQK'].map((x, k) => `<span style="background:var(--${((k >> 2) + k) % 2 ? 'dk' : 'sq'})">${piece([1, 3, 2, 0][i % 4], x, x < 'a')}</span>`).join('');
    const chips = ['bg', 'sq', 'dk', 'wp', 'bp', 'go'].map(k => `<button type="button" class="sw" style="background:${t.c[k]}" data-hex="${t.c[k]}" aria-label="${t.c[k]}"></button>`).join('');
    return frame(`t${t.id}`, T.t[t.id], '', `<b>${T.t[t.id]}</b><div class="cells">${cells}</div><p>${T.td[t.id]}</p><div class="sws">${chips}</div>`, 'theme-card', vars(t));
  }).join('');
  const pieces = T.p.map((n, i) => frame(`p${i}`, n, '', `<div class="set">${[...'KQRBNP'].map(x => piece(i, x, true)).join('')}${[...'kqrbnp'].map(x => piece(i, x, false)).join('')}</div>`, 'set-card', vars(theme(BACK[i])))).join('');
  const l = lang === 'en' ? 'en' : 'ru';
  const clip = f => `<video muted loop playsinline preload="none" poster="../motion/${f}.webp?v=13" src="../motion/${f}-mini.mp4?v=13"></video>`;
  const scale = Object.entries(RATING).map(([k, c]) => `<span style="--c:${c}"><i>${RATING_ICONS[k] ? `<svg class="mk" viewBox="-1.1 -1.1 2.2 2.2" aria-hidden="true">${RATING_ICONS[k]}</svg>` : SIGN[k]}</i>${T.m[k]}</span>`).join('');
  const icons = GAME.themes.map(t => frame(`i${t.id}`, T.t[t.id], '108 × 108', `<svg viewBox="0 0 108 108" style="background:${t.icon[0]}"><g transform="translate(38.75 34.8) scale(.305)" fill="${t.icon[1]}" stroke="${t.icon[1]}">${GAME.sets[0].shape.n}</g></svg>`, 'icon-card')).join('');
  $('.canvas').innerHTML = `
    <section id="cover" class="intro"><h1>${T.h1}</h1><p class="lead">${T.lead}</p><p class="tip big">${T.tip}</p><p class="tip small">${T.tipSmall}</p>
      ${frame('c0', T.cover, '', stripes, 'cover-card')}</section>
    ${section('screens', Object.keys(SCREENS).map(k => frame(`s-${k}`, T.s[k][0], '390 × 844', `<img src="${shot(k)}" alt="${T.s[k][0]}" width="780" height="1688" loading="lazy">`, 'screen')).join(''), 'phones')}
    ${section('rivals', Object.keys(GAME.faces).map(k => frame(`r-${k}`, T.r[k][0], '200 × 200', GAME.faces[k], 'face')).join(''), 'faces')}
    ${section('themes', themes, 'g3')}
    ${section('pieces', pieces, 'g2')}
    ${section('marks', frame('m1', T.clip, '720 × 1280', clip(`ocenki-${l}`), 'video') + frame('m2', T.fin, '720 × 1280', clip('finaly'), 'video') + frame('m3', T.scale, '', `<div class="scale">${scale}</div>`, 'scale-card', vars(theme(17))), 'marks')}
    ${section('icon', icons, 'icons')}
    ${section('type', frame('f1', 'Manrope', '', `<div class="aa">${T.glyph}</div><div class="ws">${[400, 600, 800].map((w, i) => `<p style="font-weight:${w}"><small>${T.w[i]}</small>${T.abc}</p>`).join('')}</div>`, 'type-card', vars(theme(18))))}
    <section class="end"><h2>${T.endT}</h2><p>${T.endD}</p><div class="acts"><a class="btn main" href="../#contact">${T.ask}</a><a class="btn" href="https://github.com/rusy4aa/chess-android" target="_blank" rel="noopener">${T.get}</a></div>
      <p class="credits">${T.credits} <a href="https://github.com/rusy4aa/chess-android/blob/main/THIRD_PARTY.md" target="_blank" rel="noopener">${T.creditsL}</a>.</p></section>`;
  // Фоны берём из данных: внутри них кавычки, в атрибут их не вставить
  $$('[data-scene]').forEach(e => { const t = theme(+e.dataset.scene); e.style.background = `${t.scene} center / cover no-repeat, ${t.c.bg}`; });
  GAME.themes.forEach(t => { $(`#t${t.id} .art`).style.background = `${t.scene} center / cover no-repeat, ${t.c.bg}`; });
  BACK.forEach((id, i) => { const t = theme(id); $(`#p${i} .art`).style.background = `${t.scene} center / cover no-repeat, ${t.c.bg}`; });

  $('.layers').innerHTML = `<h2>${T.layers}</h2>` + $$('.canvas section[id]').map(s => `<a class="grp" href="#${s.id}">${s.id === 'cover' ? T.cover : T[s.id]}</a>${s.id === 'cover' ? '' : $$('.fr', s).map(f => `<a href="#${f.id}">${$('figcaption', f).textContent}</a>`).join('')}`).join('');
  $$('[data-t]').forEach(e => { e.textContent = T[e.dataset.t]; });
  $$('[data-l]').forEach(e => e.setAttribute('aria-label', T[e.dataset.l]));
  $$('[data-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === lang));
  $('#big .x').setAttribute('aria-label', T.close);
  $('.outline').setAttribute('aria-label', T.outline);
  root.lang = lang; document.title = T.title; themeLabel();
  const old = picked; picked = null;
  old && wide.matches ? pick($(`#${old}`)) : props();
  $$('.canvas video').forEach(v => seen.observe(v));
}
const seen = new IntersectionObserver(l => l.forEach(({ target, isIntersecting }) => { isIntersecting && !calm ? target.play().catch(() => {}) : target.pause(); }), { threshold: .3 });

/* Выделение: рамка, узлы и размер, как в графическом редакторе */
function pick(f) {
  $$('.fr.on').forEach(e => { e.classList.remove('on'); $('.sel', e)?.remove(); });
  $$('.layers a.on').forEach(e => e.classList.remove('on'));
  picked = f ? f.id : null;
  if (f && !f.dataset.size) { const a = $('.art', f); f.dataset.size = `${a.offsetWidth} × ${a.offsetHeight}`; f.dataset.live = 1; }
  if (f) {
    f.classList.add('on');
    $('.art', f).insertAdjacentHTML('afterend', `<span class="sel" aria-hidden="true"><i></i><i></i><i></i><i></i><b>${f.dataset.size}</b></span>`);
    const a = $(`.layers a[href="#${f.id}"]`);
    if (a) { a.classList.add('on'); a.scrollIntoView({ block: 'nearest' }); }
  }
  props();
}
function props() {
  const f = picked && $(`#${picked}`), box = $('.props');
  if (!f) { box.innerHTML = `<p class="none">${T.none}</p>`; return; }
  const id = picked, n = id.slice(1), t = id[0] === 't' ? theme(+n) : id.startsWith('s-') ? theme(SCREENS[id.slice(2)]) : id[0] === 'i' ? null : id[0] === 'p' ? theme(BACK[n]) : null;
  const colors = id[0] === 'i' ? theme(+n).icon : id === 'm3' ? Object.values(RATING) : t ? [...new Set(['bg', 'sq', 'dk', 'wp', 'bp', 'go'].map(k => t.c[k]))] : [];
  const about = id === 'c0' ? T.lead : id.startsWith('s-') ? T.s[id.slice(2)][1] : id.startsWith('r-') ? T.r[id.slice(2)][1] : id[0] === 't' ? T.td[n] : id[0] === 'p' ? T.pd[n] : id[0] === 'm' ? T.marksD : id[0] === 'i' ? T.iconD : T.typeD;
  box.innerHTML = `<h2>${$('figcaption', f).textContent}</h2><p>${about}</p><h3>${T.size}</h3><p class="num">${f.dataset.size}</p>${colors.length ? `<h3>${T.colors}</h3><ul>${colors.map(c => `<li><button type="button" data-hex="${c}"><i style="background:${c}"></i>${c.toUpperCase()}</button></li>`).join('')}</ul>` : ''}${id.startsWith('s-') ? `<button type="button" class="btn main" data-big>${T.open}</button>` : ''}`;
}
const big = $('#big');
function enlarge(f) { const img = $('img', f); $('img', big).src = img.src; $('img', big).alt = img.alt; big.showModal(); }

let timer;
function toast(text) { const e = $('.toast'); e.textContent = text; e.classList.add('show'); clearTimeout(timer); timer = setTimeout(() => e.classList.remove('show'), 1800); }
document.addEventListener('click', e => {
  const hex = e.target.closest('[data-hex]');
  if (hex) { const c = hex.dataset.hex.toUpperCase(); navigator.clipboard?.writeText(c).then(() => toast(T.copied + c), () => toast(c)); return; }
  if (e.target.closest('[data-big]')) return enlarge($(`#${picked}`));
  const a = e.target.closest('.layers a');
  if (a) { e.preventDefault(); const el = $(a.getAttribute('href')); el.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start', inline: 'nearest' }); pick(el.matches('.fr') ? el : null); return; }
  const art = e.target.closest('.art'), f = art && art.closest('.fr');
  if (f) { if (!wide.matches && f.matches('.screen')) enlarge(f); else pick(f); return; }
  if (e.target.closest('.canvas') && !e.target.closest('a')) pick(null);
});
document.addEventListener('dblclick', e => { const f = e.target.closest('.screen'); if (f && !big.open) enlarge(f); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && !big.open) pick(null);
  if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('.art')) { e.preventDefault(); e.target.click(); }
});
big.addEventListener('click', () => big.close());

$$('[data-z]').forEach(b => b.addEventListener('click', () => {
  $$('[data-live]').forEach(f => { f.dataset.size = ''; });
  pick(null);
  zoom = Math.min(1.5, Math.max(.5, zoom + b.dataset.z * .25));
  root.style.setProperty('--z', zoom);
  $('.zoom output').textContent = `${Math.round(zoom * 100)}%`;
}));
$('.outline').addEventListener('click', e => { const on = document.body.classList.toggle('wire'); e.currentTarget.setAttribute('aria-pressed', on); });
$$('[data-lang]').forEach(b => b.addEventListener('click', () => { lang = b.dataset.lang; T = TEXT[lang]; store.set('lang', lang); draw(); }));
function themeLabel() { const l = root.dataset.theme === 'dark' ? T.light : T.dark; $('.theme').title = l; $('.theme').setAttribute('aria-label', l); }
$('.theme').addEventListener('click', () => { root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark'; store.set('theme', root.dataset.theme); themeLabel(); });

draw();
// Подсветка раздела в слоях при прокрутке
addEventListener('scroll', () => {
  let now;
  $$('.canvas section[id]').forEach(s => { if (s.getBoundingClientRect().top < innerHeight * .4) now = s.id; });
  $$('.layers .grp').forEach(a => a.classList.toggle('now', a.getAttribute('href') === `#${now}`));
}, { passive: true });
