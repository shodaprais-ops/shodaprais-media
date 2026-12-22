# bash make.sh EP OUTNAME
set -e; cd /home/claude/$1; node anim.js >/dev/null; N=$(wc -l < frames.jsonl); H=$((N/2)); D=$(python3 -c "print($N/30)")
python3 ../render.py $1 seg 0 $H a.mp4 & python3 ../render.py $1 seg $H $N b.mp4 & wait
printf "file a.mp4\nfile b.mp4\n" > l.txt; ffmpeg -v error -y -f concat -i l.txt -c copy vid.mp4; python3 ../sound.py $1 $D
ffmpeg -v error -y -i vid.mp4 -i v_audio.wav -af loudnorm=I=-14:TP=-1.5:LRA=9,aresample=48000 -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart $2.mp4; ffprobe -v error -show_entries format=duration,size -of csv=p=0 $2.mp4
