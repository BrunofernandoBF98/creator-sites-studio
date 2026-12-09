/* ==========================================================================
   PRIME DEMO PRESENTATION BAR — LIVE NICHE + VISUAL IDENTITY + TIER SWITCHER
   Permite ao vendedor demonstrar ao vivo 4 nichos (Esportes, TV, Finanças,
   Turismo) + 4 paletas visuais + 3 Tiers sobre a mesma base escalável.
   ========================================================================== */

(function () {
  function initPrimeControls() {
    const ctx = window.getPrimeContext();
    document.documentElement.setAttribute("data-theme", ctx.theme);
    const currentTier = document.body.dataset.tier || "prime-1";

    const st = document.createElement("style");
    st.textContent = `
      #prime-demo-bar {
        position: fixed; right: 16px; bottom: 16px; z-index: 9500;
        font-family: "Inter", system-ui, sans-serif;
      }
      .pdb-btn {
        display: inline-flex; align-items: center; gap: 8px;
        background: rgba(11, 12, 16, 0.94); color: #F5F6F8;
        border: 1px solid rgba(255,255,255,0.18); backdrop-filter: blur(12px);
        padding: 10px 16px; border-radius: 999px; font-size: 12px; font-weight: 600;
        cursor: pointer; box-shadow: 0 14px 34px rgba(0,0,0,0.42);
      }
      .pdb-dot { width: 9px; height: 9px; border-radius: 50%; background: var(--accent, #F59E0B); }
      .pdb-panel {
        position: absolute; right: 0; bottom: 52px; width: 332px; max-width: calc(100vw - 32px);
        background: rgba(12, 14, 18, 0.97); color: #F5F6F8;
        border: 1px solid rgba(255,255,255,0.16); backdrop-filter: blur(16px);
        border-radius: 18px; padding: 16px; box-shadow: 0 24px 64px rgba(0,0,0,0.58);
        display: none;
      }
      .pdb-panel.open { display: block; }
      .pdb-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }
      .pdb-title { font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; color: #A6AEBC; font-weight: 700; }
      .pdb-close { background: none; border: none; color: #A6AEBC; cursor: pointer; font-size: 15px; padding: 2px 6px; }
      .pdb-sec { margin-bottom: 13px; }
      .pdb-sec:last-child { margin-bottom: 0; }
      .pdb-lbl { display: block; font-size: 11px; color: #8B93A3; margin-bottom: 7px; }
      .pdb-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
      .pdb-opt {
        display: flex; align-items: center; gap: 7px; padding: 8px 10px;
        border-radius: 10px; border: 1px solid rgba(255,255,255,0.12);
        background: rgba(255,255,255,0.04); color: #ECEFF4;
        font-size: 11.5px; font-weight: 600; cursor: pointer; text-align: left;
      }
      .pdb-opt.active { background: #F5F6F8; color: #0B0C0E; border-color: #F5F6F8; }
      .pdb-swatch { width: 11px; height: 11px; border-radius: 50%; flex-shrink: 0; border: 1px solid rgba(255,255,255,0.35); }
      .pdb-tiers { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; }
      .pdb-link {
        padding: 8px 6px; border-radius: 10px; border: 1px solid rgba(255,255,255,0.12);
        background: rgba(255,255,255,0.04); color: #E2E6EE; font-size: 11px; font-weight: 600;
        text-align: center; text-decoration: none;
      }
      .pdb-link.active { background: var(--accent, #F59E0B); color: var(--accent-ink, #0B0C0E); border-color: transparent; }
      .pdb-actions { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
      .pdb-actions-full { grid-column: 1 / -1; }
      .pdb-hub {
        padding: 9px 10px; border-radius: 10px; background: rgba(255,255,255,0.10);
        color: #fff; font-size: 11.5px; font-weight: 600; text-align: center;
        text-decoration: none; border: none; cursor: pointer;
      }
      .pdb-hub:hover { background: rgba(255,255,255,0.18); }
    `;
    document.head.appendChild(st);

    const wrap = document.createElement("aside");
    wrap.id = "prime-demo-bar";
    wrap.className = "no-print";
    wrap.setAttribute("aria-label", "Controles de demonstração Linha Prime");

    const nicheKeys = Object.keys(window.PRIME_NICHES);
    const nichesHtml = nicheKeys
      .map((k) => {
        const n = window.PRIME_NICHES[k];
        return `<button type="button" class="pdb-opt ${k === ctx.nicheKey ? "active" : ""}" data-set-niche="${k}">${n.shortLabel}</button>`;
      })
      .join("");

    const themesHtml = window.PRIME_THEMES
      .map(
        (t) => `<button type="button" class="pdb-opt ${t.id === ctx.theme ? "active" : ""}" data-set-theme="${t.id}"><span class="pdb-swatch" style="background:${t.swatch}"></span><span>${t.label}</span></button>`
      )
      .join("");

    const tierLinks = [
      { id: "prime-1", label: "Tier 1 Start", href: "../tier-1-start/index.html" },
      { id: "prime-2", label: "Tier 2 Pro", href: "../tier-2-pro/index.html" },
      { id: "prime-3", label: "Tier 3 Exec", href: "../tier-3-executive/index.html" }
    ];

    function buildTierHtml(nicheKey, themeKey) {
      return tierLinks
        .map((t) => `<a class="pdb-link ${t.id === currentTier ? "active" : ""}" href="${t.href}?nicho=${nicheKey}&theme=${themeKey}">${t.label}</a>`)
        .join("");
    }

    wrap.innerHTML = `
      <div class="pdb-panel" id="pdb-panel">
        <div class="pdb-head">
          <span class="pdb-title">Linha Prime · Tiers &amp; Nicho</span>
          <button type="button" class="pdb-close" id="pdb-close" aria-label="Fechar painel">✕</button>
        </div>
        <div class="pdb-sec">
          <span class="pdb-lbl">1. Alternar Nível (Tier) deste Layout:</span>
          <div class="pdb-tiers" id="pdb-tiers">${buildTierHtml(ctx.nicheKey, ctx.theme)}</div>
        </div>
        <div class="pdb-sec">
          <span class="pdb-lbl">2. Trocar Nicho no Mesmo Template:</span>
          <div class="pdb-grid">${nichesHtml}</div>
        </div>
        <div class="pdb-sec">
          <span class="pdb-lbl">3. Trocar Identidade Visual ao Vivo:</span>
          <div class="pdb-grid">${themesHtml}</div>
        </div>
        <div class="pdb-sec pdb-actions">
          <button type="button" class="pdb-hub" id="pdb-copy-url">Copiar Link Nicho</button>
          <a class="pdb-hub" href="../../tier-1-essencial/index.html">Ir p/ Beleza ↗</a>
          <a class="pdb-hub pdb-actions-full" href="../../index.html">← Voltar para Vitrine Comercial</a>
        </div>
      </div>
      <button type="button" class="pdb-btn" id="pdb-toggle" aria-expanded="false">
        <span class="pdb-dot"></span>
        <span id="pdb-btn-label">${ctx.niche.shortLabel} · Tiers &amp; ID</span>
      </button>
    `;
    document.body.appendChild(wrap);

    const panel = wrap.querySelector("#pdb-panel");
    const toggle = wrap.querySelector("#pdb-toggle");
    let curNiche = ctx.nicheKey;
    let curTheme = ctx.theme;

    function syncUrlAndState() {
      const url = new URL(window.location.href);
      url.searchParams.set("nicho", curNiche);
      url.searchParams.set("theme", curTheme);
      window.history.replaceState({}, "", url.toString());
      wrap.querySelector("#pdb-tiers").innerHTML = buildTierHtml(curNiche, curTheme);
      wrap.querySelector("#pdb-btn-label").textContent = `${window.PRIME_NICHES[curNiche].shortLabel} · Tiers & ID`;
    }

    toggle.addEventListener("click", () => {
      const open = panel.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    wrap.querySelector("#pdb-close").addEventListener("click", () => {
      panel.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });

    wrap.querySelectorAll("[data-set-niche]").forEach((btn) => {
      btn.addEventListener("click", () => {
        curNiche = btn.dataset.setNiche;
        const nObj = window.PRIME_NICHES[curNiche];
        curTheme = nObj.defaultTheme;
        localStorage.setItem("prime_niche", curNiche);
        localStorage.setItem("prime_theme", curTheme);
        document.documentElement.setAttribute("data-theme", curTheme);

        wrap.querySelectorAll("[data-set-niche]").forEach((b) => b.classList.toggle("active", b.dataset.setNiche === curNiche));
        wrap.querySelectorAll("[data-set-theme]").forEach((b) => b.classList.toggle("active", b.dataset.setTheme === curTheme));
        syncUrlAndState();
        if (typeof window.renderPrimePage === "function") {
          window.renderPrimePage(curNiche);
        }
        window.showPrimeToast(`Nicho ativo: ${nObj.shortLabel}`);
      });
    });

    wrap.querySelectorAll("[data-set-theme]").forEach((btn) => {
      btn.addEventListener("click", () => {
        curTheme = btn.dataset.setTheme;
        localStorage.setItem("prime_theme", curTheme);
        document.documentElement.setAttribute("data-theme", curTheme);
        wrap.querySelectorAll("[data-set-theme]").forEach((b) => b.classList.toggle("active", b.dataset.setTheme === curTheme));
        syncUrlAndState();
        window.showPrimeToast(`Identidade visual: ${btn.textContent.trim()}`);
      });
    });

    wrap.querySelector("#pdb-copy-url").addEventListener("click", () => {
      syncUrlAndState();
      window.copyPrimeText(window.location.href, `Link direto (${window.PRIME_NICHES[curNiche].shortLabel}) copiado!`);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initPrimeControls);
  } else {
    initPrimeControls();
  }
})();
