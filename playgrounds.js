window.PLAYGROUNDS = (function () {
  function escHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function makeShell(title, badgeText, bodyHtml) {
    return (
      '<section class="playground-card">' +
      '  <div class="pg-header">' +
      '    <h3>🧪 ' + escHtml(title) + '</h3>' +
      '    <span class="pg-tag">' + escHtml(badgeText) + '</span>' +
      '  </div>' +
      '  <div class="pg-body">' + bodyHtml + '</div>' +
      '</section>'
    );
  }

  return {
    "form-props": function (container) {
      container.innerHTML = makeShell(
        "Canlı Form Simülatörü",
        "İnteraktif Lab",
        `<div class="pg-split">
          <div class="pg-controls">
            <div class="pg-ctrl-group">
              <label for="fp-text">this.Text (Başlık)</label>
              <input id="fp-text" type="text" value="Prestige Education Center">
            </div>
            <div class="pg-ctrl-group">
              <label for="fp-opacity">this.Opacity: <strong id="fp-op-val">1.0</strong></label>
              <input id="fp-opacity" type="range" min="0.2" max="1" step="0.1" value="1">
            </div>
            <div class="pg-ctrl-group">
              <label for="fp-border">this.FormBorderStyle</label>
              <select id="fp-border">
                <option value="Sizable">FormBorderStyle.Sizable (Varsayılan)</option>
                <option value="Fixed3D">FormBorderStyle.Fixed3D</option>
                <option value="FixedSingle">FormBorderStyle.FixedSingle</option>
                <option value="FixedDialog">FormBorderStyle.FixedDialog</option>
                <option value="FixedToolWindow">FormBorderStyle.FixedToolWindow</option>
                <option value="SizableToolWindow">FormBorderStyle.SizableToolWindow</option>
                <option value="None">FormBorderStyle.None</option>
              </select>
            </div>
            <div class="pg-ctrl-row">
              <label class="pg-check-label"><input id="fp-max" type="checkbox" checked> MaximizeBox</label>
              <label class="pg-check-label"><input id="fp-min" type="checkbox" checked> MinimizeBox</label>
              <label class="pg-check-label"><input id="fp-ctrl" type="checkbox" checked> ControlBox</label>
              <label class="pg-check-label"><input id="fp-scroll" type="checkbox"> AutoScroll</label>
            </div>
            <div class="pg-log" id="fp-code"></div>
          </div>
          <div class="pg-stage">
            <div id="fp-win" class="winform-window">
              <div id="fp-titlebar" class="winform-titlebar">
                <div class="winform-title-left"><span>🪟</span><span id="fp-win-title">Prestige Education Center</span></div>
                <div id="fp-cap-btns" class="wf-cap-btns"></div>
              </div>
              <div id="fp-body" class="winform-body" style="max-height:150px;">
                <div style="margin-bottom:7px;font-weight:700;">AcceptButton &amp; CancelButton:</div>
                <input id="fp-test-input" class="winform-input" style="width:100%;margin-bottom:8px;" placeholder="Enter veya Esc tuşuna bas">
                <div style="display:flex;gap:8px;flex-wrap:wrap;">
                  <button id="fp-btn-ok" class="winform-btn accept-ring" type="button">Tamam (Enter)</button>
                  <button id="fp-btn-cancel" class="winform-btn" type="button">İptal (Esc)</button>
                </div>
                <div id="fp-overflow" style="margin-top:14px;padding:8px;background:#dbeafe;border:1px dashed #2563eb;font-size:11px;display:none;">
                  Taşan kontrol! AutoScroll=true olduğu için kaydırma çubuğu çıktı.
                </div>
                <div id="fp-msg" style="margin-top:8px;font-size:11px;color:#0a246a;min-height:15px;"></div>
              </div>
            </div>
            <div id="fp-caps" class="cap-pills"></div>
          </div>
        </div>`
      );

      const elText = container.querySelector("#fp-text");
      const elOp = container.querySelector("#fp-opacity");
      const elOpVal = container.querySelector("#fp-op-val");
      const elBorder = container.querySelector("#fp-border");
      const elMax = container.querySelector("#fp-max");
      const elMin = container.querySelector("#fp-min");
      const elCtrl = container.querySelector("#fp-ctrl");
      const elScroll = container.querySelector("#fp-scroll");
      const elWin = container.querySelector("#fp-win");
      const elTitlebar = container.querySelector("#fp-titlebar");
      const elWinTitle = container.querySelector("#fp-win-title");
      const elCapBtns = container.querySelector("#fp-cap-btns");
      const elBody = container.querySelector("#fp-body");
      const elOverflow = container.querySelector("#fp-overflow");
      const elCaps = container.querySelector("#fp-caps");
      const elCode = container.querySelector("#fp-code");
      const elMsg = container.querySelector("#fp-msg");

      function update() {
        const title = elText.value || "Form1";
        const op = parseFloat(elOp.value);
        const border = elBorder.value;
        const maxOn = elMax.checked;
        const minOn = elMin.checked;
        const ctrlOn = elCtrl.checked;
        const scrollOn = elScroll.checked;

        elWinTitle.textContent = title;
        elOpVal.textContent = op.toFixed(1);
        elWin.style.opacity = String(op);

        elWin.className = "winform-window";
        elTitlebar.style.display = border === "None" ? "none" : "flex";
        const isTool = border === "FixedToolWindow" || border === "SizableToolWindow";
        elTitlebar.className = isTool ? "winform-titlebar tool" : "winform-titlebar";
        if (border === "FixedSingle") elWin.classList.add("border-fixed-single");
        if (border === "FixedDialog") elWin.classList.add("border-fixed-dialog");
        if (border === "Fixed3D") elWin.classList.add("border-fixed-3d");
        if (border === "None") elWin.classList.add("border-none");

        let btnsHtml = "";
        if (ctrlOn && border !== "None") {
          if (isTool) {
            btnsHtml = '<button type="button" class="wf-cap-btn small">×</button>';
          } else {
            if (maxOn || minOn) {
              btnsHtml += `<button type="button" class="wf-cap-btn ${minOn ? "" : "disabled"}">_</button>`;
              btnsHtml += `<button type="button" class="wf-cap-btn ${maxOn ? "" : "disabled"}">□</button>`;
            }
            btnsHtml += '<button type="button" class="wf-cap-btn">×</button>';
          }
        }
        elCapBtns.innerHTML = btnsHtml;
        elOverflow.style.display = scrollOn ? "block" : "none";
        elBody.style.overflowY = scrollOn ? "auto" : "hidden";

        const movable = border !== "None";
        const resizable = border === "Sizable" || border === "SizableToolWindow";
        const showMinMax = ctrlOn && !isTool && border !== "None" && (maxOn || minOn);
        elCaps.innerHTML =
          `<span class="cap-pill ${movable ? "yes" : "no"}">${movable ? "✓ Taşınabilir" : "✗ Taşınamaz"}</span>` +
          `<span class="cap-pill ${resizable ? "yes" : "no"}">${resizable ? "✓ Boyutlanır" : "✗ Sabit Boyut"}</span>` +
          `<span class="cap-pill ${showMinMax ? "yes" : "no"}">${showMinMax ? "✓ Min/Max Görünür" : "✗ Min/Max Gizli"}</span>`;

        const lines = [
          `this.Text = "${title}";`,
          `this.Opacity = ${op.toFixed(1)};`,
          `this.FormBorderStyle = FormBorderStyle.${border};`,
          `this.MaximizeBox = ${maxOn}; this.MinimizeBox = ${minOn};`,
          `this.ControlBox = ${ctrlOn}; this.AutoScroll = ${scrollOn};`
        ];
        elCode.innerHTML = "<strong>Canlı C# Kodu:</strong><br><code>" + lines.map(escHtml).join("</code><br><code>") + "</code>";
      }

      [elText, elOp, elBorder, elMax, elMin, elCtrl, elScroll].forEach((el) => {
        el.addEventListener("input", update);
        el.addEventListener("change", update);
      });
      const fireOk = () => { elMsg.textContent = "AcceptButton tetiklendi (Enter)."; };
      const fireCancel = () => { elMsg.textContent = "CancelButton tetiklendi (Esc)."; };
      container.querySelector("#fp-btn-ok").addEventListener("click", fireOk);
      container.querySelector("#fp-btn-cancel").addEventListener("click", fireCancel);
      container.querySelector("#fp-test-input").addEventListener("keydown", (e) => {
        if (e.key === "Enter") { e.preventDefault(); fireOk(); }
        if (e.key === "Escape") { e.preventDefault(); fireCancel(); }
      });
      update();
    },

    "form-mdi": function (container) {
      let form2State = "closed";
      let childCount = 0;

      container.innerHTML = makeShell(
        "Show / ShowDialog, Hide / Close ve MDI",
        "İnteraktif Lab",
        `<div class="pg-tabs">
          <button type="button" class="pg-tab-btn active" data-tab="modal">Show / ShowDialog &amp; Hide / Close</button>
          <button type="button" class="pg-tab-btn" data-tab="mdi">MDI (Ana–Yavru) Form</button>
        </div>
        <div id="fm-tab-modal">
          <div class="pg-split">
            <div class="pg-controls">
              <div class="pg-ctrl-row">
                <button type="button" class="pg-action-btn" id="fm-show">f2.Show()</button>
                <button type="button" class="pg-action-btn" id="fm-dialog">f2.ShowDialog()</button>
              </div>
              <div class="pg-ctrl-row">
                <button type="button" class="pg-action-btn" id="fm-hide">f2.Hide()</button>
                <button type="button" class="pg-action-btn danger" id="fm-close">f2.Close()</button>
              </div>
              <div class="pg-log" id="fm-ram"></div>
            </div>
            <div class="pg-stage" style="min-height:210px;">
              <div class="winform-window" style="max-width:340px;">
                <div class="winform-titlebar"><span>🪟 Form1 (Ana)</span><span class="wf-cap-btns"><span class="wf-cap-btn">×</span></span></div>
                <div class="winform-body">
                  <button type="button" class="winform-btn" id="fm-bg-btn">Form1 Butonuna Tıkla</button>
                  <div id="fm-bg-msg" style="margin-top:8px;font-size:11px;min-height:16px;color:#0a246a;"></div>
                </div>
              </div>
              <div id="fm-normal-f2" class="winform-window" style="max-width:205px;display:none;position:absolute;right:12px;bottom:12px;z-index:5;">
                <div class="winform-titlebar"><span>Form2 (Normal)</span><button type="button" class="wf-cap-btn" id="fm-normal-x">×</button></div>
                <div class="winform-body" style="font-size:11px;">Normal açıldı; arka plan serbest.</div>
              </div>
              <div id="fm-modal-overlay" class="winform-modal-overlay" style="display:none;">
                <div class="winform-window" style="max-width:230px;">
                  <div class="winform-titlebar"><span>🔒 Form2 (Modal)</span><button type="button" class="wf-cap-btn" id="fm-modal-x">×</button></div>
                  <div class="winform-body" style="font-size:11px;">
                    <strong>ShowDialog()!</strong> Kapanmadan Form1'e tıklayamazsın.
                    <div style="margin-top:8px;text-align:right;"><button type="button" class="winform-btn" id="fm-modal-close">Kapat</button></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div id="fm-tab-mdi" style="display:none;">
          <div class="pg-ctrl-row" style="margin-bottom:10px;">
            <button type="button" class="pg-action-btn" id="mdi-add">+ Yavru Form Aç</button>
            <button type="button" class="pg-action-btn danger" id="mdi-clear">Hepsini Kapat</button>
          </div>
          <div class="winform-window" style="max-width:100%;">
            <div class="winform-titlebar"><span>🗂️ Ana Form (IsMdiContainer = true)</span><span class="wf-cap-btns"><span class="wf-cap-btn">_</span><span class="wf-cap-btn">□</span><span class="wf-cap-btn">×</span></span></div>
            <div class="winform-mdi-menu"><span><strong>Aç</strong></span><span>Yavru Formu Aç</span></div>
            <div class="winform-mdi-bg" id="mdi-bg"><div style="color:#e5e7eb;font-size:11px;">Yavru formlar bu alanın dışına taşamaz.</div></div>
          </div>
        </div>`
      );

      const tabs = container.querySelectorAll(".pg-tab-btn");
      tabs.forEach((btn) => {
        btn.addEventListener("click", () => {
          tabs.forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          container.querySelector("#fm-tab-modal").style.display = btn.dataset.tab === "modal" ? "block" : "none";
          container.querySelector("#fm-tab-mdi").style.display = btn.dataset.tab === "mdi" ? "block" : "none";
        });
      });

      const elNormal = container.querySelector("#fm-normal-f2");
      const elModal = container.querySelector("#fm-modal-overlay");
      const elRam = container.querySelector("#fm-ram");
      let bgClicks = 0;

      function renderState() {
        elNormal.style.display = form2State === "normal" ? "block" : "none";
        elModal.style.display = form2State === "modal" ? "flex" : "none";
        const labels = {
          closed: "<strong>RAM Durumu:</strong> Kapalı (<code>Close()</code>) — bellekten silindi.",
          normal: "<strong>RAM Durumu:</strong> Açık (<code>Show()</code>) — Form1 serbest.",
          modal: "<strong>RAM Durumu:</strong> Modal Açık (<code>ShowDialog()</code>) — Form1 kilitli.",
          hidden: "<strong>RAM Durumu:</strong> Gizli (<code>Hide()</code>) — hâlâ bellekte."
        };
        elRam.innerHTML = labels[form2State];
      }

      container.querySelector("#fm-show").addEventListener("click", () => { form2State = "normal"; renderState(); });
      container.querySelector("#fm-dialog").addEventListener("click", () => { form2State = "modal"; renderState(); });
      container.querySelector("#fm-hide").addEventListener("click", () => { form2State = "hidden"; renderState(); });
      container.querySelector("#fm-close").addEventListener("click", () => { form2State = "closed"; renderState(); });
      container.querySelector("#fm-normal-x").addEventListener("click", () => { form2State = "closed"; renderState(); });
      container.querySelector("#fm-modal-x").addEventListener("click", () => { form2State = "closed"; renderState(); });
      container.querySelector("#fm-modal-close").addEventListener("click", () => { form2State = "closed"; renderState(); });
      container.querySelector("#fm-bg-btn").addEventListener("click", () => {
        bgClicks += 1;
        container.querySelector("#fm-bg-msg").textContent = `Form1 tıklandı (${bgClicks}. kez)`;
      });
      renderState();

      const mdiBg = container.querySelector("#mdi-bg");
      container.querySelector("#mdi-add").addEventListener("click", () => {
        childCount += 1;
        const offset = ((childCount - 1) % 5) * 26;
        const child = document.createElement("div");
        child.className = "winform-mdi-child";
        child.style.left = (12 + offset) + "px";
        child.style.top = (28 + offset * 0.7) + "px";
        child.innerHTML =
          `<div class="winform-titlebar tool"><span>Yavru Form #${childCount}</span><button type="button" class="wf-cap-btn small">×</button></div>` +
          `<div class="winform-body" style="padding:8px;font-size:11px;"><code>MdiParent = this;</code></div>`;
        child.querySelector("button").addEventListener("click", () => child.remove());
        mdiBg.appendChild(child);
      });
      container.querySelector("#mdi-clear").addEventListener("click", () => {
        mdiBg.querySelectorAll(".winform-mdi-child").forEach((el) => el.remove());
        childCount = 0;
      });
    },

    "helpers": function (container) {
      const sampleText = "Prestige Education Center";
      let visited = false;

      container.innerHTML = makeShell(
        "LinkLabel, HelpProvider (F1) & ErrorProvider",
        "İnteraktif Lab",
        `<div class="pg-tabs">
          <button type="button" class="pg-tab-btn active" data-tab="link">LinkLabel</button>
          <button type="button" class="pg-tab-btn" data-tab="help">HelpProvider (F1)</button>
          <button type="button" class="pg-tab-btn" data-tab="error">ErrorProvider (!)</button>
        </div>
        <div id="hl-link">
          <div class="pg-split">
            <div class="pg-controls">
              <div class="pg-ctrl-group"><label>Başlangıç: <strong id="ll-start-v">0</strong></label><input id="ll-start" type="range" min="0" max="20" value="0"></div>
              <div class="pg-ctrl-group"><label>Uzunluk: <strong id="ll-len-v">8</strong></label><input id="ll-len" type="range" min="1" max="25" value="8"></div>
              <button type="button" class="pg-action-btn" id="ll-reset">Ziyaret Rengini Sıfırla</button>
              <div class="pg-log" id="ll-code"></div>
            </div>
            <div class="pg-stage">
              <div class="winform-window" style="max-width:320px;">
                <div class="winform-titlebar"><span>Form2 — LinkLabel</span></div>
                <div class="winform-body" style="text-align:center;padding:22px 12px;">
                  <div id="ll-preview" style="font-size:15px;"></div>
                  <div id="ll-status" style="margin-top:10px;font-size:11px;color:#475569;min-height:14px;">Linkli kısma tıkla.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div id="hl-help" style="display:none;">
          <div class="pg-stage">
            <div class="winform-window" style="max-width:360px;">
              <div class="winform-titlebar"><span>Form1 — HelpProvider (F1)</span></div>
              <div class="winform-body">
                <div style="display:grid;grid-template-columns:100px 1fr;gap:8px;align-items:center;">
                  <label>TOPLAM FİYAT</label><input class="winform-input hp-f" data-help="Toplam Fiyat Girilecek">
                  <label>ADET</label><input class="winform-input hp-f" data-help="Kaç Adet Olduğu Girilecek">
                  <label>BİRİM FİYAT</label><input class="winform-input hp-f" data-help="Sonuç Hesaplanacak">
                </div>
                <div style="margin-top:10px;text-align:right;"><button type="button" class="winform-btn" id="hp-trigger">F1 Yardımını Göster</button></div>
                <div id="hp-bubble" class="winform-help-bubble" style="display:none;"></div>
              </div>
            </div>
          </div>
        </div>
        <div id="hl-error" style="display:none;">
          <div class="pg-stage">
            <div class="winform-window" style="max-width:380px;">
              <div class="winform-titlebar"><span>Form1 — ErrorProvider</span></div>
              <div class="winform-body">
                <div style="display:grid;grid-template-columns:95px 1fr 22px;gap:8px;align-items:center;">
                  <label>TOPLAM FİYAT</label><input id="ep-1" class="winform-input"><span id="ep-i1"></span>
                  <label>ADET</label><input id="ep-2" class="winform-input"><span id="ep-i2"></span>
                </div>
                <div style="margin-top:10px;display:flex;gap:8px;align-items:center;">
                  <button type="button" class="winform-btn" id="ep-btn">Hesapla</button>
                  <span id="ep-msg" style="font-size:11px;color:#dc2626;"></span>
                </div>
              </div>
            </div>
          </div>
        </div>`
      );

      const tabs = container.querySelectorAll(".pg-tab-btn");
      tabs.forEach((btn) => {
        btn.addEventListener("click", () => {
          tabs.forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          container.querySelector("#hl-link").style.display = btn.dataset.tab === "link" ? "block" : "none";
          container.querySelector("#hl-help").style.display = btn.dataset.tab === "help" ? "block" : "none";
          container.querySelector("#hl-error").style.display = btn.dataset.tab === "error" ? "block" : "none";
        });
      });

      const llStart = container.querySelector("#ll-start");
      const llLen = container.querySelector("#ll-len");
      const llPreview = container.querySelector("#ll-preview");
      const llCode = container.querySelector("#ll-code");
      const llStatus = container.querySelector("#ll-status");

      function renderLink() {
        const s = parseInt(llStart.value, 10);
        const l = parseInt(llLen.value, 10);
        container.querySelector("#ll-start-v").textContent = s;
        container.querySelector("#ll-len-v").textContent = l;
        const end = Math.min(sampleText.length, s + l);
        const color = visited ? "red" : "#0088aa";
        llPreview.innerHTML =
          escHtml(sampleText.slice(0, s)) +
          `<a href="#yardimci-kontroller" id="ll-anchor" style="color:${color};text-decoration:underline;font-weight:700;">${escHtml(sampleText.slice(s, end))}</a>` +
          escHtml(sampleText.slice(end));
        const anchor = llPreview.querySelector("#ll-anchor");
        if (anchor) {
          anchor.addEventListener("click", (e) => {
            e.preventDefault();
            visited = true;
            llStatus.textContent = "Tıklandı; renk VisitedLinkColor (Red) oldu.";
            renderLink();
          });
        }
        llCode.innerHTML = `<code>linkLabel1.Links.Add(${s}, ${l}, "http://prestigeturk.com");</code>`;
      }
      llStart.addEventListener("input", renderLink);
      llLen.addEventListener("input", renderLink);
      container.querySelector("#ll-reset").addEventListener("click", () => { visited = false; llStatus.textContent = "Linkli kısma tıkla."; renderLink(); });
      renderLink();

      let activeHelp = "Toplam Fiyat Girilecek";
      const hpBubble = container.querySelector("#hp-bubble");
      container.querySelectorAll(".hp-f").forEach((inp) => {
        inp.addEventListener("focus", () => { activeHelp = inp.dataset.help; });
        inp.addEventListener("keydown", (e) => {
          if (e.key === "F1") { e.preventDefault(); hpBubble.style.display = "block"; hpBubble.textContent = "F1 Yardım: " + activeHelp; }
        });
      });
      container.querySelector("#hp-trigger").addEventListener("click", () => { hpBubble.style.display = "block"; hpBubble.textContent = "F1 Yardım: " + activeHelp; });

      container.querySelector("#ep-btn").addEventListener("click", () => {
        const v1 = container.querySelector("#ep-1").value.trim();
        const v2 = container.querySelector("#ep-2").value.trim();
        const i1 = container.querySelector("#ep-i1");
        const i2 = container.querySelector("#ep-i2");
        const msg = container.querySelector("#ep-msg");
        i1.innerHTML = ""; i2.innerHTML = "";
        if (!v1) {
          i1.innerHTML = '<span class="winform-error-icon" title="Toplam Fiyatı Yazmalısınız">!</span>';
          msg.style.color = "#dc2626"; msg.textContent = "Toplam Fiyatı Yazmalısınız";
        } else if (!v2) {
          i2.innerHTML = '<span class="winform-error-icon" title="Kaç Adet Olduğunu Yazmadan Olmaz">!</span>';
          msg.style.color = "#dc2626"; msg.textContent = "Kaç Adet Olduğunu Yazmadan Olmaz";
        } else {
          msg.style.color = "#15803d"; msg.textContent = `Birim fiyat = ${(parseFloat(v1) / (parseFloat(v2) || 1)).toFixed(2)}`;
        }
      });
    },

    "textbox-props": function (container) {
      container.innerHTML = makeShell(
        "TextBox Özellik Laboratuvarı",
        "İnteraktif Lab",
        `<div class="pg-split">
          <div class="pg-controls">
            <div class="pg-ctrl-row">
              <div class="pg-ctrl-group" style="flex:1;"><label>CharacterCasing</label>
                <select id="tp-case"><option value="Normal">Normal</option><option value="Upper">Upper</option><option value="Lower">Lower</option></select>
              </div>
              <div class="pg-ctrl-group" style="flex:1;"><label>TextAlign</label>
                <select id="tp-align"><option value="left">Left</option><option value="center">Center</option><option value="right">Right</option></select>
              </div>
            </div>
            <div class="pg-ctrl-row">
              <div class="pg-ctrl-group" style="flex:1;"><label>MaxLength (0 = sınırsız)</label><input id="tp-max" type="number" min="0" max="50" value="0"></div>
              <div class="pg-ctrl-group" style="flex:1;"><label>Cursor</label>
                <select id="tp-cursor"><option value="text">IBeam</option><option value="pointer">Hand</option><option value="crosshair">Cross</option><option value="not-allowed">No</option></select>
              </div>
            </div>
            <div class="pg-ctrl-row">
              <label class="pg-check-label"><input id="tp-pwd" type="checkbox"> PasswordChar = '*'</label>
              <label class="pg-check-label"><input id="tp-multi" type="checkbox"> Multiline</label>
              <label class="pg-check-label"><input id="tp-scroll" type="checkbox"> ScrollBars.Vertical</label>
            </div>
            <div id="tp-warn" style="font-size:0.79rem;color:var(--danger);font-weight:700;min-height:18px;"></div>
          </div>
          <div class="pg-stage">
            <div class="winform-window" style="max-width:360px;">
              <div class="winform-titlebar"><span>Canlı textBox1</span></div>
              <div class="winform-body">
                <div id="tp-box-wrap"></div>
                <div style="display:flex;justify-content:space-between;margin-top:6px;font-size:11px;">
                  <span>TextLength: <strong id="tp-len">0</strong></span>
                  <span id="tp-limit-info">Sınırsız (0)</span>
                </div>
                <hr style="border:none;border-top:1px solid #999;margin:9px 0;">
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
                  <div><div style="font-size:10px;font-weight:700;color:#0284c7;">ReadOnly = true</div><input class="winform-input" style="width:100%;" value="Kopyalanır!" readonly></div>
                  <div><div style="font-size:10px;font-weight:700;color:#dc2626;">Enabled = false</div><input class="winform-input" style="width:100%;" value="Kilitli!" disabled></div>
                </div>
              </div>
            </div>
          </div>
        </div>`
      );

      let currentText = "Merhaba C#!";
      const elWrap = container.querySelector("#tp-box-wrap");
      function renderBox() {
        const isMulti = container.querySelector("#tp-multi").checked;
        const wantScroll = container.querySelector("#tp-scroll").checked;
        const isPwd = container.querySelector("#tp-pwd").checked;
        const maxLen = parseInt(container.querySelector("#tp-max").value, 10) || 0;
        const casing = container.querySelector("#tp-case").value;
        container.querySelector("#tp-warn").textContent = (wantScroll && !isMulti) ? "TUZAK: Multiline=false iken ScrollBars görünmez." : "";

        let tag;
        if (isMulti && !isPwd) {
          tag = document.createElement("textarea"); tag.rows = 3; tag.style.resize = "none";
          tag.style.overflowY = wantScroll ? "scroll" : "hidden";
        } else {
          tag = document.createElement("input"); tag.type = isPwd ? "password" : "text";
        }
        tag.className = "winform-input"; tag.style.width = "100%";
        tag.style.textAlign = container.querySelector("#tp-align").value;
        tag.style.cursor = container.querySelector("#tp-cursor").value;
        if (maxLen > 0) tag.maxLength = maxLen;
        if (casing === "Upper") currentText = currentText.toUpperCase();
        if (casing === "Lower") currentText = currentText.toLowerCase();
        tag.value = currentText;
        tag.addEventListener("input", () => {
          let v = tag.value;
          if (casing === "Upper") v = v.toUpperCase();
          if (casing === "Lower") v = v.toLowerCase();
          if (v !== tag.value) tag.value = v;
          currentText = v;
          container.querySelector("#tp-len").textContent = v.length;
        });
        elWrap.innerHTML = ""; elWrap.appendChild(tag);
        container.querySelector("#tp-len").textContent = currentText.length;
        container.querySelector("#tp-limit-info").textContent = maxLen === 0 ? "Sınırsız (0)" : `Maks ${maxLen}`;
      }
      container.querySelectorAll("input, select").forEach((el) => { el.addEventListener("change", renderBox); el.addEventListener("input", renderBox); });
      renderBox();
    },

    "textbox-methods": function (container) {
      let clipboard = "";
      let history = ["Prestige Education"];
      let disposed = false;

      container.innerHTML = makeShell(
        "TextBox Metotları — Kes, Kopyala, Geri Al & Dispose",
        "İnteraktif Lab",
        `<div class="pg-split">
          <div class="pg-controls">
            <div class="pg-ctrl-row">
              <button type="button" class="pg-action-btn" data-m="append">AppendText(" C#")</button>
              <button type="button" class="pg-action-btn" data-m="selectall">Focus()+SelectAll()</button>
            </div>
            <div class="pg-ctrl-row">
              <button type="button" class="pg-action-btn" data-m="cut">Cut()</button>
              <button type="button" class="pg-action-btn" data-m="copy">Copy()</button>
              <button type="button" class="pg-action-btn" data-m="paste">Paste()</button>
            </div>
            <div class="pg-ctrl-row">
              <button type="button" class="pg-action-btn" data-m="undo">Undo()</button>
              <button type="button" class="pg-action-btn" data-m="clear">Clear()</button>
              <button type="button" class="pg-action-btn" data-m="hide">Hide()</button>
              <button type="button" class="pg-action-btn" data-m="show">Show()</button>
            </div>
            <div class="pg-ctrl-row">
              <button type="button" class="pg-action-btn danger" data-m="dispose">Dispose()</button>
              <button type="button" class="pg-action-btn" data-m="recreate" id="tm-recreate" style="display:none;">Yeniden Oluştur</button>
            </div>
            <div class="pg-log" id="tm-info"></div>
          </div>
          <div class="pg-stage">
            <div class="winform-window" style="max-width:340px;">
              <div class="winform-titlebar"><span>Form1 — textBox1</span></div>
              <div class="winform-body" style="min-height:105px;">
                <input id="tm-tb" class="winform-input" style="width:100%;" value="Prestige Education">
                <div id="tm-note" style="margin-top:9px;font-size:11px;color:#0a246a;min-height:20px;"></div>
              </div>
            </div>
          </div>
        </div>`
      );

      const tb = container.querySelector("#tm-tb");
      const info = container.querySelector("#tm-info");
      const note = container.querySelector("#tm-note");
      const btnRecreate = container.querySelector("#tm-recreate");
      tb.addEventListener("input", () => { history.push(tb.value); updateInfo("Kullanıcı yazdı."); });
      function updateInfo(msg) {
        info.innerHTML = `<strong>Son:</strong> <code>${escHtml(msg)}</code> · <strong>Pano:</strong> <code>${clipboard ? escHtml(clipboard) : "(boş)"}</code> · <strong>CanUndo:</strong> <code>${history.length > 1}</code>`;
      }
      container.querySelectorAll("[data-m]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const m = btn.dataset.m;
          if (m === "recreate") {
            disposed = false; tb.style.display = "block"; tb.style.visibility = "visible"; tb.value = "Prestige Education"; history = [tb.value];
            btnRecreate.style.display = "none"; note.textContent = "Yeniden oluşturuldu."; updateInfo("new TextBox()"); return;
          }
          if (disposed) { note.innerHTML = "<strong style='color:#dc2626;'>Dispose() edilmiş kontrol geri getirilemez.</strong>"; return; }
          if (m === "append") { tb.value += " C#"; history.push(tb.value); note.textContent = "Sonuna eklendi."; updateInfo('textBox1.AppendText(" C#");'); }
          if (m === "selectall") { tb.focus(); tb.select(); note.textContent = "Focus + SelectAll çalıştı."; updateInfo("textBox1.Focus(); textBox1.SelectAll();"); }
          if (m === "copy") { const s = tb.selectionStart, e = tb.selectionEnd; clipboard = s !== e ? tb.value.slice(s, e) : tb.value; note.textContent = "Kopyalandı."; updateInfo("textBox1.Copy();"); }
          if (m === "cut") { const s = tb.selectionStart, e = tb.selectionEnd; if (s !== e) { clipboard = tb.value.slice(s, e); tb.value = tb.value.slice(0, s) + tb.value.slice(e); } else { clipboard = tb.value; tb.value = ""; } history.push(tb.value); updateInfo("textBox1.Cut();"); }
          if (m === "paste") { if (clipboard) { const s = tb.selectionStart; tb.value = tb.value.slice(0, s) + clipboard + tb.value.slice(tb.selectionEnd); history.push(tb.value); } updateInfo("textBox1.Paste();"); }
          if (m === "undo") { if (history.length > 1) { history.pop(); tb.value = history[history.length - 1]; } updateInfo("textBox1.Undo();"); }
          if (m === "clear") { tb.value = ""; history.push(""); updateInfo("textBox1.Clear();"); }
          if (m === "hide") { tb.style.visibility = "hidden"; note.textContent = "Gizlendi (RAM'de)."; updateInfo("textBox1.Hide();"); }
          if (m === "show") { tb.style.visibility = "visible"; note.textContent = "Tekrar gösterildi."; updateInfo("textBox1.Show();"); }
          if (m === "dispose") { disposed = true; tb.style.display = "none"; btnRecreate.style.display = "inline-block"; note.innerHTML = "<strong style='color:#dc2626;'>Kalıcı olarak yok edildi!</strong>"; updateInfo("textBox1.Dispose();"); }
        });
      });
      updateInfo("Hazır.");
    },

    "label-button": function (container) {
      container.innerHTML = makeShell(
        "FlatStyle, &Print Kısayolu ve ToolTip",
        "İnteraktif Lab",
        `<div class="pg-stage">
          <div class="winform-window" style="max-width:420px;">
            <div class="winform-titlebar"><span>Button FlatStyle &amp; ToolTip</span></div>
            <div class="winform-body">
              <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
                <button type="button" class="winform-btn flat lb-demo" data-tip="FlatStyle.Flat">Flat</button>
                <button type="button" class="winform-btn popup lb-demo" data-tip="FlatStyle.Popup">Popup</button>
                <button type="button" class="winform-btn lb-demo" data-tip="FlatStyle.Standard">Standard</button>
                <button type="button" class="winform-btn lb-demo" id="lb-print-btn" data-tip="Alt + P kısayolu"><span id="lb-p">P</span>rint</button>
              </div>
              <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
                <label class="pg-check-label" style="font-size:11px;background:#fff;color:#000;"><input type="checkbox" id="lb-alt"> Alt tuşunu simüle et</label>
                <div id="lb-tooltip" class="winform-tooltip" style="display:none;"></div>
              </div>
              <div id="lb-msg" style="margin-top:8px;font-size:11px;color:#0a246a;min-height:15px;"></div>
            </div>
          </div>
        </div>`
      );
      const tip = container.querySelector("#lb-tooltip");
      container.querySelectorAll(".lb-demo").forEach((b) => {
        b.addEventListener("mouseenter", () => { tip.style.display = "inline-block"; tip.textContent = "ToolTip: " + b.dataset.tip; });
        b.addEventListener("mouseleave", () => { tip.style.display = "none"; });
      });
      container.querySelector("#lb-alt").addEventListener("change", (e) => {
        container.querySelector("#lb-p").style.textDecoration = e.target.checked ? "underline" : "none";
      });
      container.querySelector("#lb-print-btn").addEventListener("click", () => {
        container.querySelector("#lb-msg").textContent = "Printer'a Gönderildi.";
      });
    },

    "choice-controls": function (container) {
      container.innerHTML = makeShell(
        "CheckBox Maaş, GroupBox Fiyat & Panel.Dock",
        "İnteraktif Lab",
        `<div class="pg-tabs">
          <button type="button" class="pg-tab-btn active" data-tab="cert">CheckBox (Maaş)</button>
          <button type="button" class="pg-tab-btn" data-tab="price">GroupBox + Radio</button>
          <button type="button" class="pg-tab-btn" data-tab="dock">Panel.Dock</button>
        </div>
        <div id="cc-cert">
          <div class="pg-stage">
            <div class="winform-window" style="max-width:390px;">
              <div class="winform-titlebar"><span>Sertifika Maaş (+%10 / adet)</span></div>
              <div class="winform-body" style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
                <div><label style="font-size:11px;">Standart Maaş</label><input id="cc-maas" class="winform-input" type="number" value="1000" style="width:100%;margin-bottom:8px;"><label style="font-size:11px;">Zamlı Maaş</label><input id="cc-sonuc" class="winform-input" readonly style="width:100%;font-weight:700;" value="1000"></div>
                <fieldset class="winform-groupbox"><legend>Sertifikalar</legend>
                  <label style="display:block;"><input type="checkbox" class="cc-chk"> MCP</label>
                  <label style="display:block;"><input type="checkbox" class="cc-chk"> MCSE</label>
                  <label style="display:block;"><input type="checkbox" class="cc-chk"> MCDBA</label>
                  <label style="display:block;"><input type="checkbox" class="cc-chk"> MCSD</label>
                </fieldset>
              </div>
              <div id="cc-cert-trace" style="padding:0 12px 10px;font-size:11px;color:#0a246a;"></div>
            </div>
          </div>
        </div>
        <div id="cc-price" style="display:none;">
          <div class="pg-stage">
            <div class="winform-window" style="max-width:440px;">
              <div class="winform-titlebar"><span>Prestige Eğitim Fiyat Hesabı</span></div>
              <div class="winform-body" style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
                <fieldset class="winform-groupbox"><legend>Eğitimin Adı</legend>
                  <label style="display:block;"><input type="radio" name="egitim" value="2000" checked> MCSE (2000$)</label>
                  <label style="display:block;"><input type="radio" name="egitim" value="1500"> MCDBA (1500$)</label>
                  <label style="display:block;"><input type="radio" name="egitim" value="2500"> MCSD (2500$)</label>
                  <label style="display:block;"><input type="radio" name="egitim" value="4000"> FOR.NET (4000$)</label>
                </fieldset>
                <div style="display:flex;flex-direction:column;gap:8px;">
                  <fieldset class="winform-groupbox"><legend>Öğrenci İndirimi</legend><label><input type="checkbox" id="cc-ogr" checked> Evet (-%20)</label></fieldset>
                  <fieldset class="winform-groupbox"><legend>KDV</legend><label style="display:block;"><input type="radio" name="kdv" value="20" checked> %20</label><label style="display:block;"><input type="radio" name="kdv" value="25"> %25</label></fieldset>
                </div>
                <div style="grid-column:1 / -1;display:flex;justify-content:space-between;border-top:1px solid #999;padding-top:8px;">
                  <span>Toplam: <strong id="cc-fiyat" style="color:#0a246a;">2000 $</strong></span>
                  <span id="cc-formula" style="font-size:10px;color:#475569;"></span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div id="cc-dock" style="display:none;">
          <div class="pg-ctrl-row" style="justify-content:center;margin-bottom:10px;">
            <button type="button" class="pg-action-btn dock-b" data-dock="Top">Top</button>
            <button type="button" class="pg-action-btn dock-b" data-dock="Bottom">Bottom</button>
            <button type="button" class="pg-action-btn dock-b" data-dock="Left">Left</button>
            <button type="button" class="pg-action-btn dock-b" data-dock="Right">Right</button>
            <button type="button" class="pg-action-btn dock-b" data-dock="Fill">Fill</button>
            <button type="button" class="pg-action-btn dock-b" data-dock="None">None</button>
          </div>
          <div class="pg-stage"><div class="winform-dock-stage"><div id="dock-panel" class="winform-dock-panel">panel1</div></div><div id="dock-code"></div></div>
        </div>`
      );
      const tabs = container.querySelectorAll(".pg-tab-btn");
      tabs.forEach((btn) => {
        btn.addEventListener("click", () => {
          tabs.forEach((b) => b.classList.remove("active")); btn.classList.add("active");
          container.querySelector("#cc-cert").style.display = btn.dataset.tab === "cert" ? "block" : "none";
          container.querySelector("#cc-price").style.display = btn.dataset.tab === "price" ? "block" : "none";
          container.querySelector("#cc-dock").style.display = btn.dataset.tab === "dock" ? "block" : "none";
        });
      });
      function calcCert() {
        const maas = parseFloat(container.querySelector("#cc-maas").value) || 0;
        let a = 100, c = 0;
        container.querySelectorAll(".cc-chk").forEach((el) => { if (el.checked) { a += 10; c += 1; } });
        const res = (maas * a) / 100;
        container.querySelector("#cc-sonuc").value = res.toFixed(0);
        container.querySelector("#cc-cert-trace").textContent = `${c} ayrı if → katsayı=${a} → ${res.toFixed(0)} $`;
      }
      container.querySelector("#cc-maas").addEventListener("input", calcCert);
      container.querySelectorAll(".cc-chk").forEach((el) => el.addEventListener("change", calcCert));
      calcCert();
      function calcPrice() {
        const base = parseFloat(container.querySelector('input[name="egitim"]:checked').value);
        const kdv = parseFloat(container.querySelector('input[name="kdv"]:checked').value);
        const k = container.querySelector("#cc-ogr").checked ? 80 : 100;
        container.querySelector("#cc-fiyat").textContent = `${((base * (kdv + k)) / 100).toFixed(0)} $`;
        container.querySelector("#cc-formula").textContent = `${base} * (${kdv} + ${k}) / 100`;
      }
      container.querySelectorAll('input[name="egitim"], input[name="kdv"], #cc-ogr').forEach((el) => el.addEventListener("change", calcPrice));
      calcPrice();
      const dp = container.querySelector("#dock-panel");
      function setDock(d) {
        dp.style.cssText = "";
        if (d === "Top") dp.style.cssText = "top:0;left:0;right:0;height:44px;";
        if (d === "Bottom") dp.style.cssText = "bottom:0;left:0;right:0;height:44px;";
        if (d === "Left") dp.style.cssText = "top:0;bottom:0;left:0;width:82px;";
        if (d === "Right") dp.style.cssText = "top:0;bottom:0;right:0;width:82px;";
        if (d === "Fill") dp.style.cssText = "inset:0;";
        if (d === "None") dp.style.cssText = "top:45px;left:85px;width:120px;height:60px;";
        dp.textContent = "panel1 (" + d + ")";
        container.querySelector("#dock-code").innerHTML = `<code>panel1.Dock = DockStyle.${d};</code>`;
      }
      container.querySelectorAll(".dock-b").forEach((b) => b.addEventListener("click", () => setDock(b.dataset.dock)));
      setDock("Bottom");
    },

    "listbox-lab": function (container) {
      let items = ["ANKARA", "ADANA", "İZMİR", "BURSA", "ADANA", "SAMSUN"];
      let checkedSet = new Set([0, 2]);
      let selectedSet = new Set();
      let highlightNew = -1;
      let highlightFound = -1;
      let dragSrc = -1;

      container.innerHTML = makeShell(
        "ListBox & CheckedListBox Tam Laboratuvarı (Sürükle-Bırak Dahil)",
        "Geliştirilmiş Lab",
        `<div class="pg-split">
          <div class="pg-controls">
            <div class="pg-ctrl-row">
              <input id="lb-val" type="text" value="ADANA" style="flex:1;" placeholder="Metin">
              <input id="lb-idx" type="number" min="0" value="0" style="width:64px;" title="İndeks / Başlangıç">
            </div>
            <div class="pg-ctrl-row">
              <button type="button" class="pg-action-btn" id="lb-add">Add()</button>
              <button type="button" class="pg-action-btn" id="lb-insert">Insert(no, yazi)</button>
              <button type="button" class="pg-action-btn" id="lb-remat">RemoveAt(no)</button>
            </div>
            <div class="pg-ctrl-row">
              <button type="button" class="pg-action-btn" id="lb-rem">Remove(yazi)</button>
              <button type="button" class="pg-action-btn danger" id="lb-remall">Hepsini Sil (do-while)</button>
            </div>
            <div class="pg-ctrl-row">
              <button type="button" class="pg-action-btn" id="lb-contains">Contains()</button>
              <button type="button" class="pg-action-btn" id="lb-findexact">FindStringExact</button>
              <button type="button" class="pg-action-btn" id="lb-find">FindString</button>
            </div>
            <div class="pg-ctrl-row">
              <label class="pg-check-label"><input id="lb-sorted" type="checkbox"> Sorted</label>
              <label class="pg-check-label"><input id="lb-multi" type="checkbox"> MultiColumn</label>
              <label class="pg-check-label"><input id="lb-chkmode" type="checkbox"> CheckedListBox</label>
            </div>
            <div class="pg-ctrl-group">
              <label>SelectionMode</label>
              <select id="lb-selmode">
                <option value="One">SelectionMode.One</option>
                <option value="None">SelectionMode.None</option>
                <option value="MultiSimple">SelectionMode.MultiSimple</option>
                <option value="MultiExtended">SelectionMode.MultiExtended (Ctrl/Shift)</option>
              </select>
            </div>
            <div class="pg-log" id="lb-log">Satırları fareyle tutup sürükleyerek yer değiştirebilirsin (MouseDown/MouseUp).</div>
          </div>
          <div class="pg-stage">
            <div class="winform-window" style="max-width:380px;">
              <div class="winform-titlebar"><span id="lb-win-title">listBox1</span><span>Count = <strong id="lb-count">6</strong></span></div>
              <div class="winform-body"><ul id="lb-ul" class="winform-listbox"></ul></div>
            </div>
          </div>
        </div>`
      );

      const ul = container.querySelector("#lb-ul");
      const logEl = container.querySelector("#lb-log");
      const valEl = container.querySelector("#lb-val");
      const idxEl = container.querySelector("#lb-idx");
      const sortedEl = container.querySelector("#lb-sorted");
      const multiEl = container.querySelector("#lb-multi");
      const chkEl = container.querySelector("#lb-chkmode");
      const selModeEl = container.querySelector("#lb-selmode");

      function applySortIfNeeded() {
        if (sortedEl.checked) items.sort((a, b) => a.localeCompare(b, "tr"));
      }

      function render() {
        container.querySelector("#lb-count").textContent = items.length;
        container.querySelector("#lb-win-title").textContent = chkEl.checked ? "checkedListBox1" : "listBox1";
        ul.classList.toggle("multicolumn", multiEl.checked);
        if (!items.length) {
          ul.innerHTML = '<li style="color:#64748b;justify-content:center;padding:30px 0;">(Liste boş)</li>';
          return;
        }
        ul.innerHTML = items.map((item, i) => {
          const classes = [];
          if (selectedSet.has(i)) classes.push("selected");
          if (i === highlightNew) classes.push("highlight-new");
          if (i === highlightFound) classes.push("highlight-found");
          const box = chkEl.checked ? `<input type="checkbox" data-chk="${i}" ${checkedSet.has(i) ? "checked" : ""}>` : "";
          return `<li draggable="true" data-i="${i}" class="${classes.join(" ")}"><span class="lb-idx">[${i}]</span>${box}<span>${escHtml(item)}</span></li>`;
        }).join("");

        ul.querySelectorAll("li").forEach((li) => {
          const i = parseInt(li.dataset.i, 10);
          li.addEventListener("click", (e) => {
            if (e.target.matches("input[type=checkbox]")) {
              if (e.target.checked) checkedSet.add(i); else checkedSet.delete(i);
              return;
            }
            const mode = selModeEl.value;
            if (mode === "None") { selectedSet.clear(); }
            else if (mode === "One") { selectedSet = new Set([i]); }
            else if (mode === "MultiSimple") { if (selectedSet.has(i)) selectedSet.delete(i); else selectedSet.add(i); }
            else if (mode === "MultiExtended") {
              if (e.ctrlKey || e.metaKey) { if (selectedSet.has(i)) selectedSet.delete(i); else selectedSet.add(i); }
              else selectedSet = new Set([i]);
            }
            logEl.innerHTML = `<code>SelectedIndex</code> = <strong>${i}</strong>, <code>Text</code> = "${escHtml(items[i])}"`;
            render();
          });
          li.addEventListener("dragstart", () => { dragSrc = i; });
          li.addEventListener("dragover", (e) => { e.preventDefault(); li.classList.add("drag-over"); });
          li.addEventListener("dragleave", () => li.classList.remove("drag-over"));
          li.addEventListener("drop", (e) => {
            e.preventDefault();
            if (dragSrc >= 0 && dragSrc !== i) {
              const moved = items.splice(dragSrc, 1)[0];
              items.splice(i, 0, moved);
              highlightNew = i; highlightFound = -1;
              logEl.innerHTML = `Sürükle-bırak: <strong>"${escHtml(moved)}"</strong> indeks <strong>${i}</strong> konumuna taşındı.`;
              dragSrc = -1; render();
            }
          });
        });
      }

      container.querySelector("#lb-add").addEventListener("click", () => {
        const v = valEl.value.trim(); if (!v) return;
        items.push(v); applySortIfNeeded();
        highlightNew = items.lastIndexOf(v); highlightFound = -1;
        logEl.innerHTML = `<code>listBox1.Items.Add("${escHtml(v)}");</code>`; render();
      });
      container.querySelector("#lb-insert").addEventListener("click", () => {
        const v = valEl.value.trim(); if (!v) return;
        const idx = Math.max(0, Math.min(items.length, parseInt(idxEl.value, 10) || 0));
        items.splice(idx, 0, v); applySortIfNeeded();
        highlightNew = idx; highlightFound = -1;
        logEl.innerHTML = `<code>listBox1.Items.Insert(${idx}, "${escHtml(v)}");</code> → ${idx + 1}. satır.`; render();
      });
      container.querySelector("#lb-remat").addEventListener("click", () => {
        const idx = parseInt(idxEl.value, 10);
        if (isNaN(idx) || idx < 0 || idx >= items.length) { logEl.innerHTML = "Geçersiz indeks (sınır dışı)."; return; }
        const removed = items.splice(idx, 1)[0]; highlightNew = -1; highlightFound = -1;
        logEl.innerHTML = `<code>listBox1.Items.RemoveAt(${idx});</code> → "${escHtml(removed)}" silindi.`; render();
      });
      container.querySelector("#lb-rem").addEventListener("click", () => {
        const v = valEl.value.trim(); const p = items.indexOf(v);
        if (p >= 0) { items.splice(p, 1); logEl.innerHTML = `<code>Remove("${escHtml(v)}")</code> ilk eşleşeni (indeks ${p}) sildi.`; }
        else logEl.innerHTML = `"${escHtml(v)}" bulunamadı; hata verilmedi.`;
        highlightNew = -1; highlightFound = -1; render();
      });
      container.querySelector("#lb-remall").addEventListener("click", () => {
        const v = valEl.value.trim(); const before = items.length;
        items = items.filter((x) => x !== v);
        logEl.innerHTML = `<code>do-while + Remove("${escHtml(v)}")</code> → <strong>${before - items.length}</strong> satır silindi.`;
        highlightNew = -1; highlightFound = -1; render();
      });
      container.querySelector("#lb-contains").addEventListener("click", () => {
        const v = valEl.value.trim();
        logEl.innerHTML = `<code>Items.Contains("${escHtml(v)}")</code> → <strong>${items.includes(v)}</strong>`;
      });
      container.querySelector("#lb-findexact").addEventListener("click", () => {
        const v = valEl.value.trim().toLowerCase(); const start = Math.max(0, parseInt(idxEl.value, 10) || 0);
        let found = -1;
        for (let i = start; i < items.length; i++) { if (items[i].toLowerCase() === v) { found = i; break; } }
        highlightFound = found; highlightNew = -1;
        logEl.innerHTML = `<code>FindStringExact("${escHtml(valEl.value)}", ${start})</code> → <strong>${found}</strong>`; render();
      });
      container.querySelector("#lb-find").addEventListener("click", () => {
        const v = valEl.value.trim().toLowerCase(); const start = Math.max(0, parseInt(idxEl.value, 10) || 0);
        let found = -1;
        for (let i = start; i < items.length; i++) { if (items[i].toLowerCase().startsWith(v)) { found = i; break; } }
        highlightFound = found; highlightNew = -1;
        logEl.innerHTML = `<code>FindString("${escHtml(valEl.value)}", ${start})</code> → <strong>${found}</strong>`; render();
      });
      [sortedEl, multiEl, chkEl, selModeEl].forEach((el) => el.addEventListener("change", () => { applySortIfNeeded(); render(); }));
      render();
    },

    "combobox-lab": function (container) {
      const items = ["ANKARA", "İSTANBUL", "İZMİR", "BURSA", "ADANA", "SAMSUN", "EDİRNE", "TRABZON", "ANTALYA"];
      let selectedIndex = 0;
      let isOpen = true;

      container.innerHTML = makeShell(
        "Canlı ComboBox Laboratuvarı",
        "Yeni Lab",
        `<div class="pg-split">
          <div class="pg-controls">
            <div class="pg-ctrl-group">
              <label>DropDownStyle</label>
              <select id="cb-style">
                <option value="DropDown">ComboBoxStyle.DropDown (Varsayılan)</option>
                <option value="DropDownList">ComboBoxStyle.DropDownList (Sadece Seçim)</option>
                <option value="Simple">ComboBoxStyle.Simple (Oksuz, Hep Açık)</option>
              </select>
            </div>
            <div class="pg-ctrl-row">
              <div class="pg-ctrl-group" style="flex:1;"><label>MaxDropDownItems: <strong id="cb-max-v">5</strong></label><input id="cb-max" type="range" min="2" max="9" value="5"></div>
              <div class="pg-ctrl-group" style="flex:1;"><label>DropDownWidth: <strong id="cb-w-v">240</strong>px</label><input id="cb-w" type="range" min="180" max="360" value="240"></div>
            </div>
            <div class="pg-ctrl-row">
              <div class="pg-ctrl-group" style="flex:1;"><label>ItemHeight: <strong id="cb-h-v">24</strong>px</label><input id="cb-h" type="range" min="18" max="34" value="24"></div>
              <label class="pg-check-label" style="margin-top:16px;"><input id="cb-rtl" type="checkbox"> RightToLeft.Yes</label>
            </div>
            <div class="pg-ctrl-row">
              <input id="cb-find-txt" type="text" value="İZM" placeholder="FindString ara..." style="flex:1;">
              <button type="button" class="pg-action-btn" id="cb-find-btn">FindString()</button>
            </div>
            <div class="pg-log" id="cb-code"></div>
          </div>
          <div class="pg-stage" style="justify-content:flex-start;min-height:260px;">
            <div class="winform-window" style="max-width:380px;overflow:visible;">
              <div class="winform-titlebar"><span>Form1 — comboBox1</span></div>
              <div class="winform-body" style="min-height:215px;">
                <div id="cb-mount"></div>
                <div id="cb-info" style="margin-top:145px;font-size:11px;color:#0a246a;"></div>
              </div>
            </div>
          </div>
        </div>`
      );

      function render() {
        const style = container.querySelector("#cb-style").value;
        const maxItems = parseInt(container.querySelector("#cb-max").value, 10);
        const ddWidth = parseInt(container.querySelector("#cb-w").value, 10);
        const itemH = parseInt(container.querySelector("#cb-h").value, 10);
        const rtl = container.querySelector("#cb-rtl").checked;

        container.querySelector("#cb-max-v").textContent = maxItems;
        container.querySelector("#cb-w-v").textContent = ddWidth;
        container.querySelector("#cb-h-v").textContent = itemH;

        const showList = style === "Simple" || isOpen;
        const listMaxH = maxItems * itemH;
        const val = selectedIndex >= 0 ? items[selectedIndex] : "";

        container.querySelector("#cb-mount").innerHTML =
          `<div class="wf-combo-wrap ${rtl ? "rtl" : ""}">` +
          `  <div class="wf-combo-bar">` +
          `    <input id="cb-inp" class="wf-combo-input" value="${escHtml(val)}" ${style === "DropDownList" ? "readonly" : ""}>` +
          (style === "Simple" ? "" : `<button type="button" id="cb-arrow" class="wf-combo-arrow">▼</button>`) +
          `  </div>` +
          (showList
            ? `<ul class="wf-combo-list ${style === "Simple" ? "" : "floating"}" style="width:${ddWidth}px;max-height:${listMaxH}px;">` +
              items.map((it, idx) => `<li data-ci="${idx}" class="${idx === selectedIndex ? "selected" : ""}" style="height:${itemH}px;">${escHtml(it)}</li>`).join("") +
              `</ul>`
            : "") +
          `</div>`;

        const arrow = container.querySelector("#cb-arrow");
        if (arrow) arrow.addEventListener("click", () => { isOpen = !isOpen; render(); });
        container.querySelectorAll("[data-ci]").forEach((li) => {
          li.addEventListener("click", () => {
            selectedIndex = parseInt(li.dataset.ci, 10);
            if (style !== "Simple") isOpen = false;
            render();
          });
        });

        container.querySelector("#cb-info").innerHTML = `SelectedIndex: <strong>${selectedIndex}</strong> · SelectedItem: <strong>${selectedIndex >= 0 ? escHtml(items[selectedIndex]) : "null"}</strong>`;
        container.querySelector("#cb-code").innerHTML =
          `<code>comboBox1.DropDownStyle = ComboBoxStyle.${style};</code><br>` +
          `<code>comboBox1.MaxDropDownItems = ${maxItems}; comboBox1.DropDownWidth = ${ddWidth};</code><br>` +
          `<code>comboBox1.RightToLeft = RightToLeft.${rtl ? "Yes" : "No"}; comboBox1.ItemHeight = ${itemH};</code>`;
      }

      container.querySelector("#cb-find-btn").addEventListener("click", () => {
        const q = container.querySelector("#cb-find-txt").value.trim().toLowerCase();
        const idx = items.findIndex((x) => x.toLowerCase().startsWith(q));
        if (idx >= 0) selectedIndex = idx;
        isOpen = true;
        render();
      });

      ["#cb-style", "#cb-max", "#cb-w", "#cb-h", "#cb-rtl"].forEach((sel) => {
        const el = container.querySelector(sel);
        el.addEventListener("input", () => { isOpen = true; render(); });
        el.addEventListener("change", () => { isOpen = true; render(); });
      });
      render();
    },

    "listview-lab": function (container) {
      let columns = ["EĞİTİM ADI", "EĞİTİM KURUMU", "EĞİTMEN ADI", "SÜRE", "TARİH"];
      let rows = [
        { icon: "📘", cols: ["MCSD.NET", "PRESTIGE EDUCATION", "NİHAT DEMİRLİ", "200", "02/02/2003"], checked: true },
        { icon: "🗄️", cols: ["MCDBA", "PRESTIGE EDUCATION", "NİHAT DEMİRLİ", "160", "15/03/2003"], checked: false },
        { icon: "🖥️", cols: ["MCSE", "PRESTIGE EDUCATION", "ZEKİ TAN", "240", "01/05/2003"], checked: false }
      ];
      let selectedRow = 0;

      container.innerHTML = makeShell(
        "ImageList + ListView Simülatörü (View, CheckBoxes & GridLines)",
        "Yeni Lab",
        `<div class="pg-controls" style="margin-bottom:12px;">
          <div class="pg-ctrl-row">
            <label>View:</label>
            <select id="lv-view">
              <option value="Details">View.Details (Rapor Tablosu)</option>
              <option value="LargeIcon">View.LargeIcon (LargeImageList)</option>
              <option value="SmallIcon">View.SmallIcon (SmallImageList)</option>
              <option value="List">View.List (SmallImageList)</option>
            </select>
            <label class="pg-check-label"><input id="lv-chk" type="checkbox" checked> CheckBoxes</label>
            <label class="pg-check-label"><input id="lv-grid" type="checkbox" checked> GridLines</label>
          </div>
          <div class="pg-ctrl-row">
            <input id="lv-ad" type="text" value="C# WINFORMS" placeholder="Eğitim" style="width:120px;">
            <input id="lv-kurum" type="text" value="PRESTIGE" placeholder="Kurum" style="width:110px;">
            <input id="lv-egitmen" type="text" value="OSMAN ÇALIŞ" placeholder="Eğitmen" style="width:115px;">
            <input id="lv-sure" type="text" value="120" placeholder="Süre" style="width:60px;">
            <input id="lv-tarih" type="text" value="10/06/2003" placeholder="Tarih" style="width:92px;">
          </div>
          <div class="pg-ctrl-row">
            <button type="button" class="pg-action-btn" id="lv-add">Items.Add + SubItems.Add</button>
            <button type="button" class="pg-action-btn" id="lv-rem0">Items.RemoveAt(0)</button>
            <button type="button" class="pg-action-btn" id="lv-itemsclear">Items.Clear() (Sütunları Korur)</button>
            <button type="button" class="pg-action-btn danger" id="lv-clear">Clear() (Sütunları da Siler!)</button>
            <button type="button" class="pg-action-btn" id="lv-reset">Örnekleri Geri Yükle</button>
          </div>
        </div>
        <div class="winform-window" style="max-width:100%;">
          <div class="winform-titlebar"><span>Form1 — listView1</span><span id="lv-meta"></span></div>
          <div class="winform-body"><div id="lv-stage" class="wf-listview"></div></div>
        </div>
        <div class="pg-log" id="lv-code"></div>`
      );

      function render() {
        const view = container.querySelector("#lv-view").value;
        const showChk = container.querySelector("#lv-chk").checked;
        const showGrid = container.querySelector("#lv-grid").checked;
        const stage = container.querySelector("#lv-stage");

        container.querySelector("#lv-meta").textContent = `Columns: ${columns.length} · Items: ${rows.length}`;
        if (view === "Details") {
          if (columns.length === 0) {
            stage.innerHTML = '<div style="padding:28px;text-align:center;color:#dc2626;font-weight:700;">listView1.Clear() çağrıldığı için sütun başlıkları da silindi.</div>';
          } else {
            stage.innerHTML =
              `<table class="wf-lv-table ${showGrid ? "gridlines" : ""}"><thead><tr>` +
              columns.map((c) => `<th>${escHtml(c)}</th>`).join("") +
              `</tr></thead><tbody>` +
              rows.map((r, ri) =>
                `<tr data-ri="${ri}" class="${ri === selectedRow ? "selected" : ""}">` +
                r.cols.map((cell, ci) => {
                  const prefix = ci === 0
                    ? (showChk ? `<input type="checkbox" data-lc="${ri}" ${r.checked ? "checked" : ""} style="margin-right:4px;">` : "") + `<span>${r.icon}</span> `
                    : "";
                  return `<td>${prefix}${escHtml(cell)}</td>`;
                }).join("") +
                `</tr>`
              ).join("") +
              `</tbody></table>`;
          }
        } else if (view === "LargeIcon") {
          stage.innerHTML = `<div class="wf-lv-large">` + rows.map((r, ri) =>
            `<div data-ri="${ri}" class="wf-lv-large-item ${ri === selectedRow ? "selected" : ""}"><span class="lv-ico">${r.icon}</span><span>${escHtml(r.cols[0])}</span></div>`
          ).join("") + `</div>`;
        } else {
          stage.innerHTML = `<div class="${view === "SmallIcon" ? "wf-lv-small" : "wf-lv-list"}">` + rows.map((r, ri) =>
            `<div data-ri="${ri}" class="wf-lv-small-item ${ri === selectedRow ? "selected" : ""}">${showChk ? `<input type="checkbox" data-lc="${ri}" ${r.checked ? "checked" : ""}>` : ""}<span>${r.icon}</span><span>${escHtml(r.cols[0])}</span></div>`
          ).join("") + `</div>`;
        }

        stage.querySelectorAll("[data-ri]").forEach((el) => {
          el.addEventListener("click", (e) => {
            if (e.target.matches("[data-lc]")) { rows[parseInt(e.target.dataset.lc, 10)].checked = e.target.checked; return; }
            selectedRow = parseInt(el.dataset.ri, 10); render();
          });
        });

        container.querySelector("#lv-code").innerHTML =
          `<code>listView1.View = View.${view};</code><br>` +
          `<code>listView1.CheckBoxes = ${showChk}; listView1.GridLines = ${showGrid};</code>`;
      }

      container.querySelector("#lv-add").addEventListener("click", () => {
        if (columns.length === 0) {
          columns = ["EĞİTİM ADI", "EĞİTİM KURUMU", "EĞİTMEN ADI", "SÜRE", "TARİH"];
        }
        rows.push({
          icon: "📗",
          checked: false,
          cols: [
            container.querySelector("#lv-ad").value.trim() || "KURS",
            container.querySelector("#lv-kurum").value.trim() || "PRESTIGE",
            container.querySelector("#lv-egitmen").value.trim() || "-",
            container.querySelector("#lv-sure").value.trim() || "0",
            container.querySelector("#lv-tarih").value.trim() || "-"
          ]
        });
        selectedRow = rows.length - 1;
        render();
      });
      container.querySelector("#lv-rem0").addEventListener("click", () => { if (rows.length > 0) rows.shift(); render(); });
      container.querySelector("#lv-itemsclear").addEventListener("click", () => { rows = []; render(); });
      container.querySelector("#lv-clear").addEventListener("click", () => { rows = []; columns = []; render(); });
      container.querySelector("#lv-reset").addEventListener("click", () => {
        columns = ["EĞİTİM ADI", "EĞİTİM KURUMU", "EĞİTMEN ADI", "SÜRE", "TARİH"];
        rows = [
          { icon: "📘", cols: ["MCSD.NET", "PRESTIGE EDUCATION", "NİHAT DEMİRLİ", "200", "02/02/2003"], checked: true },
          { icon: "🗄️", cols: ["MCDBA", "PRESTIGE EDUCATION", "NİHAT DEMİRLİ", "160", "15/03/2003"], checked: false },
          { icon: "🖥️", cols: ["MCSE", "PRESTIGE EDUCATION", "ZEKİ TAN", "240", "01/05/2003"], checked: false }
        ];
        render();
      });
      ["#lv-view", "#lv-chk", "#lv-grid"].forEach((s) => container.querySelector(s).addEventListener("change", render));
      render();
    }
  };
})();
