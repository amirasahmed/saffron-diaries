import { PLACES, MOODS, SUGGEST_EMAIL } from './data.js';
import { ICONS } from './icons.js';
import { ASKED, rankPlaces, shuffle } from './quiz.js';
import GALLERY from './gallery.json';

const BASE = import.meta.env.BASE_URL;
const byId = Object.fromEntries(PLACES.map((p) => [p.id, p]));

// Each café keeps the same pastel everywhere it appears
const pastel = (p) => `var(--pastel-${(PLACES.indexOf(p) % 5) + 1})`;

// Ratings people write on Rate a Café, kept in this browser only
const RATINGS_KEY = 'saffron-diaries-ratings';

function loadRatings() {
  try {
    return JSON.parse(localStorage.getItem(RATINGS_KEY)) ?? {};
  } catch {
    return {};
  }
}

function saveRating(id, rating) {
  try {
    localStorage.setItem(RATINGS_KEY, JSON.stringify({ ...loadRatings(), [id]: rating }));
    return true;
  } catch {
    return false; // Private browsing or storage turned off
  }
}

const myRating = (p) => loadRatings()[p.id];
const escapeHtml = (text) => text.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

// ---------- Pages ----------
function route() {
  const hash = location.hash.slice(1) || 'home';
  if (hash === 'gallery') return location.replace('#cafes');
  if (hash === 'history') return location.replace('#my-spots');
  const [page, id] = hash.split('/');
  if (page === 'cafe') renderCafePage(byId[id]);
  if (page === 'my-spots') renderHistory();
  if (page === 'rate') renderRate(byId[id]);
  if (page === 'cafes') renderCafes(...cafeFilters);
  document.querySelectorAll('.tab').forEach((s) => s.classList.toggle('active', s.id === `tab-${page}`));
  const navTab = page === 'cafe' ? 'cafes' : page;
  document.querySelectorAll('nav a').forEach((a) => a.classList.toggle('active', a.dataset.tab === navTab));
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', route);

// ---------- Shared pieces ----------
function drinkArt(p) {
  const tags = p.tags ?? [];
  const liquid = tags.includes('Matcha') ? '#a9c08e' : tags.includes('Chai or Adeni tea') ? '#d8a56f' : '#b07a52';
  return `<svg viewBox="0 0 100 80" class="drink" aria-hidden="true">
    <ellipse cx="50" cy="66" rx="27" ry="4" fill="#2b2a27" opacity=".12"/>
    <path d="M44 30 C40 25 48 22 44 16 M56 30 C52 25 60 22 56 16" fill="none" stroke="#2b2a27" stroke-width="1.8" stroke-linecap="round" opacity=".45"/>
    <path d="M68 42 C77 42 77 55 67 55" fill="none" stroke="#2b2a27" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M32 38 H68 V46 C68 58 60 64 50 64 C40 64 32 58 32 46 Z" fill="#fff" stroke="#2b2a27" stroke-width="2.2" stroke-linejoin="round"/>
    <ellipse cx="50" cy="38" rx="18" ry="3.6" fill="${liquid}" stroke="#2b2a27" stroke-width="2.2"/>
  </svg>`;
}

function arch(p, photo = p.photos?.[0] ?? p.logo) {
  const contain = photo === p.logo && p.logoFit === 'contain';
  const bg = contain && p.logoBg ? ` style="background: ${p.logoBg}"` : '';
  return `<div class="arch${contain ? ' fit-contain' : ''}"${bg}>${photo ? `<img src="${BASE}photos/${photo}" alt="${p.name}" loading="lazy" />` : drinkArt(p)}</div>`;
}

const HALAL = {
  confirmed: { label: 'Halal', cls: 'halal-yes' },
  'no-meat': { label: 'Halal', cls: 'halal-yes' },
  ask: { label: 'Ask if halal', cls: 'halal-ask' },
  'not-fully': { label: 'Not fully halal', cls: 'halal-no' },
};
// Softer labels next to the halal one. Cards show 2 at most, picked in this order.
const EXTRAS = [
  { label: 'Prayer space', icon: 'prayerMat', has: (p) => p.tags?.includes('Prayer space nearby') },
  { label: 'Vegetarian-friendly', icon: 'leaf', has: (p) => p.vegetarian },
  { label: 'Open late', icon: 'moon', has: (p) => p.tags?.includes('Open late (some nights)') },
];
// Vegetarian-friendly is food info, so it always sits right next to the halal label
const FOOD = 'Vegetarian-friendly';
const extraBadges = (p, { max = EXTRAS.length, only } = {}) =>
  EXTRAS.filter((x) => x.has(p) && (only === undefined || (x.label === FOOD) === only))
    .slice(0, max)
    .sort((a, b) => (b.label === FOOD) - (a.label === FOOD))
    .map((x) => `<span class="badge extra-badge"><span class="extra-icon">${ICONS[x.icon]}</span>${x.label}</span>`)
    .join('');

const halalBadge = (p) => {
  const h = HALAL[p.halal] ?? HALAL.ask;
  return `<span class="badge ${h.cls}">${h.label}</span>`;
};

function stars(rating) {
  const full = Math.round(rating);
  return `<span class="stars" aria-label="${rating} out of 5">${'★'.repeat(full)}${'☆'.repeat(5 - full)}</span> ${rating}`;
}

function placeCard(p, matched = [], missing = []) {
  return `
    <a class="card" href="#cafe/${p.id}" style="--pastel: ${pastel(p)}">
      ${arch(p)}
      <div class="card-top">
        <span class="badge">${p.type}</span>
        ${halalBadge(p)}
        ${extraBadges(p, { max: 2 })}
        ${p.peek?.length ? '<span class="badge photos-badge">See photos</span>' : ''}
      </div>
      <h3>${p.name}</h3>
      <p class="muted">${[townLabel(p), p.price].filter(Boolean).join(' · ')}</p>
      ${p.description ? `<p>${p.description}</p>` : ''}
      ${p.note ? `<p class="note">${p.note}</p>` : ''}
      ${matched.length ? `<div class="chips">${matched.map((m) => `<span class="chip">✓ ${m}</span>`).join('')}</div>` : ''}
      ${missing.length ? `<div class="chips missing">${missing.map((m) => `<span class="chip">${m}</span>`).join('')}</div>` : ''}
      ${p.rating != null ? `<div class="rating">${stars(p.rating)}</div>` : ''}
      ${myRating(p) ? `<div class="rating my-rating-line">Your rating ${stars(myRating(p).stars)}</div>` : ''}
    </a>`;
}

// A café can have one town, or several locations (each with an optional street address)
const locations = (p) => p.locations ?? [{ town: p.town, address: p.address }];
const townLabel = (p) => locations(p).map((l) => l.town).join(' & ');
const areasOf = (p) => [p.area].flat();
const mapsUrl = (p, l) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(l.address ? `${p.name}, ${l.address}` : `${p.name}, ${l.town}, NJ`)}`;

// ---------- Home: moods ----------
const moodsRoot = document.getElementById('moods');
const moodResults = document.getElementById('mood-results');
const moodNote = document.getElementById('mood-note');
moodsRoot.innerHTML = MOODS.map(
  (m) => `<button class="mood" data-mood="${m.id}"><span class="icon">${ICONS[m.icon]}</span>${m.label}</button>`,
).join('');
moodsRoot.querySelectorAll('.mood').forEach((btn) =>
  btn.addEventListener('click', () => {
    moodsRoot.querySelectorAll('.mood').forEach((b) => b.classList.toggle('active', b === btn));
    const mood = MOODS.find((m) => m.id === btn.dataset.mood);
    const matches = shuffle(PLACES.filter((p) => p.moods?.includes(mood.id))).slice(0, 3);
    moodNote.textContent = mood.note ?? '';
    moodNote.hidden = !mood.note;
    moodResults.innerHTML = matches.length
      ? matches.map((p) => placeCard(p)).join('')
      : '<p class="muted">No spots for this mood yet. Know one? Tell me below!</p>';
  }),
);

// ---------- Home: picks ----------
document.getElementById('picks').innerHTML = PLACES.filter((p) => p.pick)
  .map((p) => placeCard(p))
  .join('');

// ---------- Home: suggestion form ----------
const dialog = document.getElementById('suggest-dialog');
const form = document.getElementById('suggest-form');
const formMsg = document.getElementById('suggest-msg');
document.querySelectorAll('[data-open-suggest]').forEach((btn) =>
  btn.addEventListener('click', () => {
    form.reset();
    formMsg.hidden = true;
    dialog.showModal();
  }),
);
document.getElementById('close-suggest').addEventListener('click', () => dialog.close());
form.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!SUGGEST_EMAIL) {
    formMsg.textContent = "Suggestions aren't open yet. Check back soon!";
    formMsg.hidden = false;
    return;
  }
  const f = new FormData(form);
  const body = `Café: ${f.get('cafe')}\nTown: ${f.get('town')}\nWhat's good: ${f.get('why')}\nFrom: ${f.get('from')}`;
  location.href = `mailto:${SUGGEST_EMAIL}?subject=${encodeURIComponent('Saffron Diaries suggestion')}&body=${encodeURIComponent(body)}`;
  dialog.close();
});

