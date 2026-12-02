#!/usr/bin/env bash
# ---------------------------------------------------------------------------
# Regenerate og-image.png (1200x630) from tools/og-card.html.
#
#   bash tools/make-og.sh
#
# Needs bun (for serve.ts) and a Chromium-family browser (Edge, Chrome or
# Chromium); set CHROME_PATH to use one it does not find.
#
# Why this exists instead of a one-line screenshot command: on Windows,
# Chromium detaches from the shell, so a broken run exits 0 and writes
# nothing — the stale og-image.png then keeps shipping and nobody notices.
# Every failure below is loud: no server, no file, wrong size, blank render.
# It also never deletes the good image until a valid new one is in hand.
# ---------------------------------------------------------------------------
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SRC_REL="tools/og-card.html"
OUT="$ROOT/og-image.png"
# OG_PORT, not PORT: PORT is often already exported by shells and editors,
# and an inherited value of 0 makes Chromium and the poll disagree.
OG_PORT="${OG_PORT:-4399}"

cd "$ROOT"
[ -f "$SRC_REL" ] || { echo "make-og: missing card source: $SRC_REL" >&2; exit 1; }

# --- browser ---------------------------------------------------------------
BROWSER=""
if [ -n "${CHROME_PATH:-}" ]; then
  BROWSER="$CHROME_PATH"
else
  for name in msedge chrome chromium chromium-browser google-chrome; do
    if command -v "$name" >/dev/null 2>&1; then BROWSER="$name"; break; fi
  done
  if [ -z "$BROWSER" ]; then
    for path in \
      "/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe" \
      "/c/Program Files/Microsoft/Edge/Application/msedge.exe" \
      "/c/Program Files/Google/Chrome/Application/chrome.exe" \
      "/c/Program Files (x86)/Google/Chrome/Application/chrome.exe" \
      "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
      "/usr/bin/chromium" "/usr/bin/google-chrome"; do
      if [ -x "$path" ]; then BROWSER="$path"; break; fi
    done
  fi
fi
[ -n "$BROWSER" ] || { echo "make-og: no Chromium browser found; set CHROME_PATH" >&2; exit 1; }

# --- paths: Chromium is a Windows binary even under Git Bash ---------------
case "$(uname -s)" in
  MINGW*|MSYS*|CYGWIN*)
    URL="http://127.0.0.1:$OG_PORT/$SRC_REL"
    native() { cygpath -w "$1"; }
    ;;
  *)
    URL="http://127.0.0.1:$OG_PORT/$SRC_REL"
    native() { printf '%s' "$1"; }
    ;;
esac

TMPDIR_LOCAL="$(mktemp -d)"
TMP_PNG="$TMPDIR_LOCAL/og.png"
PROFILE="$TMPDIR_LOCAL/profile"
SERVER_PID=""
cleanup() {
  [ -n "$SERVER_PID" ] && kill "$SERVER_PID" 2>/dev/null || true
  rm -rf "$TMPDIR_LOCAL"
}
trap cleanup EXIT

# --- server ---------------------------------------------------------------
ready() { curl -sf -o /dev/null --max-time 2 "http://127.0.0.1:$OG_PORT/index.html"; }

if ready; then
  echo "make-og: reusing the server already on :$OG_PORT"
else
  PORT="$OG_PORT" bun serve.ts >"$TMPDIR_LOCAL/serve.log" 2>&1 &
  SERVER_PID=$!
  for _ in $(seq 1 40); do ready && break; sleep 0.25; done
  if ! ready; then
    echo "make-og: serve.ts did not come up on :$OG_PORT" >&2
    tail -5 "$TMPDIR_LOCAL/serve.log" >&2 || true
    exit 1
  fi
fi

# --- render ---------------------------------------------------------------
# A private --user-data-dir matters: with a shared profile Chromium may hand
# the request to an already-running browser and exit without screenshotting.
"$BROWSER" \
  --headless \
  --disable-gpu \
  --hide-scrollbars \
  --force-device-scale-factor=1 \
  --window-size=1200,630 \
  --user-data-dir="$(native "$PROFILE")" \
  --screenshot="$(native "$TMP_PNG")" \
  "$URL" >/dev/null 2>&1 || true

# The Windows browser writes after it exits, so wait for a stable file.
for _ in $(seq 1 60); do [ -s "$TMP_PNG" ] && break; sleep 0.25; done
sleep 0.5

[ -s "$TMP_PNG" ] || {
  echo "make-og: $BROWSER wrote no file." >&2
  echo "  Try CHROME_PATH=<path to chrome/edge> and check that this build" >&2
  echo "  still accepts --headless (old headless was removed in newer Chromium)." >&2
  exit 1
}

# PNG width/height are big-endian uint32 at bytes 16 and 20.
read -r W H <<<"$(od -An -tu1 -j16 -N8 "$TMP_PNG" | awk '{printf "%d %d", $1*16777216+$2*65536+$3*256+$4, $5*16777216+$6*65536+$7*256+$8}')"
[ "$W" = "1200" ] && [ "$H" = "630" ] || {
  echo "make-og: rendered ${W}x${H}, expected 1200x630 — the card layout" >&2
  echo "  changed, or the viewport was scaled. Check $SRC_REL." >&2
  exit 1
}

BYTES=$(wc -c < "$TMP_PNG" | tr -d ' ')
[ "$BYTES" -gt 50000 ] || {
  echo "make-og: rendered only ${BYTES} bytes — a blank page or missing" >&2
  echo "  fonts.css / icons. The old og-image.png is untouched." >&2
  exit 1
}

# --- publish --------------------------------------------------------------
mv "$TMP_PNG" "$OUT"
echo "og-image.png  ${W}x${H}  ${BYTES} bytes"
sha256sum "$OUT" | awk '{print "sha256        " $1}'
