import argparse
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timezone
from hashlib import sha256
import json
from pathlib import Path
import re
import time
from urllib.parse import quote, urlsplit
from urllib.error import HTTPError
from urllib.request import HTTPRedirectHandler, Request, build_opener, urlopen

from playwright.sync_api import sync_playwright

parser = argparse.ArgumentParser()
parser.add_argument("--pages", required=True)
parser.add_argument("--worker", required=True)
parser.add_argument("--redirects", type=Path, required=True)
parser.add_argument("--output", type=Path, required=True)
parser.add_argument("--pages-deployment", required=True)
parser.add_argument("--worker-version", required=True)
parser.add_argument("--engine", choices=("chromium", "firefox", "webkit"), default="chromium")
parser.add_argument("--screenshots", type=Path)
parser.add_argument("--skip-browser", action="store_true")
args = parser.parse_args()
pages = args.pages.rstrip("/")
worker = args.worker.rstrip("/")
modern_url = pages + "/reconstruction/"
archive = "https://endevor-vik.github.io/AXIOM_INVITE"
receipt = {
    "task": "0561",
    "phase": "W2",
    "started_at": datetime.now(timezone.utc).isoformat(),
    "pages": pages,
    "worker": worker,
    "pages_deployment": args.pages_deployment,
    "worker_version": args.worker_version,
    "checks": [],
}

def check(name, condition, **details):
    entry = {"name": name, "status": "PASS" if condition else "FAIL", **details}
    receipt["checks"].append(entry)
    print(entry["status"], name, flush=True)
    if not condition:
        raise AssertionError(entry)

class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, *args, **kwargs):
        return None

opener = build_opener(NoRedirect())

def http(url, method="GET", headers=None):
    request = Request(url, method=method, headers={"Accept-Encoding": "identity", "User-Agent": "AXS-0561-W2-QA", **(headers or {})})
    try:
        response = opener.open(request, timeout=30)
    except HTTPError as error:
        response = error
    with response:
        body = response.read()
        return response.status, {key.lower(): value for key, value in response.getheaders()}, body

def response_details(url, status, headers, body):
    return {"url": url, "status": status, "sha256": sha256(body).hexdigest(), "bytes": len(body), "content_type": headers.get("content-type")}

def hosted_body(url, expected_sha, expected_size):
    with urlopen(Request(url, headers={"Accept-Encoding": "identity", "User-Agent": "AXS-0561-W2-QA"}), timeout=45) as response:
        body = response.read()
        assert response.status == 200
        assert len(body) == expected_size and sha256(body).hexdigest() == expected_sha
        return {"url": url, "bytes": len(body), "sha256": expected_sha}