// ---------- Cafés ----------
const cafeRoot = document.getElementById('cafe-root');
const filterRoot = document.getElementById('cafe-filters');
const AREAS = ['All', ...new Set(PLACES.flatMap(areasOf))];

const featureRoot = document.getElementById('feature-filters');

// One town and (optionally) one label at a time; click a label again to clear it
let cafeFilters = ['All', null];
function renderCafes(area = 'All', feature = null) {
  cafeFilters = [area, feature];
  filterRoot.innerHTML = AREAS.map(
    (a) => `<button class="filter ${a === area ? 'active' : ''}" data-area="${a}">${a}</button>`,
  ).join('');
  filterRoot.querySelectorAll('.filter').forEach((b) => b.addEventListener('click', () => renderCafes(b.dataset.area, feature)));
  featureRoot.innerHTML = EXTRAS.map(
    (x) =>
      `<button class="filter ${x.label === feature ? 'active' : ''}" data-feature="${x.label}" aria-pressed="${x.label === feature}"><span class="extra-icon">${ICONS[x.icon]}</span>${x.label}</button>`,
  ).join('');
  featureRoot.querySelectorAll('.filter').forEach((b) =>
    b.addEventListener('click', () => renderCafes(area, b.dataset.feature === feature ? null : b.dataset.feature)),
  );
  const extra = EXTRAS.find((x) => x.label === feature);
  const shown = PLACES.filter((p) => (area === 'All' || areasOf(p).includes(area)) && (!extra || extra.has(p))).sort(
    (a, b) => (b.pick ?? false) - (a.pick ?? false),
  );
  cafeRoot.innerHTML = shown.map((p) => placeCard(p)).join('');
}
renderCafes();

