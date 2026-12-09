#!/usr/bin/env bash
# Generates an ambient chord-pad score of the requested length (seconds) with ffmpeg only.
set -euo pipefail
LEN="$1"; OUT="$2"
SEG=$(echo "$LEN / 4" | bc -l)
# four chords: Am (A3 C4 E4), F (F3 A3 C4), C (C4 E4 G4), G (G3 B3 D4)
chords=("220 261.63 329.63" "174.61 220 261.63" "261.63 329.63 392" "196 246.94 293.66")
args=(); filt=""; k=0
for c in "${chords[@]}"; do
  for f in $c; do
    args+=(-f lavfi -i "sine=frequency=${f}:duration=${SEG}:sample_rate=44100")
    filt+="[${k}:a]volume=0.16,afade=t=in:d=1.2,afade=t=out:st=$(echo "$SEG-1.2"|bc -l):d=1.2[s${k}];"
    k=$((k+1))
  done
done
# group three notes per chord, then concat the four chords
cat_in=""
for ((g=0; g<4; g++)); do
  a=$((g*3)); filt+="[s${a}][s$((a+1))][s$((a+2))]amix=inputs=3:normalize=0[c${g}];"; cat_in+="[c${g}]"
done
filt+="${cat_in}concat=n=4:v=0:a=1,tremolo=f=0.35:d=0.35,aecho=0.8:0.7:700:0.35,lowpass=f=2400[out]"
ffmpeg -y "${args[@]}" -filter_complex "$filt" -map "[out]" -t "$LEN" "$OUT"
