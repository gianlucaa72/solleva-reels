#!/usr/bin/env bash
# Stimme für Reel v2: nur Pausen geändert, kein Wort angefasst.
# +0,300 s nach «Du nicht.» (16,12) · −0,233 s vor «Echte» (18,47–18,703) · +0,667 s nach «Treppe.» (22,31)
set -euo pipefail
cd "$(dirname "$0")/../assets/silvester/stimme/v2"
S="aresample=48000,aformat=sample_fmts=s16:channel_layouts=mono"; F="afade=t=in:d=0.006"
ffmpeg -v error -y -i take-b.mp3 -filter_complex "[0:a]$S,asplit=4[a][b][c][d];\
[a]atrim=0:16.12,asetpts=PTS-STARTPTS,afade=t=out:st=16.11:d=0.01,apad=pad_dur=0.3[a1];\
[b]atrim=16.12:18.47,asetpts=PTS-STARTPTS,$F,afade=t=out:st=2.335:d=0.012[b1];\
[c]atrim=18.703333:22.31,asetpts=PTS-STARTPTS,$F,afade=t=out:st=3.594:d=0.012,apad=pad_dur=0.666667[c1];\
[d]atrim=22.31,asetpts=PTS-STARTPTS,$F[d1];[a1][b1][c1][d1]concat=n=4:v=0:a=1[o]" -map "[o]" take-b-schnitt-v2.wav
ffprobe -v error -show_entries format=duration -of csv=p=0 take-b-schnitt-v2.wav