def static_checks():
    for path, expected_sha in (
        ("/reconstruction/", "6902018756126c61a11b2f7fe32cec3c06393c28c84a45a30454b896abc5a744"),
        ("/generation-2026.json", "db37d89de4b5f9ffdf363d8a5d821cd75738ddca96ee592891749a4bb5f8a704"),
        ("/legacy/", "5fbf55ff03dbe8f053520d26332ebf5f7189ae5427fdee0c08d71ccae3fd6bfc"),
        ("/legacy/fallback", "eaaa214416f1f2f544a4806e3e18750ef6920f6c3e515c44e978dcfbf94eccc7"),
    ):
        status, headers, body = http(pages + path)
        check("hosted bytes " + path, status == 200 and sha256(body).hexdigest() == expected_sha, **response_details(pages + path, status, headers, body))
        check("security headers " + path, headers.get("x-content-type-options") == "nosniff" and headers.get("referrer-policy") == "no-referrer" and headers.get("x-frame-options") == "DENY" and headers.get("permissions-policy") == "camera=(), microphone=(), geolocation=()" and "frame-ancestors 'none'" in headers.get("content-security-policy", "") and "frame-src https://endevor-vik.github.io" in headers.get("content-security-policy", ""))
    status, headers, body = http(pages + "/legacy/fallback.html")
    check("Pages html canonicalization", status == 308 and headers.get("location") in ("/legacy/fallback", pages + "/legacy/fallback"), status=status, location=headers.get("location"))
    for path in ("/_headers", "/_redirects", "/transport-manifest.json", "/definitely-not-a-page-0561"):
        status, headers, body = http(pages + path)
        check("native 404 " + path, status == 404 and b'<div id="app"></div>' not in body, **response_details(pages + path, status, headers, body))
    for path in ("/assets/reconstruction-DGMogdfb.js", "/assets/modulepreload-polyfill-P2Xu9kJm.js", "/assets/fallback-CFaCnSFZ.js"):
        status, headers, body = http(pages + path)
        check("browser module MIME " + path, status == 200 and headers.get("content-type") == "text/javascript; charset=utf-8" and headers.get("cache-control") == "public, max-age=31536000, immutable", **response_details(pages + path, status, headers, body))
    for path in ("/r3-assets/film.webp", "/r4-assets/core.webp", "/r5-assets/echelon.webp"):
        status, headers, body = http(pages + path)
        check("revalidate " + path, status == 200 and headers.get("cache-control") == "public, max-age=0, must-revalidate")
    for origin, allowed in ((worker, True), ("https://rejected.invalid", False)):
        status, headers, body = http(pages + "/generation-2026.json", headers={"Origin": origin})
        check("CORS " + ("allowed" if allowed else "rejected"), status == 200 and headers.get("cache-control") == "no-store" and headers.get("vary") == "Origin" and headers.get("access-control-allow-methods") == "GET, HEAD" and ((headers.get("access-control-allow-origin") == worker) if allowed else headers.get("access-control-allow-origin") != origin), origin=origin, allow_origin=headers.get("access-control-allow-origin"))
    status, headers, body = http(pages + "/generation-2026.json", method="HEAD")
    check("marker HEAD", status == 200 and not body and headers.get("access-control-allow-origin") == worker)
    for path in ("/", "/reconstruction/"):
        url = "https://axiom-invite.pages.dev" + path
        status, headers, body = http(url)
        check("canonical Pages does not expose candidate " + path, status == 404, status=status)
    for path in ("/legacy/", "/legacy/fallback.html", "/reconstruction/"):
        url = archive + path
        status, headers, body = http(url)
        check("known live GitHub route remains unavailable " + path, status == 404, status=status)

def redirect_and_legacy_checks():
    lines = args.redirects.read_text().splitlines()
    rules = [line.split() for line in lines if line and line != "/ /reconstruction/ 307"]
    check("74 Legacy redirect rules", len(rules) == 74, count=len(rules))
    results = []
    for source, target, code in rules:
        status, headers, body = http(pages + source)
        ok = status == 307 and code == "307" and headers.get("location") == target
        results.append({"source": source, "target": target, "status": status, "location": headers.get("location"), "ok": ok})
        if not ok:
            check("redirect " + source, False, **results[-1])
    receipt["redirects"] = results
    check("74 hosted redirects incl encoded Unicode", all(item["ok"] for item in results), count=len(results))
    manifest = [row.split("\t") for row in Path("docs/r3/LEGACY_SHA256.tsv").read_text().splitlines()[1:]]
    check("Legacy manifest 37/37", len(manifest) == 37, count=len(manifest))
    jobs = [(archive + "/" + quote(name), digest, int(size)) for name, size, digest, *_ in manifest]
    with ThreadPoolExecutor(max_workers=4) as pool:
        bodies = list(pool.map(lambda job: hosted_body(*job), jobs))
    receipt["legacy_bodies"] = bodies
    check("Legacy target bodies 37/37", len(bodies) == 37, count=len(bodies))

