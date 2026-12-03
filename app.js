/* ============ CyberShield — interactions ============ */
(function () {
  "use strict";

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const store = {
    get(key, fallback) {
      try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
      } catch { return fallback; }
    },
    set(key, value) {
      try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* private mode */ }
    }
  };

  const esc = (str) =>
    String(str).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------------------------- language state ---------------------------- */
  let lang = store.get("cs_lang", "en");
  if (SUPPORTED_LANGS.indexOf(lang) === -1) lang = "en";
  let C = localizedContent(lang);
  const T = (key, vars) => t(key, lang, vars);
  const redraws = [];

  let toastTimer;
  function toast(message) {
    const el = $("#toast");
    el.textContent = message;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  function copyText(text) {
    const legacyCopy = () => new Promise((resolve, reject) => {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      let ok = false;
      try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
      document.body.removeChild(ta);
      ok ? resolve() : reject(new Error("copy blocked"));
    });

    if (navigator.clipboard && window.isSecureContext) {
      // Clipboard API needs a user gesture; fall back when a browser refuses it.
      return navigator.clipboard.writeText(text).catch(legacyCopy);
    }
    return legacyCopy();
  }

  /**
   * Delivers a file to the user. In the Android build a WebView cannot run a
   * download, so blob bytes go through the bridge into the Downloads folder;
   * in a browser the normal anchor download is used.
   */
  function saveBlob(blob, filename, mime) {
    const bridge = window.AndroidScan;
    if (bridge && typeof bridge.saveFile === "function") {
      return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => {
          try {
            const base64 = String(reader.result || "").split(",")[1] || "";
            resolve(!!bridge.saveFile(base64, filename, mime));
          } catch (e) { resolve(false); }
        };
        reader.onerror = () => resolve(false);
        reader.readAsDataURL(blob);
      }).then((saved) => (saved ? true : anchorDownload(blob, filename)));
    }
    return Promise.resolve(anchorDownload(blob, filename));
  }

  function anchorDownload(blob, filename) {
    try {
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
      return true;
    } catch (e) { return false; }
  }

  function download(filename, content, type = "text/plain;charset=utf-8") {
    return saveBlob(new Blob([content], { type }), filename, type.split(";")[0]);
  }

  function setLang(next) {
    const apply = () => {
      lang = SUPPORTED_LANGS.indexOf(next) === -1 ? "en" : next;
      store.set("cs_lang", lang);
      C = localizedContent(lang);
      applyStaticText(lang);
      $$(".lang-switch button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
      redraws.forEach((fn) => fn());
    };

    // Cross-fade the whole app where the browser supports view transitions.
    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (document.startViewTransition && !reduced) document.startViewTransition(apply);
    else apply();
  }

  function initLangSwitch() {
    $$(".lang-switch button").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.lang === lang));
      btn.addEventListener("click", () => {
        if (btn.dataset.lang !== lang) setLang(btn.dataset.lang);
      });
    });
  }

  /* ---------------------------------------------------------------- */
  /* NAV + reveal                                                      */
  /* ---------------------------------------------------------------- */
  function initNav() {
    const links = $$(".main-nav a");
    const sections = links.map((a) => $(a.getAttribute("href"))).filter(Boolean);
    if ("IntersectionObserver" in window && sections.length) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = "#" + entry.target.id;
          links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === id));
        });
      }, { rootMargin: "-45% 0px -50% 0px" });
      sections.forEach((s) => io.observe(s));
    }
  }

  function initReveal() {
    const targets = $$(".section-head, .flow-step, .help-shell, .scan, .scam-grid, .quiz, .decoder, .toolkit, .share-grid, .hotline-strip, .quick-notes");
    targets.forEach((t) => t.classList.add("reveal"));
    if (!("IntersectionObserver" in window)) {
      targets.forEach((t) => t.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.06 });
    targets.forEach((t) => io.observe(t));
  }

  /* ---------------------------------------------------------------- */
  /* HELP SCENARIOS                                                    */
  /* ---------------------------------------------------------------- */
  function initHelp() {
    const picker = $("#helpPicker");
    const panel = $("#helpPanel");
    let activeId = C.help[0].id;
    let builtFor = null;

    function buildPicker() {
      picker.innerHTML = "";
      C.help.forEach((s) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "help-chip";
        btn.setAttribute("role", "tab");
        btn.setAttribute("aria-selected", String(s.id === activeId));
        btn.dataset.id = s.id;
        btn.innerHTML = `<span aria-hidden="true">${s.emoji}</span><span>${esc(s.label)}</span>`;
        btn.addEventListener("click", () => {
          activeId = s.id;
          $$(".help-chip", picker).forEach((b) => b.setAttribute("aria-selected", String(b.dataset.id === activeId)));
          render();
        });
        picker.appendChild(btn);
      });
      builtFor = lang;
    }

    function render() {
      if (builtFor !== lang) buildPicker();
      const s = C.help.find((x) => x.id === activeId) || C.help[0];
      panel.innerHTML = `
        <span class="urgency ${s.urgency}">${s.urgency === "high" ? T("help.actFast") : T("help.handleToday")}</span>
        <h3>${esc(s.title)}</h3>
        <p class="hp-summary">${esc(s.summary)}</p>
        <div class="step-list">
          ${s.steps.map((step, i) => `
            <div class="step-item">
              <span class="step-dot">${i + 1}</span>
              <div>
                <span class="step-time">${esc(step.time)}</span>
                <h4>${esc(step.title)}</h4>
                <p>${esc(step.body)}</p>
              </div>
            </div>`).join("")}
        </div>
        <div class="keep-box">
          <h5>${T("help.keep")}</h5>
          <ul>${s.keep.map((k) => `<li>${esc(k)}</li>`).join("")}</ul>
        </div>
        <div class="hp-actions">
          <a class="btn btn-danger" href="tel:1930">${T("help.call")}</a>
          <a class="btn btn-ghost" href="https://cybercrime.gov.in" target="_blank" rel="noopener">${T("help.portal")}</a>
          <button class="btn btn-ghost" data-act="copy">${T("help.copyDraft")}</button>
          <button class="btn btn-ghost" data-act="download">${T("help.saveSteps")}</button>
        </div>`;

      $("[data-act='copy']", panel).addEventListener("click", () => {
        copyText(s.draft)
          .then(() => toast(T("help.toastCopy")))
          .catch(() => toast(T("help.toastCopyFail")));
      });
      $("[data-act='download']", panel).addEventListener("click", () => {
        const text =
          `CYBERSHIELD — ${s.title}\n${"=".repeat(52)}\n\n${s.summary}\n\n` +
          s.steps.map((st, i) => `${i + 1}. [${st.time}] ${st.title}\n   ${st.body}`).join("\n\n") +
          `\n\n${T("help.keep").toUpperCase()}:\n- ${s.keep.join("\n- ")}\n\n` +
          `HELPLINES: 1930 · 112 · 1091\nPORTAL: https://cybercrime.gov.in\n\n--- Complaint draft ---\n${s.draft}\n`;
        download(`cybershield-${s.id}.txt`, text).then((ok) =>
          toast(ok ? T("help.toastSaved") : T("toast.saveFail")));
      });
    }

    redraws.push(() => {
      const previous = activeId;
      activeId = previous;
      buildPicker();
      render();
    });

    buildPicker();
    render();
  }

  /* ---------------------------------------------------------------- */
  /* SCAM LIBRARY                                                      */
  /* ---------------------------------------------------------------- */
  function initLibrary() {
    const grid = $("#scamGrid");
    const catGrid = $("#categoryGrid");
    const chipsWrap = $("#libraryChips");
    const search = $("#librarySearch");
    const savedBtn = $("#savedToggle");
    const savedCount = $("#savedCount");
    const empty = $("#libraryEmpty");
    const dialog = $("#scamDialog");
    const dialogBody = $("#dialogBody");

    let saved = new Set(store.get("cs_saved", []));
    let category = "All";
    let query = "";
    let savedOnly = false;
    let openId = null;
    let chipsFor = null;

    const categories = ["All", ...Array.from(new Set(SCAMS.map((s) => s.tag)))];
    const catLabel = (cat) => (cat === "All" ? T("lib.all") : T("tag." + cat));
    const tagLabel = (tag) => T("tag." + tag);

    /* Crime categories (Phase 2): a second, broader axis over the library. */
    let crimeCat = "All";
    const catOf = (s) => s.category || (typeof SCAM_CATEGORIES !== "undefined" ? SCAM_CATEGORIES[s.id] : "");
    const catTitle = (id) => T("cat." + id + ".title");

    function buildCategories() {
      if (!catGrid) return;
      if (typeof CRIME_CATEGORIES === "undefined") { catGrid.innerHTML = ""; return; }
      catGrid.innerHTML = CRIME_CATEGORIES.map((c) => {
        const n = C.scams.filter((s) => catOf(s) === c.id).length;
        const on = crimeCat === c.id;
        return `<button type="button" class="cat-card${on ? " on" : ""}" data-cat="${c.id}" aria-pressed="${on}">
          <span class="cat-emoji" aria-hidden="true">${c.emoji}</span>
          <strong>${esc(catTitle(c.id))}</strong>
          <span class="cat-count">${esc(T("lib.count", { n }))}</span>
          <p class="cat-desc">${esc(T("cat." + c.id + ".desc"))}</p>
          <p class="cat-prevent"><b>${esc(T("lib.prevent"))}:</b> ${esc(T("cat." + c.id + ".prevent"))}</p>
        </button>`;
      }).join("");
    }

    if (catGrid) {
      catGrid.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-cat]");
        if (!btn) return;
        crimeCat = crimeCat === btn.dataset.cat ? "All" : btn.dataset.cat;
        buildCategories();
        render();
      });
    }

    function buildChips() {
      chipsWrap.innerHTML = "";
      categories.forEach((cat) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "chip";
        b.textContent = catLabel(cat);
        b.setAttribute("aria-pressed", String(cat === category));
        b.addEventListener("click", () => {
          category = cat;
          $$(".chip", chipsWrap).forEach((c, i) =>
            c.setAttribute("aria-pressed", String(categories[i] === cat)));
          render();
        });
        chipsWrap.appendChild(b);
      });
      chipsFor = lang;
    }

    search.addEventListener("input", () => {
      query = search.value.trim().toLowerCase();
      render();
    });

    savedBtn.addEventListener("click", () => {
      savedOnly = !savedOnly;
      savedBtn.setAttribute("aria-pressed", String(savedOnly));
      render();
    });

    function render() {
      if (chipsFor !== lang) buildChips();
      const list = C.scams.filter((s) => {
        if (crimeCat !== "All" && catOf(s) !== crimeCat) return false;
        if (category !== "All" && s.tag !== category) return false;
        if (savedOnly && !saved.has(s.id)) return false;
        if (!query) return true;
        return (s.title + " " + s.blurb + " " + s.tag + " " + s.flags.join(" ")).toLowerCase().includes(query);
      });

      grid.innerHTML = list.map((s) => `
        <article class="scam-card" tabindex="0" role="button" data-id="${s.id}" aria-label="${esc(T("lib.open", { title: s.title }))}">
          <span class="scam-emoji" aria-hidden="true">${s.emoji}</span>
          <h3>${esc(s.title)}</h3>
          <p>${esc(s.blurb)}</p>
          <div class="scam-foot">
            <span class="tag">${esc(tagLabel(s.tag))}</span>
            <span class="sev ${s.severity}">${s.severity === "high" ? T("lib.highRisk") : T("lib.watchOut")}</span>
            <button class="star ${saved.has(s.id) ? "on" : ""}" data-star="${s.id}" aria-label="${esc(saved.has(s.id) ? T("lib.removeBookmark", { title: s.title }) : T("lib.bookmark", { title: s.title }))}" aria-pressed="${saved.has(s.id)}">${saved.has(s.id) ? "★" : "☆"}</button>
          </div>
        </article>`).join("");

      empty.hidden = list.length !== 0;
      savedCount.textContent = String(saved.size);
    }

    grid.addEventListener("click", (e) => {
      const star = e.target.closest("[data-star]");
      if (star) {
        e.stopPropagation();
        const id = star.dataset.star;
        if (saved.has(id)) saved.delete(id); else saved.add(id);
        store.set("cs_saved", Array.from(saved));
        render();
        toast(saved.has(id) ? T("toast.saved") : T("toast.removed"));
        return;
      }
      const card = e.target.closest(".scam-card");
      if (card) openDialog(card.dataset.id);
    });

    grid.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        const card = e.target.closest(".scam-card");
        if (card && !e.target.closest("[data-star]")) {
          e.preventDefault();
          openDialog(card.dataset.id);
        }
      }
    });

    function openDialog(id) {
      const s = C.scams.find((x) => x.id === id);
      if (!s) return;
      openId = id;
      dialogBody.innerHTML = `
        <div class="dialog-inner">
          <div class="d-title">
            <span class="scam-emoji" aria-hidden="true">${s.emoji}</span>
            <div>
              <h3>${esc(s.title)}</h3>
              <div class="scam-foot" style="margin-top:8px">
                <span class="tag">${esc(tagLabel(s.tag))}</span>
                <span class="sev ${s.severity}">${s.severity === "high" ? T("lib.highRisk") : T("lib.watchOut")}</span>
              </div>
            </div>
          </div>
          <p class="d-blurb">${esc(s.blurb)}</p>
          <div class="d-sec">
            <h5>${T("dialog.how")}</h5>
            <ul>${s.how.map((h) => `<li>${esc(h)}</li>`).join("")}</ul>
          </div>
          <div class="d-sec why">
            <h5>${T("dialog.flags")}</h5>
            <ul>${s.flags.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
          </div>
          <div class="d-sec do">
            <h5>${T("dialog.do")}</h5>
            <ul>${s.action.map((a) => `<li>${esc(a)}</li>`).join("")}</ul>
          </div>
          <div class="hp-actions">
            <a class="btn btn-danger" href="tel:1930">📞 1930</a>
            <a class="btn btn-ghost" href="#help" data-close>${T("dialog.openFlow")}</a>
            <button class="btn btn-ghost" data-save>${saved.has(s.id) ? T("dialog.saved") : T("dialog.save")}</button>
          </div>
        </div>`;
      $("[data-save]", dialogBody).addEventListener("click", (e) => {
        if (saved.has(s.id)) saved.delete(s.id); else saved.add(s.id);
        store.set("cs_saved", Array.from(saved));
        e.target.textContent = saved.has(s.id) ? T("dialog.saved") : T("dialog.save");
        render();
      });
      $("[data-close]", dialogBody)?.addEventListener("click", () => dialog.close());
      if (!dialog.open) dialog.showModal();
    }

    $("#dialogClose").addEventListener("click", () => {
      openId = null;
      dialog.close();
    });
    dialog.addEventListener("click", (e) => {
      if (e.target === dialog) {
        openId = null;
        dialog.close();
      }
    });

    redraws.push(() => {
      buildChips();
      buildCategories();
      render();
      if (openId && dialog.open) openDialog(openId);
    });

    buildChips();
    buildCategories();
    render();
  }

  /* ---------------------------------------------------------------- */
  /* QUIZ                                                              */
  /* ---------------------------------------------------------------- */
  function initQuiz() {
    const body = $("#quizBody");
    const bar = $("#quizBar");
    const stepLabel = $("#quizStep");
    const scoreEl = $("#quizScore");
    const streakEl = $("#quizStreak");
    const ALL_QUIZ = QUIZ.concat(typeof EXTRA_QUIZ !== "undefined" ? EXTRA_QUIZ : []);
    const total = ALL_QUIZ.length;

    let ids = [];
    let index = 0;
    let score = 0;
    let streak = 0;
    let bestStreak = 0;
    let answered = null;

    let lastRound = null;

    const shuffle = (arr) => {
      const a = arr.slice();
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
      }
      return a;
    };

    function current() {
      return C.quiz.find((q) => q.id === ids[index]) || C.quiz[0];
    }

    function start() {
      ids = shuffle(ALL_QUIZ.map((q) => q.id));
      index = 0; score = 0; streak = 0; bestStreak = 0; answered = null;
      lastRound = null;
      scoreEl.textContent = "0";
      streakEl.textContent = "0";
      render();
    }

    function render() {
      if (index >= ids.length) return finish();
      const q = current();
      bar.style.width = `${(index / ids.length) * 100}%`;
      stepLabel.textContent = T("quiz.question", { n: index + 1, total: ids.length });
      body.innerHTML = `
        <div class="chat">
          <div class="chat-avatar" aria-hidden="true">${q.channel === "Phone call" || q.channel === "फ़ोन कॉल" ? "☎️" : q.channel === "App notification" || q.channel === "ऐप सूचना" ? "🔔" : q.channel === "SMS" ? "💬" : "🟢"}</div>
          <div class="chat-main">
            <p class="chat-from">${esc(q.from)} <span class="chat-channel">${esc(q.channel)}</span></p>
            <div class="chat-bubble">${esc(q.message)}</div>
          </div>
        </div>
        <div class="quiz-actions">
          <button class="answer-btn scam" data-answer="scam">${T("quiz.answer.scam")}<small>${T("quiz.answer.scamSub")}</small></button>
          <button class="answer-btn safe" data-answer="legit">${T("quiz.answer.safe")}<small>${T("quiz.answer.safeSub")}</small></button>
        </div>
        <div id="quizFeedback"></div>`;
      $$(".answer-btn", body).forEach((btn) => btn.addEventListener("click", () => answer(btn.dataset.answer)));
      if (answered) paintAnswer(answered, false);
    }

    function answer(choice) {
      if (answered) return;
      answered = choice;
      paintAnswer(choice, true);
    }

    function paintAnswer(choice, applyScore) {
      const q = current();
      const correct = choice === q.verdict;
      const btns = $$(".answer-btn", body);

      btns.forEach((b) => {
        b.disabled = true;
        if (b.dataset.answer === q.verdict) b.classList.add("correct");
        else if (b.dataset.answer === choice) b.classList.add("wrong");
      });

      if (applyScore) {
        if (correct) {
          score++;
          streak++;
          bestStreak = Math.max(bestStreak, streak);
          scoreEl.textContent = String(score);
          streakEl.textContent = String(streak);
        } else {
          streak = 0;
          streakEl.textContent = "0";
        }
      }

      const fb = $("#quizFeedback");
      fb.innerHTML = `
        <div class="feedback ${correct ? "good" : "bad"}">
          <h4>${correct ? T("quiz.fbCorrect") : T("quiz.fbWrong")} — ${q.verdict === "scam" ? T("quiz.fbScam") : T("quiz.fbLegit")}</h4>
          <p>${esc(q.why)}</p>
          <p class="tell">💡 ${esc(q.tell)}</p>
          <button class="btn btn-primary btn-sm" id="quizNext">${index + 1 === ids.length ? T("quiz.result") : T("quiz.next")}</button>
        </div>`;
      $("#quizNext").addEventListener("click", () => {
        index++;
        answered = null;
        render();
      });
      if (applyScore) $("#quizNext").focus();
    }

    function rankIndex() {
      if (score === total) return 1;
      if (score >= total - 2) return 2;
      if (score >= total - 4) return 3;
      if (score >= total - 6) return 4;
      return 5;
    }

    function finish() {
      bar.style.width = "100%";
      stepLabel.textContent = T("quiz.answered", { total: ids.length });
      const best = Math.max(score, store.get("cs_quiz_best", 0));
      store.set("cs_quiz_best", best);
      const rank = T("quiz.rank" + rankIndex());
      lastRound = { score, rank, best };

      body.innerHTML = `
        <div class="quiz-end">
          <div class="score-big">${score}<span style="font-size:1.6rem;color:var(--muted)">/${total}</span></div>
          <h3>${esc(rank)}</h3>
          <p>${esc(T("quiz.blurb" + rankIndex()))}</p>
          <p class="muted small" style="margin-top:14px">${esc(T("quiz.best", { streak: bestStreak, best, total }))}</p>
          <div class="end-actions">
            <button class="btn btn-primary" id="quizAgain">${T("quiz.again")}</button>
            <button class="btn btn-ghost" id="quizShare">${T("quiz.share")}</button>
            <a class="btn btn-ghost" href="#library">${T("quiz.explore")}</a>
          </div>
        </div>`;

      $("#quizAgain").addEventListener("click", start);
      $("#quizShare").addEventListener("click", () => {
        const text = `${T("quiz.shareText", { score, total, rank })}\n${location.origin}${location.pathname}#quiz`;
        if (navigator.share) {
          navigator.share({ title: T("quiz.shareTitle"), text }).catch(() => {});
        } else {
          copyText(text).then(() => toast(T("toast.copied"))).catch(() => toast(T("toast.copyFail")));
        }
      });
    }

    redraws.push(() => {
      if (index >= ids.length || lastRound) finish();
      else render();
    });

    ids = ALL_QUIZ.map((q) => q.id);
    start();
  }

  /* ---------------------------------------------------------------- */
  /* DECODER                                                           */
  /* ---------------------------------------------------------------- */
  function initDecoder() {
    const input = $("#decodeInput");
    const btn = $("#decodeBtn");
    const clear = $("#decodeClear");
    const result = $("#decodeResult");
    const samples = $("#decodeSamples");

    function buildSamples() {
      samples.innerHTML = "";
      C.samples.forEach((sample, i) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "sample-btn";
        b.textContent = T("decoder.example", { n: i + 1 });
        b.addEventListener("click", () => fill(sample));
        samples.appendChild(b);
      });
    }

    function levelOf(weight) {
      if (weight >= 15) return "critical";
      if (weight >= 10) return "high";
      return "medium";
    }

    function levelLabel(level) {
      if (level === "critical") return T("decoder.critical");
      if (level === "high") return T("decoder.high");
      return T("decoder.caution");
    }

    function analyze() {
      const raw = input.value.trim();
      if (!raw) {
        result.innerHTML = `<p class="muted">${esc(T("decoder.empty"))}</p>`;
        return;
      }

      const hits = [];
      C.rules.forEach((rule) => {
        const match = raw.match(rule.re);
        if (match) hits.push({ label: rule.label, tip: rule.tip, w: rule.w, match: match[0] });
      });

      let score = Math.min(100, hits.reduce((sum, h) => sum + h.w, 0));

      // extra structural signals
      const moneyPattern = /\b(rs\.?|₹)\s?[\d,]{3,}/i.test(raw);
      const phonePattern = /\b[6-9]\d{9}\b/.test(raw.replace(/[^\d]/g, " "));
      const capsRatio = raw.length > 24 ? (raw.match(/[A-Z]/g) || []).length / raw.length : 0;
      if (moneyPattern) score = Math.min(100, score + 8);
      if (phonePattern) score = Math.min(100, score + 6);
      if (capsRatio > 0.35) score = Math.min(100, score + 6);

      hits.sort((a, b) => b.w - a.w);

      let dialLabel, verdictKey, dialColor;
      if (score >= 70) {
        dialLabel = T("decoder.critical"); dialColor = "#fb7185"; verdictKey = "decoder.verdictCritical";
      } else if (score >= 40) {
        dialLabel = T("decoder.high"); dialColor = "#fb923c"; verdictKey = "decoder.verdictHigh";
      } else if (score >= 15) {
        dialLabel = T("decoder.caution"); dialColor = "#fbbf24"; verdictKey = "decoder.verdictCaution";
      } else {
        dialLabel = T("decoder.low"); dialColor = "#34d399"; verdictKey = "decoder.verdictLow";
      }

      const countText = hits.length === 1
        ? T("decoder.patterns", { n: hits.length })
        : T("decoder.patternsPlural", { n: hits.length });
      const strongest = hits.length ? " · " + T("decoder.strongest", { label: hits[0].label }) : "";

      result.innerHTML = `
        <div class="risk-head">
          <div class="risk-dial" style="--r:${score};--dial:${dialColor}"><span>${score}</span></div>
          <div class="risk-text">
            <h4>${esc(T("decoder.riskTitle", { level: dialLabel }))}</h4>
            <p>${esc(countText)}${esc(strongest)}</p>
          </div>
        </div>
        ${hits.length ? `<div class="flag-list">${hits.map((h) => `
          <div class="flag">
            <span class="flag-sev ${levelOf(h.w)}">${esc(levelLabel(levelOf(h.w)))}</span>
            <div>
              <strong>${esc(h.label)} <span class="muted small">· “${esc(h.match.trim().slice(0, 40))}”</span></strong>
              <p>${esc(h.tip)}</p>
            </div>
          </div>`).join("")}</div>` : ""}
        <div class="verdict-box ${score >= 15 ? "danger" : "safe"}">${esc(T(verdictKey))}</div>
        <div class="hp-actions" style="margin-top:18px">
          <a class="btn btn-danger btn-sm" href="tel:1930">${T("help.call")}</a>
          <a class="btn btn-ghost btn-sm" href="https://cybercrime.gov.in" target="_blank" rel="noopener">${T("help.portal")}</a>
        </div>`;
    }

    function fill(text, focus) {
      input.value = text;
      if (focus !== false) input.focus();
      analyze();
    }

    btn.addEventListener("click", analyze);
    clear.addEventListener("click", () => {
      input.value = "";
      result.innerHTML = "";
      input.focus();
    });
    input.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") analyze();
    });

    redraws.push(() => {
      buildSamples();
      if (input.value.trim()) analyze();
    });

    buildSamples();

    return { fill };
  }

  /* ---------------------------------------------------------------- */
  /* CHECKLIST / TOOLKIT                                               */
  /* ---------------------------------------------------------------- */
  function initToolkit() {
    const list = $("#checklist");
    const ring = $("#toolkitRing");
    const pct = $("#toolkitPct");
    const status = $("#toolkitStatus");
    const sub = $("#toolkitSub");
    let done = new Set(store.get("cs_checklist", []));
    let listFor = null;

    function buildList() {
      list.innerHTML = C.checklist.map((item) => `
        <label class="check">
          <input type="checkbox" data-id="${item.id}" ${done.has(item.id) ? "checked" : ""} />
          <span>${esc(item.text)}</span>
        </label>`).join("");
      listFor = lang;
    }

    function update(save) {
      if (listFor !== lang) buildList();
      const count = C.checklist.filter((i) => done.has(i.id)).length;
      const percent = Math.round((count / C.checklist.length) * 100);
      ring.style.setProperty("--p", String(percent));
      pct.textContent = percent + "%";
      sub.textContent = T("toolkit.count", { done: count, total: C.checklist.length });
      if (percent === 100) status.textContent = T("toolkit.statusFull");
      else if (percent >= 60) status.textContent = T("toolkit.statusHigh");
      else if (percent >= 25) status.textContent = T("toolkit.statusMid");
      else status.textContent = T("toolkit.statusLow");
      if (save) store.set("cs_checklist", Array.from(done));
    }

    list.addEventListener("change", (e) => {
      const id = e.target.dataset.id;
      if (!id) return;
      if (e.target.checked) done.add(id); else done.delete(id);
      update(true);
    });

    $("#resetPlan").addEventListener("click", () => {
      done = new Set();
      $$("input[type=checkbox]", list).forEach((c) => { c.checked = false; });
      update(true);
      toast(T("toolkit.toastReset"));
    });

    $("#downloadPlan").addEventListener("click", () => {
      const count = C.checklist.filter((i) => done.has(i.id)).length;
      const text =
        T("plan.title") + "\n" + "=".repeat(40) + "\n" +
        T("plan.generated", { date: new Date().toLocaleDateString(), done: count, total: C.checklist.length }) + "\n\n" +
        C.checklist.map((i) => `${done.has(i.id) ? "[x]" : "[ ]"} ${i.text}`).join("\n") +
        "\n\n" + T("plan.emergency") + "\n" + "-".repeat(40) + "\n" +
        T("plan.emergencyBody") + "\n\n" +
        T("plan.golden") + "\n" + T("plan.never") + "\n";
      download("my-cyber-safety-plan.txt", text).then((ok) =>
        toast(ok ? T("toolkit.toastSaved") : T("toast.saveFail")));
    });

    redraws.push(() => {
      buildList();
      update(false);
    });

    buildList();
    update(false);
  }

  /* ---------------------------------------------------------------- */
  /* GOLDEN HOUR — act-now clock                                       */
  /* ---------------------------------------------------------------- */
  function initGoldenHour() {
    const root = $("#goldenHour");
    if (!root) return;
    const body = $("#ghBody");
    const WINDOW_MS = 60 * 60 * 1000;

    const STEPS = [
      { id: "call", key: "gh.s1", action: "tel:1930", actionLabel: "gh.call1930" },
      { id: "bank", key: "gh.s2" },
      { id: "portal", key: "gh.s3", action: "https://cybercrime.gov.in", actionLabel: "gh.openPortal", external: true },
      { id: "letter", key: "gh.s4" }
    ];

    let state = store.get("cs_gh", null);
    if (!state || !state.start || typeof state.start !== "number") state = null;
    if (state && !state.steps) state.steps = {};
    let timer = null;
    let armedUntil = 0;

    const pad = (n) => String(n).padStart(2, "0");
    const mmss = (ms) => {
      const total = Math.max(0, Math.round(ms / 1000));
      return pad(Math.floor(total / 60)) + ":" + pad(total % 60);
    };
    const locale = () => (lang === "hi" ? "hi-IN" : "en-IN");
    /* 24-hour, tabular timestamps: an evidence record should not need an AM/PM guess. */
    const clock = (ts) => new Date(ts).toLocaleTimeString(locale(), { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false });
    const dateStr = (ts) => new Date(ts).toLocaleDateString(locale(), { day: "2-digit", month: "short", year: "numeric" });
    const fullTime = (ts) => `${dateStr(ts)}, ${clock(ts)}`;
    const since = (ts) => "+" + mmss(ts - state.start);

    function persist() { store.set("cs_gh", state); }

    function recordText() {
      const lines = [T("gh.recordTitle"), "=".repeat(46), T("gh.recordStart", { time: fullTime(state.start) }), ""];
      STEPS.forEach((s, i) => {
        const ts = state.steps[s.id];
        lines.push(`${i + 1}. ${T(s.key)} — ${ts ? fullTime(ts) + " (" + since(ts) + ")" : T("gh.notDone")}`);
      });
      lines.push("");
      lines.push(T("gh.recordNotes") + ": " + (state.notes ? state.notes : "—"));
      lines.push(T("gh.recordElapsed", { elapsed: mmss(Date.now() - state.start) }));
      lines.push(T("gh.recordFooter"));
      return lines.join("\n");
    }

    function tick() {
      if (!state) return;
      const clockEl = $("#ghClock");
      if (!clockEl) return;
      const spent = Date.now() - state.start;
      const left = Math.max(0, WINDOW_MS - spent);
      clockEl.textContent = mmss(left);
      clockEl.classList.toggle("urgent", left <= 10 * 60 * 1000);
      const elapsedEl = $("#ghElapsed");
      if (elapsedEl) elapsedEl.textContent = T("gh.elapsed") + " " + mmss(spent);
      const fill = $("#ghFill");
      if (fill) fill.style.width = Math.min(100, (spent / WINDOW_MS) * 100) + "%";
      const notice = $("#ghNotice");
      if (notice && left === 0 && notice.dataset.closed !== "1") {
        notice.dataset.closed = "1";
        notice.textContent = T("gh.closed");
        notice.hidden = false;
      }
    }

    function startTicker() {
      clearInterval(timer);
      timer = setInterval(tick, 1000);
    }

    function paint() {
      if (!state) {
        body.innerHTML = `
          <div class="gh-idle">
            <button type="button" class="btn btn-danger btn-lg" data-gh-start>${esc(T("gh.start"))}</button>
            <p class="muted small">${esc(T("gh.startNote"))}</p>
          </div>`;
        return;
      }
      body.innerHTML = `
        <div class="gh-live">
          <div class="gh-top">
            <div>
              <span class="gh-label">${esc(T("gh.remaining"))}</span>
              <span class="gh-clock" id="ghClock" role="timer" aria-live="off">--:--</span>
              <span class="gh-elapsed" id="ghElapsed"></span>
            </div>
            <div class="gh-bar" aria-hidden="true"><span id="ghFill"></span></div>
            <p class="gh-started">${esc(T("gh.recordStart", { time: fullTime(state.start) }))}</p>
          </div>
          <ol class="gh-steps">
            ${STEPS.map((s, i) => {
              const ts = state.steps[s.id];
              return `<li class="gh-step${ts ? " done" : ""}">
                <span class="gh-num" aria-hidden="true">${ts ? "✓" : i + 1}</span>
                <div class="gh-step-main">
                  <h4>${esc(T(s.key))}</h4>
                  <p>${esc(T(s.key + "d"))}</p>
                  ${ts ? `<p class="gh-stamp">${esc(T("gh.stepDone", { time: clock(ts), elapsed: since(ts) }))}</p>` : ""}
                </div>
                <div class="gh-actions">
                  ${s.action ? `<a class="btn btn-ghost btn-sm" href="${s.action}"${s.external ? ' target="_blank" rel="noopener"' : ""}>${esc(T(s.actionLabel))}</a>` : ""}
                  <button type="button" class="btn btn-sm ${ts ? "btn-ghost" : "btn-primary"}" data-gh-mark="${s.id}" ${ts ? "disabled" : ""}>${esc(ts ? T("gh.done") : T("gh.mark"))}</button>
                </div>
              </li>`;
            }).join("")}
          </ol>
          <p class="gh-closed" id="ghNotice" hidden></p>
          <label class="field-label" for="ghNotes">${esc(T("gh.notes"))}</label>
          <input class="pw-input" id="ghNotes" type="text" autocomplete="off" value="${esc(state.notes || "")}" placeholder="${esc(T("gh.notesPh"))}" />
          <div class="gh-foot">
            <button type="button" class="btn btn-ghost btn-sm" data-gh-copy>${esc(T("gh.copy"))}</button>
            <button type="button" class="btn btn-ghost btn-sm" data-gh-download>${esc(T("gh.download"))}</button>
            <button type="button" class="btn btn-ghost btn-sm" data-gh-restart>${esc(T("gh.restart"))}</button>
          </div>
        </div>`;
      tick();
      startTicker();
    }

    body.addEventListener("click", (e) => {
      const startBtn = e.target.closest("[data-gh-start]");
      if (startBtn) {
        state = { start: Date.now(), steps: {}, notes: "" };
        persist();
        paint();
        toast(T("gh.started"));
        return;
      }
      const mark = e.target.closest("[data-gh-mark]");
      if (mark && state) {
        const id = mark.dataset.ghMark;
        if (!state.steps[id]) {
          state.steps[id] = Date.now();
          persist();
          paint();
          toast(T("gh.recorded"));
        }
        return;
      }
      if (e.target.closest("[data-gh-copy]")) {
        copyText(recordText()).then(() => toast(T("gh.copyToast"))).catch(() => toast(T("toast.copyFail")));
        return;
      }
      if (e.target.closest("[data-gh-download]")) {
        download("cybershield-golden-hour.txt", recordText()).then((ok) => toast(ok ? T("gh.exported") : T("toast.saveFail")));
        return;
      }
      const restart = e.target.closest("[data-gh-restart]");
      if (restart) {
        const now = Date.now();
        if (now > armedUntil) {
          armedUntil = now + 4000;
          restart.textContent = T("gh.restartConfirm");
          restart.classList.add("armed");
          setTimeout(() => {
            if (Date.now() >= armedUntil) {
              restart.textContent = T("gh.restart");
              restart.classList.remove("armed");
            }
          }, 4100);
        } else {
          armedUntil = 0;
          state = null;
          store.set("cs_gh", null);
          clearInterval(timer);
          paint();
          toast(T("gh.restartToast"));
        }
      }
    });

    body.addEventListener("input", (e) => {
      if (e.target.id === "ghNotes" && state) {
        state.notes = e.target.value;
        persist();
      }
    });

    redraws.push(paint);
    paint();
    if (state) startTicker();
  }

  /* ---------------------------------------------------------------- */
  /* PASSWORD LAB (Phase 3)                                            */
  /* ---------------------------------------------------------------- */
  /* Passwords that crack instantly regardless of "entropy" maths. */
  const PW_COMMON = ["password", "123456", "12345678", "qwerty", "admin", "welcome", "iloveyou", "letmein", "dragon", "monkey", "abc123", "111111", "000000", "india", "cricket", "money", "bank", "google", "facebook", "instagram", "whatsapp", "lord", "krishna", "shiva", "rahul", "amit"];

  const PW_WORDS = ["amber", "anchor", "basket", "bamboo", "cactus", "canyon", "copper", "cricket", "dolphin", "ember", "falcon", "forest", "galaxy", "garden", "harbor", "island", "jasper", "jungle", "kettle", "lagoon", "lantern", "lemon", "mango", "meadow", "meteor", "monsoon", "nectar", "orchid", "otter", "pepper", "planet", "quartz", "raven", "river", "rocket", "saffron", "silver", "sparrow", "summit", "sunset", "tiger", "timber", "tulip", "velvet", "violet", "walnut", "willow", "zephyr"];

  function initPassword() {
    const input = $("#pwInput");
    if (!input) return;
    const bar = $("#pwBar");
    const scoreEl = $("#pwScore");
    const bitsEl = $("#pwBits");
    const crackEl = $("#pwCrack");
    const outEl = $("#pwOut");

    const rand = (n) => {
      if (window.crypto && window.crypto.getRandomValues) {
        const a = new Uint32Array(1);
        window.crypto.getRandomValues(a);
        return a[0] % n;
      }
      return Math.floor(Math.random() * n);
    };

    /* A pattern a cracking rig does not have to guess character by character. */
    const isCommon = (p) => {
      const low = p.toLowerCase().replace(/[^a-z0-9]/g, "");
      if (!low) return false;
      if (PW_COMMON.some((c) => low === c || low === c + "1" || low === c + "123" || (low.length <= 12 && low.startsWith(c)))) return true;
      if (/^(.)\1+$/.test(p)) return true;
      if (/^(0123|1234|12345|abcdef|qwerty|asdf|abcd)/i.test(low)) return true;
      if (/^\d+$/.test(p)) return true;
      return false;
    };

    const bitsOf = (p) => {
      let set = 0;
      if (/[a-z]/.test(p)) set += 26;
      if (/[A-Z]/.test(p)) set += 26;
      if (/[0-9]/.test(p)) set += 10;
      if (/[^a-zA-Z0-9]/.test(p)) set += 33;
      if (!set || !p) return 0;
      return Math.round(p.length * Math.log2(set));
    };

    const crackText = (bits) => {
      const seconds = Math.pow(2, Math.min(bits, 240)) / 1e10;
      if (seconds < 1) return T("pw.instant");
      if (seconds < 60) return T("pw.sec", { n: Math.max(1, Math.round(seconds)) });
      if (seconds < 3600) return T("pw.min", { n: Math.round(seconds / 60) });
      if (seconds < 86400) return T("pw.hr", { n: Math.round(seconds / 3600) });
      if (seconds < 31557600) return T("pw.day", { n: Math.round(seconds / 86400) });
      const years = seconds / 31557600;
      if (years > 1e6) return T("pw.forever");
      if (years < 1000) return T("pw.yr", { n: Math.round(years) });
      return T("pw.century", { n: Math.round(years / 100).toLocaleString() });
    };

    function paint() {
      const value = input.value;
      const common = isCommon(value);
      const bits = common ? Math.min(bitsOf(value), 18) : bitsOf(value);
      const score = !value ? -1 : common ? 0 : bits < 28 ? 0 : bits < 40 ? 1 : bits < 60 ? 2 : bits < 80 ? 3 : 4;
      bar.style.width = score < 0 ? "0%" : ["10%", "30%", "55%", "80%", "100%"][score];
      bar.dataset.score = String(Math.max(0, score));
      scoreEl.textContent = score < 0 ? "—" : T("pw.score" + score);
      bitsEl.textContent = value ? T("pw.entropy", { bits }) : "";
      crackEl.textContent = value ? T("pw.crack", { time: crackText(bits) }) : "";
    }

    input.addEventListener("input", paint);

    $("#pwGenerate").addEventListener("click", () => {
      const lower = "abcdefghijkmnopqrstuvwxyz";
      const upper = "ABCDEFGHJKLMNPQRSTUVWXYZ";
      const digits = "23456789";
      const symbols = "!@#$%^&*-_=+?";
      const all = lower + upper + digits + symbols;
      const pick = (set) => set[rand(set.length)];
      const chars = [pick(lower), pick(upper), pick(digits), pick(symbols)];
      while (chars.length < 20) chars.push(pick(all));
      for (let i = chars.length - 1; i > 0; i--) {
        const j = rand(i + 1);
        [chars[i], chars[j]] = [chars[j], chars[i]];
      }
      input.value = chars.join("");
      outEl.textContent = input.value;
      paint();
    });

    $("#pwPassphrase").addEventListener("click", () => {
      const words = [];
      while (words.length < 4) {
        const w = PW_WORDS[rand(PW_WORDS.length)];
        if (words.indexOf(w) === -1) words.push(w);
      }
      input.value = words.join("-") + "-" + String(10 + rand(90));
      outEl.textContent = input.value;
      paint();
    });

    $("#pwCopy").addEventListener("click", () => {
      if (!input.value) return;
      copyText(input.value)
        .then(() => { outEl.textContent = input.value; toast(T("pw.copied")); })
        .catch(() => { outEl.textContent = input.value; toast(T("toast.copyFail")); });
    });

    redraws.push(paint);
    paint();
  }

  /* ---------------------------------------------------------------- */
  /* LEARNING PATHS + DASHBOARD + RESPONSE KIT (Phase 4)               */
  /* ---------------------------------------------------------------- */
  function initLearn() {
    const grid = $("#pathGrid");
    if (!grid) return;
    const dash = $("#dashBoard");
    const kit = $("#kitCard");
    const QUIZ_TOTAL = QUIZ.length + (typeof EXTRA_QUIZ !== "undefined" ? EXTRA_QUIZ.length : 0);

    let done = new Set(store.get("cs_paths", []));
    const totalModules = LEARNING_PATHS.reduce((n, p) => n + p.modules.length, 0);

    function buildPaths() {
      grid.innerHTML = LEARNING_PATHS.map((p) => {
        const finished = p.modules.filter((m) => done.has(m.id)).length;
        const pct = Math.round((finished / p.modules.length) * 100);
        return `<article class="path-card">
          <div class="path-top">
            <span class="path-emoji" aria-hidden="true">${p.emoji}</span>
            <span class="path-level">${esc(T("learn.level." + p.level))}</span>
            <span class="path-min">${p.minutes} min</span>
          </div>
          <h3>${esc(T("path." + p.id + ".title"))}</h3>
          <p class="path-blurb">${esc(T("path." + p.id + ".blurb"))}</p>
          <div class="path-bar" aria-hidden="true"><span style="width:${pct}%"></span></div>
          <p class="muted small">${esc(T("learn.progress", { done: finished, total: p.modules.length }))}</p>
          <ul class="path-mods">
            ${p.modules.map((m, i) => {
              const title = T("path." + p.id + ".m" + (i + 1));
              return `<li class="path-mod${done.has(m.id) ? " done" : ""}">
                <input type="checkbox" data-mod="${m.id}" ${done.has(m.id) ? "checked" : ""} aria-label="${esc(T("learn.mark", { title }))}" />
                <div>
                  <a href="${m.href}">${esc(title)}</a>
                  <small>${esc(T("path." + p.id + ".m" + (i + 1) + "d"))}</small>
                </div>
              </li>`;
            }).join("")}
          </ul>
        </article>`;
      }).join("");
    }

    function buildDash() {
      if (!dash) return;
      const checks = (store.get("cs_checklist", []) || []).length;
      const pct = Math.round((checks / C.checklist.length) * 100);
      const best = store.get("cs_quiz_best", 0);
      const saved = (store.get("cs_saved", []) || []).length;
      const scans = store.get("cs_scans", 0);
      const modules = done.size;

      let focus = T("dash.focusDone");
      if (pct < 100) focus = T("dash.focusChecklist", { pct });
      else if (best < QUIZ_TOTAL) focus = T("dash.focusQuiz");
      else if (!scans) focus = T("dash.focusScan");
      else if (modules < totalModules) focus = T("dash.focusPath");

      const watch = C.scams.filter((s) => s.severity === "high").slice(0, 3);

      dash.innerHTML = `
        <div class="dash-head">
          <h3>${esc(T("learn.dashboard"))}</h3>
          <p class="muted small">${esc(T("dash.note"))}</p>
        </div>
        <div class="dash-stats">
          <div class="dash-stat"><b>${pct}%</b><span>${esc(T("dash.checklist"))}</span></div>
          <div class="dash-stat"><b>${best}/${QUIZ_TOTAL}</b><span>${esc(T("dash.quiz"))}</span></div>
          <div class="dash-stat"><b>${saved}</b><span>${esc(T("dash.saved"))}</span></div>
          <div class="dash-stat"><b>${scans}</b><span>${esc(T("dash.scans"))}</span></div>
          <div class="dash-stat"><b>${modules}/${totalModules}</b><span>${esc(T("dash.modules"))}</span></div>
        </div>
        <p class="dash-focus"><b>${esc(T("dash.focus"))}:</b> ${esc(focus)}</p>
        <div class="dash-watch">
          <h4>${esc(T("dash.watch"))}</h4>
          <p class="muted small">${esc(T("dash.watchSub"))}</p>
          <ul>
            ${watch.map((s) => `<li><span aria-hidden="true">${s.emoji}</span> ${esc(s.title)} <a href="#library" class="dash-open">${esc(T("dash.open"))}</a></li>`).join("")}
          </ul>
        </div>`;
    }

    grid.addEventListener("change", (e) => {
      const box = e.target.closest("[data-mod]");
      if (!box) return;
      const id = box.dataset.mod;
      if (box.checked) done.add(id); else done.delete(id);
      store.set("cs_paths", Array.from(done));
      buildPaths();
      buildDash();
    });

    const KITS = {
      first: ["kit.cardTitle", "kit.cardBody", "cybershield-first-hour.txt"],
      evidence: ["kit.evidenceTitle", "kit.evidenceBody", "cybershield-evidence-checklist.txt"],
      escalate: ["kit.escalateTitle", "kit.escalateBody", "cybershield-bank-complaint.txt"]
    };

    if (kit) {
      kit.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-kit]");
        if (!btn) return;
        const spec = KITS[btn.dataset.kit];
        if (!spec) return;
        const text = T(spec[0]) + "\n" + "=".repeat(48) + "\n\n" + T(spec[1]) + "\n";
        download(spec[2], text).then((ok) => toast(ok ? T("kit.saved") : T("toast.saveFail")));
      });
    }

    redraws.push(() => { buildPaths(); buildDash(); });
    buildPaths();
    buildDash();
  }

  /* ---------------------------------------------------------------- */
  /* OFFLINE ASSISTANT (Phase 4)                                       */
  /* ---------------------------------------------------------------- */
  function initAssistant() {
    const log = $("#aiLog");
    const form = $("#aiForm");
    const input = $("#aiInput");
    const chips = $("#aiSuggest");
    if (!log || !form) return;

    const messages = [];

    function match(text) {
      const hay = " " + text.toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, " ").replace(/\s+/g, " ").trim() + " ";
      let best = null;
      let bestScore = 0;
      ASSISTANT_KB.forEach((entry) => {
        if (!entry.keywords.length) return;
        let score = 0;
        entry.keywords.forEach((k) => {
          if (hay.indexOf(k.toLowerCase()) !== -1) score += k.split(" ").length * 3 + k.length / 8;
        });
        if (score > bestScore) { bestScore = score; best = entry; }
      });
      return best || ASSISTANT_KB.filter((e) => e.id === "fallback")[0] || ASSISTANT_KB[0];
    }

    function renderLog() {
      log.innerHTML = messages.map((m) => {
        if (m.role === "you") {
          return `<div class="ai-msg you"><span class="ai-who">${esc(T("ai.you"))}</span><p>${esc(m.text)}</p></div>`;
        }
        return `<div class="ai-msg bot"><span class="ai-who">${esc(T("ai.answerLabel"))}</span><p>${esc(T(m.key))}</p>
          <a class="btn btn-ghost btn-sm" href="${m.href}">${esc(T("ai.open"))}</a></div>`;
      }).join("");
      log.scrollTop = log.scrollHeight;
    }

    function buildChips() {
      if (!chips) return;
      chips.innerHTML = [];
      ["ai.s1", "ai.s2", "ai.s3", "ai.s4", "ai.s5"].forEach((key) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "chip";
        b.textContent = T(key);
        b.addEventListener("click", () => {
          input.value = T(key);
          form.requestSubmit();
        });
        chips.appendChild(b);
      });
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const text = input.value.trim();
      if (!text) return;
      input.value = "";
      messages.push({ role: "you", text });
      const hit = match(text);
      messages.push({ role: "bot", key: "kb." + hit.id, href: hit.href });
      renderLog();
    });

    redraws.push(() => { buildChips(); renderLog(); });
    buildChips();
    renderLog();
  }

  /* ---------------------------------------------------------------- */
  /* COMMUNITY CONTRIBUTIONS (Phase 4)                                 */
  /* ---------------------------------------------------------------- */
  function initCommunity() {
    const report = $("#comReport");
    const fix = $("#comFix");
    if (!report && !fix) return;
    const base = "https://github.com/Aashupokemon/CyberGOD/issues/new";

    function paint() {
      if (report) report.href = base + "?title=" + encodeURIComponent(T("com.reportTitle")) + "&body=" + encodeURIComponent(T("com.reportBody"));
      if (fix) fix.href = base + "?title=" + encodeURIComponent(T("com.fixTitle")) + "&body=" + encodeURIComponent(T("com.fixBody"));
    }

    redraws.push(paint);
    paint();
  }

  /* ---------------------------------------------------------------- */
  /* SHARE CARD                                                        */
  /* ---------------------------------------------------------------- */
  function initShare() {
    const canvas = $("#shareCanvas");
    const ctx = canvas.getContext("2d");
    const tipsWrap = $("#shareTips");
    const W = canvas.width, H = canvas.height;
    let current = 0;
    let tipsFor = null;

    function buildTips() {
      tipsWrap.innerHTML = "";
      C.tips.forEach((tip, i) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "chip";
        b.textContent = `${tip.emoji} ${tip.title}`;
        b.setAttribute("aria-pressed", String(i === current));
        b.addEventListener("click", () => {
          current = i;
          $$(".chip", tipsWrap).forEach((c, ci) => c.setAttribute("aria-pressed", String(ci === i)));
          draw();
        });
        tipsWrap.appendChild(b);
      });
      tipsFor = lang;
    }

    function roundRect(x, y, w, h, r) {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r);
      ctx.arcTo(x, y, x + w, y, r);
      ctx.closePath();
    }

    function wrap(text, maxWidth) {
      const lines = [];
      text.split("\n").forEach((paragraph) => {
        if (!paragraph.trim()) { lines.push(""); return; }
        let line = "";
        paragraph.split(" ").forEach((word) => {
          const test = line ? line + " " + word : word;
          if (ctx.measureText(test).width > maxWidth && line) {
            lines.push(line);
            line = word;
          } else {
            line = test;
          }
        });
        if (line) lines.push(line);
      });
      return lines;
    }

    function draw() {
      if (tipsFor !== lang) buildTips();
      const tip = C.tips[current];
      const disp = lang === "hi"
        ? "'Noto Sans Devanagari','Space Grotesk',system-ui,sans-serif"
        : "'Space Grotesk','Plus Jakarta Sans',system-ui,sans-serif";
      const body = lang === "hi"
        ? "'Noto Sans Devanagari','Plus Jakarta Sans',system-ui,sans-serif"
        : "'Plus Jakarta Sans',system-ui,sans-serif";

      const bg = ctx.createLinearGradient(0, 0, W, H);
      bg.addColorStop(0, "#0b1020");
      bg.addColorStop(0.55, "#151033");
      bg.addColorStop(1, "#1b0f24");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      const glow = (x, y, r, color) => {
        const g = ctx.createRadialGradient(x, y, 0, x, y, r);
        g.addColorStop(0, color);
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      };
      glow(140, 120, 460, "rgba(139,92,246,0.55)");
      glow(W - 90, 380, 420, "rgba(34,211,238,0.35)");
      glow(W * 0.4, H - 60, 500, "rgba(244,114,182,0.25)");

      ctx.strokeStyle = "rgba(255,255,255,0.16)";
      ctx.lineWidth = 3;
      roundRect(46, 46, W - 92, H - 92, 44);
      ctx.stroke();

      // badge
      ctx.fillStyle = "rgba(163,230,53,0.14)";
      roundRect(96, 116, 404, 66, 33);
      ctx.fill();
      ctx.strokeStyle = "rgba(163,230,53,0.5)";
      ctx.lineWidth = 2;
      roundRect(96, 116, 404, 66, 33);
      ctx.stroke();
      ctx.fillStyle = "#d9f99d";
      ctx.font = `700 27px ${body}`;
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText(T("share.cardBadge"), 128, 152);

      // emoji
      ctx.font = "135px system-ui, 'Segoe UI Emoji', 'Apple Color Emoji', sans-serif";
      ctx.textBaseline = "alphabetic";
      ctx.fillText(tip.emoji, 96, 350);

      // headline
      ctx.fillStyle = "#ffffff";
      ctx.font = `700 ${lang === "hi" ? 64 : 74}px ${disp}`;
      const headLines = wrap(tip.title, W - 200).slice(0, 2);
      let y = 470;
      headLines.forEach((line) => {
        ctx.fillText(line, 96, y);
        y += lang === "hi" ? 84 : 88;
      });

      // accent rule
      const rule = ctx.createLinearGradient(96, 0, 380, 0);
      rule.addColorStop(0, "#a3e635");
      rule.addColorStop(1, "#22d3ee");
      ctx.fillStyle = rule;
      roundRect(96, y - 20, 210, 8, 4);
      ctx.fill();

      // body
      ctx.fillStyle = "rgba(233,238,255,0.9)";
      ctx.font = `400 ${lang === "hi" ? 36 : 41}px ${body}`;
      y += lang === "hi" ? 76 : 70;
      const lineStep = lang === "hi" ? 58 : 60;
      const bodyLines = wrap(tip.body, W - 210).slice(0, 9);
      bodyLines.forEach((line) => {
        ctx.fillText(line, 96, y);
        y += lineStep;
      });

      // footer
      ctx.strokeStyle = "rgba(255,255,255,0.14)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(96, H - 260);
      ctx.lineTo(W - 96, H - 260);
      ctx.stroke();

      ctx.fillStyle = "#a3e635";
      ctx.font = `700 40px ${body}`;
      ctx.fillText(T("share.cardFooter1"), 96, H - 190);

      ctx.fillStyle = "rgba(233,238,255,0.66)";
      ctx.font = `400 30px ${body}`;
      ctx.fillText(T("share.cardFooter2"), 96, H - 136);

      ctx.fillStyle = "rgba(233,238,255,0.4)";
      ctx.font = `600 25px ${body}`;
      ctx.fillText(T("share.cardFooter3"), 96, H - 82);
    }

    draw();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(draw).catch(() => {});
    }

    $("#downloadCard").addEventListener("click", () => {
      canvas.toBlob((blob) => {
        if (!blob) return toast(T("share.cardFail"));
        saveBlob(blob, `cybershield-${SHARE_TIPS[current].id}.png`, "image/png")
          .then((ok) => toast(ok ? T("share.downloaded") : T("toast.saveFail")));
      }, "image/png");
    });

    function tipText() {
      const tip = C.tips[current];
      return `${tip.emoji} ${tip.title}\n\n${tip.body}\n\n— ${T("share.sig")}`;
    }

    $("#copyTip").addEventListener("click", () => {
      copyText(tipText()).then(() => toast(T("share.copied"))).catch(() => toast(T("toast.copyFail")));
    });

    $("#shareCard").addEventListener("click", () => {
      canvas.toBlob((blob) => {
        const tip = C.tips[current];
        if (navigator.share && blob && navigator.canShare && navigator.canShare({ files: [new File([blob], "cybershield.png", { type: "image/png" })] })) {
          const file = new File([blob], "cybershield.png", { type: "image/png" });
          navigator.share({ files: [file], title: tip.title, text: tipText() }).catch(() => {});
        } else if (navigator.share) {
          navigator.share({ title: tip.title, text: tipText() }).catch(() => {});
        } else {
          copyText(tipText()).then(() => toast(T("share.shareUnavailable"))).catch(() => toast(T("toast.copyFail")));
        }
      }, "image/png");
    });

    redraws.push(() => {
      buildTips();
      draw();
    });

    buildTips();
  }

  /* ---------------------------------------------------------------- */
  /* PHONE SCAN — uses the Android bridge when present              */
  /* ---------------------------------------------------------------- */
  function initScan() {
    const mount = $("#scanBody");
    if (!mount) return;
    const bridge = window.AndroidScan;
    const native = !!(bridge && typeof bridge.scan === "function");

    const BRANDS = ["sbi", "state bank", "hdfc", "icici", "axis", "kotak", "punjab national", "pnb",
      "bank of baroda", "canara", "union bank", "idbi", "paytm", "phonepe", "google pay", "gpay",
      "bhim", "amazon pay", "airtel money", "indusind", "yes bank", "federal bank"];

    const PERM_RULES = [
      { perms: ["android.permission.READ_SMS", "android.permission.RECEIVE_SMS", "android.permission.SEND_SMS"], weight: 30, severity: "high", why: "scan.whySms" },
      { perms: ["android.permission.SYSTEM_ALERT_WINDOW"], weight: 20, severity: "high", why: "scan.whyOverlay" },
      { perms: ["android.permission.REQUEST_INSTALL_PACKAGES"], weight: 15, severity: "medium", why: "scan.whyInstall" },
      { perms: ["android.permission.READ_CONTACTS"], weight: 12, severity: "medium", why: "scan.whyContacts" }
    ];

    let state = native ? "idle" : "web";
    let result = null;
    let lastScan = store.get("cs_last_scan", null);

    function fmtTime(ts) {
      try {
        return new Date(ts).toLocaleString(lang === "hi" ? "hi-IN" : "en-IN", { dateStyle: "medium", timeStyle: "short" });
      } catch (e) { return new Date(ts).toLocaleString(); }
    }

    function analyze(raw) {
      const apps = (raw && raw.apps) || [];
      const findings = [];
      const risky = new Set();
      const hidden = new Set();
      const sideloaded = new Set();
      const seen = new Set();
      let score = 0;

      const push = (app, severity, weight, whyKey) => {
        const key = app.pkg + "|" + whyKey;
        if (seen.has(key)) return;
        seen.add(key);
        findings.push({ app, severity, weight, why: whyKey });
        score += weight;
        if (severity !== "low") risky.add(app.pkg);
      };

      apps.forEach((app) => {
        const perms = app.perms || [];
        if (app.hiddenLauncher) { hidden.add(app.pkg); push(app, "high", 35, "scan.whyDisabled"); }
        else if (app.noLauncher) { hidden.add(app.pkg); push(app, "medium", 12, "scan.whyHidden"); }

        if (app.accessibility) push(app, "high", 40, "scan.whyAccessibility");
        if (app.admin) push(app, "high", 30, "scan.whyAdmin");
        if (app.notifListener) push(app, "medium", 18, "scan.whyNotif");

        const label = (app.label || "").toLowerCase();
        const branded = BRANDS.some((b) => label.indexOf(b) !== -1);
        if (app.sideloaded) {
          sideloaded.add(app.pkg);
          if (branded) push(app, "high", 40, "scan.whyImpersonation");
          else if (perms.length || app.noLauncher || app.hiddenLauncher) push(app, "medium", 12, "scan.whySideload");
        }

        PERM_RULES.forEach((rule) => {
          if (rule.perms.some((p) => perms.indexOf(p) !== -1)) push(app, rule.severity, rule.weight, rule.why);
        });

        if (app.debuggable) push(app, "low", 8, "scan.whyDebug");
      });

      const order = { high: 0, medium: 1, low: 2 };
      findings.sort((a, b) => order[a.severity] - order[b.severity] || (a.app.label || "").localeCompare(b.app.label || ""));

      return {
        score: Math.min(100, score),
        findings,
        counts: { apps: apps.length, hidden: hidden.size, sideloaded: sideloaded.size, risky: risky.size },
        device: (raw && raw.device) || null
      };
    }

    function verdictOf(score) {
      if (score >= 55) return { title: "scan.verdictHigh", body: "scan.verdictHighBody", color: "#fb7185" };
      if (score >= 20) return { title: "scan.verdictMedium", body: "scan.verdictMediumBody", color: "#fbbf24" };
      return { title: "scan.verdictLow", body: "scan.verdictLowBody", color: "#34d399" };
    }

    function sevLabel(sev) {
      return sev === "high" ? T("scan.sevHigh") : sev === "medium" ? T("scan.sevMedium") : T("scan.sevLow");
    }

    function limits() {
      return `<div class="scan-limits">
        <h4>${esc(T("scan.limitsTitle"))}</h4>
        <ul>
          <li>${esc(T("scan.limits1"))}</li>
          <li>${esc(T("scan.limits2"))}</li>
          <li>${esc(T("scan.limits3"))}</li>
        </ul>
      </div>`;
    }

    function manualAudit() {
      const steps = [1, 2, 3, 4, 5].map((i) => `
        <li>
          <span class="audit-num">${i}</span>
          <div><h4>${esc(T("scan.manual" + i + "t"))}</h4><p>${esc(T("scan.manual" + i + "b"))}</p></div>
        </li>`).join("");
      return `<h3 style="font-size:1.05rem;margin:22px 0 4px">${esc(T("scan.manualTitle"))}</h3>
        <ol class="audit">${steps}</ol>`;
    }

    function deviceLine(device) {
      if (!device) return "";
      return `<p class="scan-note">${esc(T("scan.device", { model: device.model || "", release: device.release || "", apps: device.apps || 0 }))}</p>`;
    }

    function renderWeb() {
      mount.innerHTML = `
        <div class="scan-head">
          <div class="radar idle" aria-hidden="true"><span></span></div>
          <div>
            <span class="scan-badge web">🌐 ${esc(T("scan.webBadge"))}</span>
            <h3>${esc(T("scan.webTitle"))}</h3>
            <p>${esc(T("scan.webBody"))}</p>
          </div>
        </div>
        ${manualAudit()}
        ${limits()}`;
    }

    function renderIdle() {
      mount.innerHTML = `
        <div class="scan-head">
          <div class="radar idle" aria-hidden="true"><span></span></div>
          <div>
            <span class="scan-badge">📱 ${esc(T("scan.badge"))}</span>
            <h3>${esc(T("scan.nativeTitle"))}</h3>
            <p>${esc(T("scan.nativeReady"))}</p>
            ${deviceLine(result && result.device)}
          </div>
        </div>
        <div class="scan-cta">
          <button class="btn btn-primary" data-scan-start>${esc(T("scan.start"))}</button>
          ${lastScan ? `<span class="scan-note">${esc(T("scan.lastScan", { time: fmtTime(lastScan) }))}</span>` : ""}
        </div>
        ${limits()}`;
    }

    function renderScanning() {
      mount.innerHTML = `
        <div class="scan-head">
          <div class="radar" aria-hidden="true"><span></span></div>
          <div>
            <span class="scan-badge">📱 ${esc(T("scan.badge"))}</span>
            <h3>${esc(T("scan.scanning"))}</h3>
            <div class="scan-steps">
              <div class="scan-step"><i></i>${esc(T("scan.step1"))}</div>
              <div class="scan-step"><i></i>${esc(T("scan.step2"))}</div>
              <div class="scan-step"><i></i>${esc(T("scan.step3"))}</div>
              <div class="scan-step"><i></i>${esc(T("scan.step4"))}</div>
            </div>
          </div>
        </div>`;
    }

    function renderResults() {
      const v = verdictOf(result.score);
      const findings = result.findings.length
        ? `<div class="scan-findings">${result.findings.map((f) => `
            <div class="finding sev-${f.severity}">
              <span class="finding-sev ${f.severity}">${esc(sevLabel(f.severity))}</span>
              <div class="finding-body">
                <strong>${esc(f.app.label || f.app.pkg)}</strong>
                <span class="pkg">${esc(f.app.pkg)}</span>
                <p>${esc(T(f.why))}</p>
              </div>
              <div class="finding-actions">
                <button class="mini-btn danger" data-uninstall="${esc(f.app.pkg)}">${esc(T("scan.actionUninstall"))}</button>
                <button class="mini-btn" data-info="${esc(f.app.pkg)}">${esc(T("scan.actionInfo"))}</button>
              </div>
            </div>`).join("")}</div>`
        : `<div class="verdict-box safe" style="margin-bottom:18px">
            <strong>${esc(T("scan.noFindings"))}</strong><br>${esc(T("scan.noFindingsBody"))}
          </div>`;

      mount.innerHTML = `
        <div class="scan-head" style="margin-bottom:10px">
          <div>
            <span class="scan-badge">📱 ${esc(T("scan.badge"))}</span>
            ${deviceLine(result.device)}
          </div>
        </div>
        <div class="scan-verdict">
          <div class="risk-dial" style="--r:${result.score};--dial:${v.color}"><span>${result.score}</span></div>
          <div>
            <h4>${esc(T(v.title))}</h4>
            <p>${esc(T(v.body))}</p>
          </div>
        </div>
        <div class="scan-stats">
          <div class="scan-stat"><b>${result.counts.apps}</b><span>${esc(T("scan.apps"))}</span></div>
          <div class="scan-stat"><b>${result.counts.hidden}</b><span>${esc(T("scan.hidden"))}</span></div>
          <div class="scan-stat"><b>${result.counts.sideloaded}</b><span>${esc(T("scan.sideloaded"))}</span></div>
          <div class="scan-stat"><b>${result.counts.risky}</b><span>${esc(T("scan.risky"))}</span></div>
        </div>
        ${result.findings.length ? `<h3 style="font-size:1.05rem;margin:0 0 12px">${esc(T("scan.findings"))}</h3>` : ""}
        ${findings}
        <div class="scan-cta" style="margin-top:20px">
          <button class="btn btn-ghost" data-scan-start>${esc(T("scan.again"))}</button>
          ${lastScan ? `<span class="scan-note">${esc(T("scan.lastScan", { time: fmtTime(lastScan) }))}</span>` : ""}
        </div>
        <div class="scan-settings">
          <button class="mini-btn" data-settings="accessibility">${esc(T("scan.actionAccessibility"))}</button>
          <button class="mini-btn" data-settings="admin">${esc(T("scan.actionAdmin"))}</button>
          <button class="mini-btn" data-settings="notifications">${esc(T("scan.actionNotifications"))}</button>
        </div>
        ${limits()}`;
    }

    function render() {
      if (!native) return renderWeb();
      if (state === "scanning") return renderScanning();
      if (state === "done" && result) return renderResults();
      return renderIdle();
    }

    function callBridge(fn, arg) {
      try { bridge[fn](arg); } catch (e) { toast(T("scan.error")); }
    }

    function run() {
      if (!native) return;
      state = "scanning";
      render();
      setTimeout(() => {
        try {
          const raw = JSON.parse(bridge.scan());
          result = analyze(raw);
          lastScan = Date.now();
          store.set("cs_last_scan", lastScan);
          store.set("cs_scans", store.get("cs_scans", 0) + 1);
          state = "done";
          render();
        } catch (e) {
          state = "idle";
          render();
          toast(T("scan.error"));
        }
      }, 1150);
    }

    mount.addEventListener("click", (e) => {
      if (e.target.closest("[data-scan-start]")) return run();
      const un = e.target.closest("[data-uninstall]");
      if (un) return callBridge("uninstall", un.dataset.uninstall);
      const info = e.target.closest("[data-info]");
      if (info) return callBridge("appInfo", info.dataset.info);
      const settings = e.target.closest("[data-settings]");
      if (settings) return callBridge("openSettings", settings.dataset.settings);
    });

    redraws.push(render);
    render();
  }

  /* ---------------------------------------------------------------- */
  /* PWA: offline shell, install, and the share target                  */
  /* ---------------------------------------------------------------- */
  /* The page scrolls the window, not body, so jump with window.scrollTo and an
     explicit offset instead of scrollIntoView (which targets the wrong box). */
  function jumpTo(el, offset) {
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - (offset == null ? 70 : offset);
    try { window.scrollTo({ top, behavior: "instant" }); }
    catch (err) { window.scrollTo(0, top); }
  }

  /* ---------------------------------------------------------------- */
  /* SHARE: copy the address, and draw a code that opens it            */
  /* ---------------------------------------------------------------- */
  const CANONICAL_URL = "https://aashupokemon.github.io/CyberGOD/";

  function siteUrl() {
    // Inside the APK the page is file://, where a file address would be useless.
    if (location.protocol === "file:") return CANONICAL_URL;
    return location.origin + location.pathname.replace(/index\.html$/, "");
  }

  /* ---------------------------------------------------------------- */
  /* INSTALL: the browser's install prompt, and iOS's manual steps      */
  /* ---------------------------------------------------------------- */
  function initInstall() {
    const card = $("#installCard");
    const btn = $("#installBtn");
    const status = $("#installStatus");
    const steps = $("#installSteps");
    if (!card) return;

    const standalone = (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches)
      || navigator.standalone === true;
    // iPadOS reports itself as a Mac, so the touch count is what identifies it.
    const ios = /iPad|iPhone|iPod/.test(navigator.userAgent)
      || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

    let deferred = null;
    let state = "idle"; // idle | installable | installed | dismissed | ios | manual

    function paint() {
      if (btn) btn.hidden = state !== "installable";
      if (steps) steps.hidden = state !== "ios";
      const key = state === "installed" ? "install.installed"
        : state === "dismissed" ? "install.dismissed"
          : state === "ios" ? "install.iosNote"
            : state === "manual" ? "install.manual"
              : "";
      if (status) {
        status.textContent = key ? T(key) : "";
        status.hidden = !key;
      }
      card.dataset.state = state;
    }

    if (standalone) state = "installed";
    else if (ios) state = "ios";
    paint();
    redraws.push(paint); // status text follows the language switch

    // Browsers that never offer the prompt still get a way forward.
    const fallback = setTimeout(() => {
      if (state !== "idle") return;
      state = "manual";
      paint();
    }, 3000);

    window.addEventListener("beforeinstallprompt", (event) => {
      event.preventDefault();
      deferred = event;
      clearTimeout(fallback);
      if (state === "installed") return;
      state = "installable";
      paint();
    });

    window.addEventListener("appinstalled", () => {
      deferred = null;
      clearTimeout(fallback);
      state = "installed";
      paint();
    });

    if (!btn) return;
    btn.addEventListener("click", () => {
      if (!deferred) {
        state = "manual";
        paint();
        return;
      }
      const prompt = deferred;
      deferred = null;
      state = "idle";
      paint();
      try { prompt.prompt(); } catch (err) { state = "manual"; paint(); return; }
      prompt.userChoice.then((choice) => {
        state = choice && choice.outcome === "accepted" ? "installed" : "dismissed";
        paint();
      }).catch(() => {
        state = "manual";
        paint();
      });
    });
  }

  function initShareLink() {
    const urlEl = $("#siteUrl");
    const copyBtn = $("#copyLink");
    const qrBox = $("#shareQr");
    if (!urlEl) return;

    const url = siteUrl();
    urlEl.textContent = url;

    // The code is drawn from qr.js in this page: no image request, no
    // third-party generator, so the CSP can stay closed to this origin.
    function paintQr() {
      if (!qrBox) return;
      if (!window.CyberQR || typeof window.CyberQR.svg !== "function") {
        qrBox.hidden = true;
        return;
      }
      try {
        qrBox.innerHTML = window.CyberQR.svg(url, { label: T("link.qrLabel") });
        qrBox.hidden = false;
      } catch (err) {
        qrBox.hidden = true;
      }
    }
    paintQr();
    redraws.push(paintQr); // the accessible label follows the language

    if (!copyBtn) return;
    copyBtn.addEventListener("click", () => {
      copyText(url).then(
        () => toast(T("link.copied")),
        () => toast(T("link.copyFail"))
      );
    });
  }

  function initPWA() {
    if (!("serviceWorker" in navigator)) return;
    // The APK loads over file://, where service workers are not allowed.
    const host = location.hostname;
    const secure = location.protocol === "https:" || host === "127.0.0.1" || host === "localhost";
    if (!secure) return;

    window.addEventListener("load", () => {
      let registration = null;
      let requested = false;

      const bar = $("#updateBar");
      const reloadBtn = $("#updateReload");
      const laterBtn = $("#updateLater");

      // Only offer a reload when an older worker is still controlling this
      // page: on a first install there is nothing to replace.
      function offer(reg) {
        if (!bar || !reg || !reg.waiting || !navigator.serviceWorker.controller) return;
        bar.hidden = false;
      }

      function requestUpdate() {
        if (!registration || !registration.waiting) return;
        requested = true;
        if (bar) bar.hidden = true;
        registration.waiting.postMessage({ type: "SKIP_WAITING" });
        // If the new worker never takes over, a plain reload still picks up
        // the next build on the following load.
        setTimeout(() => { if (requested) location.reload(); }, 2500);
      }

      navigator.serviceWorker.addEventListener("controllerchange", () => {
        if (requested) location.reload();
      });

      if (reloadBtn) reloadBtn.addEventListener("click", requestUpdate);
      if (laterBtn) laterBtn.addEventListener("click", () => { if (bar) bar.hidden = true; });

      // updateViaCache:"none" keeps GitHub Pages' short sw.js cache from hiding
      // a deploy from the update check.
      navigator.serviceWorker.register("sw.js", { updateViaCache: "none" })
        .then((reg) => {
          registration = reg;
          offer(reg);
          reg.addEventListener("updatefound", () => {
            const next = reg.installing;
            if (!next) return;
            next.addEventListener("statechange", () => {
              if (next.state === "installed") offer(reg);
            });
          });
        })
        .catch(() => {});
    });
  }

  function initSharedMessage(decoder) {
    const params = new URLSearchParams(location.search);
    const parts = ["title", "text", "url"]
      .map((key) => (params.get(key) || "").trim())
      .filter((value, index, all) => value && all.indexOf(value) === index);
    if (!parts.length) return;

    // A share sends the SMS body in `text`; keep any URL below it, because a
    // phishing link in the message is itself a red flag worth checking.
    decoder.fill(parts.join("\n"), false);

    setTimeout(() => jumpTo($("#decoder")), 80);
    toast(T("pwa.shared"));

    // Clean the URL so a reload does not re-run the share and the message does
    // not sit in the address bar or the history entry.
    history.replaceState(null, "", location.pathname + location.hash);
  }

  /* ---------------------------------------------------------------- */
  /**
   * The emergency panel: a fixed button that opens the three things worth
   * doing in the first hour. The golden-hour section is better written but it
   * is two sections down; this is the version that is one tap from anywhere.
   */
  function initEmergency() {
    const fab = $("#epOpen");
    const wrap = $("#epWrap");
    const sheet = $("#epSheet");
    const scrim = $("#epScrim");
    const closeBtn = $("#epClose");
    const copyBtn = $("#epCopy");
    const golden = $("#epGolden");
    if (!fab || !wrap || !sheet) return;

    let lastFocus = null;
    let openedAt = 0;
    const focusables = () => $$('a[href], button:not([disabled])', sheet).filter((el) => !el.hidden);

    function open() {
      lastFocus = document.activeElement;
      openedAt = Date.now();
      wrap.hidden = false;
      document.body.classList.add("ep-open");
      fab.setAttribute("aria-expanded", "true");
      const first = focusables()[0];
      (first || sheet).focus();
    }

    function close() {
      if (wrap.hidden) return;
      wrap.hidden = true;
      document.body.classList.remove("ep-open");
      fab.setAttribute("aria-expanded", "false");
      // If the panel was opened without a real click (a programmatic open, or a
      // share target), activeElement is <body> and focusing it does nothing —
      // put focus back on the button that owns the panel instead.
      const back = lastFocus && lastFocus !== document.body && typeof lastFocus.focus === "function"
        ? lastFocus : fab;
      back.focus();
    }

    fab.addEventListener("click", open);
    if (closeBtn) closeBtn.addEventListener("click", close);
    // A tap that opens the panel must not immediately dismiss it: the scrim
    // appears under the finger, and synthetic clicks re-hit-test at that point.
    if (scrim) scrim.addEventListener("click", () => {
      if (Date.now() - openedAt < 400) return;
      close();
    });
    // The golden-hour link stays a real anchor: close first so the scroll lock
    // is gone by the time the browser jumps to the section.
    if (golden) golden.addEventListener("click", () => { if (!wrap.hidden) close(); });

    document.addEventListener("keydown", (event) => {
      if (wrap.hidden) return;
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        return;
      }
      if (event.key !== "Tab") return;
      const items = focusables();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });

    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        const script = $("#epScript");
        const text = script ? script.textContent.trim() : "";
        if (!text) return;
        copyText(text).then(
          () => toast(T("ep.copied")),
          () => toast(T("ep.copyFail"))
        );
      });
    }
  }

  /* ---------------------------------------------------------------- */
  /* PRINT SHEET — the bank letter has no markup of its own            */
  /* ---------------------------------------------------------------- */
  /* The letter exists only as a translation, downloaded by the response
     kit. Paper and PDF need it on the page, so print it into the sheet
     and repaint it when the language changes. */
  function initPrintSheet() {
    const slot = $("#printLetter");
    if (!slot) return;
    const paint = () => { slot.textContent = T("kit.escalateBody"); };
    redraws.push(paint);
    paint();
  }

  function boot() {
    document.documentElement.lang = lang;
    applyStaticText(lang);

    initNav();
    initReveal();
    initHelp();
    initGoldenHour();
    initScan();
    initLibrary();
    initQuiz();
    const decoder = initDecoder();
    initToolkit();
    initPassword();
    initLearn();
    initAssistant();
    initCommunity();
    initShare();
    initShareLink();
    initLangSwitch();
    initSharedMessage(decoder);
    initPWA();
    initInstall();
    initEmergency();
    initPrintSheet();

    if (location.hash) {
      const target = $(location.hash);
      if (target) setTimeout(() => jumpTo(target), 60);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
