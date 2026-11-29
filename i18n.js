/* ==========================================================================
   CyberShield i18n layer
   --------------------------------------------------------------------------
   The English content lives in data.js unchanged. This file adds a Hindi
   overlay keyed by the same ids and a UI string dictionary, then merges them
   at runtime. Missing translations silently fall back to English, so a partial
   translation never breaks a screen.

   Add a language later: append another key to TRANSLATIONS and UI_TEXT.
   ========================================================================== */

/* ----------------------------- UI strings ------------------------------- */
const UI_TEXT = {
  en: {
    "meta.title": "CyberShield — Know the scam. Beat the scam.",
    "brand.tagline": "cyber awareness, made simple",

    "nav.help": "Get help",
    "nav.library": "Scam library",
    "nav.quiz": "Scam quiz",
    "nav.checker": "Message checker",
    "nav.toolkit": "My toolkit",
    "nav.share": "Share",
    "nav.scan": "Phone scan",

    "hero.eyebrow": "Free forever · No login · No tracking",
    "hero.title.a": "Beat the scam",
    "hero.title.b": "before it beats you.",
    "hero.lead": "Scams now arrive as a friendly call, a KYC link, a job offer or a \"wrong number\". Learn to spot them in seconds — and know exactly who to call when money is gone.",
    "hero.cta.help": "🚨 I've been scammed — help me now",
    "hero.cta.quiz": "Test my scam radar →",
    "hero.trust1": "⚡ Works on any phone",
    "hero.trust2": "🔒 Nothing leaves your device",
    "hero.trust3": "🎯 Built for India's helplines",
    "hero.bubble1from": "+91 90XXXX 2211",
    "hero.bubble1": "Sir, I am calling from the bank. Your account is being misused. Just read the OTP.",
    "hero.bubble2from": "SBI-KYC",
    "hero.bubble2a": "Dear customer, your KYC expires TODAY. Account will be blocked. Update: ",
    "hero.bubble3from": "🎉 You won ₹25,00,000!",
    "hero.bubble3": "Pay ₹4,999 processing fee to claim your KBC lucky draw prize.",
    "hero.pill.a": "OTP = never share",
    "hero.pill.b": "Link looks wrong",
    "hero.stamp": "SCAM",

    "flow.eyebrow": "The process that matters most",
    "flow.title": "The golden hour after a cyber fraud",
    "flow.sub": "Money stolen through UPI, cards or net banking usually moves through several accounts fast. The first hour is when a freeze actually works. Here is the exact order.",
    "flow.s1time": "0–10 min", "flow.s1t": "Call 1930",
    "flow.s1b": "The national cyber-fraud helpline. Report the transaction, note your acknowledgement number.",
    "flow.s2time": "0–10 min", "flow.s2t": "Tell your bank",
    "flow.s2b": "Use the number on the back of your card or in the app. Ask to block the card / UPI and dispute the debit.",
    "flow.s3time": "10–30 min", "flow.s3t": "File on cybercrime.gov.in",
    "flow.s3b": "Choose \"Report Financial Fraud\". Upload screenshots, UTR and the acknowledgement from 1930.",
    "flow.s4time": "24–72 hours", "flow.s4t": "Follow up in writing",
    "flow.s4b": "Email your branch the complaint + references. If the bank does not act, escalate to the RBI Ombudsman.",
    "flow.noteStrong": "Keep every reference number.",
    "flow.noteRest": "\"I called\" is not a record — a complaint ID is.",

    "help.eyebrow": "Emergency room",
    "help.title": "Something happened? Start here.",
    "help.sub": "Pick what happened. You will get the exact steps, what to keep ready, and a ready-to-send complaint draft.",
    "help.actFast": "⏱ Act fast",
    "help.handleToday": "Handle today",
    "help.keep": "Keep these ready",
    "help.call": "📞 Call 1930",
    "help.portal": "File on cybercrime.gov.in",
    "help.copyDraft": "📋 Copy complaint draft",
    "help.saveSteps": "⬇️ Save steps",
    "help.toastCopy": "Complaint draft copied — fill in the blanks.",
    "help.toastCopyFail": "Could not copy. Select the text manually.",
    "help.toastSaved": "Steps + draft saved to your downloads.",
    "help.filtersAria": "What happened",

    "hotline.1930": "Financial cyber fraud · 24×7",
    "hotline.112": "Emergency, any danger",
    "hotline.1091": "Women's helpline",
    "hotline.portalLabel": "Portal",
    "hotline.portal": "cybercrime.gov.in",

    "library.eyebrow": "Know the playbook",
    "library.title": "The scam library",
    "library.sub": "Sixteen scams that account for most losses. Tap any card to see how it works, the red flags, and what to do. Star the ones you want to remember.",
    "library.searchPh": "Search scams — UPI, KYC, job, loan…",
    "library.saved": "★ Saved",
    "library.empty": "No scams match that search — try a different word or clear the filters.",
    "library.filtersAria": "Filter by category",
    "lib.highRisk": "High risk",
    "lib.watchOut": "Watch out",
    "lib.open": "Open {title}",
    "lib.bookmark": "Bookmark {title}",
    "lib.removeBookmark": "Remove bookmark {title}",
    "lib.all": "All",
    "tag.Payments": "Payments",
    "tag.Banking": "Banking",
    "tag.Impersonation": "Impersonation",
    "tag.Jobs & money": "Jobs & money",
    "tag.Social": "Social",
    "tag.Devices": "Devices",

    "dialog.how": "How the scam works",
    "dialog.flags": "Red flags",
    "dialog.do": "What to do",
    "dialog.openFlow": "Open the help flow",
    "dialog.save": "☆ Save this scam",
    "dialog.saved": "★ Saved",
    "dialog.close": "Close",

    "quiz.eyebrow": "Interactive · 2 minutes",
    "quiz.title": "Can you spot the scam?",
    "quiz.sub": "Real-world messages, one decision each. Trust your gut — then read why.",
    "quiz.question": "Question {n} of {total}",
    "quiz.answered": "{total} of {total} answered",
    "quiz.streak": "Streak",
    "quiz.answer.scam": "🚩 Scam",
    "quiz.answer.scamSub": "This is a fraud attempt",
    "quiz.answer.safe": "✅ Looks legit",
    "quiz.answer.safeSub": "Nothing wrong here",
    "quiz.fbCorrect": "🎯 Correct",
    "quiz.fbWrong": "😬 Not quite",
    "quiz.fbScam": "this is a SCAM",
    "quiz.fbLegit": "a genuine message",
    "quiz.next": "Next message →",
    "quiz.result": "See my result →",
    "quiz.rank1": "Scam-proof legend",
    "quiz.blurb1": "Flawless. You would have caught every one of these in real life. Now go teach someone else — seriously, that's how this works.",
    "quiz.rank2": "Sharp-eyed defender",
    "quiz.blurb2": "Strong radar. Read the explanations for the ones you missed and you'll be nearly unstoppable.",
    "quiz.rank3": "Getting safer",
    "quiz.blurb3": "You catch the obvious ones. The tricky cases are always the ones with no link and no urgency — those need a second look.",
    "quiz.rank4": "Scam bait (for now)",
    "quiz.blurb4": "Good news: patterns can be learned in an afternoon. Start with the scam library, then run this again.",
    "quiz.rank5": "High risk — but fixable",
    "quiz.blurb5": "Most people start here. The three rules that save you: never share an OTP, never pay to receive, never rush.",
    "quiz.best": "🔥 Best streak this round: {streak} · Personal best score: {best}/{total}",
    "quiz.again": "Play again",
    "quiz.share": "📤 Share my score",
    "quiz.explore": "Explore the scam library",
    "quiz.shareText": "I scored {score}/{total} on the CyberShield scam quiz — \"{rank}\". Can you spot them all?",
    "quiz.shareTitle": "CyberShield scam quiz",

    "decoder.eyebrow": "Paste it, check it",
    "decoder.title": "Suspicious message checker",
    "decoder.sub": "Got an SMS, WhatsApp or email that feels off? Paste it here. The checker highlights classic scam patterns — everything runs in your browser.",
    "decoder.label": "Paste the message (or type the gist of the call)",
    "decoder.ph": "Example: Dear customer, your electricity will be disconnected tonight. Call 98XXXXXX21 immediately to update your bill…",
    "decoder.scan": "Scan for red flags",
    "decoder.clear": "Clear",
    "decoder.example": "Example {n}",
    "decoder.empty": "Paste a message above and I'll point out the patterns scammers reuse.",
    "decoder.critical": "Critical",
    "decoder.high": "High",
    "decoder.caution": "Caution",
    "decoder.low": "Low",
    "decoder.riskTitle": "{level} risk",
    "decoder.patterns": "{n} pattern found",
    "decoder.patternsPlural": "{n} patterns found",
    "decoder.strongest": "strongest: {label}",
    "decoder.verdictCritical": "Treat this as a scam. Do not reply, do not tap the link, do not pay. If you already shared details or money, use the help flow above immediately.",
    "decoder.verdictHigh": "Several classic scam patterns. Verify independently — call the number on your card or open the official app, never the contact details in this message.",
    "decoder.verdictCaution": "Some warning signs. Don't act on it today. Check the sender's real address and ask someone you trust.",
    "decoder.verdictLow": "No obvious scam pattern found — but this is not a guarantee. If it asks for money, OTPs, secrecy or a new app, it is still a scam.",

    "toolkit.eyebrow": "Yours to keep",
    "toolkit.title": "My safety toolkit",
    "toolkit.sub": "Tick the habits you already have. Progress is saved on this device — no account needed. Download the plan and stick it on the fridge.",
    "toolkit.download": "⬇️ Download plan",
    "toolkit.reset": "Reset",
    "toolkit.statusLow": "Let's build your shield",
    "toolkit.statusMid": "Good start",
    "toolkit.statusHigh": "Solid base — keep going",
    "toolkit.statusFull": "Shield fully deployed 🛡️",
    "toolkit.count": "{done} of {total} habits in place.",
    "toolkit.toastReset": "Checklist reset.",
    "toolkit.toastSaved": "Safety plan downloaded.",
    "toolkit.note1t": "Save these numbers right now",
    "toolkit.note1b": "1930 · your bank's number from the card · 112 · a trusted family member.",
    "toolkit.note2t": "Three lines scammers hate",
    "toolkit.note2b": "\"I will call the bank myself.\" · \"I never share OTP.\" · \"Send it in writing.\"",
    "toolkit.note3t": "Pause rule",
    "toolkit.note3b": "Any message that needs money or secrecy within minutes is a scam. Always sleep on it.",
    "plan.title": "MY CYBER SAFETY PLAN",
    "plan.generated": "Generated {date} · {done}/{total} habits in place",
    "plan.emergency": "EMERGENCY CARD",
    "plan.emergencyBody": "Cyber fraud (money): 1930\nWomen's helpline: 1091\nEmergency: 112\nPortal: https://cybercrime.gov.in\nPhone theft / SIM: https://sancharsaathi.gov.in",
    "plan.golden": "GOLDEN HOUR: 1930 -> bank -> cybercrime.gov.in. Keep every reference number.",
    "plan.never": "NEVER share OTP, PIN or CVV. Receiving money never needs a PIN.",

    "share.eyebrow": "Pass it on",
    "share.title": "Make an awareness card",
    "share.sub": "Awareness spreads person to person. Pick a tip, download the card as an image, and send it to the group chat where your family lives.",
    "share.choose": "Choose a message",
    "share.download": "⬇️ Download card",
    "share.share": "📤 Share",
    "share.copy": "📋 Copy text",
    "share.note": "Cards are generated locally — nothing is uploaded.",
    "share.copied": "Tip copied.",
    "share.downloaded": "Card downloaded — send it to the family group.",
    "share.cardFail": "Could not generate the card.",
    "share.shareUnavailable": "Sharing isn't available here — tip copied instead.",
    "share.sig": "Cyber fraud? Call 1930 · cybercrime.gov.in",
    "share.cardFooter1": "Cyber fraud? Call 1930",
    "share.cardFooter2": "cybercrime.gov.in  ·  Golden hour: 1930 → bank → portal",
    "share.cardFooter3": "🛡️ CyberShield — know the scam, beat the scam",
    "share.cardBadge": "CYBER AWARENESS",

    "footer.note": "An independent awareness project. Not an official government site. Helpline numbers and portal links are provided as-is — verify current details on cybercrime.gov.in before relying on them.",

    "app.eyebrow": "Android app",
    "app.title": "Install CyberShield on your phone",
    "app.sub": "The app is this same guide, stored offline — plus the phone scan. The scan only runs inside the Android app: a website cannot see the apps installed on your phone.",
    "app.download": "⬇️ Download the app (160 KB)",
    "app.meta": "APK · Android 7+ · version 1.2",
    "app.scanOnly": "The on-device scan works only in the app.",
    "app.scanOnlyRest": "In a browser you get the manual five-step audit instead.",
    "app.b1": "Finds hidden, sideloaded and risky apps on the phone",
    "app.b2": "Flags SMS, screen-overlay and accessibility access that fraud needs",
    "app.b3": "Runs fully offline — the APK has no internet permission",
    "app.b4": "Hindi and English, same as this site",
    "app.howTitle": "How to install",
    "app.how1": "Download the APK on your Android phone.",
    "app.how2": "Open it and allow \"install unknown apps\" when your phone asks.",
    "app.how3": "Install, open it, then go to Phone scan → Start scan.",
    "app.caution": "The APK is self-signed, so Play Protect shows a warning — that is expected. It is not on the Play Store.",
    "app.footerLink": "Get the Android app",
    "footer.h1": "If money is gone",
    "footer.l1": "Call 1930",
    "footer.l2": "cybercrime.gov.in",
    "footer.l3": "Sanchar Saathi (SIM & phone theft)",
    "footer.l4": "Emergency 112",
    "footer.h2": "Learn more",
    "footer.b1": "Scam library",
    "footer.b2": "Message checker",
    "footer.b3": "Safety checklist",
    "footer.b4": "Share a card",
    "footer.bottom1": "No cookies. No analytics. No accounts. Your progress lives in this browser only.",
    "footer.bottom2": "Made for everyone who has ever answered a \"wrong number\".",

    "scan.eyebrow": "Before it happens",
    "scan.title": "Scan my phone",
    "scan.sub": "Fraud often starts with an app installed weeks ago. Check what is actually on your phone — hidden apps, sideloaded APKs, and permissions that hand over your SMS or screen.",
    "scan.webTitle": "The browser version cannot read your apps",
    "scan.webBody": "Browsers are sandboxed: no website is allowed to list your installed apps, and that is a good thing. The CyberShield Android app asks for that access explicitly and runs the scan on the device — nothing is uploaded. Until then, run the manual audit below; it catches most of the same problems.",
    "scan.manualTitle": "Five-minute manual audit",
    "scan.manual1t": "Look through every app",
    "scan.manual1b": "Open Settings → Apps → See all apps and scroll slowly. Look for names you do not recognise, generic icons, or apps you do not remember installing.",
    "scan.manual2t": "Check special access",
    "scan.manual2b": "Settings → Apps → Special access. Open Accessibility, Device admin apps, Display over other apps and SMS. Anything unfamiliar there can read your screen, your messages, or lock your phone — remove it.",
    "scan.manual3t": "Run Play Protect",
    "scan.manual3b": "Play Store → profile picture → Play Protect → Scan. It flags known malicious apps, but only the ones Google has already seen.",
    "scan.manual4t": "Sweep the app drawer",
    "scan.manual4b": "Hidden apps often hide their icon but keep running. Compare the app drawer with the app list in Settings; anything in Settings but missing from the drawer deserves a look.",
    "scan.manual5t": "If something looks wrong",
    "scan.manual5b": "Turn on airplane mode, uninstall the app, then change your bank and UPI passwords from another device. If money has moved, call 1930 immediately.",
    "scan.nativeTitle": "On-device scan",
    "scan.nativeReady": "This build can read the app list on your phone. Nothing leaves the device.",
    "scan.start": "Start scan",
    "scan.again": "Scan again",
    "scan.scanning": "Scanning…",
    "scan.step1": "Reading installed apps",
    "scan.step2": "Checking hidden icons and disabled launchers",
    "scan.step3": "Checking permissions and special access",
    "scan.step4": "Scoring findings",
    "scan.apps": "Apps checked",
    "scan.hidden": "Hidden",
    "scan.sideloaded": "Sideloaded",
    "scan.risky": "Risky access",
    "scan.scoreLabel": "Risk score",
    "scan.verdictLow": "Looks clean",
    "scan.verdictMedium": "Worth a look",
    "scan.verdictHigh": "Act now",
    "scan.verdictLowBody": "No high-risk signals found. Keep Play Protect on and re-scan after installing anything new.",
    "scan.verdictMediumBody": "A few apps have access they may not need. Review the findings below and remove anything you do not recognise.",
    "scan.verdictHighBody": "Serious signals found: an app can read what you type, see your SMS, or is hiding from your app drawer. Disconnect and remove it now.",
    "scan.findings": "What the scan found",
    "scan.noFindings": "Nothing suspicious",
    "scan.noFindingsBody": "No hidden apps, unknown installers or dangerous permissions were found among your installed apps.",
    "scan.sevHigh": "High",
    "scan.sevMedium": "Medium",
    "scan.sevLow": "Low",
    "scan.whyHidden": "No launcher icon, but the app is installed and can run in the background.",
    "scan.whyDisabled": "The app's icon has been switched off, so it disappears from your app drawer while the app keeps running.",
    "scan.whySideload": "Installed from outside the Play Store — normal for some apps, common for scam and spy apps.",
    "scan.whySms": "Can read or send your SMS, which is where your OTPs arrive.",
    "scan.whyAccessibility": "Accessibility access can read everything on screen and tap on your behalf. This is how banking trojans work.",
    "scan.whyAdmin": "Device admin can lock the phone, wipe it, or stop you from uninstalling the app.",
    "scan.whyNotif": "Notification access reads every notification, including OTP pop-ups.",
    "scan.whyOverlay": "Can draw over other apps — used for fake login screens on top of your bank app.",
    "scan.whyInstall": "Can install other apps without your knowledge.",
    "scan.whyImpersonation": "Uses a bank or wallet name but was not installed from the Play Store.",
    "scan.whyDebug": "A debug build of an app on a normal phone is unusual.",
    "scan.whyContacts": "Can read your contacts — used by loan apps for blackmail.",
    "scan.actionUninstall": "Uninstall",
    "scan.actionInfo": "App info",
    "scan.actionAccessibility": "Accessibility settings",
    "scan.actionAdmin": "Device admin settings",
    "scan.actionNotifications": "Notification access",
    "scan.limitsTitle": "What this scan cannot do",
    "scan.limits1": "It is a heuristic check, not an antivirus. It looks at visibility, installers and permissions; it cannot read inside other apps' code.",
    "scan.limits2": "It only sees what Android exposes. A determined attacker with root access can hide completely.",
    "scan.limits3": "It does not scan files, photos or links. For those, use your bank's app check and Play Protect.",
    "scan.device": "{model} · Android {release} · {apps} apps",
    "scan.bridgeMissing": "On-device scanning is not available in this build.",
    "scan.error": "The scan could not finish. Try again, or use the manual audit.",
    "scan.lastScan": "Last scan: {time}",
    "scan.badge": "On-device",
    "scan.webBadge": "Web version",
    "toast.copied": "Copied.",
    "toast.copyFail": "Could not copy.",
    "toast.saved": "Saved to your list.",
    "toast.removed": "Removed from saved.",
    "toast.cardDownloaded": "Card downloaded — send it to the family group.",
    "toast.saveFail": "Could not save the file."
  },

  hi: {
    "meta.title": "CyberShield — ठगी को पहचानिए, ठगी से बचिए।",
    "brand.tagline": "साइबर सुरक्षा, आसान भाषा में",

    "nav.help": "मदद लें",
    "nav.library": "ठगी लाइब्रेरी",
    "nav.quiz": "ठगी क्विज़",
    "nav.checker": "मैसेज जाँच",
    "nav.toolkit": "मेरा टूलकिट",
    "nav.share": "साझा करें",
    "nav.scan": "फ़ोन स्कैन",

    "hero.eyebrow": "हमेशा मुफ़्त · कोई लॉगिन नहीं · कोई ट्रैकिंग नहीं",
    "hero.title.a": "ठगी को हराइए",
    "hero.title.b": "इससे पहले कि वह आपको हराए।",
    "hero.lead": "ठगी अब दोस्ताना कॉल, KYC का लिंक, नौकरी का ऑफ़र या \"गलत नंबर\" बनकर आती है। कुछ सेकंड में उसे पहचानना सीखिए — और पैसे जाने पर किसे कॉल करना है, यह भी।",
    "hero.cta.help": "🚨 मेरे साथ ठगी हुई — अभी मदद चाहिए",
    "hero.cta.quiz": "मेरी ठगी-समझ जाँचिए →",
    "hero.trust1": "⚡ किसी भी फ़ोन पर चलेगा",
    "hero.trust2": "🔒 कुछ भी डिवाइस से बाहर नहीं जाता",
    "hero.trust3": "🎯 भारत की हेल्पलाइन के लिए बना",
    "hero.bubble1from": "+91 90XXXX 2211",
    "hero.bubble1": "सर, मैं बैंक से बोल रहा हूँ। आपके खाते का ग़लत इस्तेमाल हो रहा है। बस OTP बता दीजिए।",
    "hero.bubble2from": "SBI-KYC",
    "hero.bubble2a": "प्रिय ग्राहक, आपका KYC आज ही ख़त्म हो रहा है। खाता बंद हो जाएगा। अपडेट कीजिए: ",
    "hero.bubble3from": "🎉 आपने ₹25,00,000 जीते!",
    "hero.bubble3": "KBC लकी ड्रॉ का इनाम पाने के लिए ₹4,999 प्रोसेसिंग फ़ीस भेजिए।",
    "hero.pill.a": "OTP कभी नहीं बताना",
    "hero.pill.b": "लिंक ग़लत लग रहा है",
    "hero.stamp": "ठगी",

    "flow.eyebrow": "सबसे ज़रूरी प्रक्रिया",
    "flow.title": "ठगी के बाद का 'गोल्डन आवर'",
    "flow.sub": "UPI, कार्ड या नेट बैंकिंग से गया पैसा कुछ ही मिनटों में कई खातों से गुज़र जाता है। पहला घंटा ही वह समय है जब फ्रीज़ कराना काम करता है। सही क्रम यही है।",
    "flow.s1time": "0–10 मिनट", "flow.s1t": "1930 पर कॉल कीजिए",
    "flow.s1b": "राष्ट्रीय साइबर-फ्रॉड हेल्पलाइन। लेन-देन बताइए और अपना पावती (acknowledgement) नंबर लिख लीजिए।",
    "flow.s2time": "0–10 मिनट", "flow.s2t": "अपने बैंक को बताइए",
    "flow.s2b": "कार्ड के पीछे या ऐप में दिया नंबर इस्तेमाल कीजिए। कार्ड / UPI ब्लॉक करने और डेबिट को विवादित (disputed) दर्ज करने को कहिए।",
    "flow.s3time": "10–30 मिनट", "flow.s3t": "cybercrime.gov.in पर शिकायत",
    "flow.s3b": "\"Report Financial Fraud\" चुनिए। स्क्रीनशॉट, UTR और 1930 की पावती अपलोड कीजिए।",
    "flow.s4time": "24–72 घंटे", "flow.s4t": "लिखित में फ़ॉलो-अप",
    "flow.s4b": "शिकायत और संदर्भ संख्याएँ अपनी शाखा को ईमेल कीजिए। बैंक कार्रवाई न करे तो RBI ऑम्बड्समैन के पास जाइए।",
    "flow.noteStrong": "हर संदर्भ संख्या संभालकर रखिए।",
    "flow.noteRest": "\"मैंने कॉल किया था\" सबूत नहीं है — शिकायत ID सबूत है।",

    "help.eyebrow": "इमरजेंसी रूम",
    "help.title": "कुछ हो गया? यहाँ से शुरू कीजिए।",
    "help.sub": "जो हुआ वह चुनिए। आपको सही कदम, क्या तैयार रखना है, और भेजने के लिए तैयार शिकायत का मसौदा मिलेगा।",
    "help.actFast": "⏱ तुरंत कार्रवाई",
    "help.handleToday": "आज ही निपटाइए",
    "help.keep": "ये चीज़ें तैयार रखिए",
    "help.call": "📞 1930 पर कॉल",
    "help.portal": "cybercrime.gov.in पर शिकायत",
    "help.copyDraft": "📋 शिकायत का मसौदा कॉपी",
    "help.saveSteps": "⬇️ कदम सेव कीजिए",
    "help.toastCopy": "मसौदा कॉपी हो गया — ख़ाली जगह भर लीजिए।",
    "help.toastCopyFail": "कॉपी नहीं हो सका। टेक्स्ट ख़ुद चुनकर कॉपी कीजिए।",
    "help.toastSaved": "कदम और मसौदा डाउनलोड में सेव हो गए।",
    "help.filtersAria": "क्या हुआ",

    "hotline.1930": "पैसे की साइबर ठगी · 24×7",
    "hotline.112": "इमरजेंसी, किसी भी ख़तरे में",
    "hotline.1091": "महिला हेल्पलाइन",
    "hotline.portalLabel": "पोर्टल",
    "hotline.portal": "cybercrime.gov.in",

    "library.eyebrow": "ठगों का तरीक़ा जानिए",
    "library.title": "ठगी लाइब्रेरी",
    "library.sub": "वे 16 ठगियाँ जिनमें सबसे ज़्यादा पैसा जाता है। किसी भी कार्ड पर टैप कीजिए — तरीक़ा, ख़तरे के संकेत और क्या करना है। याद रखने वालों पर स्टार लगाइए।",
    "library.searchPh": "ठगी खोजिए — UPI, KYC, नौकरी, लोन…",
    "library.saved": "★ सेव किए",
    "library.empty": "इस खोज से कोई ठगी नहीं मिली — दूसरा शब्द आज़माइए या फ़िल्टर हटाइए।",
    "library.filtersAria": "श्रेणी से छाँटिए",
    "lib.highRisk": "ज़्यादा ख़तरा",
    "lib.watchOut": "सावधान रहिए",
    "lib.open": "{title} खोलिए",
    "lib.bookmark": "{title} सेव कीजिए",
    "lib.removeBookmark": "{title} सेव से हटाइए",
    "lib.all": "सभी",
    "tag.Payments": "भुगतान",
    "tag.Banking": "बैंकिंग",
    "tag.Impersonation": "प्रतिरूपण",
    "tag.Jobs & money": "नौकरी और पैसा",
    "tag.Social": "सोशल",
    "tag.Devices": "डिवाइस",

    "dialog.how": "ठगी कैसे होती है",
    "dialog.flags": "ख़तरे के संकेत",
    "dialog.do": "क्या करना है",
    "dialog.openFlow": "मदद का पूरा क्रम खोलिए",
    "dialog.save": "☆ यह ठगी सेव कीजिए",
    "dialog.saved": "★ सेव हो गया",
    "dialog.close": "बंद कीजिए",

    "quiz.eyebrow": "इंटरैक्टिव · 2 मिनट",
    "quiz.title": "क्या आप ठगी पकड़ सकते हैं?",
    "quiz.sub": "असली जैसे संदेश, हर एक पर एक फ़ैसला। पहले अपनी समझ पर भरोसा कीजिए — फिर कारण पढ़िए।",
    "quiz.question": "सवाल {n} / {total}",
    "quiz.answered": "{total} में से {total} के जवाब",
    "quiz.streak": "लगातार सही",
    "quiz.answer.scam": "🚩 ठगी है",
    "quiz.answer.scamSub": "यह धोखाधड़ी की कोशिश है",
    "quiz.answer.safe": "✅ सही लगता है",
    "quiz.answer.safeSub": "इसमें कुछ ग़लत नहीं",
    "quiz.fbCorrect": "🎯 सही जवाब",
    "quiz.fbWrong": "😬 थोड़ा चूक गए",
    "quiz.fbScam": "यह ठगी है",
    "quiz.fbLegit": "यह असली संदेश है",
    "quiz.next": "अगला संदेश →",
    "quiz.result": "मेरा नतीजा देखिए →",
    "quiz.rank1": "ठगी-प्रूफ़ सतर्क",
    "quiz.blurb1": "एक भी नहीं चूके। असल ज़िंदगी में भी आप इन सबको पकड़ लेते। अब किसी और को सिखाइए — सच में, जागरूकता ऐसे ही फैलती है।",
    "quiz.rank2": "तेज़ नज़र वाले रक्षक",
    "quiz.blurb2": "मज़बूत पकड़ है। जो चूके उनके कारण पढ़ लीजिए, फिर आपको रोकना मुश्किल है।",
    "quiz.rank3": "सुधरते हुए",
    "quiz.blurb3": "साफ़ दिखने वाली ठगियाँ आप पकड़ लेते हैं। मुश्किल वही होती हैं जिनमें लिंक और जल्दबाज़ी नहीं होती — उन्हें दोबारा देखिए।",
    "quiz.rank4": "अभी ठगी का चारा",
    "quiz.blurb4": "अच्छी ख़बर: यह पैटर्न एक दोपहर में सीखे जा सकते हैं। ठगी लाइब्रेरी से शुरू कीजिए, फिर यह क्विज़ दोबारा चलाइए।",
    "quiz.rank5": "ज़्यादा ख़तरा — पर सुधर सकता है",
    "quiz.blurb5": "ज़्यादातर लोग यहीं से शुरू करते हैं। तीन नियम आपको बचाएँगे: OTP कभी न बताइए, पाने के लिए पैसे न दीजिए, जल्दबाज़ी में फ़ैसला न कीजिए।",
    "quiz.best": "🔥 इस राउंड का सबसे लंबा सिलसिला: {streak} · अब तक का सर्वश्रेष्ठ स्कोर: {best}/{total}",
    "quiz.again": "फिर खेलिए",
    "quiz.share": "📤 मेरा स्कोर साझा कीजिए",
    "quiz.explore": "ठगी लाइब्रेरी देखिए",
    "quiz.shareText": "CyberShield की ठगी क्विज़ में मेरे {score}/{total} अंक आए — \"{rank}\"। क्या आप सब पकड़ सकते हैं?",
    "quiz.shareTitle": "CyberShield ठगी क्विज़",

    "decoder.eyebrow": "पेस्ट कीजिए, जाँचिए",
    "decoder.title": "संदिग्ध मैसेज जाँच",
    "decoder.sub": "कोई SMS, WhatsApp या ईमेल संदिग्ध लगे? यहाँ पेस्ट कीजिए। जाँचकर्ता ठगी के आम पैटर्न दिखाता है — सब कुछ आपके ब्राउज़र में ही चलता है।",
    "decoder.label": "संदेश पेस्ट कीजिए (या कॉल की बात लिखिए)",
    "decoder.ph": "उदाहरण: प्रिय ग्राहक, आज रात आपकी बिजली काट दी जाएगी। बिल अपडेट करने के लिए तुरंत 98XXXXXX21 पर कॉल कीजिए…",
    "decoder.scan": "ख़तरे के संकेत जाँचिए",
    "decoder.clear": "साफ़ कीजिए",
    "decoder.example": "उदाहरण {n}",
    "decoder.empty": "ऊपर संदेश पेस्ट कीजिए, मैं ठगों के दोहराए जाने वाले पैटर्न दिखा दूँगा।",
    "decoder.critical": "गंभीर",
    "decoder.high": "ज़्यादा",
    "decoder.caution": "सावधानी",
    "decoder.low": "कम",
    "decoder.riskTitle": "{level} जोखिम",
    "decoder.patterns": "{n} पैटर्न मिला",
    "decoder.patternsPlural": "{n} पैटर्न मिले",
    "decoder.strongest": "सबसे मज़बूत: {label}",
    "decoder.verdictCritical": "इसे ठगी ही मानिए। जवाब मत दीजिए, लिंक मत खोलिए, पैसे मत भेजिए। अगर जानकारी या पैसा दे चुके हैं तो ऊपर दिया मदद वाला क्रम तुरंत इस्तेमाल कीजिए।",
    "decoder.verdictHigh": "कई जाने-पहचाने ठगी पैटर्न हैं। ख़ुद जाँच कीजिए — कार्ड पर दिए नंबर पर कॉल कीजिए या आधिकारिक ऐप खोलिए, इस संदेश में दिए नंबर पर नहीं।",
    "decoder.verdictCaution": "कुछ ख़तरे के संकेत हैं। आज इस पर कार्रवाई मत कीजिए। भेजने वाले का असली पता देखिए और किसी भरोसेमंद से पूछिए।",
    "decoder.verdictLow": "कोई साफ़ ठगी पैटर्न नहीं मिला — पर यह गारंटी नहीं है। अगर पैसे, OTP, गोपनीयता या नया ऐप माँगा जाए, तो वह ठगी ही है।",

    "toolkit.eyebrow": "आपका, हमेशा के लिए",
    "toolkit.title": "मेरा सुरक्षा टूलकिट",
    "toolkit.sub": "जो आदतें आपके पास हैं उन पर टिक लगाइए। प्रगति इसी डिवाइस में सेव होती है — किसी खाते की ज़रूरत नहीं। योजना डाउनलोड करके फ़्रिज पर चिपका दीजिए।",
    "toolkit.download": "⬇️ योजना डाउनलोड",
    "toolkit.reset": "रीसेट",
    "toolkit.statusLow": "अपनी ढाल बनाइए",
    "toolkit.statusMid": "अच्छी शुरुआत",
    "toolkit.statusHigh": "मज़बूत आधार — आगे बढ़िए",
    "toolkit.statusFull": "ढाल पूरी तरह तैयार 🛡️",
    "toolkit.count": "{total} में से {done} आदतें पूरी।",
    "toolkit.toastReset": "चेकलिस्ट रीसेट हो गई।",
    "toolkit.toastSaved": "सुरक्षा योजना डाउनलोड हो गई।",
    "toolkit.note1t": "ये नंबर अभी सेव कीजिए",
    "toolkit.note1b": "1930 · कार्ड पर लिखा बैंक का नंबर · 112 · परिवार का कोई भरोसेमंद सदस्य।",
    "toolkit.note2t": "तीन बातें जो ठगों को पसंद नहीं",
    "toolkit.note2b": "\"मैं बैंक को ख़ुद कॉल करूँगा।\" · \"मैं OTP कभी नहीं बताता।\" · \"लिखित में भेजिए।\"",
    "toolkit.note3t": "रुकने का नियम",
    "toolkit.note3b": "जो संदेश मिनटों में पैसा या गोपनीयता माँगे, वह ठगी है। एक रात रुककर सोचिए।",
    "plan.title": "मेरी साइबर सुरक्षा योजना",
    "plan.generated": "बनी {date} · {total} में से {done} आदतें पूरी",
    "plan.emergency": "इमरजेंसी कार्ड",
    "plan.emergencyBody": "साइबर ठगी (पैसा): 1930\nमहिला हेल्पलाइन: 1091\nइमरजेंसी: 112\nपोर्टल: https://cybercrime.gov.in\nफ़ोन चोरी / SIM: https://sancharsaathi.gov.in",
    "plan.golden": "गोल्डन आवर: 1930 -> बैंक -> cybercrime.gov.in। हर संदर्भ संख्या संभालकर रखिए।",
    "plan.never": "OTP, PIN या CVV कभी साझा न कीजिए। पैसे पाने के लिए PIN कभी नहीं लगता।",

    "share.eyebrow": "आगे भी भेजिए",
    "share.title": "जागरूकता कार्ड बनाइए",
    "share.sub": "जागरूकता एक-दूसरे से फैलती है। एक टिप चुनिए, कार्ड इमेज के रूप में डाउनलोड कीजिए और उस ग्रुप में भेजिए जहाँ आपका परिवार है।",
    "share.choose": "संदेश चुनिए",
    "share.download": "⬇️ कार्ड डाउनलोड",
    "share.share": "📤 साझा कीजिए",
    "share.copy": "📋 टेक्स्ट कॉपी",
    "share.note": "कार्ड यहीं बनते हैं — कुछ भी अपलोड नहीं होता।",
    "share.copied": "टिप कॉपी हो गई।",
    "share.downloaded": "कार्ड डाउनलोड हो गया — परिवार के ग्रुप में भेजिए।",
    "share.cardFail": "कार्ड नहीं बन सका।",
    "share.shareUnavailable": "यहाँ साझा करना उपलब्ध नहीं — टिप कॉपी कर दी गई।",
    "share.sig": "साइबर ठगी? 1930 पर कॉल कीजिए · cybercrime.gov.in",
    "share.cardFooter1": "साइबर ठगी? 1930 पर कॉल कीजिए",
    "share.cardFooter2": "cybercrime.gov.in  ·  गोल्डन आवर: 1930 → बैंक → पोर्टल",
    "share.cardFooter3": "🛡️ CyberShield — ठगी पहचानिए, ठगी से बचिए",
    "share.cardBadge": "साइबर जागरूकता",

    "footer.note": "यह एक स्वतंत्र जागरूकता परियोजना है, कोई सरकारी वेबसाइट नहीं। हेल्पलाइन नंबर और पोर्टल लिंक जैसे हैं वैसे दिए गए हैं — भरोसा करने से पहले cybercrime.gov.in पर मौजूदा जानकारी जाँच लीजिए।",

    "app.eyebrow": "एंड्रॉयड ऐप",
    "app.title": "CyberShield अपने फ़ोन पर इंस्टॉल कीजिए",
    "app.sub": "ऐप में यही गाइड ऑफ़लाइन मौजूद है — साथ में असली फ़ोन स्कैन। स्कैन सिर्फ़ एंड्रॉयड ऐप में चलता है: कोई वेबसाइट आपके फ़ोन में लगे ऐप नहीं देख सकती।",
    "app.download": "⬇️ ऐप डाउनलोड कीजिए (160 KB)",
    "app.meta": "APK · एंड्रॉयड 7+ · संस्करण 1.2",
    "app.scanOnly": "ऑन-डिवाइस स्कैन सिर्फ़ ऐप में चलता है।",
    "app.scanOnlyRest": "ब्राउज़र में आपको पाँच कदमों वाला मैन्युअल ऑडिट मिलता है।",
    "app.b1": "फ़ोन में छिपे, बाहर से इंस्टॉल किए और जोखिमभरे ऐप ढूँढता है",
    "app.b2": "SMS, स्क्रीन-ओवरले और एक्सेसिबिलिटी की उन पहुँचों को चिह्नित करता है जिनकी ठगी को ज़रूरत होती है",
    "app.b3": "पूरी तरह ऑफ़लाइन चलता है — APK के पास इंटरनेट की अनुमति ही नहीं है",
    "app.b4": "हिंदी और अंग्रेज़ी, इस साइट की तरह",
    "app.howTitle": "इंस्टॉल कैसे करें",
    "app.how1": "APK अपने एंड्रॉयड फ़ोन पर डाउनलोड कीजिए।",
    "app.how2": "उसे खोलिए और फ़ोन के पूछने पर \"अज्ञात ऐप इंस्टॉल करने दें\" की अनुमति दीजिए।",
    "app.how3": "इंस्टॉल कीजिए, खोलिए, फिर फ़ोन स्कैन → स्कैन शुरू कीजिए।",
    "app.caution": "APK स्वयं-हस्ताक्षरित है, इसलिए Play Protect चेतावनी दिखाएगा — यह सामान्य है। यह Play Store पर नहीं है।",
    "app.footerLink": "एंड्रॉयड ऐप पाइए",
    "footer.h1": "अगर पैसा चला गया",
    "footer.l1": "1930 पर कॉल कीजिए",
    "footer.l2": "cybercrime.gov.in",
    "footer.l3": "Sanchar Saathi (SIM और फ़ोन चोरी)",
    "footer.l4": "इमरजेंसी 112",
    "footer.h2": "और जानिए",
    "footer.b1": "ठगी लाइब्रेरी",
    "footer.b2": "मैसेज जाँच",
    "footer.b3": "सुरक्षा चेकलिस्ट",
    "footer.b4": "कार्ड साझा कीजिए",
    "footer.bottom1": "कोई कुकी नहीं। कोई एनालिटिक्स नहीं। कोई खाता नहीं। आपकी प्रगति सिर्फ़ इसी ब्राउज़र में रहती है।",
    "footer.bottom2": "उन सबके लिए जिन्होंने कभी \"गलत नंबर\" वाली कॉल उठाई है।",

    "scan.eyebrow": "घटना से पहले",
    "scan.title": "मेरा फ़ोन जाँचिए",
    "scan.sub": "ठगी अक्सर उस ऐप से शुरू होती है जो हफ़्तों पहले इंस्टॉल हुआ था। देखिए आपके फ़ोन पर असल में क्या है — छिपे ऐप, बाहर से इंस्टॉल हुए APK, और वे अनुमतियाँ जो आपके SMS या स्क्रीन तक पहुँच देती हैं।",
    "scan.webTitle": "ब्राउज़र आपके ऐप नहीं देख सकता",
    "scan.webBody": "ब्राउज़र सैंडबॉक्स में चलते हैं: किसी वेबसाइट को आपके इंस्टॉल ऐप की सूची देखने की अनुमति नहीं है, और यह अच्छी बात है। CyberShield का Android ऐप यह अनुमति स्पष्ट रूप से माँगता है और जाँच फ़ोन पर ही करता है — कुछ भी अपलोड नहीं होता। तब तक नीचे दी मैनुअल जाँच कीजिए; इससे ज़्यादातर वही समस्याएँ पकड़ में आती हैं।",
    "scan.manualTitle": "पाँच मिनट की मैनुअल जाँच",
    "scan.manual1t": "हर ऐप पर नज़र डालिए",
    "scan.manual1b": "Settings → Apps → See all apps खोलिए और धीरे-धीरे स्क्रॉल कीजिए। कोई अनजान नाम, सामान्य आइकन, या ऐसा ऐप देखिए जो आपको इंस्टॉल करना याद नहीं।",
    "scan.manual2t": "विशेष पहुँच जाँचिए",
    "scan.manual2b": "Settings → Apps → Special access। Accessibility, Device admin apps, Display over other apps और SMS खोलिए। यहाँ कोई अनजान ऐप आपकी स्क्रीन पढ़ सकता है, मैसेज देख सकता है या फ़ोन लॉक कर सकता है — उसे हटाइए।",
    "scan.manual3t": "Play Protect चलाइए",
    "scan.manual3b": "Play Store → प्रोफ़ाइल फ़ोटो → Play Protect → Scan। यह जाने-पहचाने ख़तरनाक ऐप पकड़ता है, पर सिर्फ़ वही जो Google ने पहले देखे हैं।",
    "scan.manual4t": "ऐप ड्रॉअर देखिए",
    "scan.manual4b": "छिपे ऐप अक्सर अपना आइकन छिपा देते हैं पर चलते रहते हैं। ऐप ड्रॉअर की तुलना Settings की ऐप सूची से कीजिए; जो Settings में है पर ड्रॉअर में नहीं, उसे ज़रूर देखिए।",
    "scan.manual5t": "अगर कुछ गड़बड़ लगे",
    "scan.manual5b": "एयरप्लेन मोड चालू कीजिए, ऐप अनइंस्टॉल कीजिए, फिर दूसरे डिवाइस से बैंक और UPI पासवर्ड बदलिए। पैसा चला गया हो तो तुरंत 1930 पर कॉल कीजिए।",
    "scan.nativeTitle": "फ़ोन पर जाँच",
    "scan.nativeReady": "यह बिल्ड आपके फ़ोन की ऐप सूची पढ़ सकता है। कुछ भी डिवाइस से बाहर नहीं जाता।",
    "scan.start": "जाँच शुरू कीजिए",
    "scan.again": "फिर जाँचिए",
    "scan.scanning": "जाँच चल रही है…",
    "scan.step1": "इंस्टॉल ऐप पढ़े जा रहे हैं",
    "scan.step2": "छिपे आइकन और बंद लॉन्चर जाँचे जा रहे हैं",
    "scan.step3": "अनुमतियाँ और विशेष पहुँच जाँची जा रही हैं",
    "scan.step4": "नतीजों का जोखिम तय हो रहा है",
    "scan.apps": "जाँचे गए ऐप",
    "scan.hidden": "छिपे",
    "scan.sideloaded": "बाहर से इंस्टॉल",
    "scan.risky": "ख़तरनाक पहुँच",
    "scan.scoreLabel": "जोखिम स्कोर",
    "scan.verdictLow": "साफ़ लगता है",
    "scan.verdictMedium": "एक नज़र डालिए",
    "scan.verdictHigh": "अभी कार्रवाई कीजिए",
    "scan.verdictLowBody": "कोई ज़्यादा ख़तरे वाला संकेत नहीं मिला। Play Protect चालू रखिए और कुछ नया इंस्टॉल करने के बाद फिर जाँचिए।",
    "scan.verdictMediumBody": "कुछ ऐप के पास ऐसी पहुँच है जो शायद ज़रूरी न हो। नीचे नतीजे देखिए और जो पहचान का न हो उसे हटा दीजिए।",
    "scan.verdictHighBody": "गंभीर संकेत मिले: कोई ऐप आपका टाइप किया हुआ पढ़ सकता है, SMS देख सकता है, या आपके ऐप ड्रॉअर से छिपा है। अभी डिस्कनेक्ट कीजिए और उसे हटाइए।",
    "scan.findings": "जाँच में क्या मिला",
    "scan.noFindings": "कुछ संदिग्ध नहीं",
    "scan.noFindingsBody": "आपके इंस्टॉल ऐप में कोई छिपा ऐप, अनजान इंस्टॉलर या ख़तरनाक अनुमति नहीं मिली।",
    "scan.sevHigh": "ज़्यादा",
    "scan.sevMedium": "मध्यम",
    "scan.sevLow": "कम",
    "scan.whyHidden": "लॉन्चर आइकन नहीं, पर ऐप इंस्टॉल है और बैकग्राउंड में चल सकता है।",
    "scan.whyDisabled": "ऐप का आइकन बंद कर दिया गया है, इसलिए वह ड्रॉअर से ग़ायब है पर चलता रहता है।",
    "scan.whySideload": "Play Store के बाहर से इंस्टॉल — कुछ ऐप के लिए सामान्य, ठगी और स्पाई ऐप के लिए आम।",
    "scan.whySms": "आपके SMS पढ़ या भेज सकता है — OTP वहीं आते हैं।",
    "scan.whyAccessibility": "Accessibility पहुँच स्क्रीन पर सब कुछ पढ़ सकती है और आपकी जगह टैप कर सकती है। बैंकिंग ट्रोजन ऐसे ही काम करते हैं।",
    "scan.whyAdmin": "डिवाइस एडमिन फ़ोन लॉक कर सकता है, डेटा मिटा सकता है, या ऐप अनइंस्टॉल करने से रोक सकता है।",
    "scan.whyNotif": "नोटिफ़िकेशन पहुँच हर नोटिफ़िकेशन पढ़ सकती है, OTP पॉप-अप सहित।",
    "scan.whyOverlay": "दूसरे ऐप के ऊपर दिख सकता है — बैंक ऐप के ऊपर नकली लॉगिन स्क्रीन दिखाने के लिए इस्तेमाल होता है।",
    "scan.whyInstall": "आपकी जानकारी के बिना दूसरे ऐप इंस्टॉल कर सकता है।",
    "scan.whyImpersonation": "बैंक या वॉलेट का नाम इस्तेमाल करता है पर Play Store से इंस्टॉल नहीं हुआ।",
    "scan.whyDebug": "आम फ़ोन पर किसी ऐप का डीबग बिल्ड असामान्य है।",
    "scan.whyContacts": "आपके संपर्क पढ़ सकता है — लोन ऐप ब्लैकमेल में इस्तेमाल होता है।",
    "scan.actionUninstall": "अनइंस्टॉल",
    "scan.actionInfo": "ऐप जानकारी",
    "scan.actionAccessibility": "Accessibility सेटिंग",
    "scan.actionAdmin": "डिवाइस एडमिन सेटिंग",
    "scan.actionNotifications": "नोटिफ़िकेशन पहुँच",
    "scan.limitsTitle": "यह जाँच क्या नहीं कर सकती",
    "scan.limits1": "यह अनुमान-आधारित जाँच है, एंटीवायरस नहीं। यह दिखावट, इंस्टॉलर और अनुमतियाँ देखती है; दूसरे ऐप के कोड के अंदर नहीं जा सकती।",
    "scan.limits2": "यह वही देखती है जो Android दिखाता है। root पहुँच वाला हमलावर पूरी तरह छिप सकता है।",
    "scan.limits3": "यह फ़ाइल, फ़ोटो या लिंक स्कैन नहीं करती। उनके लिए बैंक ऐप की जाँच और Play Protect इस्तेमाल कीजिए।",
    "scan.device": "{model} · Android {release} · {apps} ऐप",
    "scan.bridgeMissing": "इस बिल्ड में फ़ोन जाँच उपलब्ध नहीं।",
    "scan.error": "जाँच पूरी नहीं हो सकी। फिर कोशिश कीजिए या मैनुअल जाँच कीजिए।",
    "scan.lastScan": "पिछली जाँच: {time}",
    "scan.badge": "फ़ोन पर",
    "scan.webBadge": "वेब संस्करण",
    "toast.copied": "कॉपी हो गया।",
    "toast.copyFail": "कॉपी नहीं हो सका।",
    "toast.saved": "आपकी सूची में सेव हो गया।",
    "toast.removed": "सेव से हटा दिया।",
    "toast.cardDownloaded": "कार्ड डाउनलोड हो गया — परिवार के ग्रुप में भेजिए।",
    "toast.saveFail": "फ़ाइल सेव नहीं हो सकी।"
  }
};

