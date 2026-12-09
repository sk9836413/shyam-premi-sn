#!/usr/bin/env bash
# Kaggle pilots (kaggle-frames-test.yml, s2v-test.yml) start only in production's quiet hours (9 Dec 2026: two pilots
# and the morning Shorts at once left the facts Short without its Kaggle pictures). Morning renders, remakes and the
# scheduler's noon run end by ~11:30 IST and the evening renders start at 17:47 IST; a pilot started by 15:30 IST is done
# (up to ~140 GPU min) before then. Outside the window the run stops at once: dispatch it again inside it.
# PILOT_ANYTIME=1 skips this check (only when nothing of production can run, e.g. a day with every Short already made).
set -euo pipefail
[ "${PILOT_ANYTIME:-}" = 1 ] && { echo "pilot window: skipped (PILOT_ANYTIME=1)"; exit 0; }
now=$(TZ=Asia/Kolkata date +%H%M)
if [[ 10#$now -lt 1145 || 10#$now -gt 1530 ]]; then
  echo "::error::Kaggle pilots start only 11:45-15:30 IST (production's quiet hours); it is ${now:0:2}:${now:2:2} IST. Dispatch it again inside the window."
  exit 1
fi
echo "pilot window: ${now:0:2}:${now:2:2} IST is inside 11:45-15:30"
