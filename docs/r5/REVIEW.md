# AXIOM_INVITE · Release Candidate R5

**TASK ID: AXIOM_INVITE · GENERATION II / 2026 · External project**

CREATOR approved R5 work in [Draft PR #1](https://github.com/Endevor-VIK/AXIOM_INVITE/pull/1). The reviewed R4 parent is `cbf75069106b7bb888aad4e05458987076252601`. This candidate retains the R4 scene structure, locale and local save architecture, the Creator-approved design synthesis and the three endings. It adds a scoped restart confirmation, tighter evidence language, a public Echelon dossier, refined scene treatment, an archive entry and verified discovery in the alternate-node preview.

Art pass: INIT_BOOT frames the historical receiver with a phosphor status strip. TRANSMISSION separates the voice from the receiver display. MEMORY ECHO places the conflicting fields side by side. TRACE OUTPUT adds a public depiction of Echelon at city scale. CORE GATEWAY differentiates the archive and direct channel. CORE STRUCTURE emphasizes the pressure of the final signal. INVITE WRAP isolates the closing line and resets only after express confirmation. Interaction pacing is immediate.

| Review deliverable | Document |
|---|---|
| Browser matrix and all final screens | [QA receipt](QA_RECEIPT.md) |
| Narrative choices and branch structure | [Narrative matrix retained from R4](../r4/NARRATIVE_MATRIX.md) |
| Evidence boundaries and approved resources | [Canon and asset admissibility](CANON_AND_ASSET_ADMISSIBILITY.md) · [Asset reuse manifest](ASSET_REUSE_MANIFEST.csv) |
| Original 2025 parity and archive cadence | [Legacy integrity](LEGACY_INTEGRITY.md) |
| GitHub Pages and Cloudflare preflight, isolation and rollback | [Delivery and rollback](DELIVERY_AND_ROLLBACK.md) · [Origin Isolation Review](ORIGIN_ISOLATION_REVIEW.md) |

## Reproduce the RC

Use a clean checkout of the exact PR HEAD, Node 24.22.3, the committed lock file and Python 3.12.16. Vite builds the site once. The packager verifies the allowed paths, source-derived assets and both copies of the original, then creates a deterministic ZIP and an immutable JSON sidecar containing source commit, tree, ZIP hash and path-by-path checksums. The ZIP is the static site root. Its files are mounted at the intended path by the delivery layer. Do not copy the QA or review directories into the publish tree.

```sh
npm ci
npm run check
npm run build
python scripts/release-r5.py --out /path/to/empty/output
```

Open `/reconstruction/` after serving the root over HTTP. Old entrypoints retain historical behavior. Verify both SHA-256 values against the exact-head receipt in the Draft PR before staging. **STOP AFTER RELEASE CANDIDATE.** Release remains separately gated by CREATOR approval and live delivery verification.
