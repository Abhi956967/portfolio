// Mock-up only: theme and font switcher, 3D tilt, cursor light, scroll reveal.
const FONTS = [
  ['cormorant', 'Cormorant'],
  ['playfair', 'Playfair'],
  ['bodoni', 'Bodoni'],
  ['instrument', 'Instrument'],
  ['marcellus', 'Marcellus'],
];

const root = document.documentElement;
const params = new URLSearchParams(location.search);
const store = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
const load = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } };
const esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function apply(kind, value) {
  root.dataset[kind] = value;
  store('mock4-' + kind, value);
  document.querySelectorAll(`[data-set="${kind}"]`).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.value === value)));
}

function build(id, kind, list) {
  const box = document.getElementById(id);
  list.forEach(([value, label, bg, accent]) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.dataset.set = kind;
    b.dataset.value = value;
    b.title = label;
    if (kind === 'theme') {
      b.className = 'sw-theme';
      b.innerHTML = `<span class="sw-dot" style="background:${bg};border-color:${accent}"><span style="background:${accent}"></span></span><span>${label}</span>`;
    } else {
      b.className = 'sw-font';
      b.textContent = label;
    }
    b.addEventListener('click', () => apply(kind, value));
    box.appendChild(b);
  });
}

build('fonts', 'font', FONTS);
apply('theme', params.get('t') || load('mock4-theme') || 'ivory');
apply('font', params.get('f') || load('mock4-font') || 'marcellus');

const calm = matchMedia('(prefers-reduced-motion: reduce)');

// Cursor light in the hero.
const hero = document.getElementById('hero');
if (hero) hero.addEventListener('pointermove', (e) => {
  const r = hero.getBoundingClientRect();
  hero.style.setProperty('--mx', e.clientX - r.left + 'px');
  hero.style.setProperty('--my', e.clientY - r.top + 'px');
});

// 3D tilt on the demo frame.
const stage = document.getElementById('stage');
if (stage) stage.addEventListener('pointermove', (e) => {
  if (calm.matches) return;
  const r = stage.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5;
  const y = (e.clientY - r.top) / r.height - 0.5;
  stage.style.setProperty('--ry', (x * 14).toFixed(2) + 'deg');
  stage.style.setProperty('--rx', (-y * 10).toFixed(2) + 'deg');
});
if (stage) stage.addEventListener('pointerleave', () => {
  stage.style.removeProperty('--rx');
  stage.style.removeProperty('--ry');
});

// Entrance and scroll motion start only when the page is really on screen,
// so nothing can get stuck hidden. Content is visible by default.
function startMotion() {
  root.classList.add('anim');
  if (!('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach((el) => {
    if (el.getBoundingClientRect().top > innerHeight) { el.classList.add('pre'); io.observe(el); }
  });
}
if (!calm.matches && !params.has('static')) {
  if (document.visibilityState === 'visible') startMotion();
  else document.addEventListener('visibilitychange', startMotion, { once: true });
}

// ---------- WhatsApp launcher ----------
// Mock only. On the real site the button builds a wa.me link with the message and a
// "(via abhishekmaurya.dev/page)" tag; a phone opens WhatsApp directly and a desktop
// shows this QR panel. No bot replies at launch: the owner answers by hand.
const TIPS = ['Chat with me on WhatsApp.', 'Hiring, or have a project in mind?', 'Click to open WhatsApp.'];
const fab = document.getElementById('wa-fab');
const panel = document.getElementById('wa-panel');
const tip = document.getElementById('wa-tip');
const tipText = document.getElementById('wa-tip-text');
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
let tipRun = 0;