/* ------------------------ Hindi content overlay -------------------------- */
/* Keyed by the ids in data.js. Every field you omit falls back to English.  */
const TRANSLATIONS = {
  hi: {
    help: {
      "money-lost": {
        label: "मेरे खाते से पैसे गए",
        title: "बिना अनुमति डेबिट / UPI ठगी",
        summary: "अभी कार्रवाई कीजिए। पहले 60 मिनट में बैंक के पास पैसा आगे जाने से पहले फ्रीज़ कराने का सबसे अच्छा मौक़ा होता है।",
        steps: [
          { time: "0–10 मिनट", title: "1930 पर कॉल कीजिए", body: "राष्ट्रीय साइबर-फ्रॉड हेल्पलाइन। कहिए: \"मेरी सहमति के बिना पैसे कट गए\", राशि, समय और UTR बताइए। पावती नंबर लिख लीजिए।" },
          { time: "0–10 मिनट", title: "अपने बैंक को कॉल कीजिए", body: "कार्ड पर छपा या बैंकिंग ऐप में दिया नंबर इस्तेमाल कीजिए — संदिग्ध संदेश वाला नंबर कभी नहीं। कार्ड या UPI ब्लॉक करने और लेन-देन को विवादित दर्ज करने को कहिए।" },
          { time: "10–30 मिनट", title: "cybercrime.gov.in पर शिकायत", body: "\"Report Financial Fraud\" चुनिए, स्क्रीनशॉट और UTR लगाइए, और 1930 की पावती अपलोड कीजिए। शिकायत नंबर संभालकर रखिए।" },
          { time: "उसी दिन", title: "लिखित में दीजिए", body: "शिकायत नंबर और छोटी समय-रेखा के साथ अपनी शाखा को ईमेल कीजिए। लिखित रिकॉर्ड ही रिफ़ंड की प्रक्रिया आगे बढ़ाता है।" },
          { time: "अगर कुछ न हो", title: "आगे बढ़ाइए", body: "बैंक के नोडल अधिकारी से बात कीजिए, फिर RBI ऑम्बड्समैन (cms.rbi.org.in) पर शिकायत कीजिए। RBI नियमों के तहत बैंक को अनधिकृत लेन-देन की शिकायत हल करनी होती है।" }
        ],
        keep: ["लेन-देन ID / UTR", "SMS और ऐप के स्क्रीनशॉट", "बैंक खाता और कार्ड की जानकारी", "आपका फ़ोन नंबर", "तारीख़, समय और राशि"],
        draft:
          "विषय: अनधिकृत लेन-देन — शिकायत और रोक लगाने का अनुरोध\n\n" +
          "महोदय/महोदया,\n\n" +
          "मेरे खाते ______ से ____/____/______ को ____ बजे मेरी सहमति के बिना रु. ______ काटे गए (UTR: ____________)।\n\n" +
          "मैंने साइबर-फ्रॉड हेल्पलाइन 1930 पर शिकायत दर्ज कराई है (पावती: ____________) और cybercrime.gov.in पर शिकायत की है (शिकायत नं.: ____________)।\n\n" +
          "अनुरोध है कि: (1) कार्ड/UPI पहुँच ब्लॉक की जाए, (2) लाभार्थी खाते पर रोक लगाई जाए, और (3) अनधिकृत इलेक्ट्रॉनिक लेन-देन के लिए RBI के शून्य-दायित्व नियमों के तहत विवादित राशि जमा की जाए।\n\n" +
          "संलग्न: स्क्रीनशॉट और लेन-देन का विवरण।\n\n" +
          "सादर,\nनाम:\nखाता सं.:\nमोबाइल:"
      },
      "otp-shared": {
        label: "मैंने OTP या PIN बता दिया",
        title: "किसी को OTP, PIN या CVV बता दिया",
        summary: "आपका खाता इस वक्त खुले में है। इसे ग़लती मानकर शर्म नहीं, चल रहे हमले की तरह संभालिए।",
        steps: [
          { time: "अभी", title: "पहुँच बंद कीजिए", body: "बैंक को कॉल करके कार्ड, UPI और नेट बैंकिंग ब्लॉक कराइए। सिर्फ़ PIN बदलना काफ़ी न हो सकता है — ठग नया पेई (payee) जोड़ चुका हो सकता है।" },
          { time: "10 मिनट के भीतर", title: "1930 पर कॉल", body: "बताइए कि जानकारी साझा हो गई है। अगर पैसा अभी नहीं गया है, तो बैंक उसे रोक सकता है।" },
          { time: "30 मिनट के भीतर", title: "पासवर्ड बदलिए", body: "किसी दूसरे भरोसेमंद डिवाइस से: बैंकिंग पासवर्ड, UPI PIN, ईमेल पासवर्ड। दो-चरणीय सत्यापन (2FA) चालू कीजिए।" },
          { time: "उसी दिन", title: "अनजान बदलाव जाँचिए", body: "नए पेई, नए डिवाइस, बदला गया ईमेल/मोबाइल देखिए। जो पहचान का न हो, हटा दीजिए।" },
          { time: "इसके बाद", title: "शिकायत दर्ज कीजिए", body: "cybercrime.gov.in → पैसा गया हो तो Report Financial Fraud, नहीं गया हो तो Report Other Cyber Crime। नंबर सेव रखिए।" }
        ],
        keep: ["कौन-सा OTP/PIN, कब बताया", "कॉलर का नंबर या ऐप", "बातचीत के स्क्रीनशॉट", "कोई भी डेबिट अलर्ट"],
        draft:
          "विषय: जानकारी लीक — खाता फ्रीज़ करने और जाँच का अनुरोध\n\n" +
          "महोदय/महोदया,\n\n" +
          "मैंने ____/____/______ को एक अनजान कॉलर को OTP/PIN बता दिया। मैंने अपना कार्ड/UPI ब्लॉक करा लिया है और पासवर्ड बदल दिए हैं।\n\n" +
          "अनुरोध है कि: (1) मेरे खाते में नए पेई और डिवाइस की जाँच की जाए, (2) किसी भी लंबित ट्रांसफ़र पर रोक रखी जाए, और (3) लिखित में पुष्टि दी जाए कि मेरी नई मंज़ूरी के बिना कोई डेबिट नहीं होगा।\n\n" +
          "1930 पावती: ____________\nसाइबर शिकायत नं.: ____________\n\nसादर,\nनाम:\nखाता सं.:\nमोबाइल:"
      },
      "upi-collect": {
        label: "कलेक्ट रिक्वेस्ट या QR स्कैन",
        title: "UPI कलेक्ट रिक्वेस्ट / QR कोड ठगी",
        summary: "कलेक्ट रिक्वेस्ट का मतलब है आपसे पैसे माँगे जा रहे हैं, मिल नहीं रहे। PIN डालते ही पैसा बाहर चला जाता है।",
        steps: [
          { time: "तुरंत", title: "अस्वीकार कीजिए", body: "UPI PIN मत डालिए। PIN डालने का मतलब हमेशा पैसा भेजना है — चाहे ऐप \"प्राप्त करना\" लिखे।" },
          { time: "अगर स्वीकार कर लिया", title: "1930 और बैंक को कॉल", body: "डेबिट की शिकायत कीजिए, UPI ब्लॉक कराइए और चार्जबैक (chargeback) के लिए कहिए। जितनी जल्दी, उतनी वसूली की उम्मीद।" },
          { time: "30 मिनट के भीतर", title: "पोर्टल पर शिकायत", body: "cybercrime.gov.in → Report Financial Fraud। माँगने वाले का UPI ID और स्क्रीनशॉट लगाइए।" },
          { time: "अगर दुकान का QR स्कैन किया", title: "दुकान और बैंक को बताइए", body: "असली QR के ऊपर नकली स्टिकर चिपकाना आम है। दुकानदार और बैंक को लिखित में बताइए।" }
        ],
        keep: ["रिक्वेस्ट का स्क्रीनशॉट", "UPI ID / व्यापारी का नाम", "डेबिट का UTR", "स्वीकार करने का समय"],
        draft:
          "विषय: धोखे से स्वीकार की गई UPI कलेक्ट रिक्वेस्ट — विवाद\n\n" +
          "महोदय/महोदया,\n\n" +
          "____/____/______ को मैंने यह सोचकर UPI कलेक्ट रिक्वेस्ट स्वीकार की कि पैसा आ रहा है। रु. ______ UPI ID ____________ को डेबिट हो गए (UTR: ____________)।\n\n" +
          "मैंने 1930 (पावती: ____________) और cybercrime.gov.in (शिकायत: ____________) पर शिकायत की है।\n\n" +
          "अनुरोध है कि लाभार्थी को फ्रीज़ किया जाए, चार्जबैक उठाया जाए और राशि जमा की जाए।\n\nसादर,\nनाम:\nUPI ID:\nमोबाइल:"
      },
      "hacked": {
        label: "मेरा अकाउंट हैक हो गया",
        title: "सोशल मीडिया, ईमेल या मैसेजिंग अकाउंट पर कब्ज़ा",
        summary: "अब हमलावर आपके नाम से आपके संपर्कों से बात कर रहा है। पहले उसे बाहर निकालिए, फिर उन लोगों को चेताइए जो आप पर भरोसा करते हैं।",
        steps: [
          { time: "पहले", title: "आधिकारिक रिकवरी इस्तेमाल कीजिए", body: "ऐप या साइट से ही: \"पासवर्ड भूल गए\" → \"फ़ोन/ईमेल तक पहुँच नहीं\" → पहचान सत्यापन। किसी के भेजे रिकवरी लिंक पर कभी न जाइए।" },
          { time: "फिर", title: "पहले ईमेल सुरक्षित कीजिए", body: "ईमेल सबकी मास्टर चाबी है। उसका पासवर्ड बदलिए, दूसरे सेशन हटाइए, 2FA चालू कीजिए, और ठग द्वारा जोड़े गए फ़ॉरवर्डिंग नियम देखिए।" },
          { time: "फिर", title: "अपने संपर्कों को चेताइए", body: "पोस्ट या मैसेज कीजिए: \"मेरा अकाउंट हैक हो गया था — उससे आए पैसे के किसी मैसेज पर ध्यान न दें।\" ठग चोरी के अकाउंट से लोन या इमरजेंसी के नाम पर ठगी करते हैं।" },
          { time: "शिकायत", title: "शिकायत दर्ज कीजिए", body: "cybercrime.gov.in → Report Other Cyber Crime → Social Media Account Hacking। प्लेटफ़ॉर्म का impersonation रिपोर्ट फ़ॉर्म भी भरिए।" },
          { time: "अगर पैसा गया", title: "इसे ठगी मानिए", body: "1930 और बैंक को कॉल कीजिए — चोरी हुए अकाउंट वाली ठगी अक्सर पैसे के ट्रांसफ़र पर ख़त्म होती है।" }
        ],
        keep: ["आपका यूज़रनेम / रजिस्टर्ड ईमेल", "नकली पोस्ट या मैसेज के स्क्रीनशॉट", "संदिग्ध लॉगिन की तारीख़ें", "कोई भी अनजान डिवाइस का नाम"],
        draft:
          "विषय: मेरा अकाउंट हैक हुआ और उससे मेरे संपर्कों को मैसेज जा रहे हैं\n\n" +
          "मेरे अकाउंट ____________ में ____/____/______ को बिना मेरी अनुमति के पहुँच बनी। मैंने प्लेटफ़ॉर्म की रिकवरी प्रक्रिया शुरू कर दी है और पासवर्ड बदल दिए हैं।\n\n" +
          "अनुरोध है कि उस अवधि के लॉगिन रिकॉर्ड सुरक्षित रखे जाएँ और पहुँच बहाल करने में सहायता दी जाए। उस समय में भेजे गए कोई भी संदेश मेरी ओर से नहीं थे।\n\nसादर,\nनाम:\nयूज़रनेम:\nमोबाइल:"
      },
      "phishing": {
        label: "मैंने लिंक खोला / जानकारी डाली",
        title: "फ़िशिंग लिंक, नकली ऐप या नकली वेबसाइट",
        summary: "मान लीजिए आपकी डाली जानकारी अब किसी के पास है। इस्तेमाल होने से पहले उसे बदलिए।",
        steps: [
          { time: "अभी", title: "रुकिए और डिस्कनेक्ट कीजिए", body: "पेज बंद कीजिए। दोबारा कुछ मत डालिए। लिंक से ऐप इंस्टॉल किया है तो उसे अनइंस्टॉल कीजिए और सुरक्षा स्कैन चलाइए।" },
          { time: "15 मिनट के भीतर", title: "पासवर्ड बदलिए", body: "उस खाते का और जहाँ भी वही पासवर्ड था। हो सके तो दूसरे डिवाइस से। 2FA चालू कीजिए।" },
          { time: "15 मिनट के भीतर", title: "पैसे सुरक्षित कीजिए", body: "बैंक को कॉल कीजिए, कार्ड की जानकारी दी है तो कार्ड ब्लॉक कराइए, UPI PIN रीसेट कीजिए। हर लेन-देन एक-एक करके देखिए।" },
          { time: "उसी दिन", title: "लिंक की शिकायत", body: "cybercrime.gov.in पर फ़िशिंग URL रिपोर्ट होते हैं। जिस ब्रांड का नाम लिया गया है उसे भी बताइए, और संदिग्ध SMS 1909 पर फ़ॉरवर्ड कीजिए।" }
        ],
        keep: ["पूरा लिंक / भेजने वाले का नंबर", "पेज का स्क्रीनशॉट", "आपने क्या डाला (पासवर्ड, कार्ड, OTP)", "डालने का समय"],
        draft:
          "विषय: फ़िशिंग पेज पर जानकारी डली — खाते पर निगरानी का अनुरोध\n\n" +
          "मैंने ____/____/______ को ____ बजे नकली वेबसाइट पर अपनी ____________ जानकारी डाल दी। इसके बाद मैंने पासवर्ड/PIN बदल दिया और 2FA चालू कर दिया है।\n\n" +
          "अनुरोध है कि मेरे खाते पर अनधिकृत पहुँच की निगरानी की जाए और उसके बाद शुरू किए गए कार्ड/UPI उपयोग को ब्लॉक किया जाए।\n\n1930 पावती: ____________\n\nसादर,\nनाम:\nखाता सं.:\nमोबाइल:"
      },
      "sextortion": {
        label: "कोई ब्लैकमेल कर रहा है",
        title: "सेक्सटॉर्शन, मॉर्फ्ड फ़ोटो या वीडियो कॉल ब्लैकमेल",
        summary: "यह आपके ख़िलाफ़ अपराध है, आपकी ग़लती नहीं। पैसा देने से यह कभी ख़त्म नहीं होता — इससे सिर्फ़ यह पक्का होता है कि आप आगे भी देंगे। आप अकेले नहीं हैं।",
        steps: [
          { time: "पहले", title: "पैसे मत दीजिए", body: "पैसा देना ठग के लिए और माँगने का संकेत है। जवाब देना बंद कीजिए। चैट मत मिटाइए — वह सबूत है।" },
          { time: "फिर", title: "अकाउंट बंद कीजिए", body: "पासवर्ड बदलिए, प्रोफ़ाइल निजी कीजिए, देखिए कि आपकी फ़्रेंड लिस्ट कौन देख सकता है, और अनजान लोगों के मैसेज रिक्वेस्ट बंद कीजिए।" },
          { time: "शिकायत", title: "cybercrime.gov.in पर दर्ज कीजिए", body: "\"Report Other Cyber Crime\" → Cyber Bullying / Stalking / Sextortion। स्क्रीनशॉट और प्रोफ़ाइल लिंक अपलोड कीजिए। गोपनीयता की माँग की जा सकती है।" },
          { time: "कॉल", title: "किसी से बात कीजिए", body: "1930 पर कॉल कीजिए, या 1091 (महिला हेल्पलाइन) या 1098 (चाइल्डलाइन, 18 से कम उम्र)। भरोसेमंद दोस्त या परिवार वाले से बात करने से यह बहुत आसान हो जाता है।" },
          { time: "अगर तस्वीरें/वीडियो हैं", title: "हटाने की माँग कीजिए", body: "प्लेटफ़ॉर्म पर बिना सहमति की निजी तस्वीरों के लिए इमरजेंसी रिपोर्टिंग होती है। हर प्रोफ़ाइल रिपोर्ट कीजिए; रिपोर्ट नंबर रखिए।" }
        ],
        keep: ["चैट और प्रोफ़ाइल के स्क्रीनशॉट", "अकाउंट हैंडल / नंबर", "पैसे की माँगें", "कोई भी कॉल रिकॉर्डिंग"],
        draft:
          "विषय: सेक्सटॉर्शन / ब्लैकमेल की शिकायत — गोपनीयता का अनुरोध\n\n" +
          "एक अनजान व्यक्ति मेरी निजी/मॉर्फ्ड तस्वीरें सार्वजनिक करने की धमकी देकर रु. ______ की माँग कर रहा है।\n\n" +
          "अकाउंट/हैंडल: ____________\nप्लेटफ़ॉर्म: ____________\nपहला संपर्क: ____/____/______\n\n" +
          "मैंने पैसा नहीं दिया है। अनुरोध है कि गोपनीयता बनाए रखी जाए और IT Act तथा BNS के ज़रिए कार्रवाई की जाए।\n\nसादर,\nनाम (अनुरोध पर गुप्त रखा जाए):\nमोबाइल:"
      },
      "job-scam": {
        label: "नौकरी या निवेश का ऑफ़र",
        title: "नकली नौकरी, टास्क से कमाई या 'गारंटीड' निवेश",
        summary: "तरीक़ा हमेशा एक ही है: भरोसा बनाने के लिए शुरू में छोटा भुगतान, फिर बड़ी जमा रकम ग़ायब।",
        steps: [
          { time: "तुरंत", title: "पैसे डालना बंद कीजिए", body: "जो नौकरी जॉइनिंग फ़ीस, सिक्योरिटी डिपॉज़िट, लैपटॉप फ़ीस या \"टास्क खोलने के लिए निवेश\" माँगे — वह ठगी है। असली नियोक्ता कभी नहीं माँगते।" },
          { time: "फिर", title: "कंपनी जाँचिए", body: "कंपनी की अपनी वेबसाइट पर जाकर वहीं दिए नंबर पर कॉल कीजिए — चैट वाला नंबर नहीं। \"कंपनी का नाम + ठगी\" सर्च कीजिए।" },
          { time: "अगर पैसा भेज दिया", title: "गोल्डन आवर में कार्रवाई", body: "1930 और बैंक को कॉल कीजिए, फिर UPI ID और चैट स्क्रीनशॉट के साथ cybercrime.gov.in पर शिकायत कीजिए।" },
          { time: "ग्रुप की शिकायत", title: "ग्रुप और प्रोफ़ाइल रिपोर्ट कीजिए", body: "WhatsApp/Telegram ग्रुप और ऐप को प्लेटफ़ॉर्म पर रिपोर्ट कीजिए, और भर्ती करने वाले की प्रोफ़ाइल जॉब साइट पर।" }
        ],
        keep: ["चैट स्क्रीनशॉट", "जिन UPI ID / बैंक खातों में पैसा भेजा", "ऐप या वेबसाइट का लिंक", "ऑफ़र लेटर / नकली ID कार्ड"],
        draft:
          "विषय: नकली नौकरी / निवेश ठगी — शिकायत\n\n" +
          "मुझसे ____________ (फ़ोन/Telegram) ने ____________ का ऑफ़र देकर संपर्क किया। मैंने \"फ़ीस/निवेश\" के नाम पर ______ लेन-देनों में रु. ______ भेजे।\n\n" +
          "इस्तेमाल किए गए UPI/बैंक विवरण: ____________\nऐप/वेबसाइट: ____________\n\n" +
          "मैंने 1930 (पावती: ____________) पर शिकायत की है। अनुरोध है कि खाते फ्रीज़ किए जाएँ और प्राथमिकी दर्ज की जाए।\n\nसादर,\nनाम:\nमोबाइल:"
      },
      "sim-theft": {
        label: "फ़ोन चोरी या SIM बदला",
        title: "चोरी हुआ फ़ोन, खोया SIM या अचानक नेटवर्क जाना",
        summary: "आपका SIM बैंक के OTP ले सकता है। सबसे पहले SIM ब्लॉक कराइए।",
        steps: [
          { time: "पहले", title: "SIM ब्लॉक कराइए", body: "दूसरे फ़ोन से अपने ऑपरेटर को कॉल करके SIM ब्लॉक कराइए। नया SIM सिर्फ़ आधिकारिक स्टोर से पहचान-पत्र दिखाकर लीजिए।" },
          { time: "फिर", title: "फ़ोन ब्लॉक कराइए", body: "Sanchar Saathi के CEIR (sancharsaathi.gov.in) पर चोरी का फ़ोन रिपोर्ट कीजिए ताकि वह सभी नेटवर्क पर बंद हो जाए। पुलिस शिकायत / e-FIR भी दर्ज कीजिए।" },
          { time: "फिर", title: "खाते लॉक कीजिए", body: "सुरक्षित डिवाइस से ईमेल और बैंकिंग पासवर्ड बदलिए। नए पेई देखिए और सभी सेशन लॉग आउट कीजिए। जहाँ हो सके, सिर्फ़ SMS वाले 2FA के बजाय ऐप-आधारित 2FA चुनिए।" },
          { time: "अगर पैसा गया", title: "1930 पर कॉल कीजिए", body: "SIM-स्वैप ठगी पैसे की ठगी है। गोल्डन आवर में शिकायत कीजिए।" }
        ],
        keep: ["IMEI नंबर", "SIM नंबर / ऑपरेटर", "पुलिस शिकायत नंबर", "आख़िरी ज्ञात जगह और समय"],
        draft:
          "विषय: चोरी हुआ फ़ोन / SIM — ब्लॉक करने और OTP दुरुपयोग रोकने का अनुरोध\n\n" +
          "मेरा फ़ोन (IMEI: ____________, मोबाइल: ____________) ____/____/______ को चोरी/खो गया। मैंने SIM ब्लॉक करा दिया है और CEIR पर रिपोर्ट कर दी है।\n\n" +
          "अनुरोध है कि उसके बाद OTP के ज़रिए हुई किसी भी पहुँच की निगरानी की जाए और उस समय के बाद जोड़े गए नए डिवाइस या पेई ब्लॉक किए जाएँ।\n\nपुलिस शिकायत नं.: ____________\n\nसादर,\nनाम:\nखाता सं.:"
      }
    },

    scams: {
      "upi-collect": {
        title: "UPI 'कलेक्ट रिक्वेस्ट'",
        blurb: "पैसे आने का दिखावा करके आपसे भुगतान माँगा जाता है।",
        how: [
          "आपकी पुरानी चीज़ ख़रीदने वाला कहता है कि वह पैसे भेज रहा है, और UPI कलेक्ट रिक्वेस्ट भेज देता है।",
          "उस रिक्वेस्ट में आपका PIN लगता है। स्वीकार करने पर पैसे कटते हैं — जमा कभी नहीं होते।",
          "ठग ग़ायब हो जाता है और पैसा म्यूल (mule) खातों से आगे निकल चुका होता है।"
        ],
        flags: [
          "पैसे \"पाने\" के लिए PIN माँगने वाली कोई भी रिक्वेस्ट",
          "जो ख़रीदार कैश ऑन डिलीवरी या एस्क्रो से मना करे",
          "जल्दी: \"फ़टाफ़ट approve कर दीजिए, मेरी ट्रेन है\"",
          "'payment successful' के नकली स्क्रीनशॉट"
        ],
        action: [
          "पैसे पाने के लिए UPI PIN कभी न डालिए",
          "अनजान कलेक्ट रिक्वेस्ट अस्वीकार कीजिए, फिर भेजने वाले को ब्लॉक कीजिए",
          "स्वीकार कर लिया हो तो स्क्रीनशॉट लेकर cybercrime.gov.in पर शिकायत कीजिए"
        ]
      },
      "qr-scam": {
        title: "दुकान पर नकली QR कोड",
        blurb: "काउंटर या बिल पर असली QR के ऊपर चिपका नकली स्टिकर।",
        how: [
          "ठग अपना QR असली QR के ऊपर चिपका देता है — अक्सर भीड़भाड़ वाली दुकान, पेट्रोल पंप या पार्किंग में।",
          "आप स्कैन करके भुगतान कर देते हैं, और दुकान कहती है कि पैसा नहीं आया।",
          "पैसे वाले का नाम जाँचना ही एकमात्र बचाव है।"
        ],
        flags: [
          "चिपकाया हुआ, चमकदार या टेढ़ा QR स्टिकर",
          "भुगतान पाने वाले का नाम दुकान से न मिले",
          "दुकानदार आपके फ़ोन से स्कैन करने की ज़िद करे",
          "अनजान से 'भुगतान का स्क्रीनशॉट' माँगना"
        ],
        action: [
          "PIN डालने से पहले भुगतान पाने वाले का नाम देखिए",
          "नकली QR की जानकारी दुकान और बैंक को दीजिए",
          "कैशियर से मिली राशि दिखाने को कहिए"
        ]
      },
      "fake-kyc": {
        title: "नकली KYC / खाता बंद होने का SMS",
        blurb: "\"आज खाता बंद हो जाएगा\" और एक लिंक। यह जानकारी चुराने का जाल है।",
        how: [
          "SMS या WhatsApp कहता है कि आपका KYC, PAN या आधार ख़त्म हो रहा है और खाता फ्रीज़ हो जाएगा।",
          "लिंक पर आपके बैंक जैसा दिखने वाला पेज खुलता है जो नेट-बैंकिंग की जानकारी, कार्ड डिटेल या OTP माँगता है।",
          "वही जानकारी तुरंत पैसा निकालने में इस्तेमाल होती है।"
        ],
        flags: [
          "घंटों में ख़त्म होने वाली समय-सीमा",
          "sbi-kyc-verify.online जैसे डोमेन वाला लिंक",
          "वेबसाइट पर कार्ड डिटेल या OTP माँगना",
          "किसी भी 10 अंकों के नंबर से भेजा गया संदेश"
        ],
        action: [
          "KYC लिंक कभी न खोलिए",
          "KYC स्थिति अपने बैंक के ऐप में देखिए",
          "SMS को 1909 पर फ़ॉरवर्ड करके डिलीट कीजिए"
        ]
      },
      "otp-call": {
        title: "OTP वाली फ़ोन कॉल",
        blurb: "एक विनम्र 'बैंक अधिकारी' जिसे ठगी रोकने के लिए बस एक नंबर चाहिए।",
        how: [
          "कॉलर खुद को बैंक, वॉलेट कंपनी या पुलिस का बताता है और कहता है कि ठगी हो रही है।",
          "वह आपकी ही जानकारी बोलकर भरोसा बनाता है, फिर 'लेन-देन रद्द करने' के लिए OTP माँगता है।",
          "वह OTP असल में उसके ट्रांसफ़र को मंज़ूरी दे रहा होता है।"
        ],
        flags: [
          "OTP माँगने वाला कोई भी व्यक्ति — कोई अपवाद नहीं",
          "बैंक जैसा दिखने के लिए बदला गया कॉलर ID",
          "लाइन पर बने रहने और परिवार को न बताने का दबाव",
          "'सपोर्ट' ऐप इंस्टॉल करने की माँग"
        ],
        action: [
          "फ़ोन काटकर कार्ड पर दिए नंबर पर कॉल कीजिए",
          "OTP, PIN, CVV या पासवर्ड कभी साझा न कीजिए",
          "बता दिया हो तो तुरंत 1930 पर कॉल कीजिए"
        ]
      },
      "digital-arrest": {
        title: "'डिजिटल अरेस्ट' वीडियो कॉल",
        blurb: "कैमरे पर नकली CBI/पुलिस, एक 'केस', और 'सत्यापन' के नाम पर पैसे की माँग।",
        how: [
          "कॉलर कहता है कि आपके नाम के पार्सल में ड्रग्स या नकली दस्तावेज़ मिले हैं, या आप मनी-लॉन्ड्रिंग केस में हैं।",
          "वह आपको नकली पुलिस बैकड्रॉप और वर्दी वाले 'अधिकारी' से वीडियो कॉल पर ले जाता है और जाली नोटिस दिखाता है।",
          "आपको कहा जाता है कि कॉल पर बने रहिए, किसी को न बताइए, और 'सरकारी सत्यापन खाते' में पैसे भेजिए।"
        ],
        flags: [
          "पुलिस वीडियो कॉल पर गिरफ़्तार या पूछताछ नहीं करती",
          "आपको परिवार से गोपनीय रखने को कहना",
          "सत्यापन के लिए कोई 'सरकारी खाता'",
          "वर्तनी की ग़लतियों वाले नोटिस जिनका केस नंबर जाँचा न जा सके"
        ],
        action: [
          "फ़ोन काट दीजिए। कोई केस नहीं है।",
          "तुरंत परिवार के किसी सदस्य को बताइए",
          "1930 और cybercrime.gov.in पर शिकायत कीजिए"
        ]
      },
      "task-job": {
        title: "टास्क / पार्ट-टाइम नौकरी ठगी",
        blurb: "वीडियो लाइक कीजिए, पैसा पाइए, फिर 'बड़े टास्क' के लिए निवेश कीजिए।",
        how: [
          "WhatsApp या Telegram 'भर्तीकर्ता' वीडियो लाइक या होटल रेटिंग के लिए ₹1,000–3,000 रोज़ का लालच देता है।",
          "छोटे भुगतान आते हैं जिससे भरोसा और जमा करने की आदत बनती है।",
          "'प्रीमियम टास्क' के लिए जमा माँगी जाती है; ऐप लाभ दिखाता है जो 'टैक्स' दिए बिना निकाला नहीं जा सकता।"
        ],
        flags: [
          "WhatsApp पर बिना माँगे आया नौकरी का ऑफ़र",
          "काम शुरू करने के लिए आपका भुगतान माँगना",
          "बिल्कुल नया ऐप या वेबसाइट",
          "और पैसा देने तक निकासी रुकी रहना"
        ],
        action: [
          "नौकरी पाने के लिए कभी पैसे न दीजिए",
          "चैट लिंक से ऐप इंस्टॉल न कीजिए",
          "ग्रुप रिपोर्ट कीजिए और cybercrime.gov.in पर शिकायत कीजिए"
        ]
      },
      "investment": {
        title: "नकली ट्रेडिंग / निवेश ऐप",
        blurb: "सुंदर डैशबोर्ड जो ऐसे मुनाफ़े दिखाते हैं जो हैं ही नहीं।",
        how: [
          "आपको 'स्टॉक टिप्स' ग्रुप में जोड़ा जाता है जहाँ नकली सदस्य मुनाफ़े के स्क्रीनशॉट डालते हैं।",
          "एक 'मेंटर' क्लोन ट्रेडिंग ऐप पर ले जाता है जहाँ आपकी जमा रकम बढ़ता हुआ बैलेंस दिखती है।",
          "निकासी के लिए फ़ीस, फिर टैक्स, फिर 'SEBI क्लीयरेंस' — हर बार और पैसा ग़ायब।"
        ],
        flags: [
          "गारंटीड रिटर्न, ज़ीरो रिस्क",
          "किसी व्यक्तिगत खाते या UPI ID में जमा",
          "Play Store / App Store पर ऐप न होना",
          "फ़ीस देने तक निकासी बंद"
        ],
        action: [
          "निवेश से पहले SEBI रजिस्ट्रेशन देखिए",
          "ऐप आधिकारिक स्टोर और ब्रोकर की साइट से जाँचिए",
          "1930 और cybercrime.gov.in पर शिकायत कीजिए; SEBI SCORES पर भी"
        ]
      },
      "lottery": {
        title: "लॉटरी, इनाम और रिवॉर्ड पॉइंट",
        blurb: "\"आपने जीता\" — ऐसे ड्रॉ में जिसमें आपने कभी हिस्सा ही नहीं लिया।",
        how: [
          "संदेश कहता है कि आपने लॉटरी, कार या टीवी शो के ड्रॉ में करोड़ जीते हैं।",
          "इनाम पाने के लिए प्रोसेसिंग फ़ीस, GST या कूरियर चार्ज देना होता है।",
          "हर भुगतान नई फ़ीस खोलता है। इनाम का कोई अस्तित्व नहीं होता।"
        ],
        flags: [
          "जिस ड्रॉ में आपने हिस्सा नहीं लिया",
          "इनाम पाने के लिए कोई भी फ़ीस",
          "ख़त्म होने से पहले 'रिवॉर्ड पॉइंट' का लिंक",
          "पहले ही आधार/PAN की फ़ोटो माँगना"
        ],
        action: [
          "डिलीट कीजिए और ब्लॉक कीजिए",
          "इनाम के लिए फ़ीस कभी न दीजिए",
          "नंबर 1909 पर रिपोर्ट कीजिए"
        ]
      },
      "loan-app": {
        title: "इंस्टेंट लोन ऐप का जाल",
        blurb: "मिनटों में ₹5,000, फिर कॉन्टैक्ट लिस्ट से ब्लैकमेल।",
        how: [
          "विज्ञापन बिना दस्तावेज़ तुरंत लोन का दावा करता है। ऐप संपर्क, गैलरी और SMS की अनुमति माँगता है।",
          "छोटी रकम दी जाती है और कुछ दिनों में ग़ैरक़ानूनी ब्याज़ पर वापसी की माँग होती है।",
          "अगर आप मना करें, तो ऑपरेटर आपके संपर्कों को कॉल करता है और मॉर्फ्ड फ़ोटो भेजता है।"
        ],
        flags: [
          "बिना कागज़ी कार्रवाई तुरंत मंज़ूरी",
          "संपर्क / गैलरी / SMS की अनुमति माँगना",
          "व्यक्तिगत खाते में भुगतान",
          "देने के कुछ दिनों में ही धमकियाँ"
        ],
        action: [
          "सिर्फ़ RBI-नियंत्रित लेंडर से लीजिए",
          "संपर्क और गैलरी की अनुमति न दीजिए",
          "1930 और cybercrime.gov.in पर शिकायत कीजिए; धमकियाँ सबूत के तौर पर रखिए"
        ]
      },
      "romance": {
        title: "रोमांस / 'गलत नंबर' दोस्ती",
        blurb: "हफ़्तों की गर्मजोशी, फिर एक 'इमरजेंसी' जिसमें पैसा चाहिए।",
        how: [
          "एक दोस्ताना अजनबी मैसेज करता है — अक्सर 'गलत नंबर', जो रोज़ की बातचीत बन जाता है।",
          "भरोसा बनने के बाद कहानी आती है: अस्पताल का बिल, गिफ़्ट पर कस्टम्स फ़ीस, अटका हुआ निवेश।",
          "भेजा गया पैसा लौटता नहीं; प्रोफ़ाइल में अक्सर चुराई हुई तस्वीरें होती हैं।"
        ],
        flags: [
          "अजनबी से तुरंत तेज़ लगाव",
          "वीडियो कॉल से बचने के बहाने",
          "पैसे, गिफ़्ट कार्ड या क्रिप्टो की कोई भी माँग",
          "'कस्टम्स में अटका' गिफ़्ट पार्सल"
        ],
        action: [
          "प्रोफ़ाइल की तस्वीरें रिवर्स-इमेज सर्च कीजिए",
          "जिसे आप मिले नहीं उसे पैसे कभी न भेजिए",
          "प्रोफ़ाइल रिपोर्ट कीजिए और किसी भरोसेमंद को बताइए"
        ]
      },
      "sextortion": {
        title: "वीडियो कॉल / सेक्सटॉर्शन ब्लैकमेल",
        blurb: "रिकॉर्ड की गई कॉल से पैसे की माँग।",
        how: [
          "किसी आकर्षक अजनबी से वीडियो कॉल निजी हो जाती है; कॉल रिकॉर्ड हो जाती है।",
          "कुछ ही मिनटों में स्क्रीनशॉट आते हैं, पैसे की माँग होती है और आपके संपर्कों को भेजने की धमकी मिलती है।",
          "पैसा देने से माँगें बढ़ती हैं — सामग्री उनके पास रहती है।"
        ],
        flags: [
          "बिना माँगे निजी वीडियो कॉल",
          "कॉल के तुरंत बाद माँग",
          "परिवार या नियोक्ता को भेजने की धमकी",
          "गिफ़्ट कार्ड, क्रिप्टो या UPI से भुगतान की माँग"
        ],
        action: [
          "पैसे मत दीजिए, और जवाब भी मत दीजिए",
          "सबूत मत मिटाइए — सब कुछ स्क्रीनशॉट कीजिए",
          "cybercrime.gov.in पर शिकायत कीजिए और 1930 पर कॉल कीजिए; किसी भरोसेमंद से बात कीजिए"
        ]
      },
      "phishing-mail": {
        title: "फ़िशिंग ईमेल या नकली इनवॉइस",
        blurb: "बिल्कुल सही दिखने वाला ईमेल, बस एक लिंक ग़लत।",
        how: [
          "ईमेल बैंक, कूरियर, टैक्स विभाग या सहकर्मी जैसा दिखता है, साथ में अटैचमेंट या लॉगिन बटन।",
          "पेज असली जैसा लगता है पर डोमेन थोड़ा अलग होता है (icici-verify.com, incometax-refund.in)।",
          "डाली गई जानकारी या कार्ड डिटेल तुरंत चुरा ली जाती है।"
        ],
        flags: [
          "ब्रांड से अलग भेजने वाले का डोमेन",
          "सामान्य संबोधन और अटपटी भाषा",
          "'invoice.zip' या '.html' जैसे अटैचमेंट",
          "सीधे ऐप की जगह लॉगिन लिंक"
        ],
        action: [
          "असली डोमेन पढ़ने के लिए लिंक पर हॉवर/लॉन्ग-प्रेस कीजिए",
          "ईमेल लिंक से कभी लॉगिन न कीजिए — ऐप खोलिए",
          "मेल रिपोर्ट कीजिए और ब्रांड के फ़िशिंग पते पर भेजिए"
        ]
      },
      "sim-swap": {
        title: "SIM स्वैप / SIM क्लोन",
        blurb: "फ़ोन का सिग्नल अचानक जाता है — और बैंक खाता ख़ाली हो जाता है।",
        how: [
          "ठग जाली पहचान या रिश्वत से दुकान से आपके नाम का डुप्लीकेट SIM निकलवा लेता है।",
          "आपका असली SIM बंद हो जाता है। डुप्लीकेट को आपके OTP मिलने लगते हैं।",
          "मिनटों में बैंक पासवर्ड रीसेट होकर पैसे ट्रांसफ़र हो जाते हैं।"
        ],
        flags: [
          "घंटों तक चलने वाला अचानक 'No service'",
          "SIM बदलने की माँग वाला अनचाहा SMS",
          "जो बैंक अलर्ट आपने नहीं कराए",
          "'SIM एक्टिवेशन' कोड फ़ॉरवर्ड करने की माँग वाली कॉल"
        ],
        action: [
          "तुरंत ऑपरेटर को कॉल कीजिए और SIM ब्लॉक कराइए",
          "एक्टिवेशन कोड किसी को फ़ॉरवर्ड न कीजिए",
          "Sanchar Saathi CEIR और अपने बैंक को रिपोर्ट कीजिए"
        ]
      }
    },

    quiz: {
      "q-kyc": {
        message: "प्रिय ग्राहक, आपका KYC आज ही ख़त्म हो रहा है और खाता बंद कर दिया जाएगा। तुरंत अपडेट कीजिए: http://sbi-kyc-verify.online",
        why: "घंटों की समय-सीमा, नकली डोमेन (sbi-kyc-verify.online, sbi.co.in नहीं) और लिंक से कार्रवाई का दबाव। बैंक KYC लिंक कभी नहीं भेजते।",
        tell: "डोमेन दाएँ से बाएँ पढ़िए — असली नाम .in/.com से ठीक पहले होता है।"
      },
      "q-upi-paid": {
        from: "आपका UPI ऐप",
        channel: "ऐप सूचना",
        message: "Blue Tokai Coffee, बेंगलुरु को ₹340 का भुगतान हुआ। UPI रेफ़ 412388905612। आपने नहीं किया? कार्ड के पीछे दिए नंबर पर कॉल कीजिए।",
        why: "यह आपके किए भुगतान से मेल खाता है, असली रेफ़रेंस नंबर देता है, और उस नंबर की ओर भेजता है जो आपके पास पहले से है — किसी लिंक की ओर नहीं।",
        tell: "असली अलर्ट लेन-देन बताते हैं; वे 'verify' करने को नहीं कहते।"
      },
      "q-lottery": {
        message: "बधाई! आपके नंबर ने KBC लकी ड्रॉ में ₹25,00,000 जीते हैं। इनाम पाने के लिए इस UPI ID पर ₹4,999 प्रोसेसिंग फ़ीस भेजिए।",
        why: "जिस ड्रॉ में आपने हिस्सा नहीं लिया, उसे जीता नहीं जा सकता, और कोई असली इनाम पहले पैसे नहीं माँगता। यह सबसे पुराना जाल है।",
        tell: "जिस 'इनाम' के लिए पैसे देने हों, वह इनाम नहीं, ख़रीद है।"
      },
      "q-amazon": {
        message: "आपका ऑर्डर 405-7721345-2201 रिसेप्शन डेस्क पर डिलीवर हो गया है। हमारे साथ ख़रीदारी के लिए धन्यवाद।",
        why: "कोई लिंक नहीं, कोई जल्दी नहीं, किसी जानकारी की माँग नहीं — बस आपके किए ऑर्डर की स्थिति।",
        tell: "स्थिति बताने वाले संदेश सूचित करते हैं। ठगी वाले निर्देश देते हैं।"
      },
      "q-otp-call": {
        from: "बैंक अधिकारी",
        channel: "फ़ोन कॉल",
        message: "\"मैं आपके बैंक की फ्रॉड टीम से बोल रहा हूँ। अभी आपके खाते से पैसे ट्रांसफ़र हो रहे हैं। रोकने के लिए जो 6 अंकों का OTP आया है, बता दीजिए।\"",
        why: "OTP ही ट्रांसफ़र को मंज़ूरी देता है। जिसे लेन-देन दिख रहा है उसे आपसे OTP पढ़वाने की ज़रूरत नहीं — और कोई बैंक कभी माँगता नहीं।",
        tell: "OTP आपके पैसे को कॉल करने वाले से बचाता है।"
      },
      "q-cbi": {
        from: "अज्ञात कॉलर",
        channel: "फ़ोन कॉल",
        message: "\"मैं CBI से बोल रहा हूँ। आपके नाम के पार्सल में ड्रग्स मिले हैं। अभी वीडियो कॉल पर आइए, परिवार को मत बताइए, और सरकारी सत्यापन खाते में ₹2 लाख भेजिए।\"",
        why: "एजेंसी का नाम, गोपनीयता और 'सरकारी खाते' में पैसा — तीनों साथ। पुलिस वीडियो कॉल पर जाँच नहीं करती और ट्रांसफ़र नहीं माँगती।",
        tell: "गोपनीयता ठगी की पहचान है, जाँच की नहीं।"
      },
      "q-task-job": {
        from: "HR प्रिया",
        channel: "WhatsApp",
        message: "नमस्ते! घर से काम: YouTube वीडियो लाइक करने पर ₹2,000 रोज़। शुरू करने के लिए यह ऐप इंस्टॉल कीजिए — पहला टास्क मुफ़्त!",
        why: "WhatsApp पर बिना माँगे आई नौकरी जो 'लाइक' के पैसे देती है और लिंक से ऐप इंस्टॉल कराती है। असली भुगतान की माँग दूसरे चरण में आती है।",
        tell: "टैप के ₹2,000 कोई नहीं देता — पर बहुत लोग यह जानने के लिए पैसे दे देते हैं।"
      },
      "q-electricity": {
        from: "बिजली विभाग",
        channel: "SMS",
        message: "प्रिय उपभोक्ता, बिल अपडेट न होने के कारण आज रात 9:30 बजे आपकी बिजली काट दी जाएगी। तुरंत 98XXXXXX21 पर कॉल कीजिए।",
        why: "कनेक्शन काटने की धमकी और कॉल करने के लिए मोबाइल नंबर — यह क्लासिक जाल है। विभाग फ़ोन पर भुगतान नहीं लेता, और बिल की स्थिति आपके अपने ऐप में होती है।",
        tell: "बिल अपने आधिकारिक ऐप में देखा जाता है, किसी अजनबी के नंबर पर नहीं।"
      },
      "q-parcel": {
        from: "इंडिया पोस्ट",
        channel: "SMS",
        message: "आपका पार्सल कस्टम्स में रुका है। ₹25 री-डिलीवरी फ़ीस यहाँ भेजिए: http://indiapost-redelivery.top/verify",
        why: "छोटी फ़ीस कार्ड डिटेल चुराने का चारा है, और .top सरकारी डोमेन नहीं है। असली कूरियर अपने ही ऐप या साइट से ट्रैकिंग देते हैं।",
        tell: "₹25 की 'फ़ीस' कभी ₹25 के बारे में नहीं होती — वह आपके कार्ड नंबर के बारे में होती है।"
      },
      "q-swiggy": {
        from: "Swiggy",
        channel: "ऐप सूचना",
        message: "आनंद स्वीट्स से आपका ऑर्डर रास्ते में है। 12 मिनट में पहुँचेगा। ऐप में ट्रैक कीजिए।",
        why: "अपेक्षित ऑर्डर, कोई बाहरी लिंक नहीं, जानकारी की माँग नहीं। 'ऐप में ट्रैक कीजिए' सुरक्षित तरीक़ा है।",
        tell: "सुरक्षित संदेश उसी ऐप में भेजते हैं जो आप पहले से इंस्टॉल रखते हैं।"
      }
    },

    checklist: {
      c1: "ईमेल, बैंकिंग और सोशल अकाउंट पर दो-चरणीय सत्यापन (2FA) चालू है।",
      c2: "मेरे ईमेल और बैंक के पासवर्ड अलग-अलग हैं — कहीं दोहराए नहीं गए।",
      c3: "1930 और मेरे बैंक का आधिकारिक नंबर मेरे संपर्कों में सेव हैं।",
      c4: "मुझे पता है कि OTP, PIN या CVV कोई नहीं माँगता — 'बैंक स्टाफ' भी नहीं।",
      c5: "मुझे पता है कि पैसे पाने के लिए PIN या QR स्कैन कभी नहीं लगता।",
      c6: "लॉगिन माँगने वाले किसी भी लिंक पर टैप करने से पहले मैं डोमेन देखता/देखती हूँ।",
      c7: "मैं ऐप सिर्फ़ Play Store / App Store से इंस्टॉल करता/करती हूँ, चैट लिंक से नहीं।",
      c8: "किसी 'सपोर्ट' कॉल के लिए मैं AnyDesk / TeamViewer कभी इंस्टॉल नहीं करूँगा/करूँगी।",
      c9: "मेरे फ़ोन पर स्क्रीन लॉक है और अपडेट नियम से लगते हैं।",
      c10: "संदिग्ध संदेशों का स्क्रीनशॉट और समय नोट करके ही मैं कुछ डिलीट करता/करती हूँ।",
      c11: "पैसे के किसी भी 'अर्जेंट' फ़ैसले से पहले मैं परिवार के एक सदस्य से बात करता/करती हूँ।",
      c12: "मुझे गोल्डन आवर का क्रम पता है: 1930 → बैंक → cybercrime.gov.in।"
    },

    tips: {
      otp: {
        title: "OTP का नियम",
        body: "कोई बैंक, वॉलेट, डिलीवरी एजेंट या पुलिस अधिकारी आपसे OTP कभी नहीं माँगेगा।\nOTP आपके पैसे को उसी व्यक्ति से बचाता है जो उसे माँग रहा है।"
      },
      golden: {
        title: "गोल्डन आवर",
        body: "UPI या कार्ड ठगी में गया पैसा अभी भी फ्रीज़ हो सकता है — पर सिर्फ़ तेज़ी से।\n1930 → बैंक → cybercrime.gov.in। संदर्भ नंबर संभालकर रखिए।"
      },
      collect: {
        title: "कलेक्ट रिक्वेस्ट = भुगतान नहीं",
        body: "UPI कलेक्ट रिक्वेस्ट का मतलब है आपसे भुगतान माँगा जा रहा है। PIN डालते ही पैसा बाहर जाता है।\nपैसे पाने के लिए PIN या QR स्कैन कभी नहीं लगता।"
      },
      arrest: {
        title: "वीडियो कॉल पर गिरफ़्तारी नहीं",
        body: "'डिजिटल अरेस्ट' जैसी कोई चीज़ नहीं है। पुलिस WhatsApp पर पूछताछ, गोपनीयता या 'सरकारी खाते' में पैसे नहीं माँगती।\nफ़ोन काटिए और किसी को बताइए।"
      },
      domain: {
        title: "डोमेन पढ़िए",
        body: "लिंक आपके बैंक जैसा दिख सकता है और फिर भी नकली हो।\nदाएँ से बाएँ पढ़िए: असली नाम .com, .in या .gov.in से ठीक पहले होता है। sbi-kyc-verify.online, sbi.co.in नहीं है।"
      },
      job: {
        title: "नौकरी में पैसे नहीं लगते",
        body: "कोई असली नियोक्ता जॉइनिंग फ़ीस, डिपॉज़िट या 'टास्क निवेश' नहीं माँगता।\nअगर कमाने के लिए पहले पैसे देने हों, तो वह नौकरी नहीं है।"
      }
    },

    rules: [
      { label: "बनावटी जल्दबाज़ी", tip: "असली संस्थाएँ लिखित में दिन या हफ़्ते देती हैं — फ़ोन पर मिनट नहीं।" },
      { label: "KYC / खाता सत्यापित करने का जाल", tip: "बैंक लिंक से KYC नहीं माँगते। अपने बैंकिंग ऐप में देखिए।" },
      { label: "लिंक / शॉर्टलिंक मौजूद", tip: "डोमेन उल्टा पढ़िए: असली नाम .com, .in या .gov.in से ठीक पहले होता है।" },
      { label: "OTP / PIN / कार्ड डिटेल की माँग", tip: "किसी बैंक, वॉलेट, पुलिस या डिलीवरी कंपनी को आपका OTP या PIN कभी नहीं चाहिए।" },
      { label: "इनाम या लॉटरी का चारा", tip: "जिस इनाम के लिए फ़ीस देनी हो, वह इनाम नहीं है। डिलीट कीजिए।" },
      { label: "ऐप इंस्टॉल या स्क्रीन शेयर कराना", tip: "स्क्रीन शेयर करने का मतलब बैंक खाता सौंप देना। कोई असली सपोर्ट ऐसा नहीं माँगता।" },
      { label: "पुलिस / कानूनी धमकी", tip: "अदालत और पुलिस आधिकारिक माध्यम से लिखित में बात करती हैं, WhatsApp पर नहीं।" },
      { label: "गारंटीड मुनाफ़े का दावा", tip: "गारंटीड रिटर्न नहीं होता। कोई भी जमा करने से पहले SEBI रजिस्ट्रेशन देखिए।" },
      { label: "नौकरी / कमाई का ऑफ़र", tip: "असली नियोक्ता पैसे नहीं माँगता और चैट लिंक से ऐप इंस्टॉल नहीं कराता।" },
      { label: "बिल या पार्सल का चारा", tip: "डिलीवरी और बिल सिर्फ़ आधिकारिक ऐप या साइट पर ट्रैक कीजिए।" },
      { label: "पैसे भेजने / स्कैन करने की माँग", tip: "UPI PIN सिर्फ़ पैसे भेजने के लिए लगता है, पाने के लिए कभी नहीं।" },
      { label: "गोपनीयता की माँग", tip: "परिवार से बात छिपाने का कोई भी निर्देश सबसे मज़बूत ठगी संकेत है।" },
      { label: "सामान्य संबोधन", tip: "असली भेजने वाले आमतौर पर आपका नाम और संदर्भ नंबर लिखते हैं।" },
      { label: "चैट ऐप पर ले जाना", tip: "बैंक, पुलिस और सरकारी दफ़्तर WhatsApp ग्रुप पर काम नहीं करते।" }
    ],

    samples: [
      "प्रिय ग्राहक, आज रात आपकी बिजली काट दी जाएगी। बिल अपडेट करने के लिए तुरंत 98XXXXXX21 पर कॉल कीजिए।",
      "बधाई! घर से काम के लिए आप चुने गए हैं। रोज़ ₹3,000 कमाइए। यह ऐप इंस्टॉल कीजिए: http://quick-earn.top",
      "मैं CBI से बोल रहा हूँ। आपके नाम के पार्सल में ड्रग्स मिले हैं। कॉल पर बने रहिए, परिवार को मत बताइए, सत्यापन के लिए ₹1,50,000 भेजिए।",
      "आपका KYC ख़त्म हो गया है। खाता दोबारा सत्यापित करने के लिए यहाँ क्लिक कीजिए: http://sbi-kyc-verify.online"
    ]
  }
};

