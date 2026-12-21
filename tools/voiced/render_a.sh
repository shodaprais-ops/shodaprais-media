# render_a.sh NAME — стил од 17.12 (Chatterbox глас A, lib.js сцени, sound2 подлога)
set -e
cd /home/claude/v2
n=$1
python3 build.py $n | tail -1
D=$(python3 -c "import json;print(round(json.load(open('${n}_lines.json'))[-1]['end']+2.1,2))")
python3 shoot.py $n video $D 2>&1 | grep -E "^ff|Error|error" || true
python3 sound2.py $n $D
ffmpeg -v error -y -i ${n}_tmp.mp4 -i ${n}_audio.wav -c:v copy -af loudnorm=I=-14:TP=-1.5:LRA=11 -ar 48000 -c:a aac -b:a 192k -shortest -movflags +faststart /home/claude/out/$n.mp4
echo "RENDERED $n $D"
