const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];
const root = document.documentElement;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

const store = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch {} },
};

let lang = 'ru';
let filter = 'all';
const t = key => I18N[lang][key] ?? I18N.ru[key] ?? key;

// Плавная смена темы и языка (где браузер это умеет)
function smooth(change) {
  if (!document.startViewTransition) change();
  else document.startViewTransition(change);
}

/* ---------- Эскиз: та же картинка, только контуры ---------- */
const sketch = $('#sketch');
if (CONFIG.photo) {
  const final = $('#split .final');
  final.textContent = '';
  final.style.backgroundImage = `url("${CONFIG.photo}")`;
  if (CONFIG.sketch) sketch.style.backgroundImage = `url("${CONFIG.sketch}")`;
  else { sketch.style.backgroundImage = `url("${CONFIG.photo}")`; sketch.style.filter = 'grayscale(1) contrast(1.2)'; }
} else {
  const copy = $('#art').cloneNode(true);
  copy.removeAttribute('id');
  // вспомогательные линии, как в черновике
  copy.insertAdjacentHTML('beforeend', '<path class="guide" d="M201 40V440M60 192H340M60 282H340"/><circle class="guide" cx="201" cy="182" r="100"/>');
  sketch.append(copy);
}
$$('.split').forEach(box => {
  const input = $('input', box);
  const apply = () => box.style.setProperty('--pos', `${input.value}%`);
  input.addEventListener('input', apply);
  apply();
});
new ResizeObserver(([e]) => {
  const { width, height } = e.target.getBoundingClientRect();
  $('#dim').textContent = `${Math.round(width)} × ${Math.round(height)}`;
}).observe($('#split'));

// Ползунок сам ходит туда-сюда, пока блок на экране. Касание останавливает,
// через 4 с после отпускания движение продолжается. Работает и при «уменьшить анимации».
{
  const input = $('#split input');
  const PERIOD = 4800; // мс на полный круг: 92% -> 8% -> 92%
  const MID = 50, AMP = 42;
  let auto = false, raf = 0, t0 = 0, resume = 0;
  const show = v => { input.value = v; input.dispatchEvent(new Event('input')); };
  const frame = now => {
    show(MID + AMP * Math.cos((2 * Math.PI * (now - t0)) / PERIOD));
    raf = requestAnimationFrame(frame);
  };
  const start = () => {
    if (auto) return;
    // продолжаем с текущего места, без прыжка
    const c = Math.max(-1, Math.min(1, (Number(input.value) - MID) / AMP));
    t0 = performance.now() - (Math.acos(c) * PERIOD) / (2 * Math.PI);
    auto = true;
    raf = requestAnimationFrame(frame);
  };
  const pause = () => {
    auto = false;
    cancelAnimationFrame(raf);
    clearTimeout(resume);
  };
  const later = () => { clearTimeout(resume); resume = setTimeout(start, 4000); };
  ['pointerdown', 'keydown', 'focus'].forEach(type => input.addEventListener(type, pause));
  ['pointerup', 'pointercancel', 'pointerleave', 'blur'].forEach(type => input.addEventListener(type, later));
  input.addEventListener('keyup', later);
  show(92);
  new IntersectionObserver(([e]) => (e.isIntersecting ? start() : pause()), { threshold: 0.4 }).observe(input);
}

/* ---------- Печатающаяся роль ---------- */
let typing;
function typeRoles() {
  clearTimeout(typing);
  const roles = t('hero.roles').split('|');
  const el = $('#role');
  $('#role-sr').textContent = roles.join(', ');
  el.textContent = roles[0];
  let i = 0, n = roles[0].length, dir = -1;
  const tick = () => {
    n += dir;
    el.textContent = roles[i].slice(0, n);
    let wait = dir > 0 ? 75 : 35;
    if (n === 0) { dir = 1; i = (i + 1) % roles.length; wait = 250; }
    else if (dir > 0 && n === roles[i].length) { dir = -1; wait = 2000; }
    typing = setTimeout(tick, wait);
  };
  typing = setTimeout(tick, 2000);
}