/* ------------------------------ runtime --------------------------------- */
const SUPPORTED_LANGS = ["en", "hi"];

/** Merge English base data with a language overlay, keyed by id. */
function localizedContent(lang) {
  const overlay = TRANSLATIONS[lang];

  const mergeById = (base, map) =>
    base.map((item) => (map && map[item.id] ? { ...item, ...map[item.id] } : { ...item }));

  const mergeByIndex = (base, list) =>
    base.map((item, i) => (list && list[i] ? { ...item, ...list[i] } : { ...item }));

  // Checklist entries translate to a bare string rather than a field map.
  const checklistMap = overlay && overlay.checklist;
  const checklist = CHECKLIST.map((item) => {
    const text = checklistMap && checklistMap[item.id];
    return typeof text === "string" ? { ...item, text } : { ...item };
  });

  return {
    help: mergeById(HELP_SCENARIOS, overlay && overlay.help),
    scams: mergeById(SCAMS.concat(EXTRA_SCAMS || []), overlay && overlay.scams),
    quiz: mergeById(QUIZ.concat(EXTRA_QUIZ || []), overlay && overlay.quiz),
    checklist,
    tips: mergeById(SHARE_TIPS, overlay && overlay.tips),
    rules: mergeByIndex(DECODER_RULES, overlay && overlay.rules),
    samples: (overlay && overlay.samples) || DECODE_SAMPLES
  };
}

/** Look up a UI string, falling back to English, then to the key itself. */
function t(key, lang, vars) {
  const dict = UI_TEXT[lang] || UI_TEXT.en;
  let out = dict[key] !== undefined ? dict[key] : UI_TEXT.en[key] !== undefined ? UI_TEXT.en[key] : key;
  if (vars) {
    Object.keys(vars).forEach((name) => {
      out = out.split("{" + name + "}").join(String(vars[name]));
    });
  }
  return out;
}

/** Translate every element carrying a data-i18n* attribute. */
function applyStaticText(lang) {
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.dataset.i18n, lang);
  });
  document.querySelectorAll("[data-i18n-ph]").forEach((el) => {
    el.setAttribute("placeholder", t(el.dataset.i18nPh, lang));
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    el.setAttribute("aria-label", t(el.dataset.i18nAria, lang));
  });
  document.documentElement.lang = lang;
  document.title = t("meta.title", lang);
}
