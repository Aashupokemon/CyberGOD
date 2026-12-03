/* ==========================================================================
   CyberShield checks — run with: bun tests/check.mjs
   --------------------------------------------------------------------------
   No dependencies, no browser. Loads the real data and translation files in a
   sandbox and asserts the invariants the UI depends on:
     * English and Hindi have the same UI keys
     * every data-i18n key in index.html exists
     * every crime, quiz item, category, path and assistant entry is translated
     * every in-page anchor referenced by the content exists
     * the shipped scripts parse and contain no dynamic code execution
   ========================================================================== */

import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const read = (name) => fs.readFileSync(path.join(root, name), "utf8");

const failures = [];
const checked = [];
function ok(name, condition, detail) {
  if (condition) checked.push(name);
  else failures.push(detail ? `${name} — ${detail}` : name);
}

/* ---- load the real scripts, in the order index.html loads them ---- */
const EXPORTS = ["UI_TEXT", "TRANSLATIONS", "SCAMS", "EXTRA_SCAMS", "QUIZ", "EXTRA_QUIZ",
  "CRIME_CATEGORIES", "SCAM_CATEGORIES", "LEARNING_PATHS", "ASSISTANT_KB",
  "HELP_SCENARIOS", "SHARE_TIPS", "CHECKLIST"];

let content;
try {
  const source = ["data.js", "i18n.js", "i18n-content.js"].map(read).join("\n;\n") +
    `\n;return { ${EXPORTS.join(", ")} };`;
  content = new Function(source)();
} catch (err) {
  console.error("✗ content failed to load: " + err.message);
  process.exit(1);
}
const { UI_TEXT, TRANSLATIONS, SCAMS, EXTRA_SCAMS, QUIZ, EXTRA_QUIZ, CRIME_CATEGORIES,
  SCAM_CATEGORIES, LEARNING_PATHS, ASSISTANT_KB } = content;

if (!UI_TEXT || !TRANSLATIONS) {
  console.error("✗ i18n layer did not expose UI_TEXT/TRANSLATIONS");
  process.exit(1);
}

const en = UI_TEXT.en;
const hi = UI_TEXT.hi;

/* ---- 1. UI key parity ---- */
const missingHi = Object.keys(en).filter((k) => hi[k] === undefined);
const extraHi = Object.keys(hi).filter((k) => en[k] === undefined);
ok("English/Hindi UI key parity", missingHi.length === 0 && extraHi.length === 0,
  `missing in hi: ${missingHi.slice(0, 6).join(", ")}${missingHi.length > 6 ? "…" : ""}; only in hi: ${extraHi.slice(0, 6).join(", ")}`);
ok("UI key count is substantial", Object.keys(en).length > 250, `only ${Object.keys(en).length} keys`);

/* ---- 2. every data-i18n key in the HTML exists ---- */
const html = read("index.html");
const htmlKeys = new Set();
for (const attr of ["data-i18n", "data-i18n-ph", "data-i18n-aria"]) {
  const re = new RegExp(attr + '="([^"]+)"', "g");
  let m;
  while ((m = re.exec(html))) htmlKeys.add(m[1]);
}
const missingHtmlKeys = [...htmlKeys].filter((k) => en[k] === undefined);
ok(`all ${htmlKeys.size} HTML i18n keys exist`, missingHtmlKeys.length === 0, missingHtmlKeys.join(", "));

/* ---- 3. crimes: ids, categories, Hindi overlays ---- */
const allScams = SCAMS.concat(EXTRA_SCAMS);
ok("every crime has a category", allScams.every((s) => s.category || SCAM_CATEGORIES[s.id]),
  allScams.filter((s) => !s.category && !SCAM_CATEGORIES[s.id]).map((s) => s.id).join(", "));
const catIds = new Set(CRIME_CATEGORIES.map((c) => c.id));
ok("every category is known", allScams.every((s) => catIds.has(s.category || SCAM_CATEGORIES[s.id])),
  allScams.filter((s) => !catIds.has(s.category || SCAM_CATEGORIES[s.id])).map((s) => s.id).join(", "));
ok("every category has content", CRIME_CATEGORIES.every((c) =>
  ["title", "desc", "prevent"].every((f) => en[`cat.${c.id}.${f}`] && hi[`cat.${c.id}.${f}`])),
  CRIME_CATEGORIES.filter((c) => !["title", "desc", "prevent"].every((f) => en[`cat.${c.id}.${f}`] && hi[`cat.${c.id}.${f}`])).map((c) => c.id).join(", "));

