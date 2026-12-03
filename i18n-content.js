/* ==========================================================================
   i18n content for Phase 2–4
   --------------------------------------------------------------------------
   Loaded after i18n.js and before app.js. Adds the UI strings for crime
   categories, the password lab, learning paths, the dashboard, the incident
   response kit, the offline assistant and community contributions, plus the
   Hindi overlays for the extra crimes and quiz questions in data.js.

   Same contract as i18n.js: English is the fallback, so a missing Hindi key
   degrades to English rather than breaking a screen.
   ========================================================================== */

Object.assign(UI_TEXT.en, {
  "nav.learn": "Learn",
  "nav.assistant": "Assistant",

  /* ---- library categories ---- */
  "lib.catTitle": "Crime categories",
  "lib.catSub": "Six families cover almost every case in this library. Pick one to see only those crimes.",
  "lib.catAria": "Filter crimes by category",
  "lib.count": "{n} crimes",
  "lib.prevent": "Prevention",
  "lib.showAll": "Show everything",
  "cat.payments.title": "UPI & payments",
  "cat.payments.desc": "Collect requests, QR codes, silent autopay mandates and \"refund\" tricks that move money out of your account.",
  "cat.payments.prevent": "Never approve a collect request to receive money, and check Autopay in your UPI app every month.",
  "cat.banking.title": "Banking & cards",
  "cat.banking.desc": "KYC links, OTP calls, card and net-banking phishing, and fake bank emails that copy the real thing.",
  "cat.banking.prevent": "Never enter card or net-banking details from a link. Type the bank's address or use its app.",
  "cat.impostor.title": "Impersonation",
  "cat.impostor.desc": "Fake police and CBI calls, fake customer care, cloned voices and deepfake video.",
  "cat.impostor.prevent": "Verify by calling back on a number you already have. No agency asks for secrecy or money on a call.",
  "cat.money.title": "Jobs & investments",
  "cat.money.desc": "Task and part-time job scams, trading groups, lottery fees and predatory loan apps.",
  "cat.money.prevent": "A job never charges you, and guaranteed returns do not exist. Check SEBI registration before investing.",
  "cat.social.title": "Social & harassment",
  "cat.social.desc": "Romance scams and sextortion — trust built for weeks, then a demand for money or photos.",
  "cat.social.prevent": "Never pay an extortion demand, and never send intimate images to someone you have not met.",
  "cat.devices.title": "Devices & accounts",
  "cat.devices.desc": "SIM swaps and account takeovers that cut you off from your own number and logins.",
  "cat.devices.prevent": "Watch for a sudden loss of signal, and keep 2FA in an authenticator app rather than SMS.",

  /* ---- password lab ---- */
  "pw.title": "Password lab",
  "pw.sub": "Length beats complexity. Test a made-up password here — never type a real one.",
  "pw.label": "Test a made-up password",
  "pw.ph": "e.g. purple-mango-train-42",
  "pw.warn": "Nothing you type is stored or sent. This page makes no network calls.",
  "pw.score0": "Very weak",
  "pw.score1": "Weak",
  "pw.score2": "Okay",
  "pw.score3": "Strong",
  "pw.score4": "Excellent",
  "pw.entropy": "{bits} bits of entropy",
  "pw.crack": "A guessing machine would need about {time}.",
  "pw.instant": "no time at all",
  "pw.sec": "{n} seconds",
  "pw.min": "{n} minutes",
  "pw.hr": "{n} hours",
  "pw.day": "{n} days",
  "pw.yr": "{n} years",
  "pw.century": "{n} centuries",
  "pw.forever": "longer than the universe has existed",
  "pw.gen": "Generate a strong password",
  "pw.pass": "Generate a passphrase",
  "pw.copy": "Copy",
  "pw.copied": "Copied — keep it in a password manager.",
  "pw.rules": "Three rules that matter more than the rest",
  "pw.r1": "One unique passphrase for email and banking. If your email falls, every password reset falls with it.",
  "pw.r2": "Turn on two-factor authentication: an authenticator app or a passkey, not SMS where you have a choice.",
  "pw.r3": "Use a password manager so you only ever memorise one strong passphrase.",
  "pw.breach": "Check breaches at haveibeenpwned.com with your email only — never type a password there.",
  "pw.hint": "Four random words beat \"P@ssw0rd!\" every time.",

  /* ---- learning paths ---- */
  "learn.eyebrow": "Guided paths",
  "learn.title": "Learn in the right order",
  "learn.sub": "Pick the path that sounds like you. Each step opens the section that teaches it, and your progress stays on this device.",
  "learn.level.starter": "Starter",
  "learn.level.core": "Everyday",
  "learn.level.guide": "For families",
  "learn.level.advanced": "Advanced",
  "learn.progress": "{done} of {total} steps done",
  "learn.mark": "Mark \"{title}\" done",
  "learn.dashboard": "Your dashboard",
  "dash.checklist": "Checklist",
  "dash.quiz": "Best quiz",
  "dash.saved": "Saved crimes",
  "dash.scans": "Phone scans",
  "dash.modules": "Steps done",
  "dash.focus": "Do this next",
  "dash.focusChecklist": "Finish the safety checklist — {pct}% done.",
  "dash.focusQuiz": "Take the scam quiz to see what still trips you.",
  "dash.focusScan": "Run a phone scan in the Android app.",
  "dash.focusPath": "Start a learning path above.",
  "dash.focusDone": "You are in good shape. Re-run the quiz monthly.",
  "dash.note": "Counted from this browser's saved progress only. Nothing is tracked or uploaded.",
  "dash.watch": "Worth reading this week",
  "dash.watchSub": "Curated from this library — not live statistics.",
  "dash.open": "Open",
  "learn.kit": "Incident response kit",
  "learn.kitSub": "Three files to keep ready before anything happens. They are generated here, from this page.",
  "kit.first": "First hour card",
  "kit.firstDesc": "Who to call, in what order, and the references to note down.",
  "kit.evidence": "Evidence checklist",
  "kit.evidenceDesc": "What to screenshot, download and write down while it is fresh.",
  "kit.escalate": "Bank escalation letter",
  "kit.escalateDesc": "A written complaint template for your bank, and the RBI Ombudsman step.",
  "kit.download": "⬇️ Download",
  "kit.saved": "Saved to your downloads.",
  "kit.cardTitle": "CYBERSHIELD — THE FIRST HOUR",
  "kit.cardBody": "If money has left your account, do this in order.\n\n1. Call 1930 (national cyber-fraud helpline).\n   Note the acknowledgement number they give you.\n\n2. Call your bank using the number on your card or in the app.\n   Ask to block the card / UPI and to dispute the debit.\n\n3. File on cybercrime.gov.in -> \"Report Financial Fraud\".\n   Upload screenshots, the UTR and your 1930 acknowledgement.\n\n4. Email your branch the complaint plus every reference number.\n\n5. If the bank does not reverse the debit, escalate to the\n   RBI Ombudsman (https://rbiapp.rbi.org.in).\n\nKeep: transaction SMS, UTR, screenshots, complaint IDs.\nEvery hour counts — the first freeze is what stops the money.",
  "kit.evidenceTitle": "CYBERSHIELD — EVIDENCE CHECKLIST",
  "kit.evidenceBody": "Collect these while the details are fresh.\n\n[ ] Screenshot of the message, call log or chat\n[ ] The sender's number, email address or profile link\n[ ] Bank SMS with the amount, date and UTR / reference number\n[ ] Screenshots of the payment, mandate or collect request\n[ ] Names of any app you were asked to install\n[ ] Your written timeline: what happened, when, in what order\n[ ] Complaint / acknowledgement numbers from 1930 and the bank\n[ ] Any call recording or voice note you still have\n\nDo not delete the chat or the app before the complaint is filed.\nSave a copy somewhere that is not only on the affected phone.",
  "kit.escalateTitle": "CYBERSHIELD — COMPLAINT TO BANK",
  "kit.escalateBody": "To: The Branch Manager / Grievance Redressal Officer\nSubject: Unauthorised transaction — request for reversal and freeze\n\nDear Sir/Madam,\n\nI am writing about an unauthorised debit on my account\n[account number ending XXXX] on [date] for [amount].\n\nThe transaction reference / UTR is [UTR]. I did not authorise\nthis payment and I have not received any goods or service in\nreturn. I reported it to the 1930 helpline on [date]; the\nacknowledgement number is [number]. The complaint on\ncybercrime.gov.in is [number].\n\nI request that you:\n1. treat this as an unauthorised electronic transaction,\n2. freeze the beneficiary account and initiate a chargeback,\n3. confirm the reversal timeline in writing.\n\nUnder RBI's limited-liability framework for unauthorised\nelectronic transactions, a customer who reports promptly is\nnot liable for the loss. Please confirm receipt of this\ncomplaint and provide a complaint number.\n\nYours sincerely,\n[name]\n[phone] [email]\n\nIf there is no response within 30 days, escalate to the RBI\nOmbudsman at https://rbiapp.rbi.org.in with this complaint number.",

  /* ---- assistant ---- */
  "ai.eyebrow": "Ask, don't guess",
  "ai.title": "Cyber awareness assistant",
  "ai.sub": "Describe what happened in your own words. Answers come from this guide's library, on this device.",
  "ai.badge": "Offline",
  "ai.note": "Runs entirely in your browser: keyword matching over this site's own content. No AI service, no API key, nothing you type leaves your device.",
  "ai.ph": "e.g. someone asked for my OTP and I shared it",
  "ai.send": "Ask",
  "ai.suggest": "Try one of these",
  "ai.s1": "I shared an OTP, what now?",
  "ai.s2": "Money was debited from my account",
  "ai.s3": "Someone is blackmailing me with a video",
  "ai.s4": "A caller said he was from CBI",
  "ai.s5": "How do I make my accounts safer?",
  "ai.open": "Open the related guide",
  "ai.you": "You",
  "ai.answerLabel": "Guide answer",

  "kb.money": "Act in this order: call 1930, then your bank to freeze the card or UPI and dispute the debit, then file on cybercrime.gov.in. Keep the UTR, the bank SMS and every acknowledgement number — that is what a chargeback needs. The first hour matters most.",
  "kb.otp": "Never share an OTP, PIN or CVV — no bank, police officer or delivery agent needs it. If you already shared one: call 1930, ask your bank to block the card or UPI, change your banking password, and check for new payees or mandates.",
  "kb.kyc": "A KYC link is the most common phishing bait, and banks never ask you to re-verify through a link in an SMS. Open the bank's own app or walk into a branch. If you already entered details, call 1930 and get the account frozen.",
  "kb.job": "A real job never charges a joining fee, deposit or \"task investment\". Task scams pay a little first, then demand more. Stop paying, keep the chat as evidence, and report the UPI IDs to 1930.",
  "kb.investment": "Guaranteed returns, a \"mentor\", a private app and profits you cannot withdraw are one scam with four faces. Check SEBI registration, never deposit into a personal account, and report on cybercrime.gov.in and SEBI SCORES.",
  "kb.loan": "If a loan app threatens you over your contacts or photos, do not pay — paying never ends it. Revoke contacts and storage permissions, uninstall it, file on cybercrime.gov.in and report the app to RBI Sachet. Their extortion is the crime, not your shame.",
  "kb.arrest": "No police, CBI, customs or court conducts business on a video call, demands secrecy or takes money for \"verification\". Hang up. Real notices arrive in writing. Report the number to 1930 and cybercrime.gov.in.",
  "kb.sextortion": "Do not pay and do not send anything more — payment restarts the demand. Stop replying, screenshot everything, report the profile, and file on cybercrime.gov.in. Ask someone you trust to sit with you; this is extortion and the law is on your side.",
  "kb.collect": "A collect request or QR code only takes money — it never gives. Never enter your PIN to receive money. Decline it, and if you approved one by mistake, call 1930 immediately.",
  "kb.hacked": "Change the password from a device you trust, sign out all sessions, then turn on two-factor authentication and check your recovery email and phone. For WhatsApp, re-register and warn your contacts; for Instagram, run the in-app security check. Report the takeover to the platform.",
  "kb.sim": "If your SIM goes dead unexpectedly, treat it as a possible SIM swap: call the operator from another phone, block the SIM, check your bank for new payees or mandates, and report on Sanchar Saathi. A stolen phone means blocking the SIM, the IMEI and every app session.",
  "kb.support": "Real support does not need remote access to your screen. Fake helpline numbers sit in search ads and comment sections. Use only the number on your card or in the official app — and if you already shared your screen or entered your PIN, call 1930.",
  "kb.deepfake": "A cloned voice or face proves nothing now. Hang up and call the person back on the number you already have. Agree on a family phrase only you know, and never send money because a voice sounded right.",
  "kb.password": "Use one long passphrase for email and banking, a different one everywhere else, and a password manager to hold them. Turn on an authenticator app or passkey. The Password lab on this page can test a made-up one.",
  "kb.phishing": "Do not click, and do not \"check\" the link from the message itself. Open the service's own app or type its address. If you already entered details, change that password now, enable 2FA, and call 1930 if money moved.",
  "kb.report": "Money: call 1930 and file on cybercrime.gov.in. Threats or harassment: 112 or cybercrime.gov.in. SIM or phone theft: Sanchar Saathi and your operator. If your bank refuses to reverse a fraudulent debit: the RBI Ombudsman.",
  "kb.fallback": "I could not match that to a specific guide yet. Try words like OTP, refund, loan, job, police call, blackmail or password — or open the scam library and tap the closest card. If money has already moved, call 1930 now.",

  /* ---- community ---- */
  "com.title": "Community contributions",
  "com.sub": "Seen a scam this guide misses? Send it to the project on GitHub. Issues are public, so leave out names, phone numbers and account details.",
  "com.report": "Report a scam pattern",
  "com.fix": "Suggest a correction",
  "com.repo": "View the project",
  "com.note": "Opens a pre-filled GitHub issue — nothing is submitted from this page.",
  "com.reportTitle": "Scam report: ",
  "com.reportBody": "**What happened**\n\n\n**Where** (call / SMS / WhatsApp / app):\n\n\n**Red flags**\n\n\n**What would have helped you spot it earlier?**\n\n\n---\nPlease do not include personal details, phone numbers or account numbers.",
  "com.fixTitle": "Correction: ",
  "com.fixBody": "**Page or section**\n\n\n**What is wrong**\n\n\n**Correct information and source**\n\n\n---\nPlease do not include personal details."
});

