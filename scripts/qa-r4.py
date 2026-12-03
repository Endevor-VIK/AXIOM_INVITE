"""Build first with npm run build. Run with Python Playwright and installed Chromium."""
import argparse
from concurrent.futures import ThreadPoolExecutor
from hashlib import sha256
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import os
from pathlib import Path
from threading import Thread
from urllib.parse import quote, urlsplit
from urllib.request import urlopen

from playwright.sync_api import sync_playwright

parser = argparse.ArgumentParser()
parser.add_argument("--screenshots", type=Path)
parser.add_argument("--engine", choices=("chromium","firefox","webkit"), default="chromium")
parser.add_argument("--hosted-base")
args = parser.parse_args()
root = Path("dist").resolve()
manifest = [row.split("\t") for row in Path("docs/r3/LEGACY_SHA256.tsv").read_text().splitlines()[1:]]
assert len(manifest) == 37

class MountedSite(SimpleHTTPRequestHandler):
    def translate_path(self, path):
        parts = urlsplit(path).path.split("/",2)
        if len(parts) != 3 or parts[1] not in ("AXIOM_INVITE","invite"):
            return str(root/"missing")
        return super().translate_path("/"+parts[2])

    def end_headers(self):
        path=urlsplit(self.path).path
        if path.endswith(("/reconstruction/","/reconstruction/index.html","/legacy/","/legacy/index.html","/legacy/fallback.html")):
            self.send_header("Content-Security-Policy","default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self'; font-src 'self'; connect-src 'self'; frame-src 'self'; form-action 'self'; base-uri 'none'; object-src 'none'")
        super().end_headers()

    def log_message(self, *_):
        pass

server = None
if args.hosted_base:
    base = args.hosted_base.rstrip("/") + "/"
    bases = [base,base]
else:
    server = ThreadingHTTPServer(("127.0.0.1",0),lambda *a,**kw:MountedSite(*a,directory=str(root),**kw))
    Thread(target=server.serve_forever,daemon=True).start()
    bases = [f"http://127.0.0.1:{server.server_port}/{prefix}/" for prefix in ("AXIOM_INVITE","invite")]
save = "axiom-invite.r3.v1"

def digest(path, sha, size):
    with urlopen(path,timeout=10) as response:
        payload = response.read()
        assert response.status == 200 and sha256(payload).hexdigest() == sha and len(payload) == int(size), path

def parity_checks():
    jobs = []
    for base in bases:
        for directory in ("","legacy/2025/"):
            for name,size,sha,*_ in manifest:
                jobs.append((base+directory+quote(name),sha,size))
                if name=="index.html":
                    jobs.append((base+directory,sha,size))
    with ThreadPoolExecutor(max_workers=8) as pool:
        list(pool.map(lambda job:digest(*job),jobs))
    print("Legacy 37/37, 152 HTTP body hashes and sizes across both prefixes.")

def capture(page, label):
    if args.screenshots:
        args.screenshots.mkdir(parents=True,exist_ok=True)
        page.evaluate("window.scrollTo(0,0)")
        page.screenshot(path=args.screenshots/(label+".jpg"),full_page=True,type="jpeg",quality=65,animations="disabled")

def action(page, key, keyboard=False):
    button = page.locator(f'button[data-action="{key}"]')
    if keyboard:
        button.focus()
        page.keyboard.press("Enter")
    else:
        button.click()

def route(page, target):
    page.wait_for_url(f"**/#{target}")
    page.wait_for_function("(target)=>target==='resume' ? Boolean(document.documentElement.dataset.screen) : document.documentElement.dataset.screen===target",arg=target)
    assert page.evaluate("document.documentElement.scrollWidth===innerWidth"), target

def command(page, value):
    page.locator("#command-input").fill(value)
    page.locator("#command-input").press("Enter")

