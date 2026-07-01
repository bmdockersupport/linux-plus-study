/* Linux+ study app — vanilla JS, no build step. */
(function () {
  const D = window.LINUXPLUS;
  // Mnemonic hints live in hints.js as an index-aligned array (one quip per
  // question, same order as D.questions). Merge them onto the question objects.
  const HINTS = window.LINUXPLUS_HINTS || [];
  const EMOJI = window.LINUXPLUS_EMOJI || [];
  if (HINTS.length && HINTS.length !== D.questions.length)
    console.warn(`hints.js has ${HINTS.length} hints but there are ${D.questions.length} questions — they may be misaligned.`);
  D.questions.forEach((q, i) => {
    if (!q.hint && HINTS[i]) q.hint = HINTS[i];
    if (!q.emoji && EMOJI[i]) q.emoji = EMOJI[i];
  });
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const STORE = "linuxplus.progress.v1";

  /* tiny markdown-ish inline formatter for `code` spans */
  const fmt = (s) => s.replace(/`([^`]+)`/g, "<code>$1</code>");

  /* ---------------- persistence ---------------- */
  function load() {
    try { return JSON.parse(localStorage.getItem(STORE)) || {}; }
    catch { return {}; }
  }
  function save(p) { localStorage.setItem(STORE, JSON.stringify(p)); }
  let progress = load(); // { bestScore, attempts, lastDomains, missed: {qIndex:count} }

  /* in-progress quiz autosave (survives reloads/closing the tab) */
  const ACTIVE = "linuxplus.activequiz.v1";
  function saveActive() {
    if (!quiz.pool.length) return;
    localStorage.setItem(ACTIVE, JSON.stringify({
      poolIdx: quiz.pool.map((q) => q.idx),
      optOrders: quiz.pool.map((q) => q.optOrder),
      i: quiz.i,
      answered: quiz.answered,
      picks: quiz.picks,
    }));
  }
  function loadActive() {
    try { return JSON.parse(localStorage.getItem(ACTIVE)); }
    catch { return null; }
  }
  function clearActive() { localStorage.removeItem(ACTIVE); }

  /* ---------------- tabs ---------------- */
  $$(".tab").forEach((t) =>
    t.addEventListener("click", () => {
      $$(".tab").forEach((x) => x.classList.remove("active"));
      $$(".view").forEach((x) => x.classList.remove("active"));
      t.classList.add("active");
      $("#" + t.dataset.view).classList.add("active");
    })
  );

  /* ---------------- mnemonics ---------------- */
  // Emoji per mnemonic (matches the order in data.js). A vivid icon makes each
  // card a distinct visual anchor — exactly what mnemonic learning leans on.
  const MNEM_EMOJI = ["👤","🕶️","🗄️","🔢","🎭","💀","💽","🥞","🥾","🎯","🎩","📦","🌐","🛡️","👥","🈵"];

  function renderMnemonics() {
    const grid = $("#mnem-grid");
    grid.innerHTML = D.mnemonics
      .map((m, k) => {
        const e = m.emoji || MNEM_EMOJI[k] || "🐧";
        return `
      <div class="mnem">
        <span class="ghost-emoji">${e}</span>
        <h3><span class="emoji">${e}</span>${m.title}</h3>
        <span class="hook">${m.hook}</span>
        <table>${m.decode.map((d) => `<tr><td class="k">${d[0]}</td><td>${fmt(d[1])}</td></tr>`).join("")}</table>
        ${m.note ? `<div class="note">${fmt(m.note)}</div>` : ""}
      </div>`;
      })
      .join("");
  }

  /* ---------------- quiz ---------------- */
  let quiz = { pool: [], i: 0, answered: [], picks: [], drill: false, domains: new Set(D.domains) };

  function renderSetup() {
    renderReadiness();
    const chips = $("#domain-chips");
    chips.innerHTML = D.domains
      .map((d) => `<span class="chip active" data-d="${d}">${d}</span>`)
      .join("");
    $$(".chip", chips).forEach((c) =>
      c.addEventListener("click", () => {
        c.classList.toggle("active");
        if (c.classList.contains("active")) quiz.domains.add(c.dataset.d);
        else quiz.domains.delete(c.dataset.d);
      })
    );
    let stat = progress.bestScore != null
      ? `Best score: <b>${progress.bestScore}%</b> over <b>${progress.attempts || 0}</b> attempt(s).`
      : "No attempts yet — let's fix that.";

    // score trend: sparkline of recent quizzes + today's count
    const hist = progress.history || [];
    if (hist.length) {
      const recent = hist.slice(-20);
      const bars = "▁▂▃▄▅▆▇█";
      const spark = recent
        .map((h) => bars[Math.min(7, Math.floor((h.pct / 100) * 8))])
        .join("");
      const today = new Date().toISOString().slice(0, 10);
      const todayN = hist.filter((h) => h.d === today).length;
      const last = recent[recent.length - 1].pct;
      stat += `<br><span class="trend">Trend (last ${recent.length}): <b>${spark}</b> — latest ${last}% · ${todayN} quiz(zes) today</span>`;
    }

    // weakest-domain hint
    const ranked = rankedDomains().filter((r) => r.t > 0);
    if (ranked.length) {
      const w = ranked[0];
      stat += `<br><span class="trend">Weakest domain: <b>${w.d}</b> (${Math.round(w.acc * 100)}%)</span>`;
    }

    $("#quiz-stat").innerHTML = stat;
    $("#missed-btn").style.display =
      progress.missed && Object.keys(progress.missed).length ? "inline-block" : "none";
    $("#weak-btn").style.display =
      progress.domainStats && Object.keys(progress.domainStats).length ? "inline-block" : "none";

    const active = loadActive();
    const resumeBtn = $("#resume-btn");
    if (active && active.poolIdx && active.poolIdx.length) {
      const done = (active.answered || []).filter((x) => x != null).length;
      resumeBtn.textContent = `Resume in-progress quiz (${done}/${active.poolIdx.length}) ▸`;
      resumeBtn.style.display = "inline-block";
    } else {
      resumeBtn.style.display = "none";
    }
  }

  // Fisher–Yates shuffle (in place); returns the array.
  function shuffleArr(a) {
    for (let k = a.length - 1; k > 0; k--) {
      const j = Math.floor(Math.random() * (k + 1));
      [a[k], a[j]] = [a[j], a[k]];
    }
    return a;
  }

  // Shuffle a pool item's answer options so the correct choice isn't always in
  // the same slot, and remap `answer` to its new position. `preset` (a display→
  // original index map) re-applies a prior shuffle so a RESUMED quiz keeps the
  // exact layout its saved picks were recorded against.
  function shuffleOptions(item, preset) {
    if (!item || !Array.isArray(item.options) || item.options.length < 2) return;
    const order = preset && preset.length === item.options.length
      ? preset.slice()
      : shuffleArr(item.options.map((_, i) => i));
    const opts = item.options, old = item.answer;
    item.options = order.map((oi) => opts[oi]);
    item.answer = order.indexOf(old);
    item.optOrder = order; // persisted via saveActive for correct resume
  }

  // Quick graded quiz: N random questions across ALL domains, scored at the end.
  function startQuickQuiz(n) {
    const idx = shuffleArr(D.questions.map((_, i) => i)).slice(0, n);
    if (!idx.length) return;
    startQuiz(idx);
  }

  function startQuiz(indices, drill) {
    quiz.drill = !!drill; // drill = retaking missed questions → show the mnemonic up front
    const all = D.questions.map((q, idx) => ({ ...q, idx }));
    quiz.pool = indices
      ? indices.map((i) => all[i]).filter(Boolean)
      : all.filter((q) => quiz.domains.has(q.domain));
    if (!quiz.pool.length) { alert("Pick at least one domain."); return; }
    // shuffle question order, then shuffle each question's options
    shuffleArr(quiz.pool);
    quiz.pool.forEach((it) => shuffleOptions(it));
    quiz.i = 0; quiz.answered = []; quiz.picks = [];
    $("#quiz-setup").style.display = "none";
    $("#quiz-result").style.display = "none";
    $("#quiz-run").style.display = "block";
    renderQuestion();
    saveActive();
  }

  // domains ranked weakest-first; unattempted domains count as weakest (acc 0)
  function rankedDomains() {
    const stats = progress.domainStats || {};
    return D.domains
      .map((d) => {
        const s = stats[d];
        return { d, acc: s && s.t ? s.c / s.t : 0, t: s ? s.t : 0 };
      })
      .sort((a, b) => a.acc - b.acc);
  }

  // quiz drawn from the weakest domains (those under 80%, or the 2 lowest)
  function startWeakQuiz() {
    const ranked = rankedDomains();
    let weak = ranked.filter((r) => r.acc < 0.8).map((r) => r.d);
    if (!weak.length) weak = ranked.slice(0, 2).map((r) => r.d);
    const weakSet = new Set(weak);
    const indices = D.questions
      .map((q, idx) => (weakSet.has(q.domain) ? idx : -1))
      .filter((i) => i >= 0);
    startQuiz(indices);
  }

  // Trap drill — Blake's documented pain-point pairs (see TRAP-SHEET.md / pain-points memory).
  // Indices map to the current data.js order; new questions append at the end so these stay put.
  const TRAP_IDX = [
    57, 201,        // renice (running) vs nice (launch at low priority)
    149, 183,       // grub-mkconfig (config) vs grub-install (bootloader)
    185, 254,       // ip / nmtui set addr+mask+gateway (ifconfig can't)
    171, 206,       // $() command substitution vs $[ ] arithmetic
    203, 170, 169,  // /dev (talk to hardware) vs /proc + /sys (display info)
    146,            // OpenSSH (vs OpenSSL)
    133, 270,       // kill (by PID) vs pkill (by name)
    62, 63,         // insmod (no deps) vs modprobe (deps)
    32, 208,        // cron field order; 10 5 = 5:10am
    222,            // RHEL /etc/localtime
    233,            // ssh cmdline overrides ~/.ssh/config
    197,            // packet filtering = control info + ACL
    24, 102,        // df -i (inode exhaustion)
    65, 66,         // known_hosts (client) vs authorized_keys (server)
    16, 271,        // Debian auth.log vs RHEL /var/log/secure
  ];
  function startTrapDrill() {
    const idx = [...new Set(TRAP_IDX)].filter((i) => i >= 0 && i < D.questions.length);
    if (!idx.length) { alert("No trap questions found."); return; }
    startQuiz(idx, true);
  }

  // NOT/FALSE trainer — every question whose wording hinges on a negative.
  // Built at runtime so it stays correct as questions are added.
  function notFalseIndices() {
    return D.questions
      .map((q, i) => (/\bnot\b|\bfalse\b/i.test(q.q) ? i : -1))
      .filter((i) => i >= 0);
  }
  function startNotFalseDrill() {
    const idx = notFalseIndices();
    if (!idx.length) { alert("No NOT/FALSE questions found."); return; }
    startQuiz(idx, true);
  }

  // "Today's set" — your missed pile + weakest-domain questions, drilled with the cheats on.
  function startTodaySet() {
    const missed = Object.keys(progress.missed || {}).map(Number);
    const ranked = rankedDomains();
    let weak = ranked.filter((r) => r.t > 0 && r.acc < 0.8).map((r) => r.d);
    if (!weak.length) weak = ranked.slice(0, 1).map((r) => r.d);
    const weakSet = new Set(weak);
    const weakIdx = D.questions.map((q, i) => (weakSet.has(q.domain) ? i : -1)).filter((i) => i >= 0);
    const idx = [...new Set([...missed, ...weakIdx])].filter((i) => i >= 0 && i < D.questions.length);
    if (!idx.length) { startQuiz(null); return; }
    startQuiz(idx, true);
  }

  // Readiness dashboard: countdown + weighted projected score + weak-domain focus.
  function renderReadiness() {
    const el = $("#readiness");
    if (!el) return;
    const exam = new Date(2026, 6, 9); // July 9, 2026 (month is 0-indexed)
    const days = Math.ceil((exam - new Date()) / 86400000);
    const countdown = days > 1 ? `${days} days until your exam (Jul 9)`
      : days === 1 ? `1 day until your exam — tomorrow!`
      : days === 0 ? `Exam is TODAY — go get it. 🎯`
      : `Exam day has passed.`;

    // weighted readiness from cumulative per-domain accuracy (official XK0-006 weights)
    const WEIGHTS = {
      "System Management": 23, "Services & User Management": 20, "Security": 18,
      "Automation & Scripting": 17, "Troubleshooting": 22,
    };
    const stats = progress.domainStats || {};
    let wsum = 0, acc = 0, attempted = 0, totalQ = 0;
    D.domains.forEach((d) => {
      const s = stats[d];
      if (s && s.t) { const w = WEIGHTS[d] || 0; wsum += w; acc += w * (s.c / s.t); attempted++; totalQ += s.t; }
    });
    let scoreHTML;
    if (wsum > 0) {
      const pct = Math.round((acc / wsum) * 100);
      const band = pct >= 80 ? ["ready", "✅ on track — at/above the readiness bar"]
        : pct >= 70 ? ["close", "🟡 close — tighten the weak domains"]
        : ["nope", "🔴 below the line — keep drilling"];
      scoreHTML = `<div class="rd-score ${band[0]}">${pct}%</div>
        <div class="rd-note"><b>projected readiness</b> · ${band[1]}<br>
        <span class="muted">weighted over ${attempted}/5 domains · ${totalQ} answers · official pass ≈720/900</span></div>`;
    } else {
      scoreHTML = `<div class="rd-score none">—</div>
        <div class="rd-note">Take a quiz to generate your readiness score.</div>`;
    }
    const ranked = rankedDomains().filter((r) => r.t > 0);
    const weakLine = ranked.length
      ? `<div class="rd-weak">Focus here: <b>${ranked[0].d}</b> (${Math.round(ranked[0].acc * 100)}%)</div>` : "";

    el.innerHTML = `
      <div class="rd-top">
        <div class="rd-count">🗓️ ${countdown}</div>
        <button id="today-btn" class="btn">Drill today's set ▸</button>
      </div>
      <div class="rd-body">${scoreHTML}</div>
      ${weakLine}`;
    const tb = $("#today-btn");
    if (tb) tb.addEventListener("click", startTodaySet);
  }

  function resumeQuiz() {
    const a = loadActive();
    if (!a || !a.poolIdx || !a.poolIdx.length) { clearActive(); renderSetup(); return; }
    const all = D.questions.map((q, idx) => ({ ...q, idx }));
    quiz.pool = a.poolIdx.map((i) => all[i]).filter(Boolean);
    if (!quiz.pool.length) { clearActive(); renderSetup(); return; }
    quiz.pool.forEach((it, k) => shuffleOptions(it, (a.optOrders || [])[k]));
    quiz.answered = a.answered || [];
    quiz.picks = a.picks || [];
    quiz.drill = false;
    quiz.i = Math.min(a.i || 0, quiz.pool.length - 1);
    $("#quiz-setup").style.display = "none";
    $("#quiz-result").style.display = "none";
    $("#quiz-run").style.display = "block";
    renderQuestion();
  }

  function renderQuestion() {
    const q = quiz.pool[quiz.i];
    const total = quiz.pool.length;
    $("#progress-fill").style.width = ((quiz.i) / total) * 100 + "%";
    $("#q-counter").textContent = `Question ${quiz.i + 1} / ${total}`;
    $("#q-domain").textContent = q.domain;
    const answered = quiz.answered[quiz.i] != null;
    $("#qcard").innerHTML = `
      ${quiz.drill && q.emoji ? `<div class="emoji-rebus">${q.emoji}</div>` : ""}
      ${quiz.drill && q.hint ? `<details class="drill-hint"><summary>🧠 Cheat — tap to reveal</summary><div class="drill-hint-body">${fmt(q.hint)}</div></details>` : ""}
      <div class="qtext">${fmt(q.q)}</div>
      ${q.options
        .map((o, oi) => `<button class="opt" data-oi="${oi}">${fmt(o)}</button>`)
        .join("")}
      <div class="explain" id="explain"><b>Why:</b> ${fmt(q.explain)}${q.hint ? `<div class="mnem-hint">🧠 ${fmt(q.hint)}</div>` : ""}</div>`;

    $$(".opt", $("#qcard")).forEach((btn) =>
      btn.addEventListener("click", () => pick(parseInt(btn.dataset.oi, 10)))
    );
    if (answered) revealAnswer(quiz.picks[quiz.i]);

    $("#prev-btn").disabled = quiz.i === 0;
    $("#next-btn").textContent = quiz.i === total - 1 ? "Finish ▸" : "Next ▸";
    $("#next-btn").disabled = !answered;
  }

  function pick(oi) {
    if (quiz.answered[quiz.i] != null) return; // lock after first answer
    const q = quiz.pool[quiz.i];
    quiz.picks[quiz.i] = oi;
    quiz.answered[quiz.i] = oi === q.answer;
    revealAnswer(oi);
    $("#next-btn").disabled = false;
    saveActive();
  }

  function revealAnswer(picked) {
    const q = quiz.pool[quiz.i];
    $$(".opt", $("#qcard")).forEach((btn) => {
      const oi = parseInt(btn.dataset.oi, 10);
      btn.disabled = true;
      if (oi === q.answer) { btn.classList.add("correct"); btn.querySelector(".mark")?.remove(); btn.insertAdjacentHTML("beforeend", '<span class="mark">✓</span>'); }
      if (oi === picked && picked !== q.answer) { btn.classList.add("wrong"); btn.insertAdjacentHTML("beforeend", '<span class="mark">✗</span>'); }
    });
    $("#explain").classList.add("show");
  }

  function nextQ() {
    if (quiz.i < quiz.pool.length - 1) { quiz.i++; renderQuestion(); saveActive(); }
    else finishQuiz();
  }
  function prevQ() { if (quiz.i > 0) { quiz.i--; renderQuestion(); saveActive(); } }

  function finishQuiz() {
    const total = quiz.pool.length;
    const correct = quiz.answered.filter(Boolean).length;
    const pct = Math.round((correct / total) * 100);

    // per-domain breakdown + record missed questions
    const byDom = {};
    progress.missed = progress.missed || {};
    quiz.pool.forEach((q, k) => {
      byDom[q.domain] = byDom[q.domain] || { c: 0, t: 0 };
      byDom[q.domain].t++;
      if (quiz.answered[k]) { byDom[q.domain].c++; delete progress.missed[q.idx]; }
      else progress.missed[q.idx] = (progress.missed[q.idx] || 0) + 1;
    });

    // cumulative per-domain accuracy (drives weak-domain weighting)
    progress.domainStats = progress.domainStats || {};
    Object.entries(byDom).forEach(([d, v]) => {
      const s = progress.domainStats[d] || { c: 0, t: 0 };
      s.c += v.c; s.t += v.t;
      progress.domainStats[d] = s;
    });

    // attempt history: one entry per finished quiz, for the trend line
    progress.history = progress.history || [];
    progress.history.push({ d: new Date().toISOString().slice(0, 10), pct, n: total });
    if (progress.history.length > 60) progress.history = progress.history.slice(-60);

    progress.attempts = (progress.attempts || 0) + 1;
    progress.bestScore = Math.max(progress.bestScore || 0, pct);
    save(progress);
    clearActive();

    const pass = pct >= 80;
    $("#quiz-run").style.display = "none";
    $("#quiz-result").style.display = "block";
    $("#quiz-result").innerHTML = `
      <div class="result">
        <div class="score-big ${pass ? "pass" : "fail"}">${pct}%</div>
        <p>${correct} / ${total} correct ${pass ? "— that's the ≥80% readiness bar. 🎯" : "— keep drilling; you're closing the gap."}</p>
        <div class="breakdown">
          ${Object.entries(byDom)
            .map(([d, v]) => `<div class="row"><span>${d}</span><span>${v.c}/${v.t} (${Math.round((v.c / v.t) * 100)}%)</span></div>`)
            .join("")}
        </div>
        <button class="btn" id="again-btn">Try again</button>
        ${Object.keys(progress.missed).length ? '<button class="btn ghost" id="drill-btn">Drill my missed questions</button>' : ""}
      </div>`;
    $("#again-btn").addEventListener("click", showSetup);
    const drill = $("#drill-btn");
    if (drill) drill.addEventListener("click", () => startQuiz(Object.keys(progress.missed).map(Number), true));
  }

  function showSetup() {
    $("#quiz-run").style.display = "none";
    $("#quiz-result").style.display = "none";
    $("#quiz-setup").style.display = "block";
    renderSetup();
  }

  /* ---------------- flashcards (Leitner) ---------------- */
  const FC_STORE = "linuxplus.flashcards.v1";
  let fcBoxes = {};
  try { fcBoxes = JSON.parse(localStorage.getItem(FC_STORE)) || {}; } catch { fcBoxes = {}; }
  function saveFc() { localStorage.setItem(FC_STORE, JSON.stringify(fcBoxes)); }

  let deck = { queue: [], pos: 0, flipped: false };

  function buildDeck() {
    const idx = D.flashcards.map((_, i) => i);
    // lower box (less known) first; box defaults to 1
    idx.sort((a, b) => (fcBoxes[a] || 1) - (fcBoxes[b] || 1));
    // light shuffle within same box for variety
    for (let k = idx.length - 1; k > 0; k--) {
      const j = Math.floor(Math.random() * (k + 1));
      if ((fcBoxes[idx[k]] || 1) === (fcBoxes[idx[j]] || 1)) [idx[k], idx[j]] = [idx[j], idx[k]];
    }
    deck = { queue: idx, pos: 0, flipped: false };
  }

  function renderCardStat() {
    const dist = [1, 2, 3, 4, 5].map((b) => D.flashcards.filter((_, i) => (fcBoxes[i] || 1) === b).length);
    $("#card-stat").innerHTML =
      `Box distribution (1 = still learning → 5 = mastered): ` +
      dist.map((n, i) => `<b>B${i + 1}:${n}</b>`).join("  ");
  }

  function renderCard() {
    renderCardStat();
    if (deck.pos >= deck.queue.length) {
      const mastered = D.flashcards.filter((_, i) => (fcBoxes[i] || 1) >= 4).length;
      $("#card-stage").innerHTML = `
        <div class="deck-done">
          <div class="score-big pass">✔</div>
          <p>Round complete. <b>${mastered}/${D.flashcards.length}</b> cards are in box 4–5 (well known).</p>
          <button class="btn" id="deck-restart">New round (worst cards first)</button>
        </div>`;
      $("#deck-restart").addEventListener("click", () => { buildDeck(); renderCard(); });
      return;
    }
    const ci = deck.queue[deck.pos];
    const c = D.flashcards[ci];
    const box = fcBoxes[ci] || 1;
    $("#card-stage").innerHTML = `
      <div class="qmeta"><span>Card ${deck.pos + 1} / ${deck.queue.length}</span><span class="dom">box ${box}</span></div>
      <div class="flashcard" id="flashcard">
        <span class="tag">${deck.flipped ? "ANSWER" : "PROMPT"}</span>
        <div class="face ${deck.flipped ? "back" : "front"}">${deck.flipped ? c.b : c.f}</div>
        <span class="flip-hint">${deck.flipped ? "rate yourself below" : "click to reveal"}</span>
      </div>
      ${deck.flipped ? `
      <div class="rate-row">
        <button class="btn rate-hard" data-r="hard">Hard ↺</button>
        <button class="btn rate-good" data-r="good">Good</button>
        <button class="btn rate-easy" data-r="easy">Easy ✓</button>
      </div>` : ""}`;

    $("#flashcard").addEventListener("click", () => {
      if (!deck.flipped) { deck.flipped = true; renderCard(); }
    });
    $$(".rate-row .btn").forEach((b) =>
      b.addEventListener("click", () => rateCard(ci, b.dataset.r))
    );
  }

  function rateCard(ci, rating) {
    const cur = fcBoxes[ci] || 1;
    if (rating === "hard") fcBoxes[ci] = 1;
    else if (rating === "good") fcBoxes[ci] = Math.min(cur + 1, 5);
    else fcBoxes[ci] = Math.min(cur + 2, 5);
    saveFc();
    deck.pos++; deck.flipped = false;
    renderCard();
  }

  /* ---------------- exam simulation ---------------- */
  let exam = { pool: [], i: 0, picks: [], flags: new Set(), timer: null, endAt: 0 };

  function renderExamSetup() {
    const counts = [20, 40, Math.min(D.questions.length, 90)];
    $("#exam-count").innerHTML = counts
      .map((c, i) => `<span class="chip ${i === 0 ? "active" : ""}" data-c="${c}">${c} Q</span>`)
      .join("");
    const times = [20, 40, 60];
    $("#exam-time").innerHTML = times
      .map((t, i) => `<span class="chip ${i === 1 ? "active" : ""}" data-t="${t}">${t} min</span>`)
      .join("");
    bindSingle("#exam-count");
    bindSingle("#exam-time");
  }
  function bindSingle(sel) {
    $$(".chip", $(sel)).forEach((c) =>
      c.addEventListener("click", () => {
        $$(".chip", $(sel)).forEach((x) => x.classList.remove("active"));
        c.classList.add("active");
      })
    );
  }

  function startExam() {
    const n = parseInt($("#exam-count .chip.active").dataset.c, 10);
    const mins = parseInt($("#exam-time .chip.active").dataset.t, 10);
    const all = D.questions.map((q, idx) => ({ ...q, idx }));
    shuffleArr(all);
    exam.pool = all.slice(0, n);
    exam.pool.forEach((it) => shuffleOptions(it));
    exam.i = 0; exam.picks = new Array(n).fill(null); exam.flags = new Set();
    exam.endAt = Date.now() + mins * 60000;
    $("#exam-setup").style.display = "none";
    $("#exam-result").style.display = "none";
    $("#exam-run").style.display = "block";
    if (exam.timer) clearInterval(exam.timer);
    exam.timer = setInterval(tickExam, 1000);
    tickExam();
    renderExamQ();
  }

  function tickExam() {
    const left = Math.max(0, exam.endAt - Date.now());
    const m = Math.floor(left / 60000), s = Math.floor((left % 60000) / 1000);
    const el = $("#exam-clock");
    el.textContent = `⏱ ${m}:${String(s).padStart(2, "0")}`;
    el.className = "dom" + (left < 60000 ? " danger" : left < 300000 ? " warn" : "");
    if (left <= 0) { clearInterval(exam.timer); submitExam(true); }
  }

  function renderExamQ() {
    const q = exam.pool[exam.i];
    $("#exam-counter").textContent = `Question ${exam.i + 1} / ${exam.pool.length}`;
    $("#exam-fill").style.width = ((exam.i + 1) / exam.pool.length) * 100 + "%";
    $("#exam-card").innerHTML = `
      <div class="qtext">${fmt(q.q)}</div>
      ${q.options.map((o, oi) =>
        `<button class="opt ${exam.picks[exam.i] === oi ? "correct" : ""}" data-oi="${oi}">${fmt(o)}</button>`).join("")}`;
    $$(".opt", $("#exam-card")).forEach((btn) =>
      btn.addEventListener("click", () => {
        exam.picks[exam.i] = parseInt(btn.dataset.oi, 10);
        renderExamQ(); renderExamGrid();
      })
    );
    $("#exam-prev").disabled = exam.i === 0;
    $("#exam-next").style.display = exam.i === exam.pool.length - 1 ? "none" : "inline-block";
    $("#exam-submit").style.display = exam.i === exam.pool.length - 1 ? "inline-block" : "none";
    $("#exam-flag").textContent = exam.flags.has(exam.i) ? "⚑ Unflag" : "⚑ Flag";
    renderExamGrid();
  }

  function renderExamGrid() {
    $("#exam-grid").innerHTML = exam.pool
      .map((_, k) => {
        let cls = "navchip";
        if (exam.picks[k] != null) cls += " answered";
        if (exam.flags.has(k)) cls += " flagged";
        if (k === exam.i) cls += " current";
        return `<button class="${cls}" data-k="${k}">${k + 1}</button>`;
      })
      .join("");
    $$(".navchip", $("#exam-grid")).forEach((b) =>
      b.addEventListener("click", () => { exam.i = parseInt(b.dataset.k, 10); renderExamQ(); })
    );
  }

  function submitExam(auto) {
    const unanswered = exam.picks.filter((p) => p == null).length;
    if (!auto && unanswered > 0 &&
        !confirm(`${unanswered} question(s) unanswered. Submit anyway?`)) return;
    if (exam.timer) clearInterval(exam.timer);
    const total = exam.pool.length;
    let correct = 0;
    const byDom = {};
    progress.missed = progress.missed || {};
    exam.pool.forEach((q, k) => {
      byDom[q.domain] = byDom[q.domain] || { c: 0, t: 0 };
      byDom[q.domain].t++;
      if (exam.picks[k] === q.answer) { correct++; byDom[q.domain].c++; delete progress.missed[q.idx]; }
      else progress.missed[q.idx] = (progress.missed[q.idx] || 0) + 1;
    });
    const pct = Math.round((correct / total) * 100);
    progress.examBest = Math.max(progress.examBest || 0, pct);
    save(progress);

    const verdict = pct >= 80 ? ["pass", "Comfortable — that's the ≥80% confidence zone. 🎯"]
      : pct >= 72 ? ["pass", "Above the real ~72% pass line, but tighten the gaps before test day."]
      : ["fail", "Below the ~72% pass line. Drill your misses (button below) and the weak domains."];

    const review = exam.pool.map((q, k) => {
      const picked = exam.picks[k];
      return `<div class="qcard" style="margin-bottom:12px;">
        <div class="qmeta"><span>Q${k + 1} ${picked === q.answer ? "✓" : "✗"}</span><span class="dom">${q.domain}</span></div>
        <div class="qtext" style="font-size:15px;">${fmt(q.q)}</div>
        ${q.options.map((o, oi) => {
          let cls = "opt"; let mark = "";
          if (oi === q.answer) { cls += " correct"; mark = '<span class="mark">✓</span>'; }
          if (oi === picked && picked !== q.answer) { cls += " wrong"; mark = '<span class="mark">✗ your answer</span>'; }
          return `<div class="${cls}">${fmt(o)}${mark}</div>`;
        }).join("")}
        <div class="explain show"><b>Why:</b> ${fmt(q.explain)}${q.hint ? `<div class="mnem-hint">🧠 ${fmt(q.hint)}</div>` : ""}</div>
      </div>`;
    }).join("");

    $("#exam-run").style.display = "none";
    $("#exam-result").style.display = "block";
    $("#exam-result").innerHTML = `
      <div class="result">
        <div class="score-big ${verdict[0]}">${pct}%</div>
        <p>${correct} / ${total} correct${auto ? " (time expired)" : ""} — ${verdict[1]}</p>
        <div class="breakdown">
          ${Object.entries(byDom).map(([d, v]) =>
            `<div class="row"><span>${d}</span><span>${v.c}/${v.t} (${Math.round((v.c / v.t) * 100)}%)</span></div>`).join("")}
        </div>
        <button class="btn" id="exam-retry">New exam</button>
        ${Object.keys(progress.missed).length ? '<button class="btn ghost" id="exam-drill">Drill missed in Quiz</button>' : ""}
      </div>
      <h2 class="section" style="margin-top:30px;">review every question</h2>
      ${review}`;
    $("#exam-retry").addEventListener("click", () => {
      $("#exam-result").style.display = "none";
      $("#exam-setup").style.display = "block";
    });
    const drill = $("#exam-drill");
    if (drill) drill.addEventListener("click", () => {
      $$(".tab").forEach((x) => x.classList.remove("active"));
      $$(".view").forEach((x) => x.classList.remove("active"));
      document.querySelector('[data-view="view-quiz"]').classList.add("active");
      $("#view-quiz").classList.add("active");
      startQuiz(Object.keys(progress.missed).map(Number), true);
    });
  }

  /* ---------------- docs (cram + plan) ---------------- */
  function renderDocs() {
    $("#cram-doc").innerHTML = window.D_DOCS.cram.map(sectionHTML).join("");
    $("#plan-doc").innerHTML = window.D_DOCS.plan.map(sectionHTML).join("");
  }
  function sectionHTML(s, idx) {
    return `<details ${idx === 0 ? "open" : ""}><summary>${s.t}</summary><div class="body">${s.body}</div></details>`;
  }

  /* ---------------- wire up ---------------- */
  $("#start-btn").addEventListener("click", () => startQuiz(null));
  // Quick-10 button: injected next to Start so it works without editing the HTML.
  (function addQuick10Btn() {
    const start = $("#start-btn");
    if (!start || document.getElementById("quick10-btn")) return;
    const b = document.createElement("button");
    b.id = "quick10-btn";
    b.className = start.className || "btn";
    b.textContent = "⚡ Quick 10 ▸";
    b.title = "10 random questions across all domains, graded at the end";
    start.insertAdjacentElement("afterend", b);
    b.addEventListener("click", () => startQuickQuiz(10));
  })();
  $("#resume-btn").addEventListener("click", resumeQuiz);
  $("#weak-btn").addEventListener("click", startWeakQuiz);
  $("#trap-btn").addEventListener("click", startTrapDrill);
  $("#notfalse-btn").addEventListener("click", startNotFalseDrill);
  $("#missed-btn").addEventListener("click", () =>
    startQuiz(Object.keys(progress.missed || {}).map(Number), true)
  );
  $("#next-btn").addEventListener("click", nextQ);
  $("#prev-btn").addEventListener("click", prevQ);
  $("#reset-btn").addEventListener("click", () => {
    if (confirm("Reset all saved progress?")) { progress = {}; save(progress); clearActive(); renderSetup(); }
  });

  // exam wiring
  $("#exam-start").addEventListener("click", startExam);
  $("#exam-next").addEventListener("click", () => { if (exam.i < exam.pool.length - 1) { exam.i++; renderExamQ(); } });
  $("#exam-prev").addEventListener("click", () => { if (exam.i > 0) { exam.i--; renderExamQ(); } });
  $("#exam-submit").addEventListener("click", () => submitExam(false));
  $("#exam-flag").addEventListener("click", () => {
    if (exam.flags.has(exam.i)) exam.flags.delete(exam.i); else exam.flags.add(exam.i);
    renderExamQ();
  });

  // rebuild the flashcard deck each time the tab is opened
  document.querySelector('[data-view="view-cards"]').addEventListener("click", () => { buildDeck(); renderCard(); });

  renderMnemonics();
  renderSetup();
  renderExamSetup();
  buildDeck();
  renderCard();
  renderDocs();
})();