Object.assign(UI_TEXT.hi, {
  "nav.learn": "सीखिए",
  "nav.assistant": "सहायक",

  "lib.catTitle": "अपराध की श्रेणियाँ",
  "lib.catSub": "इस लाइब्रेरी का लगभग हर मामला इन छह श्रेणियों में आता है। किसी एक को चुनिए और सिर्फ़ वही ठगियाँ देखिए।",
  "lib.catAria": "अपराध को श्रेणी से छाँटिए",
  "lib.count": "{n} ठगियाँ",
  "lib.prevent": "बचाव",
  "lib.showAll": "सब दिखाइए",
  "cat.payments.title": "UPI और भुगतान",
  "cat.payments.desc": "कलेक्ट रिक्वेस्ट, QR कोड, चुपचाप बन जाने वाले ऑटोपे मैंडेट और \"रिफ़ंड\" के बहाने खाते से पैसा निकालने की तरकीबें।",
  "cat.payments.prevent": "पैसा लेने के लिए कभी कलेक्ट रिक्वेस्ट स्वीकार मत कीजिए, और हर महीने UPI ऐप में Autopay जाँचिए।",
  "cat.banking.title": "बैंकिंग और कार्ड",
  "cat.banking.desc": "KYC लिंक, OTP कॉल, कार्ड और नेट-बैंकिंग फ़िशिंग, और असली जैसे दिखने वाले नकली बैंक ईमेल।",
  "cat.banking.prevent": "किसी लिंक से कार्ड या नेट-बैंकिंग की जानकारी मत डालिए। बैंक का पता ख़ुद टाइप कीजिए या उसका ऐप खोलिए।",
  "cat.impostor.title": "प्रतिरूपण",
  "cat.impostor.desc": "नकली पुलिस और CBI कॉल, नकली कस्टमर केयर, किसी की नकल की हुई आवाज़ और डीपफ़ेक वीडियो।",
  "cat.impostor.prevent": "उसी नंबर पर वापस कॉल करके पुष्टि कीजिए जो पहले से आपके पास है। कोई एजेंसी कॉल पर गोपनीयता या पैसा नहीं माँगती।",
  "cat.money.title": "नौकरी और निवेश",
  "cat.money.desc": "टास्क और पार्ट-टाइम नौकरी की ठगी, ट्रेडिंग ग्रुप, लॉटरी की फ़ीस और शोषक लोन ऐप।",
  "cat.money.prevent": "नौकरी के लिए पैसा नहीं दिया जाता, और गारंटीड मुनाफ़ा होता ही नहीं। निवेश से पहले SEBI रजिस्ट्रेशन देखिए।",
  "cat.social.title": "सोशल और उत्पीड़न",
  "cat.social.desc": "रोमांस ठगी और सेक्सटॉर्शन — हफ़्तों भर भरोसा बनाकर फिर पैसे या फ़ोटो की माँग।",
  "cat.social.prevent": "जबरन वसूली की माँग पर कभी मत दीजिए, और जिससे कभी मिले नहीं उसे निजी तस्वीरें मत भेजिए।",
  "cat.devices.title": "डिवाइस और खाते",
  "cat.devices.desc": "SIM स्वैप और अकाउंट हाईजैक, जो आपको आपके ही नंबर और लॉगिन से काट देते हैं।",
  "cat.devices.prevent": "अचानक सिग्नल जाने पर ध्यान दीजिए, और 2FA SMS की जगह ऑथेंटिकेटर ऐप में रखिए।",

  "pw.title": "पासवर्ड लैब",
  "pw.sub": "लंबाई जटिलता से बेहतर है। यहाँ कोई बनावटी पासवर्ड जाँचिए — असली कभी मत डालिए।",
  "pw.label": "बनावटी पासवर्ड जाँचिए",
  "pw.ph": "जैसे purple-mango-train-42",
  "pw.warn": "आप जो लिखते हैं वह न कहीं सेव होता है न भेजा जाता है। यह पेज कोई नेटवर्क कॉल नहीं करता।",
  "pw.score0": "बहुत कमज़ोर",
  "pw.score1": "कमज़ोर",
  "pw.score2": "ठीक-ठाक",
  "pw.score3": "मज़बूत",
  "pw.score4": "बेहतरीन",
  "pw.entropy": "{bits} बिट एंट्रॉपी",
  "pw.crack": "अनुमान लगाने वाली मशीन को लगभग {time} चाहिए।",
  "pw.instant": "बिल्कुल भी समय नहीं",
  "pw.sec": "{n} सेकंड",
  "pw.min": "{n} मिनट",
  "pw.hr": "{n} घंटे",
  "pw.day": "{n} दिन",
  "pw.yr": "{n} साल",
  "pw.century": "{n} सदियाँ",
  "pw.forever": "ब्रह्मांड की उम्र से भी ज़्यादा",
  "pw.gen": "मज़बूत पासवर्ड बनाइए",
  "pw.pass": "पासफ़्रेज़ बनाइए",
  "pw.copy": "कॉपी",
  "pw.copied": "कॉपी हो गया — इसे पासवर्ड मैनेजर में रखिए।",
  "pw.rules": "तीन नियम जो बाकी सबसे ज़्यादा मायने रखते हैं",
  "pw.r1": "ईमेल और बैंकिंग के लिए एक अनोखा पासफ़्रेज़। ईमेल गया तो हर पासवर्ड रीसेट भी साथ जाएगा।",
  "pw.r2": "टू-फ़ैक्टर ऑथेंटिकेशन चालू कीजिए: ऑथेंटिकेटर ऐप या पासकी, और जहाँ विकल्प हो वहाँ SMS नहीं।",
  "pw.r3": "पासवर्ड मैनेजर इस्तेमाल कीजिए ताकि याद सिर्फ़ एक मज़बूत पासफ़्रेज़ रखना पड़े।",
  "pw.breach": "haveibeenpwned.com पर सिर्फ़ अपना ईमेल डालकर लीक जाँचिए — वहाँ कभी पासवर्ड मत डालिए।",
  "pw.hint": "चार बेतरतीब शब्द \"P@ssw0rd!\" से हर बार बेहतर हैं।",

  "learn.eyebrow": "गाइड किए हुए रास्ते",
  "learn.title": "सही क्रम में सीखिए",
  "learn.sub": "जो रास्ता आप जैसे लोगों के लिए है उसे चुनिए। हर कदम वही हिस्सा खोलता है जो उसे सिखाता है, और आपकी प्रगति इसी डिवाइस पर रहती है।",
  "learn.level.starter": "शुरुआती",
  "learn.level.core": "रोज़मर्रा",
  "learn.level.guide": "परिवार के लिए",
  "learn.level.advanced": "आगे बढ़े हुए",
  "learn.progress": "{total} में से {done} कदम पूरे",
  "learn.mark": "\"{title}\" पूरा हुआ चिह्नित कीजिए",
  "learn.dashboard": "आपका डैशबोर्ड",
  "dash.checklist": "चेकलिस्ट",
  "dash.quiz": "सबसे अच्छा क्विज़",
  "dash.saved": "सहेजी ठगियाँ",
  "dash.scans": "फ़ोन स्कैन",
  "dash.modules": "पूरे कदम",
  "dash.focus": "अब यह कीजिए",
  "dash.focusChecklist": "सुरक्षा चेकलिस्ट पूरी कीजिए — {pct}% हो गया।",
  "dash.focusQuiz": "ठगी क्विज़ दीजिए और देखिए कहाँ फँसते हैं।",
  "dash.focusScan": "एंड्रॉयड ऐप में फ़ोन स्कैन चलाइए।",
  "dash.focusPath": "ऊपर से कोई सीखने का रास्ता शुरू कीजिए।",
  "dash.focusDone": "आप अच्छी स्थिति में हैं। हर महीने क्विज़ दोहराइए।",
  "dash.note": "यह सब सिर्फ़ इस ब्राउज़र में सहेजी प्रगति से गिना गया है। कुछ भी ट्रैक या अपलोड नहीं होता।",
  "dash.watch": "इस हफ़्ते पढ़ने लायक",
  "dash.watchSub": "इसी लाइब्रेरी से चुना गया — कोई लाइव आँकड़े नहीं।",
  "dash.open": "खोलिए",
  "learn.kit": "घटना-प्रतिक्रिया किट",
  "learn.kitSub": "कुछ होने से पहले तैयार रखने लायक तीन फ़ाइलें। ये इसी पेज पर बनती हैं।",
  "kit.first": "पहले घंटे का कार्ड",
  "kit.firstDesc": "किसे कॉल करें, किस क्रम में, और कौन से नंबर नोट करें।",
  "kit.evidence": "सबूत की चेकलिस्ट",
  "kit.evidenceDesc": "ताज़ा दिमाग़ रहते क्या स्क्रीनशॉट लें, क्या डाउनलोड करें, क्या लिख लें।",
  "kit.escalate": "बैंक को शिकायत पत्र",
  "kit.escalateDesc": "बैंक के लिए लिखित शिकायत का नमूना, और RBI ऑम्बुड्समैन का अगला कदम।",
  "kit.download": "⬇️ डाउनलोड",
  "kit.saved": "आपके डाउनलोड में सहेज दिया।",
  "kit.cardTitle": "CYBERSHIELD — पहला घंटा",
  "kit.cardBody": "अगर खाते से पैसा निकल गया है, तो इसी क्रम में कीजिए।\n\n1. 1930 पर कॉल कीजिए (राष्ट्रीय साइबर-ठगी हेल्पलाइन)।\n   जो स्वीकृति नंबर मिले उसे नोट कीजिए।\n\n2. कार्ड पर या ऐप में दिए नंबर पर अपने बैंक को कॉल कीजिए।\n   कार्ड / UPI ब्लॉक करने और डेबिट पर आपत्ति दर्ज करने को कहिए।\n\n3. cybercrime.gov.in पर \"Report Financial Fraud\" के तहत शिकायत कीजिए।\n   स्क्रीनशॉट, UTR और 1930 का स्वीकृति नंबर अपलोड कीजिए।\n\n4. अपनी शाखा को ईमेल पर शिकायत और हर संदर्भ नंबर भेजिए।\n\n5. बैंक पैसा वापस न करे तो RBI ऑम्बुड्समैन\n   (https://rbiapp.rbi.org.in) के पास शिकायत कीजिए।\n\nसाथ रखिए: ट्रांज़ैक्शन SMS, UTR, स्क्रीनशॉट, शिकायत आईडी।\nहर घंटा मायने रखता है — पहला फ़्रीज़ ही पैसा रोकता है।",
  "kit.evidenceTitle": "CYBERSHIELD — सबूत की चेकलिस्ट",
  "kit.evidenceBody": "जब तक बातें ताज़ा हैं, ये इकट्ठा कर लीजिए।\n\n[ ] संदेश, कॉल लॉग या चैट का स्क्रीनशॉट\n[ ] भेजने वाले का नंबर, ईमेल या प्रोफ़ाइल लिंक\n[ ] रकम, तारीख़ और UTR / संदर्भ नंबर वाला बैंक SMS\n[ ] भुगतान, मैंडेट या कलेक्ट रिक्वेस्ट के स्क्रीनशॉट\n[ ] जो भी ऐप इंस्टॉल करने को कहा गया, उसका नाम\n[ ] आपकी लिखित समय-रेखा: क्या हुआ, कब, किस क्रम में\n[ ] 1930 और बैंक से मिले शिकायत / स्वीकृति नंबर\n[ ] कोई कॉल रिकॉर्डिंग या वॉइस नोट, अगर बचा है\n\nशिकायत दर्ज होने से पहले चैट या ऐप मत मिटाइए।\nएक कॉपी ऐसी जगह रखिए जो सिर्फ़ प्रभावित फ़ोन पर न हो।",
  "kit.escalateTitle": "CYBERSHIELD — बैंक को शिकायत",
  "kit.escalateBody": "प्रति: शाखा प्रबंधक / शिकायत निवारण अधिकारी\nविषय: अनधिकृत लेन-देन — वापसी और फ़्रीज़ का अनुरोध\n\nमहोदय / महोदया,\n\nमैं [तारीख़] को [रकम] के अनधिकृत डेबिट के बारे में लिख रहा/रही हूँ,\nखाता संख्या [अंतिम चार अंक XXXX]।\n\nलेन-देन संदर्भ / UTR [UTR] है। मैंने यह भुगतान अधिकृत नहीं किया\nऔर मुझे इसके बदले कोई वस्तु या सेवा नहीं मिली। मैंने [तारीख़] को\n1930 हेल्पलाइन पर शिकायत की; स्वीकृति नंबर [नंबर] है।\ncybercrime.gov.in पर शिकायत संख्या [नंबर] है।\n\nमेरा अनुरोध है कि आप:\n1. इसे अनधिकृत इलेक्ट्रॉनिक लेन-देन मानें,\n2. लाभार्थी खाता फ़्रीज़ कर चार्जबैक शुरू करें,\n3. वापसी की समय-सीमा लिखित में बताएँ।\n\nRBI के सीमित दायित्व ढाँचे के तहत, समय पर शिकायत करने\nवाले ग्राहक पर अनधिकृत लेन-देन का दायित्व नहीं होता। कृपया\nइस शिकायत की प्राप्ति और शिकायत संख्या की पुष्टि कीजिए।\n\nभवदीय,\n[नाम]\n[फ़ोन] [ईमेल]\n\n30 दिन में जवाब न मिले तो इसी शिकायत संख्या के साथ\nRBI ऑम्बुड्समैन (https://rbiapp.rbi.org.in) के पास जाइए।",

  "ai.eyebrow": "अनुमान मत लगाइए, पूछिए",
  "ai.title": "साइबर जागरूकता सहायक",
  "ai.sub": "जो हुआ उसे अपने शब्दों में लिखिए। जवाब इसी गाइड की लाइब्रेरी से, इसी डिवाइस पर बनते हैं।",
  "ai.badge": "ऑफ़लाइन",
  "ai.note": "पूरी तरह आपके ब्राउज़र में चलता है: इस साइट के अपने कंटेंट पर कीवर्ड मिलान। कोई AI सेवा नहीं, कोई API कुंजी नहीं, आपका लिखा कहीं नहीं जाता।",
  "ai.ph": "जैसे मैंने OTP किसी को बता दिया",
  "ai.send": "पूछिए",
  "ai.suggest": "इनमें से कोई एक आज़माइए",
  "ai.s1": "मैंने OTP बता दिया, अब क्या?",
  "ai.s2": "मेरे खाते से पैसे कट गए",
  "ai.s3": "कोई वीडियो से ब्लैकमेल कर रहा है",
  "ai.s4": "किसी ने कहा कि वह CBI से है",
  "ai.s5": "अपने खाते और सुरक्षित कैसे करूँ?",
  "ai.open": "संबंधित गाइड खोलिए",
  "ai.you": "आप",
  "ai.answerLabel": "गाइड का जवाब",

  "kb.money": "इसी क्रम में कीजिए: 1930 पर कॉल, फिर बैंक को कार्ड या UPI फ़्रीज़ और डेबिट पर आपत्ति के लिए, फिर cybercrime.gov.in पर शिकायत। UTR, बैंक का SMS और हर स्वीकृति नंबर साथ रखिए — चार्जबैक के लिए यही चाहिए। पहला घंटा सबसे ज़्यादा मायने रखता है।",
  "kb.otp": "OTP, PIN या CVV कभी किसी को मत बताइए — किसी बैंक, पुलिसकर्मी या डिलीवरी एजेंट को इसकी ज़रूरत नहीं होती। अगर बता दिया है: 1930 पर कॉल कीजिए, बैंक से कार्ड या UPI ब्लॉक कराइए, बैंकिंग पासवर्ड बदलिए और नए लाभार्थी या मैंडेट जाँचिए।",
  "kb.kyc": "KYC लिंक सबसे आम फ़िशिंग चारा है, और बैंक कभी SMS के लिंक से दोबारा सत्यापन नहीं माँगते। बैंक का अपना ऐप खोलिए या शाखा जाइए। अगर जानकारी डाल दी है, तो 1930 पर कॉल करके खाता फ़्रीज़ कराइए।",
  "kb.job": "असली नौकरी कभी जॉइनिंग फ़ीस, डिपॉज़िट या \"टास्क निवेश\" नहीं माँगती। टास्क ठगी पहले थोड़ा पैसा देती है, फिर और माँगती है। देना बंद कीजिए, चैट सबूत के तौर पर रखिए, और UPI ID की शिकायत 1930 पर कीजिए।",
  "kb.investment": "गारंटीड रिटर्न, \"मेंटर\", निजी ऐप और न निकलने वाला मुनाफ़ा — एक ही ठगी के चार चेहरे हैं। SEBI रजिस्ट्रेशन जाँचिए, किसी व्यक्तिगत खाते में पैसा मत डालिए, और cybercrime.gov.in व SEBI SCORES पर शिकायत कीजिए।",
  "kb.loan": "अगर लोन ऐप आपको कॉन्टैक्ट या फ़ोटो से डरा रहा है, तो पैसा मत दीजिए — देने से यह कभी ख़त्म नहीं होता। कॉन्टैक्ट और स्टोरेज की अनुमति हटाइए, ऐप अनइंस्टॉल कीजिए, cybercrime.gov.in पर शिकायत कीजिए और ऐप की शिकायत RBI Sachet पर कीजिए। उनकी वसूली अपराध है, आपकी शर्म नहीं।",
  "kb.arrest": "कोई पुलिस, CBI, कस्टम या अदालत वीडियो कॉल पर काम नहीं करती, गोपनीयता नहीं माँगती और \"सत्यापन\" के पैसे नहीं लेती। कॉल काट दीजिए। असली नोटिस लिखित में आते हैं। नंबर की शिकायत 1930 और cybercrime.gov.in पर कीजिए।",
  "kb.sextortion": "पैसा मत दीजिए और कुछ और मत भेजिए — भुगतान माँग फिर से शुरू कर देता है। जवाब देना बंद कीजिए, सबका स्क्रीनशॉट लीजिए, प्रोफ़ाइल रिपोर्ट कीजिए और cybercrime.gov.in पर शिकायत कीजिए। किसी भरोसेमंद को साथ बैठाइए; यह जबरन वसूली है और कानून आपके साथ है।",
  "kb.collect": "कलेक्ट रिक्वेस्ट या QR कोड सिर्फ़ पैसा लेता है — देता नहीं। पैसा लेने के लिए कभी PIN मत डालिए। रिक्वेस्ट अस्वीकार कीजिए, और गलती से स्वीकार कर दी हो तो तुरंत 1930 पर कॉल कीजिए।",
  "kb.hacked": "भरोसेमंद डिवाइस से पासवर्ड बदलिए, सभी सेशन से साइन आउट कीजिए, फिर टू-फ़ैक्टर ऑथेंटिकेशन चालू कीजिए और रिकवरी ईमेल व फ़ोन जाँचिए। WhatsApp के लिए दोबारा रजिस्टर कीजिए और संपर्कों को बताइए; Instagram के लिए ऐप का सिक्योरिटी चेक चलाइए। अकाउंट हाईजैक की शिकायत प्लेटफ़ॉर्म को कीजिए।",
  "kb.sim": "अगर SIM अचानक बंद हो जाए तो उसे संभावित SIM स्वैप मानिए: दूसरे फ़ोन से ऑपरेटर को कॉल कीजिए, SIM ब्लॉक कराइए, बैंक में नए लाभार्थी या मैंडेट जाँचिए, और Sanchar Saathi पर शिकायत कीजिए। फ़ोन चोरी हो तो SIM, IMEI और हर ऐप सेशन ब्लॉक कीजिए।",
  "kb.support": "असली सपोर्ट को आपकी स्क्रीन तक रिमोट पहुँच नहीं चाहिए। नकली हेल्पलाइन नंबर सर्च विज्ञापनों और कमेंट सेक्शन में बैठे होते हैं। सिर्फ़ कार्ड पर या आधिकारिक ऐप में दिया नंबर इस्तेमाल कीजिए — और अगर स्क्रीन साझा कर दी या PIN डाल दिया, तो 1930 पर कॉल कीजिए।",
  "kb.deepfake": "नकली आवाज़ या चेहरा अब कुछ साबित नहीं करता। कॉल काटिए और उसी नंबर पर वापस कॉल कीजिए जो पहले से आपके पास है। परिवार में कोई गुप्त शब्द तय कीजिए, और सिर्फ़ आवाज़ सही लगने पर पैसा कभी मत भेजिए।",
  "kb.password": "ईमेल और बैंकिंग के लिए एक लंबा पासफ़्रेज़, बाकी हर जगह अलग, और उन्हें संभालने के लिए पासवर्ड मैनेजर रखिए। ऑथेंटिकेटर ऐप या पासकी चालू कीजिए। इस पेज का पासवर्ड लैब बनावटी पासवर्ड जाँच सकता है।",
  "kb.phishing": "लिंक पर क्लिक मत कीजिए, और संदेश के अंदर से लिंक \"जाँचिए\" भी मत। सेवा का अपना ऐप खोलिए या उसका पता ख़ुद टाइप कीजिए। अगर जानकारी डाल दी है, तो अभी वह पासवर्ड बदलिए, 2FA चालू कीजिए, और पैसा गया हो तो 1930 पर कॉल कीजिए।",
  "kb.report": "पैसा: 1930 पर कॉल कीजिए और cybercrime.gov.in पर शिकायत कीजिए। धमकी या उत्पीड़न: 112 या cybercrime.gov.in। SIM या फ़ोन चोरी: Sanchar Saathi और अपना ऑपरेटर। बैंक ठगी वाला डेबिट वापस न करे: RBI ऑम्बुड्समैन।",
  "kb.fallback": "अभी मैं इसे किसी ख़ास गाइड से नहीं जोड़ पाया। OTP, रिफ़ंड, लोन, नौकरी, पुलिस कॉल, ब्लैकमेल या पासवर्ड जैसे शब्द आज़माइए — या ठगी लाइब्रेरी खोलकर सबसे मिलता-जुलता कार्ड दबाइए। पैसा जा चुका हो तो अभी 1930 पर कॉल कीजिए।",

  "com.title": "समुदाय का योगदान",
  "com.sub": "कोई ऐसी ठगी दिखी जो इस गाइड में नहीं है? उसे GitHub पर प्रोजेक्ट को भेजिए। इश्यू सार्वजनिक होते हैं, इसलिए नाम, फ़ोन नंबर और खाते की जानकारी मत लिखिए।",
  "com.report": "ठगी का पैटर्न बताइए",
  "com.fix": "सुधार सुझाइए",
  "com.repo": "प्रोजेक्ट देखिए",
  "com.note": "पहले से भरा हुआ GitHub इश्यू खुलता है — इस पेज से कुछ भी सबमिट नहीं होता।",
  "com.reportTitle": "ठगी की रिपोर्ट: ",
  "com.reportBody": "**क्या हुआ**\n\n\n**कहाँ** (कॉल / SMS / WhatsApp / ऐप):\n\n\n**खतरे के संकेत**\n\n\n**पहले कौन-सी बात आपको बचा सकती थी?**\n\n\n---\nकृपया निजी जानकारी, फ़ोन नंबर या खाता संख्या मत लिखिए।",
  "com.fixTitle": "सुधार: ",
  "com.fixBody": "**पेज या हिस्सा**\n\n\n**क्या ग़लत है**\n\n\n**सही जानकारी और स्रोत**\n\n\n---\nकृपया निजी जानकारी मत लिखिए।"
});