// ---------- Café diary page ----------
function renderCafePage(p) {
  const root = document.getElementById('cafe-page');
  if (!p) {
    root.innerHTML = '<p>That café isn\'t here. <a href="#cafes">See all cafés</a></p>';
    return;
  }
  const section = (title, text) => (text ? `<div class="entry"><h3>${title}</h3><p>${text}</p></div>` : '');
  const photos = (p.photos ?? []).slice(0, 3);
  const locs = locations(p);
  root.innerHTML = `
    <a class="back-link" href="#cafes">← All cafés</a>
    <article class="diary" style="--pastel: ${pastel(p)}">
      <p class="diary-date">Dear Diary · ${townLabel(p)}</p>
      <h1>${p.name}</h1>
      ${p.description ? `<p class="diary-lede">${p.description}</p>` : ''}
      ${
        photos.length
          ? `<div class="diary-photos">${photos.map((ph) => arch(p, ph)).join('')}</div>`
          : `<div class="diary-photos single">${arch(p)}</div>`
      }
      ${section('What I ordered', p.ordered)}
      ${section("What I'd skip", p.skip)}
      ${section('Best seat', p.bestSeat)}
      ${section('Bring your…', p.bringYour)}
      ${p.note ? `<p class="note">${p.note}</p>` : ''}
      <dl class="facts">
        <div><dt>Halal</dt><dd><div class="card-top">${halalBadge(p)}${extraBadges(p, { only: true })}</div>${p.halalChecked ? ` <span class="checked">checked ${p.halalChecked}</span>` : ''}</dd></div>
        ${extraBadges(p, { only: false }) ? `<div><dt>Good to know</dt><dd><div class="card-top">${extraBadges(p, { only: false })}</div></dd></div>` : ''}
        <div><dt>${locs.length > 1 ? 'Towns' : 'Town'}</dt><dd>${townLabel(p)}</dd></div>
        ${p.hours ? `<div><dt>Hours</dt><dd>${p.hours}</dd></div>` : ''}
        ${p.rating != null ? `<div><dt>Rating</dt><dd>${stars(p.rating)}</dd></div>` : ''}
      </dl>
      ${GALLERY[p.id]?.length ? gallerySection(p) : p.peek?.length ? peekSection(p) : ''}
      ${
        myRating(p)
          ? `<div class="entry my-rating"><h3>Your rating</h3><p>${stars(myRating(p).stars)}</p>${myRating(p).text ? `<p>${escapeHtml(myRating(p).text)}</p>` : ''}<a href="#rate/${p.id}">Edit</a></div>`
          : ''
      }
      <div class="diary-links">
        ${locs
          .map(
            (l) =>
              `<a class="btn btn-primary" href="${mapsUrl(p, l)}" target="_blank" rel="noopener">${locs.length > 1 ? `Maps: ${l.town}` : 'Open in Google Maps'}</a>`,
          )
          .join('')}
        ${p.instagram ? `<a class="btn btn-ghost btn-small" href="${p.instagram}" target="_blank" rel="noopener">Instagram</a>` : ''}
      </div>
    </article>`;
  root.querySelectorAll('[data-peek]').forEach((btn) =>
    btn.addEventListener('click', () => {
      lightboxPhotos = GALLERY[p.id]?.length ? GALLERY[p.id] : peekPhotos(p);
      showLightbox(Number(btn.dataset.peek));
    }),
  );
}


