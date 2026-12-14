#!/bin/bash
# usage: ./render.sh <id> ; renders frames with system Chrome, encodes with portable ffmpeg (macOS 12 safe)
set -e
FF=/Users/talhabinsaleh/Library/Python/3.9/lib/python/site-packages/imageio_ffmpeg/binaries/ffmpeg-macos-x86_64-v7.1
id=$1; tmp=out/frames-$id
rm -rf "$tmp"; mkdir -p "$tmp" ../public/videos
npx remotion render src/index.ts "$id" "$tmp" --sequence --image-format=jpeg --jpeg-quality=92 --concurrency=3 > out/$id.log 2>&1
$FF -y -loglevel error -framerate 30 -i "$tmp/element-%03d.jpeg" -c:v libx264 -pix_fmt yuv420p -crf 24 -preset slow -movflags +faststart ../public/videos/$id.mp4 \
 || $FF -y -loglevel error -framerate 30 -pattern_type glob -i "$tmp/*.jpeg" -c:v libx264 -pix_fmt yuv420p -crf 24 -preset slow -movflags +faststart ../public/videos/$id.mp4
cp "$tmp/$(ls $tmp | sed -n 451p)" ../public/videos/$id.jpg
rm -rf "$tmp"
ls -la ../public/videos/$id.*