/* ---- Hindi overlays for the Phase 2 crimes ---- */
Object.assign(TRANSLATIONS.hi.scams, {
  "fake-support": {
    title: "नकली कस्टमर केयर और स्क्रीन शेयरिंग",
    blurb: "\"सपोर्ट एजेंट\" जो आपकी समस्या ठीक करने के लिए रिमोट पहुँच माँगता है।",
    how: [
      "आप बैंक, एयरलाइन या कूरियर का हेल्पलाइन नंबर खोजते हैं और विज्ञापन, कमेंट या फ़ॉरवर्ड में दिया नंबर मिला लेते हैं — वह ठग का होता है।",
      "'एजेंट' कहता है कि समस्या देखने के लिए AnyDesk, TeamViewer या कोई 'सपोर्ट' ऐप इंस्टॉल कीजिए।",
      "स्क्रीन शेयर शुरू होते ही वे आपके OTP पढ़ लेते हैं, बैंकिंग ऐप खोलते हैं और पैसा भेज देते हैं।"
    ],
    flags: [
      "सपोर्ट के नाम पर रिमोट-एक्सेस ऐप इंस्टॉल करने को कहना",
      "सर्च विज्ञापन, सोशल कमेंट या फ़ॉरवर्ड से मिले हेल्पलाइन नंबर",
      "'आपकी स्क्रीन अटक गई है, मुझे कंट्रोल दीजिए'",
      "'खाता जाँचने' के लिए UPI PIN माँगना"
    ],
    action: [
      "कॉल काटिए और सिर्फ़ कार्ड पर या आधिकारिक ऐप में दिया नंबर इस्तेमाल कीजिए",
      "सपोर्ट के नाम पर रिमोट-एक्सेस ऐप कभी मत इंस्टॉल कीजिए",
      "पहुँच दे चुके हैं: ऐप हटाइए, पासवर्ड बदलिए, 1930 पर कॉल कीजिए"
    ]
  },
  "deepfake-call": {
    title: "AI आवाज़ क्लोन और डीपफ़ेक वीडियो",
    blurb: "आपके बच्चे की आवाज़, दोस्त का चेहरा — मिनटों में बन जाता है।",
    how: [
      "सार्वजनिक रूप से डाली गई आवाज़ या चेहरे की छोटी क्लिप ही क्लोन बनाने के लिए काफ़ी है।",
      "क्लोन की आवाज़ रिश्तेदार को कॉल करती है: 'मैं मुसीबत में हूँ, अभी पैसे भेजो, किसी को मत बताना'।",
      "वीडियो कॉल में लूप होती फ़ुटेज या फ़ेस स्वैप लगभग एक मिनट तक असली लगता है।"
    ],
    flags: [
      "जानी-पहचानी आवाज़ में तुरंत पैसे की माँग",
      "ऐसी बात का जवाब देने से बचना जो सिर्फ़ असली व्यक्ति जानता हो",
      "कॉल पर बने रहने और परिवार को न बताने को कहना",
      "वीडियो कॉल में चेहरा कड़ा या होंठ थोड़ा बेमेल लगना"
    ],
    action: [
      "कॉल काटिए और उसी सहेजे नंबर पर वापस कॉल कीजिए",
      "कोई ऐसा निजी सवाल पूछिए जिसका जवाब सिर्फ़ वही दे सके",
      "नंबर और प्रोफ़ाइल की शिकायत कीजिए; पैसा कभी मत दीजिए"
    ]
  },
  "autopay-mandate": {
    title: "चुपचाप बनने वाले UPI ऑटोपे मैंडेट",
    blurb: "₹10 का 'सत्यापन' जो हर महीने डेबिट बन जाता है।",
    how: [
      "छोटा भुगतान या मैंडेट तब बन जाता है जब आप खाता सत्यापित करने या रिफ़ंड लेने की सोच रहे होते हैं।",
      "मैंडेट बड़ी रकम की बार-बार डेबिट की अनुमति देता है, अक्सर हर बार OTP के बिना।",
      "जब तक मैंडेट मिलकर रद्द नहीं करते, पैसा हर हफ़्ते या हर महीने निकलता रहता है।"
    ],
    flags: [
      "'रिफ़ंड पाने के लिए ऑटोपे सेट कीजिए'",
      "₹1–₹10 के मैंडेट मंज़ूर करने का अनुरोध",
      "एक ही रकम की अनजानी बार-बार डेबिट",
      "'खाता सत्यापित' करने के लिए ऑटोपे माँगने वाले ऐप"
    ],
    action: [
      "UPI ऐप → Autopay / Mandates खोलिए और अनजानी चीज़ें रद्द कीजिए",
      "मैंडेट और मर्चेंट की शिकायत बैंक को कीजिए",
      "पैसा निकल गया हो तो 1930 पर कॉल कीजिए और cybercrime.gov.in पर शिकायत कीजिए"
    ]
  }
});

