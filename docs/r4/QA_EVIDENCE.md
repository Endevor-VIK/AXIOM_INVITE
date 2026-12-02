# AXIOM_INVITE · R4 QA evidence

**TASK ID: AXIOM_INVITE · Chromium acceptance**

Environment: Node 24.22.3, Vite 8.4.1, Chromium 158.0.8127.0 and Python Playwright 1.62.0. The Draft PR records the final exact HEAD and the rerun receipt for that tree. Desktop 1440×940 and mobile viewport 390×844 exercise the full application. An additional map/list pass exercises 320 CSS px.

| Area | Evidence from the runner |
|---|---|
| Build and Legacy | Typecheck, Vite build, legacy source and both output trees. 37/37 source hashes, 152 HTTP body hashes and sizes across `/AXIOM_INVITE/` and `/invite/`, including four directory entries. |
| Full cycle and outcomes | Three complete 00–08 sessions. RU desktop selects observer/witness/both, EN mobile chooses source/control/protocol, EN desktop proceeds unnamed with the default question and chooses voice. |
| Inputs and persistence | Keyboard activation, skip link, focus on chapter entry, manual motion skip, OS Reduced Motion, an opt-in audio control, storage-disabled playback, chapter revisits, reload after final choice and resume after Legacy. |
| Narration and archive | Boot trace, four AXIOM questions and ordered follow-ups, public BLACK SUN context, typed map/list, two memory copies, optional artifact and three deterministic endings. |
| Network | Zero unplanned external requests, HTTP errors or JavaScript exceptions across the tested reconstruction flows. Archive-only historical references are tracked separately in [R2/R3 parity evidence](../r3/QA_EVIDENCE.md). Explicit source links require a user action. |
| Archive isolation | Sandbox blocks parent DOM inspection. Main 01–08 path works in the iframe with timed behavior accelerated in the test fixture. Direct archive run triggers the original Chapter 03 browser dialog. |
| Delivery scope | Prefix checks run against loopback mounts. Real Firefox/WebKit, physical devices, CSP/cookie checks on staged domains and AXIOM.EXE integration belong to the separate delivery gate. |

## R3 findings regression coverage

| Finding | Tested observation |
|---|---|
| R3-01 · Manual fallback discovery | Starts on page load. CTA hidden before 5 s and appears at the 6 s checkpoint. Reduced Motion displays it immediately. Page stays in place. |
| R3-02 · Fallback destination | CTA enters the reconstruction. A separate link leads to Legacy. |
| R3-03 · Terminal state | Journal IDs and displayed order survive refresh and a Legacy round trip. Unknown raw command text stays outside the saved journal. |
| R3-04 · Dialogue order | A deliberately non-declared question sequence, repeated question and follow-up are displayed in action order. Reopening retains that order. R3 saves migrate with an explicit notice about unavailable original order. |
| R3-05 · Graph classification | Four semantic kinds, four SVG line patterns, map legend and relation labels in card/list mode. |
| R3-06 · Dossier depth | Eight objects have distinct accounts, a separate inquiry, class labels and relation text. Public facts and newly authored material are attributed differently. |

Run from the checkout root after building, with Playwright and Chromium installed:

```sh
npm ci
npm run check
npm run build
CHROMIUM_BIN=/path/to/chromium python -u scripts/qa-r4.py
```

Add `--screenshots /path/to/empty/output` to capture a new browser run. The checked-in montage entries below were captured from the verified tree. Screenshot seeds exercise varied choices rather than fixed static mock-ups.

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
| 08 · Invite Wrap Module | [Both](evidence/desktop-08.jpg) · [Voice, EN](evidence/desktop-08-voice.jpg) | [Protocol](evidence/mobile-08.jpg) |
