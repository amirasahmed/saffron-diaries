// Find My Spot matching. Kept apart from the page code so it can be tested on its own.
import { PLACES, QUIZ } from './data.js';

// Fair shuffle, so tied cafés each get an equal chance
export function shuffle(list) {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

// Does a café have this quiz answer? Budget comes from price, and a fully
// halal menu from a confirmed halal status.
export function hasAnswer(p, q, answer) {
  if (q.budget) return p.price === answer;
  if (answer === 'Fully halal menu') return p.halal === 'confirmed';
  return p.tags?.includes(answer) ?? false;
}

// Only say a café lacks something when that's actually known
function knownMissing(p, answer) {
  if (answer === 'Fully halal menu' && p.halal === 'not-fully') return 'Not fully halal';
  return null;
}

// Only show answers at least one café matches, and questions with a real choice
export const ASKED = QUIZ.map((q) => ({
  ...q,
  options: q.options.filter((o) => PLACES.some((p) => hasAnswer(p, q, o.label))),
})).filter((q) => q.options.length >= 2);

function scorePlace(p, answers) {
  let score = 0;
  const matched = [];
  const missing = [];
  ASKED.forEach((q, i) => {
    for (const answer of [answers[i] ?? []].flat()) {
      if (hasAnswer(p, q, answer)) {
        if (!q.mustHave) score += q.weight ?? 1;
        matched.push(answer);
      } else if (q.mustHave) {
        missing.push(knownMissing(p, answer) ?? `Not sure about ${answer.toLowerCase()}, ask the café`);
      }
    }
  });
  return { p, score, matched, missing };
}

// answers: one per ASKED question, a string or an array for multi questions.
// Returns the cafés best first, and whether an "only" answer was picked.
export function rankPlaces(answers) {
  // An "only" answer (like Pink and girly) limits the results to cafés that match it
  const onlyPicks = ASKED.flatMap((q, i) =>
    q.options.filter((o) => o.only && [answers[i] ?? []].flat().includes(o.label)).map((o) => ({ q, label: o.label })),
  );
  const pool = onlyPicks.length ? PLACES.filter((p) => onlyPicks.every(({ q, label }) => hasAnswer(p, q, label))) : PLACES;
  let scored = pool.map((p) => scorePlace(p, answers));
  // Must-haves come first: if any café has all of them, only pick from those
  if (!onlyPicks.length) {
    const hasAll = scored.filter((s) => !s.missing.length);
    if (hasAll.length) scored = hasAll;
  }
  // Then the fewest missing must-haves, then the best score; ties are shuffled
  const ranked = shuffle(scored).sort(
    (a, b) => (onlyPicks.length ? 0 : a.missing.length - b.missing.length) || b.score - a.score,
  );
  return { ranked, onlyPick: onlyPicks.length > 0 };
}
