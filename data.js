/* CyberShield content — plain data, no dependencies. */

/* ------------------------------------------------------------------ */
/* 1. HELP SCENARIOS — what happened?                                  */
/* ------------------------------------------------------------------ */
const HELP_SCENARIOS = [
  {
    id: "money-lost",
    emoji: "💸",
    label: "Money left my account",
    title: "Unauthorised debit / UPI fraud",
    urgency: "high",
    summary: "Act now. The first 60 minutes give your bank the best chance to freeze the money before it is moved again.",
    steps: [
      { time: "0–10 min", title: "Call 1930", body: "The national cyber-fraud helpline. Say: \"Money was debited without my consent\", give the amount, time and UTR. Write down the acknowledgement number." },
      { time: "0–10 min", title: "Call your bank", body: "Use the number printed on your card or in your banking app — never a number from the suspicious message. Ask them to block the card or UPI and mark the transaction as disputed." },
      { time: "10–30 min", title: "File on cybercrime.gov.in", body: "Choose \"Report Financial Fraud\", attach screenshots and the UTR, and upload the 1930 acknowledgement. Keep the complaint number." },
      { time: "Same day", title: "Put it in writing", body: "Email your branch with the complaint number and a short timeline. A written trail is what gets refunds moving." },
      { time: "If nothing moves", title: "Escalate", body: "Ask for the bank's Nodal Officer, then file with the RBI Ombudsman (cms.rbi.org.in). Banks must resolve unauthorised-transaction complaints under RBI rules." }
    ],
    keep: ["Transaction ID / UTR", "Screenshots of the SMS and app", "Bank account and card details", "Your phone number", "Date, time and amount"],
    draft:
      "Subject: Unauthorised transaction — complaint and request for hold\n\n" +
      "Dear Sir/Madam,\n\n" +
      "An amount of Rs. ______ was debited from my account ______ on ____/____/______ at ____ hrs without my authorisation (UTR: ____________).\n\n" +
      "I have reported this to the cyber-fraud helpline 1930 (acknowledgement: ____________) and filed a complaint on cybercrime.gov.in (complaint no.: ____________).\n\n" +
      "I request you to: (1) block the card/UPI access, (2) place a hold on the beneficiary account, and (3) credit the disputed amount as per RBI's zero-liability rules for unauthorised electronic transactions.\n\n" +
      "Attached: screenshots and transaction details.\n\n" +
      "Regards,\nName:\nAccount no.:\nMobile:"
  },
  {
    id: "otp-shared",
    emoji: "🔢",
    label: "I shared an OTP or PIN",
    title: "OTP, PIN or CVV shared with someone",
    urgency: "high",
    summary: "Your account is exposed right now. Treat it as an active attack, not a mistake to feel embarrassed about.",
    steps: [
      { time: "Right now", title: "Freeze the access", body: "Call your bank and ask to block the card, UPI and net banking. Changing the PIN alone may not be enough — the fraudster may have set up a new payee." },
      { time: "Within 10 min", title: "Call 1930", body: "Report that credentials were shared. If money has not moved yet, the bank can still stop it." },
      { time: "Within 30 min", title: "Change passwords", body: "From a different, trusted device: banking password, UPI PIN, email password. Turn on two-factor authentication." },
      { time: "Same day", title: "Check for unauthorised changes", body: "Look for new payees, new devices, changed email/mobile on the account. Remove anything you do not recognise." },
      { time: "Then", title: "File the complaint", body: "cybercrime.gov.in → Report Financial Fraud (or Report Other Cyber Crime if no money moved yet). Save the number." }
    ],
    keep: ["Which OTP/PIN was shared and when", "The caller's number or app", "Screenshots of the conversation", "Any debit alerts"],
    draft:
      "Subject: Credentials compromised — request to freeze and audit my account\n\n" +
      "Dear Sir/Madam,\n\n" +
      "I shared an OTP/PIN with an unknown caller on ____/____/______. I have blocked my card/UPI and changed my passwords.\n\n" +
      "Please: (1) audit my account for new payees and devices, (2) keep a hold on any pending transfers, and (3) confirm in writing that no further debits will be processed without my fresh authorisation.\n\n" +
      "1930 acknowledgement: ____________\nCybercrime complaint no.: ____________\n\nRegards,\nName:\nAccount no.:\nMobile:"
  },
  {
    id: "upi-collect",
    emoji: "📲",
    label: "A 'collect request' or QR scan",
    title: "UPI collect request / QR code trick",
    urgency: "high",
    summary: "A collect request is a request to PAY, never to receive. Approving it with your PIN sends your money out.",
    steps: [
      { time: "Immediately", title: "Decline it", body: "Do not enter your UPI PIN. Entering the PIN always sends money out — even if the app calls it \"receiving\"." },
      { time: "If you already approved", title: "Call 1930 and your bank", body: "Report the debit, block UPI, and ask them to raise a chargeback. Speed decides whether the money is recovered." },
      { time: "Within 30 min", title: "Report on the portal", body: "cybercrime.gov.in → Report Financial Fraud. Add the UPI ID of the requester and a screenshot." },
      { time: "If you scanned a shop QR", title: "Tell the shop + bank", body: "Fake QR stickers pasted over real ones are common. Report it to the merchant and your bank in writing." }
    ],
    keep: ["Screenshot of the request", "UPI ID / merchant name", "UTR of the debit", "Time of approval"],
    draft:
      "Subject: Fraudulent UPI collect request approved — dispute\n\n" +
      "Dear Sir/Madam,\n\n" +
      "I approved a UPI collect request on ____/____/______ believing it was a credit. Rs. ______ was debited to UPI ID ____________ (UTR: ____________).\n\n" +
      "I have reported it to 1930 (ack: ____________) and cybercrime.gov.in (complaint: ____________).\n\n" +
      "Please freeze the beneficiary, raise a chargeback and credit the amount.\n\nRegards,\nName:\nUPI ID:\nMobile:"
  },
  {
    id: "hacked",
    emoji: "🔓",
    label: "My account was hacked",
    title: "Social media, email or messaging account taken over",
    urgency: "medium",
    summary: "The attacker now talks to your contacts as you. Lock them out first, then warn the people who trust you.",
    steps: [
      { time: "First", title: "Use the official recovery flow", body: "From the app or site itself: \"Forgot password\" → \"No access to phone/email\" → identity verification. Do not use a recovery link someone sent you." },
      { time: "Then", title: "Secure the email first", body: "Email is the master key. Change that password, revoke other sessions, turn on 2FA, and check forwarding rules the attacker may have added." },
      { time: "Then", title: "Warn your contacts", body: "Post or message: \"My account was hacked — ignore any money requests from it.\" Scammers often run loan or emergency-money scams on stolen accounts." },
      { time: "Report", title: "File a complaint", body: "cybercrime.gov.in → Report Other Cyber Crime → Social Media Account Hacking. Also use the platform's impersonation report form." },
      { time: "If money was sent", title: "Treat it as fraud", body: "Call 1930 and your bank — stolen-account scams often end in a transfer." }
    ],
    keep: ["Your username / registered email", "Screenshots of the fake posts or messages", "Dates of suspicious logins", "Any device names you don't recognise"],
    draft:
      "Subject: My account was hacked and is being used to contact my network\n\n" +
      "My account ____________ was accessed without my permission on ____/____/______. I have started the platform's recovery process and changed my passwords.\n\n" +
      "Please preserve login records for the period and assist with restoring access. Any messages sent from the account in that window were not from me.\n\nRegards,\nName:\nUsername:\nMobile:"
  },
  {
    id: "phishing",
    emoji: "🎣",
    label: "I clicked a link / entered details",
    title: "Phishing link, fake app or fake website",
    urgency: "high",
    summary: "Assume the details you typed are already in someone's hands. Change them before they are used.",
    steps: [
      { time: "Right now", title: "Stop and disconnect", body: "Close the page. Do not re-enter anything. If you installed an app from a link, uninstall it and run a security scan." },
      { time: "Within 15 min", title: "Change the password", body: "For that account and any account using the same password. Do it from a different device if possible. Turn on 2FA." },
      { time: "Within 15 min", title: "Protect the money", body: "Call your bank, block the card if you entered card details, and reset your UPI PIN. Check recent transactions line by line." },
      { time: "Same day", title: "Report the link", body: "cybercrime.gov.in lets you report phishing URLs. Also report to the impersonated brand and forward suspicious SMS to 1909 (DoT's spam reporting number)." }
    ],
    keep: ["The full link / sender number", "Screenshot of the page", "What you entered (password, card, OTP)", "Time of entry"],
    draft:
      "Subject: Phishing page visited — credentials changed and account to be monitored\n\n" +
      "I entered my ____________ details on a fake website at ____ hrs on ____/____/______. I have since changed my password/PIN and enabled 2FA.\n\n" +
      "Please monitor my account for unauthorised access and block any card/UPI access initiated after that time.\n\n1930 acknowledgement: ____________\n\nRegards,\nName:\nAccount no.:\nMobile:"
  },
  {
    id: "sextortion",
    emoji: "🫂",
    label: "Someone is blackmailing me",
    title: "Sextortion, morphed photos or video-call blackmail",
    urgency: "high",
    summary: "This is a crime against you, not your fault. Paying never ends it — it confirms you will pay again. You are not alone in this.",
    steps: [
      { time: "First", title: "Do not pay", body: "Payment is treated as a signal to demand more. Stop replying. Do not delete the chat — it is evidence." },
      { time: "Then", title: "Lock down the account", body: "Change passwords, make your profile private, check who can see your friends list, and turn off message requests from strangers." },
      { time: "Report", title: "File on cybercrime.gov.in", body: "\"Report Other Cyber Crime\" → Cyber Bullying / Stalking / Sextortion. Upload screenshots and the profile links. You can request confidentiality." },
      { time: "Call", title: "Talk to a human", body: "Call 1930, or 1091 (women's helpline) or 1098 (childline, under 18). A trusted friend or family member makes this much easier." },
      { time: "If it involves images", title: "Ask for takedown", body: "Platforms have emergency reporting for non-consensual intimate images. Report each profile; keep the report numbers." }
    ],
    keep: ["Screenshots of the chat and profile", "The account handles / numbers", "Payment demands", "Any call recordings"],
    draft:
      "Subject: Complaint of sextortion / blackmail — request for confidentiality\n\n" +
      "An unknown person is threatening to publish morphed/private images of me and demanding Rs. ______.\n\n" +
      "Account/handle: ____________\nPlatform: ____________\nFirst contact: ____/____/______\n\n" +
      "I have not paid. I request confidentiality and action under the IT Act and BNS provisions on extortion and privacy.\n\nRegards,\nName (may be withheld on request):\nMobile:"
  },
  {
    id: "job-scam",
    emoji: "🧑‍💼",
    label: "A job or investment offer",
    title: "Fake job, task-based earnings or 'guaranteed' investment",
    urgency: "medium",
    summary: "The pattern is always the same: small early payouts to build trust, then a big deposit that disappears.",
    steps: [
      { time: "Immediately", title: "Stop depositing", body: "Any job that asks you to pay a joining fee, security deposit, laptop fee or \"investment to unlock tasks\" is a scam. Real employers never ask." },
      { time: "Then", title: "Check the employer", body: "Find the company's own website and call the number listed there — not any number from the chat. Search \"company name + scam\"." },
      { time: "If money was sent", title: "Act in the golden hour", body: "Call 1930 and your bank, then file on cybercrime.gov.in with the UPI IDs and chat screenshots." },
      { time: "Report the group", body: "Report the WhatsApp/Telegram group and the app to the platform, and the recruiter profile to the job site." }
    ],
    keep: ["Chat screenshots", "UPI IDs / bank details you paid", "The app or website link", "Offer letter / fake ID cards"],
    draft:
      "Subject: Fake job / investment fraud — complaint\n\n" +
      "I was contacted by ____________ (phone/Telegram) offering ____________. I paid Rs. ______ across ______ transactions as \"fees/investment\".\n\n" +
      "UPI/bank details used: ____________\nApp/website: ____________\n\n" +
      "I have reported to 1930 (ack: ____________). Please freeze the accounts and register an FIR.\n\nRegards,\nName:\nMobile:"
  },
  {
    id: "sim-theft",
    emoji: "📵",
    label: "Phone stolen or SIM swapped",
    title: "Stolen phone, lost SIM or a sudden loss of network",
    urgency: "high",
    summary: "Your SIM can receive the OTPs for your bank. Block the SIM before anything else.",
    steps: [
      { time: "First", title: "Block the SIM", body: "Call your operator from another phone and block the SIM. Then get a duplicate SIM only at an official store with ID." },
      { time: "Then", title: "Block the phone", body: "Use Sanchar Saathi's CEIR (sancharsaathi.gov.in) to report the stolen handset and block it across networks. File a police complaint / e-FIR too." },
      { time: "Then", title: "Lock the accounts", body: "Change email and banking passwords from a safe device. Check for new payees and log out all sessions. Enable 2FA that is not SMS-only where possible." },
      { time: "If money moved", title: "Call 1930", body: "SIM-swap fraud is financial fraud. Report it in the golden hour." }
    ],
    keep: ["IMEI number", "SIM number / operator", "Police complaint number", "Last known location and time"],
    draft:
      "Subject: Stolen handset / SIM — request to block and prevent OTP misuse\n\n" +
      "My phone (IMEI: ____________, mobile: ____________) was stolen/lost on ____/____/______. I have blocked the SIM and reported on CEIR.\n\n" +
      "Please monitor my account for OTP-based access and block any new device or payee added after that time.\n\nPolice complaint no.: ____________\n\nRegards,\nName:\nAccount no.:"
  }
];

