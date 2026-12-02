"""Run from repository root after npm run build. Requires Python Playwright and Chromium."""
from concurrent.futures import ThreadPoolExecutor
from hashlib import sha256
from pathlib import Path
from threading import Thread
from urllib.parse import quote, urlsplit
from urllib.request import urlopen
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import os

from playwright.sync_api import sync_playwright

root = Path("dist").resolve()
screens = Path("docs/r3/evidence")
rows = [line.split("\t") for line in Path("docs/r3/LEGACY_SHA256.tsv").read_text().splitlines()[1:]]

class TwoPrefixes(SimpleHTTPRequestHandler):
    def translate_path(self, path):
        parts = urlsplit(path).path.split("/",2)
        if len(parts) != 3 or parts[1] not in ("AXIOM_INVITE","invite"):
            return str(root/"missing")
        return super().translate_path("/"+parts[2])

    def log_message(self, *_):
        pass

server = ThreadingHTTPServer(("127.0.0.1",0),lambda *args,**kw:TwoPrefixes(*args,directory=str(root),**kw))
Thread(target=server.serve_forever,daemon=True).start()
server_url = f"http://127.0.0.1:{server.server_port}"
bases = [server_url+"/AXIOM_INVITE/", server_url+"/invite/"]

def assert_digest(task):
    base,path,digest = task
    with urlopen(base+quote(path),timeout=10) as response:
        assert response.status == 200 and sha256(response.read()).hexdigest() == digest, (base,path)

tasks = [(base,prefix+path,digest) for base in bases for prefix in ("","legacy/2025/") for path,_,digest,*_ in rows]
tasks += [(base,prefix,rows_digest) for base in bases for prefix in ("","legacy/2025/") for path,_,rows_digest,*_ in rows if path=="index.html"]
with ThreadPoolExecutor(max_workers=8) as pool:
    list(pool.map(assert_digest,tasks))
print("152 HTTP digests match (37×2 trees×2 prefixes and 4 directory entries).")

