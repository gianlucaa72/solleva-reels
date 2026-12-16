#!/usr/bin/env bash
# Übersicht: ein Bild pro Sekunde mit Safe-Zone-Rahmen (x 95–900, y 300–1550 rot; Instagram-Zone y 250 gelb). Aufruf: bash tools/r04_uebersicht.sh video.mp4 ziel.png
set -euo pipefail
ffmpeg -v error -y -i "$1" -vf "fps=1,scale=270:480,drawbox=x=24:y=75:w=201:h=312:color=red@0.9:t=2,drawbox=x=15:y=62:w=220:h=2:color=yellow@0.9:t=fill,drawtext=text='%{n}s':x=8:y=8:fontsize=22:fontcolor=white:box=1:boxcolor=black@0.6,tile=7x4" -frames:v 1 "$2"