/* ------------------------------------------------------------------ */
/* 2. SCAM LIBRARY                                                     */
/* ------------------------------------------------------------------ */
const SCAMS = [
  {
    id: "upi-collect", emoji: "📲", tag: "Payments", severity: "high",
    title: "UPI 'collect request'",
    blurb: "You get a request to pay, dressed up as money coming in.",
    how: [
      "A \"buyer\" for your second-hand item says they will send money and sends a UPI collect request instead.",
      "The request needs your PIN. Approving it debits your account — it never credits it.",
      "The scammer disappears, and the money is already moved through mule accounts."
    ],
    flags: ["Any request that needs your PIN to \"receive\" money", "Buyers who refuse cash on delivery or escrow", "Urgency: \"approve fast, I'm in a hurry\"", "Screenshots of fake 'payment successful' pages"],
    action: ["Never enter your UPI PIN to receive money", "Decline unknown collect requests, then block the sender", "Screenshot and report on cybercrime.gov.in if you approved one"]
  },
  {
    id: "qr-scam", emoji: "🔳", tag: "Payments", severity: "medium",
    title: "Fake QR code at the shop",
    blurb: "A sticker pasted over the real QR at a counter or on a bill.",
    how: [
      "The scammer sticks their own QR over the merchant's code, often at busy stalls, fuel pumps or parking lots.",
      "You scan, pay, and the shop says it never received the money.",
      "Verifying the payee name is the only defence."
    ],
    flags: ["A QR sticker that looks pasted on, glossy or crooked", "Payee name does not match the shop", "Merchant insists on scanning your phone instead", "Requests for a 'screenshot of the payment' from strangers"],
    action: ["Check the payee name before entering the PIN", "Report the fake QR to the shop and your bank", "Ask the cashier to show the amount received"]
  },
  {
    id: "fake-kyc", emoji: "🏦", tag: "Banking", severity: "high",
    title: "Fake KYC / account-block SMS",
    blurb: "\"Your account will be blocked today\" with a link. It's a credential harvester.",
    how: [
      "An SMS or WhatsApp message claims your KYC, PAN or Aadhaar is expiring and the account will be frozen.",
      "The link opens a page that looks like your bank and asks for net-banking credentials, card details or an OTP.",
      "Those details are used immediately to transfer money out."
    ],
    flags: ["A deadline measured in hours", "A link with a domain like sbi-kyc-verify.online", "Asks for card details or OTP on a website", "Sender ID that is a random 10-digit number"],
    action: ["Never click KYC links", "Open your bank's own app to check KYC status", "Forward the SMS to 1909 and delete it"]
  },
  {
    id: "otp-call", emoji: "☎️", tag: "Banking", severity: "high",
    title: "The OTP phone call",
    blurb: "A polite 'bank officer' who needs just one number to stop a fraud.",
    how: [
      "Caller claims to be from your bank, a wallet company or the police and says a fraud is in progress.",
      "They read out your own details to sound legitimate, then ask for the OTP 'to cancel the transaction'.",
      "The OTP is actually authorising their transfer."
    ],
    flags: ["Anyone asking for an OTP — no exceptions", "Caller ID spoofed to look like the bank", "Pressure to stay on the line and not tell family", "Requests to install a 'support' app"],
    action: ["Hang up and call the number on your card", "Never share OTP, PIN, CVV or passwords", "If shared, call 1930 immediately"]
  },
  {
    id: "digital-arrest", emoji: "🚔", tag: "Impersonation", severity: "high",
    title: "'Digital arrest' video call",
    blurb: "Fake CBI/police on camera, an urgent case, and a demand for 'verification' money.",
    how: [
      "A caller says a parcel with drugs or fake documents was found in your name, or that you are linked to a money-laundering case.",
      "They move you to a video call with a uniformed 'officer' in a fake police backdrop and show forged notices.",
      "You are told to stay on the call, tell no one, and transfer money to a 'government verification account'."
    ],
    flags: ["Police never arrest or interrogate over video call", "Telling you to keep it secret from family", "Any 'government account' for verification money", "Notices with spelling errors and no case number you can verify"],
    action: ["Hang up. There is no case.", "Tell a family member immediately", "Report to 1930 and cybercrime.gov.in"]
  },
  {
    id: "task-job", emoji: "💼", tag: "Jobs & money", severity: "high",
    title: "Task / part-time job scam",
    blurb: "Like videos, get paid, then 'invest' to unlock bigger tasks.",
    how: [
      "A WhatsApp or Telegram recruiter offers ₹1,000–3,000 a day for liking videos or rating hotels.",
      "Small payouts arrive, building trust and a habit of depositing.",
      "A 'premium task' requires a deposit; the app then shows profits you can't withdraw unless you pay 'tax'."
    ],
    flags: ["A job offer that arrives unprompted on WhatsApp", "Any payment you must make to start work", "A brand-new app or website", "Withdrawal blocked until you pay more"],
    action: ["Never pay to get a job", "Do not install apps from chat links", "Report the group and file on cybercrime.gov.in"]
  },
  {
    id: "investment", emoji: "📈", tag: "Jobs & money", severity: "high",
    title: "Fake trading / investment app",
    blurb: "Beautiful dashboards showing profits that do not exist.",
    how: [
      "You're added to a 'stock tips' group with fake members posting profit screenshots.",
      "A 'mentor' guides you to a cloned trading app where your deposit shows as a growing balance.",
      "Withdrawal needs a fee, then a tax, then a 'SEBI clearance' — each one more money gone."
    ],
    flags: ["Guaranteed returns, zero risk", "Deposits to a personal account or UPI ID", "App not listed on the Play Store / App Store", "Withdrawal blocked until you pay a fee"],
    action: ["Check SEBI registration before investing", "Verify the app from the official store and the broker's own site", "Report to 1930 and cybercrime.gov.in; also report to SEBI SCORES"]
  },
  {
    id: "lottery", emoji: "🎁", tag: "Jobs & money", severity: "medium",
    title: "Lottery, prize and reward points",
    blurb: "\"You've won\" from a draw you never entered.",
    how: [
      "A message says you won a lottery, a car, or a crore in a TV show draw.",
      "To claim it you must pay a processing fee, GST, or courier charges.",
      "Every payment unlocks a new fee. The prize never exists."
    ],
    flags: ["A draw you never entered", "Any fee to receive a prize", "Links to claim 'reward points' before they expire", "Asked for Aadhaar/PAN photos upfront"],
    action: ["Delete and block", "Never pay a fee for a prize", "Report the number to 1909"]
  },
  {
    id: "loan-app", emoji: "⚡", tag: "Jobs & money", severity: "high",
    title: "Instant loan app trap",
    blurb: "₹5,000 in minutes, then contact-list blackmail.",
    how: [
      "An ad offers an instant loan with no documents. The app asks for contacts, gallery and SMS permissions.",
      "A small amount is disbursed and the app demands repayment at illegal interest rates within days.",
      "If you resist, the operator calls your contacts and sends morphed photos."
    ],
    flags: ["Instant approval with no paperwork", "Wants contacts / gallery / SMS access", "Payment to a personal account", "Threats within days of disbursal"],
    action: ["Only use RBI-regulated lenders", "Deny contacts and gallery permissions", "Report to 1930 and cybercrime.gov.in; keep the threats as evidence"]
  },
  {
    id: "romance", emoji: "💔", tag: "Social", severity: "medium",
    title: "Romance / 'wrong number' friendship",
    blurb: "Weeks of warmth, then one emergency that needs money.",
    how: [
      "A friendly stranger messages you — often a 'wrong number' that turns into daily conversation.",
      "After building trust, a story appears: a hospital bill, a customs fee for a gift, a stuck investment.",
      "Money sent is never recovered; the profile is usually stolen photos."
    ],
    flags: ["Fast, intense affection from a stranger", "Excuses to never video call", "Any request for money, gift cards or crypto", "A 'gift parcel' stuck at customs"],
    action: ["Reverse-image search the profile photos", "Never send money to someone you have not met", "Report the profile and tell someone you trust"]
  },
  {
    id: "sextortion", emoji: "🎥", tag: "Social", severity: "high",
    title: "Video call / sextortion blackmail",
    blurb: "A recorded call used to demand money.",
    how: [
      "A video call from an attractive stranger turns intimate; the call is recorded.",
      "Within minutes, screenshots appear with demands for money, plus a threat to send them to your contacts.",
      "Paying increases the demands — the material stays with them."
    ],
    flags: ["Unsolicited intimate video calls", "Immediate demands after the call", "Threats to contact your family or employer", "Payment via gift cards, crypto or UPI"],
    action: ["Do not pay, do not reply further", "Do not delete evidence — screenshot everything", "Report on cybercrime.gov.in and call 1930; talk to someone you trust"]
  },
  {
    id: "phishing-mail", emoji: "🎣", tag: "Banking", severity: "medium",
    title: "Phishing email or fake invoice",
    blurb: "A perfectly formatted email with one wrong link.",
    how: [
      "An email mimics a bank, courier, tax department or a colleague, with an attachment or a login button.",
      "The page looks real but the domain is slightly wrong (icici-verify.com, incometax-refund.in).",
      "Entered credentials or card details are harvested instantly."
    ],
    flags: ["Sender domain differs from the brand", "Generic greeting and odd grammar", "Attachments like 'invoice.zip' or '.html'", "Login links instead of a direct app"],
    action: ["Hover or long-press a link to read the real domain", "Never log in from an email link — open the app", "Report the mail and forward to the brand's phishing address"]
  },
  {
    id: "sim-swap", emoji: "📵", tag: "Devices", severity: "high",
    title: "SIM swap / SIM clone",
    blurb: "Your phone suddenly loses signal — then your bank account empties.",
    how: [
      "A fraudster gets a duplicate SIM from a retailer using forged ID or a bribed employee.",
      "Your real SIM goes dead. The duplicate receives your OTPs.",
      "Bank passwords are reset and funds transferred in minutes."
    ],
    flags: ["Sudden 'No service' that lasts hours", "Unexpected SMS about a SIM replacement request", "Bank alerts you did not initiate", "Calls asking you to forward a 'SIM activation' code"],
    action: ["Call your operator immediately and block the SIM", "Never forward activation codes to anyone", "Report on Sanchar Saathi CEIR and to your bank"]
  }
];

