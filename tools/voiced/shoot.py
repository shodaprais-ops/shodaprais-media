import sys, asyncio, subprocess, base64
from playwright.async_api import async_playwright
NAME=sys.argv[1]; mode=sys.argv[2]; sys.argv=sys.argv[1:]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--allow-file-access-from-files"])
        pg=await b.new_page(viewport={"width":1080,"height":1920})
        msgs=[]; pg.on("console",lambda m:msgs.append(m.text)); pg.on("pageerror",lambda e:msgs.append(str(e)))
        await pg.goto("file:///home/claude/v2/"+NAME+"_built.html"); await pg.wait_for_timeout(800)
        await pg.evaluate("document.fonts.ready")
        if mode=="stills":
            for t in map(float,sys.argv[2:]):
                await pg.evaluate(f"render({t})")
                await pg.screenshot(path=f"{NAME}_st_{t:05.2f}.jpg",type="jpeg",quality=88)
        else:
            dur=float(sys.argv[2]); n=int(dur*30)
            ff=subprocess.Popen(["ffmpeg","-v","error","-y","-f","image2pipe","-framerate","30","-i","-","-c:v","libx264","-preset","veryfast","-crf","18","-pix_fmt","yuv420p",NAME+"_tmp.mp4"],stdin=subprocess.PIPE)
            for i in range(n):
                await pg.evaluate(f"render({i/30})")
                ff.stdin.write(await pg.screenshot(type="jpeg",quality=92))
                if i%150==0: print(i,flush=True)
            ff.stdin.close(); ff.wait(); print("ff",ff.returncode)
            import json; ev=await pg.evaluate("typeof sfxEvents!=='undefined'?sfxEvents():null"); json.dump(ev,open(NAME+"_sfx.json","w"))
        print("\n".join(msgs[:10]))
        await b.close()
asyncio.run(main())