async function typeTips() {
  const run = ++tipRun;
  tip.classList.add('show');
  for (let i = 0; run === tipRun; i = (i + 1) % TIPS.length) {
    const text = TIPS[i];
    if (calm.matches) { tipText.textContent = text; return; }
    for (let n = 1; n <= text.length && run === tipRun; n++) { tipText.textContent = text.slice(0, n); await wait(28); }
    await wait(1800);
  }
}
function hideTip() { tipRun++; tip.classList.remove('show'); }
function openWizard(open) {
  panel.hidden = !open;
  fab.setAttribute('aria-expanded', String(open));
  hideTip();
}
fab.addEventListener('click', () => openWizard(panel.hidden));
document.getElementById('wa-close').addEventListener('click', () => openWizard(false));
document.querySelectorAll('[data-wa-open]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); openWizard(true); }));
fab.addEventListener('pointerenter', () => { if (panel.hidden) typeTips(); });
fab.addEventListener('focus', () => { if (panel.hidden) typeTips(); });
fab.addEventListener('pointerleave', hideTip);
fab.addEventListener('blur', hideTip);
if (params.has('tip')) { tipText.textContent = TIPS[0]; tip.classList.add('show'); }
if (params.has('wa')) openWizard(true);

// ---------- Light / dark switch ----------
document.getElementById('mode').addEventListener('click', () => apply('theme', root.dataset.theme === 'ivory' ? 'sapphire' : 'ivory'));

// ---------- Live agent screen (sample call, loops) ----------
const CALL = [
  ['Agent', 'Hello! Am I speaking with Rohan?'],
  ['Lead', 'Yes, speaking.'],
  ['Agent', 'You asked about a home loan. Is this a good time?'],
  ['Lead', 'Yes, go ahead.'],
  ['Agent', 'What loan amount are you looking for?'],
  ['Lead', 'Around four million.'],
  ['Agent', 'Thank you. An advisor will call you today.'],
];
const lines = document.getElementById('con-lines');
if (lines) {
  const put = ([who, text]) => {
    const p = document.createElement('p');
    if (who === 'Lead') p.className = 'lead';
    const b = document.createElement('b'); b.textContent = who;
    p.append(b, text);
    lines.appendChild(p);
    while (lines.childElementCount > 3) lines.firstElementChild.remove();
  };
  CALL.slice(0, 3).forEach(put);
  if (!calm.matches && !params.has('static')) {
    let n = 3;
    setInterval(() => { if (document.visibilityState === 'visible') put(CALL[n++ % CALL.length]); }, 2200);
  }
}

// ---------- Local time in India ----------
const ist = document.getElementById('ist');
if (ist) {
  const tick = () => { ist.textContent = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit' }).format(new Date()); };
  tick(); setInterval(tick, 30000);
}

// ================= Full demo pass =================
const $ = (id) => document.getElementById(id);
const onHome = !!$('glance');
const home = (hash) => (onHome ? hash : 'index.html' + hash);

// ---------- Scroll progress and active menu link ----------
const navEl = document.querySelector('.nav');
if (navEl) {
  const bar = document.createElement('i'); bar.className = 'sprog'; navEl.appendChild(bar);
  const prog = () => { const h = document.documentElement; bar.style.setProperty('--sp', (h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)).toFixed(4)); };
  addEventListener('scroll', prog, { passive: true }); prog();
  if (onHome && 'IntersectionObserver' in window) {
    const links = [...document.querySelectorAll('.links a')];
    const spy = new IntersectionObserver((es) => es.forEach((en) => {
      if (en.isIntersecting) links.forEach((a) => a.setAttribute('aria-current', String(a.getAttribute('href') === '#' + en.target.id)));
    }), { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('main section[id]').forEach((sec) => spy.observe(sec));
  }
}

// ---------- Demo player (sample: a 2-minute video shown at 8x speed) ----------
const reel = $('player');
if (reel) {
  const DUR = 120, MARKS = [0, 35, 65, 100];
  const CAPS = ['Leads waited hours for a call back.', 'The agent calls within minutes, in the lead’s language.', 'Good leads reach the sales team with a score.', 'Result: [X]% more leads contacted in the first hour.'];
  const scenes = [...reel.querySelectorAll('.scene')], chaps = [...$('pl-chaps').children];
  const btn = $('pl-btn'), fill = $('pl-fill'), time = $('pl-time'), cap = $('pl-cap'), track = $('pl-track');
  const fmt = (s) => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
  let t = 0, timer = null;
  const draw = () => {
    let i = 0; MARKS.forEach((m, k) => { if (t >= m) i = k; });
    fill.style.width = (t / DUR * 100) + '%';
    time.textContent = fmt(t) + ' / 2:00';
    cap.textContent = CAPS[i];
    scenes.forEach((s, k) => s.classList.toggle('on', k === i));
    chaps.forEach((c, k) => c.setAttribute('aria-current', String(k === i)));
  };
  const play = (on) => {
    clearInterval(timer); timer = null;
    if (on) {
      reel.classList.add('started');
      if (t >= DUR) t = 0;
      timer = setInterval(() => { t += 0.8; if (t >= DUR) { t = DUR; play(false); } draw(); }, 100);
    }
    reel.classList.toggle('playing', on); btn.classList.toggle('on', on);
  };
  const seek = (s) => { t = Math.max(0, Math.min(DUR, s)); reel.classList.add('started'); draw(); };
  $('pl-big').addEventListener('click', () => play(true));
  btn.addEventListener('click', () => play(!timer));
  chaps.forEach((c) => c.addEventListener('click', () => { seek(+c.dataset.t); play(true); }));
  track.addEventListener('click', (e) => { const r = track.getBoundingClientRect(); seek((e.clientX - r.left) / r.width * DUR); });
  if (params.has('play')) { seek(+params.get('play')); }
  else draw();
}

// ---------- Call sample (no sound in the mock-up) ----------
const au = $('audio');
if (au) {
  const bars = [...$('au-wave').children], b = $('au-btn'), out = $('au-time');
  let p = 0, tm = null;
  const draw = () => { bars.forEach((x, k) => x.classList.toggle('on', k / bars.length < p)); out.textContent = '0:' + String(Math.round(p * 15)).padStart(2, '0'); };
  const run = (on) => { clearInterval(tm); tm = null; if (on) { if (p >= 1) p = 0; tm = setInterval(() => { p += 1 / 150; if (p >= 1) { p = 1; run(false); } draw(); }, 100); } b.classList.toggle('on', on); };
  b.addEventListener('click', () => run(!tm));
  if (params.has('static')) { p = 0.4; draw(); }
}

// ---------- Architecture: highlight each step in turn ----------
const pipe = $('pipe');
if (pipe) {
  const nodes = [...pipe.children], now = $('pipe-now');
  let k = 0;
  const step = (i) => { k = i; nodes.forEach((n, j) => n.classList.toggle('on', j === i)); now.textContent = nodes[i].querySelector('strong').textContent; };
  step(params.has('static') ? 3 : 0);
  nodes.forEach((n, i) => n.addEventListener('pointerenter', () => step(i)));
  if (!calm.matches && !params.has('static')) setInterval(() => { if (document.visibilityState === 'visible' && !pipe.matches(':hover')) step((k + 1) % nodes.length); }, 1100);
}

// ---------- AI assistant (canned sample answers; the real one reads the site content) ----------
const aiOut = $('ai-out');
if (aiOut) {
  const ANSWERS = [
    [/build|make|project|work on|what do you do/i, 'I build voice agents, chat assistants and document search for real businesses, and I keep them running in production.', 'Sources: Projects, Resume'],
    [/tool|stack|tech|python|language|framework/i, 'Mostly Python, FastAPI, Postgres with pgvector and LLM APIs. I test every agent with evals before launch.', 'Sources: Skills, Case studies'],
    [/role|hire|hiring|job|open|available|freelance/i, '[Sample answer] The fastest way to reach me is WhatsApp or email, both on this page.', 'Source: Contact'],
  ];
  const FALLBACK = ["I don't have that in my projects or resume, so I won't guess. Please ask Abhishek directly.", 'No source found'];
  const input = $('ai-in');
  let run = 0;
  const ask = async (q) => {
    q = q.trim(); if (!q) return;
    const me = ++run;
    const hit = ANSWERS.find(([re]) => re.test(q));
    const [text, src] = hit ? [hit[1], hit[2]] : FALLBACK;
    aiOut.hidden = false; aiOut.textContent = '';
    const qEl = document.createElement('p'); qEl.className = 'ai-q'; qEl.textContent = q;
    const aEl = document.createElement('div'); aEl.className = 'ai-a'; aEl.innerHTML = '<span class="typing"><i></i><i></i><i></i></span>';
    aiOut.append(qEl, aEl); input.value = '';
    if (!calm.matches && !params.has('static')) {
      await wait(700); if (me !== run) return;
      aEl.textContent = '';
      for (let n = 1; n <= text.length && me === run; n++) { aEl.textContent = text.slice(0, n); await wait(12); }
    }
    if (me !== run) return;
    aEl.textContent = text;
    const s = document.createElement('span'); s.className = 'tags'; s.textContent = src; aEl.appendChild(s);
  };
  [...$('ai-chips').children].forEach((c) => c.addEventListener('click', () => ask(c.textContent)));
  $('ai-go').addEventListener('click', () => ask(input.value));
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); ask(input.value); } });
  // ?ask= is handled by the Ask my AI window.
}

