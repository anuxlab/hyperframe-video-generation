#!/usr/bin/env bash
# Render one scene/piece with HyperFrames.  usage: tools/render.sh <story|motion> <id> <out-file> [fps] [quality] [format]
set -euo pipefail
KIND="$1"; ID="$2"; OUT="$3"; FPS="${4:-30}"; Q="${5:-standard}"; FMT="${6:-mp4}"
mkdir -p "$(dirname "$OUT")"; OUT="$(cd "$(dirname "$OUT")" && pwd)/$(basename "$OUT")"
node tools/build-scene.mjs "$KIND" "$ID"
cd "$KIND/build/$ID"
hyperframes lint . || echo "::warning::hyperframes lint reported issues for $ID (continuing)"
run() { hyperframes render . --output "$OUT" --fps "$FPS" --quality "$Q" --format "$FMT" --workers "${HF_WORKERS:-4}" "$@"; }
run || { echo "::warning::first attempt failed for $ID, retrying with sandbox-safe browser args"
        run --browser-args="--no-sandbox --disable-dev-shm-usage"; }
ls -lh "$OUT"
