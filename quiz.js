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
// halal menu from a Halal status.
export function hasAnswer(p, q, answer) {
  if (q.budget) return p.price === answer;
  if (answer === 'Fully halal menu') return p.halal === 'confirmed' || p.halal === 'no-meat';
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
  options: q.options.filter((o) => o.noDrink || PLACES.some((p) => hasAnswer(p, q, o.label))),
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
  // My favorites get a little nudge, only when they already match something
  if (score > 0) score += p.boost ?? 0;
  return { p, score, matched, missing };
}

// answers: one per ASKED question, a string or an array for multi questions.
// Returns the cafés, best match first.
export function rankPlaces(answers) {
  let scored = PLACES.map((p) => scorePlace(p, answers));
  // Must-haves come first: if any café has all of them, only pick from those
  const hasAll = scored.filter((s) => !s.missing.length);
  if (hasAll.length) scored = hasAll;
  // Then the fewest missing must-haves, then the best score; ties are shuffled
  return shuffle(scored).sort((a, b) => a.missing.length - b.missing.length || b.score - a.score);
}
