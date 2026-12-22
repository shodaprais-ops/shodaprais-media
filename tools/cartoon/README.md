# Cartoon series engine (saved 22.12.2026, used for PETARDA)
Copy to /home/claude: rig.js cast2.js lib.js sets.js -> cast/ ; vo/ -> vo/ ; render.py sound.py make.sh -> . ; petarda/ -> petarda/
Fonts: npm pack @fontsource-variable/unbounded@5.3.1 @fontsource-variable/inter@5.3.2, unpack in fonts/<tarball name>/
Voices: pip install qwen-tts pyloudnorm faster-whisper. Locked voices are in vo/locked (vera, mira, zoran, luka, milan).
Order: vo/voices.py (lines) -> vo/mix.py EP spec.json START -> EP/anim.js bg -> render.py EP bg -> make.sh EP NAME
Balkan words: Spanish mode with Latin spelling worked for "Petarda." Not here yet: Niko, Lena, Ratka, kitchen, basement, hallway (project docs have them).
