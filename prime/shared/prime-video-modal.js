/* ==========================================================================
   PRIME HYBRID MEDIA MODAL (SUPPORTS 16:9 BROADCAST + 9:16 REELS/SHORTS)
   ========================================================================== */

(function () {
  let modal = null;
  let timer = null;
  let pct = 0;
  let playing = false;
  let activeWork = null;

  function ensureModal() {
    if (modal) return modal;

    const st = document.createElement("style");
    st.textContent = `
      .pm-bg {
        position: fixed; inset: 0; z-index: 9850;
        background: rgba(6, 8, 12, 0.84); backdrop-filter: blur(12px);
        display: none; align-items: center; justify-content: center; padding: 18px;
      }
      .pm-bg.open { display: flex; }
      .pm-box {
        width: 100%; max-width: 900px; max-height: 92vh; overflow-y: auto;
        background: var(--surface); color: var(--ink);
        border: 1px solid var(--line-strong); border-radius: 22px;
        display: grid; grid-template-columns: 1.12fr 0.88fr;
        box-shadow: 0 32px 84px rgba(0,0,0,0.62); position: relative;
      }
      .pm-box.vertical { max-width: 820px; grid-template-columns: 310px 1fr; }
      .pm-close {
        position: absolute; top: 14px; right: 14px; z-index: 5;
        width: 38px; height: 38px; border-radius: 50%;
        border: 1px solid var(--line-strong); background: var(--surface); color: var(--ink);
        cursor: pointer; display: grid; place-items: center; font-size: 15px;
      }
      .pm-stage {
        position: relative; background: #07080B; overflow: hidden;
        min-height: 360px; display: flex; flex-direction: column; justify-content: space-between;
      }
      .pm-stage img {
        position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover;
        transition: transform 8s linear; transform: scale(1);
      }
      .pm-stage.playing img { transform: scale(1.08); }
      .pm-stage::after {
        content: ""; position: absolute; inset: 0;
        background: linear-gradient(180deg, rgba(0,0,0,0.52) 0%, rgba(0,0,0,0.06) 35%, rgba(0,0,0,0.12) 60%, rgba(0,0,0,0.82) 100%);
        pointer-events: none;
      }
      .pm-hud-top, .pm-hud-bot { position: relative; z-index: 2; padding: 14px; color: #fff; }
      .pm-bar { height: 3px; border-radius: 99px; background: rgba(255,255,255,0.28); overflow: hidden; margin-bottom: 10px; }
      .pm-fill { height: 100%; width: 0%; background: var(--accent, #F59E0B); transition: width 0.12s linear; }
      .pm-meta { display: flex; justify-content: space-between; align-items: center; font-size: 11px; font-weight: 600; }
      .pm-pill { background: rgba(0,0,0,0.56); padding: 4px 10px; border-radius: 999px; border: 1px solid rgba(255,255,255,0.18); }
      .pm-cap {
        background: rgba(10,12,16,0.78); backdrop-filter: blur(8px);
        border: 1px solid rgba(255,255,255,0.16); border-radius: 12px;
        padding: 10px 12px; font-size: 12px; line-height: 1.45; margin-bottom: 10px;
      }
      .pm-cap strong { display: block; color: var(--accent, #F59E0B); font-size: 10.5px; text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 2px; }
      .pm-ctrl { display: flex; justify-content: space-between; align-items: center; gap: 10px; font-size: 11px; }
      .pm-play { background: #fff; color: #0B0C0E; border: none; border-radius: 999px; padding: 7px 14px; font-size: 12px; font-weight: 700; cursor: pointer; }
      .pm-info { padding: 28px 26px; display: flex; flex-direction: column; justify-content: space-between; gap: 18px; }
      .pm-info h3 { font-family: var(--font-display); font-size: 1.45rem; line-height: 1.15; margin: 6px 0 8px; }
      .pm-kpi { display: inline-flex; padding: 5px 12px; border-radius: 999px; background: var(--accent-soft); color: var(--accent); font-size: 0.8rem; font-weight: 700; }
      .pm-list { list-style: none; padding: 0; margin: 14px 0 0; display: grid; gap: 9px; }
      .pm-item { border: 1px solid var(--line); border-radius: 12px; padding: 10px 12px; font-size: 0.84rem; transition: border-color 0.2s, background-color 0.2s; }
      .pm-item.active { border-color: var(--accent); background: var(--accent-soft); }
      .pm-item .top { display: flex; justify-content: space-between; font-size: 0.72rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: var(--accent); margin-bottom: 3px; }
      @media (max-width: 780px) {
        .pm-box, .pm-box.vertical { grid-template-columns: 1fr; max-width: 440px; }
        .pm-stage { min-height: 290px; }
        .pm-info { padding: 20px; }
      }
    `;
    document.head.appendChild(st);

    modal = document.createElement("div");
    modal.className = "pm-bg";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.innerHTML = `
      <div class="pm-box" id="pm-box">
        <button type="button" class="pm-close" aria-label="Fechar prévia">✕</button>
        <div class="pm-stage" id="pm-stage">
          <img id="pm-img" src="" alt="" />
          <div class="pm-hud-top">
            <div class="pm-bar"><div class="pm-fill" id="pm-fill"></div></div>
            <div class="pm-meta">
              <span class="pm-pill" id="pm-badge"></span>
              <span class="pm-pill mono" id="pm-dur"></span>
            </div>
          </div>
          <div class="pm-hud-bot">
            <div class="pm-cap">
              <strong id="pm-st-title"></strong>
              <span id="pm-st-text"></span>
            </div>
            <div class="pm-ctrl">
              <button type="button" class="pm-play" id="pm-play">❚❚ Pausar prévia</button>
              <span id="pm-aspect-label">Prévia Broadcast 16:9</span>
            </div>
          </div>
        </div>
        <div class="pm-info">
          <div>
            <p class="kicker" id="pm-kicker" style="margin-bottom:6px"></p>
            <h3 id="pm-title"></h3>
            <p id="pm-obj" style="margin:0 0 10px;color:var(--ink-muted);font-size:.88rem"></p>
            <div class="pm-kpi" id="pm-kpi"></div>
            <ul class="pm-list" id="pm-list"></ul>
          </div>
          <div>
            <a id="pm-cta" class="btn btn-accent" style="width:100%;margin-bottom:8px" target="_blank" rel="noopener">Solicitar formato semelhante ↗</a>
            <p style="margin:0;font-size:.75rem;color:var(--ink-muted)">Na entrega real do cliente, este player incorpora diretamente YouTube, Vimeo ou MP4 em 4K.</p>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    modal.querySelector(".pm-close").addEventListener("click", close);
    modal.addEventListener("click", (e) => { if (e.target === modal) close(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && modal.classList.contains("open")) close(); });
    modal.querySelector("#pm-play").addEventListener("click", () => (playing ? pause() : play()));
    return modal;
  }

  function syncStage() {
    if (!activeWork || !modal) return;
    const steps = activeWork.breakdown || [];
    const idx = pct < 30 ? 0 : pct < 70 ? 1 : 2;
    const cur = steps[Math.min(idx, steps.length - 1)] || steps[0];
    if (cur) {
      modal.querySelector("#pm-st-title").textContent = `${cur.time} · ${cur.stage}`;
      modal.querySelector("#pm-st-text").textContent = cur.text;
    }
    modal.querySelectorAll(".pm-item").forEach((el, i) => el.classList.toggle("active", i === idx));
  }

  function play() {
    playing = true;
    modal.querySelector("#pm-stage").classList.add("playing");
    modal.querySelector("#pm-play").textContent = "❚❚ Pausar prévia";
    clearInterval(timer);
    timer = setInterval(() => {
      pct = pct >= 100 ? 0 : pct + 1.25;
      modal.querySelector("#pm-fill").style.width = `${pct}%`;
      syncStage();
    }, 100);
  }

  function pause() {
    playing = false;
    clearInterval(timer);
    modal.querySelector("#pm-stage").classList.remove("playing");
    modal.querySelector("#pm-play").textContent = "▶ Continuar prévia";
  }

  function close() {
    pause();
    if (modal) modal.classList.remove("open");
    document.body.style.overflow = "";
  }

  window.openPrimeMedia = function (workObj) {
    if (!workObj) return;
    activeWork = workObj;
    const el = ensureModal();
    pct = 0;

    const isVert = workObj.aspect === "9:16";
    el.querySelector("#pm-box").classList.toggle("vertical", isVert);
    el.querySelector("#pm-img").src = workObj.image;
    el.querySelector("#pm-img").alt = workObj.title;
    el.querySelector("#pm-badge").textContent = `${window.PRIME_SHARED.handle} · ${workObj.brand}`;
    el.querySelector("#pm-dur").textContent = workObj.duration;
    el.querySelector("#pm-aspect-label").textContent = isVert ? "Prévia Vertical 9:16" : "Prévia Broadcast 16:9";
    el.querySelector("#pm-kicker").textContent = `${workObj.catLabel} · ${workObj.aspect}`;
    el.querySelector("#pm-title").textContent = workObj.title;
    el.querySelector("#pm-obj").textContent = workObj.objective;
    el.querySelector("#pm-kpi").textContent = `Resultado: ${workObj.kpi}`;

    el.querySelector("#pm-list").innerHTML = (workObj.breakdown || [])
      .map((s, i) => `<li class="pm-item ${i === 0 ? "active" : ""}"><div class="top"><span>${s.stage}</span><span class="mono">${s.time}</span></div><div>${s.text}</div></li>`)
      .join("");

    el.querySelector("#pm-cta").href = window.buildPrimeWhatsApp(
      `Olá ${window.PRIME_SHARED.firstName}! Vi o projeto "${workObj.title}" (${workObj.catLabel}) no seu site e gostaria de conversar sobre uma entrega parecida para a nossa marca.`
    );

    el.classList.add("open");
    document.body.style.overflow = "hidden";
    syncStage();
    play();
  };
})();
