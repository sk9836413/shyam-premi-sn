// Picture gate of story/render-story.mjs (owner, 2 Dec 2026: "ramayan wala image h hi nahi"; the Ramayan Tathya 5 Short of
// 1 Dec had the plain stand-in background in every scene). A Short may show the plain stand-in in at most a third of the
// scenes that need a picture, and never in the first one (the cover / thumbnail frame).
export const PLAIN_SHARE_MAX = 1 / 3;

/** need = indices of the scenes that need a picture (in order); isPlain(i) = that scene got the plain stand-in.
 *  { ok, plain: [indices], why } */
export function plainGate(need, isPlain) {
  const plain = need.filter((i) => isPlain(i));
  if (!need.length || !plain.length) return { ok: true, plain, why: '' };
  if (plain.includes(need[0])) return { ok: false, plain, why: `the first picture (scene ${need[0] + 1}) is the plain stand-in` };
  if (plain.length > Math.floor(need.length * PLAIN_SHARE_MAX)) return { ok: false, plain, why: `${plain.length} of ${need.length} scenes have no picture (the plain stand-in), max ${Math.floor(need.length * PLAIN_SHARE_MAX)}` };
  return { ok: true, plain, why: '' };
}
