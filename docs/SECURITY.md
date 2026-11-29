# Security review — CyberShield

Reviewed against the shipped build: site `1.2`, Android `1.2` (versionCode 3).
This is a static awareness guide, not a service, so the review focuses on
**what runs where**, **what leaves the device**, and **what an attacker could
turn against a visitor**.

## Scope

| Surface | Runs | Network |
|---|---|---|
| Website | Static HTML/CSS/JS served by GitHub Pages | Loads fonts from Google Fonts; nothing else |
| Android app | WebView loading bundled `assets/` over `file://` | None — the APK has no `INTERNET` permission |
| Shared code | `data.js`, `i18n.js`, `i18n-content.js`, `app.js` | No `fetch`, `XMLHttpRequest`, `sendBeacon` or WebSocket |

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
  `default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;
  font-src https://fonts.gstatic.com; img-src 'self' data:; connect-src 'none'; object-src 'none';
  base-uri 'self'; form-action 'none'`
  `connect-src 'none'` is the important one: even if a script were injected, it could not
  exfiltrate anything. `unsafe-inline` is limited to styles (the UI uses inline
  `style` attributes for staggered animation).
- **No dynamic code**: no `eval`, no `new Function`, no inline event handlers. Verified by test.
- **Output encoding**: every value interpolated into `innerHTML` goes through `esc()`.
  User-typed text (message checker, assistant) is never inserted raw.
- **Referrer**: `no-referrer`, so victims are not tracked across the helpline links they click.
- **External links**: `rel="noopener"` on every `target="_blank"`.
- **No third-party JS**: no analytics, no tag managers, no CDN scripts.

### Accepted risk: Google Fonts

The page loads its font stylesheet from `fonts.googleapis.com`, which means Google
sees each visitor's IP. This is the one outbound request and it is documented in the
README rather than hidden. Self-hosting the woff2 files would remove it entirely and
is the recommended next hardening step.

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

1. **Google Fonts** as above.
2. **Sideload distribution**: Play Protect warns on install, and Play policy restricts
   `QUERY_ALL_PACKAGES`; a Play edition would need the scanner split out.
3. **Debug signing**: acceptable for direct distribution, not for a store release.
4. **Heuristic scanner**: false positives are expected (keyboard plugins legitimately have
   no launcher icon); it cannot see root-hidden malware.
5. **Local-only progress**: clearing browser data loses checklists and scores.
6. **Helpline data ages**: numbers and portal paths change; they are marked as-is and
   should be verified on cybercrime.gov.in.

## Re-running this review

```bash
bun tests/check.mjs          # 28 checks: i18n parity, anchors, encoding rules, phases present
```

Manual steps used for the release:

1. Load the site, confirm zero console errors and no CSP violations.
2. Load `file:///android_asset/index.html` inside the APK and confirm the app still renders
   and scripts execute under CSP (CSP applies to `file://` too).
3. Confirm the APK has no `INTERNET` permission: `aapt2 dump permissions android/CyberShield.apk`.
4. Confirm the signature and certificate: `apksigner verify --print-certs`.

## Reporting a problem

Open an issue on the repository, but **do not post exploit details or personal data** in a
public issue — ask for a private channel first.
