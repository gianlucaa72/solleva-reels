#!/usr/bin/env bash
# Silvester-Reel v2: Musik in zwei Teilen unter Stimme + Effekte, dazwischen Stille («Das Problem … Du nicht.»).
# Aufruf: bash tools/silvester_mix_v2.sh <ausgabe.mp4> [musik.mp3 schluss_im_track pegel_dB]
#   Teil 1: Track ab 0 → Reel 0–12,43 s (stoppt auf dem harten Schnitt). Teil 2: ab 16,47 s so gelegt, dass der Schluss des
#   Tracks (schluss_im_track) auf die Landung von «RUTSCH!» (33,37 s) fällt. Bild: out/silvester/reel/bild-v2.mp4
set -euo pipefail
cd "$(dirname "$0")/.."
AUS=$1; MUSIK=${2:-}; ENDE=${3:-0}; G=${4:-0}; ROH=out/silvester/reel/roh.mp4; BILD=out/silvester/reel/bild-v2.mp4; D=34.933
TMP=$(mktemp -d); trap 'rm -rf "$TMP"' EXIT
if [ -n "$MUSIK" ]; then
  S2=$(python3 -c "print(round($ENDE-(33.37-16.47),3))")
  ffmpeg -v error -y -i "$ROH" -i assets/silvester/stimme/v2/take-b-schnitt-v2.wav -i "$MUSIK" -filter_complex "\
[2:a]aresample=48000,aformat=channel_layouts=stereo,asplit[x][y];\
[x]atrim=0:12.43,asetpts=PTS-STARTPTS,afade=t=in:d=0.05,afade=t=out:st=12.37:d=0.06[m1];\
[y]atrim=start=$S2:duration=18.46,asetpts=PTS-STARTPTS,afade=t=in:d=0.12,afade=t=out:st=17.86:d=0.6,adelay=16470:all=1[m2];\
[m1][m2]amix=inputs=2:normalize=0:duration=longest,volume=${G}dB[m0];\
[1:a]aresample=48000,aformat=channel_layouts=stereo,apad=whole_dur=$D[sc];\
[m0][sc]sidechaincompress=threshold=0.04:ratio=2.5:attack=40:release=400[m];\
[0:a]aresample=48000[r];[r][m]amix=inputs=2:normalize=0:duration=first[a]" -map "[a]" -c:a pcm_s16le "$TMP/mix.wav"
else ffmpeg -v error -y -i "$ROH" -vn -ar 48000 -c:a pcm_s16le "$TMP/mix.wav"; fi
J=$(ffmpeg -i "$TMP/mix.wav" -af loudnorm=I=-14:TP=-2:LRA=11:print_format=json -f null - 2>&1 | python3 -c "
import sys,json;t=sys.stdin.read();j=json.loads(t[t.rindex('{'):t.rindex('}')+1]);print(f\"measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}\")")
ffmpeg -v error -y -i "$BILD" -i "$TMP/mix.wav" -map 0:v -map 1:a -c:v copy -af "loudnorm=I=-14:TP=-2:LRA=11:$J:linear=true" -ar 48000 -c:a aac -b:a 192k -t $D -movflags +faststart "$AUS"
echo "$AUS $(ffmpeg -nostats -i "$AUS" -af ebur128=peak=true -f null - 2>&1 | grep -E '^\s+(I|Peak):' | tr -s ' \n' ' ')"