/* ---- Hindi overlays for the Phase 3 quiz questions ---- */
Object.assign(TRANSLATIONS.hi.quiz, {
  "q-password-reset": {
    from: "IT हेल्पडेस्क", channel: "ईमेल",
    message: "आपका पासवर्ड आज ख़त्म हो रहा है। मौजूदा पासवर्ड की पुष्टि कीजिए और नया चुनिए: http://company-it-reset.top",
    why: "रीसेट प्रक्रिया कभी मौजूदा पासवर्ड नहीं माँगती, और यह डोमेन आपकी कंपनी का नहीं है। लिंक दोनों चुराने के लिए है।",
    tell: "पासवर्ड बदलना हमेशा उसी ऐप या साइट से शुरू कीजिए जिस पर आपको पहले से भरोसा है।"
  },
  "q-push-approve": {
    from: "अनजान कॉलर", channel: "फ़ोन कॉल",
    message: "\"मैंने आपकी पहचान जाँचने के लिए आपके बैंक ऐप पर लॉगिन अप्रूवल भेजा है। बस Approve दबाइए और जो नंबर दिखे वह बता दीजिए।\"",
    why: "लॉगिन या भुगतान का अनुरोध मंज़ूर करना चाबियाँ सौंपने जैसा है। पहचान जाँचने वाले को आपसे अपना लॉगिन मंज़ूर कराने की ज़रूरत नहीं होती।",
    tell: "अगर कोई आपसे अप्रूव करने को कह रहा है, तो लॉगिन वही कर रहा है।"
  },
  "q-screen-share": {
    from: "कूरियर सपोर्ट", channel: "WhatsApp",
    message: "सर, आपका पार्सल कस्टम में अटका है। AnyDesk इंस्टॉल कीजिए और स्क्रीन शेयर कीजिए ताकि मैं पता ठीक कर इसे छुड़ा दूँ।",
    why: "स्क्रीन शेयर करते ही कॉलर को आपका बैंकिंग ऐप, OTP पॉप-अप और PIN दिखने लगते हैं। किसी कूरियर को पार्सल पहुँचाने के लिए रिमोट पहुँच नहीं चाहिए।",
    tell: "रिमोट पहुँच कभी सपोर्ट नहीं होती। वह पहुँच होती है।"
  },
  "q-autopay-link": {
    from: "+91 70XXXX 1188", channel: "SMS",
    message: "आपका Netflix ऑटोपे ₹149 फेल हुआ। खाता बंद होने से बचने के लिए 2 घंटे में कार्ड यहाँ अपडेट कीजिए: http://netflix-billing.top",
    why: "कोई स्ट्रीमिंग सेवा कार्ड की जानकारी के लिए SMS में शॉर्टलिंक नहीं भेजती। समय-सीमा बनाई हुई है और डोमेन netflix.com नहीं है।",
    tell: "बिलिंग की समस्या ऐप के अंदर ठीक होती है, SMS लिंक से नहीं।"
  },
  "q-deepfake-voice": {
    from: "+91 99XXXX 0044", channel: "वॉइस नोट",
    message: "मम्मी, मेरा फ़ोन टूट गया, यह नया नंबर है। इमरजेंसी के लिए अभी ₹20,000 चाहिए। कॉल मत करना, बस भेज दो।",
    why: "नया नंबर, इमरजेंसी और कॉल न करने की गुज़ारिश। यही तीन बातें उस एक जाँच को रोकती हैं जो काम करती है: सहेजे नंबर पर कॉल करना।",
    tell: "'कॉल मत करना' ही संकेत है। हमेशा उसी नंबर पर कॉल कीजिए जो पहले से आपके पास है।"
  },
  "q-airport-wifi": {
    from: "Free_Airport_WiFi", channel: "वाई-फ़ाई लॉगिन",
    message: "स्वागत है! 2 घंटे मुफ़्त इंटरनेट के लिए अपने बैंक का यूज़रनेम और पासवर्ड डालकर साइन इन कीजिए।",
    why: "किसी एयरपोर्ट, होटल या कैफ़े को वाई-फ़ाई के लिए आपकी बैंक जानकारी नहीं चाहिए। यह मिलते-जुलते नाम के नेटवर्क पर जानकारी चुराने का जाल है।",
    tell: "मुफ़्त वाई-फ़ाई ईमेल या कमरा नंबर माँगती है — कभी कोई ज़रूरी पासवर्ड नहीं।"
  }
});
/* ---- learning path copy ---- */
Object.assign(UI_TEXT.en, {
  "path.first-hour.title": "The first hour after fraud",
  "path.first-hour.blurb": "The order that actually freezes money — read it once, remember it forever.",
  "path.first-hour.m1": "The golden-hour sequence",
  "path.first-hour.m1d": "Call 1930 → bank → portal, and why the order matters.",
  "path.first-hour.m2": "Pick your scenario",
  "path.first-hour.m2d": "The exact steps for what happened, plus a complaint draft.",
  "path.first-hour.m3": "Save the numbers",
  "path.first-hour.m3d": "Put 1930 and your bank's number where you can find them in a panic.",
  "path.first-hour.m4": "Test yourself",
  "path.first-hour.m4d": "Questions on the messages that cause most losses.",

  "path.daily.title": "Everyday scam-proofing",
  "path.daily.blurb": "For anyone who uses UPI, WhatsApp and online shopping.",
  "path.daily.m1": "The scams you will actually meet",
  "path.daily.m1d": "UPI collect, KYC links, fake support, job tasks and loan apps.",
  "path.daily.m2": "Check a suspicious message",
  "path.daily.m2d": "See what the checker flags and learn the patterns behind it.",
  "path.daily.m3": "Twelve habits",
  "path.daily.m3d": "Tick what you already do and close the gaps.",
  "path.daily.m4": "Run the quiz",
  "path.daily.m4d": "Sixteen real messages, one decision each.",

  "path.family.title": "For families and seniors",
  "path.family.blurb": "What to set up before a scammer calls your parents.",
  "path.family.m1": "One card for the family group",
  "path.family.m1d": "Download and forward a tip card in Hindi or English.",
  "path.family.m2": "Voice clones and deepfakes",
  "path.family.m2d": "Why \"I could hear my son\" is no longer proof.",
  "path.family.m3": "Check the phone together",
  "path.family.m3d": "Hidden and sideloaded apps, and what to do about them.",
  "path.family.m4": "Agree on a pause rule",
  "path.family.m4d": "No money on a call, ever — and who to call first.",

  "path.work-money.title": "Work, money and small business",
  "path.work-money.blurb": "For freelancers, shopkeepers and anyone who moves money for a living.",
  "path.work-money.m1": "Job and task scams",
  "path.work-money.m1d": "Why a real job never charges a joining fee.",
  "path.work-money.m2": "Passwords and 2FA",
  "path.work-money.m2d": "Protect the accounts that hold your money.",
  "path.work-money.m3": "Invoices and payment links",
  "path.work-money.m3d": "Verify account changes in writing, always.",
  "path.work-money.m4": "Respond and escalate",
  "path.work-money.m4d": "The complaint trail that gets money back."
});

