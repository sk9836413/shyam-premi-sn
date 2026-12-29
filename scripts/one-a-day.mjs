// ONE VIDEO A DAY (owner, 29 Dec 2026: "daily bas 1 video, baki mass production band"). From ONE_FROM (IST) a day has at
// most one upload in all: a festival's own status Short on its day, or the day's story Short (slot `leela`: "Leele Ghode Ki
// Zubaani"; `raaz`: the short mystery stories). Darshan, day status, lead / eve / countdown status, Sawaal, Ramayan, kahani, jab, kaka,
// chintu, Kalyug, Dadi-Chhotu, owner footage, the daily quote Short and the long videos are not made.
// Why: 360 Shorts to 29 Dec 2026: festival status 240 views on average, daily darshan formats 13-100, old stories 1-7.
// Used by day-plan.mjs (nothing else is planned), daily-darshan.mjs and owner-footage.mjs (their own lanes) and
// upload-guard.mjs (the last check before every upload). To undo: move ONE_FROM into the future.
export const ONE_FROM = process.env.SPS_ONE_FROM ?? '2026-12-29'; // (the variable is for tests of the older rules only)
export const ONE_SLOTS = ['status', 'raaz', 'leela'];
export const oneADay = (day, from = ONE_FROM) => Boolean(from) && String(day) >= from;
/** The planned uploads a one-video day keeps: the festival's own status Short on the day itself, else nothing. */
export const keepOne = (uploads) => uploads.filter((u) => u.slot === 'status' && u.kind === 'status' && !u.lead && !u.countdown).slice(0, 1);