const hiScams = TRANSLATIONS.hi.scams || {};
const scamProblems = [];
for (const s of allScams) {
  const t = hiScams[s.id];
  if (!t) { scamProblems.push(`${s.id}: no Hindi`); continue; }
  if (!t.title || !t.blurb) scamProblems.push(`${s.id}: title/blurb`);
  if (!Array.isArray(t.how) || t.how.length !== s.how.length) scamProblems.push(`${s.id}: how length`);
  if (!Array.isArray(t.flags) || t.flags.length !== s.flags.length) scamProblems.push(`${s.id}: flags length`);
  if (!Array.isArray(t.action) || t.action.length !== s.action.length) scamProblems.push(`${s.id}: action length`);
}
ok("every crime is fully translated", scamProblems.length === 0, scamProblems.join("; "));

/* ---- 4. quiz ---- */
const allQuiz = QUIZ.concat(EXTRA_QUIZ);
const hiQuiz = TRANSLATIONS.hi.quiz || {};
const quizProblems = allQuiz.filter((q) => {
  const t = hiQuiz[q.id];
  return !t || !t.message || !t.why || !t.tell;
}).map((q) => q.id);
ok(`every quiz question is translated (${allQuiz.length})`, quizProblems.length === 0, quizProblems.join(", "));
ok("quiz answers are decisive", allQuiz.every((q) => q.verdict === "scam" || q.verdict === "legit"));

/* ---- 5. learning paths ---- */
const pathProblems = [];
for (const p of LEARNING_PATHS) {
  if (!en[`path.${p.id}.title`] || !hi[`path.${p.id}.title`]) pathProblems.push(`${p.id}: title`);
  if (!en[`path.${p.id}.blurb`] || !hi[`path.${p.id}.blurb`]) pathProblems.push(`${p.id}: blurb`);
  p.modules.forEach((m, i) => {
    const n = i + 1;
    if (!en[`path.${p.id}.m${n}`] || !hi[`path.${p.id}.m${n}`]) pathProblems.push(`${p.id}.m${n}`);
    if (!en[`path.${p.id}.m${n}d`] || !hi[`path.${p.id}.m${n}d`]) pathProblems.push(`${p.id}.m${n}d`);
  });
}
ok("every learning step is translated", pathProblems.length === 0, pathProblems.join(", "));

/* ---- 6. assistant answers ---- */
const kbProblems = ASSISTANT_KB.filter((e) => !en[`kb.${e.id}`] || !hi[`kb.${e.id}`]).map((e) => e.id);
ok("every assistant answer exists in both languages", kbProblems.length === 0, kbProblems.join(", "));
ok("assistant has a fallback", ASSISTANT_KB.some((e) => e.id === "fallback"));

/* ---- 7. anchors referenced by content exist ---- */
const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
const hrefs = new Set();
for (const p of LEARNING_PATHS) p.modules.forEach((m) => hrefs.add(m.href));
ASSISTANT_KB.forEach((e) => hrefs.add(e.href));
const badHrefs = [...hrefs].filter((h) => h.startsWith("#") && !ids.has(h.slice(1)));
ok("all in-page links resolve", badHrefs.length === 0, badHrefs.join(", "));

