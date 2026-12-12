#!/bin/bash
# boe_monthly_update.sh — monthly refresh of the BoE yield curve player + dials.
# Run on the 10th of each month at 09:00 by the Claude app scheduled task
# "blog-boe-monthly-update" (launchd can't reach ~/Documents without Full Disk Access).
# Safe to run by hand. Commits ONLY the BoE files and the post, so other uncommitted
# work in the repo is left alone.

set -euo pipefail
export PATH="/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin"
SITE="$(cd "$(dirname "$0")" && pwd)"
PY="$HOME/.venvs/boe-rates/bin/python"
cd "$SITE"

notify() { osascript -e "display notification \"$1\" with title \"Blog BoE update\"" >/dev/null 2>&1 || true; }
trap 'notify "Failed — see ~/Library/Logs/blog-boe-update.log"' ERR

echo "=== $(date '+%Y-%m-%d %H:%M:%S') BoE monthly update ==="

[ "$(git branch --show-current)" = "main" ] || { echo "Not on main; skipping"; exit 1; }
git pull --ff-only origin main

set +e
"$PY" static/data/economics/boe_monthly_update.py "$SITE"
rc=$?
set -e
if [ $rc -eq 3 ]; then echo "No new data."; exit 0; fi
[ $rc -eq 0 ] || exit $rc

echo "Hugo build check..."
hugo --minify --quiet

FILES=(
  static/data/economics/BoE_Spot_Curve_Master.csv
  static/data/economics/BoE_Bank_Rate_changes.csv
  static/data/economics/BoE_spot_new_rows_*.csv
  static/tools/yield_curve_player.html
  static/images/economics/10_spot_curve_animation.gif
  content/blog/economics/interest-rates-are-interesting.md
)
git add -- "${FILES[@]}"
LATEST=$(tail -1 static/data/economics/BoE_Spot_Curve_Master.csv | cut -d, -f1)
git commit -m "BoE yield curve data to ${LATEST} (monthly auto-update)" -- "${FILES[@]}"
git push origin main
notify "Pushed BoE data to ${LATEST}"
echo "Done: data to ${LATEST}"
