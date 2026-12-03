# AXIOM_INVITE · R3 QA evidence

Environment: Node 24.22.3, Vite 8.4.1, Chromium 158.0.8127.0 / Python Playwright 1.62.0. Deployment path behavior exercised using the same build at two local prefixes.

| Check | Evidence |
|---|---|
| TypeScript and build | `npm run check` and `npm run build` completed. Vite uses relative base. Source and both output trees match the Legacy manifest. |
| Build dependencies | `npm audit` reported zero advisories at test time after upgrading Vite. |
| Original integrity | All 37 Git-tracked 2025 files verified against size and SHA-256. 148 HTTP response bodies across `/AXIOM_INVITE/` and `/invite/`, their historical direct files and `legacy/2025/` mirrors match. Four additional directory-index responses also match. |
| Story and action feedback | 00→01→02, keyboard entry and focus, four answers, follow-up, boot transcript, narrative terminal, signal state and eight-part chapter HUD. |
| Prototypes | Memory A/B compare → preserved disagreement → archive artifact, Graph list and map with object selection and dossier updates. |
| Adaptation | Desktop 1440×940, emulated mobile 390×844, graph map/list width at 320 CSS px, RU/EN continuity, manual skip, OS Reduced Motion and in-memory fallback with blocked storage. |
| Legacy wrapper | Original in iframe, return to checkpoint with selected answer, RU/EN and archive state. The original 01→08 iframe test accelerates only timer calls in the browser fixture. R2 confirmed baseline timings in an independent original-only run. |
| Fallback | Main button hidden at 4.999 s, visible at the scripted 6 s checkpoint, current page stays in place. Reduced Motion makes it available at entry. Explicit activation navigates. |
| Network | Both reconstruction runs yielded zero external requests, HTTP errors or JavaScript exceptions along exercised paths. Historical Google Fonts dependencies remain part of original files. |

Reproduce the browser checks from the repository root with `CHROMIUM_BIN=/path/to/chromium python docs/r3/evidence/browser_qa.py` after building, with Playwright available. This script writes viewport screenshots. Published Cloudflare and new GitHub Pages routes, Firefox, WebKit and physical-device tests are reserved for later delivery review.

| Desktop | Mobile |
|---|---|
| [Gateway](evidence/gateway-desktop.jpg) | [Gateway](evidence/gateway-mobile.jpg) |
| [INIT_BOOT](evidence/boot-desktop.jpg) | [Dialogue](evidence/dialogue-mobile.jpg) |
| [Dialogue](evidence/dialogue-desktop.jpg) | [Memory Reconstruction](evidence/memory-mobile.jpg) |
| [Graph Explorer](evidence/graph-desktop.jpg) | |
