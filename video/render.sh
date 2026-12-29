#!/bin/bash
# usage: ./render.sh <id> ; renders frames with system Chrome, adds original music (music.py), encodes with portable ffmpeg (macOS 12 safe)
set -e
FF=/Users/talhabinsaleh/Library/Python/3.9/lib/python/site-packages/imageio_ffmpeg/binaries/ffmpeg-macos-x86_64-v7.1
id=$1; tmp=out/frames-$id
declare -A KEY 2>/dev/null || true
case $id in fanout-radar) k=0;; droplens) k=2;; cartping) k=-3;; autorank) k=5;; pageforge) k=-2;; paytrail) k=3;; newdoor) k=1;; *) k=0;; esac
rm -rf "$tmp"; mkdir -p "$tmp" ../public/videos
npx remotion render src/index.ts "$id" "$tmp" --sequence --image-format=jpeg --jpeg-quality=92 --concurrency=3 > out/$id.log 2>&1
# scene changes at frames 120, 270, 630, 750, 930 (30 fps) get a soft whoosh; total 36 s
python3 music.py out/$id.wav 36 $k 4,9,21,25,31 > /dev/null
$FF -y -loglevel error -framerate 30 -i "$tmp/element-%04d.jpeg" -i out/$id.wav -c:v libx264 -pix_fmt yuv420p -crf 24 -preset slow -c:a aac -b:a 128k -shortest -movflags +faststart ../public/videos/$id.mp4 \
 || $FF -y -loglevel error -framerate 30 -pattern_type glob -i "$tmp/*.jpeg" -i out/$id.wav -c:v libx264 -pix_fmt yuv420p -crf 24 -preset slow -c:a aac -b:a 128k -shortest -movflags +faststart ../public/videos/$id.mp4
cp "$tmp/$(ls $tmp | sed -n 451p)" ../public/videos/$id.jpg
rm -rf "$tmp" out/$id.wav
ls -la ../public/videos/$id.*