/* ---------- Плавный переход к разделам ----------
   Не полагаемся на scroll-behavior: в части систем браузер его не применяет. */
function glideTo(el, dur = 900) {
  // цель пересчитываем каждый кадр: высота страницы может меняться, пока едем
  const targetY = () => Math.max(0, el.getBoundingClientRect().top + scrollY - 96);
  const y0 = scrollY, t0 = performance.now();
  const ease = p => (p < 0.5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2);
  const step = now => {
    const p = Math.min(1, (now - t0) / dur);
    scrollTo(0, y0 + (targetY() - y0) * ease(p));
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]');
  if (!a || e.defaultPrevented || e.button !== 0) return;
  const el = document.getElementById(a.getAttribute('href').slice(1));
  if (!el) return;
  e.preventDefault();
  history.pushState(null, '', a.getAttribute('href'));
  glideTo(el);
});

/* ---------- Работы ---------- */
const modal = $('#modal');
const oops = $('#oops');
$('.x', oops).addEventListener('click', () => oops.close());
oops.addEventListener('click', e => { if (e.target === oops) oops.close(); });

function paint(el, work) {
  el.className = `cover ${work.image ? '' : work.category}`;
  const image = work.image?.ru ? work.image[lang] ?? work.image.ru : work.image;
  el.style.backgroundImage = image ? `url("${image}")` : '';
  el.innerHTML = work.image ? '' : '<i></i><i></i><i></i>';
}

function renderWorks() {
  const grid = $('#grid');
  grid.textContent = '';
  WORKS.filter(w => filter === 'all' || w.category === filter).forEach((work, i) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'work';
    card.style.animationDelay = `${i * 60}ms`;
    const cover = document.createElement('span');
    paint(cover, work);
    card.classList.toggle('locked', !!work.locked);
    const title = document.createElement('strong');
    title.textContent = work.title[lang];
    const tag = document.createElement('small');
    tag.textContent = t(work.locked ? 'works.locked' : `works.${work.category}`);
    card.append(cover, title, tag);
    card.addEventListener('click', () => openWork(work));
    grid.append(card);
  });
  grid.hidden = filter === 'motion';
  $('#reel').hidden = filter !== 'all' && filter !== 'motion';
}

/* ---------- Ролики: на странице идут без звука, по нажатию открываются со звуком ---------- */
const player = $('#player');
const clipFile = clip => clip.file[lang] || clip.file.ru || clip.file;
let playing = 0;
const onScreen = new IntersectionObserver(list => list.forEach(({ target, isIntersecting }) => {
  target.seen = isIntersecting;
  if (isIntersecting && !calm && !player.open) target.play().catch(() => {});
  else target.pause();
}), { threshold: 0.35 });

function renderClips() {
  $$('.clips').forEach(row => {
    $$('video', row).forEach(v => onScreen.unobserve(v));
    row.textContent = '';
    MOTION.forEach((clip, i) => {
      if (clip.group !== row.dataset.group) return;
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'clip';
      const video = document.createElement('video');
      Object.assign(video, { muted: true, loop: true, playsInline: true, preload: 'none', poster: `motion/${clipFile(clip)}.webp?v=13`, src: `motion/${clipFile(clip)}-mini.mp4?v=13`, tabIndex: -1 });
      video.setAttribute('aria-hidden', 'true');
      const title = document.createElement('strong');
      title.textContent = clip.title[lang];
      card.append(video, title);
      card.addEventListener('click', () => openClip(i));
      row.append(card);
      onScreen.observe(video);
    });
  });
}

