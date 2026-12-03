# AXIOM_INVITE · Generation II delivery and rollback

**TASK ID: AXIOM_INVITE · R5 release candidate · routing approval pending**

The release ZIP contains the static site tree and the original aliases. The sidecar ties archive SHA-256, file hashes, source commit and tree to one build. The GitHub Pages layout is also a local review layout. Edge delivery requires separately derived staging outputs built from the same sealed bytes using the mapped origins below. Approval, staged verification and publication are distinct checkpoints.

## GitHub Pages plan

1. Confirm the current Pages configuration, published branch or workflow and rollback artifact. Resolve legacy root against the original SHA ledger. Save the baseline headers, route map and release receipt.
2. On approved staging, unpack the reviewed ZIP, verify its digest and original file hashes, then mount at `/AXIOM_INVITE/`. Root and named historical paths continue to serve original bytes. `/AXIOM_INVITE/reconstruction/` opens Generation II, and `/AXIOM_INVITE/legacy/` opens the archive wrapper.
3. Exercise pages, reload with stage hashes, fonts and Cyrillic resources under the actual project prefix. Verify status 200 and hashes for all original files and direct links, including percent-encoded Ω. Check the custom 404 behavior for a nonexistent file. For a future Actions deployment, use an explicitly approved workflow and publish from the verified artifact instead of rebuilding with unpinned tools.
4. Approval gate: public body hashes, actual browser and cache checks, tag/digest match, then publication as a separate operation. Rollback restores the prior artifact and Pages configuration, refreshes the applicable cached URLs, and repeats representative routes plus the full original hash ledger.

Reference: [GitHub Pages custom workflows](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages) · [Sealed release runbook](GITHUB_PAGES_RELEASE.md).

## Cloudflare Edge plan

| Request on the branded origin | Future scoped behavior |
|---|---|
| `/invite`, `/invite/` | Normalize the slash, then forward to the approved modern entry; use temporary redirects during staging. |
| `/invite/reconstruction/**`, `/invite/assets/**`, `/invite/r3-assets/**`, `/invite/r4-assets/**`, `/invite/r5-assets/**`, marker | Serve approved modern static allowlist. Preserve relative paths or redirect to a dedicated reconstruction host if parent-origin trust is unsuitable. |
| `/invite/legacy/`, `/invite/legacy/fallback.html` | Allow the reviewed wrapper and fallback UI. The release variant points both frame and full-screen links to the approved archive origin. |
| `/invite/legacy/2025/**` and every listed historical direct alias including `index.html` | Redirect to the pinned archive origin and corresponding verified file path. Preserve percent-encoding and relevant request suffixes. Serve historical bytes only on that origin. |
| Unknown path or adjacent project | Explicit 404 for unknown paths within this mount. Existing routing for adjacent paths and other software continues independently. |

Use an independent static origin and a scoped route for exactly `/invite` and descendants. Stage against sacrificial origins, inspect route precedence and test neighbors such as `/invite-old`. Preserve application assets in their relative path tree. A path-based Worker route alone does not provide browser origin separation. Cache immutable hashed assets long-term after acceptance, and use short/revalidation policy for markers, HTML and redirects. Save prior configuration and artifact IDs. Rollback restores preceding narrowly scoped Worker version/routing rules and static artifact, then verifies modern and historical requests and unrelated neighboring routes. No Cloudflare, DNS, production, Tunnel or current AXIOM.EXE changes are part of this R5 artifact.

Reference: [Cloudflare Workers static asset routing](https://developers.cloudflare.com/workers/static-assets/routing/).

## AXIOM.EXE detection contract

The included alternate-node page starts discovery on load and fetches `generation-2026.json` on its own host with credentials omitted, bounded timeout, redirects rejected, and an exact generation check. With standard motion settings the primary action is revealed at the six-second checkpoint from page initialization once verified. Reduced Motion reveals it as soon as the marker verifies. The direct link remains visible, including on mismatch or offline failure. The validated CTA points to the pinned modern reconstruction, and activation belongs to the visitor. Historical access is separate.

A later AXIOM.EXE integration should use an HTTPS allowlist for modern nodes, validate the same marker and keep click-only navigation. If verification crosses an origin, stage the appropriate marker CORS response or an approved same-origin verifier. Do not copy saves between origins. Verify this integration on its own reviewed revision before production admission.
