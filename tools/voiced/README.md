# Voiced sketches (од 17.12.2026) — 20–30 с, глас + караоке титл + 2Д сцени

Ново видео:
1. Текст во `scripts.json` (реплика + пауза). Без „...“ во кратки реплики; бројки со зборови.
2. Глас: `python3 gen.py NAME` (Chatterbox TTS, exaggeration 0.75, cfg 0.4; секоја реплика се проверува со Whisper). Лош збор: `python3 fixline.py NAME K "текст" клучензбор`.
3. Сцена: `scene_NAME.js` (TAG, END, SCENE_SVG, sceneRender(t), sfxEvents()). Ликови/помошни во `lib.js`: mascot, woman (мама/тетка), grandma, dad, dog, pill, camera, shake, pop. Тајминг: L(k), LE(k), W(k, j).
4. `python3 build.py NAME` → `python3 shoot.py NAME stills 2 5 8` (проверка) → `python3 shoot.py NAME video DUR` (DUR = крај на гласот + 2.1 с).
5. Звук: `python3 sound2.py NAME DUR`, па ffmpeg mux (-c:v copy, aac 192k).

Зависности: pip install chatterbox-tts kokoro-onnx faster-whisper playwright soundfile scipy; google-chrome; фонтови Unbounded + Inter во /home/claude/fonts.
