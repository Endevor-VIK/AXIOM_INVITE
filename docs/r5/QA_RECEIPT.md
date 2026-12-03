# AXIOM_INVITE · R5 QA receipt

**TASK ID: AXIOM_INVITE · Automation and release-candidate evidence**

The Draft PR pins the verified source commit, tree, ZIP SHA-256 and sidecar hash. Fixtures serve the static build over loopback at both `/AXIOM_INVITE/` and `/invite/`. The modern mount uses the restrictive test CSP from the [Origin Isolation Review](ORIGIN_ISOLATION_REVIEW.md). The runtime passes are execution evidence, with separate independent product acceptance pending.

| Check | Reproducible coverage |
|---|---|
| Runtime engines | Chromium 158.0.8127.0, Firefox 153.0, WebKit 26.5 via Playwright 1.62.0. Firefox uses a narrow desktop viewport for mobile layout because Playwright does not support Firefox mobile emulation. Chromium and WebKit use touch/mobile emulation at 390×844. A 320 px graph/list pass supplements 1440×940 desktop. |
| 00–08, outcomes and locale | Desktop and narrow/mobile in both RU and EN. All three ending branches, alternative decisions, prior chapters, persisted epilogue and journal, reopening and source dossiers. |
| Legacy and prefix | 37/37 source SHA-256, both output placements, 152 HTTP body hashes/sizes across both prefixes including directory-index responses. The opaque frame runs 01–08 with accelerated browser test timers. Direct mode retains its historical Chapter 03 browser alert. |
| R3 and R4 regressions | Autofallback destination and timing, ordered dialogue and persisted journal, R3 migration, graph semantics, eight dossiers, full branching, no storage, keyboard and reduced motion. |
| R5 reset | Native confirm modal, Escape and Cancel preserve the exact previous save. Confirmation clears story, journal, choices and ending. Language, audio and motion preferences and a different application's synthetic storage value remain. A second run starts with a fresh transcript. |
| R5 alternate-node detection | Verified same-host marker, six-second standard disclosure, no automatic navigation, Reduced Motion, invalid marker leaves manual modern link and independent Legacy destination. |
| Release integrity | Approved route and asset allowlist, source and legacy digest validation, private-marker guard in new text payload, no unexpected reconstruction network requests/HTTP errors/JS errors on the tested paths. |
| Scope limits | Local fixtures, desktop/headless emulated mobile, no physical iOS/Android check. Actual delivery headers, cookies, independent archive origin and external AXIOM.EXE integration remain staged delivery gates. |

Reproduce from repository root with Node 24.22.3, Python 3.12.16 and the committed npm lockfile. Install Playwright 1.62.0 and each engine plus its native host dependencies.

```sh
npm ci
npm run check
npm run build
python -m playwright install chromium firefox webkit
python -u scripts/qa-r4.py --engine chromium
python -u scripts/qa-r4.py --engine firefox
python -u scripts/qa-r4.py --engine webkit
```

Set `CHROMIUM_BIN` to an explicit executable only when using a separately packaged Chromium. Firefox and WebKit use the Playwright-installed engines and require their system libraries. To capture new views, pass `--screenshots /path/to/empty/output`. A package build should run separately from the browser fixture.

## Final screenshots

| Chapter | Desktop RU | Mobile EN |
|---|---|---|
| 00 · Startup Gateway | [Open](evidence/desktop-00.jpg) | [Open](evidence/mobile-00.jpg) |
| 01 · INIT_BOOT | [Open](evidence/desktop-01.jpg) | [Open](evidence/mobile-01.jpg) |
| 02 · Transmission Gateway | [Open](evidence/desktop-02.jpg) | [Open](evidence/mobile-02.jpg) |
| 03 · Access Logic | [Open](evidence/desktop-03.jpg) | [Open](evidence/mobile-03.jpg) |
| 04 · Memory Echo | [Open](evidence/desktop-04.jpg) | [Open](evidence/mobile-04.jpg) |
| 05 · Trace Output | [Open](evidence/desktop-05.jpg) | [Open](evidence/mobile-05.jpg) |
| 06 · Core Gateway | [Open](evidence/desktop-06.jpg) | [Open](evidence/mobile-06.jpg) |
| 07 · Core Structure | [Open](evidence/desktop-07.jpg) | [Open](evidence/mobile-07.jpg) |
| 08 · Invite Wrap | [Both](evidence/desktop-08.jpg) · [Voice, EN](evidence/desktop-08-voice.jpg) | [Protocol](evidence/mobile-08.jpg) |
