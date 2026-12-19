// Picture seeds (owner, 19 Dec 2026: "sare image repeat hona band karo"; Instagram flagged the Saturday Shani Dev
// status Reel as a repeat). Every picture used to default to seed 42, so a prompt that comes back (the weekday day status
// Shorts reuse the same three scenes every week) made the SAME picture on Kaggle FLUX each time. A picture's default
// seed is now a hash of the Short's slug (date + slot + theme) and the picture's key, so two Shorts never share one; a
// scene can still pin its own `seed`.
export const hashStr = (s) => [...String(s)].reduce((a, c) => (Math.imul(a, 31) + c.charCodeAt(0)) >>> 0, 7);

/** The default seed of one picture of one Short: 1 .. 2^31-1, the same for the same slug + key (a re-run makes the same picture). */
export const seedFor = (slug, key = 0) => 1 + (hashStr(`${slug || 'x'}|${key}`) % 2147483646);
