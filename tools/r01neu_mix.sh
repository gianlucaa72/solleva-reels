#!/usr/bin/env bash
# Reel 01 neu: Musik «Museum Light» (ElevenLabs, von Gianluca) unter das fertige Reel legen.
# Eingang: docs/r01neu/reel01neu-v5.mp4 (Stimme + Effekte, −14 LUFS), Stimme einzeln als Sidechain, Musik.
# Ausgang: docs/r01neu/reel01neu-<V>.mp4 (−14 LUFS, Spitze ≈ −1,5 dBFS)
#
# Ausrichtung: Der Schlussakkord der Musik (Puls hört auf, Akkord klingt aus) liegt bei 23,57 s im Track
# und landet auf dem Aufsetzer der Statue (Reel 18,13 s, Frame 544) → Musik startet bei 23,57 − 18,13 = 5,44 s.
# Taktwechsel der Musik (12,14 s) fällt dann auf «Seite zwei» (Reel 6,7 s), ein Takt-Einsatz auf «nicht» (15,28 s).
# Im Dunkeln («Nur: Im Dunkeln sieht sie keiner», 12,3–14,4 s) sinkt die Musik auf 35 %, mit dem Scheinwerfer
# kommt sie in 0,9 s zurück. Unter der Stimme duckt sie zusätzlich (Sidechain-Kompressor auf die Stimme).
# Der Track blendet ab 24,5 s selbst aus; ab Reel 19,4 s wird das mit bis zu +12 dB ausgeglichen, damit der
# Schlussakkord unter der Endkarte bis zum Schluss hörbar nachklingt.
set -euo pipefail
cd "$(dirname "$0")/.."
V=${1:-v6}
EIN=docs/r01neu/reel01neu-v5.mp4
STIMME=assets/r01neu/stimme/take-b.mp3
MUSIK=assets/r01neu/musik/museum-light.mp3
START=5.437
GRUND=-5 # dB Grundpegel: Musik liegt danach etwa 10–13 dB unter Stimme+Effekten (gemessen pro Abschnitt)
TMP=$(mktemp -d)
trap 'rm -rf "$TMP"' EXIT

ffmpeg -v error -y -i "$EIN" -i "$STIMME" -i "$MUSIK" -filter_complex "\
[2:a]atrim=start=$START:duration=22,asetpts=PTS-STARTPTS,aresample=48000,afade=t=in:d=0.6,volume=${GRUND}dB,\
volume='(1-0.65*clip((t-12.3)/0.5,0,1)+0.65*clip((t-14.4)/0.9,0,1))*pow(10,0.6*clip((t-19.4)/2.6,0,1))':eval=frame[m0];\
[1:a]aresample=48000,aformat=channel_layouts=stereo,apad=whole_dur=22[sc];\
[m0][sc]sidechaincompress=threshold=0.04:ratio=2.5:attack=40:release=450[m];\
[0:a]aresample=48000[r];[r][m]amix=inputs=2:normalize=0:duration=first[a]" -map "[a]" -c:a pcm_s16le "$TMP/mix.wav"

J=$(ffmpeg -i "$TMP/mix.wav" -af loudnorm=I=-14:TP=-2:LRA=11:print_format=json -f null - 2>&1 | python3 -c "
import sys,json;t=sys.stdin.read();j=json.loads(t[t.rindex('{'):t.rindex('}')+1]);print(f\"measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}\")")
ffmpeg -v error -y -i "$EIN" -i "$TMP/mix.wav" -map 0:v -map 1:a -c:v copy -af "loudnorm=I=-14:TP=-2:LRA=11:$J:linear=true" -ar 48000 -c:a aac -b:a 192k -shortest -movflags +faststart "docs/r01neu/reel01neu-$V.mp4"
ffmpeg -nostats -i "docs/r01neu/reel01neu-$V.mp4" -af ebur128=peak=true -f null - 2>&1 | grep -E "^\s+(I|Peak):"
