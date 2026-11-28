#!/bin/bash
# Finalize render: loudness normalize, encode, QA
# Usage: bash finish.sh "Title"

set -e

TITLE="$1"
OUTDIR="out/weather"
mkdir -p "$OUTDIR"

echo "=== Mixing audio ==="
python3 audio/mix.py public/voice.mp3 audio/music.wav audio/sfx.wav

echo "=== Encoding video ==="
ffmpeg -y -r 30 -i "$OUTDIR/frames/f%04d.jpg" -i audio/mix.wav \
  -c:v libx264 -crf 17 -preset slow -pix_fmt yuv420p \
  -c:a aac -b:a 192k -ar 48000 \
  -vf "scale=1080:1920:force_original_aspect_ratio=decrease,pad=1080:1920:(ow-iw)/2:(oh-ih)/2" \
  "$OUTDIR/${TITLE// /_}.mp4"

echo "=== QA check ==="
python3 scripts/short_qa.py "$OUTDIR/${TITLE// /_}.mp4" "$OUTDIR/qa" shots.json

echo "=== Done ==="
echo "Output: $OUTDIR/${TITLE// /_}.mp4"
echo "QA sheet: $OUTDIR/qa/qa_sheet.jpg"