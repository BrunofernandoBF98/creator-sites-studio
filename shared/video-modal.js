/* ==========================================================================
   INTERACTIVE 9:16 REELS / UGC PREVIEW MODAL
   Simula um player vertical real com barra de progresso, etapas do roteiro
   (Gancho 00-03s / Demo / CTA), KPIs da campanha e CTA direto para WhatsApp.
   Na entrega para um cliente real com MP4 hospedado, o mesmo modal aceita
   uma tag <video src="..." controls playsinline>.
   ========================================================================== */

(function () {
  let modalEl = null;
  let timer = null;
  let progress = 0;
  let playing = false;

  function ensureModal() {
    if (modalEl) return modalEl;

    const style = document.createElement("style");
    style.textContent = `
      .vm-backdrop {
        position: fixed;
        inset: 0;
        background: rgba(12, 10, 12, 0.82);
        backdrop-filter: blur(10px);
        z-index: 9800;
        display: none;
        align-items: center;
        justify-content: center;
        padding: 20px;
      }
      .vm-backdrop.open { display: flex; }
      .vm-dialog {
        width: 100%;
        max-width: 820px;
        max-height: 92vh;
        overflow-y: auto;
        background: var(--surface, #fff);
        color: var(--ink, #1D1416);
        border: 1px solid var(--line, #DCCFC0);
        border-radius: 24px;
        display: grid;
        grid-template-columns: 320px 1fr;
        box-shadow: 0 32px 80px rgba(0, 0, 0, 0.55);
        position: relative;
      }
      .vm-close {
        position: absolute;
        top: 14px;
        right: 14px;
        width: 38px;
        height: 38px;
        border-radius: 50%;
        border: 1px solid var(--line, #DCCFC0);
        background: var(--surface, #fff);
        color: var(--ink, #1D1416);
        cursor: pointer;
        font-size: 16px;
        z-index: 3;
        display: grid;
        place-items: center;
      }
      .vm-stage {
        position: relative;
        aspect-ratio: 9 / 16;
        background: #120F11;
        overflow: hidden;
        border-radius: 23px 0 0 23px;
      }
      .vm-stage img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        transition: transform 8s linear;
        transform: scale(1);
      }
      .vm-stage.playing img {
        transform: scale(1.09);
      }
      .vm-stage::after {
        content: "";
        position: absolute;
        inset: 0;
        background: linear-gradient(180deg, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0) 28%, rgba(0,0,0,0.08) 58%, rgba(0,0,0,0.78) 100%);
        pointer-events: none;
      }
      .vm-top-hud {
        position: absolute;
        top: 12px;
        left: 12px;
        right: 12px;
        z-index: 2;
      }
      .vm-progress-track {
        height: 3px;
        border-radius: 99px;
        background: rgba(255,255,255,0.28);
        overflow: hidden;
        margin-bottom: 10px;
      }
      .vm-progress-fill {
        height: 100%;
        width: 0%;
        background: #FFFFFF;
        transition: width 0.12s linear;
      }
      .vm-top-meta {
        display: flex;
        align-items: center;
        justify-content: space-between;
        color: #fff;
        font-size: 11px;
        font-weight: 600;
        letter-spacing: 0.04em;
      }
      .vm-live-pill {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        background: rgba(0,0,0,0.48);
        padding: 4px 10px;
        border-radius: 999px;
      }
      .vm-bottom-hud {
        position: absolute;
        left: 14px;
        right: 14px;
        bottom: 14px;
        z-index: 2;
        color: #fff;
      }
      .vm-caption-box {
        background: rgba(18, 15, 17, 0.72);
        backdrop-filter: blur(8px);
        border: 1px solid rgba(255,255,255,0.18);
        border-radius: 12px;
        padding: 10px 12px;
        font-size: 12px;
        line-height: 1.45;
        margin-bottom: 10px;
      }
      .vm-caption-box strong {
        display: block;
        color: #F0C6C9;
        font-size: 10.5px;
        text-transform: uppercase;
        letter-spacing: 0.12em;
        margin-bottom: 3px;
      }
      .vm-controls {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
      }
      .vm-play-btn {
        background: #FFFFFF;
        color: #161416;
        border: none;
        border-radius: 999px;
        padding: 7px 14px;
        font-size: 12px;
        font-weight: 700;
        cursor: pointer;
      }
      .vm-info {
        padding: 28px 28px 26px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        gap: 18px;
      }
      .vm-info h3 {
        font-family: var(--font-display);
        font-size: 1.65rem;
        line-height: 1.12;
        margin: 6px 0 8px;
      }
      .vm-kpi-pill {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        background: var(--accent-soft, rgba(142,27,36,0.09));
        color: var(--accent, #8E1B24);
        font-weight: 700;
        font-size: 0.82rem;
        padding: 6px 12px;
        border-radius: 999px;
        margin-top: 4px;
      }
      .vm-script-list {
        display: flex;
        flex-direction: column;
        gap: 10px;
        margin: 14px 0 0;
        padding: 0;
        list-style: none;
      }
      .vm-script-item {
        border: 1px solid var(--line, #DCCFC0);
        border-radius: 12px;
        padding: 10px 12px;
        font-size: 0.86rem;
        transition: border-color 0.2s ease, background-color 0.2s ease;
      }
      .vm-script-item.active {
        border-color: var(--accent, #8E1B24);
        background: var(--accent-soft, rgba(142,27,36,0.08));
      }
      .vm-script-item .st-top {
        display: flex;
        justify-content: space-between;
        font-size: 0.74rem;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.08em;
        color: var(--accent, #8E1B24);
        margin-bottom: 3px;
      }
      .vm-note {
        font-size: 0.76rem;
        color: var(--ink-muted, #5B4D50);
        margin: 0;
      }
      @media (max-width: 760px) {
        .vm-dialog {
          grid-template-columns: 1fr;
          max-width: 420px;
        }
        .vm-stage {
          border-radius: 23px 23px 0 0;
          max-height: 430px;
          aspect-ratio: 4 / 5;
        }
        .vm-info { padding: 20px; }
      }
    `;
    document.head.appendChild(style);

    modalEl = document.createElement("div");
    modalEl.className = "vm-backdrop";
    modalEl.setAttribute("role", "dialog");
    modalEl.setAttribute("aria-modal", "true");
    modalEl.innerHTML = `
      <div class="vm-dialog">
        <button type="button" class="vm-close" aria-label="Fechar prévia">✕</button>
        <div class="vm-stage" id="vm-stage">
          <img id="vm-img" src="" alt="" />
          <div class="vm-top-hud">
            <div class="vm-progress-track"><div class="vm-progress-fill" id="vm-bar"></div></div>
            <div class="vm-top-meta">
              <span class="vm-live-pill" id="vm-handle">@claramotta</span>
              <span id="vm-duration">0:30</span>
            </div>
          </div>
          <div class="vm-bottom-hud">
            <div class="vm-caption-box">
              <strong id="vm-cap-stage">00–03s · Gancho</strong>
              <span id="vm-cap-text"></span>
            </div>
            <div class="vm-controls">
              <button type="button" class="vm-play-btn" id="vm-play-btn">❚❚ Pausar prévia</button>
              <span style="font-size:11px;opacity:.85">Prévia interativa 9:16</span>
            </div>
          </div>
        </div>
        <div class="vm-info">
          <div>
            <p class="eyebrow" id="vm-eyebrow" style="margin-bottom:6px"></p>
            <h3 id="vm-title"></h3>
            <p id="vm-obj" style="margin:0 0 8px;color:var(--ink-muted);font-size:.9rem"></p>
            <div class="vm-kpi-pill" id="vm-kpi"></div>
            <ul class="vm-script-list" id="vm-script-list"></ul>
          </div>
          <div>
            <a id="vm-cta" class="btn btn-accent" style="width:100%;margin-bottom:10px" target="_blank" rel="noopener">
              Quero um vídeo nesse formato ↗
            </a>
            <p class="vm-note">No site entregue ao influenciador, este player reproduz diretamente o arquivo MP4 em alta definição (preload otimizado).</p>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(modalEl);

    modalEl.querySelector(".vm-close").addEventListener("click", closeModal);
    modalEl.addEventListener("click", (e) => {
      if (e.target === modalEl) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modalEl.classList.contains("open")) closeModal();
    });
    modalEl.querySelector("#vm-play-btn").addEventListener("click", () => {
      playing ? pauseSim() : startSim();
    });

    return modalEl;
  }

  let activeVideo = null;

  function updateStageHighlight() {
    if (!activeVideo || !modalEl) return;
    const stages = activeVideo.scriptBreakdown || [];
    const idx = progress < 28 ? 0 : progress < 72 ? 1 : 2;
    const current = stages[Math.min(idx, stages.length - 1)] || stages[0];
    if (current) {
      modalEl.querySelector("#vm-cap-stage").textContent = `${current.time} · ${current.stage}`;
      modalEl.querySelector("#vm-cap-text").textContent = current.text;
    }
    modalEl.querySelectorAll(".vm-script-item").forEach((el, i) => {
      el.classList.toggle("active", i === idx);
    });
  }

  function startSim() {
    playing = true;
    modalEl.querySelector("#vm-stage").classList.add("playing");
    modalEl.querySelector("#vm-play-btn").textContent = "❚❚ Pausar prévia";
    clearInterval(timer);
    timer = setInterval(() => {
      progress = progress >= 100 ? 0 : progress + 1.25;
      modalEl.querySelector("#vm-bar").style.width = `${progress}%`;
      updateStageHighlight();
    }, 100);
  }

  function pauseSim() {
    playing = false;
    clearInterval(timer);
    modalEl.querySelector("#vm-stage").classList.remove("playing");
    modalEl.querySelector("#vm-play-btn").textContent = "▶ Continuar prévia";
  }

  function closeModal() {
    pauseSim();
    if (modalEl) modalEl.classList.remove("open");
    document.body.style.overflow = "";
  }

  window.openVideoPreview = function (videoId) {
    const data = window.CREATOR_DATA;
    const vid = (data.portfolioVideos || []).find((v) => v.id === videoId);
    if (!vid) return;
    activeVideo = vid;
    const el = ensureModal();
    progress = 0;

    el.querySelector("#vm-img").src = vid.image;
    el.querySelector("#vm-img").alt = vid.title;
    el.querySelector("#vm-handle").textContent = `${data.profile.handle} · ${vid.brand}`;
    el.querySelector("#vm-duration").textContent = vid.duration;
    el.querySelector("#vm-eyebrow").textContent = `${vid.categoryLabel} · ${vid.format}`;
    el.querySelector("#vm-title").textContent = vid.title;
    el.querySelector("#vm-obj").textContent = vid.objective;
    el.querySelector("#vm-kpi").textContent = `Resultado: ${vid.kpi}`;

    const list = el.querySelector("#vm-script-list");
    list.innerHTML = (vid.scriptBreakdown || [])
      .map(
        (s, idx) => `
        <li class="vm-script-item ${idx === 0 ? "active" : ""}">
          <div class="st-top"><span>${s.stage}</span><span>${s.time}</span></div>
          <div>${s.text}</div>
        </li>`
      )
      .join("");

    el.querySelector("#vm-cta").href = window.buildWhatsAppUrl(
      `Olá ${data.profile.firstName}! Vi o vídeo "${vid.title}" (${vid.format}) no seu portfólio e gostaria de conversar sobre um projeto nesse formato para a nossa marca.`
    );

    el.classList.add("open");
    document.body.style.overflow = "hidden";
    updateStageHighlight();
    startSim();
  };
})();
