#!/usr/bin/env bash
# Starts .github/workflows/ig-timer.yml (Instagram Reels at their exact time; owner, 3 Dec 2026) when a Reel is queued in
# automation/published.md on main and no timer run is active or waiting. A running timer re-reads the queue every
# 15 minutes, so one is enough. Used by daily.yml's instagram job and photos.yml. Needs GH_TOKEN with actions: write.
set -u
log="${RUNNER_TEMP:-/tmp}/ig-published.md"
{ git fetch -q origin main && git show origin/main:automation/published.md > "$log"; } || cp automation/published.md "$log"
out=$(node scripts/ig-next.mjs --log "$log")
echo "Instagram queue: $out"
[ "$(echo "$out" | jq -r '.next')" != null ] || { echo "No Instagram Reel queued"; exit 0; }
active=$(gh run list -R "$GITHUB_REPOSITORY" -w ig-timer.yml -L 10 --json status -q '[.[] | select(.status != "completed")] | length' 2>/dev/null)
[ "${active:-0}" = 0 ] || { echo "An Instagram timer is already running or waiting"; exit 0; }
gh workflow run ig-timer.yml -R "$GITHUB_REPOSITORY" --ref main && echo "Started the Instagram timer (ig-timer.yml)"
