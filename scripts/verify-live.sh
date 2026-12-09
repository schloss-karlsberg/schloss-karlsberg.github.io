#!/usr/bin/env bash
# Fails unless the live site serves exactly the committed build in site/.
#
#   scripts/verify-live.sh https://schloss-karlsberg.github.io/ [minutes]
#
# Run by .github/workflows/pages.yml after every deploy. A deployment can report success while
# something else answers: GitHub's automatic Jekyll build once served the rendered README for
# two hours, with status 200 all the way. So the live files are compared byte for byte with the
# committed ones (GitHub Pages serves them unchanged), retried until the deadline. The Pages CDN
# ignores query strings and keeps a file for up to 10 minutes (max-age=600), so a cache-busting
# query does not get past it: the default deadline is 12 minutes, longer than the CDN may lag.
# Each request still carries a unique query and no-cache, for any other cache on the way.
# On failure it prints what it saw. SITE_DIR overrides the folder compared against.
set -uo pipefail

base="${1:?usage: verify-live.sh <site url> [minutes]}"
base="${base%/}"
minutes="${2:-12}"
case "$minutes" in '' | *[!0-9]*) echo "minutes must be a whole number (0 = one attempt)" >&2; exit 2 ;; esac
site="${SITE_DIR:-$(cd "$(dirname "$0")/.." && pwd)/site}"
marker="${GITHUB_SHA:-local}-${GITHUB_RUN_ID:-$$}-${GITHUB_RUN_ATTEMPT:-0}"
files=(index.html en/index.html assets/styles.css assets/site.js)
work="$(mktemp -d)"
trap 'rm -rf -- "$work"' EXIT

digest() { if command -v sha256sum >/dev/null; then sha256sum "$1"; else shasum -a 256 "$1"; fi | cut -d' ' -f1; }
url_of() { local path="${1%index.html}"; printf '%s/%s?verify=%s-%s' "$base" "$path" "$marker" "$2"; }

for file in "${files[@]}"; do
  if [ ! -s "$site/$file" ]; then echo "::error::$site/$file is missing or empty"; exit 1; fi
done

deadline=$(( $(date +%s) + minutes * 60 ))
attempt=0
pending=("${files[@]}")
while :; do
  attempt=$(( attempt + 1 ))
  still=()
  for file in "${pending[@]}"; do
    out="$work/$(printf '%s' "$file" | tr '/' '_')"
    status="$(curl -sS -L --max-time 20 -H 'Cache-Control: no-cache' -D "$out.headers" -o "$out" -w '%{http_code}' "$(url_of "$file" "$attempt")" 2>"$out.err")" || status="curl failed: $(head -c 200 "$out.err")"
    printf '%s' "$status" >"$out.status"
    if [ "$status" = 200 ] && [ "$(digest "$out")" = "$(digest "$site/$file")" ]; then
      echo "ok: /$file is this build (attempt $attempt)"
    else
      still+=("$file")
    fi
  done
  [ "${#still[@]}" -eq 0 ] && { echo "The live site serves this build."; exit 0; }
  pending=("${still[@]}")
  [ "$(date +%s)" -ge "$deadline" ] && break
  sleep 10
done

echo "::error::After ${minutes} minutes the live site still does not serve this build: ${pending[*]}"
for file in "${pending[@]}"; do
  out="$work/$(printf '%s' "$file" | tr '/' '_')"
  echo "--- /$file: status $(cat "$out.status"), expected sha256 $(digest "$site/$file"), got $( [ -f "$out" ] && digest "$out" || echo none)"
  grep -iE '^(age|last-modified|etag|x-cache|x-served-by|content-type):' "$out.headers" 2>/dev/null | tr -d '\r' | sed 's/^/    /'
  if [ -f "$out" ] && [ "${file%.html}" != "$file" ]; then
    echo "    title:      $(grep -o '<title>[^<]*</title>' "$out" | head -n 1)"
    echo "    expected:   $(grep -o '<title>[^<]*</title>' "$site/$file" | head -n 1)"
    echo "    stylesheet: $(grep -o 'styles\.css?v=[0-9a-f]*' "$out" | head -n 1) (expected $(grep -o 'styles\.css?v=[0-9a-f]*' "$site/$file" | head -n 1))"
    if grep -qi '<meta name="generator" content="Jekyll' "$out"; then echo "    JEKYLL: the live page was rendered by Jekyll, not deployed from site/"; fi
    echo "    first bytes: $(head -c 300 "$out" | tr '\n' ' ')"
  fi
done
exit 1