Object.assign(UI_TEXT.hi, {
  "path.first-hour.title": "ठगी के बाद पहला घंटा",
  "path.first-hour.blurb": "वही क्रम जो सचमुच पैसा रोकता है — एक बार पढ़िए, हमेशा याद रखिए।",
  "path.first-hour.m1": "गोल्डन-आवर क्रम",
  "path.first-hour.m1d": "1930 → बैंक → पोर्टल, और यह क्रम क्यों मायने रखता है।",
  "path.first-hour.m2": "अपना मामला चुनिए",
  "path.first-hour.m2d": "आपके साथ जो हुआ उसके ठीक कदम, और शिकायत का मसौदा।",
  "path.first-hour.m3": "नंबर सहेजिए",
  "path.first-hour.m3d": "1930 और बैंक का नंबर वहाँ रखिए जहाँ घबराहट में भी मिल जाए।",
  "path.first-hour.m4": "खुद को जाँचिए",
  "path.first-hour.m4d": "उन संदेशों पर सवाल जिनसे सबसे ज़्यादा नुकसान होता है।",

  "path.daily.title": "रोज़ की ठगी से बचाव",
  "path.daily.blurb": "हर उस व्यक्ति के लिए जो UPI, WhatsApp और ऑनलाइन खरीदारी करता है।",
  "path.daily.m1": "जो ठगियाँ सचमुच मिलेंगी",
  "path.daily.m1d": "UPI कलेक्ट, KYC लिंक, नकली सपोर्ट, टास्क जॉब और लोन ऐप।",
  "path.daily.m2": "संदिग्ध संदेश जाँचिए",
  "path.daily.m2d": "देखिए चेकर क्या चिह्नित करता है और उनके पीछे के पैटर्न सीखिए।",
  "path.daily.m3": "बारह आदतें",
  "path.daily.m3d": "जो पहले से करते हैं उन पर टिक लगाइए और बाक़ी पूरा कीजिए।",
  "path.daily.m4": "क्विज़ दीजिए",
  "path.daily.m4d": "सोलह असली संदेश, हर एक पर एक फ़ैसला।",

  "path.family.title": "परिवार और बुज़ुर्गों के लिए",
  "path.family.blurb": "इससे पहले कि ठग आपके माता-पिता को कॉल करे, क्या तैयार रखें।",
  "path.family.m1": "परिवार ग्रुप के लिए एक कार्ड",
  "path.family.m1d": "हिंदी या अंग्रेज़ी में टिप कार्ड डाउनलोड कर आगे भेजिए।",
  "path.family.m2": "आवाज़ क्लोन और डीपफ़ेक",
  "path.family.m2d": "क्यों \"मैंने अपने बेटे की आवाज़ सुनी\" अब सबूत नहीं है।",
  "path.family.m3": "मिलकर फ़ोन जाँचिए",
  "path.family.m3d": "छिपे और बाहर से इंस्टॉल ऐप, और उन पर क्या करें।",
  "path.family.m4": "रुकने का नियम तय कीजिए",
  "path.family.m4d": "कॉल पर पैसा कभी नहीं — और पहले किसे कॉल करना है।",

  "path.work-money.title": "काम, पैसा और छोटा कारोबार",
  "path.work-money.blurb": "फ़्रीलांसर, दुकानदार और हर उस व्यक्ति के लिए जो रोज़ पैसा भेजता-लेता है।",
  "path.work-money.m1": "नौकरी और टास्क ठगी",
  "path.work-money.m1d": "असली नौकरी जॉइनिंग फ़ीस क्यों नहीं लेती।",
  "path.work-money.m2": "पासवर्ड और 2FA",
  "path.work-money.m2d": "जिन खातों में आपका पैसा है उन्हें सुरक्षित कीजिए।",
  "path.work-money.m3": "इनवॉइस और भुगतान लिंक",
  "path.work-money.m3d": "खाते में बदलाव की पुष्टि हमेशा लिखित में कीजिए।",
  "path.work-money.m4": "शिकायत और एस्केलेशन",
  "path.work-money.m4d": "वह शिकायत-श्रृंखला जो पैसा वापस दिलाती है।"
});
/* ---- golden hour act-now clock ---- */
Object.assign(UI_TEXT.en, {
  "gh.jump": "⏱️ Start the 60-minute clock",
  "gh.title": "Act now: start the 60-minute clock",
  "gh.sub": "The first hour is when a freeze still works. Start the clock, mark each step as you do it, and keep the record — it shows you acted promptly.",
  "gh.start": "▶️ Start the clock",
  "gh.startNote": "Starting records the time on this device only. Nothing is sent anywhere.",
  "gh.remaining": "Time left",
  "gh.elapsed": "Elapsed",
  "gh.closed": "The 60-minute window has passed. Keep going — late is still better than never, and the record shows exactly when you acted.",
  "gh.s1": "Call 1930",
  "gh.s1d": "National cyber-fraud helpline. Note the acknowledgement number.",
  "gh.s2": "Tell your bank",
  "gh.s2d": "Use the number on your card or in the app. Ask to freeze the card or UPI and dispute the debit.",
  "gh.s3": "File on cybercrime.gov.in",
  "gh.s3d": "\"Report Financial Fraud\". Upload screenshots, the UTR and your 1930 acknowledgement.",
  "gh.s4": "Send the written complaint",
  "gh.s4d": "Email your branch with every reference number. This is what starts a chargeback.",
  "gh.call1930": "📞 Call 1930",
  "gh.openPortal": "Open portal",
  "gh.mark": "Mark done",
  "gh.done": "Done ✓",
  "gh.notDone": "not yet",
  "gh.stepDone": "Recorded at {time} ({elapsed})",
  "gh.notes": "Reference numbers (UTR, complaint IDs, acknowledgement)",
  "gh.notesPh": "UTR 1234… · 1930 ref 5678… · bank complaint 9012…",
  "gh.copy": "📋 Copy record",
  "gh.download": "⬇️ Download record",
  "gh.copyToast": "Record copied — paste it into your complaint or email.",
  "gh.exported": "Record saved to your downloads.",
  "gh.restart": "Start over",
  "gh.restartConfirm": "Click again to clear this record",
  "gh.restartToast": "Cleared. You can start a new clock.",
  "gh.started": "Clock started — go.",
  "gh.recorded": "Step recorded.",
  "gh.recordTitle": "CYBERSHIELD — GOLDEN HOUR RECORD",
  "gh.recordStart": "Clock started: {time}",
  "gh.recordNotes": "Reference numbers",
  "gh.recordElapsed": "Total elapsed when exported: {elapsed}",
  "gh.recordFooter": "Generated on this device by CyberShield. Timestamps are local to this phone or computer."
});

