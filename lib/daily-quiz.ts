import { QUESTIONS, type QuizQuestion } from "./quiz-questions";

export const QUESTIONS_PER_DAY = 5;
export const QUIZ_TIME_ZONE = "Asia/Kolkata";

/** Today's date as YYYY-MM-DD in India time, so everyone gets the same set on the same day. */
export function todayKey(now: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: QUIZ_TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

/** Small deterministic PRNG (mulberry32). */
function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function dayNumber(dateKey: string): number {
  const [y, m, d] = dateKey.split("-").map(Number);
  return Math.floor(Date.UTC(y, m - 1, d) / 86_400_000);
}

/**
 * Picks the day's questions. The bank is shuffled once per "cycle" and then
 * walked in order, so no question repeats until the whole bank has been used.
 */
export function questionsForDate(dateKey: string): QuizQuestion[] {
  const n = QUESTIONS.length;
  const perDay = Math.min(QUESTIONS_PER_DAY, n);
  const daysPerCycle = Math.floor(n / perDay);
  const day = dayNumber(dateKey);
  const cycle = Math.floor(day / daysPerCycle);
  const slot = day % daysPerCycle;

  const order = QUESTIONS.map((_, i) => i);
  const rand = mulberry32(cycle * 2654435761);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order
    .slice(slot * perDay, slot * perDay + perDay)
    .map((i) => shuffleOptions(QUESTIONS[i], mulberry32(day * 31 + i)));
}

/** Shuffles a question's options (keeping track of the correct one) so the answer isn't always in the same slot. */
function shuffleOptions(q: QuizQuestion, rand: () => number): QuizQuestion {
  const idx = q.options.map((_, i) => i);
  for (let i = idx.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [idx[i], idx[j]] = [idx[j], idx[i]];
  }
  return { ...q, options: idx.map((i) => q.options[i]), answer: idx.indexOf(q.answer) };
}
