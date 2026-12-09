/* ==========================================================================
   SALES PRESENTATION DEMO TOOLBAR
   Permite trocar ao vivo entre as 4 Identidades Visuais e navegar entre os
   4 Tiers durante uma apresentação comercial (com botão para ocultar).
   ========================================================================== */

(function () {
  function initDemoToolbar() {
    const currentTier = document.body.dataset.tier || "";
    const urlParams = new URLSearchParams(window.location.search);
    const savedTheme = urlParams.get("theme") || localStorage.getItem("expert_site_theme") || "editorial";
    document.documentElement.setAttribute("data-theme", savedTheme);

    // Na Vitrine Comercial (página inicial), não exibir o botão flutuante de Tiers
    if (currentTier === "hub") return;

    // Inject scoped styles for toolbar
    const style = document.createElement("style");
    style.textContent = `
      #demo-presentation-bar {
        position: fixed;
        right: 16px;
        bottom: 16px;
        z-index: 9500;
        font-family: "Plus Jakarta Sans", system-ui, sans-serif;
      }
      .dpb-toggle {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        background: rgba(20, 18, 20, 0.92);
        color: #F6F0E8;
        border: 1px solid rgba(255, 255, 255, 0.16);
        backdrop-filter: blur(12px);
        padding: 10px 16px;
        border-radius: 999px;
        font-size: 12px;
        font-weight: 600;
        cursor: pointer;
        box-shadow: 0 14px 32px rgba(0, 0, 0, 0.34);
      }
      .dpb-dot {
        width: 9px;
        height: 9px;
        border-radius: 50%;
        background: var(--accent, #8E1B24);
        box-shadow: 0 0 0 3px rgba(255,255,255,0.16);
      }
      .dpb-panel {
        position: absolute;
        right: 0;
        bottom: 50px;
        width: 310px;
        max-width: calc(100vw - 32px);
        background: rgba(18, 17, 20, 0.96);
        color: #F6F0E8;
        border: 1px solid rgba(255, 255, 255, 0.15);
        backdrop-filter: blur(16px);
        border-radius: 18px;
        padding: 16px;
        box-shadow: 0 24px 60px rgba(0, 0, 0, 0.48);
        display: none;
      }
      .dpb-panel.open {
        display: block;
      }
      .dpb-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 12px;
      }
      .dpb-title {
        font-size: 11px;
        letter-spacing: 0.14em;
        text-transform: uppercase;
        color: #C8BEB5;
        font-weight: 700;
      }
      .dpb-close {
        background: transparent;
        border: none;
        color: #C8BEB5;
        cursor: pointer;
        font-size: 16px;
        padding: 2px 6px;
      }
      .dpb-sec {
        margin-bottom: 14px;
      }
      .dpb-sec:last-child {
        margin-bottom: 0;
      }
      .dpb-label {
        font-size: 11px;
        color: #9F968E;
        margin-bottom: 8px;
        display: block;
      }
      .dpb-themes {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 6px;
      }
      .dpb-theme-btn {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 8px 10px;
        border-radius: 10px;
        border: 1px solid rgba(255,255,255,0.12);
        background: rgba(255,255,255,0.04);
        color: #F6F0E8;
        font-size: 11.5px;
        font-weight: 600;
        cursor: pointer;
        text-align: left;
      }
      .dpb-theme-btn.active {
        border-color: #FFFFFF;
        background: rgba(255,255,255,0.14);
      }
      .dpb-swatch {
        width: 12px;
        height: 12px;
        border-radius: 50%;
        flex-shrink: 0;
        border: 1px solid rgba(255,255,255,0.4);
      }
      .dpb-tiers {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 6px;
      }
      .dpb-tier-link {
        padding: 8px 10px;
        border-radius: 10px;
        border: 1px solid rgba(255,255,255,0.12);
        background: rgba(255,255,255,0.04);
        color: #E7DFD7;
        font-size: 11.5px;
        font-weight: 600;
        text-decoration: none;
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
      .dpb-tier-link.active {
        background: #F6F0E8;
        color: #161416;
        border-color: #F6F0E8;
      }
      .dpb-hub {
        display: block;
        width: 100%;
        text-align: center;
        padding: 9px 10px;
        border-radius: 10px;
        background: rgba(255,255,255,0.09);
        color: #FFFFFF;
        font-size: 11.5px;
        font-weight: 600;
        text-decoration: none;
      }
      .dpb-hub:hover {
        background: rgba(255,255,255,0.16);
      }
      .dpb-foot-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 6px;
      }
      @media print {
        #demo-presentation-bar { display: none !important; }
      }
    `;
    document.head.appendChild(style);

    const wrap = document.createElement("aside");
    wrap.id = "demo-presentation-bar";
    wrap.className = "no-print";
    wrap.setAttribute("aria-label", "Controles de apresentação comercial");

    const themesHtml = (window.CREATOR_THEMES || [])
      .map(
        (t) => `
          <button type="button" class="dpb-theme-btn ${t.id === savedTheme ? "active" : ""}" data-set-theme="${t.id}">
            <span class="dpb-swatch" style="background:${t.swatch}"></span>
            <span>${t.label}</span>
          </button>`
      )
      .join("");

    const prefix = currentTier === "hub" ? "./" : "../";
    const tiers = [
      { id: "tier-1", label: "Tier 1 · Essencial", href: `${prefix}tier-1-essencial/index.html` },
      { id: "tier-2", label: "Tier 2 · Profissional", href: `${prefix}tier-2-profissional/index.html` },
      { id: "tier-3", label: "Tier 3 · Authority", href: `${prefix}tier-3-authority/index.html` },
      { id: "tier-4", label: "Tier 4 · Signature", href: `${prefix}tier-4-signature/index.html` }
    ];

    const tiersHtml = tiers
      .map(
        (t) =>
          `<a class="dpb-tier-link ${t.id === currentTier ? "active" : ""}" href="${t.href}?theme=${savedTheme}">${t.label}</a>`
      )
      .join("");

    wrap.innerHTML = `
      <div class="dpb-panel" id="dpb-panel">
        <div class="dpb-head">
          <span class="dpb-title">Linha Beleza &amp; UGC · Tiers</span>
          <button type="button" class="dpb-close" id="dpb-close" aria-label="Fechar painel">✕</button>
        </div>
        <div class="dpb-sec">
          <span class="dpb-label">1. Alternar Nível (Tier) deste Layout:</span>
          <div class="dpb-tiers">${tiersHtml}</div>
        </div>
        <div class="dpb-sec">
          <span class="dpb-label">2. Testar Identidade Visual ao vivo:</span>
          <div class="dpb-themes">${themesHtml}</div>
        </div>
        <div class="dpb-sec dpb-foot-grid">
          <a class="dpb-hub" data-static-link="true" href="../prime/tier-1-start/index.html?nicho=esportes">Ir p/ Linha Prime ↗</a>
          <a class="dpb-hub" href="../index.html?theme=${savedTheme}">← Vitrine Geral</a>
        </div>
      </div>
      <button type="button" class="dpb-toggle" id="dpb-toggle" aria-expanded="false">
        <span class="dpb-dot"></span>
        <span>Tiers &amp; ID Visual (Beleza)</span>
      </button>
    `;

    document.body.appendChild(wrap);

    const panel = wrap.querySelector("#dpb-panel");
    const toggle = wrap.querySelector("#dpb-toggle");
    const closeBtn = wrap.querySelector("#dpb-close");

    function setOpen(state) {
      panel.classList.toggle("open", state);
      toggle.setAttribute("aria-expanded", String(state));
    }

    toggle.addEventListener("click", () => setOpen(!panel.classList.contains("open")));
    closeBtn.addEventListener("click", () => setOpen(false));

    wrap.querySelectorAll("[data-set-theme]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const theme = btn.getAttribute("data-set-theme");
        document.documentElement.setAttribute("data-theme", theme);
        localStorage.setItem("expert_site_theme", theme);
        wrap.querySelectorAll("[data-set-theme]").forEach((b) =>
          b.classList.toggle("active", b.getAttribute("data-set-theme") === theme)
        );
        // Update internal Beleza links to carry selected theme (preserve Prime static link)
        wrap.querySelectorAll("a[href]:not([data-static-link])").forEach((a) => {
          const base = a.getAttribute("href").split("?")[0];
          a.setAttribute("href", `${base}?theme=${theme}`);
        });
        window.showCopyToast && window.showCopyToast(`Identidade visual: ${btn.textContent.trim()}`);
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initDemoToolbar);
  } else {
    initDemoToolbar();
  }
})();