// Peek photos can be a file name or { src, credit }
const peekPhotos = (p) => (p.peek ?? []).map((ph) => (typeof ph === 'string' ? { src: ph } : ph));

// Opens photos large on the page instead of in a new tab
const lightbox = document.getElementById('lightbox');
const lightboxImg = lightbox.querySelector('img');
const lightboxCredit = lightbox.querySelector('.lightbox-credit');
let lightboxPhotos = [];
let lightboxIndex = 0;

function showLightbox(i) {
  lightboxIndex = (i + lightboxPhotos.length) % lightboxPhotos.length;
  const ph = lightboxPhotos[lightboxIndex];
  lightboxImg.src = `${BASE}photos/${ph.src}`;
  if (ph.w) [lightboxImg.width, lightboxImg.height] = [ph.w, ph.h];
  else ['width', 'height'].forEach((a) => lightboxImg.removeAttribute(a));
  lightboxCredit.textContent = ph.credit ? `Photo: ${ph.credit}` : '';
  lightbox.querySelectorAll('.lightbox-nav').forEach((b) => (b.hidden = lightboxPhotos.length < 2));
  if (!lightbox.open) lightbox.showModal();
}
lightbox.querySelector('.lightbox-prev').addEventListener('click', () => showLightbox(lightboxIndex - 1));
lightbox.querySelector('.lightbox-next').addEventListener('click', () => showLightbox(lightboxIndex + 1));
lightbox.querySelector('.lightbox-close').addEventListener('click', () => lightbox.close());
lightbox.addEventListener('click', (e) => e.target === lightbox && lightbox.close());
lightbox.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') showLightbox(lightboxIndex - 1);
  if (e.key === 'ArrowRight') showLightbox(lightboxIndex + 1);
  if (e.key === 'Escape') lightbox.close();
});
// Swipe left or right on phones
let swipeX = null;
lightbox.addEventListener('touchstart', (e) => (swipeX = e.touches[0].clientX), { passive: true });
lightbox.addEventListener('touchend', (e) => {
  const dx = e.changedTouches[0].clientX - (swipeX ?? 0);
  if (swipeX != null && Math.abs(dx) > 40 && lightboxPhotos.length > 1) showLightbox(lightboxIndex + (dx < 0 ? 1 : -1));
  swipeX = null;
});

// "A peek inside": a photo grid from the café's photo folder (see scripts/photos.py)
function gallerySection(p) {
  return `<section class="peek">
    <h3>A peek inside</h3>
    <div class="gallery-grid">${GALLERY[p.id]
      .map((ph, i) => `<button type="button" data-peek="${i}" aria-label="Open photo ${i + 1}"><img src="${BASE}photos/${ph.thumb}" alt="Inside ${p.name}" loading="lazy" /></button>`)
      .join('')}</div>
  </section>`;
}

