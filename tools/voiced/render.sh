set -e
cd /home/claude/shodaprais-media/tools/voiced
n=$1
rm -f ${n}_words.json
python3 build.py $n | tail -1
D=$(python3 -c "import json;print(round(json.load(open('${n}_lines.json'))[-1]['end']+1.8,2))")
python3 shoot.py $n video $D 2>&1 | grep "^ff"
python3 sound_b.py $n $D
ffmpeg -v error -y -i ${n}_tmp.mp4 -i ${n}_audio.wav -c:v copy -af loudnorm=I=-14:TP=-1.5:LRA=11 -ar 48000 -c:a aac -b:a 192k -shortest -movflags +faststart /mnt/user-data/outputs/$n.mp4
echo "RENDERED $n $D"