// ---------- Contact form (mock: nothing is sent) ----------
const cform = $('cform');
if (cform) {
  $('cform-open').addEventListener('click', (e) => { e.preventDefault(); cform.hidden = !cform.hidden; $('cdone').hidden = true; if (!cform.hidden) cform.elements[0].focus(); });
  cform.addEventListener('submit', (e) => { e.preventDefault(); cform.reset(); cform.hidden = true; $('cdone').hidden = false; });
}

// ---------- Overlays: resume preview and Ctrl K quick menu ----------
function overlay(html) {
  const o = document.createElement('div'); o.className = 'ov'; o.hidden = true; o.innerHTML = html;
  o.addEventListener('click', (e) => { if (e.target === o) o.hidden = true; });
  document.body.appendChild(o); return o;
}
const resume = overlay('<div class="sheet" role="dialog" aria-label="Resume preview"><div class="sheet-top"><strong>Resume preview</strong><span><button type="button" class="go" data-x>Download PDF</button> <button type="button" data-x>Close</button></span></div><div class="paper"><h4>Abhishek Maurya</h4><small>AI/ML Engineer · Forward Deployed Engineer</small><i class="h"></i><i></i><i></i><i class="s"></i><i class="h"></i><i></i><i class="s"></i><i></i><i class="h"></i><i></i><i class="s"></i></div></div>');
resume.querySelectorAll('[data-x]').forEach((b) => b.addEventListener('click', () => { resume.hidden = true; }));
document.querySelectorAll('a[href="#resume"]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); resume.hidden = false; }));

const ACTIONS = [
  ['Overview', 'Section', () => { location.href = home('#glance'); }],
  ['Featured demo', 'Section', () => { location.href = home('#demo'); }],
  ['Projects', 'Section', () => { location.href = home('#work'); }],
  ['How a call flows', 'Section', () => { location.href = home('#flow'); }],
  ['Test results', 'Section', () => { location.href = home('#evals'); }],
  ['Skills and tools', 'Section', () => { location.href = home('#stack'); }],
  ['Engineering notes', 'Section', () => { location.href = home('#notes'); }],
  ['Contact', 'Section', () => { location.href = home('#talk'); }],
  ['Open resume', 'Action', () => { resume.hidden = false; }],
  ['Chat on WhatsApp', 'Action', () => openWizard(true)],
  ['Switch light / dark', 'Action', () => $('mode').click()],
  ['Ask my AI a question', 'Action', () => { if (window.openAsk) window.openAsk('', ''); }],
];
const pal = overlay('<div class="pal" role="dialog" aria-label="Quick menu"><input type="text" placeholder="Where do you want to go?" aria-label="Search the site"><ul></ul></div>');
const palIn = pal.querySelector('input'), palList = pal.querySelector('ul');
let sel = 0, shown = ACTIONS;
function drawPal() {
  const q = palIn.value.trim().toLowerCase();
  shown = ACTIONS.filter(([n]) => n.toLowerCase().includes(q));
  sel = Math.min(sel, Math.max(0, shown.length - 1));
  palList.textContent = '';
  shown.forEach(([n, kind, fn], i) => {
    const li = document.createElement('li'); li.setAttribute('aria-selected', String(i === sel));
    li.append(n); const s = document.createElement('span'); s.textContent = kind; li.appendChild(s);
    li.addEventListener('click', () => { pal.hidden = true; fn(); });
    palList.appendChild(li);
  });
}
function openPal() { pal.hidden = false; palIn.value = ''; sel = 0; drawPal(); palIn.focus(); }
palIn.addEventListener('input', () => { sel = 0; drawPal(); });
palIn.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowDown') { sel = (sel + 1) % shown.length; drawPal(); e.preventDefault(); }
  if (e.key === 'ArrowUp') { sel = (sel - 1 + shown.length) % shown.length; drawPal(); e.preventDefault(); }
  if (e.key === 'Enter' && shown[sel]) { pal.hidden = true; shown[sel][2](); }
});
addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openPal(); }
  if (e.key === 'Escape') { pal.hidden = true; resume.hidden = true; }
});
// No Ctrl K button in the header (owner decision). The Ctrl+K shortcut and the phone menu's "Quick menu" still open it.
if (params.has('pal')) openPal();
if (params.has('resume')) resume.hidden = false;
const footRow = document.querySelector('.foot-row');
// Studio is not linked from the public site (owner decision); the owner opens /studio from a bookmark.

