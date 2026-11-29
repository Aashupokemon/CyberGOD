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

## The Android app

| | |
|---|---|
| Package | `com.cybershield.app` · version 1.0 |
| Download | [`android/CyberShield.apk`](android/CyberShield.apk) (128 KB) |
| Requires | Android 7.0+ (API 24), targetSdk 35 |
| Permissions | `QUERY_ALL_PACKAGES` only — **no `INTERNET` permission**, so the app cannot upload anything |
| SHA-256 | `c2f45f940d63b1eee677c1feb1a5490d0ef742657097e1be95113e6643ff0e2b` |

**Install:** copy the APK to the phone (or open it from the site's "Get the Android app" section), allow *install unknown apps* for your browser or file manager, then install and open. It is self-signed, so Play Protect shows a warning — expected. It is not on the Play Store.

The app is a WebView shell that bundles the whole site into `assets/` and loads it from `file:///android_asset/index.html`, so it works with no network at all. File saves (awareness card, safety plan) go through MediaStore into **Downloads** on Android 10+.

Because the APK bundles the site assets, rebuilding it is how a site change reaches the app.

`QUERY_ALL_PACKAGES` is a restricted permission for Play distribution; this build is for direct sideloading or a store that permits it.

---

## Run it locally

```bash
bun serve.ts            # http://127.0.0.1:4321
```

No build step, no dependencies, no framework. The site is five files served statically: `index.html`, `styles.css`, `data.js`, `i18n.js`, `app.js`.

> If `PORT` is set in your environment it wins — use `PORT=4321 bun serve.ts`.

## Build the APK

```bash
bash android/build.sh
```

Requires a JDK and Android SDK build-tools 35 + platform 35 (paths are at the top of the script; `JAVA_HOME` is exported there because `d8` and `apksigner` need it). The pipeline is deliberately Gradle-free: `javac` → `d8` → `aapt2` → `jar` → `zipalign` → `apksigner`, output at `android/CyberShield.apk`.

Assets must stay **flat** under `assets/`. A `res/` folder or nested paths break the `file:///android_asset/` load on Windows-built APKs.

The signing keystore is not committed. Rebuilding on another machine creates a new signing identity, so Android treats it as a different app — uninstall the old build before installing the new one.

---

## How it is put together

```text
index.html      sections, nav, dialog, footer
styles.css      design tokens, layout, Hindi typography, animations
data.js         all English content: scenarios, scams, quiz, rules, checklist, tips
i18n.js         Hindi overlay keyed by the same ids + UI string dictionary
app.js          rendering, storage, quiz logic, canvas cards, message checker, scan UI
serve.ts        40-line Bun static server for local use
android/        manifest, MainActivity, Scanner, ScannerBridge, icon, build script, APK
```

**Translations are a merge layer, not a rewrite.** English lives in `data.js`; `i18n.js` overlays Hindi by id and supplies UI strings. A missing key silently falls back to English, so a partial translation never breaks a screen. The language switch persists in `localStorage` and re-renders in place, keeping quiz, checklist and bookmark state.

No cookies, no analytics, no third-party scripts beyond Google Fonts (with system fallback if it is blocked). Everything a visitor does stays in their browser.

---

## Accuracy and limits

This is an independent awareness project. **It is not an official government site or a substitute for legal advice.**

- Helpline numbers and portal links are provided as-is; verify current details on [cybercrime.gov.in](https://cybercrime.gov.in) before relying on them.
- The scam library covers common patterns, not every attack. Absence of a pattern here is not proof that something is safe.
- The message checker is a pattern matcher. "No red flags" means it found nothing in its rules, not that the message is genuine.
- The phone scan is a heuristic audit (see the limits above), not malware detection.

The original placeholder page from this project's first commit is still served at [`/Code/index.html`](https://aashupokemon.github.io/CyberGOD/Code/index.html).

---

## Contributing

Issues and pull requests are welcome — especially new scam scripts seen in the wild, corrections to helpline details, and better Hindi wording. Since this is a public repo, leave out names, phone numbers and account details.

---

## Roadmap

Shipped: the site and the Android scanner described above.

Not built yet, in rough order of value: a crime-category taxonomy with prevention guides per category, a password/2FA lab, guided learning paths with saved progress, a personal progress dashboard, and an offline assistant over this content. The site deliberately has no AI or network dependency today.