def worker_http_checks():
    for path in ("/invite", "/invite/", "/invite/reconstruction", "/invite/reconstruction/", "/invite/reconstruction/index.html"):
        status, headers, body = http(worker + path)
        check("Worker modern route " + path, status == 307 and headers.get("location") == modern_url, status=status, location=headers.get("location"))
    status, headers, body = http(worker + "/invite/generation-2026.json")
    check("Worker marker route", status == 307 and headers.get("location") == pages + "/generation-2026.json")
    status, headers, body = http(worker + "/invite", method="HEAD")
    check("Worker invite HEAD", status == 307 and not body)
    status, headers, body = http(worker + "/invite", method="POST")
    check("Worker invite method gate", status == 405 and headers.get("allow") == "GET, HEAD")
    status, headers, body = http(worker + "/invite/not-a-route")
    check("Worker unknown invite route", status == 404)
    status, headers, body = http(worker + "/invite/%2E%2E")
    check("Worker normalized dot path stays synthetic", status == 404 and b"no live route" in body, status=status)
    status, headers, body = http(worker + "/invite/%2F")
    check("Worker unsafe encoded slash gate", status == 400, status=status)
    unicode_path = "/invite/legacy/2025/05.999_%CE%A9_CATALYST.html"
    status, headers, body = http(worker + unicode_path)
    check("Worker encoded Unicode Legacy", status == 307 and headers.get("location") == archive + "/05.999_%CE%A9_CATALYST.html", location=headers.get("location"))
    for path in ("/__synthetic/healthy", "/login", "/api/health"):
        status, headers, body = http(worker + path)
        check("synthetic healthy " + path, status == 200 and headers.get("x-axiom-synthetic-upstream") == "true" and b"Synthetic healthy upstream" in body)
    for path in ("/", "/unrelated"):
        status, headers, body = http(worker + path)
        check("unrelated path remains synthetic " + path, status == 404 and headers.get("x-axiom-synthetic-upstream") == "true" and b"no live route" in body)
    for code in (401, 403, 404):
        path = "/__synthetic/status/" + str(code)
        status, headers, body = http(worker + path)
        check("synthetic passthrough " + str(code), status == code and headers.get("x-axiom-synthetic-upstream") == "true")
    for name in ("1033", "502", "503", "504", "530", "forced", "timeout"):
        path = "/__synthetic/" + name
        status, headers, body = http(worker + path)
        text = body.decode("utf-8", "replace")
        check("maintenance " + name, status == 503 and "AXIOM INVITE STAGING" in text and "STAGING / SYNTHETIC FIXTURE" in text and 'href="/__synthetic/healthy"' in text and headers.get("retry-after") == "30" and "no-store" in headers.get("cache-control", ""), status=status)
    status, headers, body = http(worker + "/__synthetic/forced", headers={"User-Agent": "Twitterbot"})
    text = body.decode()
    check("social preview", status == 200 and 'property="og:title"' in text and ('content="' + worker + '/og/axiom-red-protocol-official-node.png"') in text and 'name="robots"' not in text and headers.get("cache-control") == "public, max-age=300, s-maxage=300")
    status, headers, body = http(worker + "/og/axiom-red-protocol-official-node.png")
    check("synthetic OG image", status == 200 and headers.get("content-type") == "image/png" and headers.get("x-axiom-synthetic-upstream") == "true" and body.startswith(b"\x89PNG\r\n\x1a\n"))
    for method in ("GET", "HEAD"):
        status, headers, body = http(worker + "/.well-known/security.txt", method=method)
        text = body.decode()
        check("security.txt " + method, status == 200 and (method == "HEAD" and not body or method == "GET" and "Contact: mailto:security@axiomgates.com" in text and "Canonical: " + worker + "/.well-known/security.txt" in text and "Preferred-Languages: en, ru" in text and "Expires:" in text))
    status, headers, body = http(worker + "/__synthetic/healthy?w2_query=synthetic-value", headers={"Cookie": "w2_worker=synthetic-value"})
    check("synthetic query and cookie not reflected upstream", status == 200 and b"synthetic-value" not in body and headers.get("x-axiom-synthetic-upstream") == "true")