// ================= Pages pass: menu, lists, article =================
// ---------- Menu for phone and tablet ----------
const menuBtn = $('menu-btn');
if (menuBtn) {
  const links = [...document.querySelectorAll('.links a')].map((a) => `<a href="${esc(a.getAttribute('href'))}">${esc(a.textContent)}</a>`).join('');
  const sheet = document.createElement('div');
  sheet.className = 'msheet'; sheet.id = 'msheet'; sheet.hidden = true;
  sheet.innerHTML = `<nav aria-label="Menu">${links}<a href="#resume" data-res>Resume</a></nav><div class="msheet-foot"><button type="button" data-pal>Quick menu</button><button type="button" data-mode>Light / dark</button></div>`;
  document.querySelector('.nav').appendChild(sheet);
  const setOpen = (o) => { sheet.hidden = !o; menuBtn.setAttribute('aria-expanded', String(o)); menuBtn.setAttribute('aria-label', o ? 'Close the menu' : 'Open the menu'); document.body.classList.toggle('menu-open', o); };
  menuBtn.addEventListener('click', () => setOpen(sheet.hidden));
  sheet.querySelectorAll('nav a').forEach((a) => a.addEventListener('click', (e) => { setOpen(false); if (a.hasAttribute('data-res')) { e.preventDefault(); resume.hidden = false; } }));
  sheet.querySelector('[data-pal]').addEventListener('click', () => { setOpen(false); openPal(); });
  sheet.querySelector('[data-mode]').addEventListener('click', () => $('mode').click());
  addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });
  matchMedia('(min-width: 1024px)').addEventListener('change', (m) => { if (m.matches) setOpen(false); });
  if (params.has('menu')) setOpen(true);
}

