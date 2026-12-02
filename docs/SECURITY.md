# Security review — CyberShield

Reviewed against the shipped build: website and Android `1.6` (versionCode 7).
This is a static awareness guide, not a service, so the review focuses on
**what runs where**, **what leaves the device**, and **what an attacker could
turn against a visitor**.

## Scope

| Surface | Runs | Network |
|---|---|---|
| Website | Static HTML/CSS/JS served by GitHub Pages | None — fonts are vendored, all requests are same-origin |
| Android app | WebView loading bundled `assets/` over `file://` | None — the APK has no `INTERNET` permission |
| Shared code | `data.js`, `i18n.js`, `i18n-content.js`, `app.js` | No `fetch`, `XMLHttpRequest`, `sendBeacon` or WebSocket |
| Service worker | `sw.js` precaches one immutable, build-named cache; navigations and assets both come from it; a new build waits for the reload prompt | Same-origin only; it never caches a cross-origin response, and it never mixes two builds |
| QR code | `qr.js` computes the symbol in the page and returns inline SVG | None — no QR image service, no canvas export, no request of any kind |

## What is stored, and where

Everything is `localStorage` on the visitor's own device. There is no account,
no cookie, no server, and no analytics.

| Key | Contents |
|---|---|
| `cs_lang` | `"en"` or `"hi"` |
| `cs_saved` | ids of bookmarked crimes |
| `cs_checklist` | ids of ticked safety habits |
| `cs_quiz_best` | best quiz score |
| `cs_paths` | ids of completed learning steps |
| `cs_last_scan`, `cs_scans` | timestamp and count of phone scans (Android only) |
| `cs_gh` | golden-hour clock start, per-step timestamps and any reference numbers typed |

No personal data is collected. Clearing site data removes all of it.

The golden-hour record is deliberately local: timestamps come from the device clock, so they
are only as reliable as that clock, and nothing is signed or uploaded. It is evidence of
*sequence and promptness*, not a certified record.

## Browser hardening

- **Content-Security-Policy** (meta, `index.html`):
  `default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; font-src 'self';
  img-src 'self' data:; connect-src 'none'; object-src 'none'; base-uri 'self';
  form-action 'none'`
  No host is whitelisted: every request the page can make is same-origin.
  `connect-src 'none'` is the important one: even if a script were injected, it could not
  exfiltrate anything. `unsafe-inline` is limited to styles (the UI uses inline
  `style` attributes for staggered animation).
- **No dynamic code**: no `eval`, no `new Function`, no inline event handlers. Verified by test.
- **Output encoding**: every value interpolated into `innerHTML` goes through `esc()`.
  User-typed text (message checker, assistant) is never inserted raw.
- **Referrer**: `no-referrer`, so victims are not tracked across the helpline links they click.
- **External links**: `rel="noopener"` on every `target="_blank"`.
- **No third-party JS**: no analytics, no tag managers, no CDN scripts.

### Fonts are self-hosted (previous accepted risk, now closed)

The three typefaces used to load from `fonts.googleapis.com` / `fonts.gstatic.com`,
which meant Google saw every visitor's IP on each visit. They are now vendored:
`fonts.css` contains the same 41 `@font-face` blocks with the same files, weights and
unicode-ranges, rewritten to point at [`../fonts/`](../fonts). Re-run
[`tools/fetch-fonts.mjs`](../tools/fetch-fonts.mjs) to refresh them.

Verified: a page load issues only same-origin requests, and the Devanagari subset loads
from `fonts/` under `font-src 'self'`. The Android app packages the same files flat and
reaches them under `file://` (confirmed in the WebView with `document.fonts.check`).

## Assistant

The assistant is **local keyword retrieval over this site's own content**. There is no
model, no API key and no request; `connect-src 'none'` makes that structural rather than
a promise. Answers are looked up by scoring keyword hits in the question, and rendered
through `esc()`, so a question cannot inject markup. It cannot be prompt-injected because
there is no prompt.

## Android app

- **Permissions**: `QUERY_ALL_PACKAGES` only. No `INTERNET`, no storage permission
  (writes go through MediaStore), no location, no contacts.
- **WebView**: JavaScript enabled for the bundled app only; external links are handed to
  the system browser; navigation stays inside `file:///android_asset/`; back button
  handled explicitly.
- **JS bridge** (`AndroidScan`): `scan`, `saveFile`, `uninstall`, `appInfo`, `openSettings`.
  - `scan` returns installed-package metadata only — no file contents, no messages.
  - `saveFile` writes base64 to Downloads through MediaStore (`29+`), with the caller-supplied
    name sanitised.
  - `uninstall` / `appInfo` / `openSettings` only launch system intents for a package name
    the user tapped; they cannot silently act.
- **No background work**: no services, no receivers, no scheduled jobs.
- **Signing**: a locally generated debug key. The keystore is not committed; see
  [`../android/SIGNING.md`](../android/SIGNING.md). Builds signed with a different key
  cannot update an existing install.

## Known gaps

1. **Sideload distribution**: Play Protect warns on install, and Play policy restricts
   `QUERY_ALL_PACKAGES`; a Play edition would need the scanner split out.
2. **Debug signing**: acceptable for direct distribution, not for a store release.
3. **Heuristic scanner**: false positives are expected (keyboard plugins legitimately have
   no launcher icon); it cannot see root-hidden malware.
4. **Local-only progress**: clearing browser data loses checklists and scores.
5. **Helpline data ages**: numbers and portal paths change; they are marked as-is and
   should be verified on cybercrime.gov.in.

## Re-running this review

```bash
bun tests/check.mjs          # 51 checks: i18n parity, anchors, encoding rules, phases, vendored fonts, CSP, rights
```

Manual steps used for the release:

1. Load the site, confirm zero console errors and no CSP violations, and that every
   request in the network panel is same-origin (no `fonts.googleapis.com`/`gstatic`).
2. Load `file:///android_asset/index.html` inside the APK and confirm the app still renders
   and scripts execute under CSP (CSP applies to `file://` too).
3. Turn the local server off and reload the installed PWA: it must still render from the
   service-worker cache (13 sections, fonts included), then restart the server.
4. Confirm the APK has no `INTERNET` permission: `aapt2 dump permissions android/CyberShield.apk`.
5. Confirm the signature and certificate: `apksigner verify --print-certs`.

## Reporting a problem

Open an issue on the repository, but **do not post exploit details or personal data** in a
public issue — ask for a private channel first.