/* ---- 8. no dynamic code execution, no inline handlers ---- */
for (const file of ["app.js", "data.js", "i18n.js", "i18n-content.js"]) {
  const src = read(file);
  ok(`${file}: no eval`, !/\beval\s*\(/.test(src));
  ok(`${file}: no new Function`, !/new\s+Function\s*\(/.test(src));
}
ok("index.html: no inline event handlers", !/\son(click|load|error|mouseover)\s*=/.test(html));

/* ---- 9. requested phases are present ---- */
ok("phase 2: crime categories rendered", html.includes('id="categoryGrid"'));
ok("phase 3: password lab present", html.includes('id="passwords"') && html.includes('id="pwInput"'));
ok("phase 4: learning paths present", html.includes('id="pathGrid"'));
ok("phase 4: dashboard present", html.includes('id="dashBoard"'));
ok("phase 4: assistant present", html.includes('id="aiForm"'));
ok("phase 4: community block present", html.includes('id="comReport"'));

/* ---- 10. golden hour act-now mode ---- */
ok("golden hour: clock UI present", html.includes('id="goldenHour"') && html.includes('id="ghBody"'));
const ghKeys = ["gh.title", "gh.sub", "gh.start", "gh.startNote", "gh.remaining", "gh.elapsed",
  "gh.closed", "gh.s1", "gh.s1d", "gh.s2", "gh.s2d", "gh.s3", "gh.s3d", "gh.s4", "gh.s4d",
  "gh.mark", "gh.done", "gh.stepDone", "gh.notes", "gh.copy", "gh.download", "gh.restart",
  "gh.recordTitle", "gh.recordStart", "gh.recordNotes", "gh.recordElapsed", "gh.recordFooter"];
const missingGh = ghKeys.filter((k) => en[k] === undefined || hi[k] === undefined);
ok("golden hour: every string is bilingual", missingGh.length === 0, missingGh.join(", "));
ok("golden hour: four timestamped steps", (read("app.js").match(/id: "(call|bank|portal|letter)"/g) || []).length === 4);
ok("golden hour: record is exportable", read("app.js").includes("cybershield-golden-hour.txt"));

/* ---- 11. self-hosted fonts and a closed CSP ---- */
const css = read("styles.css");
const fontsCss = read("fonts.css");
const csp = (html.match(/http-equiv="Content-Security-Policy"\s+content="([^"]+)"/) || [])[1] || "";
const allText = html + css + fontsCss + read("app.js") + read("data.js") + read("i18n.js") + read("i18n-content.js");
ok("fonts: no third-party font host anywhere", !/fonts\.(googleapis|gstatic)\.com/.test(allText));
ok("fonts: page loads its own stylesheet", /<link rel="stylesheet" href="fonts\.css"/.test(html));
const woff2 = fs.readdirSync(path.join(root, "fonts")).filter((f) => f.endsWith(".woff2"));
ok("fonts: woff2 files are vendored", woff2.length >= 10, `${woff2.length} files`);
const referenced = fontsCss.split("url(fonts/").length - 1;
const missingFonts = fontsCss.match(/url\(fonts\/([^)]+)\)/g)
  .map((u) => u.replace("url(fonts/", "").replace(")", ""))
  .filter((f) => !woff2.includes(f));
ok("fonts: every face resolves locally", referenced > 0 && missingFonts.length === 0, missingFonts.join(", "));
ok("csp: self-only fonts and no network", csp.includes("font-src 'self'") && csp.includes("connect-src 'none'")
  && !csp.includes("https:") && !csp.includes("*"), csp);

/* ---- 12. your rights: liability, escalation, Ombudsman ---- */
ok("rights: section and nav entry present", html.includes('id="rights"') && html.includes('href="#rights"'));
const rtKeys = [...htmlKeys].filter((k) => k.startsWith("rt."));
ok("rights: full ladder is translated", rtKeys.length >= 35 && rtKeys.every((k) => en[k] && hi[k]), `${rtKeys.length} keys`);
ok("rights: liability tiers present", /₹5,000/.test(en["rt.tab.r2b"]) && /₹10,000/.test(en["rt.tab.r2b"])
  && /₹25,000/.test(en["rt.tab.r2b"]) && /₹5,000/.test(hi["rt.tab.r2b"]));
ok("rights: cites the circular and the 2026 scheme", /DBR\.No\.Leg\.BC\.78/.test(html)
  && /Ombudsman Scheme, 2026/.test(html) && /cms\.rbi\.org\.in/.test(html));
ok("rights: says it is not legal advice", /not legal advice/.test(en["rt.disclaimer"])
  && /कानूनी सलाह नहीं/.test(hi["rt.disclaimer"]));

/* ---- 13. PWA: installable shell, offline cache, share target ---- */
const manifest = JSON.parse(read("manifest.json"));
const sw = read("sw.js");
const appSrc = read("app.js");
ok("pwa: manifest is installable", Boolean(manifest.name && manifest.short_name && manifest.start_url
  && manifest.scope && manifest.display === "standalone" && manifest.background_color && manifest.theme_color));
ok("pwa: every declared icon exists", manifest.icons.every((i) => fs.existsSync(path.join(root, i.src))));
ok("pwa: icons are real PNGs", manifest.icons.every((i) => {
  const bytes = fs.readFileSync(path.join(root, i.src));
  return bytes[0] === 0x89 && bytes.slice(1, 4).toString() === "PNG";
}));
ok("pwa: share target is same-origin GET", manifest.share_target.method === "GET"
  && manifest.share_target.action.startsWith("./") && manifest.share_target.params.text === "text");
ok("pwa: manifest is linked from the page", /rel="manifest" href="manifest\.json"/.test(html));
ok("pwa: service worker precaches shell and fonts", /addAll\(PRECACHE\)/.test(sw)
  && /"\.\/app\.js"/.test(sw) && /fonts\/TuG7UUFz/.test(sw) && /request\.mode === "navigate"/.test(sw));
ok("pwa: offline navigation falls back to the shell", /caches\.match\("\.\/index\.html"\)/.test(sw));
ok("pwa: registration skips file://", /serviceWorker\.register\("sw\.js"/.test(appSrc)
  && /location\.protocol === "https:"/.test(appSrc));
ok("pwa: share params reach the checker", /\["title", "text", "url"\]/.test(appSrc)
  && /decoder\.fill\(/.test(appSrc) && /history\.replaceState/.test(appSrc));

/* ---- 14. share the address: copy link + a locally drawn QR ---- */
ok("share link: copy button, address and QR mount exist", html.includes('id="copyLink"')
  && html.includes('id="siteUrl"') && html.includes('id="shareQr"')
  && /<script src="qr\.js"><\/script>/.test(html));
ok("share link: strings are bilingual", ["link.title", "link.sub", "link.copy", "link.copied",
  "link.copyFail", "link.note", "link.qrLabel"].every((k) => en[k] && hi[k]));
ok("share link: the code ships in the offline cache", /"\.\/qr\.js"/.test(sw));
ok("share link: copies this page's own address", /location\.origin \+ location\.pathname/.test(appSrc)
  && /copyText\(url\)/.test(appSrc));

const qr = new Function("window", read("qr.js") + "\n;return window.CyberQR;")({});
const symbol = qr.encode("https://aashupokemon.github.io/CyberGOD/");
ok("qr: chooses a version that fits the address", symbol.size === 29, `size ${symbol.size}`);

const finderIntact = (x0, y0) => {
  for (let dy = 0; dy < 7; dy++) {
    for (let dx = 0; dx < 7; dx++) {
      const ring = Math.max(Math.abs(dx - 3), Math.abs(dy - 3));
      if (symbol.modules[y0 + dy][x0 + dx] !== (ring === 2 ? 0 : 1)) return false;
    }
  }
  return true;
};
ok("qr: three finder patterns are intact", finderIntact(0, 0)
  && finderIntact(symbol.size - 7, 0) && finderIntact(0, symbol.size - 7));
ok("qr: the always-dark module is set", symbol.modules[symbol.size - 8][8] === 1);

const qrSvg = qr.svg("https://aashupokemon.github.io/CyberGOD/", { label: "x" });
ok("qr: renders inline svg with a quiet zone", qrSvg.startsWith('<svg xmlns="http://www.w3.org/2000/svg"')
  && qrSvg.includes('viewBox="0 0 37 37"') && qrSvg.trim().endsWith("</svg>"));
const networkRefs = qrSvg.match(/https?:\/\/(?!www\.w3\.org)[^"'\s]+/g) || [];
ok("qr: the svg references nothing on the network", networkRefs.length === 0, networkRefs.join(", "));
ok("qr: encoding is deterministic and version 1 fits short text",
  qr.svg("abc") === qr.svg("abc") && qr.encode("abc").size === 21);
let refusedLong = false;
try { qr.encode("x".repeat(300)); } catch (err) { refusedLong = true; }
ok("qr: refuses text past its capacity", refusedLong);

/* ---- 15. updates: one cache per build, and a reload prompt ---- */
ok("update: the cache is named after the build", /const BUILD = "[^"]+";/.test(sw)
  && /const CACHE_VERSION = "cybershield-" \+ BUILD;/.test(sw));
const installBlock = sw.slice(sw.indexOf('"install"'), sw.indexOf('"activate"'));
ok("update: a new worker waits instead of taking over", installBlock.length > 0
  && !/skipWaiting\(\)/.test(installBlock) && /event\.data\.type === "SKIP_WAITING"/.test(sw));
ok("update: the page asks the waiting worker to take over", /\.waiting\.postMessage/.test(appSrc)
  && /SKIP_WAITING/.test(appSrc) && /controllerchange/.test(appSrc));
ok("update: a page always gets one build's shell",
  /caches\.match\("\.\/index\.html"\)\.then\(\(hit\) => hit \|\| fetch/.test(sw));
ok("update: no asset is refreshed in place", !/cache\.put\(/.test(sw) && !/\.put\(request/.test(sw));
ok("update: the prompt watches for a waiting worker", /updatefound/.test(appSrc)
  && /updateViaCache/.test(appSrc) && /!reg\.waiting/.test(appSrc));
ok("update: prompt markup and strings exist", html.includes('id="updateBar"')
  && html.includes('id="updateReload"') && html.includes('id="updateLater"')
  && ["update.text", "update.reload", "update.dismiss"].every((k) => en[k] && hi[k]));

/* ---- 16. install: the prompt, its states, and the iOS steps ---- */
ok("install: button, status and iOS steps exist", html.includes('id="installCard"')
  && html.includes('id="installBtn"') && html.includes('id="installStatus"')
  && html.includes('id="installSteps"'));
ok("install: the prompt is captured, never auto-fired", /"beforeinstallprompt"/.test(appSrc)
  && /event\.preventDefault\(\)/.test(appSrc) && /prompt\.userChoice/.test(appSrc)
  && /"appinstalled"/.test(appSrc));
ok("install: installed, dismissed, iOS and fallback states exist", /"install\.installed"/.test(appSrc)
  && /"install\.dismissed"/.test(appSrc) && /"install\.iosNote"/.test(appSrc)
  && /"install\.manual"/.test(appSrc) && /display-mode: standalone/.test(appSrc)
  && /MacIntel/.test(appSrc));
const installKeys = Object.keys(en).filter((k) => k.startsWith("install."));
ok("install: every string is bilingual", installKeys.length >= 11 && installKeys.every((k) => en[k] && hi[k]),
  installKeys.filter((k) => !hi[k]).join(", "));

/* ---- 17. link previews: canonical, Open Graph, Twitter, share image ---- */
const head = html.slice(0, html.indexOf("</head>"));
const ogTag = (property) => (head.match(new RegExp(`property="${property}" content="([^"]+)"`)) || [])[1];
const twTag = (name) => (head.match(new RegExp(`name="${name}" content="([^"]+)"`)) || [])[1];
const canonical = (head.match(/rel="canonical" href="([^"]+)"/) || [])[1];
const SITE = "https://aashupokemon.github.io/CyberGOD/";
ok("og: canonical and og:url agree", canonical === SITE && ogTag("og:url") === SITE,
  `${canonical} / ${ogTag("og:url")}`);
ok("og: title, description and type are set", Boolean(ogTag("og:title") && ogTag("og:description"))
  && ogTag("og:type") === "website");
ok("og: image is absolute, with its declared size", ogTag("og:image") === `${SITE}og-image.png`
  && ogTag("og:image:width") === "1200" && ogTag("og:image:height") === "630");
ok("og: twitter uses a large summary card", twTag("twitter:card") === "summary_large_image"
  && twTag("twitter:image") === ogTag("og:image"));
const ogPng = fs.readFileSync(path.join(root, "og-image.png"));
const ogReal = ogPng[0] === 0x89 && ogPng.slice(1, 4).toString() === "PNG"
  ? [ogPng.readUInt32BE(16), ogPng.readUInt32BE(20)] : [0, 0];
ok("og: the share image really is 1200×630", ogReal[0] === 1200 && ogReal[1] === 630,
  `${ogReal[0]}×${ogReal[1]}`);
ok("og: the image has a committed source", fs.existsSync(path.join(root, "tools/og-card.html")));
const metaDesc = (head.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
ok("og: one description string, short enough for search", metaDesc === ogTag("og:description")
  && metaDesc.length > 60 && metaDesc.length <= 160, `${metaDesc.length} chars`);
ok("og: no duplicated twitter title/description or image type", !twTag("twitter:title")
  && !twTag("twitter:description") && !ogTag("og:image:type"));
const appOrigin = (fs.readFileSync(path.join(root, "app.js"), "utf8")
  .match(/const CANONICAL_URL = "([^"]+)"/) || [])[1];
ok("og: the head origin matches the one app.js uses", appOrigin === SITE, `${appOrigin}`);
ok("og: the card source page is not indexable", /<meta name="robots" content="noindex"/
  .test(fs.readFileSync(path.join(root, "tools/og-card.html"), "utf8")));
ok("og: the regenerate script exists and is documented in the card",
  fs.existsSync(path.join(root, "tools/make-og.sh"))
  && /make-og\.sh/.test(fs.readFileSync(path.join(root, "tools/og-card.html"), "utf8")));

/* ---- 18. emergency panel: one tap from any scroll position ---- */
const epHtml = (html.match(/<button class="ep-fab"[\s\S]*?<div class="update"/) || [])[0] || "";
const appJs = read("app.js");
ok("emergency: a fixed button opens a modal sheet", /id="epOpen"/.test(epHtml)
  && /aria-controls="epSheet"/.test(epHtml)
  && /id="epSheet" role="dialog" aria-modal="true"/.test(epHtml));
ok("emergency: the sheet dials 1930 and links the portal", /href="tel:1930"/.test(epHtml)
  && /href="https:\/\/cybercrime\.gov\.in" target="_blank" rel="noopener"/.test(epHtml));
ok("emergency: the freeze script is shown and copyable",
  /id="epScript"[^>]*data-i18n="ep.freezeScript"/.test(epHtml)
  && /id="epCopy"/.test(epHtml) && /copyText\(text\)/.test(appJs));
ok("emergency: button and sheet are position:fixed",
  /\.ep-fab\{[\s\S]*?position:fixed/.test(css) && /\.ep-wrap\{position:fixed/.test(css));
const epKeys = Object.keys(en).filter((k) => k.startsWith("ep."));
ok("emergency: every string exists in both languages", epKeys.length >= 18
  && epKeys.every((k) => typeof hi[k] === "string" && hi[k] !== en[k]), `${epKeys.length} keys`);
ok("emergency: Escape closes it, focus is trapped, boot wires it",
  /event\.key === "Escape"/.test(appJs) && /event\.key !== "Tab"/.test(appJs)
  && /initEmergency\(\);/.test(appJs));

/* ---- 19. print: one sheet for paper and PDF ---- */
const printCss = (css.match(/@media print\{[\s\S]*\}\s*$/) || [""])[0];
ok("print: an A4 sheet with its own margins", /@media print\{/.test(css)
  && /@page\{size:A4 portrait;margin:10mm 12mm\}/.test(css));
ok("print: only the checklist, the ladder and the letter are kept",
  /main > section:not\(#flow\):not\(#rights\)\{display:none !important\}/.test(printCss)
  && /#goldenHour/.test(printCss)   && /\.rights-grid/.test(printCss) && /\.rights-table/.test(printCss));
ok("print: nav, buttons and background art are switched off in print",
  /\.bg-orbs,\.site-header,\.site-footer,\.ep-fab/.test(printCss)
  && /\.print-sheet-head,\.print-sheet-letter\{display:block !important\}/.test(printCss));
ok("print: the sheet blocks are hidden on screen",
  /\n\.print-sheet-head,\.print-sheet-letter\{display:none\}/.test(css));
ok("print: content that fades in on scroll still prints",
  /\.reveal\{opacity:1 !important;transform:none !important\}/.test(printCss));
ok("print: the letter is printed into the sheet, not downloaded only",
  /<pre id="printLetter"><\/pre>/.test(html) && /\$\("#printLetter"\)/.test(appJs)
  && /slot\.textContent = T\("kit\.escalateBody"\)/.test(appJs)
  && /initPrintSheet\(\);/.test(appJs));
const printKeys = Object.keys(en).filter((k) => k.startsWith("print."));
ok("print: the sheet header is bilingual", printKeys.length === 3
  && printKeys.every((k) => typeof hi[k] === "string" && hi[k] !== en[k]), `${printKeys.length} keys`);

/* ---- report ---- */
const total = checked.length + failures.length;
if (failures.length) {
  console.error(`\n✗ ${failures.length} of ${total} checks failed:\n`);
  failures.forEach((f) => console.error("  • " + f));
  process.exit(1);
}
console.log(`✓ ${checked.length}/${total} checks passed`);
console.log(`  ${allScams.length} crimes · ${allQuiz.length} quiz items · ${CRIME_CATEGORIES.length} categories · ${LEARNING_PATHS.length} paths · ${ASSISTANT_KB.length} assistant entries`);
console.log(`  UI strings: ${Object.keys(en).length} en / ${Object.keys(hi).length} hi`);
