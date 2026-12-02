# AXIOM_INVITE · R4 review

**TASK ID: AXIOM_INVITE · External project · Full Narrative Reconstruction**

CREATOR admission covers R4 implementation and the existing [Draft PR #1](https://github.com/Endevor-VIK/AXIOM_INVITE/pull/1). Reviewed R3 parent is `a891abf11edc3843fb860619d4ccc0b0a79d4dad`. R4 preserves the original 2025 files and the R2/R3 reconstruction visual system. The pass through the archive is a fictional local session. Authored endings affect the saved representation of its evidence.

## Open the reconstruction

```sh
npm ci
npm run check
npm run build
npm run preview
```

Open `/reconstruction/` at the local preview URL. The original opens at `/` or inside `/legacy/`. The auto-discovery fallback demonstration is `/legacy/fallback.html`. The app uses locally packaged assets. The two supported path prefixes are verified by the browser runner.

| Deliverable | Review entry |
|---|---|
| Story, choices and three endings | [Narrative matrix](NARRATIVE_MATRIX.md) |
| Files, sources and rights provenance | [Asset Reuse Manifest](ASSET_REUSE_MANIFEST.csv) |
| Browser results, six regressions and screenshots | [QA evidence](QA_EVIDENCE.md) |
| Historical asset integrity | [Legacy SHA-256 ledger](../r3/LEGACY_SHA256.tsv) |
| Browser origin, delivery risks and staging gates | [Origin Isolation Review](ORIGIN_ISOLATION_REVIEW.md) |
| Historical baseline and previous review | [R3 review](../r3/REVIEW.md) |

**STOP AFTER FULL NARRATIVE IMPLEMENTATION.** Release admission, staging and deployment are separate from this Draft PR.
