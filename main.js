import { PLACES, QUIZ } from './data.js';

// ---------- Tabs ----------
function showTab() {
  const id = location.hash.slice(1) || 'home';
  document.querySelectorAll('.tab').forEach((s) => s.classList.toggle('active', s.id === `tab-${id}`));
  document.querySelectorAll('nav a').forEach((a) => a.classList.toggle('active', a.dataset.tab === id));
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', showTab);

// ---------- Place card ----------
function stars(rating) {
  if (rating == null) return '<span class="muted">Not rated yet</span>';
  const full = Math.round(rating);
  return `<span class="stars" aria-label="${rating} out of 5">${'★'.repeat(full)}${'☆'.repeat(5 - full)}</span> <span class="muted">${rating}</span>`;
}

function placeCard(p, matched = []) {
  return `
    <article class="card">
      ${p.photo ? `<img class="card-photo" src="${import.meta.env.BASE_URL}photos/${p.photo}" alt="${p.name}" loading="lazy" />` : ''}
      ${p.photoCredit ? `<p class="photo-credit">Photo: ${p.photoCredit}</p>` : ''}
      <div class="card-top">
        <span class="badge">${p.type}</span>
        ${p.halal ? '<span class="badge badge-halal">✓ Halal confirmed</span>' : ''}
      </div>
      <h3>${p.name}</h3>
      <p class="muted">${[p.town, p.price].filter(Boolean).join(' · ')}</p>
      ${p.description ? `<p>${p.description}</p>` : ''}
      ${p.note ? `<p class="note">${p.note}</p>` : ''}
      ${matched.length ? `<div class="chips">${matched.map((m) => `<span class="chip">✓ ${m}</span>`).join('')}</div>` : ''}
      <div class="rating">${stars(p.rating)}</div>
    </article>`;
}

// ---------- Gallery ----------
const galleryRoot = document.getElementById('gallery-root');
const filterRoot = document.getElementById('gallery-filters');
const AREAS = ['All', ...new Set(PLACES.map((p) => p.area))];

function renderGallery(area = 'All') {
  filterRoot.innerHTML = AREAS.map(
    (a) => `<button class="filter ${a === area ? 'active' : ''}" data-area="${a}">${a}</button>`,
  ).join('');
  filterRoot.querySelectorAll('.filter').forEach((b) => b.addEventListener('click', () => renderGallery(b.dataset.area)));
  const shown = PLACES.filter((p) => area === 'All' || p.area === area).sort(
    (a, b) => (b.featured ?? false) - (a.featured ?? false),
  );
  galleryRoot.innerHTML = shown.map((p) => placeCard(p)).join('');
}
renderGallery();

// ---------- Quiz ----------
const quizRoot = document.getElementById('quiz-root');
const QUESTIONS = QUIZ.flatMap((s) => s.questions.map((q) => ({ ...q, section: s.section })));
let step = 0;
let answers = []; // one per question: a string, or an array for multi questions

function next() {
  step++;
  step < QUESTIONS.length ? renderQuestion() : renderResults();
}

function renderQuestion() {
  const q = QUESTIONS[step];
  const chosen = answers[step] ?? (q.multi ? [] : null);
  const isChosen = (o) => (q.multi ? chosen.includes(o) : chosen === o);
  quizRoot.innerHTML = `
    <div class="progress"><div style="width:${(step / QUESTIONS.length) * 100}%"></div></div>
    <p class="eyebrow">${q.section} · ${step + 1} of ${QUESTIONS.length}</p>
    <h2>${q.question}</h2>
    ${q.multi ? '<p class="muted">Pick as many as you like.</p>' : ''}
    <div class="options ${q.multi ? 'options-multi' : ''}">
      ${q.options.map((o, i) => `<button class="option ${isChosen(o) ? 'selected' : ''}" data-i="${i}">${o}</button>`).join('')}
    </div>
    <div class="quiz-nav">
      ${step > 0 ? '<button class="btn btn-ghost" id="back">Back</button>' : '<span></span>'}
      ${q.multi ? '<button class="btn btn-primary" id="done">See my matches</button>' : ''}
    </div>`;

  quizRoot.querySelectorAll('.option').forEach((btn) =>
    btn.addEventListener('click', () => {
      const o = q.options[btn.dataset.i];
      if (q.multi) {
        answers[step] = chosen.includes(o) ? chosen.filter((x) => x !== o) : [...chosen, o];
        renderQuestion();
      } else {
        answers[step] = o;
        next();
      }
    }),
  );
  quizRoot.querySelector('#back')?.addEventListener('click', () => {
    step--;
    renderQuestion();
  });
  quizRoot.querySelector('#done')?.addEventListener('click', () => {
    answers[step] = chosen;
    next();
  });
}

function scorePlace(p) {
  let score = 0;
  const matched = [];
  QUESTIONS.forEach((q, i) => {
    const picks = [answers[i] ?? []].flat();
    for (const pick of picks) {
      const hit = q.budget ? p.price === pick : p.tags.includes(pick);
      if (hit) {
        score += q.multi ? 2 : 1;
        matched.push(pick);
      }
    }
  });
  return { p, score, matched };
}

function renderResults() {
  const ranked = PLACES.map(scorePlace)
    .sort((a, b) => b.score - a.score || (b.p.rating ?? 0) - (a.p.rating ?? 0))
    .slice(0, 3);
  quizRoot.innerHTML = `
    <p class="eyebrow">Your matches</p>
    <h2>We think you'll love…</h2>
    <div class="results">${ranked.map(({ p, matched }) => placeCard(p, matched)).join('')}</div>
    <button class="btn btn-ghost" id="restart">Start over</button>`;
  document.getElementById('restart').addEventListener('click', startQuiz);
}

function startQuiz() {
  step = 0;
  answers = [];
  renderQuestion();
}

startQuiz();
showTab();