def capture(page,name):
    page.evaluate("window.scrollTo(0,0)")
    page.screenshot(full_page=name.endswith("mobile"),path=screens/(name+".jpg"),type="jpeg",quality=74,animations="disabled")

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.environ.get("CHROMIUM_BIN"),args=["--no-sandbox"])
    for base,width,height,tag,reduce in [(bases[0],1440,940,"desktop","no-preference"),(bases[1],390,844,"mobile","reduce")]:
        page = browser.new_page(viewport={"width":width,"height":height},reduced_motion=reduce,is_mobile=tag=="mobile",has_touch=tag=="mobile")
        errors=[]; foreign=[]; bad=[]
        page.on("pageerror",lambda e: errors.append(str(e)))
        page.on("request",lambda req: foreign.append(req.url) if not req.url.startswith(base) else None)
        page.on("response", lambda res: bad.append((res.status,res.url)) if res.status>=400 else None)
        page.goto(base+"reconstruction/")
        assert page.locator(".chapter-rail li").count()==8
        assert page.evaluate("document.documentElement.scrollWidth===innerWidth")
        assert page.evaluate("document.fonts.check('16px Golos', 'Сигнал')")
        capture(page,f"gateway-{tag}")
        if tag=="desktop":
            page.keyboard.press("Tab")
            assert page.locator(".skip-link").evaluate("el=>el===document.activeElement")
            page.keyboard.press("Enter")
            assert page.locator("#scene").evaluate("el=>el===document.activeElement")
        page.get_by_role("button",name="Открыть канал").press("Enter")
        page.get_by_role("heading",name="INIT_BOOT").wait_for()
        assert page.locator("h1").evaluate("el=>el===document.activeElement")
        page.get_by_role("button",name="Прочитать расшифровку").press("Enter")
        assert page.locator(".signal").get_attribute("data-signal")=="rupture"
        assert "Найден голос" in page.locator(".terminal").inner_text()
        if tag=="desktop":
            capture(page,"boot-desktop")
            page.get_by_role("button",name="Пропустить анимацию").click()
        assert page.locator("html").get_attribute("data-motion")=="off"
        assert page.locator(".wave").evaluate("el=>getComputedStyle(el).animationName")=="none"
        page.get_by_role("button",name="Открыть передачу").press("Enter")
        page.get_by_role("button",name="Кто ты?").press("Enter")
        page.get_by_role("button",name="Как проверить твою память?").press("Enter")
        assert "Сравни две копии" in page.locator(".follow-up").inner_text()
        page.get_by_role("button",name="Что произошло с этим миром?").click()
        assert "Глухая" in page.locator(".dialogue").inner_text()
        page.get_by_role("button",name="Почему я получил доступ?").click()
        assert "любой наблюдатель" in page.locator(".dialogue").inner_text() or "любого наблюдателя" in page.locator(".dialogue").inner_text()
        page.get_by_role("button",name="Могу ли я тебе доверять?").click()
        assert "расхождение" in page.locator(".terminal").inner_text()
        capture(page,f"dialogue-{tag}")
        page.get_by_role("button",name="EN",exact=True).click()
        assert page.locator("html").get_attribute("lang")=="en"
        assert "has no signature" in page.locator(".dialogue").inner_text()
        page.locator("#command-input").fill("transcript")
        page.locator("#command-input").press("Enter")
        assert "Who are you?" in page.locator("details[open]").inner_text()
        page.locator("#command-input").fill("compare")
        page.locator("#command-input").press("Enter")
        page.get_by_role("button",name="142-B").click()
        assert "Signature missing" in page.locator(".memory-card").inner_text()
        page.get_by_role("button",name="Compare copies").click()
        page.get_by_role("button",name="Preserve the disagreement").click()
        assert "Artifact found" in page.locator(".story-panel").inner_text()
        if tag=="mobile": capture(page,"memory-mobile")
        page.locator("#command-input").fill("atlas")
        page.locator("#command-input").press("Enter")
        page.get_by_role("heading",name="Evidence atlas").wait_for()
        assert page.locator(".graph").count()==(1 if tag=="desktop" else 0)
        page.get_by_role("button",name="List",exact=True).press("Enter")
        page.get_by_role("button",name="GLUHAYA").press("Enter")
        assert "public world map" in page.locator(".dossier").inner_text()
        page.get_by_role("button",name="Map",exact=True).click()
        page.get_by_role("button",name="NEXUS",exact=True).click()
        assert "dome" in page.locator(".dossier").inner_text()
        if tag=="desktop": capture(page,"graph-desktop")
        assert page.evaluate("document.documentElement.scrollWidth===innerWidth")
        assert not foreign and not bad and not errors,(foreign,bad,errors)
        page.get_by_role("link",name="LEGACY / 2025").click()
        page.frame_locator("iframe").get_by_role("link",name="01 — INIT_BOOT").wait_for()
        page.get_by_role("link",name="RETURN TO RECONSTRUCTION").click()
        page.get_by_role("heading",name="TRANSMISSION GATEWAY").wait_for()
        assert page.locator("html").get_attribute("lang")=="en"
        assert "has no signature" in page.locator(".dialogue").inner_text()
        page.locator("summary").get_by_text("CLASSIFIED ARCHIVE").click()
        assert "Maintenance slip" in page.locator("details[open]").inner_text()
        page.reload()
        assert "has no signature" in page.locator(".dialogue").inner_text()
        page.goto(base+"legacy/fallback.html")
        if reduce=="reduce":
            assert page.locator("#destination").is_visible()
        else:
            assert not page.locator("#destination").is_visible()
            page.clock.install()
            page.locator("#scan").click()
            page.clock.run_for(4999)
            assert not page.locator("#destination").is_visible()
            page.clock.run_for(1001)
            assert page.locator("#destination").is_visible()
        assert page.url.endswith("fallback.html")
        page.locator("#destination").click()
        assert page.url.endswith("/legacy/")
        print(tag,browser.version,"routes, choices, terminal, both prototypes, keyboard, locale, motion, archive/resume and fallback PASS")
        page.close()
    legacy=browser.new_page()
    legacy.add_init_script("const delay=setTimeout.bind(window);window.setTimeout=(cb,ms,...a)=>delay(cb,Math.min(ms||0,15),...a)")
    legacy.goto(bases[0]+"legacy/")
    frame=legacy.frame_locator("iframe")
    frame.get_by_role("link",name="01 — INIT_BOOT").click()
    frame.get_by_role("button",name="PROCEED DEEPER").click()
    modals=[]
    legacy.on("dialog",lambda dialog:(modals.append(dialog.message),dialog.dismiss()))
    frame.get_by_role("button",name="REQUEST TRUE DESIGNATION").click(force=True)
    assert len(modals)==1
    frame.get_by_role("button",name="ACCEPT TEMPORARY IDENTITY").click()
    frame.get_by_role("button",name="INITIATE MEMORY TRACE").click()
    frame.get_by_role("button",name="CONTINUE TO INNER CORE").click()
    inner_core = frame.get_by_role("button",name="ACCESS INNER CORE")
    inner_core.wait_for()
    inner_core.click(force=True)
    frame.locator("a.tile").first.wait_for()
    assert frame.locator("a.tile").count()==7
    legacy.get_by_role("link",name="RETURN TO RECONSTRUCTION").click()
    assert legacy.url.endswith("/reconstruction/#resume")
    print("Original 01–08 inside archive frame and wrapper return PASS (accelerated timers).")
    legacy.close()
    small=browser.new_page(viewport={"width":320,"height":700})
    small.goto(bases[0]+"reconstruction/#graph")
    assert small.evaluate("document.documentElement.scrollWidth===innerWidth")
    small.get_by_role("button",name="Карта",exact=True).click()
    assert small.evaluate("document.documentElement.scrollWidth===innerWidth")
    print("320 px graph list and map width PASS")
    small.close()
    blocked=browser.new_page()
    blocked.add_init_script("Object.defineProperty(window,'localStorage',{get(){throw new Error('disabled')}})")
    blocked.goto(bases[0]+"reconstruction/")
    blocked.get_by_role("button",name="Открыть канал").click()
    blocked.get_by_role("heading",name="INIT_BOOT").wait_for()
    assert "сохранение недоступно" in blocked.locator("footer").inner_text()
    print("Blocked storage fallback PASS")
    browser.close()
server.shutdown()