function openClip(i) {
  playing = (i + MOTION.length) % MOTION.length;
  const clip = MOTION[playing], video = $('video', player);
  video.poster = `motion/${clipFile(clip)}.webp?v=13`;
  video.src = `motion/${clipFile(clip)}.mp4?v=13`;
  $('h3', player).textContent = clip.title[lang];
  $('p', player).textContent = clip.text[lang];
  $$('.clip video').forEach(v => v.pause());
  if (!player.open) player.showModal();
  player.scrollTop = 0;
  video.play().catch(() => {});
}
$('.prev', player).addEventListener('click', () => openClip(playing - 1));
$('.next', player).addEventListener('click', () => openClip(playing + 1));
$('.close', player).addEventListener('click', () => player.close());
player.addEventListener('click', e => { if (e.target === player) player.close(); });
player.addEventListener('close', () => {
  const video = $('video', player);
  video.pause();
  video.removeAttribute('src');
  video.load();
  if (!calm) $$('.clip video').forEach(v => { if (v.seen) v.play().catch(() => {}); });
});

function openWork(work) {
  if (work.locked) { oops.showModal(); return; }
  if (work.page) { location.href = work.page; return; }
  paint($('.cover', modal), work);
  // картинка целиком: окно прокручивается
  if (work.full) $('.cover', modal).style.backgroundImage = `url("${work.full}")`;
  modal.classList.toggle('long', !!work.full);
  $('h3', modal).textContent = work.title[lang];
  $('p', modal).textContent = work.text[lang];
  const link = $('a', modal);
  link.hidden = !work.link;
  if (work.link) link.href = work.link;
  for (const site of ['behance', 'dribbble']) {
    const button = $(`.on-${site}`, modal), url = work[site];
    button.hidden = !url;
    if (url) button.href = url[lang] || url.ru || url;
  }
  modal.showModal();
  modal.scrollTop = 0; // фокус на кнопке внизу не должен прокручивать картинку
}
$('.close', modal).addEventListener('click', () => modal.close());
modal.addEventListener('click', e => { if (e.target === modal) modal.close(); });

$$('[data-filter]').forEach(b => b.addEventListener('click', () => {
  filter = b.dataset.filter;
  $$('[data-filter]').forEach(x => x.setAttribute('aria-pressed', x === b));
  renderWorks();
  glide($('.filters'));
}));

if (COMPARE.before && COMPARE.after) {
  $('#ba').hidden = false;
  $('#compare .sketch').style.backgroundImage = `url("${COMPARE.before}")`;
  $('#compare .final').style.backgroundImage = `url("${COMPARE.after}")`;
}

/* ---------- Меню: подсветка текущего раздела ---------- */
const links = $$('.menu a');
const sections = links.map(a => $(a.getAttribute('href')));
const pill = $('.pill');
let current = -1;