def browser_checks():
    with sync_playwright() as pw:
        engine = getattr(pw, args.engine)
        options = {"args": ["--no-sandbox"]} if args.engine == "chromium" else {}
        browser = engine.launch(**options)
        receipt["browser"] = {"engine": args.engine, "version": browser.version}
        live_requests = []
        def guard(context):
            def block(route):
                live_requests.append(route.request.url)
                route.abort()
            context.route(re.compile(r"https://(axiomgates\.com|origin\.axiomgates\.com)/"), block)
        context = browser.new_context()
        guard(context)
        page = context.new_page()
        page.add_init_script("""
          window.__w2FetchOptions=[];
          const original=window.fetch;
          window.fetch=function(input,init){
            window.__w2FetchOptions.push({url:typeof input==='string'?input:input.url,cache:init&&init.cache,credentials:init&&init.credentials,redirect:init&&init.redirect,mode:init&&init.mode});
            return original.call(this,input,init);
          };
        """)
        page.goto(worker + "/__synthetic/healthy")
        page.evaluate("localStorage.setItem('w2-worker-synthetic','worker-only');document.cookie='w2_worker=synthetic; path=/'")
        page.clock.install()
        with page.expect_response(pages + "/generation-2026.json") as marker_response:
            response = page.goto(worker + "/__synthetic/forced")
        assert response.status == 503
        assert page.locator("#ax-invite-direct").get_attribute("href") == modern_url
        assert not page.locator("#ax-invite-verified").is_visible()
        page.wait_for_function("window.__w2FetchOptions.length===1")
        options = page.evaluate("window.__w2FetchOptions[0]")
        check("Worker fetch options", options == {"url": pages + "/generation-2026.json", "cache": "no-store", "credentials": "omit", "redirect": "error", "mode": "cors"}, options=options)
        headers = marker_response.value.request.all_headers()
        check("marker has no credentials or query", "cookie" not in headers and urlsplit(marker_response.value.url).query == "", request_headers={key:value for key,value in headers.items() if key.lower() in ("origin","cookie","referer")})
        page.clock.run_for(4999)
        assert not page.locator("#ax-invite-verified").is_visible()
        page.clock.run_for(1001)
        page.locator("#ax-invite-verified").wait_for()
        assert page.url == worker + "/__synthetic/forced"
        if args.screenshots:
            args.screenshots.mkdir(parents=True, exist_ok=True)
            page.screenshot(path=args.screenshots/(args.engine+"-worker-verified.jpg"), type="jpeg", quality=65, animations="disabled")
        check("Worker valid marker 6s CTA without auto-navigation", True)
        page.locator("#ax-invite-verified").click()
        page.wait_for_url(modern_url + "*")
        check("Worker verified CTA is manual", page.url.startswith(modern_url))
        page.evaluate("localStorage.setItem('w2-pages-synthetic','pages-only');document.cookie='w2_pages=synthetic; path=/'")
        pages_cookies = context.cookies(pages)
        worker_cookies = context.cookies(worker)
        check("cookie origin isolation", {item["name"] for item in pages_cookies} == {"w2_pages"} and {item["name"] for item in worker_cookies} == {"w2_worker"}, pages=[item["name"] for item in pages_cookies], worker=[item["name"] for item in worker_cookies])
        assert page.evaluate("localStorage.getItem('w2-pages-synthetic')") == "pages-only"
        assert page.evaluate("localStorage.getItem('w2-worker-synthetic')") is None
        page.goto(worker + "/__synthetic/healthy")
        assert page.evaluate("localStorage.getItem('w2-worker-synthetic')") == "worker-only"
        assert page.evaluate("localStorage.getItem('w2-pages-synthetic')") is None
        check("storage origin isolation", True)
        context.close()

        reduced = browser.new_context(reduced_motion="reduce")
        guard(reduced)
        page = reduced.new_page()
        with page.expect_response(pages + "/generation-2026.json"):
            page.goto(worker + "/__synthetic/forced")
        page.locator("#ax-invite-verified").wait_for(timeout=2000)
        assert page.url == worker + "/__synthetic/forced"
        check("Reduced Motion verified CTA immediate and manual", True)
        page.close()

        for name in ("invalid", "redirect", "offline", "timeout"):
            page = reduced.new_page()
            pattern = re.compile(re.escape(pages + "/generation-2026.json") + r".*")
            if name == "invalid":
                handler = lambda route: route.fulfill(status=200, content_type="application/json", headers={"Access-Control-Allow-Origin": worker}, body=json.dumps({"schema":1,"generation":"2025","entry":"./"}))
            elif name == "redirect":
                handler = lambda route: route.fulfill(status=302, headers={"Location": pages + "/generation-2026.json"})
            elif name == "offline":
                handler = lambda route: route.abort()
            else:
                def handler(route):
                    time.sleep(5.2)
                    route.abort()
            page.route(pattern, handler)
            page.goto(worker + "/__synthetic/forced", wait_until="domcontentloaded")
            page.get_by_text("Generation II node could not be verified.", exact=False).wait_for(timeout=10000)
            assert not page.locator("#ax-invite-verified").is_visible()
            assert page.locator("#ax-invite-direct").is_visible()
            assert page.url == worker + "/__synthetic/forced"
            check("Worker marker " + name + " failure remains manual", True)
            page.close()
        reduced.close()

        nojs = browser.new_context(java_script_enabled=False)
        guard(nojs)
        page = nojs.new_page()
        page.goto(worker + "/__synthetic/forced")
        assert page.locator("#ax-invite-direct").is_visible()
        assert not page.locator("#ax-invite-verified").is_visible()
        page.wait_for_timeout(1000)
        assert page.url == worker + "/__synthetic/forced"
        page.locator("#ax-invite-direct").click()
        page.wait_for_url(modern_url + "*")
        check("no-JS direct link without auto-navigation", True)
        nojs.close()

        offline_archive = browser.new_context()
        guard(offline_archive)
        archive_requests = []
        def block_archive(route):
            archive_requests.append(route.request.url)
            route.abort()
        page = offline_archive.new_page()
        page.route(re.compile(r"https://endevor-vik\.github\.io/"), block_archive)
        page.goto(modern_url)
        page.locator('button[data-action="start"]').click()
        page.wait_for_url("**/#01")
        page.locator('button[data-action="transmit"]').click()
        page.wait_for_url("**/#02")
        check("modern works without archive requests", not archive_requests, archive_requests=archive_requests)
        page.goto(pages + "/legacy/")
        assert page.locator("iframe").get_attribute("sandbox") == "allow-scripts allow-modals"
        page.get_by_role("link", name="RETURN TO RECONSTRUCTION").click()
        page.wait_for_url(modern_url + "*")
        page.locator(".chapter-rail li").first.wait_for()
        check("wrapper return survives offline archive", bool(archive_requests), archive_requests=archive_requests)
        offline_archive.close()
        check("no live AXS browser calls", not live_requests, live_requests=live_requests)
        browser.close()

status = "PASS"
try:
    static_checks()
    redirect_and_legacy_checks()
    worker_http_checks()
    if args.skip_browser:
        receipt["browser"] = {"status": "SKIP"}
    else:
        browser_checks()
except Exception as error:
    status = "FAIL"
    receipt["error"] = {"type": type(error).__name__, "message": str(error)}
    raise
finally:
    receipt["status"] = status
    receipt["finished_at"] = datetime.now(timezone.utc).isoformat()
    args.output.parent.mkdir(parents=True, exist_ok=True)
    args.output.write_text(json.dumps(receipt, ensure_ascii=False, indent=2) + "\n")
    print("W2 hosted receipt", status, args.output, flush=True)
