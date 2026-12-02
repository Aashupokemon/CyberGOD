<div align="center">

# 🛡️ CyberGOD

### Know the scam. Beat the scam.

<a href="https://aashupokemon.github.io/CyberGOD/"><img src="https://img.shields.io/badge/LIVE-SITE-00ffaa?style=for-the-badge" alt="Live site"/></a>
<img src="https://img.shields.io/badge/LANGUAGES-ENGLISH%20%2B%20हिंदी-1d4ed8?style=for-the-badge" alt="English and Hindi"/>
<img src="https://img.shields.io/badge/ANDROID-APK%20·%207.0%2B-3ddc84?style=for-the-badge" alt="Android APK"/>
<img src="https://img.shields.io/badge/TRACKING-NONE-0f172a?style=for-the-badge" alt="No tracking"/>

**A free cyber-awareness site and Android app for spotting scams — and knowing exactly what to do in the first hour after money is stolen.**

### 👉 [aashupokemon.github.io/CyberGOD](https://aashupokemon.github.io/CyberGOD/)

</div>

---

## What this is

CyberGOD is a working, no-login awareness tool built around Indian fraud patterns: UPI collect requests, fake KYC links, "digital arrest" calls, task-based job scams, loan-app extortion, sextortion, phishing and SIM swaps.

Everything runs in the browser or on the phone. There is no account, no backend, no cookie and no analytics. Progress lives in `localStorage` and nowhere else.

Two ways to use it:

