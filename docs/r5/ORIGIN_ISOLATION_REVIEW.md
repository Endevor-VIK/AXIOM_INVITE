# AXIOM_INVITE · R5 origin isolation

**TASK ID: AXIOM_INVITE · Scoped local evidence · release gate unresolved**

The candidate preserves the sandboxed archive wrapper and passes the automated modern UI and fallback paths with a local restrictive CSP. Graph labels now obtain positions through CSS selectors, so the modern profile requires no inline-style exemption. The original 2025 sources are still served byte-identical in the Pages/loopback layout. The edge route must split the archive before a branded-origin release.

| Boundary | Required deployment behavior |
|---|---|
| App host | Treat the modern runtime as trusted on the entire browser origin. If hosting on a privileged origin would grant cross-path access, publish the app on an independently approved host and use the branded route as an entry redirect. |
| Direct historical URLs | Map every source path from the ledger to the pinned archive origin. Include encoded Unicode paths, old live aliases and `legacy/2025/**`. The app origin never responds to a mapped historical URL with an executable original document. |
| Frame and fullscreen | Use the same registered archive origin for pinned iframe and full-page navigation. Keep `allow-scripts allow-modals`, omit `allow-same-origin`, and retain `no-referrer` and `noopener`. Historical browser dialogs remain available in the full-page mode when suppressed inside an opaque frame. |
| Cookies | Path and iframe sandbox are insufficient to keep cookies off the archive. Prefer independent registrable domains and host-only privileged cookies. Inspect `Cookie` and `Set-Cookie` on staged frame, redirect and direct requests using synthetic credentials. Verify no archive cookies are needed. |
| Browser storage | A single origin shares browser storage across paths. Preserve local settings and narrative state at the modern origin. Separate deployments use separate storage keys/contexts, and the archive sends no messages or data to the app. |
| CSP | Modern fixture: `default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self'; font-src 'self'; connect-src 'self'; frame-src 'self'; form-action 'self'; base-uri 'none'; object-src 'none'`. Production must replace same-origin frame allowance with the exact approved archive origin, and set framing policy for modern pages. Archive frame policy allows only the reviewed modern hosts. Historical inline scripts run there under a tested hash allowlist or a reviewed host-specific policy. Test optional historical Google Fonts restrictions and document visual effects. |

R4's synthetic origin fixture observed path-shared localStorage, an opaque sandboxed frame, and arrival of a host-only cookie on a same-host framed request. R5 exercised modern behavior under the CSP above and verified the historical route plus browser dialog separately. Live header/cookie validation and the isolated-origin frame/direct proof are separate staged admission gates. Check the deployed routes rather than relying on this plan as evidence, and leave the archive origin unprivileged.

References: [MDN same-origin policy](https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Same-origin_policy) · [MDN iframe sandbox](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/iframe#sandbox) · [MDN CSP sandbox](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/sandbox).
