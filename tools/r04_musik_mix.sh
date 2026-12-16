#!/usr/bin/env bash
# Reel 04 v8: Musik (ElevenLabs, 96 BPM, Takt 2,5 s) unter Stimme + Effekte legen (Vorlage: tools/r01neu_mix.sh).
# Aufruf: bash tools/r04_musik_mix.sh <musik.mp3> <anker_track_s> <bild.mp4> <ziel.mp4>
#   anker_track_s: Zeitpunkt im Track (z. B. Schlussakkord), der auf «Nur ich.» (Reel 21,53 s) landen soll.
# Eingänge (Remotion, --codec=wav): out/r04/ton/ohne-musik.wav (Stimme + Effekte), out/r04/ton/stimme.wav (Sidechain).
# - Musik-Grundpegel wird gemessen: Musik liegt ABSTAND dB unter der Stimme (LUFS), zusätzlich Ducking auf die Stimme.
# - Kurzes Einblenden (0,6 s); endet der Track vor dem Reel, klingt er aus (Rest Stille, Loop beginnt neu).
# - Ergebnis −14 LUFS, True Peak ≤ −1,5 dBTP, Bild unverändert (copy).
set -euo pipefail
cd "$(dirname "$0")/.."
MUSIK=$1; ANKER=$2; BILD=$3; ZIEL=$4
NUR_ICH=21.533 # v7-Frame 646 = «Nur ich.»
ABSTAND=${ABSTAND:-11}
# BILD=copy (Vorschau) oder BILD_TV=1: neu kodieren, yuv420p TV-Range, CRF 18 (Abgabe)
if [ "${BILD_TV:-0}" = 1 ]; then VCODEC="-vf scale=in_range=full:out_range=tv,format=yuv420p -c:v libx264 -crf 18 -preset slow -color_range tv"; else VCODEC="-c:v copy"; fi
ROH=out/r04/ton/ohne-musik.wav; STIMME=out/r04/ton/stimme.wav
DAUER=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$ROH")
START=$(python3 -c "print(round($ANKER - $NUR_ICH, 3))")
TMP=$(mktemp -d); trap 'rm -rf "$TMP"' EXIT
lufs() { ffmpeg -nostats -i "$1" -af ebur128 -f null - 2>&1 | grep -E "^\s+I:" | tail -1 | awk '{print $2}'; }
# Musik ab START zuschneiden (negativer START = Musik setzt später ein)
if python3 -c "import sys; sys.exit(0 if $START >= 0 else 1)"; then
  ffmpeg -v error -y -i "$MUSIK" -af "atrim=start=$START,asetpts=PTS-STARTPTS,aresample=48000,afade=t=in:d=0.6,apad=whole_dur=$DAUER,atrim=duration=$DAUER" "$TMP/m.wav"
else
  D=$(python3 -c "print(int(-$START*1000))")
  ffmpeg -v error -y -i "$MUSIK" -af "aresample=48000,adelay=$D|$D,apad=whole_dur=$DAUER,atrim=duration=$DAUER" "$TMP/m.wav"
fi
LM=$(lufs "$TMP/m.wav"); LS=$(lufs "$STIMME")
G=$(python3 -c "print(round(($LS - $ABSTAND) - ($LM), 1))")
echo "Musik ab Track ${START}s, Musik $LM LUFS, Stimme $LS LUFS → Musik ${G} dB"
ffmpeg -v error -y -i "$ROH" -i "$STIMME" -i "$TMP/m.wav" -filter_complex "\
[2:a]volume=${G}dB[m0];[1:a]aresample=48000,aformat=channel_layouts=stereo[sc];\
[m0][sc]sidechaincompress=threshold=0.04:ratio=2.5:attack=40:release=450[m];\
[0:a]aresample=48000[r];[r][m]amix=inputs=2:normalize=0:duration=first[a]" -map "[a]" -c:a pcm_s16le "$TMP/mix.wav"
J=$(ffmpeg -i "$TMP/mix.wav" -af loudnorm=I=-14:TP=-2:LRA=11:print_format=json -f null - 2>&1 | python3 -c "
import sys,json;t=sys.stdin.read();j=json.loads(t[t.rindex('{'):t.rindex('}')+1]);print(f\"measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}\")")
ffmpeg -v error -y -i "$BILD" -i "$TMP/mix.wav" -map 0:v -map 1:a $VCODEC -af "loudnorm=I=-14:TP=-2:LRA=11:$J:linear=true,alimiter=limit=0.72:attack=3:release=60:level=disabled" -ar 48000 -c:a aac -b:a 256k -shortest -movflags +faststart "$ZIEL"
ffmpeg -nostats -i "$ZIEL" -af ebur128=peak=true -f null - 2>&1 | grep -E "^\s+(I|Peak):" | tail -2
