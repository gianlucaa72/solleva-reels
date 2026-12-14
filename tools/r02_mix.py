"""Reel 2: Musik unter das fertige Reel legen (Stimme + Effekte), Endmischung auf −14 LUFS.

Aufruf: python3 -I tools/r02_mix.py <video> <ton.wav> <musik.mp3> <start_s> <ausgang.mp4> [abstand_LU]
  video     Bild (Ton wird ersetzt), z. B. docs/r02/reel02-v4.mp4
  ton.wav   Stimme + Effekte (Remotion-Render mit --codec=wav)
  musik     Song; start_s = Stelle im Song, die auf Reel 0,0 s liegt
  abstand   wie viele LU die Musik (vor dem Ducking) unter der Stimme liegt, Standard 13

Die Musik duckt unter der Stimme (Sidechain), blendet am Anfang in 0,15 s ein (kein Knacks) und am Schluss
über die letzten 1,4 s aus, falls der Song nicht ohnehin dort endet.
"""
import json, re, subprocess, sys, tempfile, os

video, ton, musik, start, aus = sys.argv[1:6]
abstand = float(sys.argv[6]) if len(sys.argv) > 6 else 13.0
start = float(start)
STIMME = "assets/r02/stimme/take-d-pause.mp3"

def dauer(p):
    return float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", p], capture_output=True, text=True).stdout)

def lufs(args):
    t = subprocess.run(["ffmpeg", "-nostats", *args, "-af", "ebur128", "-f", "null", "-"], capture_output=True, text=True).stderr
    return float(re.findall(r"I:\s+(-?[\d.]+) LUFS", t)[-1])

D = dauer(video)
l_stimme = lufs(["-i", STIMME])
l_musik = lufs(["-ss", str(start), "-t", str(D), "-i", musik])
gain = (l_stimme - abstand) - l_musik
aus_ab = D - 1.4

with tempfile.TemporaryDirectory() as tmp:
    mix = os.path.join(tmp, "mix.wav")
    fc = (
        f"[2:a]atrim=start={start}:duration={D},asetpts=PTS-STARTPTS,aresample=48000,aformat=channel_layouts=stereo,"
        f"afade=t=in:d=0.15,afade=t=out:st={aus_ab:.2f}:d=1.4,volume={gain:.2f}dB[m0];"
        f"[1:a]aresample=48000,aformat=channel_layouts=stereo,apad=whole_dur={D}[sc];"
        f"[m0][sc]sidechaincompress=threshold=0.04:ratio=2.5:attack=40:release=450[m];"
        f"[0:a]aresample=48000,aformat=channel_layouts=stereo[r];[r][m]amix=inputs=2:normalize=0:duration=first[a]"
    )
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", ton, "-i", STIMME, "-i", musik, "-filter_complex", fc, "-map", "[a]", "-c:a", "pcm_s16le", mix], check=True)
    t = subprocess.run(["ffmpeg", "-i", mix, "-af", "loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json", "-f", "null", "-"], capture_output=True, text=True).stderr
    j = json.loads(t[t.rindex("{"): t.rindex("}") + 1])
    ln = (f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:"
          f"measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", video, "-i", mix, "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-af", ln,
                    "-ar", "48000", "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart", aus], check=True)
m = subprocess.run(["ffmpeg", "-nostats", "-i", aus, "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True).stderr
print(aus, f"Musik {gain:+.1f} dB (Stimme {l_stimme:.1f} LUFS, Musik-Ausschnitt {l_musik:.1f} LUFS)",
      " ".join(re.findall(r"(?:I:\s+-?[\d.]+ LUFS|Peak:\s+-?[\d.]+ dBFS)", m)[-2:]))