// ---------- Studio sync (mock-up) ----------
// Studio saves to localStorage "studio-v1". If it exists, the public pages show what was published there.
(() => {
  let S; try { S = JSON.parse(localStorage.getItem('studio-v1')); } catch (e) { return; }
  if (!S || S.v !== 1) return;
  const norm = (t) => String(t || '').replace(/\s+/g, ' ').trim().toLowerCase();
  const st = S.settings || {};
  // Header: status badge, role line, name.
  const badge = document.querySelector('.nav .status');
  if (badge) { if (!st.open) badge.remove(); else if (st.openLabel) badge.lastChild.textContent = st.openLabel; }
  const role = document.querySelector('.brand-r'); if (role && st.role) role.textContent = st.role;
  const nm = document.querySelector('.brand-n'); if (nm && st.name) nm.textContent = st.name;
  if (st.resumeBtn === false) document.querySelectorAll('.nav-cta, .talk-intro .text-link').forEach((e) => e.remove());
  // Contact facts.
  document.querySelectorAll('.talk-facts > div').forEach((d) => {
    const k = norm(d.querySelector('dt') && d.querySelector('dt').textContent), dd = d.querySelector('dd');
    if (k === 'reply time' && st.replyTime) dd.textContent = st.replyTime;
    if (k === 'open to' && st.openTo) dd.textContent = st.openTo;
  });
  // Skills.
  const sk = document.querySelector('.sec-b.skills');
  if (sk && Array.isArray(st.skills)) sk.innerHTML = st.skills.filter((g) => g.items.length).map((g) => `<div class="sk-row"><h3 class="sk-h caps">${esc(g.g)}</h3><ul class="sk-list">${g.items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>`).join('');
  // Existing cards: hide unpublished or deleted ones, update edited text.
  const known = (coll) => (S[coll] || []).filter((x) => x.orig);
  const apply = (sel, coll, titleSel, sumSel) => document.querySelectorAll(sel).forEach((card) => {
    const h = card.querySelector(titleSel); if (!h) return;
    const it = known(coll).find((x) => norm(x.orig) === norm(h.textContent));
    if (!it) { card.remove(); return; } // deleted in Studio
    if (it.status !== 'published') { card.remove(); return; }
    h.textContent = it.title; const p = card.querySelector(sumSel); if (p && it.summary) p.textContent = it.summary;
  });
  apply('.pcard', 'projects', 'h3', '.pb > p');
  apply('.wrow', 'writing', '.wt strong', '.wt .note');
  // New items published in Studio.
  const box = document.getElementById('items');
  const nice = (t) => new Date(t).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' });
  if (box && box.classList.contains('pgrid')) (S.projects || []).filter((x) => !x.orig && x.status === 'published').forEach((x) => box.insertAdjacentHTML('afterbegin', `<a class="pcard item" href="case-study.html" data-cat="${esc(x.category)}"><div class="pv"><div class="ncov a" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></div><span class="kind">New</span></div><div class="pb"><span class="tags">${esc(x.category)} · ${esc(x.year)}</span><h3 class="h3">${esc(x.title)}</h3><p>${esc(x.summary)}</p><span class="tags">${(x.tools || []).map(esc).join(' · ')}</span><span class="row-a caps">Read case study →</span></div></a>`));
  if (box && box.classList.contains('wlist')) (S.writing || []).filter((x) => !x.orig && x.status === 'published').sort((a, b) => a.published - b.published).forEach((x) => { const kind = { article: 'Article', note: 'Note', video: 'Video' }[x.type] || 'Article'; box.insertAdjacentHTML('afterbegin', `<a class="wrow item" href="article.html" data-cat="${esc(x.topic)}" data-kind="${kind}" data-year="${new Date(x.published).getFullYear()}"><span class="tags">${nice(x.published)}</span><span class="wt"><strong>${esc(x.title)}</strong><span class="note">${esc(x.summary)}</span></span><span class="wk"><span class="tags">${esc(x.topic)}</span><span class="kind-s k-${x.type === 'video' ? 'video' : x.type}">${kind}</span><span class="note">${Math.max(1, x.readMin || 1)} min read</span></span></a>`); });
  // Filter counts.
  if (box) document.querySelectorAll('.chips.filt button[data-f]').forEach((b) => { const n = b.dataset.f === 'all' ? box.querySelectorAll('.item').length : box.querySelectorAll(`.item[data-cat="${b.dataset.f}"]`).length; const el = b.querySelector('b'); if (el) el.textContent = n; });
  const cnt = document.querySelector('h1 .count'); if (cnt && box) cnt.textContent = box.querySelectorAll('.item').length;
})();

