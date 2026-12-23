#!/usr/bin/env bash
# Silvester-Reel: Rohrender (Stimme + Effekte) auf −14 LUFS bringen, TV-Range, dazu optional Musik.
# Aufruf: bash tools/silvester_mix.sh vN [musik.mp3 startsekunde pegel_dB]
# Eingang: out/silvester/reel/roh.mp4 · Ausgang: docs/silvester/silvester-reel-vN.mp4
set -euo pipefail
cd "$(dirname "$0")/.."
V=$1; MUSIK=${2:-}; START=${3:-0}; GRUND=${4:--8}
EIN=out/silvester/reel/roh.mp4; STIMME=assets/silvester/stimme/v2/take-b.mp3; AUS=docs/silvester/silvester-reel-$V.mp4
TMP=$(mktemp -d); trap 'rm -rf "$TMP"' EXIT
D=$(ffprobe -v error -show_entries stream=duration -select_streams v -of csv=p=0 "$EIN" | tr -d ,)
if [ -n "$MUSIK" ]; then
  # Musik schweigt im schwarzen Bruch («Das Datum ändert sich. Du nicht.», 12,45–16,2 s) und duckt unter der Stimme
  ffmpeg -v error -y -i "$EIN" -i "$STIMME" -i "$MUSIK" -filter_complex "[2:a]atrim=start=$START:duration=$D,asetpts=PTS-STARTPTS,aresample=48000,afade=t=in:d=0.4,afade=t=out:st=$(python3 -c "print($D-0.8)"):d=0.8,volume=${GRUND}dB,volume='1-clip((t-12.4)/0.08,0,1)+clip((t-16.2)/0.25,0,1)':eval=frame[m0];[1:a]aresample=48000,aformat=channel_layouts=stereo,apad=whole_dur=$D[sc];[m0][sc]sidechaincompress=threshold=0.04:ratio=2.5:attack=40:release=400[m];[0:a]aresample=48000[r];[r][m]amix=inputs=2:normalize=0:duration=first[a]" -map "[a]" -c:a pcm_s16le "$TMP/mix.wav"
else
  ffmpeg -v error -y -i "$EIN" -vn -ar 48000 -c:a pcm_s16le "$TMP/mix.wav"
fi
J=$(ffmpeg -i "$TMP/mix.wav" -af loudnorm=I=-14:TP=-2:LRA=11:print_format=json -f null - 2>&1 | python3 -c "
import sys,json;t=sys.stdin.read();j=json.loads(t[t.rindex('{'):t.rindex('}')+1]);print(f\"measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}\")")
ffmpeg -v error -y -i "$EIN" -an -vf "scale=in_range=full:out_range=tv,format=yuv420p" -c:v libx264 -crf 18 -preset medium -color_range tv "$TMP/bild.mp4"
ffmpeg -v error -y -i "$TMP/bild.mp4" -i "$TMP/mix.wav" -map 0:v -map 1:a -c:v copy -af "loudnorm=I=-14:TP=-2:LRA=11:$J:linear=true" -ar 48000 -c:a aac -b:a 192k -t "$D" -movflags +faststart "$AUS"
ffprobe -v error -show_entries stream=codec_name,width,height,pix_fmt,color_range,duration -of csv=p=0 "$AUS"
ffmpeg -nostats -i "$AUS" -af ebur128=peak=true -f null - 2>&1 | grep -E "^\s+(I|Peak):"