function movePill(force) {
  let index = 0;
  sections.forEach((s, i) => { if (s.getBoundingClientRect().top < innerHeight * 0.4) index = i; });
  if (scrollY > 0 && innerHeight + scrollY >= root.scrollHeight - 4) index = sections.length - 1;
  if (index === current && !force) return;
  current = index;
  links.forEach((a, i) => { a.classList.toggle('on', i === index); if (i === index) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current'); });
  pill.style.width = `${links[index].offsetWidth}px`;
  pill.style.translate = `${links[index].offsetLeft}px 0`;
}
addEventListener('scroll', () => movePill(), { passive: true });
new ResizeObserver(() => movePill(true)).observe($('.menu'));

/* ---------- Нажатия ---------- */
// Подсветка переезжает к выбранной кнопке
function glide(group) {
  const on = $('[aria-pressed="true"]', group);
  if (!on) return;
  const g = $('.glider', group);
  g.style.width = `${on.offsetWidth}px`;
  g.style.height = `${on.offsetHeight}px`;
  g.style.translate = `${on.offsetLeft}px ${on.offsetTop}px`;
}
['.langs', '.filters'].forEach(s => new ResizeObserver(() => glide($(s))).observe($(s)));

// Кнопка пружинит, а от места нажатия расходится волна
const PRESS = '.btn, .menu a, .langs button, .filters button, .theme, .follow a, .work, .clip, .services a, footer a, .logo';
const WAVE = '.btn, .menu a, .langs button, .filters button, .theme, .follow a, .work .cover';
function press(el, x, y) {
  el.animate([{ scale: 1 }, { scale: el.matches('.work, .clip') ? 0.97 : 0.9, offset: 0.3 }, { scale: 1.03, offset: 0.65 }, { scale: 1 }],
    { duration: 480, easing: 'ease-out' });
  const host = el.matches('.work') ? $('.cover', el) : el;
  if (!host.matches(WAVE)) return;
  const box = host.getBoundingClientRect();
  const size = 2 * Math.hypot(box.width, box.height);
  const wave = document.createElement('span');
  wave.className = 'wave';
  wave.style.width = wave.style.height = `${size}px`;
  wave.style.left = `${(x ?? box.left + box.width / 2) - box.left - size / 2}px`;
  wave.style.top = `${(y ?? box.top + box.height / 2) - box.top - size / 2}px`;
  host.append(wave);
  wave.animate([{ scale: 0, opacity: 0.3 }, { scale: 1, opacity: 0 }], { duration: 650, easing: 'ease-out' })
    .onfinish = () => wave.remove();
}
addEventListener('pointerdown', e => {
  const el = e.button === 0 && e.target.closest(PRESS);
  if (el) press(el, e.clientX, e.clientY);
});
addEventListener('keydown', e => {
  const el = !e.repeat && (e.key === 'Enter' || e.key === ' ') && e.target.closest(PRESS);
  if (el) press(el);
});

/* ---------- Язык и тема ---------- */
function themeLabel() {
  const label = t(root.dataset.theme === 'dark' ? 'theme.light' : 'theme.dark');
  $('#theme').title = label;
  $('#theme').setAttribute('aria-label', label);
}

function setLang(next) {
  lang = I18N[next] ? next : 'ru';
  root.lang = lang;
  $$('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  $$('[data-i18n-label]').forEach(el => el.setAttribute('aria-label', t(el.dataset.i18nLabel)));
  $$('[data-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === lang));
  document.title = t('meta.title');
  $('meta[name="description"]').content = t('meta.desc');
  renderWorks();
  renderClips();
  typeRoles();
  themeLabel();
  movePill(true);
  glide($('.langs'));
  glide($('.filters'));
  store.set('lang', lang);
}
$$('[data-lang]').forEach(b => b.addEventListener('click', () => smooth(() => setLang(b.dataset.lang))));

$('#theme').addEventListener('click', () => smooth(() => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  store.set('theme', root.dataset.theme);
  themeLabel();
}));

/* ---------- Контакты ---------- */
const urls = {
  telegram: CONFIG.telegram && `https://t.me/${CONFIG.telegram}`,
  whatsapp: CONFIG.whatsapp && `https://wa.me/${CONFIG.whatsapp}`,
  github: CONFIG.github && `https://github.com/${CONFIG.github}`,
  instagram: CONFIG.instagram && `https://instagram.com/${CONFIG.instagram}`,
  email: CONFIG.email && `mailto:${CONFIG.email}`,
  behance: CONFIG.behance && `https://www.behance.net/${CONFIG.behance}`,
  dribbble: CONFIG.dribbble && `https://dribbble.com/${CONFIG.dribbble}`,
};
// Номера WhatsApp нет: вместо перехода окно с предложением написать в Telegram
const waOff = $('#wa-off');
$('.close', waOff).addEventListener('click', () => waOff.close());
$('a', waOff).addEventListener('click', () => waOff.close());
waOff.addEventListener('click', e => { if (e.target === waOff) waOff.close(); });

let toastTimer;
function toast(text) {
  const el = $('.toast');
  el.textContent = text;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2500);
}
$$('[data-contact]').forEach(a => {
  const url = urls[a.dataset.contact];
  if (url) { a.href = url; a.target = '_blank'; a.rel = 'noopener'; a.hidden = false; }
  else if (a.dataset.contact === 'whatsapp') a.addEventListener('click', e => { e.preventDefault(); if (oops.open) oops.close(); waOff.showModal(); });
  else a.addEventListener('click', e => { e.preventDefault(); toast(t('toast.soon')); });
});
$('#print-contacts').textContent = Object.values(urls).filter(Boolean).join('   ');

$('#year').textContent = new Date().getFullYear();

setLang(store.get('lang') || 'ru');
