# AXIOM_INVITE · GitHub Pages sealed release runbook

**TASK ID: AXIOM_INVITE · delivery-only addition · no release performed**

## Observed baseline

On 2026-12-02 the repository used legacy Pages publishing from `main` at `/`, with HTTPS enforced and public URL `https://endevor-vik.github.io/AXIOM_INVITE/`. The latest observed build was `772222666` at `779c02b0f31b30b52b31de1b8b5faf72703ab19b`. All 37 public historical bodies matched the pinned SHA-256 ledger; a missing path returned 404. The existing cache policy allowed 600 seconds.

The 2025 rollback ZIP is generated with:

```sh
git archive --format=zip \
  --output=AXIOM_INVITE_2025_PAGES_ROLLBACK.zip \
  779c02b0f31b30b52b31de1b8b5faf72703ab19b
sha256sum AXIOM_INVITE_2025_PAGES_ROLLBACK.zip
```

The independently generated W1 copy has SHA-256 `81a47aa066ee70c01ec328f83662693184bd7c300f9d4d0c7393cb8c41db1e9a`.

## Sealed candidate

- R5 source: `76f86dbf09409858950ec8993aca39fad38e7eaa`.
- Tree: `f2c4a197e8a1ad55cfcf6ceb081e095e06c44270`.
- ZIP: `AXIOM_INVITE_GENERATION_II_RC2026.zip`, 88,997,626 bytes, 96 files, SHA-256 `fa6c2cf67f664219779acba805c01c4990d5527140045089a96dd47d51a7a558`.
- Manifest SHA-256: `adac9ee9eba5406b7145df10f34dc5d753daa73aa84d70a60d4508da5b808fcb`.
- Proposed immutable release tag: `generation-ii-2026-r5`, pointing to the exact R5 source commit.

The delivery workflow does not build TypeScript. It downloads the two release assets, verifies both pinned hashes and all 96 file hashes, rejects unsafe paths and symlinks, then publishes only the unpacked static tree.

## Gated release sequence

Every provider, tag, merge and deployment step below requires the corresponding explicit CREATOR admission. None was executed in W0/W1.

1. Recheck the PR, source, artifact hashes, current Pages configuration and rollback copy. Create the immutable tag and release with the ZIP and manifest only after admission.
2. Before merging the source PR, change Pages from legacy branch publishing to GitHub Actions through the approved provider operation. Otherwise merging the development tree into legacy `main` publishing could publish raw source instead of the compiled artifact.
3. Merge the reviewed delivery PR without history rewrite. Confirm the resulting main tree and that `.github/workflows/pages-generation-ii.yml` is present.
4. Manually dispatch **Deploy sealed Generation II Pages artifact** from the reviewed main. The workflow has no push trigger.
5. Verify the actual Pages deployment ID/URL and all 37 historical bodies, `/reconstruction/`, `/legacy/`, `/legacy/fallback.html`, generated assets, encoded Ω, cache behavior and a missing-file 404. Do not declare release from a green workflow alone. Before the first production dispatch, remember that no previous Actions production deployment exists and the production hostname becomes exposed on success; keep the verified 2025 artifact rollback ready. Enable dependent branded Legacy/frame/fallback routes only after these archive URLs return the accepted bytes.

Local verification of the exact workflow input:

```sh
python3 scripts/verify-release-r5.py \
  --archive /path/to/AXIOM_INVITE_GENERATION_II_RC2026.zip \
  --manifest /path/to/AXIOM_INVITE_GENERATION_II_RC2026.manifest.json \
  --out /path/to/empty/site
```

## Rollback

1. Stop further deployment and preserve the failing deployment ID, response evidence and logs without credentials. Keep Pages in GitHub Actions mode while `main` contains the development tree; switching to legacy branch publishing first would create the same raw-source exposure as an uncontrolled merge.
2. Restore the verified 2025 static artifact through an explicitly approved rollback workflow. If the previous build `772222666` has a provider-supported artifact restoration path, use that exact retained artifact; otherwise unpack and publish `AXIOM_INVITE_2025_PAGES_ROLLBACK.zip` after verifying SHA-256 `81a47aa066ee70c01ec328f83662693184bd7c300f9d4d0c7393cb8c41db1e9a`. Do not overwrite the sealed Generation II assets or tag.
3. If the recovery instead uses a Git revert, create and review a new revert commit without history rewrite. Prove that its resulting tree equals `779c02b0f31b30b52b31de1b8b5faf72703ab19b` before any legacy publishing change. Do not infer this from a green workflow.
4. For the first Generation II production deployment there is no previous Actions production deployment to roll back to. The required recovery is the verified 2025 artifact above, followed by removal of dependent branded routes; do not invent a previous deployment ID. The production hostname remains a release-exposure boundary, not a staging preview.
5. Only after the 2025 artifact or reverted tree is live and all 37 original bodies pass may an operator switch back to legacy `main` `/` publishing, if still needed. Verify `/reconstruction/` removal/404, `/legacy/` behavior and caches, then record the rollback deployment/build ID and exact Git ref.

If rollback cannot preserve the public historical route, keep the release gate closed and escalate to CREATOR rather than substituting another artifact.
