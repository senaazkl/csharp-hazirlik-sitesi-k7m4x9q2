(function () {
  const TOPICS = window.COURSE_TOPICS || [];
  const PRACTICE = window.COURSE_PRACTICE || {};
  const PLAYGROUNDS = window.PLAYGROUNDS || {};

  const SECTIONS = [
    ...TOPICS,
    {
      id: "cheat-sheet",
      group: "Sınav & Pratik",
      icon: "⚡",
      shortTitle: "13. Cheat Sheet (Özet)",
      title: "Yazdırılabilir Cheat Sheet — Tek Sayfada Tüm Komutlar",
      subtitle: "Kategori filtrele, anlık ara, tek tıkla kopyala veya doğrudan PDF olarak yazdır.",
      customView: "cheat-sheet"
    },
    {
      id: "quiz-kod-pratigi",
      group: "Sınav & Pratik",
      icon: "🎯",
      shortTitle: "14. Sınav & Kod Pratiği",
      title: "Sınav Merkezi: 22 Test + 12 Kod Yaz + 8 Hata Avı",
      subtitle: "Teoriyi bildiğini kanıtla: boşluk doldur, kısa C# kodu yaz ve hatalı satırları yakala.",
      customView: "practice"
    }
  ];

  const STORAGE_DONE = "cs_v2_done";
  const STORAGE_THEME = "cs_v2_theme";
  const STORAGE_PRACTICE = "cs_v2_practice";

  let completedSet = loadSet(STORAGE_DONE);
  let practiceState = loadJson(STORAGE_PRACTICE, {
    quizAnswers: {},
    challengeInputs: {},
    challengeResults: {},
    bugAnswers: {}
  });

  let currentId = resolveInitialSection();
  let practiceTab = "quiz";
  let quizTopicFilter = "Tümü";
  let csCategory = "Tümü";
  let toastTimer = null;

  const navList = document.getElementById("nav-list");
  const viewContainer = document.getElementById("view-container");
  const progressBar = document.getElementById("progress-bar");
  const progressText = document.getElementById("progress-text");
  const prevBtn = document.getElementById("prev-btn");
  const nextBtn = document.getElementById("next-btn");
  const completeBtn = document.getElementById("complete-btn");
  const searchInput = document.getElementById("global-search");
  const searchResults = document.getElementById("search-results");
  const sidebar = document.getElementById("sidebar");
  const backdrop = document.getElementById("sidebar-backdrop");
  const menuToggle = document.getElementById("menu-toggle");
  const themeBtn = document.getElementById("theme-toggle");
  const themeBtnMobile = document.getElementById("theme-toggle-mobile");
  const resetProgressBtn = document.getElementById("reset-progress-btn");
  const toastEl = document.getElementById("toast");

  function loadSet(key) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? new Set(JSON.parse(raw)) : new Set();
    } catch (e) {
      return new Set();
    }
  }

  function saveSet(key, set) {
    try {
      localStorage.setItem(key, JSON.stringify(Array.from(set)));
    } catch (e) {}
  }

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? Object.assign({}, fallback, JSON.parse(raw)) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function savePractice() {
    try {
      localStorage.setItem(STORAGE_PRACTICE, JSON.stringify(practiceState));
    } catch (e) {}
  }

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 1800);
  }

  function copyText(text, okMsg) {
    const done = () => showToast(okMsg || "Panoya kopyalandı ✓");
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(fallback);
    } else {
      fallback();
    }
    function fallback() {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch (e) {}
      document.body.removeChild(ta);
      done();
    }
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const icon = theme === "dark" ? "☀️" : "🌙";
    themeBtn.textContent = icon;
    if (themeBtnMobile) themeBtnMobile.textContent = icon;
    try { localStorage.setItem(STORAGE_THEME, theme); } catch (e) {}
  }

  function initTheme() {
    let saved = "light";
    try { saved = localStorage.getItem(STORAGE_THEME) || "light"; } catch (e) {}
    applyTheme(saved);
  }

  function toggleTheme() {
    const cur = document.documentElement.getAttribute("data-theme") || "light";
    applyTheme(cur === "dark" ? "light" : "dark");
  }

  function resolveInitialSection() {
    const hash = (window.location.hash || "").replace(/^#/, "");
    return SECTIONS.some((s) => s.id === hash) ? hash : SECTIONS[0].id;
  }

  function escHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function stripTags(html) {
    return String(html).replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
  }

  function highlightCSharpLine(line) {
    const tokenRe = /("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b(?:private|public|static|void|if|else|do|while|return|new|true|false|null|this|out|struct|int|float|double|string|char|bool|object|DateTime|Button|TextBox|Form1|Form2|ToolTip|Point|Size|Font|Color|DialogResult|MessageBoxButtons|MessageBox|KeyEventArgs|MouseEventArgs|MouseButtons|EventArgs|EventHandler|LinkLabelLinkClickedEventArgs|System|Application|Convert|FormBorderStyle|FormStartPosition|FormWindowState|HorizontalAlignment|ScrollBars|BorderStyle|FlatStyle|ContentAlignment|DockStyle|CharacterCasing|SelectionMode|ComboBoxStyle|RightToLeft|View|ListViewItem|Cursors|Keys|Image)\b|\b\d+(?:\.\d+)?\b)/g;
    const typeWords = new Set([
      "int", "float", "double", "string", "char", "bool", "object", "DateTime",
      "Button", "TextBox", "Form1", "Form2", "ToolTip", "Point", "Size", "Font",
      "Color", "DialogResult", "MessageBoxButtons", "MessageBox", "KeyEventArgs",
      "MouseEventArgs", "MouseButtons", "EventArgs", "EventHandler",
      "LinkLabelLinkClickedEventArgs", "System", "Application", "Convert",
      "FormBorderStyle", "FormStartPosition", "FormWindowState",
      "HorizontalAlignment", "ScrollBars", "BorderStyle", "FlatStyle",
      "ContentAlignment", "DockStyle", "CharacterCasing", "SelectionMode",
      "ComboBoxStyle", "RightToLeft", "View", "ListViewItem", "Cursors", "Keys", "Image"
    ]);
    let out = "";
    let last = 0;
    let m;
    while ((m = tokenRe.exec(line)) !== null) {
      out += escHtml(line.slice(last, m.index));
      const tok = m[0];
      if (tok.startsWith('"') || tok.startsWith("'")) out += '<span class="tok-str">' + escHtml(tok) + "</span>";
      else if (/^\d/.test(tok)) out += '<span class="tok-num">' + escHtml(tok) + "</span>";
      else if (typeWords.has(tok)) out += '<span class="tok-type">' + escHtml(tok) + "</span>";
      else out += '<span class="tok-kw">' + escHtml(tok) + "</span>";
      last = tokenRe.lastIndex;
    }
    out += escHtml(line.slice(last));
    return out;
  }

  let codeBlockSeq = 0;
  const codeBlockRegistry = {};

  function renderInteractiveCode(title, code, annotations) {
    codeBlockSeq += 1;
    const bid = "cb_" + codeBlockSeq;
    const lines = String(code).split("\n");
    const anns = Array.isArray(annotations) ? annotations : [];
    const lineToNoteIdx = {};
    anns.forEach((ann, idx) => {
      (ann.lines || []).forEach((ln) => { lineToNoteIdx[ln] = idx; });
    });
    codeBlockRegistry[bid] = { code, anns };

    const linesHtml = lines.map((lineText, idx) => {
      const ln = idx + 1;
      const noteIdx = lineToNoteIdx[ln];
      const hasNote = noteIdx !== undefined;
      return (
        `<div class="code-line ${hasNote ? "has-note" : ""}" data-bid="${bid}" data-ln="${ln}"${hasNote ? ` data-note="${noteIdx}"` : ""}>` +
        `<span class="code-ln">${ln}</span>` +
        `<span class="code-line-text">${highlightCSharpLine(lineText)}</span>` +
        (hasNote ? '<span class="code-dot" title="Açıklamayı görmek için tıkla"></span>' : "") +
        `</div>`
      );
    }).join("");

    const allNotesHtml = anns.length
      ? `<div class="code-all-notes" id="${bid}_all" hidden>` +
        anns.map((a, i) => {
          const rangeLabel = a.lines.length > 1 ? `Satır ${a.lines[0]}–${a.lines[a.lines.length - 1]}` : `Satır ${a.lines[0]}`;
          return (
            `<div class="code-note-item" data-bid="${bid}" data-note-pick="${i}">` +
            `<span class="code-note-badge">${rangeLabel}</span>` +
            `<div><strong>${escHtml(a.title)}:</strong> ${escHtml(a.desc)}</div>` +
            `</div>`
          );
        }).join("") +
        `</div>`
      : "";

    const inspectorBar = anns.length
      ? `<div class="code-inspector-bar" id="${bid}_bar"><span class="code-inspector-hint">Satır numarası mavi olan satırlara tıklayarak o satırın ne işe yaradığını incele.</span></div>`
      : "";

    return (
      `<div class="code-block" data-code-block="${bid}">` +
      `  <div class="code-header">` +
      `    <div class="code-title-wrap"><span>C# · ${escHtml(title || "Örnek Kod")}</span><span class="code-clean-pill">Yorum Satırsız</span></div>` +
      `    <div class="code-actions">` +
      (anns.length ? `<button type="button" class="code-explain-btn" data-toggle-all="${bid}">📖 Tüm Satırları Açıkla</button>` : "") +
      `      <button type="button" class="copy-btn" data-copy-bid="${bid}">Kopyala</button>` +
      `    </div>` +
      `  </div>` +
      `  <div class="code-lines-wrap">${linesHtml}</div>` +
      inspectorBar +
      allNotesHtml +
      `</div>`
    );
  }

  function wireCodeInspectors(root) {
    function selectAnnotation(bid, noteIdx) {
      const reg = codeBlockRegistry[bid];
      if (!reg || !reg.anns[noteIdx]) return;
      const ann = reg.anns[noteIdx];
      const blockEl = root.querySelector(`[data-code-block="${bid}"]`);
      if (!blockEl) return;
      blockEl.querySelectorAll(".code-line").forEach((el) => {
        const ln = parseInt(el.dataset.ln, 10);
        el.classList.toggle("active-line", ann.lines.includes(ln));
      });
      blockEl.querySelectorAll(".code-note-item").forEach((el) => {
        el.classList.toggle("active", parseInt(el.dataset.notePick, 10) === noteIdx);
      });
      const bar = blockEl.querySelector(`#${bid}_bar`);
      if (bar) {
        const rangeLabel = ann.lines.length > 1 ? `Satır ${ann.lines[0]}–${ann.lines[ann.lines.length - 1]}` : `Satır ${ann.lines[0]}`;
        bar.innerHTML = `<strong>[${rangeLabel}] ${escHtml(ann.title)}</strong><span>${escHtml(ann.desc)}</span>`;
      }
    }

    root.querySelectorAll(".code-line.has-note").forEach((lineEl) => {
      lineEl.addEventListener("click", () => {
        selectAnnotation(lineEl.dataset.bid, parseInt(lineEl.dataset.note, 10));
      });
    });
    root.querySelectorAll(".code-note-item").forEach((itemEl) => {
      itemEl.addEventListener("click", () => {
        selectAnnotation(itemEl.dataset.bid, parseInt(itemEl.dataset.notePick, 10));
      });
    });
    root.querySelectorAll("[data-toggle-all]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const bid = btn.dataset.toggleAll;
        const panel = root.querySelector(`#${bid}_all`);
        if (!panel) return;
        panel.hidden = !panel.hidden;
        btn.classList.toggle("active", !panel.hidden);
        btn.textContent = panel.hidden ? "📖 Tüm Satırları Açıkla" : "📕 Açıklamaları Gizle";
      });
    });
    root.querySelectorAll("[data-copy-bid]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const reg = codeBlockRegistry[btn.dataset.copyBid];
        if (!reg) return;
        copyText(reg.code, "Yorum satırsız C# kodu kopyalandı ✓");
        btn.textContent = "Kopyalandı ✓";
        setTimeout(() => { btn.textContent = "Kopyala"; }, 1400);
      });
    });
  }

  function renderBlock(block) {
    if (block.type === "tiles") {
      return '<div class="card"><h2>' + escHtml(block.title) + '</h2><div class="overview-grid">' +
        block.items.map((it) => `<div class="overview-tile"><div class="overview-tile-icon">${it.icon}</div><h4>${it.title}</h4><p>${it.desc}</p></div>`).join("") +
        "</div></div>";
    }
    if (block.type === "card") {
      return '<div class="card"><h2>' + escHtml(block.title) + "</h2>" + block.html + "</div>";
    }
    if (block.type === "trap") {
      return `<div class="trap-box"><div class="trap-title">🚨 ${escHtml(block.title)}</div><p>${block.body}</p></div>`;
    }
    if (block.type === "tip") {
      return `<div class="tip-box"><div class="tip-title">💡 ${escHtml(block.title)}</div><p>${block.body}</p></div>`;
    }
    if (block.type === "code") {
      return '<div class="card" style="padding:14px 16px;">' + renderInteractiveCode(block.title, block.code, block.annotations) + "</div>";
    }
    if (block.type === "table") {
      const thead = "<tr>" + block.columns.map((c) => "<th>" + escHtml(c) + "</th>").join("") + "</tr>";
      const tbody = block.rows.map((r) => "<tr>" + r.map((cell) => "<td>" + cell + "</td>").join("") + "</tr>").join("");
      return `<div class="card"><h2>${escHtml(block.title)}</h2><div class="table-wrap"><table class="prop-table"><thead>${thead}</thead><tbody>${tbody}</tbody></table></div></div>`;
    }
    if (block.type === "vs") {
      return '<div class="vs-grid">' + block.items.map((it, idx) =>
        `<article class="vs-card">` +
        `<div class="vs-head"><span class="vs-num">${idx + 1}</span><span>${escHtml(it.title)}</span></div>` +
        `<div class="vs-cols"><div class="vs-col"><strong>${escHtml(it.aLabel)}</strong>${it.aText}</div><div class="vs-col"><strong>${escHtml(it.bLabel)}</strong>${it.bText}</div></div>` +
        `<div class="vs-foot">${it.summary}</div></article>`
      ).join("") + "</div>";
    }
    return "";
  }

  function renderCheatSheet(section) {
    const cs = PRACTICE.cheatSheet;
    const chipsHtml = cs.categories.map((cat) =>
      `<button type="button" class="cs-chip ${cat === csCategory ? "active" : ""}" data-cs-cat="${escHtml(cat)}">${escHtml(cat)}</button>`
    ).join("");

    const cardsHtml = cs.cards.map((card) => {
      const lis = card.items.map((triple) =>
        `<li data-cs-item="${escHtml((triple[0] + " " + triple[1] + " " + (triple[2] || "") + " " + card.title).toLowerCase())}">` +
        `  <div class="cs-item-top"><code>${escHtml(triple[0])}</code>` +
        (triple[2] ? `<button type="button" class="cs-mini-copy" data-snippet="${escHtml(triple[2])}">Kopyala</button>` : "") +
        `  </div>` +
        `  <span class="cs-desc">${escHtml(triple[1])}</span>` +
        `</li>`
      ).join("");
      return `<div class="cs-card" data-cs-card data-cat="${escHtml(card.category)}"><h3>${escHtml(card.title)}</h3><ul class="cs-list">${lis}</ul></div>`;
    }).join("");

    const trapsHtml = cs.traps.map((t) => `<li data-cs-item="${escHtml(t.toLowerCase())}">${escHtml(t)}</li>`).join("");

    viewContainer.innerHTML =
      `<div class="section-hero">` +
      `  <div class="section-kicker">${section.icon} Yazdırılabilir Hızlı Özet</div>` +
      `  <h1 class="section-title">${escHtml(section.title)}</h1>` +
      `  <p class="section-subtitle">${escHtml(section.subtitle)}</p>` +
      `</div>` +
      `<div class="cs-toolbar">` +
      `  <input type="search" id="cs-filter" placeholder="Cheat sheet içinde filtrele... (örn: GridLines, RemoveAt, ToSingle)">` +
      `  <button type="button" id="cs-print" class="print-btn">🖨️ Yazdır / PDF Kaydet</button>` +
      `</div>` +
      `<div class="cs-chips">${chipsHtml}</div>` +
      `<div class="cs-grid">${cardsHtml}</div>` +
      `<div class="cs-traps-box" id="cs-traps-box"><h3>🚨 15 Altın Sınav Tuzağı</h3><ol class="cs-traps-list">${trapsHtml}</ol></div>`;

    document.getElementById("cs-print").addEventListener("click", () => window.print());
    const filterEl = document.getElementById("cs-filter");

    function applyFilter() {
      const q = filterEl.value.trim().toLowerCase();
      viewContainer.querySelectorAll("[data-cs-card]").forEach((card) => {
        const catOk = csCategory === "Tümü" || card.dataset.cat === csCategory;
        let anyItem = false;
        card.querySelectorAll("[data-cs-item]").forEach((li) => {
          const show = catOk && (!q || li.dataset.csItem.includes(q));
          li.style.display = show ? "" : "none";
          if (show) anyItem = true;
        });
        card.style.display = anyItem ? "" : "none";
      });
      const trapsBox = document.getElementById("cs-traps-box");
      let anyTrap = false;
      trapsBox.querySelectorAll("[data-cs-item]").forEach((li) => {
        const show = !q || li.dataset.csItem.includes(q);
        li.style.display = show ? "" : "none";
        if (show) anyTrap = true;
      });
      trapsBox.style.display = (csCategory === "Tümü" && anyTrap) ? "" : "none";
    }

    filterEl.addEventListener("input", applyFilter);
    viewContainer.querySelectorAll("[data-cs-cat]").forEach((chip) => {
      chip.addEventListener("click", () => {
        csCategory = chip.dataset.csCat;
        viewContainer.querySelectorAll("[data-cs-cat]").forEach((c) => c.classList.toggle("active", c === chip));
        applyFilter();
      });
    });
    viewContainer.querySelectorAll("[data-snippet]").forEach((btn) => {
      btn.addEventListener("click", () => copyText(btn.dataset.snippet, "Kod parçacığı kopyalandı ✓"));
    });
    applyFilter();
  }

  function renderPracticeCenter(section) {
    const qList = PRACTICE.quiz || [];
    const cList = PRACTICE.codeChallenges || [];
    const bList = PRACTICE.bugHunter || [];

    const qCorrect = qList.filter((q, i) => practiceState.quizAnswers[i] === q.answerIndex).length;
    const cCorrect = cList.filter((c) => practiceState.challengeResults[c.id] === true).length;
    const bCorrect = bList.filter((b) => practiceState.bugAnswers[b.id] === b.bugLine).length;

    let bodyHtml = "";
    if (practiceTab === "quiz") {
      const topics = ["Tümü", ...Array.from(new Set(qList.map((q) => q.topic)))];
      const filtered = qList.map((q, idx) => ({ q, idx })).filter((o) => quizTopicFilter === "Tümü" || o.q.topic === quizTopicFilter);
      const letters = ["A", "B", "C", "D"];
      bodyHtml =
        `<div class="quiz-score-banner"><div><strong>Çoktan Seçmeli Skor:</strong> <span style="color:var(--success);font-weight:800;">${qCorrect} / ${qList.length}</span></div>` +
        `<button type="button" class="pg-action-btn" id="reset-quiz-btn">🔄 Testi Sıfırla</button></div>` +
        `<div class="cs-chips">${topics.map((t) => `<button type="button" class="cs-chip ${t === quizTopicFilter ? "active" : ""}" data-qt="${escHtml(t)}">${escHtml(t)}</button>`).join("")}</div>` +
        filtered.map(({ q, idx }) => {
          const chosen = practiceState.quizAnswers[idx];
          const answered = chosen !== undefined;
          const opts = q.options.map((opt, oi) => {
            let cls = "quiz-opt";
            if (answered) {
              if (oi === q.answerIndex) cls += " correct";
              else if (oi === chosen) cls += " wrong";
            }
            return `<button type="button" class="${cls}" data-q="${idx}" data-o="${oi}" ${answered ? "disabled" : ""}><span class="quiz-letter">${letters[oi]}</span><span>${escHtml(opt)}</span></button>`;
          }).join("");
          const rel = SECTIONS.find((s) => s.id === q.relatedSectionId);
          return `<article class="quiz-card"><div class="quiz-q-meta"><span>Soru ${idx + 1} / ${qList.length}</span><span class="badge badge-default">${escHtml(q.topic)}</span></div>` +
            `<h3 class="quiz-q-text">${escHtml(q.q)}</h3>` +
            (q.code ? renderInteractiveCode("Soru Kodu", q.code, []) : "") +
            `<div class="quiz-options">${opts}</div>` +
            (answered ? `<div class="quiz-explanation"><strong>${chosen === q.answerIndex ? "✅ Doğru!" : "❌ Yanlış!"}</strong> ${escHtml(q.explanation)}` +
              (rel ? `<br><button type="button" class="goto-link" data-goto="${rel.id}">→ Konuya Git: ${escHtml(rel.shortTitle)}</button>` : "") + `</div>` : "") +
            `</article>`;
        }).join("");
    } else if (practiceTab === "code") {
      bodyHtml =
        `<div class="quiz-score-banner"><div><strong>Kod Tamamla &amp; Yaz Skoru:</strong> <span style="color:var(--success);font-weight:800;">${cCorrect} / ${cList.length}</span></div>` +
        `<button type="button" class="pg-action-btn" id="reset-code-btn">🔄 Kod Sorularını Sıfırla</button></div>` +
        cList.map((ch, i) => {
          const savedVal = practiceState.challengeInputs[ch.id] || "";
          const res = practiceState.challengeResults[ch.id];
          let inputArea = "";
          if (ch.type === "blank") {
            const safeTpl = escHtml(ch.template).replace("____", `<input type="text" class="blank-input" data-ch-inp="${ch.id}" value="${escHtml(savedVal)}" placeholder="cevap...">`);
            inputArea = `<div class="blank-template">${safeTpl}</div>`;
          } else {
            inputArea = `<textarea class="write-input" data-ch-inp="${ch.id}" placeholder="C# kodunu buraya yaz...">${escHtml(savedVal)}</textarea>`;
          }
          const fb = res === true
            ? `<div class="challenge-feedback ok"><strong>✅ Harika!</strong> ${escHtml(ch.explanation)}</div>`
            : (res === false ? `<div class="challenge-feedback bad"><strong>❌ Tam olmadı.</strong> İpucuna bakıp tekrar deneyebilir veya çözümü görebilirsin.</div>` : "");
          return `<article class="code-challenge-card" data-ch-card="${ch.id}">` +
            `<div class="quiz-q-meta"><span>Kod Sorusu ${i + 1} / ${cList.length}</span><span class="badge badge-new">${ch.type === "blank" ? "Boşluk Doldur" : "Kod Yaz"}</span><span class="badge badge-default">${escHtml(ch.topic)}</span></div>` +
            `<h3 class="quiz-q-text">${escHtml(ch.prompt)}</h3>` +
            inputArea +
            `<div class="challenge-actions">` +
            `  <button type="button" class="pg-action-btn active" data-ch-check="${ch.id}">✓ Kontrol Et</button>` +
            `  <button type="button" class="pg-action-btn" data-ch-hint="${ch.id}">💡 İpucu</button>` +
            `  <button type="button" class="pg-action-btn" data-ch-sol="${ch.id}">👁 Çözümü Göster</button>` +
            `</div>` +
            `<div id="hint_${ch.id}" style="margin-top:8px;font-size:0.82rem;color:var(--warning);" hidden><strong>İpucu:</strong> ${escHtml(ch.hint)}</div>` +
            `<div id="sol_${ch.id}" class="solution-box" hidden>${escHtml(ch.solution)}</div>` +
            fb +
            `</article>`;
        }).join("");
    } else {
      bodyHtml =
        `<div class="quiz-score-banner"><div><strong>Hata Avı Skoru:</strong> <span style="color:var(--success);font-weight:800;">${bCorrect} / ${bList.length}</span></div>` +
        `<button type="button" class="pg-action-btn" id="reset-bug-btn">🔄 Hata Avını Sıfırla</button></div>` +
        bList.map((b, i) => {
          const pickedLine = practiceState.bugAnswers[b.id];
          const done = pickedLine !== undefined;
          const linesHtml = b.code.split("\n").map((lnText, li) => {
            const ln = li + 1;
            let cls = "bug-line";
            if (done) {
              if (ln === b.bugLine) cls += " correct-bug";
              else if (ln === pickedLine) cls += " wrong-bug";
            }
            return `<button type="button" class="${cls}" data-bug-id="${b.id}" data-bug-ln="${ln}" ${done ? "disabled" : ""}>` +
              `<span class="code-ln">${ln}</span><span>${highlightCSharpLine(lnText)}</span></button>`;
          }).join("");
          return `<article class="code-challenge-card">` +
            `<div class="quiz-q-meta"><span>Vaka ${i + 1} / ${bList.length}</span><span class="badge badge-trap">Hata Avı</span></div>` +
            `<h3 class="quiz-q-text">${escHtml(b.title)}</h3>` +
            `<p class="bug-hint-bar">${escHtml(b.scenario)}</p>` +
            `<div class="bug-code">${linesHtml}</div>` +
            (done
              ? `<div class="challenge-feedback ${pickedLine === b.bugLine ? "ok" : "bad"}">` +
                `<strong>${pickedLine === b.bugLine ? "✅ Doğru satırı yakaladın!" : `❌ Hatalı satır #${b.bugLine} olmalıydı.`}</strong> ${escHtml(b.explanation)}` +
                `<div class="solution-box">Düzeltme: ${escHtml(b.fixCode)}</div></div>`
              : "") +
            `</article>`;
        }).join("");
    }

    viewContainer.innerHTML =
      `<div class="section-hero">` +
      `  <div class="section-kicker">${section.icon} Sınav &amp; Kod Pratiği Merkezi</div>` +
      `  <h1 class="section-title">${escHtml(section.title)}</h1>` +
      `  <p class="section-subtitle">${escHtml(section.subtitle)}</p>` +
      `  <div class="practice-tabs">` +
      `    <button type="button" class="practice-tab-btn ${practiceTab === "quiz" ? "active" : ""}" data-ptab="quiz">📝 22 Test Sorusu (${qCorrect}/${qList.length})</button>` +
      `    <button type="button" class="practice-tab-btn ${practiceTab === "code" ? "active" : ""}" data-ptab="code">⌨️ Kod Yaz &amp; Tamamla (${cCorrect}/${cList.length})</button>` +
      `    <button type="button" class="practice-tab-btn ${practiceTab === "bug" ? "active" : ""}" data-ptab="bug">🐞 Hata Avı (${bCorrect}/${bList.length})</button>` +
      `  </div>` +
      `</div>` +
      bodyHtml;

    viewContainer.querySelectorAll("[data-ptab]").forEach((btn) => {
      btn.addEventListener("click", () => { practiceTab = btn.dataset.ptab; renderPracticeCenter(section); });
    });

    if (practiceTab === "quiz") {
      viewContainer.querySelectorAll("[data-qt]").forEach((c) => {
        c.addEventListener("click", () => { quizTopicFilter = c.dataset.qt; renderPracticeCenter(section); });
      });
      viewContainer.querySelectorAll(".quiz-opt").forEach((btn) => {
        btn.addEventListener("click", () => {
          practiceState.quizAnswers[parseInt(btn.dataset.q, 10)] = parseInt(btn.dataset.o, 10);
          savePractice();
          renderPracticeCenter(section);
        });
      });
      viewContainer.querySelectorAll("[data-goto]").forEach((btn) => btn.addEventListener("click", () => navigateTo(btn.dataset.goto)));
      const rz = document.getElementById("reset-quiz-btn");
      if (rz) rz.addEventListener("click", () => { practiceState.quizAnswers = {}; savePractice(); renderPracticeCenter(section); });
    } else if (practiceTab === "code") {
      viewContainer.querySelectorAll("[data-ch-inp]").forEach((inp) => {
        inp.addEventListener("input", () => { practiceState.challengeInputs[inp.dataset.chInp] = inp.value; savePractice(); });
      });
      viewContainer.querySelectorAll("[data-ch-check]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.dataset.chCheck;
          const ch = cList.find((x) => x.id === id);
          const raw = (practiceState.challengeInputs[id] || "").trim();
          const norm = raw.toLowerCase().replace(/\s+/g, "");
          let ok = false;
          if (ch.type === "blank") {
            ok = ch.acceptedAnswers.some((a) => a.toLowerCase().replace(/\s+/g, "") === norm);
          } else {
            ok = ch.checks.every((part) => norm.includes(part.toLowerCase().replace(/\s+/g, "")));
          }
          practiceState.challengeResults[id] = ok;
          savePractice();
          renderPracticeCenter(section);
        });
      });
      viewContainer.querySelectorAll("[data-ch-hint]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const el = document.getElementById("hint_" + btn.dataset.chHint);
          if (el) el.hidden = !el.hidden;
        });
      });
      viewContainer.querySelectorAll("[data-ch-sol]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const el = document.getElementById("sol_" + btn.dataset.chSol);
          if (el) el.hidden = !el.hidden;
        });
      });
      const rc = document.getElementById("reset-code-btn");
      if (rc) rc.addEventListener("click", () => { practiceState.challengeInputs = {}; practiceState.challengeResults = {}; savePractice(); renderPracticeCenter(section); });
    } else {
      viewContainer.querySelectorAll("[data-bug-id]").forEach((btn) => {
        btn.addEventListener("click", () => {
          practiceState.bugAnswers[btn.dataset.bugId] = parseInt(btn.dataset.bugLn, 10);
          savePractice();
          renderPracticeCenter(section);
        });
      });
      const rb = document.getElementById("reset-bug-btn");
      if (rb) rb.addEventListener("click", () => { practiceState.bugAnswers = {}; savePractice(); renderPracticeCenter(section); });
    }

    wireCodeInspectors(viewContainer);
  }

  function renderNav() {
    const groups = [];
    SECTIONS.forEach((s) => {
      let g = groups.find((x) => x.name === s.group);
      if (!g) { g = { name: s.group, items: [] }; groups.push(g); }
      g.items.push(s);
    });

    navList.innerHTML = groups.map((g) =>
      `<div><div class="nav-group-label">${escHtml(g.name)}</div><ul class="nav-list">` +
      g.items.map((s) =>
        `<li><button type="button" class="nav-item-btn ${s.id === currentId ? "active " : ""}${completedSet.has(s.id) ? "done" : ""}" data-nav-id="${s.id}">` +
        `<span class="nav-icon">${s.icon}</span><span class="nav-label">${escHtml(s.shortTitle)}</span><span class="nav-check">✓</span></button></li>`
      ).join("") +
      `</ul></div>`
    ).join("");

    navList.querySelectorAll("[data-nav-id]").forEach((btn) => {
      btn.addEventListener("click", () => { navigateTo(btn.dataset.navId); closeSidebar(); });
    });

    const total = SECTIONS.length;
    const done = SECTIONS.filter((s) => completedSet.has(s.id)).length;
    progressText.textContent = `${done} / ${total}`;
    progressBar.style.width = `${Math.round((done / total) * 100)}%`;
  }

  function updateBottomNav() {
    const idx = SECTIONS.findIndex((s) => s.id === currentId);
    prevBtn.disabled = idx <= 0;
    nextBtn.disabled = idx >= SECTIONS.length - 1;
    prevBtn.onclick = () => { if (idx > 0) navigateTo(SECTIONS[idx - 1].id); };
    nextBtn.onclick = () => { if (idx < SECTIONS.length - 1) navigateTo(SECTIONS[idx + 1].id); };

    const isDone = completedSet.has(currentId);
    completeBtn.classList.toggle("done", isDone);
    completeBtn.textContent = isDone ? "Tamamlandı ✓ (Geri Al)" : "Bu Konuyu Anladım ✓";
    completeBtn.onclick = () => {
      if (completedSet.has(currentId)) completedSet.delete(currentId);
      else completedSet.add(currentId);
      saveSet(STORAGE_DONE, completedSet);
      renderNav();
      updateBottomNav();
    };
  }

  function renderView() {
    codeBlockSeq = 0;
    const section = SECTIONS.find((s) => s.id === currentId) || SECTIONS[0];
    currentId = section.id;

    if (section.customView === "cheat-sheet") {
      renderCheatSheet(section);
    } else if (section.customView === "practice") {
      renderPracticeCenter(section);
    } else {
      const blocksHtml = (section.blocks || []).map(renderBlock).join("");
      viewContainer.innerHTML =
        `<div class="section-hero">` +
        `  <div class="section-kicker">${section.icon} ${escHtml(section.group)}</div>` +
        `  <h1 class="section-title">${escHtml(section.title)}</h1>` +
        `  <p class="section-subtitle">${escHtml(section.subtitle)}</p>` +
        (section.eli5Intro ? `<div class="eli5-box"><div class="eli5-title">🧠 Yani Ne Demek? (En Sade Haliyle)</div><p>${section.eli5Intro}</p></div>` : "") +
        `</div>` +
        `<div id="pg-mount"></div>` +
        blocksHtml;

      if (section.playgroundId && PLAYGROUNDS[section.playgroundId]) {
        PLAYGROUNDS[section.playgroundId](document.getElementById("pg-mount"));
      }
      wireCodeInspectors(viewContainer);
    }

    renderNav();
    updateBottomNav();
  }

  function navigateTo(id) {
    if (!SECTIONS.some((s) => s.id === id)) return;
    currentId = id;
    if (window.location.hash !== "#" + id) window.location.hash = "#" + id;
    renderView();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const searchIndex = [];
  TOPICS.forEach((sec) => {
    searchIndex.push({ sectionId: sec.id, title: sec.shortTitle, text: stripTags(sec.title + " " + sec.subtitle + " " + (sec.eli5Intro || "")) });
    (sec.blocks || []).forEach((b) => {
      if (b.type === "table") {
        b.rows.forEach((row) => searchIndex.push({ sectionId: sec.id, title: sec.shortTitle + " · " + stripTags(row[0]), text: stripTags(row.join(" ")) }));
      } else if (b.type === "code") {
        searchIndex.push({ sectionId: sec.id, title: sec.shortTitle + " · Kod: " + b.title, text: stripTags(b.code) });
      } else if (b.type === "vs") {
        b.items.forEach((it) => searchIndex.push({ sectionId: sec.id, title: sec.shortTitle + " · " + it.title, text: stripTags(it.aText + " " + it.bText + " " + it.summary) }));
      }
    });
  });
  (PRACTICE.cheatSheet ? PRACTICE.cheatSheet.cards : []).forEach((c) => {
    c.items.forEach((t) => searchIndex.push({ sectionId: "cheat-sheet", title: "Cheat Sheet · " + t[0], text: c.title + " — " + t[1] }));
  });

  searchInput.addEventListener("input", () => {
    const q = searchInput.value.trim().toLowerCase();
    if (!q) { searchResults.hidden = true; searchResults.innerHTML = ""; return; }
    const hits = searchIndex.filter((e) => e.title.toLowerCase().includes(q) || e.text.toLowerCase().includes(q)).slice(0, 12);
    searchResults.innerHTML = hits.length
      ? hits.map((h) => `<button type="button" class="search-result-item" data-s-id="${h.sectionId}"><div class="search-result-title">${escHtml(h.title)}</div><div class="search-result-snippet">${escHtml(h.text.slice(0, 110))}</div></button>`).join("")
      : `<div class="search-empty">Sonuç bulunamadı: "${escHtml(q)}"</div>`;
    searchResults.querySelectorAll("[data-s-id]").forEach((btn) => {
      btn.addEventListener("click", () => { searchResults.hidden = true; searchInput.value = ""; navigateTo(btn.dataset.sId); closeSidebar(); });
    });
    searchResults.hidden = false;
  });

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      searchInput.focus();
      searchInput.select();
    }
  });
  document.addEventListener("click", (e) => {
    if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) searchResults.hidden = true;
  });

  function closeSidebar() { sidebar.classList.remove("open"); backdrop.classList.remove("open"); }
  menuToggle.addEventListener("click", () => { sidebar.classList.toggle("open"); backdrop.classList.toggle("open"); });
  backdrop.addEventListener("click", closeSidebar);
  themeBtn.addEventListener("click", toggleTheme);
  if (themeBtnMobile) themeBtnMobile.addEventListener("click", toggleTheme);
  document.getElementById("jump-cheat-btn").addEventListener("click", () => { navigateTo("cheat-sheet"); closeSidebar(); });
  document.getElementById("jump-practice-btn").addEventListener("click", () => { navigateTo("quiz-kod-pratigi"); closeSidebar(); });
  resetProgressBtn.addEventListener("click", () => {
    completedSet = new Set();
    saveSet(STORAGE_DONE, completedSet);
    renderNav();
    updateBottomNav();
    showToast("İlerleme sıfırlandı");
  });
  window.addEventListener("hashchange", () => {
    const target = resolveInitialSection();
    if (target !== currentId) { currentId = target; renderView(); }
  });

  initTheme();
  renderView();
})();
