#!/usr/bin/env bash
# Stitch clips into one film/reel with crossfades + generated score, then write posters/GIF/manifest.
# usage: tools/aggregate.sh <story|motion> <clips_dir> <out_root>
set -euo pipefail
KIND="$1"; CLIPS="$2"; ROOT="$3"
CFG=$([ "$KIND" = story ] && echo story/scenes.json || echo motion/pieces.json)
NAME=$(python3 tools/cfg.py "$CFG" get output)
XF=$(python3 tools/cfg.py "$CFG" crossfade)
mkdir -p "$ROOT/final" "$ROOT/posters" "$ROOT/clips"

# 1) composite transparent overlays (WebM+alpha) onto animated footage so they become normal clips
for id in $(python3 tools/cfg.py "$CFG" overlays); do
  if [ -f "$CLIPS/$id.webm" ]; then
    d=$(python3 - "$CFG" "$id" <<'PY'
import json,sys
c=json.load(open(sys.argv[1]));print(next(i['duration'] for i in (c.get('scenes') or c['pieces']) if i['id']==sys.argv[2]))
PY
)
    ffmpeg -y -loglevel error -f lavfi -i "gradients=s=1920x1080:d=$d:r=30:speed=0.03:c0=0x14214d:c1=0x5a1f6b:c2=0x0f6b6b:nb_colors=3" \
      -c:v libvpx-vp9 -i "$CLIPS/$id.webm" \
      -filter_complex "[0:v][1:v]overlay=shortest=1,format=yuv420p" -t "$d" -c:v libx264 -crf 18 "$CLIPS/$id.mp4" \
      || { echo "::warning::overlay composite failed for $id; skipping it"; rm -f "$CLIPS/$id.mp4"; }
  fi
done

# 2) clip list = every id whose mp4 exists, in manifest order (overlays go last)
mapfile -t ALL < <( { python3 tools/cfg.py "$CFG" ids; python3 tools/cfg.py "$CFG" overlays; } | sed '/^$/d')
IDS=(); DUR=()
for id in "${ALL[@]}"; do
  [ -f "$CLIPS/$id.mp4" ] || { echo "::warning::missing clip $id"; continue; }
  IDS+=("$id"); DUR+=("$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$CLIPS/$id.mp4")")
done
N=${#IDS[@]}; [ "$N" -ge 2 ] || { echo "need at least 2 clips"; exit 1; }

inputs=(); norm=""
for ((i=0;i<N;i++)); do inputs+=(-i "$CLIPS/${IDS[$i]}.mp4"); norm+="[$i:v]fps=30,scale=1920:1080,setsar=1,format=yuv420p[n$i];"; done
trans=(fade smoothleft circlecrop fadeblack radial wipeleft pixelize slideup)
filter="$norm"; prev="[n0]"; acc=0
for ((i=1;i<N;i++)); do
  acc=$(echo "$acc + ${DUR[$((i-1))]}" | bc -l)
  off=$(echo "$acc - $i*$XF" | bc -l)
  filter+="${prev}[n${i}]xfade=transition=${trans[$(( (i-1) % ${#trans[@]} ))]}:duration=${XF}:offset=${off}[v${i}];"
  prev="[v${i}]"
done
TOTAL=$(echo "$acc + ${DUR[$((N-1))]} - ($N-1)*$XF" | bc -l)
filter+="${prev}fade=t=in:st=0:d=0.6,fade=t=out:st=$(echo "$TOTAL-1.2" | bc -l):d=1.2[vout]"

bash tools/make-score.sh "$TOTAL" /tmp/score.wav
OUTFILE="$ROOT/final/$NAME.mp4"
ffmpeg -y -loglevel error "${inputs[@]}" -i /tmp/score.wav -filter_complex "$filter" \
  -map "[vout]" -map "${N}:a" -af "afade=t=in:d=1,afade=t=out:st=$(echo "$TOTAL-2" | bc -l):d=2" \
  -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest "$OUTFILE"

# 3) keep the individual clips + posters + animated preview next to the final cut
for id in "${IDS[@]}"; do
  cp "$CLIPS/$id.mp4" "$ROOT/clips/$id.mp4"
  [ -f "$CLIPS/$id.webm" ] && cp "$CLIPS/$id.webm" "$ROOT/clips/$id.webm" || true
  ffmpeg -y -loglevel error -ss 2.5 -i "$CLIPS/$id.mp4" -frames:v 1 -vf scale=960:-1 -q:v 3 "$ROOT/posters/$id.jpg" || true
done
ffmpeg -y -loglevel error -ss 1 -i "$OUTFILE" -frames:v 1 -vf scale=1280:-1 -q:v 3 "$ROOT/poster.jpg" || true
ffmpeg -y -loglevel error -i "$OUTFILE" -vf "fps=8,scale=560:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=64[p];[b][p]paletteuse=dither=bayer" "$ROOT/preview.gif" || true
python3 - "$ROOT" "$NAME" "$TOTAL" "${IDS[@]}" <<'PY'
import json,sys,os,datetime
root,name,total,*ids=sys.argv[1:]
json.dump({"name":name,"duration_seconds":round(float(total),2),"clips":ids,
 "generated_at":datetime.datetime.now(datetime.timezone.utc).isoformat(),
 "run_url":os.environ.get("RUN_URL",""),"commit":os.environ.get("GITHUB_SHA","")},open(os.path.join(root,"manifest.json"),"w"),indent=2)
PY
echo "final: $OUTFILE ($TOTAL s)"