Object.assign(UI_TEXT.hi, {
  "gh.jump": "⏱️ 60 मिनट की घड़ी शुरू कीजिए",
  "gh.title": "अभी कीजिए: 60 मिनट की घड़ी शुरू कीजिए",
  "gh.sub": "पहला घंटा वही है जब फ़्रीज़ काम करता है। घड़ी शुरू कीजिए, हर कदम करते ही चिह्नित कीजिए, और रिकॉर्ड रखिए — यह दिखाता है कि आपने समय पर कार्रवाई की।",
  "gh.start": "▶️ घड़ी शुरू कीजिए",
  "gh.startNote": "शुरू करने पर समय सिर्फ़ इसी डिवाइस पर दर्ज होता है। कहीं भेजा नहीं जाता।",
  "gh.remaining": "बाक़ी समय",
  "gh.elapsed": "बीता",
  "gh.closed": "60 मिनट का समय निकल गया। कार्रवाई जारी रखिए — देर से करना भी न करने से बेहतर है, और रिकॉर्ड बताता है कि आपने कब किया।",
  "gh.s1": "1930 पर कॉल कीजिए",
  "gh.s1d": "राष्ट्रीय साइबर-ठगी हेल्पलाइन। स्वीकृति नंबर नोट कीजिए।",
  "gh.s2": "बैंक को बताइए",
  "gh.s2d": "कार्ड पर या ऐप में दिया नंबर इस्तेमाल कीजिए। कार्ड या UPI फ़्रीज़ करने और डेबिट पर आपत्ति दर्ज करने को कहिए।",
  "gh.s3": "cybercrime.gov.in पर शिकायत कीजिए",
  "gh.s3d": "\"Report Financial Fraud\"। स्क्रीनशॉट, UTR और 1930 का स्वीकृति नंबर अपलोड कीजिए।",
  "gh.s4": "लिखित शिकायत भेजिए",
  "gh.s4d": "हर संदर्भ नंबर के साथ शाखा को ईमेल कीजिए। चार्जबैक यहीं से शुरू होता है।",
  "gh.call1930": "📞 1930 पर कॉल",
  "gh.openPortal": "पोर्टल खोलिए",
  "gh.mark": "पूरा हुआ चिह्नित कीजिए",
  "gh.done": "पूरा ✓",
  "gh.notDone": "अभी नहीं",
  "gh.stepDone": "{time} पर दर्ज ({elapsed})",
  "gh.notes": "संदर्भ नंबर (UTR, शिकायत आईडी, स्वीकृति)",
  "gh.notesPh": "UTR 1234… · 1930 रेफ़ 5678… · बैंक शिकायत 9012…",
  "gh.copy": "📋 रिकॉर्ड कॉपी कीजिए",
  "gh.download": "⬇️ रिकॉर्ड डाउनलोड कीजिए",
  "gh.copyToast": "रिकॉर्ड कॉपी हो गया — इसे शिकायत या ईमेल में चिपकाइए।",
  "gh.exported": "रिकॉर्ड आपके डाउनलोड में सहेजा गया।",
  "gh.restart": "नया रिकॉर्ड",
  "gh.restartConfirm": "साफ़ करने के लिए फिर दबाइए",
  "gh.restartToast": "साफ़ हो गया। नई घड़ी शुरू कर सकते हैं।",
  "gh.started": "घड़ी शुरू — अब कीजिए।",
  "gh.recorded": "कदम दर्ज हो गया।",
  "gh.recordTitle": "CYBERSHIELD — गोल्डन आवर रिकॉर्ड",
  "gh.recordStart": "घड़ी शुरू: {time}",
  "gh.recordNotes": "संदर्भ नंबर",
  "gh.recordElapsed": "निर्यात के समय कुल बीता समय: {elapsed}",
  "gh.recordFooter": "यह रिकॉर्ड CyberShield द्वारा इसी डिवाइस पर बनाया गया। समय आपके फ़ोन या कंप्यूटर के स्थानीय हैं।"
});
/* ---- your rights: zero liability, escalation ladder, Ombudsman ---- */
Object.assign(UI_TEXT.en, {
  "nav.rights": "Your rights",
  "rt.eyebrow": "After the first hour",
  "rt.title": "Your rights: the written escalation that gets money back",
  "rt.sub": "Most people call 1930 once and stop. The refund depends on a written complaint to the bank, and on a clock that starts the day you report. Here is what RBI's rules actually say, and the order to use them in.",
  "rt.zero.t": "Zero liability — when you owe nothing",
  "rt.zero.a": "The fraud came from the bank's negligence or a gap in its systems — zero liability, even if you never reported it.",
  "rt.zero.b": "A third-party breach where neither you nor the bank was at fault — zero liability if you notify the bank within 3 working days of its alert.",
  "rt.zero.c": "The bank must shadow-credit the disputed amount within 10 working days of your report, value-dated to the transaction.",
  "rt.zero.d": "The burden of proving you were liable lies on the bank, not on you.",
  "rt.neg.t": "The exception nobody mentions",
  "rt.neg.p": "If you shared an OTP, PIN or password, or installed a remote-access app, the bank treats it as your negligence. You bear the loss until the moment you report, and the bank bears everything after that. Report first, argue later — the clock matters more than the blame.",
  "rt.tab.t": "Miss the 3-day window and your loss is capped, not zero",
  "rt.tab.h1": "When you report",
  "rt.tab.h2": "What you can be made to pay",
  "rt.tab.r1a": "Within 3 working days",
  "rt.tab.r1b": "Nothing — zero liability",
  "rt.tab.r2a": "Within 4–7 working days",
  "rt.tab.r2b": "Capped: ₹5,000 on a BSBD account; ₹10,000 for savings accounts, prepaid wallets and gift cards, MSME current accounts, individual current/CC/OD accounts up to a ₹25 lakh limit, and cards with up to a ₹5 lakh limit; ₹25,000 for other current/CC/OD accounts and cards above a ₹5 lakh limit.",
  "rt.tab.r3a": "After 7 working days",
  "rt.tab.r3b": "As per your bank's Board-approved policy — ask for that policy in writing. Many banks still reverse part of the amount.",
  "rt.tab.note": "Working days are counted from the bank's alert, excluding the day you received it. The bank has up to 90 days to decide liability — and must pay you if it cannot decide in time.",
  "rt.lad.t": "The escalation ladder, in order",
  "rt.s1t": "The bank's fraud line — the same day",
  "rt.s1b": "Call the number on your card or in your app and report the unauthorised debit. Ask for a written acknowledgement with a complaint number. Banks must take fraud reports 24×7 by phone, app, SMS reply, email and branch, and give you a number.",
  "rt.s1m": "Keep: complaint number, date and time",
  "rt.s2t": "Grievance redressal and the Principal Nodal Officer — day 1 to 30",
  "rt.s2b": "Email a written complaint to your branch and to the bank's Principal Nodal Officer — every bank publishes that name, phone and address on its own site. Cite the unauthorised-transaction circular, state the amount and demand a reversal. This written complaint is the proof the Ombudsman later asks for; a phone call is not.",
  "rt.s2m": "The bank must resolve the complaint and fix liability within 90 days. No reply in 30 days → next rung.",
  "rt.s3t": "RBI Ombudsman — after 30 days, within 90",
  "rt.s3b": "File free at cms.rbi.org.in (in Hindi or English), by email to crpc@rbi.org.in, or by post to the RBI's processing centre in Chandigarh. The 14448 helpline is only for guidance and status, not for filing. Attach the complaint you sent the bank, its number and any reply — a complaint is rejected without proof you went to the bank first.",
  "rt.s3contact": "14448 for status",
  "rt.s3m": "File within 90 days of the bank's reply, or of its 30-day deadline lapsing. Compensation can reach ₹30 lakh for the loss and ₹3 lakh for lost time and harassment.",
  "rt.s4t": "Appellate Authority — 30 days after an award",
  "rt.s4b": "If the Ombudsman rules against you, or awards less than you claimed, appeal within 30 days of receiving the award; the Authority can allow up to 30 more days if you explain the delay. Only an award can be appealed — a rejected complaint has no appeal route.",
  "rt.dl.t": "The deadlines, on one line",
  "rt.dl.1": "working days to keep zero liability",
  "rt.dl.2": "working days for the bank's shadow credit",
  "rt.dl.3": "days of bank silence before the Ombudsman",
  "rt.dl.4": "days for the bank to decide liability",
  "rt.dl.5": "days to file with the Ombudsman after that",
  "rt.dl.6": "days to appeal an award",
  "rt.note": "1930 and cybercrime.gov.in are the criminal complaint — they do not by themselves return your money. This ladder is how the refund is pursued, in parallel.",
  "rt.disclaimer": "General information about RBI's published rules, not legal advice, and no substitute for a lawyer or the consumer forum. Sources: RBI circular DBR.No.Leg.BC.78/09.07.005/2017-18 (6 July 2017) and the Reserve Bank – Integrated Ombudsman Scheme, 2026, in force from 1 July 2026 (it replaced the 2021 scheme). Rules and amounts change — verify on rbi.org.in before relying on them."
});

