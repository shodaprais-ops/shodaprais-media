Video engine (cairo + numpy, 1080x1920, 8.3 s, 30 fps).
Setup: npm pack @fontsource/unbounded @fontsource/inter; convert woff2 -> ttf; install as families UnbH (Unbounded 800), UnbM (600), IntB (Inter 700) in ~/.fonts.
New video = new @scene in scenes.py. Then: python3 sfx.py en-0NN && python3 render.py video en-0NN (outputs /home/claude/out), then remux audio +3 dB.
Preview stills: python3 render.py still en-0NN
