(function () {
  const TARGET_TOTAL = 550;
  const BATCH_SIZE = 12;

  const PILLAR_CATALOG = [
    { id: "climate-carbon", label: "🌍 CLIMATE / CARBON" },
    { id: "water", label: "💧 WATER" },
    { id: "materials-resources", label: "⛏️ MATERIALS / RESOURCES" },
    { id: "energy-earth-systems", label: "☀️ ENERGY / EARTH SYSTEMS" },
    { id: "biodiversity", label: "🐝 BIODIVERSITY" }
  ];

  const LABELS = {
    en: {
      oneNumber: "ONE NUMBER",
      natureMessage: "MESSAGE FROM NATURE",
      secondThought: "OUR SECOND THOUGHT",
      cta: "CTA — CALL TO ACTION",
      source: "Source",
      copy: "Copy",
      copied: "Copied"
    },
    ta: {
      oneNumber: "ஒரு எண்",
      natureMessage: "இயற்கையின் செய்தி",
      secondThought: "நமது மறுசிந்தனை",
      cta: "செயல் அழைப்பு (CTA)",
      source: "ஆதாரம்",
      copy: "நகலெடு",
      copied: "நகலெடுக்கப்பட்டது"
    },
    bi: {
      oneNumber: "ONE NUMBER · ஒரு எண்",
      natureMessage: "MESSAGE FROM NATURE · இயற்கையின் செய்தி",
      secondThought: "OUR SECOND THOUGHT · நமது மறுசிந்தனை",
      cta: "CTA · செயல் அழைப்பு",
      source: "Source",
      copy: "Copy",
      copied: "Copied"
    }
  };

  const dataStore = window.PION_DATA || {};
  let activePillarId = "climate-carbon";
  let activeSubId = "all";
  let activeLang = "en"; // Default compact view: English
  let visibleCount = BATCH_SIZE;

  const pillarBar = document.getElementById("pion-pillar-bar");
  const subBar = document.getElementById("pion-sub-bar");
  const grid = document.getElementById("pion-grid");
  const loadMoreBtn = document.getElementById("pion-load-more");
  const liveCountEl = document.getElementById("pion-live-count");
  const activeSummaryEl = document.getElementById("pion-active-summary");
  const metaStrip = document.querySelector(".pion-meta-strip");

  if (!pillarBar || !grid) return;

  // Inject 3-way Language Switch cleanly without altering index.html
  let langSwitchEl = null;
  if (metaStrip) {
    const sdgNote = metaStrip.querySelector(".pion-sdg-note");
    const rightWrap = document.createElement("div");
    rightWrap.className = "pion-meta-right";

    langSwitchEl = document.createElement("div");
    langSwitchEl.className = "pion-lang-switch";
    langSwitchEl.setAttribute("role", "group");
    langSwitchEl.setAttribute("aria-label", "Card Language");
    langSwitchEl.innerHTML = `
      <button type="button" class="pion-lang-btn is-active" data-lang="en" aria-pressed="true">English</button>
      <button type="button" class="pion-lang-btn" data-lang="ta" aria-pressed="false">தமிழ்</button>
      <button type="button" class="pion-lang-btn" data-lang="bi" aria-pressed="false">EN + தமிழ்</button>
    `;

    rightWrap.appendChild(langSwitchEl);
    if (sdgNote) rightWrap.appendChild(sdgNote);
    metaStrip.appendChild(rightWrap);
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getPillarData(id) {
    return dataStore[id] || { id, subSections: [], cards: [] };
  }

  function getTotalCardsCount() {
    return PILLAR_CATALOG.reduce((sum, p) => sum + getPillarData(p.id).cards.length, 0);
  }

  function getFilteredCards() {
    const pillar = getPillarData(activePillarId);
    if (activeSubId === "all") return pillar.cards;
    return pillar.cards.filter((c) => c.subSection === activeSubId);
  }

  function getSubSectionName(pillar, subId) {
    const match = (pillar.subSections || []).find((s) => s.id === subId);
    return match ? match.name : subId;
  }

  function formatFieldHtml(enText, taText, extraClass) {
    const cls = extraClass ? ` class="${extraClass}"` : "";
    if (activeLang === "en") {
      return `<p${cls}>${escapeHtml(enText)}</p>`;
    }
    if (activeLang === "ta") {
      return `<p${cls}>${escapeHtml(taText || enText)}</p>`;
    }
    // Bilingual mode
    const taHtml = taText ? `<p class="pion-tamil-line">${escapeHtml(taText)}</p>` : "";
    return `<p${cls}>${escapeHtml(enText)}</p>${taHtml}`;
  }

  function formatNumberText(card) {
    if (activeLang === "ta" && card.numberTa) return card.numberTa;
    return card.number;
  }

  function renderPillars() {
    liveCountEl.textContent = getTotalCardsCount();

    pillarBar.innerHTML = PILLAR_CATALOG.map((pillar) => {
      const count = getPillarData(pillar.id).cards.length;
      const activeClass = pillar.id === activePillarId ? "is-active" : "";
      return `
        <button type="button"
                class="pion-pillar-btn ${activeClass}"
                data-pillar="${pillar.id}"
                aria-pressed="${pillar.id === activePillarId}">
          ${escapeHtml(pillar.label)}
          <span class="pion-pillar-count">(${count})</span>
        </button>
      `;
    }).join("");
  }

  function renderSubSections() {
    const pillar = getPillarData(activePillarId);
    const subs = pillar.subSections || [];

    if (!subs.length) {
      subBar.innerHTML = "";
      subBar.style.display = "none";
      return;
    }

    subBar.style.display = "flex";
    const allCount = pillar.cards.length;
    const buttons = [
      `<button type="button" class="pion-sub-btn ${activeSubId === "all" ? "is-active" : ""}" data-sub="all">
        All Sub-sections (${allCount})
      </button>`
    ];

    subs.forEach((sub) => {
      const count = pillar.cards.filter((c) => c.subSection === sub.id).length;
      const activeClass = sub.id === activeSubId ? "is-active" : "";
      buttons.push(`
        <button type="button" class="pion-sub-btn ${activeClass}" data-sub="${sub.id}">
          ${escapeHtml(sub.name)} (${count})
        </button>
      `);
    });

    subBar.innerHTML = buttons.join("");
  }

  function renderCards() {
    const pillarMeta = PILLAR_CATALOG.find((p) => p.id === activePillarId);
    const pillar = getPillarData(activePillarId);
    const filtered = getFilteredCards();
    const slice = filtered.slice(0, visibleCount);
    const L = LABELS[activeLang];

    activeSummaryEl.textContent =
      `Showing ${slice.length} of ${filtered.length} verified signals in ${pillarMeta.label}`;

    if (!filtered.length) {
      grid.innerHTML = `
        <div class="pion-empty">
          <h3>${escapeHtml(pillarMeta.label)} — Library in Preparation</h3>
          <p>Verified numbers for this section are currently being researched and authenticated toward the ${TARGET_TOTAL}-number target.</p>
        </div>
      `;
      loadMoreBtn.hidden = true;
      return;
    }

    const langClass = activeLang === "ta" ? "is-ta-only" : "";

    grid.innerHTML = slice.map((card) => {
      const laneName = getSubSectionName(pillar, card.subSection);
      const alignHtml = (card.paa || card.sdg)
        ? `
          <div class="pion-align-row">
            ${card.paa ? `<span class="pion-badge-paa">UNESCO ${escapeHtml(card.paa)}</span>` : ""}
            ${card.sdg ? `<span class="pion-badge-sdg">UN ${escapeHtml(card.sdg)}</span>` : ""}
          </div>
        `
        : "";

      const ctaHtml = (card.cta || card.ctaTa)
        ? `
          <div class="pion-cta-box">
            <span class="pion-block-label">${L.cta}</span>
            ${formatFieldHtml(card.cta, card.ctaTa)}
          </div>
        `
        : "";

      return `
        <article class="pion-card ${langClass}" data-card-id="${escapeHtml(card.id)}">
          <div>
            <div class="pion-card-top">
              <span class="pion-card-lane">${escapeHtml(laneName)} · ${escapeHtml(card.id)}</span>
            </div>

            ${alignHtml}

            <div class="pion-stat-block">
              <span class="pion-block-label">${L.oneNumber}</span>
              <div class="pion-number">${escapeHtml(formatNumberText(card))}</div>
              ${formatFieldHtml(card.fact, card.factTa, "pion-fact")}
            </div>

            <div class="pion-block">
              <span class="pion-block-label">${L.natureMessage}</span>
              ${formatFieldHtml(card.natureMessage, card.natureMessageTa)}
            </div>

            <div class="pion-block pion-second-thought">
              <span class="pion-block-label">${L.secondThought}</span>
              ${formatFieldHtml(card.secondThought, card.secondThoughtTa)}
            </div>

            ${ctaHtml}
          </div>

          <footer class="pion-card-footer">
            <span class="pion-source">${L.source}: ${escapeHtml(card.source)}${card.year ? ` (${escapeHtml(card.year)})` : ""}</span>
            <button type="button" class="pion-copy-btn" data-copy-id="${escapeHtml(card.id)}">${L.copy}</button>
          </footer>
        </article>
      `;
    }).join("");

    loadMoreBtn.hidden = visibleCount >= filtered.length;
  }

  function formatCopyPair(enText, taText) {
    if (activeLang === "en") return enText;
    if (activeLang === "ta") return taText || enText;
    return taText ? `${enText}\n${taText}` : enText;
  }

  function copyCardText(cardId, btn) {
    const pillar = getPillarData(activePillarId);
    const card = pillar.cards.find((c) => c.id === cardId);
    if (!card) return;

    const L = LABELS[activeLang];
    const lines = [
      `PLANET IN ONE NUMBER (${card.id})`,
      `${L.oneNumber}: ${formatNumberText(card)}`,
      formatCopyPair(card.fact, card.factTa),
      "",
      `${L.natureMessage}: ${formatCopyPair(card.natureMessage, card.natureMessageTa)}`,
      `${L.secondThought}: ${formatCopyPair(card.secondThought, card.secondThoughtTa)}`
    ];
    if (card.cta || card.ctaTa) {
      lines.push(`${L.cta}: ${formatCopyPair(card.cta, card.ctaTa)}`);
    }
    if (card.paa || card.sdg) {
      const tags = [card.paa ? `UNESCO ${card.paa}` : "", card.sdg ? `UN ${card.sdg}` : ""].filter(Boolean);
      lines.push(`ALIGNMENT: ${tags.join(" | ")}`);
    }
    lines.push(`${L.source}: ${card.source}${card.year ? ` (${card.year})` : ""}`);
    lines.push(`— The Nature Learning Hub`);

    navigator.clipboard.writeText(lines.join("\n")).then(() => {
      btn.textContent = L.copied;
      setTimeout(() => { btn.textContent = L.copy; }, 1600);
    });
  }

  // Event Listeners
  if (langSwitchEl) {
    langSwitchEl.addEventListener("click", (e) => {
      const btn = e.target.closest(".pion-lang-btn");
      if (!btn) return;
      activeLang = btn.dataset.lang;
      langSwitchEl.querySelectorAll(".pion-lang-btn").forEach((b) => {
        const active = b.dataset.lang === activeLang;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      renderCards();
    });
  }

  pillarBar.addEventListener("click", (e) => {
    const btn = e.target.closest(".pion-pillar-btn");
    if (!btn) return;
    activePillarId = btn.dataset.pillar;
    activeSubId = "all";
    visibleCount = BATCH_SIZE;
    renderPillars();
    renderSubSections();
    renderCards();
  });

  subBar.addEventListener("click", (e) => {
    const btn = e.target.closest(".pion-sub-btn");
    if (!btn) return;
    activeSubId = btn.dataset.sub;
    visibleCount = BATCH_SIZE;
    renderSubSections();
    renderCards();
  });

  grid.addEventListener("click", (e) => {
    const btn = e.target.closest(".pion-copy-btn");
    if (!btn) return;
    copyCardText(btn.dataset.copyId, btn);
  });

  loadMoreBtn.addEventListener("click", () => {
    visibleCount += BATCH_SIZE;
    renderCards();
  });

  renderPillars();
  renderSubSections();
  renderCards();
})();