Object.assign(UI_TEXT.hi, {
  "nav.rights": "आपके अधिकार",
  "rt.eyebrow": "पहले घंटे के बाद",
  "rt.title": "आपके अधिकार: लिखित शिकायत, जिससे पैसा वापस आता है",
  "rt.sub": "ज़्यादातर लोग 1930 पर एक बार कॉल करके रुक जाते हैं। रिफ़ंड बैंक को दी लिखित शिकायत पर टिकता है, और उस घड़ी पर जो शिकायत के दिन शुरू होती है। RBI के नियम असल में क्या कहते हैं और किस क्रम में इस्तेमाल करें — यह रहा।",
  "rt.zero.t": "शून्य दायित्व — जब आपको कुछ नहीं देना",
  "rt.zero.a": "ठगी बैंक की लापरवाही या उसके सिस्टम की ख़ामी से हुई — शून्य दायित्व, चाहे आपने शिकायत की हो या नहीं।",
  "rt.zero.b": "तीसरे पक्ष की सेंध, जिसमें न आपकी ग़लती न बैंक की — बैंक के अलर्ट के 3 कार्य-दिवस के भीतर सूचना दी, तो शून्य दायित्व।",
  "rt.zero.c": "शिकायत के 10 कार्य-दिवस के भीतर बैंक को विवादित रकम खाते में डालनी होती है, लेन-देन की तारीख़ से।",
  "rt.zero.d": "आपका दायित्व साबित करने का बोझ बैंक पर है, आप पर नहीं।",
  "rt.neg.t": "वह अपवाद जो कोई नहीं बताता",
  "rt.neg.p": "अगर आपने OTP, PIN या पासवर्ड किसी को बताया, या रिमोट-एक्सेस ऐप इंस्टॉल किया, तो बैंक इसे आपकी लापरवाही मानता है। शिकायत करने तक का नुक़सान आपका, उसके बाद का बैंक का। पहले शिकायत कीजिए, बहस बाद में — घड़ी दोष से ज़्यादा मायने रखती है।",
  "rt.tab.t": "3 दिन की खिड़की चूकी तो नुक़सान सीमित होगा, शून्य नहीं",
  "rt.tab.h1": "आपने कब बताया",
  "rt.tab.h2": "आपसे कितना वसूला जा सकता है",
  "rt.tab.r1a": "3 कार्य-दिवस के भीतर",
  "rt.tab.r1b": "कुछ नहीं — शून्य दायित्व",
  "rt.tab.r2a": "4–7 कार्य-दिवस के भीतर",
  "rt.tab.r2b": "सीमित: BSBD खाते पर ₹5,000; बचत खाते, प्रीपेड वॉलेट और गिफ़्ट कार्ड, MSME चालू खाते, ₹25 लाख तक की सीमा वाले व्यक्तिगत चालू/CC/OD खाते और ₹5 लाख तक की सीमा वाले कार्ड पर ₹10,000; अन्य चालू/CC/OD खाते और ₹5 लाख से ऊपर के कार्ड पर ₹25,000।",
  "rt.tab.r3a": "7 कार्य-दिवस के बाद",
  "rt.tab.r3b": "बैंक की बोर्ड-स्वीकृत नीति के अनुसार — वह नीति लिखित में माँगिए। कई बैंक रकम का कुछ हिस्सा फिर भी लौटा देते हैं।",
  "rt.tab.note": "कार्य-दिवस बैंक के अलर्ट से गिने जाते हैं, जिस दिन अलर्ट मिला वह दिन छोड़कर। दायित्व तय करने के लिए बैंक के पास 90 दिन तक हैं — समय पर तय न कर पाए तो रकम देनी ही होगी।",
  "rt.lad.t": "शिकायत बढ़ाने का क्रम",
  "rt.s1t": "बैंक की फ़्रॉड लाइन — उसी दिन",
  "rt.s1b": "कार्ड या ऐप पर दिए नंबर पर कॉल करके अनधिकृत डेबिट बताइए। लिखित पुष्टि और शिकायत नंबर माँगिए। बैंक को 24×7 फ़ोन, ऐप, SMS जवाब, ईमेल और शाखा से शिकायत लेनी होती है और नंबर देना होता है।",
  "rt.s1m": "रखिए: शिकायत नंबर, तारीख़ और समय",
  "rt.s2t": "शिकायत निवारण और प्रधान नोडल अधिकारी — दिन 1 से 30",
  "rt.s2b": "अपनी शाखा और बैंक के प्रधान नोडल अधिकारी, दोनों को लिखित शिकायत ईमेल कीजिए — हर बैंक यह नाम, फ़ोन और पता अपनी साइट पर छापता है। अनधिकृत लेन-देन वाले सर्कुलर का हवाला दीजिए, रकम लिखिए और वापसी की माँग कीजिए। यही लिखित शिकायत आगे ऑम्बुड्समैन माँगता है; फ़ोन कॉल सबूत नहीं है।",
  "rt.s2m": "बैंक को 90 दिन में शिकायत निपटानी और दायित्व तय करना होता है। 30 दिन में जवाब नहीं → अगला कदम।",
  "rt.s3t": "RBI ऑम्बुड्समैन — 30 दिन बाद, 90 के भीतर",
  "rt.s3b": "cms.rbi.org.in पर मुफ़्त शिकायत कीजिए (हिंदी या अंग्रेज़ी में), crpc@rbi.org.in पर ईमेल कीजिए, या चंडीगढ़ स्थित RBI के प्रोसेसिंग सेंटर को डाक भेजिए। 14448 हेल्पलाइन सिर्फ़ मार्गदर्शन और स्थिति के लिए है, शिकायत दर्ज करने के लिए नहीं। बैंक को भेजी शिकायत, उसका नंबर और जवाब लगाइए — बैंक के पास जाने का सबूत बिना शिकायत ख़ारिज हो जाती है।",
  "rt.s3contact": "स्थिति के लिए 14448",
  "rt.s3m": "बैंक के जवाब के 90 दिन के भीतर, या उसकी 30 दिन की समय-सीमा बीतने के 90 दिन के भीतर शिकायत कीजिए। नुक़सान पर ₹30 लाख और बीते समय व परेशानी पर ₹3 लाख तक मुआवज़ा मिल सकता है।",
  "rt.s4t": "अपीलीय प्राधिकरण — अवॉर्ड के 30 दिन के भीतर",
  "rt.s4b": "अगर ऑम्बुड्समैन आपके ख़िलाफ़ फ़ैसला दे या माँगी रकम से कम दिलाए, तो अवॉर्ड मिलने के 30 दिन के भीतर अपील कीजिए; देरी की वजह बताएँ तो 30 दिन और मिल सकते हैं। अपील सिर्फ़ अवॉर्ड के ख़िलाफ़ है — ख़ारिज शिकायत पर अपील का रास्ता नहीं।",
  "rt.dl.t": "समय-सीमाएँ, एक नज़र में",
  "rt.dl.1": "कार्य-दिवस, शून्य दायित्व बचाने के लिए",
  "rt.dl.2": "कार्य-दिवस, बैंक के शैडो क्रेडिट के लिए",
  "rt.dl.3": "दिन बैंक की चुप्पी, फिर ऑम्बुड्समैन",
  "rt.dl.4": "दिन बैंक को दायित्व तय करने के लिए",
  "rt.dl.5": "दिन उसके बाद ऑम्बुड्समैन में शिकायत के लिए",
  "rt.dl.6": "दिन अवॉर्ड के ख़िलाफ़ अपील के लिए",
  "rt.note": "1930 और cybercrime.gov.in आपराधिक शिकायत हैं — सिर्फ़ इनसे पैसा वापस नहीं आता। रिफ़ंड इसी क्रम से, साथ-साथ चलाया जाता है।",
  "rt.disclaimer": "यह RBI के प्रकाशित नियमों की सामान्य जानकारी है, कानूनी सलाह नहीं और वकील या उपभोक्ता मंच का विकल्प नहीं। स्रोत: RBI सर्कुलर DBR.No.Leg.BC.78/09.07.005/2017-18 (6 जुलाई 2017) और Reserve Bank – Integrated Ombudsman Scheme, 2026, जो 1 जुलाई 2026 से लागू है (इसने 2021 की योजना बदली)। नियम और रकमें बदलती रहती हैं — भरोसा करने से पहले rbi.org.in पर पुष्टि कीजिए।"
});
/* ---- rights call-to-action from the emergency section ---- */
Object.assign(UI_TEXT.en, {
  "rt.jump": "⚖️ What the bank owes you"
});
Object.assign(UI_TEXT.hi, {
  "rt.jump": "⚖️ बैंक पर आपका हक़"
});
/* ---- PWA share target ---- */
Object.assign(UI_TEXT.en, {
  "pwa.shared": "Shared message loaded into the checker."
});
Object.assign(UI_TEXT.hi, {
  "pwa.shared": "साझा किया संदेश जाँच में खुल गया।"
});
/* ---- share the address: copy link + a locally drawn QR ---- */
Object.assign(UI_TEXT.en, {
  "link.title": "Open the guide on a phone",
  "link.sub": "Scan the code with a camera, or copy the address and send it to the person who needs it. No app store, no login.",
  "link.copy": "🔗 Copy link",
  "link.copied": "Link copied — paste it anywhere.",
  "link.copyFail": "Copy was blocked — select the address and copy it by hand.",
  "link.note": "The code is drawn on this device, not by a QR service: nothing is downloaded and the address never leaves the page.",
  "link.qrLabel": "QR code for CyberShield's address"
});
Object.assign(UI_TEXT.hi, {
  "link.title": "गाइड फ़ोन पर खोलिए",
  "link.sub": "कैमरे से कोड स्कैन कीजिए, या पता कॉपी करके उस व्यक्ति को भेजिए जिसे ज़रूरत है। न ऐप स्टोर, न लॉगिन।",
  "link.copy": "🔗 लिंक कॉपी",
  "link.copied": "लिंक कॉपी हो गया — कहीं भी पेस्ट कीजिए।",
  "link.copyFail": "कॉपी नहीं हो सका — पता चुनकर हाथ से कॉपी कीजिए।",
  "link.note": "कोड इसी डिवाइस पर बनता है, किसी QR सर्विस से नहीं: कुछ डाउनलोड नहीं होता और पता पेज से बाहर नहीं जाता।",
  "link.qrLabel": "CyberShield के पते का QR कोड"
});
/* ---- service-worker update prompt ---- */
Object.assign(UI_TEXT.en, {
  "update.text": "A new version of CyberShield is ready.",
  "update.reload": "Reload",
  "update.dismiss": "Dismiss the update notice"
});
Object.assign(UI_TEXT.hi, {
  "update.text": "CyberShield का नया संस्करण तैयार है।",
  "update.reload": "फिर से लोड कीजिए",
  "update.dismiss": "सूचना हटाइए"
});
/* ---- install the web app: prompt, states, iOS steps ---- */
Object.assign(UI_TEXT.en, {
  "install.title": "Add it to your home screen",
  "install.sub": "No store, no download: this page installs as an app, opens full-screen, and keeps working with no connection.",
  "install.button": "⬇️ Install app",
  "install.installed": "Installed. Open CyberShield from your home screen — it works offline.",
  "install.dismissed": "Install cancelled. You can add it any time from the browser menu: ⋮ → Install app.",
  "install.manual": "This browser does not offer an install button. Use its menu: ⋮ → Install app (Chrome, Edge), or Share → Add to Home Screen (Safari).",
  "install.iosTitle": "On iPhone or iPad, use Safari",
  "install.ios1": "Tap the Share button in Safari’s toolbar.",
  "install.ios2": "Scroll down and choose “Add to Home Screen”.",
  "install.ios3": "Tap Add. CyberShield opens full-screen and works offline.",
  "install.iosNote": "iPhones only add web apps from Safari — Chrome and Firefox on iOS cannot."
});

