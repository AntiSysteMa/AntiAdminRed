#!/bin/bash
# Renders each section to a PNG sequence, encodes the 5 s loop and takes frame 0 as the poster.
# Use: ./render.sh mag leadec ...   (after python3 build.py)   ->  out/<key>.mp4 and out/<key>.jpg
# Folder: this script's own, or ANIM_DIR if set. See LEEME.md.
set -e
B=${ANIM_DIR:-$(cd "$(dirname "$0")" && pwd)}
[ $# -gt 0 ] || { echo "Use: $0 key [key...]"; exit 1; }
mkdir -p "$B/out" "$B/seq"
for k in "$@"; do
  [ -f "$B/proj/$k/index.html" ] || { echo "$k: run python3 build.py $k first"; exit 1; }
  t0=$(date +%s)
  rm -rf "$B/seq/$k"
  (cd "$B/proj/$k" && npx hyperframes render --quiet --format png-sequence --workers 4 -o "$B/seq/$k" --skill=hyperframes >/dev/null 2>&1)
  n=$(ls "$B/seq/$k" | grep -c png)
  ffmpeg -v error -y -framerate 30 -i "$B/seq/$k/frame_%06d.png" -c:v libx264 -crf 15 -preset slow -tune grain \
    -x264-params ipratio=1.0:pbratio=1.0 -g 300 -pix_fmt yuv420p -movflags +faststart "$B/out/$k.mp4"
  ffmpeg -v error -y -i "$B/out/$k.mp4" -frames:v 1 -q:v 2 "$B/out/$k.jpg"
  rm -rf "$B/seq/$k"
  echo "$k frames=$n mp4=$(du -k "$B/out/$k.mp4" | cut -f1)KB poster=$(du -k "$B/out/$k.jpg" | cut -f1)KB $(( $(date +%s)-t0 ))s"
done