def play(browser, base, tag, locale, motion, stance, core_question, outcome, explore, shots=False):
    width,height = (1440,940) if tag=="desktop" else (390,844)
    mobile = {"is_mobile":True,"has_touch":True} if tag=="mobile" and args.engine!="firefox" else {}
    page = browser.new_page(viewport={"width":width,"height":height},reduced_motion=motion,**mobile)
    external=[]; errors=[]; bad=[]
    page.on("request",lambda req:external.append(req.url) if not req.url.startswith(base) else None)
    page.on("pageerror",lambda err:errors.append(str(err)))
    page.on("console",lambda msg:errors.append(msg.text) if "content security policy" in msg.text.lower() else None)
    page.on("response", lambda res:bad.append(res.url) if res.status>=400 else None)
    page.goto(base+"reconstruction/")
    assert page.locator(".chapter-rail li").count()==8
    if locale=="en":
        action(page,"language")
    assert page.locator("html").get_attribute("lang")==locale
    assert page.evaluate("document.documentElement.scrollWidth===innerWidth")
    if locale=="en":
        page.locator(".skip-link").focus()
    else:
        page.keyboard.press("Tab")
    assert page.locator(".skip-link").evaluate("el=>el===document.activeElement")
    page.keyboard.press("Enter")
    assert page.locator("#scene").evaluate("el=>el===document.activeElement")
    shot = (lambda chapter:capture(page,tag+"-"+chapter)) if shots else (lambda _:None)
    shot("00")
    action(page,"start",True); route(page,"01")
    assert page.locator("h1").evaluate("el=>el===document.activeElement")
    assert page.locator('[data-action="audio"]').get_attribute("aria-pressed")=="false"
    if explore:
        action(page,"audio")
        assert page.locator('[data-action="audio"]').get_attribute("aria-pressed")=="true"
        action(page,"audio")
    action(page,"inspect-boot",True)
    assert page.locator(".signal").get_attribute("data-signal")=="rupture"
    if motion=="no-preference":
        action(page,"motion")
    assert page.locator("html").get_attribute("data-motion")=="off"
    assert page.locator(".wave").evaluate("el=>getComputedStyle(el).animationName")=="none"
    shot("01")
    action(page,"transmit",True); route(page,"02")
    if explore:
        for item in ("question:trust","question:identity","follow","question:world","question:access"):
            action(page,item,True)
        action(page,"question:world")
        assert "BLACK SUN" in page.locator(".dialogue").inner_text()
        action(page,"follow")
        assert "Эшелона" in page.locator(".dialogue").inner_text()
        action(page,"question:access")
        command(page,"transcript")
        entries = page.locator(".dialogue-history b").all_text_contents()
        expected = ["Могу ли я тебе доверять?","Кто ты?","Как проверить твою память?","Что произошло с этим миром?","Почему я получил доступ?","Что произошло с этим миром?","Что можно узнать сейчас?","Почему я получил доступ?"]
        assert entries == expected
        command(page,"journal")
        before = page.locator(".journal-history").inner_text()
        assert "Найден голос" in before and "Транскрипт" in before
        # The newest actions and exact order should survive both reload and the Legacy return.
        page.reload()
        command(page,"journal")
        assert page.locator(".journal-history").inner_text()==before
        page.locator('[data-panel="transcript"] summary').click()
        assert page.locator(".dialogue-history b").all_text_contents()==expected
        assert "любого наблюдателя" in page.locator(".dialogue").inner_text()
        page.get_by_role("link",name="LEGACY / 2025").click()
        page.frame_locator("iframe").get_by_role("link",name="01 — INIT_BOOT").wait_for()
        assert page.locator("iframe").get_attribute("sandbox")=="allow-scripts allow-modals"
        external.clear()  # Legacy carries historical font references, outside reconstruction.
        page.get_by_role("link",name="RETURN TO RECONSTRUCTION").click()
        route(page,"resume")
        command(page,"journal")
        assert page.locator(".journal-history").inner_text()==before
        command(page,"compare");route(page,"memory")
        page.get_by_role("link",name="← К передаче").click();route(page,"02")
        command(page,"atlas");route(page,"graph")
        page.get_by_role("link",name="← К передаче").click();route(page,"02")
    else:
        action(page,"question:trust")
    assert "PROTOTYPE" not in page.locator("#scene").inner_text()
    shot("02")
    action(page,"next:03",True); route(page,"03")
    if stance:
        action(page,"access:"+stance)
        assert page.locator('.access-scene blockquote').count()==1
    shot("03")
    action(page,"next:04",True); route(page,"04")
    if explore or outcome=="protocol":
        action(page,"copy:B")
        action(page,"compare")
        assert page.locator(".finding").is_visible()
        action(page,"seal")
        assert page.locator('[data-action="seal"]').inner_text().endswith("✓")
    shot("04")
    action(page,"next:05",True); route(page,"05")
    assert page.locator(".graph").count()==(1 if tag=="desktop" else 0)
    action(page,"map")
    assert set(page.locator(".graph line").evaluate_all("nodes=>nodes.map(el=>el.dataset.kind)"))=={"evidence","interpretation","atlas","artifact"}
    edge_styles=page.locator(".graph line").evaluate_all("nodes=>nodes.map(el=>getComputedStyle(el).strokeDasharray)")
    assert len(set(edge_styles))==4
    assert page.locator(".graph-legend li").count()==4
    if explore:
        action(page,"list",True)
        for obj in ("axi","record","receiver","viktor","gluhaya","nexus","echelon","interruption"):
            action(page,"object:"+obj,True)
            assert len(page.locator(".dossier > p:not([class])").inner_text()) > 120
            assert len(page.locator(".dossier-examine").inner_text()) > 45
            assert page.locator(".relation b").count()>=1
        action(page,"map")
        action(page,"object:record")
        assert page.locator('.dossier .relation[data-kind="interpretation"]').count()==1
        action(page,"object:echelon")
        assert "орбитальный" in page.locator(".dossier").inner_text()
        assert page.locator(".echelon-portrait img").evaluate("img=>img.complete && img.naturalWidth>0") or page.locator(".echelon-portrait img").evaluate("img=>img.decode().then(()=>true)")
    shot("05")
    action(page,"next:06",True); route(page,"06")
    if core_question:
        action(page,"core-question:"+core_question)
        assert page.locator(".threshold-scene .finding").is_visible()
    shot("06")
    action(page,"next:07",True); route(page,"07")
    contact=page.locator(".core-scene .dialogue").inner_text()
    if stance=="source":
        assert "signed" in contact and "right to close" in contact
    elif stance=="observer":
        assert "метку" in contact and "пустое поле" in contact
    else:
        assert "name field is blank" in contact and "cannot give it back" in contact
    shot("07")
    action(page,"ending:"+outcome,True); route(page,"08")
    assert page.locator(".verdict").get_attribute("data-ending")==outcome
    assert "CREATOR_SIGNATURE" in page.locator(".closing-marker").inner_text()
    assert page.get_by_role("link",name="ORIGINAL EXPERIENCE / 2025").is_visible()
    shot("08")
    if outcome=="voice":
        capture(page,"desktop-08-voice")
    page.reload()
    assert page.locator(".verdict").get_attribute("data-ending")==outcome
    if explore:
        page.locator('a[href="#02"]').first.click();route(page,"02")
        assert "Служебная карточка" in page.locator('[data-panel="archive"] p').text_content()
        page.locator('a[href="#08"]').first.click();route(page,"08")
        assert page.locator(".verdict").get_attribute("data-ending")==outcome
    if explore:
        restart(page)
    assert not errors and not bad and not external,(errors,bad,external)
    print(f"{tag} {locale}: 00–08, {outcome}, keyboard/motion/persistence, sources and network PASS")
    page.close()