/* ------------------------------------------------------------------ */
/* 3. QUIZ                                                             */
/* ------------------------------------------------------------------ */
const QUIZ = [
  {
    id: "q-kyc", from: "SBI-KYC", channel: "SMS",
    message: "Dear customer, your KYC will expire TODAY and your account will be BLOCKED. Update immediately: http://sbi-kyc-verify.online",
    verdict: "scam",
    why: "A deadline in hours, a fake domain (sbi-kyc-verify.online is not sbi.co.in) and a demand to act through a link. Banks never send KYC links.",
    tell: "Read the domain right to left — the real name sits just before .in/.com."
  },
  {
    id: "q-upi-paid", from: "Your UPI app", channel: "App notification",
    message: "₹340 paid to Blue Tokai Coffee, Bengaluru. UPI ref 412388905612. Not you? Call the number on the back of your card.",
    verdict: "legit",
    why: "It matches a payment you made, carries a real reference number, and points to a number you already have — not a link.",
    tell: "Legit alerts describe a transaction; they don't ask you to 'verify' anything."
  },
  {
    id: "q-lottery", from: "+91 88XXXX 4402", channel: "WhatsApp",
    message: "Congratulations! Your number won ₹25,00,000 in the KBC Lucky Draw. To release the prize, pay ₹4,999 processing fee to this UPI ID.",
    verdict: "scam",
    why: "You cannot enter a draw you never entered, and no real prize requires an upfront fee. This is the oldest one in the book.",
    tell: "Any 'prize' that needs a payment is a purchase, not a prize."
  },
  {
    id: "q-amazon", from: "Amazon", channel: "SMS",
    message: "Your order 405-7721345-2201 has been delivered to the reception desk. Thanks for shopping with us.",
    verdict: "legit",
    why: "No link, no urgency, no request for information — just a status update about an order you placed.",
    tell: "Status updates inform. Scams instruct."
  },
  {
    id: "q-otp-call", from: "Bank Officer", channel: "Phone call",
    message: "\"I'm calling from your bank's fraud desk. Someone is transferring money from your account right now. To cancel it, read me the 6-digit OTP we just sent you.\"",
    verdict: "scam",
    why: "The OTP is what authorises the transfer. Anyone who already sees the transaction does not need you to read it out — and no bank will ever ask.",
    tell: "The OTP protects the money from the caller."
  },
  {
    id: "q-cbi", from: "Unknown caller", channel: "Phone call",
    message: "\"This is CBI. A parcel with drugs was found in your name. Join a video call now, do not tell your family, and transfer ₹2 lakh to a government verification account.\"",
    verdict: "scam",
    why: "Agency impersonation plus secrecy plus a 'government account' for money. Police never investigate over video call or ask for a transfer.",
    tell: "Secrecy is the signature of a scam, not an investigation."
  },
  {
    id: "q-task-job", from: "HR Priya", channel: "WhatsApp",
    message: "Hi! Work from home opportunity: ₹2,000 per day for liking YouTube videos. Install this app to start — first task is free!",
    verdict: "scam",
    why: "An unsolicited job on WhatsApp that pays for 'liking' videos and wants you to install an app from a link. The real payment request comes in stage two.",
    tell: "Nobody pays ₹2,000 a day for taps — but many people pay to find out."
  },
  {
    id: "q-electricity", from: "Electricity Board", channel: "SMS",
    message: "Dear consumer, your electricity will be DISCONNECTED tonight at 9:30 PM because your bill was not updated. Call 98XXXXXX21 immediately.",
    verdict: "scam",
    why: "Disconnection threats with a mobile number to call are a classic. Boards do not collect payments over a phone call, and your bill status is in your own app.",
    tell: "A bill is checked in the official app, never through a stranger's number."
  },
  {
    id: "q-parcel", from: "India Post", channel: "SMS",
    message: "Your parcel is held at customs. Pay ₹25 re-delivery fee here: http://indiapost-redelivery.top/verify",
    verdict: "scam",
    why: "A tiny fee is bait to harvest card details, and .top is not indiapost.gov.in. Real couriers track through their own app or site.",
    tell: "A ₹25 'fee' is never about ₹25 — it is about your card number."
  },
  {
    id: "q-swiggy", from: "Swiggy", channel: "App notification",
    message: "Your order from Anand Sweets is on the way. Arriving in 12 minutes. Track it in the app.",
    verdict: "legit",
    why: "Expected order, no external link, no request for details. 'Track it in the app' is the safe pattern.",
    tell: "Safe messages send you back to an app you already installed."
  }
];