| | |
|---|---|
| **Website** | [aashupokemon.github.io/CyberGOD](https://aashupokemon.github.io/CyberGOD/) — any browser, English or हिंदी |
| **Android app** | [`android/CyberShield.apk`](android/CyberShield.apk) — the same guide offline, plus the on-device phone scan |

---

## What is actually shipped

### ⏱️ Act-now clock

Start a 60-minute countdown and mark each step as you actually do it — call 1930, tell the bank, file on the portal, send the written complaint. Every mark gets a local 24-hour timestamp and its offset from the start, the clock survives a reload, and the whole record can be copied or downloaded as a text file to paste into a complaint or email. Steps taken after the hour still record, with their real elapsed time.

### ⚖️ Your rights

The written escalation most people never reach. Zero-liability conditions from RBI's unauthorised-transaction circular — report within **3 working days**, the bank shadow-credits within **10**, and the burden of proof sits on the bank — plus the capped-liability table if you report later (₹5,000 / ₹10,000 / ₹25,000 by account type) and the exception nobody mentions: sharing an OTP or installing a remote-access app is treated as your negligence. Then the ladder in order: bank fraud line → grievance redressal and the Principal Nodal Officer → RBI Ombudsman (after 30 days of silence or an unsatisfactory reply, and within 90 days) → Appellate Authority (30 days after an award). Cited to the 2017 circular and the RB-IOS 2026 scheme, and labelled as general information, not legal advice.

### 📲 Installable PWA, with a share target

The site is a real app without a store: a web manifest, maskable icons and a service worker that precaches the shell, the three font families and the icons, so it opens and works with no connection at all. Add it to the Android home screen from Chrome and it launches standalone. **Share target:** share a suspicious SMS straight from Messages (or any app) and the message checker opens pre-filled with the text and the link, already scored — the fastest path from "what is this?" to an answer. Over `file://` (the APK) the service worker is skipped automatically.

**Install from the page, not from a menu.** The install card uses `beforeinstallprompt`, so a button opens the browser's own install dialog instead of leaving people to find the ⋮ menu. It has explicit states — installable, installed (also detected via `display-mode: standalone`), cancelled (with the menu path), and unsupported — and on iPhone/iPad, where no prompt exists, it shows the three Safari steps. All of it bilingual; the card never shows a button that cannot work.

**One cache per build.** The worker names its cache after a `BUILD` constant and never writes to it again, and a page is always served its own build's shell — so a returning visitor can't get new HTML running on last build's JavaScript. A deploy arrives as a *waiting* worker instead, and the page shows a small **"A new version is ready — Reload"** bar; tapping it lets the new worker take over and reloads. If the visitor ignores it, they stay on the version they already have, which keeps working offline. **Bump `BUILD` in `sw.js` on every deploy** — it is the only version the cache has.

### 🔗 Share the address, with a code that opens it

Getting the guide onto a phone is usually the hard part — nobody types a URL at a bank counter. The share section now shows the address with a **copy link** button and a **QR code generated in the page itself** by `qr.js` (byte mode, error-correction level M, versions 1–10), rendered as inline SVG. No image is downloaded, no QR service is called, so the CSP stays closed to this origin. In the APK, where the page is `file://`, the code encodes the public site address instead of a file path.

### 🔗 Link previews wherever it is forwarded

A forwarded link used to arrive as a bare URL. The head now carries a canonical URL, Open Graph and Twitter-card tags, and a 1200×630 `og-image.png` — so WhatsApp, Telegram, X and Slack show a titled card with the headline, the bilingual promise and the 1930 chip. The image is a real build artefact with a committed source ([`tools/og-card.html`](tools/og-card.html)) and one command to rebuild it — `bash tools/make-og.sh` serves the card, renders it in headless Chromium at exactly 1200×630, and fails loudly instead of leaving a stale image behind (the bare screenshot command exits 0 and writes nothing). Nothing in the page layout changed to produce it, and the tags are plain meta — no script, no network, CSP untouched. Twitter reuses the Open Graph title, description and image, so only `twitter:card` and the image alt are X-specific, and the `<meta name="description">` is the same string as `og:description` — one string, under 160 characters, so the two cannot drift.

### 🚨 The first hour, one tap from anywhere

The three things that decide a fraud are call **1930**, call the bank to freeze the card, and file on **cybercrime.gov.in**. They live in the golden-hour section — two sections down, which is no use to someone whose phone is ringing. A fixed button now opens a sheet with those three actions from any scroll position, in the current language: a dial link, a copyable script to read to the bank, and the portal link. It behaves like a real modal — focus moves in and stays inside, Escape and the backdrop close it, and the button that opened it gets focus back — and it steps out of the way of the service-worker reload prompt on narrow screens.

### 🚨 Emergency help flows
Eight "what happened?" scenarios — money debited, OTP shared, KYC/account blocked, job or task scam, investment scam, loan-app blackmail, sextortion, account hacked. Each gives the order to act in, what to keep ready as evidence, and a **ready-to-send complaint draft** you can copy or download.

### ⏱️ The golden hour
The 0–10 min / 10–30 min / 24–72 hour sequence after a fraud: call **1930**, tell the bank to freeze, file on **cybercrime.gov.in**, then follow up in writing. Helpline strip with 1930, 112, 1091 and the portal.

### 📚 Scam library
13 scams, each with how the play goes, the red flags, and what to do. Search, filter, and star the ones you want to remember. The list is deliberately the scams that cause most reported losses, not an exhaustive encyclopedia.

### 🎯 Scam quiz
10 real-world messages — an SMS, a WhatsApp forward, a voice note — one decision each, with the reason explained and a "tell" to remember. Streak, score and a shareable rank at the end.

### 🔎 Message checker
Paste a suspicious SMS, WhatsApp message or email and it highlights 14 classes of red flags (urgency, OTP requests, lookalike domains, UPI collect language, remote-access apps, and more) with a risk dial. Runs entirely in the browser.

### ✅ Safety toolkit
A 12-habit checklist with saved progress and a downloadable plan, plus three rules worth keeping on the fridge.

### 🖼️ Awareness cards
Six tips rendered to a 1080×1350 PNG on a canvas — download and send to the family group chat where scams actually spread.

### 📱 Phone scan (Android app only)
The app enumerates installed packages and flags the conditions fraud depends on:

- **Hidden apps** — launcher icon disabled, or no launcher icon at all
- **Sideloaded apps** — installed outside a known store, when paired with other risk signals
- **Bank/wallet impersonation** — a familiar app name with an unofficial installer
- **Special access** — accessibility services, device admin, notification listeners
- **Dangerous permissions** — SMS read/receive/send, contacts, draw-over-other-apps, install-packages
- Debuggable builds, which are unusual on a real phone

Each finding links to **Uninstall**, **App info** and the relevant settings screen. Results are scored 0–100, ranked, and shown in English or Hindi.

> **This is a visibility and permission audit, not an antivirus.** It cannot read other apps' code or data, cannot see malware that hides from the package list, and does not scan files or links. False positives are normal — keyboard plugins and watch companions legitimately have no launcher icon.

A browser cannot enumerate installed apps, so on the website the scan section explains the limits and gives a five-step manual audit instead.

---

### 🧭 Crime categories

Six families — UPI & payments, banking & cards, impersonation, jobs & investments, social & harassment, devices & accounts — each with what it covers and one line of prevention. Tapping a category filters the library; there are 16 crimes in total.

### 🔐 Password lab

A made-up password is scored by estimated entropy and guessing time, with dictionary words, repeats and digit-only strings forced down to "very weak" instead of being flattered by length. Includes a 20-character generator, a four-word passphrase generator, copy, and the three rules that matter most plus 2FA guidance.

### 🎓 Learning paths and dashboard

Four guided paths (first hour, everyday, families, work & money) with 16 steps that link into the section that teaches them and remember what is done. The dashboard counts checklist progress, best quiz score, bookmarks, phone scans and completed steps from this browser only, and suggests the next useful thing to do.

### 🧰 Incident response kit

Three downloadable files generated in-page: a first-hour card, an evidence checklist, and a written bank complaint template that cites RBI's limited-liability framework and the RBI Ombudsman step.

### 💬 Offline assistant

Describe what happened in your own words and keyword matching over this guide's own content returns the relevant answer plus a link to the section. It runs entirely on the device — no model, no API key, no request; the CSP's `connect-src 'none'` makes that structural rather than a promise.

### 🤝 Community contributions

Pre-filled GitHub issue links for reporting a scam pattern or correcting content, with a reminder that issues are public and must not contain personal details.

## The Android app

| | |
|---|---|
| Package | `com.cybershield.app` · version 1.12 (versionCode 13) |
| Download | [`android/CyberShield.apk`](android/CyberShield.apk) (480 KB) |
| Requires | Android 7.0+ (API 24), targetSdk 35 |
| Permissions | `QUERY_ALL_PACKAGES` only — **no `INTERNET` permission**, so the app cannot upload anything |
| SHA-256 | `10dbeb4320bb7d2e5daf56247a15d06a3f6e0029f4135ebf6e1e90e78c7c2256` |

**Install:** copy the APK to the phone (or open it from the site's "Get the Android app" section), allow *install unknown apps* for your browser or file manager, then install and open. It is self-signed, so Play Protect shows a warning — expected. It is not on the Play Store.

The app is a WebView shell that bundles the whole site into `assets/` and loads it from `file:///android_asset/index.html`, so it works with no network at all. File saves (awareness card, safety plan) go through MediaStore into **Downloads** on Android 10+.

Because the APK bundles the site assets, rebuilding it is how a site change reaches the app.

`QUERY_ALL_PACKAGES` is a restricted permission for Play distribution; this build is for direct sideloading or a store that permits it.

---

## Testing

```bash
bun tests/check.mjs
```

90 dependency-free checks: English/Hindi key parity (572 keys each), every `data-i18n` key used in the HTML, complete translations for all 16 crimes, 16 quiz questions, 6 categories, 4 paths and 17 assistant answers, in-page anchors, the no-`eval` / no-inline-handler rules, the presence of each phase's UI, the golden-hour clock, self-hosted fonts with a self-only CSP, the rights ladder including its liability figures and disclaimer, the PWA pieces (installable manifest, PNG icons, precache list, offline navigation fallback, https-only registration, share-target wiring), and the share link + QR (finder patterns, dark module, quiet zone, deterministic output, no network reference in the SVG, capacity limit), the update prompt, the install card's prompt capture and states, and and the link preview (canonical/og:url agreement, one description string under 160 characters, no duplicated Twitter tags, an absolute og:image, the real 1200×630 PNG, the head origin matching `app.js`, and a `noindex` card source), and the emergency panel (fixed button and sheet, the 1930 dial link, the portal link with `rel=noopener`, the copyable freeze script, both languages, and the Escape/focus-trap wiring).

## Run it locally

```bash
bun serve.ts            # http://127.0.0.1:4321
```

No build step, no dependencies, no framework. The site is static files served as-is: `index.html`, `styles.css`, `fonts.css` + `fonts/`, `data.js`, `i18n.js`, `i18n-content.js`, `app.js`, `qr.js`, and for the PWA `manifest.json`, `sw.js` and three icons. Service workers need http(s) — the local server qualifies, `file://` does not, which is why the APK skips registration.

> If `PORT` is set in your environment it wins — use `PORT=4321 bun serve.ts`.

## Build the APK

```bash
bash android/build.sh
```

Requires a JDK and Android SDK build-tools 35 + platform 35 (paths are at the top of the script; `JAVA_HOME` is exported there because `d8` and `apksigner` need it). The pipeline is deliberately Gradle-free: `javac` → `d8` → `aapt2` → `jar` → `zipalign` → `apksigner`, output at `android/CyberShield.apk`.

Assets must stay **flat** under `assets/`. A `res/` folder or nested paths break the `file:///android_asset/` load on Windows-built APKs.

### Version

`android/version.properties` is the only place a version is written:

```properties
versionCode=2
versionName=1.1
```

`build.sh` validates that `versionCode` is a positive integer, passes both values to `aapt2`, and prints them alongside the APK's SHA-256. `AndroidManifest.xml` deliberately carries no version attributes, so the two can never drift apart.

**Bump `versionCode` for every build you hand to anyone.** Android rejects an update whose versionCode is not higher than the installed one (`INSTALL_FAILED_UPDATE_INCOMPATIBLE`). `versionName` is cosmetic — rebuilds can share one.

### Signing

The APK is signed with a debug key. `build.sh` creates `android/debug.keystore` when it is missing, using fixed parameters (alias `androiddebugkey`, password `android`, 10,000-day validity, `CN=Android Debug`), so a fresh clone builds with no secrets at all.

The keystore is **not** committed, on purpose: publishing it would let anyone sign an update that Android accepts as yours. A regenerated key is also a new signing identity — Android matches package name + certificate — so an APK built on a different machine will not install over one built here. Back up `android/debug.keystore` if you distribute builds, and pass your own key when you need a real release:

```bash
KEYSTORE=/secure/release.keystore KS_ALIAS=cybershield KS_PASS='…' bash android/build.sh
```

Fingerprints, regeneration steps and the update rules are in [`android/SIGNING.md`](android/SIGNING.md).

---

## How it is put together

```text
index.html      sections, nav, dialog, footer
styles.css      design tokens, layout, Hindi typography, animations
data.js         all English content: scenarios, scams, quiz, rules, checklist, tips
i18n.js         Hindi overlay keyed by the same ids + UI string dictionary
                i18n-content.js  strings + Hindi overlays for categories, password lab,
                                 paths, dashboard, kit, assistant and community
app.js          rendering, storage, quiz logic, canvas cards, checker, scan, lab, paths, assistant
qr.js           in-page QR encoder (byte mode, level M, versions 1–10) that draws inline SVG
fonts/          vendored woff2 files: Plus Jakarta Sans, Space Grotesk, Noto Sans Devanagari
fonts.css       generated @font-face rules pointing into fonts/ — no Google Fonts at runtime
tools/          fetch-fonts.mjs (re-vendors fonts) · make-icons.mjs (generates the PNG icons)
                og-card.html (1200×630 source) · make-og.sh (renders + validates og-image.png)
manifest.json   PWA manifest: standalone display, maskable icons, GET share target
sw.js           service worker: one cache per BUILD, shell from that cache, waiting worker + reload prompt
icon-*.png      192/512 app icons and a maskable 512, generated by tools/make-icons.mjs
og-image.png    1200×630 link-preview card, rendered from tools/og-card.html
serve.ts        40-line Bun static server for local use
tests/          bun tests/check.mjs — content and translation checks
docs/           SECURITY.md — security review and known gaps
android/        manifest, MainActivity, Scanner, ScannerBridge, icon, build script, APK
                version.properties (single version source), SIGNING.md
```

**Translations are a merge layer, not a rewrite.** English lives in `data.js`; `i18n.js` overlays Hindi by id and supplies UI strings. A missing key silently falls back to English, so a partial translation never breaks a screen. The language switch persists in `localStorage` and re-renders in place, keeping quiz, checklist and bookmark state.

No cookies, no analytics, no third-party scripts, and **no third-party requests at all** — the three typefaces are vendored into [`fonts/`](fonts) and served by the site itself, so loading the page contacts only its own origin. A Content-Security-Policy allows same-origin scripts, styles, fonts and images, and blocks every outbound connection (`connect-src 'none'`), so "nothing leaves the device" is enforced by the browser rather than promised in copy. The security review with its known gaps is in [`docs/SECURITY.md`](docs/SECURITY.md).

---

## Accuracy and limits

This is an independent awareness project. **It is not an official government site or a substitute for legal advice.**

- Helpline numbers and portal links are provided as-is; verify current details on [cybercrime.gov.in](https://cybercrime.gov.in) before relying on them.
- The scam library covers common patterns, not every attack. Absence of a pattern here is not proof that something is safe.
- The message checker is a pattern matcher. "No red flags" means it found nothing in its rules, not that the message is genuine.
- The phone scan is a heuristic audit (see the limits above), not malware detection.
- The assistant is keyword matching over this guide, not a language model: phrasing it has no keywords for will fall back to a general answer.

The original placeholder page from this project's first commit is still served at [`/Code/index.html`](https://aashupokemon.github.io/CyberGOD/Code/index.html).

---

## Contributing

Issues and pull requests are welcome — especially new scam scripts seen in the wild, corrections to helpline details, and better Hindi wording. Since this is a public repo, leave out names, phone numbers and account details.

---

## Roadmap

Shipped: the bilingual site (help flows, golden hour, 16-crime library with categories, quiz, message checker, password lab, toolkit, learning paths, dashboard, response kit, offline assistant, cards), the Android app with the on-device scanner, and the release/test/signing tooling above.

Candidates next, in rough order of value: a Play-compatible edition without `QUERY_ALL_PACKAGES`, a Hindi-first content pass reviewed by a native speaker, and keeping the helpline/liability facts current as RBI revises its circulars. The site deliberately still has no model, no backend and no tracking.
