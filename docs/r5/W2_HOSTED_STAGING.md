<!--
AXS_HEADER_META:
  id: AXS.INVITE.R5.W2_HOSTED_STAGING
  title: "AXIOM INVITE Generation II — W2 Hosted Staging"
  status: READY_FOR_PRINCIPAL_REVIEW
  deployment: STAGING
  mode: Hosted QA / Delivery Evidence
  goal: "Record actual Cloudflare preview, full hosted INVITE cycle, isolation and rollback without changing sealed R5 or Legacy"
  scope: External AXIOM_INVITE / ROOT 0561
  lang: ru
  last_updated: 2026-12-03
  editable_by_agents: true
  change_policy: "Evidence and QA harness only; no artistic, production or Legacy changes"
  links:
    delivery: ./DELIVERY_AND_ROLLBACK.md
    rollback_review: ./ORIGIN_ISOLATION_REVIEW.md
    evidence: ./w2-evidence/hosted-gate-final.json
-->
TASK ID: 0561 / AXIOM_INVITE

# W2 HOSTED STAGING — GENERATION II

**VERIFIED PASS_SCOPED / READY FOR AXIOM PRINCIPAL REVIEW.** Не release, не merge, не production publication. W3/W4 HOLD; F01 принадлежит BIF и остаётся RELEASE SECURITY HOLD.

## Рабочий staging

- Generation II: **https://w2-hosted.axiom-invite.pages.dev/reconstruction/**
- Pages deployment: `a61e7011-09a6-4e94-b00c-b3a9bcc467e8`, `preview`, branch `w2-hosted`.
- Worker: `https://axui-invite-staging-0561.sosaldagrad.workers.dev/invite`
- Worker version/deployment: `bd666bc8-a6a2-4fe3-b406-ad7479b3ac52` / `039ca57a-da9a-44c7-bfc8-69415f34c1fa`.
- Visibility: public preview и workers.dev; noindex, без custom domain, Access policy или live AXS upstream.

Worker имеет только synthetic upstream `https://synthetic.invalid` и exact Pages origin allowlist. Temporary upload JWT удалён; active synthetic-only version восстановлена и проверена.

## Artifacts и preservation

- Sealed R5 остаётся `76f86dbf09409858950ec8993aca39fad38e7eaa`, tree `f2c4a197e8a1ad55cfcf6ceb081e095e06c44270`.
- R5 ZIP `fa6c2cf67f664219779acba805c01c4990d5527140045089a96dd47d51a7a558`, manifest `adac9ee9eba5406b7145df10f34dc5d753daa73aa84d70a60d4508da5b808fcb` — unchanged.
- Hosted staging ZIP `69aefeb3999433307481ba5edf64bcf9ab9dc093c5be7106da6b40daffb04ca9`, manifest `4f6df29a8a674ce90bd35f8e193fcee7d724cfdc636f0037014b0ad3054b76cf`.
- Production-variant ZIP, только local artifact, `e5a4c3a56309ad3f06493d9d4b1230370b690ff426182c08a8cba10763c00576`; production не публиковался.
- 2025 rollback ZIP `81a47aa066ee70c01ec328f83662693184bd7c300f9d4d0c7393cb8c41db1e9a`; isolated preview `4b00d787-b764-4251-b768-4378d612d038` прошёл 37/37 и удалён.
- Legacy Git blob/mode 37/37 unchanged. GitHub Pages остаётся `main /`, build `772222666`, commit `779c02b0f31b30b52b31de1b8b5faf72703ab19b`.

Task-owned ZIP/manifest store: `/home/axiom/ENDEAVOR/AXIOM_INVITE-ARTIFACTS/0561-cloudflare-w2-staging/`. Provider config входит в ZIP, но исключён из public serve manifest; `/_headers` и `/_redirects` возвращают 404. Production/staging variants отличаются только одной CORS-origin line в `_headers` и manifest metadata. Owning UI packager обновлён; [4/4 tests и deterministic rebuild](./w2-evidence/packager-reproduction.log) побайтно совпали с final ZIPs.

## Фактический QA

- [Unified hosted gate](./w2-evidence/hosted-gate-final.json): **PASS 78/78**. Включает 74/74 redirects, 37/37 Legacy bodies, bytes/MIME/cache/CSP/CORS, synthetic Worker failure matrix, marker interception, credentials/storage isolation, no-JS/manual и offline archive.
- [Chromium 149](./w2-evidence/qa-r4-chromium.log) и [Firefox 151](./w2-evidence/qa-r4-firefox.log): четыре full flows каждый, 00–08, три endings, RU/EN, desktop/mobile, resume/reset, keyboard/motion, fallback/migration и Legacy 01–08 — PASS.
- [WebKit](./w2-evidence/qa-r4-webkit.log): **BLOCKED / NOT RUN**, отсутствуют OS libraries; `install-deps --dry-run` сообщил 193 packages. Physical devices NOT_RUN.
- [Rollback receipt](./w2-evidence/rollback-receipt.json): Worker placeholder→503→restore, Pages exact redeploy→final 78/78, 2025 preview 37/37→delete, importer/JWT cleanup.
- [Provider after-state](./w2-evidence/provider-state.json): production Worker version/deployment, route и 8 DNS IDs unchanged; production Pages deployments отсутствуют.
- Lane A GitHub hosted staging: **NOT_RUN**, отдельный target не авторизован. Текущие live `/legacy/`, `/legacy/fallback.html`, `/reconstruction/` остаются 404. CF fixture не выдаётся за GitHub publication.

Screenshots: [desktop ending](./w2-evidence/chromium-desktop-08.jpg), [mobile ending](./w2-evidence/chromium-mobile-08.jpg), [Firefox mobile](./w2-evidence/firefox-mobile-02.jpg), [Worker verified CTA](./w2-evidence/chromium-worker-verified.jpg). Все четыре визуально просмотрены.

## Reproduction

После установки Python Playwright и доступного browser engine:

```bash
python scripts/qa-r4.py \
  --hosted-base https://w2-hosted.axiom-invite.pages.dev \
  --engine chromium --screenshots /tmp/0561-w2-chromium

python scripts/qa-w2-hosted.py \
  --pages https://w2-hosted.axiom-invite.pages.dev \
  --worker https://axui-invite-staging-0561.sosaldagrad.workers.dev \
  --redirects /path/to/extracted-staging-site/_redirects \
  --pages-deployment a61e7011-09a6-4e94-b00c-b3a9bcc467e8 \
  --worker-version bd666bc8-a6a2-4fe3-b406-ad7479b3ac52 \
  --engine chromium --output /tmp/0561-w2-hosted.json
```

`--hosted-base` пропускает только local two-prefix parity server; hosted redirect/body parity проверяется вторым gate. Cloudflare `.html` canonicalization и intentionally pinned live Legacy fallback URL учитываются явно, без ослабления marker/navigation assertions.

**STOP AFTER W2 / RETURN TO AXIOM PRINCIPAL REVIEW.** W3 требует отдельного CREATOR admission и policy-compliant F01 disposition.
