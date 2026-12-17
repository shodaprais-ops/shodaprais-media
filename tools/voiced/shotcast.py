import asyncio,sys
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--allow-file-access-from-files"])
        pg=await b.new_page(viewport={"width":1080,"height":1920}); errs=[]; pg.on("pageerror",lambda e:errs.append(str(e)))
        await pg.goto("file:///home/claude/v2/"+sys.argv[1]); await pg.wait_for_timeout(700); await pg.screenshot(path=sys.argv[2]); print(errs); await b.close()
asyncio.run(main())