// ---------- Filter, search and pages for list pages ----------
const list = $('list');
if (list && $('items')) {
  const per = +list.dataset.per || 6;
  const items = [...$('items').querySelectorAll('.item')];
  const pager = $('pager'), info = $('list-info'), empty = $('empty'), q = $('q');
  let cat = 'all', kind = 'all', page = Math.max(1, +params.get('page') || 1);
  const press = (group, attr, val) => list.querySelectorAll(group + ' button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset[attr] === val)));
  function draw(scroll) {
    const text = q ? q.value.trim().toLowerCase() : '';
    const hits = items.filter((it) => (cat === 'all' || it.dataset.cat === cat) && (kind === 'all' || it.dataset.kind === kind) && (!text || it.textContent.toLowerCase().includes(text)));
    const pages = Math.max(1, Math.ceil(hits.length / per));
    page = Math.min(page, pages);
    items.forEach((it) => { it.hidden = true; });
    hits.slice((page - 1) * per, page * per).forEach((it) => { it.hidden = false; });
    // Year headings for the writing list.
    list.querySelectorAll('.yr').forEach((h) => h.remove());
    let last = '';
    hits.slice((page - 1) * per, page * per).forEach((it) => {
      if (it.dataset.year && it.dataset.year !== last) { last = it.dataset.year; const h = document.createElement('p'); h.className = 'yr caps'; h.textContent = last; it.before(h); }
    });
    empty.hidden = hits.length > 0;
    if (info) info.textContent = hits.length ? `Showing ${(page - 1) * per + 1}–${Math.min(page * per, hits.length)} of ${hits.length}` : '';
    pager.textContent = '';
    if (pages > 1) {
      const mk = (label, to, opts = {}) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = label; if (opts.cur) b.setAttribute('aria-current', 'page'); if (opts.off) b.disabled = true; if (opts.aria) b.setAttribute('aria-label', opts.aria); b.addEventListener('click', () => { page = to; draw(true); }); pager.appendChild(b); };
      mk('← Previous', page - 1, { off: page === 1, aria: 'Previous page' });
      for (let n = 1; n <= pages; n++) mk(String(n), n, { cur: n === page, aria: 'Page ' + n });
      mk('Next →', page + 1, { off: page === pages, aria: 'Next page' });
    }
    if (scroll) list.scrollIntoView({ behavior: calm.matches ? 'auto' : 'smooth', block: 'start' });
  }
  list.querySelectorAll('.filt button').forEach((b) => b.addEventListener('click', () => { cat = b.dataset.f; page = 1; press('.filt', 'f', cat); draw(); }));
  list.querySelectorAll('.kinds button').forEach((b) => b.addEventListener('click', () => { kind = b.dataset.k; page = 1; press('.kinds', 'k', kind); draw(); }));
  if (q) q.addEventListener('input', () => { page = 1; draw(); });
  if (params.get('cat')) { cat = params.get('cat'); press('.filt', 'f', cat); }
  draw();
}

// ---------- Article: contents, copy buttons, share ----------
const prose = $('prose');
if (prose) {
  const toc = $('toc');
  const heads = [...prose.querySelectorAll('h2[id]')];
  heads.forEach((h) => { const a = document.createElement('a'); a.href = '#' + h.id; a.textContent = h.textContent; toc.appendChild(a); });
  if ('IntersectionObserver' in window) {
    const marks = [...toc.children];
    const io = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) marks.forEach((m) => m.setAttribute('aria-current', String(m.getAttribute('href') === '#' + en.target.id))); }), { rootMargin: '-20% 0px -70% 0px' });
    heads.forEach((h) => io.observe(h));
  }
  prose.querySelectorAll('.copy').forEach((b) => b.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(b.nextElementSibling.textContent); } catch (e) {}
    b.textContent = 'Copied'; setTimeout(() => { b.textContent = 'Copy'; }, 1500);
  }));
  const share = $('share');
  if (share) share.addEventListener('click', async () => { try { await navigator.clipboard.writeText(location.href); } catch (e) {} share.textContent = 'Link copied'; setTimeout(() => { share.textContent = 'Copy link'; }, 1500); });
}

