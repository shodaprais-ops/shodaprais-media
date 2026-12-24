# python3 render.py EP bg | stills t t t | seg a b out.mp4
import asyncio,json,sys,subprocess,os
from playwright.async_api import async_playwright
FB='/home/claude/fonts/'
FONT='<style>'+''.join(f"@font-face{{font-family:{n};src:url(file://{FB}fontsource-variable-{p}-wght-normal.woff2) format('woff2');font-weight:200 900;unicode-range:{u}}}" for n,p,u in [
 ('Unbounded','unbounded-5.3.1/package/files/unbounded-latin','U+0000-00FF,U+2000-206F'),('Unbounded','unbounded-5.3.1/package/files/unbounded-latin-ext','U+0100-02FF'),
 ('Inter','inter-5.3.2/package/files/inter-latin','U+0000-00FF,U+2000-206F'),('Inter','inter-5.3.2/package/files/inter-latin-ext','U+0100-02FF')])+'</style>'
WARM='<div style="position:absolute;left:-999px"><span style="font:800 20px Unbounded">AŽz</span><span style="font:800 20px Inter">AŽz</span></div>'
async def main():
    ep,cmd=sys.argv[1],sys.argv[2]; os.chdir(f'/home/claude/{ep}')
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--allow-file-access-from-files','--no-sandbox'])
        if cmd=='bg':
            for f in sorted(x for x in os.listdir('.') if x.startswith('bg_') and x.endswith('.html')):
                h=open(f).read()
                if FONT not in h: open(f,'w').write(FONT+WARM+h)
                pg=await b.new_page(viewport={'width':1700,'height':int(os.environ.get('BH',1920))},device_scale_factor=1.6); await pg.goto(f'file://{os.getcwd()}/{f}'); await pg.wait_for_timeout(200); await pg.screenshot(path=f[:-5]+'.png'); await pg.close()
        else:
            bg=[x[:-4] for x in os.listdir('.') if x.startswith('bg_') and x.endswith('.png')]
            pn=f'page_{os.getpid()}.html'
            open(pn,'w').write(FONT+WARM+'<body style="margin:0;background:#000"><svg id="s" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1920" width="1080" height="1920" style="display:block;position:absolute;left:0;top:0"><g id="g"></g></svg><script>function R(h){document.getElementById("g").innerHTML=h}</script>')
            pg=await b.new_page(viewport={'width':1080,'height':1920}); await pg.goto(f'file://{os.getcwd()}/{pn}')
            await pg.evaluate("k=>Promise.all([document.fonts.ready,...k.map(x=>{const i=new Image();i.src=x+'.png';return i.decode()})])",bg)
            L=[json.loads(x) for x in open('frames.jsonl')]
            if cmd=='stills':
                for t in map(float,sys.argv[3:]):
                    await pg.evaluate('h=>R(h)',L[min(len(L)-1,int(t*30))]); await pg.wait_for_timeout(120); await pg.screenshot(path=f'still_{t:05.2f}.jpg',type='jpeg',quality=85)
            else:
                a,z=int(sys.argv[3]),min(int(sys.argv[4]),len(L))
                ff=subprocess.Popen(['ffmpeg','-v','error','-y','-f','image2pipe','-framerate','30','-i','-','-c:v','libx264','-preset','fast','-crf','17','-pix_fmt','yuv420p',sys.argv[5]],stdin=subprocess.PIPE)
                await pg.evaluate('h=>R(h)',L[a]); await pg.wait_for_timeout(300)
                for i in range(a,z): await pg.evaluate('h=>R(h)',L[i]); ff.stdin.write(await pg.screenshot(type='jpeg',quality=93))
                ff.stdin.close(); ff.wait()
            os.remove(pn)
        await b.close()
asyncio.run(main())