def restart(page):
    action(page,"audio")
    before=page.evaluate("(key)=>localStorage.getItem(key)",save)
    page.evaluate("localStorage.setItem('different-app-sentinel','untouched')")
    action(page,"restart")
    dialog=page.get_by_role("dialog")
    assert dialog.is_visible()
    page.keyboard.press("Escape")
    assert not dialog.is_visible()
    assert page.evaluate("(key)=>localStorage.getItem(key)",save)==before
    action(page,"restart")
    dialog.get_by_role("button",name="Отмена").click()
    assert not dialog.is_visible()
    assert page.locator(".verdict").get_attribute("data-ending")=="both"
    action(page,"restart")
    action(page,"confirm-restart",True);route(page,"00")
    saved=page.evaluate("(key)=>JSON.parse(localStorage.getItem(key))",save)
    assert saved["checkpoint"]=="00" and saved["ending"] is None
    assert saved["journal"]==[] and saved["dialogue"]==[] and saved["access"] is None
    assert saved["anomaly"] is False and saved["coreQuestion"] is None and saved["boot"] is False
    assert saved["locale"]=="ru" and saved["skip"] is True and saved["audio"] is True
    assert page.evaluate("localStorage.getItem('different-app-sentinel')")=="untouched"
    page.reload()
    assert page.locator('a[href="#08"]').count()==0
    action(page,"start");route(page,"01")
    assert "Найден голос" not in page.locator(".terminal").inner_text()
    action(page,"transmit");route(page,"02")
    assert page.locator(".dialogue-history li").count()==0
    print("R5: cancel button, Escape, confirmed reset, re-entry and scoped preferences PASS")

def fallback(browser):
    page=browser.new_page()
    page.clock.install()
    with page.expect_response("**/generation-2026.json") as request:
        page.goto(bases[0]+"legacy/fallback.html")
    assert request.value.ok
    cta=page.locator("#destination")
    assert not cta.is_visible()
    page.clock.run_for(4999)
    assert not cta.is_visible()
    page.clock.run_for(1001)
    cta.wait_for()
    assert page.url.endswith(("fallback.html","fallback"))
    expected_legacy = "https://endevor-vik.github.io/AXIOM_INVITE/legacy/" if args.hosted_base else "./"
    assert page.get_by_role("link",name="Legacy / 2025").get_attribute("href")==expected_legacy
    cta.click();page.wait_for_url("**/reconstruction/#resume")
    page.close()
    page=browser.new_page(reduced_motion="reduce")
    page.goto(bases[1]+"legacy/fallback.html")
    page.locator("#destination").wait_for()
    assert page.url.endswith(("fallback.html","fallback"))
    page.close()
    page=browser.new_page(reduced_motion="reduce")
    page.route("**/generation-2026.json", lambda net:net.fulfill(status=200,json={"schema":1,"generation":"2025","entry":"./"}))
    page.goto(bases[1]+"legacy/fallback.html")
    page.get_by_text("Generation II could not be verified.",exact=False).wait_for()
    assert not page.locator("#destination").is_visible()
    assert page.get_by_role("link",name="Direct reconstruction URL").is_visible()
    page.close()
    print("R3-01/02 + R5: verified marker, automatic fallback, timing, manual navigation, modern destination and separate Legacy PASS")