/* Emergency panel: the three actions that still work in the first hour. */
Object.assign(UI_TEXT.en, {
  "ep.open": "Money gone?",
  "ep.fabAria": "Emergency: money just left my account — open the 1930 steps",
  "ep.title": "Money just left your account?",
  "ep.sub": "Three things, in this order. The first hour is when a freeze still works.",
  "ep.callTitle": "1 · Call 1930",
  "ep.call": "📞 Call 1930 now",
  "ep.callNote": "The national cyber-fraud helpline. Say “unauthorised transaction today” and write down the acknowledgement number.",
  "ep.freezeTitle": "2 · Freeze the card",
  "ep.freezeNote": "Call the 24×7 number printed on your card or listed in the bank app, then read this out:",
  "ep.freezeScript": "“My card or UPI was used fraudulently today. Block the card and UPI right now, stop further debits, and raise a dispute. Please give me the complaint reference number in writing.”",
  "ep.copy": "Copy the script",
  "ep.copied": "Script copied — read it to the bank.",
  "ep.copyFail": "Copy blocked. Read the script from the screen.",
  "ep.portalTitle": "3 · Report it",
  "ep.portal": "Open cybercrime.gov.in ↗",
  "ep.portalNote": "Report financial fraud within 24 hours: upload the SMS, the screenshots and the UTR.",
  "ep.keep": "Keep the SMS, the UTR and every reference number — that is what a chargeback needs.",
  "ep.golden": "Open the full golden-hour checklist →",
  "ep.close": "Close the emergency steps"
});
Object.assign(UI_TEXT.hi, {
  "ep.open": "पैसे कट गए?",
  "ep.fabAria": "आपात स्थिति: खाते से पैसा कट गया — 1930 के कदम खोलिए",
  "ep.title": "खाते से पैसा कट गया है?",
  "ep.sub": "तीन काम, इसी क्रम में। पहला घंटा ही वह समय है जब फ़्रीज़ असर करता है।",
  "ep.callTitle": "1 · 1930 पर कॉल कीजिए",
  "ep.call": "📞 अभी 1930 पर कॉल",
  "ep.callNote": "राष्ट्रीय साइबर-धोखाधड़ी हेल्पलाइन। कहिए “आज मेरे खाते से अनधिकृत ट्रांज़ैक्शन हुआ” और acknowledgement नंबर लिख लीजिए।",
  "ep.freezeTitle": "2 · कार्ड फ़्रीज़ कीजिए",
  "ep.freezeNote": "अपने कार्ड पर छपा या बैंक ऐप में दिया 24×7 नंबर मिलाइए, फिर यह पढ़कर सुनाइए:",
  "ep.freezeScript": "“आज मेरे कार्ड या UPI से धोखाधड़ी हुई है। कृपया कार्ड और UPI तुरंत बंद कीजिए, आगे कोई राशि कटने से रोकिए और विवाद दर्ज कीजिए। मुझे शिकायत की संदर्भ संख्या लिखित में दीजिए।”",
  "ep.copy": "स्क्रिप्ट कॉपी कीजिए",
  "ep.copied": "स्क्रिप्ट कॉपी हुई — बैंक को पढ़कर सुनाइए।",
  "ep.copyFail": "कॉपी नहीं हो सका। स्क्रिप्ट स्क्रीन से पढ़कर सुनाइए।",
  "ep.portalTitle": "3 · शिकायत दर्ज कीजिए",
  "ep.portal": "cybercrime.gov.in खोलिए ↗",
  "ep.portalNote": "वित्तीय धोखाधड़ी की शिकायत 24 घंटे के भीतर कीजिए: SMS, स्क्रीनशॉट और UTR अपलोड कीजिए।",
  "ep.keep": "SMS, UTR और हर संदर्भ संख्या सँभालकर रखिए — चार्जबैक के लिए यही चाहिए।",
  "ep.golden": "पूरी गोल्डन-आवर चेकलिस्ट खोलिए →",
  "ep.close": "आपात कदम बंद कीजिए"
});
Object.assign(UI_TEXT.hi, {
  "install.title": "होम स्क्रीन पर जोड़िए",
  "install.sub": "कोई स्टोर नहीं, कोई डाउनलोड नहीं: यही पेज ऐप की तरह इंस्टॉल होता है, पूरी स्क्रीन में खुलता है और बिना इंटरनेट भी चलता रहता है।",
  "install.button": "⬇️ ऐप इंस्टॉल कीजिए",
  "install.installed": "इंस्टॉल हो गया। होम स्क्रीन से CyberShield खोलिए — यह ऑफ़लाइन भी चलता है।",
  "install.dismissed": "इंस्टॉल रद्द हुआ। ब्राउज़र मेन्यू से कभी भी जोड़ सकते हैं: ⋮ → Install app।",
  "install.manual": "यह ब्राउज़र इंस्टॉल बटन नहीं देता। मेन्यू इस्तेमाल कीजिए: ⋮ → Install app (Chrome, Edge), या Share → Add to Home Screen (Safari)।",
  "install.iosTitle": "iPhone या iPad पर Safari से",
  "install.ios1": "Safari के टूलबार में Share बटन दबाइए।",
  "install.ios2": "नीचे स्क्रॉल कीजिए और “Add to Home Screen” चुनिए।",
  "install.ios3": "Add दबाइए। CyberShield पूरी स्क्रीन में खुलता है और ऑफ़लाइन चलता है।",
  "install.iosNote": "iPhone पर वेब ऐप सिर्फ़ Safari से जुड़ते हैं — iOS का Chrome और Firefox यह नहीं कर सकते।"
});

/* ---- printable sheet ---- */
Object.assign(UI_TEXT.en, {
  "print.title": "CyberShield — the first hour, on one sheet",
  "print.sub": "1930 · your bank · cybercrime.gov.in — keep every reference number",
  "print.letter": "Complaint letter to your bank"
});
Object.assign(UI_TEXT.hi, {
  "print.title": "CyberShield — पहला घंटा, एक ही पन्ने पर",
  "print.sub": "1930 · आपका बैंक · cybercrime.gov.in — हर संदर्भ संख्या सँभालकर रखिए",
  "print.letter": "बैंक को शिकायत पत्र"
});
