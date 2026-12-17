import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--allow-file-access-from-files"])
        pg=await b.new_page(viewport={"width":1080,"height":1920}); errs=[]; pg.on("pageerror",lambda e:errs.append(str(e)))
        for k in ["A1","A2","B1","B2"]:
            await pg.goto(f"file:///home/claude/v2/styles.html#{k}"); await pg.reload(); await pg.wait_for_timeout(700)
            await pg.screenshot(path=f"style_{k}.png")
        print(errs); await b.close()
asyncio.run(main())