// "A peek inside": an Instagram-style box with the photos chosen for this café
function peekSection(p) {
  const handle = p.instagram?.match(/instagram\.com\/([^/?#]+)/)?.[1];
  const avatar = p.logo ? `<img src="${BASE}photos/${p.logo}" alt="" />` : drinkArt(p);
  return `<section class="peek">
    <h3>A peek inside</h3>
    <div class="peek-card">
      <div class="peek-head">
        <span class="peek-avatar">${avatar}</span>
        <span class="peek-names"><b>${handle ?? p.name}</b>${handle ? `<span>${p.name}</span>` : ''}</span>
      </div>
      <div class="peek-grid">${peekPhotos(p)
        .map((ph, i) => `<button type="button" data-peek="${i}" aria-label="Open photo ${i + 1}"><img src="${BASE}photos/${ph.src}" alt="Inside ${p.name}" loading="lazy" /></button>`)
        .join('')}</div>
    </div>
  </section>`;
}

// ---------- Find My Spot ----------
const quizRoot = document.getElementById('quiz-root');

let step = 0;
let answers = []; // one per question: a string, or an array for multi questions

function next() {
  step++;
  step < ASKED.length ? renderQuestion() : renderResult();
  window.scrollTo(0, 0);
}

function renderQuestion() {
  const q = ASKED[step];
  const chosen = answers[step] ?? (q.multi ? [] : null);
  const isChosen = (o) => (q.multi ? chosen.includes(o) : chosen === o);
  // Some answers hide others later on (like "No drink" hiding "Just a drink")
  const hidden = ASKED.slice(0, step).flatMap((pq, i) =>
    pq.options.filter((o) => [answers[i] ?? []].flat().includes(o.label)).flatMap((o) => o.hides ?? []),
  );
  const options = q.options.filter((o) => !hidden.includes(o.label));
  let tint = 0;
  quizRoot.innerHTML = `
    <div class="progress"><div style="width:${((step + 1) / (ASKED.length + 1)) * 100}%"></div></div>
    <p class="eyebrow">Question ${step + 1} of ${ASKED.length}</p>
    <h2>${q.question}</h2>
    ${q.multi ? '<p class="muted">Pick as many as you like.</p>' : ''}
    <div class="options ${q.multi ? 'options-multi' : ''}">
      ${options
        .map((o, i) => {
          const color = o.green ? 'var(--pastel-5)' : `var(--pastel-${(tint++ % 4) + 1})`;
          return `<button class="option ${isChosen(o.label) ? 'selected' : ''}" data-i="${i}" style="--pastel: ${color}">
            <span class="icon opt-icon">${ICONS[o.icon]}</span>${o.label}</button>`;
        })
        .join('')}
    </div>
    <div class="quiz-nav">
      <button class="btn btn-ghost" id="back">← Back</button>
      ${q.multi ? '<button class="btn btn-primary" id="done">Find my spot</button>' : ''}
    </div>`;

  quizRoot.querySelectorAll('.option').forEach((btn) =>
    btn.addEventListener('click', () => {
      const o = options[btn.dataset.i].label;
      if (q.multi) {
        answers[step] = chosen.includes(o) ? chosen.filter((x) => x !== o) : [...chosen, o];
        renderQuestion();
      } else {
        answers[step] = o;
        next();
      }
    }),
  );
  quizRoot.querySelector('#back').addEventListener('click', () => {
    if (step === 0) return renderIntro();
    step--;
    renderQuestion();
  });
  quizRoot.querySelector('#done')?.addEventListener('click', () => {
    answers[step] = chosen;
    next();
  });
}

function renderResult() {
  const ranked = rankPlaces(answers);
  const [{ p, matched, missing }, ...rest] = ranked;
  const others = rest.slice(0, 2);
  saveHistory({
    date: new Date().toISOString(),
    spot: p.id,
    others: others.map((o) => o.p.id),
    answers: ASKED.map((q, i) => ({ question: q.question, answer: [answers[i] ?? []].flat() })),
  });
  quizRoot.innerHTML = `
    <div class="progress"><div style="width:100%"></div></div>
    <p class="eyebrow">All done!</p>
    <h2>Your spot is…</h2>
    ${
      missing.length
        ? `<p class="note">I'm not sure any café has every must-have you picked, so here's the closest one.</p>`
        : ''
    }
    <div class="spot-card" style="--pastel: ${pastel(p)}">
      ${arch(p)}
      <h3>${p.name}</h3>
      <p class="spot-town">${[townLabel(p), p.price].filter(Boolean).join(' · ')}</p>
      <div class="spot-halal">${halalBadge(p)}</div>
      ${p.description ? `<p>${p.description}</p>` : ''}
      ${p.note ? `<p class="note">${p.note}</p>` : ''}
      ${matched.length ? `<div class="chips">${matched.map((m) => `<span class="chip">✓ ${m}</span>`).join('')}</div>` : ''}
      ${missing.length ? `<div class="chips missing">${missing.map((m) => `<span class="chip">${m}</span>`).join('')}</div>` : ''}
      <div class="spot-brand"><img src="${BASE}logo.svg" alt="" />Saffron Diaries</div>
    </div>
    <div class="quiz-nav">
      <button class="btn btn-ghost" id="restart">Start over</button>
      <a class="btn btn-primary" href="#cafe/${p.id}">See the café</a>
    </div>
    ${
      others.length
        ? `<h3 class="also-title">You might also like…</h3>
    <div class="results">${others.map((o) => placeCard(o.p, o.matched, o.missing)).join('')}</div>`
        : ''
    }`;
  document.getElementById('restart').addEventListener('click', startQuiz);
}

// ---------- Rate a Café (ratings are kept in this browser only) ----------
function renderRate(p) {
  const root = document.getElementById('rate-root');
  if (!p) {
    root.innerHTML = `
      <p class="eyebrow">Rate a café</p>
      <h2 class="rate-title">Pick the café to rate</h2>
      <p class="lede">Tap one, give it stars, and write it up.</p>
      <div class="rate-grid">${PLACES.map(
        (c) => `<a class="rate-tile" href="#rate/${c.id}" style="--pastel: ${pastel(c)}">
          <span class="rate-name">${c.name}</span>
          <span class="rate-town">${townLabel(c)}</span>
          ${myRating(c) ? `<span class="rate-done">${stars(myRating(c).stars)}</span>` : ''}
        </a>`,
      ).join('')}</div>`;
    return;
  }
  const saved = myRating(p) ?? { stars: 0, text: '' };
  let picked = saved.stars;
  root.innerHTML = `
    <a class="back-link" href="#rate">← All cafés</a>
    <div class="quiz-card rate-card" style="--pastel: ${pastel(p)}">
      <p class="eyebrow">Rate a café</p>
      <h2>${p.name}</h2>
      <p class="muted">${townLabel(p)}</p>
      <div class="star-picker" role="radiogroup" aria-label="Stars">
        ${[1, 2, 3, 4, 5]
          .map((n) => `<button type="button" class="star" role="radio" data-n="${n}" aria-label="${n} star${n > 1 ? 's' : ''}">★</button>`)
          .join('')}
      </div>
      <label class="rate-label" for="rate-text">Write it up</label>
      <textarea id="rate-text" rows="6" placeholder="What did you order? How was the vibe? Would you go back?">${escapeHtml(saved.text)}</textarea>
      <p class="fine-print">Saved on this device only. Want it on Saffron Diaries? Copy it and send it to me.</p>
      <p class="rate-status" role="status"></p>
      <div class="quiz-nav">
        <button class="btn btn-ghost" id="rate-copy">Copy it</button>
        <button class="btn btn-primary" id="rate-save">Save my rating</button>
      </div>
    </div>`;
  const status = root.querySelector('.rate-status');
  const paint = () =>
    root.querySelectorAll('.star').forEach((s) => {
      const on = Number(s.dataset.n) <= picked;
      s.classList.toggle('on', on);
      s.setAttribute('aria-checked', String(Number(s.dataset.n) === picked));
    });
  paint();
  root.querySelectorAll('.star').forEach((s) =>
    s.addEventListener('click', () => {
      picked = Number(s.dataset.n);
      status.textContent = '';
      paint();
    }),
  );
  const text = () => root.querySelector('#rate-text').value.trim();
  root.querySelector('#rate-save').addEventListener('click', () => {
    if (!picked) return (status.textContent = 'Pick how many stars first.');
    status.textContent = saveRating(p.id, { stars: picked, text: text(), date: new Date().toISOString() })
      ? `Saved! You'll see it on ${p.name}'s page.`
      : "Couldn't save on this browser, but you can still copy it.";
  });
  root.querySelector('#rate-copy').addEventListener('click', async () => {
    const summary = `${p.name}: ${picked ? `${picked}/5 stars` : 'no stars yet'}${text() ? `\n${text()}` : ''}`;
    try {
      await navigator.clipboard.writeText(summary);
      status.textContent = 'Copied! Paste it to me and I can put it on the site.';
    } catch {
      status.textContent = "Couldn't copy. Select the text and copy it yourself.";
    }
  });
}

// ---------- My Spots: past quiz results (kept in this browser only) ----------
const HISTORY_KEY = 'saffron-diaries-history';

function loadHistory() {
  try {
    return JSON.parse(localStorage.getItem(HISTORY_KEY)) ?? [];
  } catch {
    return [];
  }
}

function saveHistory(entry) {
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify([entry, ...loadHistory()].slice(0, 20)));
  } catch {
    // Private browsing or storage turned off: just skip saving
  }
}

// Answers that were renamed, so older My Spots entries show the new names
const RENAMED = { 'Something not too sweet': "A drink that's not too sweet", 'Something sweet': 'A dessert' };

function renderHistory() {
  const root = document.getElementById('history-root');
  const history = loadHistory().filter((h) => byId[h.spot]);
  if (!history.length) {
    root.innerHTML = `<div class="history-empty">
      <p>No spots yet. Take the quiz and your answers and spots will show up here.</p>
      <a class="btn btn-primary" href="#quiz">Find my spot</a></div>`;
    return;
  }
  const when = (iso) =>
    new Date(iso).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
  root.innerHTML = `
    ${history
      .map((h, i) => {
        const spot = byId[h.spot];
        const others = h.others.map((id) => byId[id]).filter(Boolean);
        return `<article class="history-entry" style="--pastel: ${pastel(spot)}">
          <p class="history-date">${i === 0 ? 'Last time · ' : ''}${when(h.date)}</p>
          <h3>Your spot: <a href="#cafe/${spot.id}">${spot.name}</a></h3>
          ${others.length ? `<p class="history-also">Also: ${others.map((o) => `<a href="#cafe/${o.id}">${o.name}</a>`).join(', ')}</p>` : ''}
          <div class="history-answers">
            ${h.answers
              .filter((a) => a.answer.length)
              .map((a) => `<div><span class="history-q">${a.question}</span> ${a.answer.map((x) => RENAMED[x] ?? x).join(', ')}</div>`)
              .join('')}
          </div>
        </article>`;
      })
      .join('')}
    <button class="btn btn-ghost" id="clear-history">Clear history</button>`;
  document.getElementById('clear-history').addEventListener('click', () => {
    try {
      localStorage.removeItem(HISTORY_KEY);
    } catch {}
    renderHistory();
  });
}

function startQuiz() {
  step = 0;
  answers = [];
  renderQuestion();
}

// The start page shown before question 1
function renderIntro() {
  step = 0;
  answers = [];
  quizRoot.innerHTML = `
    <div class="quiz-intro">
      <img class="intro-logo" src="${BASE}logo.svg" alt="" />
      <h2>Let's find your spot</h2>
      <p class="lede">Tell me what you're craving and the vibe you want, and I'll match you with a café in Central Jersey.</p>
      <ol class="intro-steps">
        <li style="--pastel: var(--pastel-1)"><span class="icon">${ICONS.chat}</span>Answer ${ASKED.length} quick questions</li>
        <li style="--pastel: var(--pastel-2)"><span class="icon">${ICONS.cup}</span>Get your perfect café</li>
        <li style="--pastel: var(--pastel-3)"><span class="icon">${ICONS.camera}</span>Screenshot it for the group chat</li>
      </ol>
      <p class="fine-print">Takes about a minute. Your results get saved in My Spots.</p>
      <button class="btn btn-primary" id="start-quiz">Start the quiz</button>
    </div>`;
  document.getElementById('start-quiz').addEventListener('click', startQuiz);
}

renderIntro();
route();
