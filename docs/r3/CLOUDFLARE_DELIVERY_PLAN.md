# AXIOM_INVITE · Delivery plan

**R3 · Proposal · GitHub Pages совместимость проверяется локальным префиксом.**

Один статический artifact. GitHub Pages продолжает владеть историческим `/AXIOM_INVITE/`. В будущей отдельной публикации реконструкция открывается по `/AXIOM_INVITE/reconstruction/`. Relative Vite base проверяется также под `/invite/`. Cloudflare может хранить самостоятельную копию того же artifact и отдавать её из scoped path, используя независимый static origin. В будущей конфигурации явный `GET /invite/` отправит 302 на `/invite/reconstruction/`. Алиасы корня оригинала сохраняются на GitHub Pages. У Cloudflare оригинал доступен по `/invite/legacy/2025/`; `/invite/index.html` можно оставить отдельным точным алиасом.

1. После отдельного допуска собрать из immutable commit, зафиксировать SHA-256 artifact и проверить отсутствие секретов. Поднять изолированный static origin, не связанный с Tunnel или runtime AXS.
2. На staging проверить scoped routing `/invite` → `/invite/`, затем `/invite/` → `/invite/reconstruction/`. Сохранять `/invite/legacy/` и относительные Referer-free запросы под этим префиксом. Все прочие запросы обслуживаются прежними маршрутами. Не подменять unknown path ошибкой SPA fallback, использовать 404.
3. Только по отдельному согласованию владельца зоны выбрать Cloudflare route, покрывающий сам сегмент и его подпути без захвата `/invite-old`. Проверить конфликт существующих routes, redirects, cache policy и изоляцию origin. Содержимое хранится на отдельном static origin, адрес в директории существующего хоста обеспечивается маршрутизацией по пути.
4. Проверить обе площадки, включая 37 HTTP-хешей в исторических пространствах, Chrome/Firefox/Safari, кликабельность прямых ссылок и работу при недоступном feeder AXS. Rollback — восстановить прежнее узкое правило для `/invite` и вернуть принятый artifact. Исключить cross-origin синхронизацию сейвов. Каждый хост имеет свой localStorage.

## AXIOM.EXE FALLBACK PROTOCOL

- Прямые адреса в recovery screen: GitHub Pages `https://endevor-vik.github.io/AXIOM_INVITE/` как доступный текущий архив и, после подтверждённой публикации, `https://axiomgates.com/invite/` как дополнительная точка. Ссылка отображается даже при недоступности автоматического обнаружения.
- Отдельная согласованная интеграция может использовать короткий pinned allowlist узлов, HTTPS, ограниченный health probe на публичный статический marker, timeout и проверку схемы статуса. Для cross-origin probe подтвердить CORS или одобренный same-origin check. При CORS/timeout сохраняется ручная ссылка, статус помечается «Не проверено». Домены и пути задаются конфигурацией, без принятия произвольного URL из ответа.
- От старта поиска до дополнительной CTA **5–7 секунд**, baseline в прототипе 6 с. Переход инициирует только пользователь. При Reduced Motion CTA видима сразу, получение статуса может обновить подпись. Прямой URL всегда доступен.
- `legacy/fallback.html` — работающая локальная демонстрация протокола с заранее упакованным результатом. Она имитирует обнаружение, явно маркирует это и не вызывает реальные production endpoints.

Справки: [Vite / GitHub Pages](https://vite.dev/guide/static-deploy.html#github-pages) · [Cloudflare Worker routes](https://developers.cloudflare.com/workers/configuration/routing/routes/) · [Pages redirects](https://developers.cloudflare.com/pages/configuration/redirects/).

Изменения Cloudflare, AXIOM.EXE, DNS, production и Tunnel находятся вне R3.