// ================= Footer polish =================
// Mock-up font bar: collapsed to an "Aa" button so it never covers the page.
const sw = document.querySelector('.switch');
if (sw) {
  const t = document.createElement('button'); t.type = 'button'; t.className = 'sw-toggle'; t.textContent = 'Aa';
  t.setAttribute('aria-label', 'Show font options (mock-up only)'); t.setAttribute('aria-expanded', 'false');
  t.addEventListener('click', () => { const o = sw.classList.toggle('open'); t.setAttribute('aria-expanded', String(o)); });
  sw.prepend(t);
}
// WhatsApp button moves up when the footer's last line is on screen, so it never sits on top of it.
const waBox = document.querySelector('.wa'), lastRow = document.querySelector('.foot-row');
if (waBox && lastRow && 'IntersectionObserver' in window) {
  new IntersectionObserver(([e]) => { waBox.classList.toggle('lift', e.isIntersecting); document.body.classList.toggle('at-end', e.isIntersecting); }).observe(lastRow);
}

// ================= Ask my AI: one button, a chat window slides in =================
// Mock-up: canned answers. The real one answers from the site content (RAG) and shows its sources.
(() => {
  const SP = '<svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M8 1.5l1.6 4.2 4.4 1.6-4.4 1.6L8 13.1 6.4 8.9 2 7.3l4.4-1.6z"/></svg>';
  const KB = [
    [/latency|fast|slow|speed|reply time/i, 'On the outbound voice agent, replies start in about [X] ms. I got there by streaming the reply and caching common lines.', [['Case study: What broke', 'case-study.html#broke']]],
    [/voice|call|phone|outbound/i, 'The outbound voice agent calls a new lead within minutes, asks three questions in the lead’s language and sends good leads to sales.', [['Case study', 'case-study.html'], ['Demo video', 'index.html#demo']]],
    [/test|eval|accura|correct/i, 'Every agent is tested before release. This assistant passes [X]% of 40 test questions, and it says so when it does not know.', [['Tested section', 'index.html#evals']]],
    [/build|make|project|work on|what do you do/i, 'I build voice agents, chat assistants and document search for real businesses, and I keep them running in production.', [['Projects', 'projects.html'], ['Resume', '#resume']]],
    [/tool|stack|tech|python|language|framework/i, 'Mostly Python, FastAPI, Postgres with pgvector and LLM APIs, with n8n for automation. Everything is tested with evals.', [['Skills', 'index.html#stack']]],
    [/role|hire|hiring|job|open|available|freelance|contact|reach/i, '[Sample answer] Yes. The fastest way to reach me is WhatsApp or email.', [['Contact', 'index.html#talk']]],
  ];
  const FALL = ["I don't have that in my projects or resume, so I won't guess. You can ask Abhishek directly on WhatsApp or email.", [['Contact', 'index.html#talk']]];
  const SUGG = ['What do you build?', 'How fast is the voice agent?', 'How do you test your agents?', 'Are you open to new roles?'];

  const d = document.createElement('div');
  d.className = 'aid'; d.hidden = true;
  d.innerHTML = `<div class="aid-back" data-close></div>
  <section class="aid-panel" role="dialog" aria-modal="true" aria-labelledby="aid-t">
    <header class="aid-head"><span class="mono">AM</span><div><h2 id="aid-t">Ask about my work</h2><p><span class="dot"></span>AI assistant · answers from my projects and resume</p></div><button type="button" class="aid-x" data-close aria-label="Close the assistant"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M3 3l10 10M13 3L3 13"/></svg></button></header>
    <p class="aid-ctx" hidden></p>
    <div class="aid-log" aria-live="polite"></div>
    <div class="aid-sugg chips"></div>
    <form class="aid-form"><label class="sr" for="aid-in">Your question</label><input id="aid-in" type="text" autocomplete="off" placeholder="Ask anything about my work"><button type="submit" aria-label="Send">${SP}</button></form>
    <p class="aid-note">Tested: [X]% correct on 40 questions · Sample answers in this mock-up</p>
  </section>`;
  document.body.appendChild(d);
  const log = d.querySelector('.aid-log'), inp = d.querySelector('#aid-in'), ctx = d.querySelector('.aid-ctx'), sugg = d.querySelector('.aid-sugg');
  const fast = () => calm.matches || params.has('static');
  const bubble = (cls, html) => { const b = document.createElement('div'); b.className = 'aid-m ' + cls; b.innerHTML = html; log.appendChild(b); log.scrollTop = log.scrollHeight; return b; };
  const greet = () => { if (!log.children.length) bubble('bot', 'Hi, I am Abhishek’s assistant. Ask me about his projects, tools or how he works.'); };
  sugg.innerHTML = SUGG.map((q) => `<button type="button">${q}</button>`).join('');
  sugg.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { ask(b.textContent); inp.focus({ preventScroll: true }); } });
  let run = 0;
  async function ask(q) {
    q = q.trim(); if (!q) return; const me = ++run;
    bubble('me', q.replace(/</g, '&lt;')); inp.value = '';
    const [text, src] = (KB.find(([re]) => re.test(q)) || [null, ...FALL]).slice(1);
    const a = bubble('bot', '<span class="typing"><i></i><i></i><i></i></span>');
    if (!fast()) { await wait(650); if (me !== run) return; a.textContent = ''; for (let n = 1; n <= text.length && me === run; n++) { a.textContent = text.slice(0, n); await wait(10); } }
    a.textContent = text;
    const s = document.createElement('div'); s.className = 'aid-src';
    s.innerHTML = '<span>Sources</span>' + src.map(([t, h]) => `<a href="${h}">${t}</a>`).join('');
    a.appendChild(s); log.scrollTop = log.scrollHeight;
  }
  let last = null;
  function open(q, about) {
    last = document.activeElement; d.hidden = false; document.body.classList.add('aid-on');
    requestAnimationFrame(() => d.classList.add('on'));
    ctx.hidden = !about; if (about) ctx.innerHTML = `${SP}<span>Asking about: <b>${esc(about)}</b></span>`;
    greet(); if (q) ask(q); setTimeout(() => inp.focus({ preventScroll: true }), 60);
  }
  function close() { d.classList.remove('on'); document.body.classList.remove('aid-on'); setTimeout(() => { d.hidden = true; }, fast() ? 0 : 300); if (last) last.focus(); }
  d.addEventListener('click', (e) => { if (e.target.closest('[data-close]')) close(); });
  d.querySelector('.aid-form').addEventListener('submit', (e) => { e.preventDefault(); ask(inp.value); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !d.hidden) close(); });
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-ask]'); if (!t || d.contains(t)) return;
    e.preventDefault(); const q = t.getAttribute('data-ask'); open(q || '', t.getAttribute('data-ask-ctx') || '');
  });
  window.openAsk = open;
  if (params.has('ask')) open(params.get('ask') || '', params.get('about') || '');
})();
// Contact: live India time next to "Based in"
const ist2 = document.getElementById('ist2');
if (ist2) { const t2 = () => { ist2.textContent = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit' }).format(new Date()); }; t2(); setInterval(t2, 30000); }

// ================= Premium header behaviour =================
(() => {
  const nav = document.querySelector('.nav'); if (!nav) return;
  // Glass + shrink after 12 px; hide when scrolling down past 480 px, show on any scroll up.
  let lastY = scrollY;
  const onScroll = () => {
    const y = scrollY;
    nav.classList.toggle('scrolled', y > 12);
    const menuOpen = document.querySelector('.msheet:not([hidden])');
    if (!menuOpen && !document.body.classList.contains('aid-on')) nav.classList.toggle('hide', y > 480 && y > lastY + 4);
    if (y < lastY - 4 || y < 480) nav.classList.remove('hide');
    lastY = y;
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  nav.addEventListener('focusin', () => nav.classList.remove('hide'));

  // Mark the current page in the menu on inner pages.
  const file = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.links a').forEach((a) => { const h = a.getAttribute('href') || ''; if (!h.includes('#') && h === file) a.setAttribute('aria-current', 'page'); });
  if (file === 'case-study.html' || file === 'article.html') {
    const t = [...document.querySelectorAll('.links a')].find((a) => a.getAttribute('href') === (file === 'article.html' ? 'writing.html' : 'projects.html'));
    if (t) t.setAttribute('aria-current', 'page');
  }

  // Sliding indicator: follows hover, rests on the current link.
  const box = nav.querySelector('.links'), ind = nav.querySelector('.links-ind'); if (!box || !ind) return;
  const moveTo = (a) => {
    if (!a) { ind.style.opacity = '0'; return; }
    ind.style.opacity = '1'; ind.style.width = a.offsetWidth + 'px'; ind.style.transform = `translateX(${a.offsetLeft}px)`;
  };
  const current = () => box.querySelector('a[aria-current="true"], a[aria-current="page"]');
  box.addEventListener('mouseover', (e) => { const a = e.target.closest('a'); if (a) moveTo(a); });
  box.addEventListener('mouseleave', () => moveTo(current()));
  box.addEventListener('focusin', (e) => { const a = e.target.closest('a'); if (a) moveTo(a); });
  new MutationObserver(() => { if (!box.matches(':hover')) moveTo(current()); }).observe(box, { attributes: true, subtree: true, attributeFilter: ['aria-current'] });
  addEventListener('resize', () => moveTo(current()));
  moveTo(current());
})();

// ================= Final optimise pass =================
// Skip link to the main content (first Tab press on every page).
(() => {
  const main = document.querySelector('main'); if (!main) return;
  if (!main.id) main.id = 'main';
  main.setAttribute('tabindex', '-1');
  const s = document.createElement('a'); s.className = 'skip'; s.href = '#' + main.id; s.textContent = 'Skip to content';
  document.body.prepend(s);
})();