def migration(browser):
    page=browser.new_page()
    page.goto(bases[0]+"reconstruction/")
    page.evaluate("(key)=>localStorage.setItem(key,JSON.stringify({checkpoint:'02',locale:'en',asked:['trust','identity'],follow:['identity'],selected:'identity'}))",save)
    page.goto(bases[0]+"reconstruction/#resume")
    page.reload()
    page.get_by_role("heading",name="TRANSMISSION GATEWAY").wait_for()
    page.locator('[data-panel="transcript"] summary').click()
    assert "original order was unavailable" in page.locator('[data-panel="transcript"]').inner_text()
    action(page,"question:world")
    assert page.locator(".dialogue-history b").all_text_contents()[-1]=="What happened to this world?"
    command(page,"unrecognized-data-7")
    assert "Unknown command" in page.locator(".terminal").inner_text()
    stored=page.evaluate("(key)=>localStorage.getItem(key)",save)
    assert "unrecognized-data-7" not in stored and '"unknown"' in stored
    page.close()
    page=browser.new_page()
    page.add_init_script("Object.defineProperty(window,'localStorage',{get(){throw new Error('disabled')}})")
    page.goto(bases[0]+"reconstruction/")
    action(page,"start")
    route(page,"01")
    assert "сохранение недоступно" in page.locator("footer").inner_text()
    page.close()
    page=browser.new_page(viewport={"width":320,"height":700})
    page.goto(bases[0]+"reconstruction/#graph")
    assert page.evaluate("document.documentElement.scrollWidth===innerWidth")
    action(page,"map")
    assert page.evaluate("document.documentElement.scrollWidth===innerWidth")
    page.close()
    print("R3-03/04: persistent ordered log/transcript and explicit R3 migration; storage denial, 320px graph PASS")

def legacy_play(browser):
    page=browser.new_page()
    page.add_init_script("const delay=setTimeout.bind(window);window.setTimeout=(cb,ms,...a)=>delay(cb,Math.min(ms||0,15),...a)")
    page.on("dialog",lambda modal:modal.dismiss())
    page.goto(bases[0]+"legacy/")
    assert not page.locator("iframe").evaluate("el=>Boolean(el.contentDocument)")
    frame = page.frame_locator("iframe")
    frame.get_by_role("link",name="01 — INIT_BOOT").click()
    for name in ("PROCEED DEEPER","ACCEPT TEMPORARY IDENTITY","INITIATE MEMORY TRACE","CONTINUE TO INNER CORE","ACCESS INNER CORE"):
        step = frame.get_by_role("button",name=name)
        step.wait_for()
        step.click(force=True)
    frame.locator("a.tile").first.wait_for()
    assert frame.locator("a.tile").count()==7
    page.get_by_role("link",name="RETURN TO RECONSTRUCTION").click()
    page.wait_for_url("**/reconstruction/#resume")
    page.close()
    direct=browser.new_page()
    modals=[]
    direct.on("dialog",lambda modal:(modals.append(modal.message),modal.dismiss()))
    direct.goto(bases[0]+"legacy/2025/LEVEL_03_ACCESS_LOGIC.html")
    direct.get_by_role("button",name="REQUEST TRUE DESIGNATION").click(force=True)
    assert len(modals)==1
    direct.close()
    print("Sandboxed Legacy 01–08 route and full-page historical dialog PASS (accelerated frame timers).")

try:
    if not args.hosted_base:
        parity_checks()
    with sync_playwright() as pw:
        engine = getattr(pw,args.engine)
        options = {"executable_path":os.environ.get("CHROMIUM_BIN"),"args":["--no-sandbox"]} if args.engine=="chromium" else {}
        browser = engine.launch(**options)
        print(args.engine,browser.version)
        play(browser,bases[0],"desktop","ru","no-preference","observer","witness","both",True,True)
        play(browser,bases[1],"mobile","en","reduce","source","control","protocol",False,True)
        play(browser,bases[0],"desktop","en","reduce",None,None,"voice",False)
        play(browser,bases[1],"mobile","ru","reduce","observer","witness","both",False)
        print("R3-05/06: 4 line styles, 4 meanings, all 8 expanded dossiers PASS")
        fallback(browser)
        migration(browser)
        legacy_play(browser)
        browser.close()
finally:
    if server:
        server.shutdown()