/* ------------------------------------------------------------------ */
/* 4. DECODER RULES                                                    */
/* ------------------------------------------------------------------ */
const DECODER_RULES = [
  { re: /\b(urgent|immediately|right now|today|tonight|within \d+ ?(hours?|hrs?|minutes?)|last (warning|chance)|final notice|expir(e|es|ed|ing)|suspend(ed)?|block(ed)?|disconnect(ed)?)\b/i, w: 14, label: "Manufactured urgency", tip: "Real institutions give you days or weeks, in writing — not minutes on a call." },
  { re: /\b(kyc|pan card|aadhaar|update your (details|account)|re-?verify|verify your (account|identity))\b/i, w: 16, label: "KYC / verify-your-account hook", tip: "Banks never ask for KYC through a link. Check inside your own banking app." },
  { re: /(https?:\/\/|www\.|bit\.ly|tinyurl|\.top\b|\.xyz\b|\.online\b|\.link\b|\.click\b|\.shop\b)/i, w: 14, label: "Contains a link / shortlink", tip: "Read the domain backwards: the real name sits right before .com, .in or .gov.in." },
  { re: /\b(otp|one[- ]time password|upi pin|m-?pin|cvv|card number|debit card|net ?banking password)\b/i, w: 20, label: "Asks for OTP / PIN / card details", tip: "No bank, wallet, police or delivery company ever needs your OTP or PIN." },
  { re: /\b(lottery|lucky draw|winner|congratulations|prize|jackpot|crore|lakh|gift|reward points)\b/i, w: 14, label: "Prize or lottery bait", tip: "A prize that needs a fee is not a prize. Delete it." },
  { re: /\b(click here|download (this|the) app|install (this|the) app|\.apk|anydesk|teamviewer|quick ?support|screen shar(e|ing)|remote access)\b/i, w: 18, label: "Wants an app install or screen sharing", tip: "Screen sharing hands over your bank account. No genuine support desk asks for it." },
  { re: /\b(police|cbi|ncb|customs|income tax|enforcement directorate|court|arrest|warrant|legal action|case (has been )?(filed|registered)|digital arrest)\b/i, w: 18, label: "Police / legal threat", tip: "Courts and police communicate in writing through official channels, never over WhatsApp." },
  { re: /\b(guaranteed returns?|double your money|\d{2,3}% (return|profit|daily)|trading tips|premium (group|tips)|sure ?shot|risk[- ]free)\b/i, w: 15, label: "Guaranteed-profit pitch", tip: "Guaranteed returns do not exist. Check SEBI registration before any deposit." },
  { re: /\b(work from home|part[- ]time|earn \d|daily income|salary|job offer|hiring|task|liking (videos|posts))\b/i, w: 10, label: "Job / earning offer", tip: "A real employer never asks you to pay or install an app from a chat link." },
  { re: /\b(electricity|water bill|recharge|parcel|courier|delivery (fee|failed)|redelivery|customs (fee|duty)|held at)\b/i, w: 9, label: "Bill or parcel hook", tip: "Track deliveries and bills only in the official app or site." },
  { re: /\b(send money|transfer (rs|₹|the amount)|pay .{0,12}(fee|charge|processing|gst|tax)|scan (this|the) qr|collect request|upi id)\b/i, w: 15, label: "Asks you to pay or scan", tip: "UPI PIN is only ever needed to send money, never to receive it." },
  { re: /\b(do not tell|don'?t tell|keep (this|it) (secret|confidential)|stay on (the )?(call|line)|do not hang up)\b/i, w: 18, label: "Demands secrecy", tip: "Any instruction to hide the conversation from family is the strongest scam signal there is." },
  { re: /\b(dear (customer|user|consumer|sir\/madam)|dear sir\/madam)\b/i, w: 6, label: "Generic greeting", tip: "Genuine senders usually use your name and reference number." },
  { re: /\b(whatsapp|telegram)\b/i, w: 4, label: "Pushed to a chat app", tip: "Banks, police and government offices do not run business on WhatsApp groups." }
];

const DECODE_SAMPLES = [
  "Dear customer, your electricity will be disconnected tonight. Call 98XXXXXX21 immediately to update your bill.",
  "Congratulations! You are selected for work from home. Earn ₹3,000 daily. Install this app: http://quick-earn.top",
  "This is CBI. A parcel with drugs was found in your name. Stay on the call, do not tell your family, transfer ₹1,50,000 for verification.",
  "Your KYC has expired. Click here to re-verify your account: http://sbi-kyc-verify.online"
];

/* ------------------------------------------------------------------ */
/* 5. CHECKLIST                                                        */
/* ------------------------------------------------------------------ */
const CHECKLIST = [
  { id: "c1", text: "Two-factor authentication is on for email, banking and social accounts." },
  { id: "c2", text: "My email and bank passwords are unique — not reused anywhere else." },
  { id: "c3", text: "1930 and my bank's official number are saved in my contacts." },
  { id: "c4", text: "I know that no one — not even 'bank staff' — ever needs my OTP, PIN or CVV." },
  { id: "c5", text: "I know receiving money never needs a PIN or a QR scan." },
  { id: "c6", text: "I check the domain before tapping any link that asks me to log in." },
  { id: "c7", text: "I install apps only from the Play Store / App Store, never from a chat link." },
  { id: "c8", text: "I will never install AnyDesk / TeamViewer for a 'support' call." },
  { id: "c9", text: "My phone has a screen lock, and updates are installed regularly." },
  { id: "c10", text: "I screenshot suspicious messages and note the time before deleting anything." },
  { id: "c11", text: "I talk to one family member before any 'urgent' money decision." },
  { id: "c12", text: "I know the golden-hour order: 1930 → bank → cybercrime.gov.in." }
];

/* ------------------------------------------------------------------ */
/* 6. SHARE TIPS                                                       */
/* ------------------------------------------------------------------ */
const SHARE_TIPS = [
  {
    id: "otp", emoji: "🔢", title: "The OTP rule",
    body: "No bank, wallet, delivery agent or police officer will ever ask for your OTP.\nThe OTP protects your money from the person asking for it."
  },
  {
    id: "golden", emoji: "⏱️", title: "The golden hour",
    body: "Money lost to UPI or card fraud can still be frozen — but only if you move fast.\nCall 1930 → call your bank → file on cybercrime.gov.in. Keep the reference numbers."
  },
  {
    id: "collect", emoji: "📲", title: "Collect request ≠ payment",
    body: "A UPI collect request is a request for you to pay. Approving it with your PIN sends money out.\nYou never need a PIN or a QR scan to receive money."
  },
  {
    id: "arrest", emoji: "🚔", title: "No arrest over video call",
    body: "There is no such thing as a digital arrest. Police do not interrogate on WhatsApp, demand secrecy, or ask for money to a 'government account'.\nHang up and tell someone."
  },
  {
    id: "domain", emoji: "🔗", title: "Read the domain",
    body: "A link can look like your bank and still be a fake.\nRead it right to left: the real name sits just before .com, .in or .gov.in. sbi-kyc-verify.online is not sbi.co.in."
  },
  {
    id: "job", emoji: "🧑‍💼", title: "A job never costs money",
    body: "No genuine employer asks for a joining fee, deposit or 'task investment'.\nIf you must pay to start earning, it is not a job."
  }
];

/* ==========================================================================
   Phase 2-4 content
   --------------------------------------------------------------------------
   Crime categories, extra crimes, more quiz questions, guided learning paths
   and the offline assistant's knowledge base. Hindi overlays live in
   i18n-content.js, keyed by the same ids.
   ========================================================================== */

/* ---- Crime categories (labels, descriptions and prevention: i18n-content.js) ---- */
const CRIME_CATEGORIES = [
  { id: "payments", emoji: "📲" },
  { id: "banking", emoji: "🏦" },
  { id: "impostor", emoji: "🎭" },
  { id: "money", emoji: "💼" },
  { id: "social", emoji: "💬" },
  { id: "devices", emoji: "📵" }
];

/* Category for every crime in the library (id -> category id). */
const SCAM_CATEGORIES = {
  "upi-collect": "payments",
  "qr-scam": "payments",
  "autopay-mandate": "payments",
  "fake-kyc": "banking",
  "otp-call": "banking",
  "phishing-mail": "banking",
  "digital-arrest": "impostor",
  "fake-support": "impostor",
  "deepfake-call": "impostor",
  "task-job": "money",
  "investment": "money",
  "lottery": "money",
  "loan-app": "money",
  "romance": "social",
  "sextortion": "social",
  "sim-swap": "devices"
};

/* ---- Three crimes added in Phase 2 ---- */
const EXTRA_SCAMS = [
  {
    id: "fake-support", category: "impostor", emoji: "🎧", tag: "Impersonation", severity: "high",
    title: "Fake customer care & screen sharing",
    blurb: "A 'support agent' who needs remote access to fix your problem.",
    how: [
      "You search for a bank, airline or courier helpline and call the number from a sponsored ad, a comment or a forwarded message — it belongs to the scammer.",
      "The 'agent' asks you to install AnyDesk, TeamViewer or a 'support' app so they can 'check the issue'.",
      "Once screen sharing starts they read your OTPs, open your banking app and move the money."
    ],
    flags: [
      "Support asking you to install a remote-access app",
      "Helpline numbers from search ads, social comments or forwards",
      "'Your screen is frozen, let me take control'",
      "Anyone asking for your UPI PIN 'to check the account'"
    ],
    action: [
      "Hang up and use only the number on your card or in the official app",
      "Never install remote-access apps for support",
      "If you already shared access: uninstall, change passwords, call 1930"
    ]
  },
  {
    id: "deepfake-call", category: "impostor", emoji: "🤖", tag: "Impersonation", severity: "high",
    title: "AI voice clone & deepfake video",
    blurb: "Your child's voice, a friend's face — generated in minutes.",
    how: [
      "A short clip of a voice or face posted publicly is enough to train a clone.",
      "The cloned voice calls a relative: 'I'm in trouble, send money now, don't tell anyone'.",
      "Video calls use looping footage or a face swap that looks right for about a minute."
    ],
    flags: [
      "An urgent money demand in a familiar voice",
      "Refusing to answer something only the real person would know",
      "Asking you to stay on the call and not tell family",
      "A video call where the face looks stiff or the lips are slightly out of sync"
    ],
    action: [
      "Hang up and call the person back on their saved number",
      "Ask a personal question only they could answer",
      "Report the number and profile; never pay"
    ]
  },
  {
    id: "autopay-mandate", category: "payments", emoji: "🔁", tag: "Payments", severity: "medium",
    title: "Silent UPI autopay mandates",
    blurb: "A ₹10 'verification' that becomes a monthly debit.",
    how: [
      "A small payment or mandate is set up while you think you are verifying an account or claiming a refund.",
      "The mandate allows recurring debits of a much larger amount, often without an OTP each time.",
      "Money leaves weekly or monthly until you find and cancel the mandate."
    ],
    flags: [
      "'Set up autopay to receive your refund'",
      "Requests to approve a mandate for ₹1–₹10",
      "Unknown recurring debits of the same amount",
      "Apps asking for autopay to 'verify' your account"
    ],
    action: [
      "Open your UPI app → Autopay / Mandates and cancel anything unfamiliar",
      "Report the mandate and merchant to your bank",
      "If money moved, call 1930 and file on cybercrime.gov.in"
    ]
  }
];

/* ---- Six more quiz questions (Phase 3) ---- */
const EXTRA_QUIZ = [
  {
    id: "q-password-reset", from: "IT Helpdesk", channel: "Email",
    message: "Your password expires today. Confirm your current password and choose a new one here: http://company-it-reset.top",
    verdict: "scam",
    why: "A reset flow never asks for your current password, and the domain is not your company's. The link exists to harvest both.",
    tell: "Changing a password should start from the app or site you already trust."
  },
  {
    id: "q-push-approve", from: "Unknown caller", channel: "Phone call",
    message: "\"I've sent a login approval to your bank app so I can verify your identity. Just tap Approve and read me the number that appears.\"",
    verdict: "scam",
    why: "Approving a login or payment request is the same as handing over the keys. Nobody verifying your identity needs you to approve their login.",
    tell: "If someone is asking you to approve, they are the one logging in."
  },
  {
    id: "q-screen-share", from: "Courier Support", channel: "WhatsApp",
    message: "Sir, your parcel is stuck at customs. Install AnyDesk and share your screen so I can fix the address and release it.",
    verdict: "scam",
    why: "Screen sharing gives the caller your banking app, your OTP pop-ups and your PIN. No courier needs remote access to deliver a parcel.",
    tell: "Remote access is never support. It is access."
  },
  {
    id: "q-autopay-link", from: "+91 70XXXX 1188", channel: "SMS",
    message: "Your Netflix autopay of ₹149 failed. Update your card here within 2 hours to avoid account suspension: http://netflix-billing.top",
    verdict: "scam",
    why: "A streaming service does not text a shortlink for card details. The deadline is invented and the domain is not netflix.com.",
    tell: "Billing problems are fixed inside the app, not through an SMS link."
  },
  {
    id: "q-deepfake-voice", from: "+91 99XXXX 0044", channel: "Voice note",
    message: "Mummy, my phone broke, this is my new number. I need ₹20,000 right now for an emergency. Please don't call, just send it.",
    verdict: "scam",
    why: "A new number, an emergency and a request not to call. That combination defeats the only check that works: calling the saved number.",
    tell: "'Don't call' is the tell. Always call back on the number you already have."
  },
  {
    id: "q-airport-wifi", from: "Free_Airport_WiFi", channel: "Wi-Fi login",
    message: "Welcome! Sign in with your bank username and password to get 2 hours of free internet.",
    verdict: "scam",
    why: "No airport, hotel or cafe needs your bank credentials for Wi-Fi. This is a credential harvester on a lookalike network.",
    tell: "Free Wi-Fi asks for an email or a room number — never a password that matters."
  }
];

/* ---- Guided learning paths (Phase 4) ---- */
const LEARNING_PATHS = [
  {
    id: "first-hour", emoji: "⏱️", level: "starter", minutes: 12,
    modules: [
      { id: "first-hour-1", href: "#flow" },
      { id: "first-hour-2", href: "#help" },
      { id: "first-hour-3", href: "#toolkit" },
      { id: "first-hour-4", href: "#quiz" }
    ]
  },
  {
    id: "daily", emoji: "🛡️", level: "core", minutes: 18,
    modules: [
      { id: "daily-1", href: "#library" },
      { id: "daily-2", href: "#decoder" },
      { id: "daily-3", href: "#toolkit" },
      { id: "daily-4", href: "#quiz" }
    ]
  },
  {
    id: "family", emoji: "👪", level: "guide", minutes: 15,
    modules: [
      { id: "family-1", href: "#share" },
      { id: "family-2", href: "#library" },
      { id: "family-3", href: "#scan" },
      { id: "family-4", href: "#help" }
    ]
  },
  {
    id: "work-money", emoji: "💼", level: "advanced", minutes: 22,
    modules: [
      { id: "work-money-1", href: "#library" },
      { id: "work-money-2", href: "#passwords" },
      { id: "work-money-3", href: "#decoder" },
      { id: "work-money-4", href: "#help" }
    ]
  }
];

/* ---- Offline assistant knowledge base (Phase 4) ----
   Answers are UI strings under kb.<id> in i18n-content.js; this only routes. */
const ASSISTANT_KB = [
  { id: "money", keywords: ["money", "debited", "deducted", "lost", "refund", "transaction", "utr"], href: "#help" },
  { id: "otp", keywords: ["otp", "one time password", "code", "shared", "pin", "cvv"], href: "#help" },
  { id: "kyc", keywords: ["kyc", "account blocked", "block", "pan", "aadhaar", "verify"], href: "#library" },
  { id: "job", keywords: ["job", "part time", "part-time", "task", "work from home", "earn", "hiring", "salary"], href: "#library" },
  { id: "investment", keywords: ["investment", "trading", "crypto", "returns", "profit", "stock", "tips", "telegram"], href: "#library" },
  { id: "loan", keywords: ["loan", "interest", "emi", "blackmail", "contacts"], href: "#library" },
  { id: "arrest", keywords: ["police", "cbi", "arrest", "parcel", "drugs", "court", "customs", "warrant"], href: "#library" },
  { id: "sextortion", keywords: ["blackmail", "photo", "video", "sextortion", "nude", "threat", "leak"], href: "#help" },
  { id: "collect", keywords: ["collect request", "qr", "scan", "receive money", "payer"], href: "#library" },
  { id: "hacked", keywords: ["hacked", "hack", "instagram", "whatsapp", "email", "account taken", "password changed"], href: "#help" },
  { id: "sim", keywords: ["sim", "stolen phone", "no service", "imei", "lost phone"], href: "#help" },
  { id: "support", keywords: ["customer care", "support", "anydesk", "screen share", "remote", "helpline"], href: "#library" },
  { id: "deepfake", keywords: ["deepfake", "voice", "clone", "ai call", "video call", "face"], href: "#library" },
  { id: "password", keywords: ["password", "2fa", "two factor", "passphrase", "manager"], href: "#passwords" },
  { id: "phishing", keywords: ["link", "phishing", "sms link", "clicked", "website", "domain"], href: "#decoder" },
  { id: "report", keywords: ["report", "complaint", "helpline", "1930", "police", "where", "portal"], href: "#help" },
  { id: "fallback", keywords: [], href: "#help" }
];
