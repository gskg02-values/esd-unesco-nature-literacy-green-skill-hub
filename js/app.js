/* === PURPOSE: Automated DOM Renderer & On-Demand Pathway Controller ===
   Loads js/pathways/pathway01.js ... pathway08.js only when clicked, keeping initial load feather-light. */

document.addEventListener("DOMContentLoaded", () => {

  // Global registry populated on-demand by js/pathways/pathwayXX.js files
  window.PATHWAY_DATA = window.PATHWAY_DATA || {};
  const pathwayLoadPromises = {};

  const compassDialog = document.getElementById("compass-dialog");
  const folioDialog = document.getElementById("folio-dialog");
  const folioBody = document.getElementById("folio-body");
  const folioTabs = document.querySelectorAll(".folio-tab");

  // === PURPOSE: On-Demand Dynamic Loader for js/pathways/pathwayXX.js ===
  // Works both locally (file://) and live (GitHub Pages) without a server.
  function loadPathwayFile(pathwayId) {
    if (Array.isArray(window.PATHWAY_DATA[pathwayId])) {
      return Promise.resolve(window.PATHWAY_DATA[pathwayId]);
    }
    if (pathwayLoadPromises[pathwayId]) {
      return pathwayLoadPromises[pathwayId];
    }

    pathwayLoadPromises[pathwayId] = new Promise(resolve => {
      const script = document.createElement("script");
      script.src = `js/pathways/pathway${pathwayId}.js`;
      script.async = true;

      script.onload = () => {
        if (!Array.isArray(window.PATHWAY_DATA[pathwayId])) {
          window.PATHWAY_DATA[pathwayId] = [];
        }
        resolve(window.PATHWAY_DATA[pathwayId]);
      };

      // Graceful fallback if pathwayXX.js hasn't been created in js/pathways/ yet
      script.onerror = () => {
        window.PATHWAY_DATA[pathwayId] = [];
        resolve([]);
      };

      document.head.appendChild(script);
    });

    return pathwayLoadPromises[pathwayId];
  }

  // === PURPOSE: 00A. Render Top Manifesto Boxes + Full-Width Root Banner (Above The Interview) ===
  const mf = HUB_DATA.manifesto;
  const rb = mf.rootBanner;
  document.getElementById("manifesto-mount").innerHTML = `
    <article class="manifesto-card manifesto-primary glow-box">
      <p class="manifesto-lead">${mf.statementBox.body}</p>
      <hr class="manifesto-rule">
      <p class="manifesto-tagline">${mf.statementBox.tagline}</p>
    </article>

    <article class="manifesto-card manifesto-pillars glow-box">
      ${mf.pillarsBox.map(item => `
        <div class="pillar-row">
          <span class="pillar-kicker">${item.label}</span>
          <strong class="pillar-statement tone-${item.tone}">${item.statement}</strong>
        </div>
      `).join("")}
    </article>

    <article class="manifesto-card manifesto-root-banner glow-box">
      <div class="root-stack">
        <p class="root-line root-white">${rb.line1}</p>
        <p class="root-line root-mint">${rb.line2}</p>
        <p class="root-line root-white">${rb.line3}</p>
      </div>
      <hr class="root-divider">
      <p class="root-subline">${rb.subline}</p>
      <p class="root-closing">${rb.closing}</p>
    </article>
  `;

  // === PURPOSE: 01A. Render The Green Thinking Framework (Above 8×6 Matrix) ===
  const fw = HUB_DATA.framework;
  document.getElementById("framework-mount").innerHTML = `
    <div class="framework-intro">
      <h2 class="section-heading" style="margin-bottom:0.35rem;">${fw.heading}</h2>
      <p class="framework-sub">${fw.subtitle}</p>
    </div>

    <div class="framework-canvas">
      <div class="framework-banner-title">${fw.diagramTitle}</div>

      <!-- Layer 1: The Purpose -->
      <div class="fw-purpose-box">
        <span class="fw-purpose-kicker">${fw.purpose.kicker}</span>
        <h3 class="fw-purpose-title">${fw.purpose.title}</h3>
        <p class="fw-purpose-caption">${fw.purpose.caption}</p>
      </div>

      <div class="fw-flow-arrow" aria-hidden="true">↓</div>

      <!-- Layer 2: Four Foundational Principles -->
      <div class="fw-layer-label">${fw.principlesTitle}</div>
      <div class="fw-principles-grid">
        ${fw.principles.map(p => `
          <div class="fw-principle-card">
            <strong>${p.num}. ${p.title}</strong>
            <span>${p.desc}</span>
          </div>
        `).join("")}
      </div>

      <div class="fw-flow-arrow" aria-hidden="true">↓</div>

      <!-- Layer 3: Three Learning Outcomes — Our KRAs -->
      <div class="fw-layer-label">${fw.outcomesTitle}</div>
      <div class="fw-kra-grid">
        ${fw.outcomes.map(o => `
          <div class="fw-kra-card">
            <strong class="fw-kra-word">${o.word}</strong>
            <span class="fw-kra-sub">${o.sub}</span>
          </div>
        `).join("")}
      </div>

      <div class="fw-flow-arrow" aria-hidden="true">↓</div>

      <!-- Final Outcome: Green Skills -->
      <div class="fw-destination">
        <h3 class="fw-dest-title">${fw.destination.title}</h3>
        <p class="fw-dest-desc">${fw.destination.desc}</p>
      </div>
    </div>
  `;

  // === PURPOSE: 0A. Render The Interview Prologue (4-Part Story + 1526x860 Image Frames) ===
  const iv = HUB_DATA.interview;
  document.getElementById("interview-mount").innerHTML = `
    <div class="interview-flow">

      <!-- Part 1: The Interview Dialogue -->
      <article class="interview-block">
        <figure class="interview-figure">
          <img src="${iv.part1.image}" alt="${iv.part1.imageAlt}" class="interview-img" loading="lazy" decoding="async">
        </figure>

        <div class="interview-header">
          <h2 class="section-heading" style="margin-bottom:0.3rem;">${iv.part1.title}</h2>
          <p class="interview-subhead">${iv.part1.subtitle}</p>
        </div>

        <div class="dialogue-stack">
          ${iv.part1.dialogue.map(line => `
            <div class="dialogue-line role-${line.role}">
              <span class="speaker-tag">${line.speaker}</span>
              <p class="speaker-text">${line.text}</p>
            </div>
          `).join("")}
        </div>

        <div class="interview-pause">
          <p>${iv.part1.pauseLine1}</p>
          <p class="pause-accent">${iv.part1.pauseLine2}</p>
        </div>
      </article>

      <!-- Part 2: Who Missed The Lesson? (Deep Botanical Reflection Panel) -->
      <article class="lesson-panel">
        <h3 class="lesson-heading">${iv.part2.heading}</h3>
        <div class="lesson-questions">
          ${iv.part2.questions.map(q => `<p>${q}</p>`).join("")}
        </div>
        <hr class="lesson-divider">
        <p class="lesson-closing">${iv.part2.closing}</p>
      </article>

      <!-- Part 3: Green Thinking Before Green Skills -->
      <article class="interview-block">
        <figure class="interview-figure">
          <img src="${iv.part3.image}" alt="${iv.part3.imageAlt}" class="interview-img" loading="lazy" decoding="async">
        </figure>

        <h3 class="interview-block-title">${iv.part3.heading}</h3>
        <p class="interview-lead">${iv.part3.intro}</p>
        <p class="interview-list-lead">${iv.part3.listLead}</p>

        <ul class="interview-pillars">
          ${iv.part3.pillars.map((p, i) => `
            <li>
              <span class="pillar-num">0${i + 1}</span>
              <span>${p}</span>
            </li>
          `).join("")}
        </ul>

        <div class="sdg4-callout">
          <strong>${iv.part3.sdgLead}</strong>
          <p>${iv.part3.sdgBody}</p>
        </div>
      </article>

      <!-- Part 4: Bridge to The Living Classroom -->
      <article class="interview-bridge">
        <h3 class="bridge-title">${iv.part4.heading}</h3>
        <p class="bridge-sub">${iv.part4.subheading}</p>

        <figure class="interview-figure">
          <img src="${iv.part4.image}" alt="${iv.part4.imageAlt}" class="interview-img" loading="lazy" decoding="async">
        </figure>

        <p class="bridge-question">${iv.part4.question}</p>
        <p class="bridge-body">${iv.part4.body}</p>
        <p class="bridge-statement">${iv.part4.statement}</p>
        <div class="bridge-ribbon">${iv.part4.ribbon}</div>
      </article>

    </div>
  `;

  // === PURPOSE: 0B. Archival Reading Folio Controller (ABOUT / VISION / MISSION) ===
  function renderFolio(key) {
    const doc = HUB_DATA.foundation[key];
    if (!doc) return;

    folioTabs.forEach(tab => {
      const isCurrent = tab.dataset.folio === key;
      tab.classList.toggle("active", isCurrent);
      tab.setAttribute("aria-selected", isCurrent);
    });

    const blocksHtml = doc.blocks.map(block => {
      if (block.type === "paragraphs") {
        return block.items.map(p => `<p>${p}</p>`).join("");
      }
      if (block.type === "highlight") {
        return `<p style="font-weight:700; color:var(--ink-accent); font-size:1.05rem;">${block.text}</p>`;
      }
      if (block.type === "heading") {
        return `<h3 class="folio-subhead">${block.text}</h3>`;
      }
      if (block.type === "numberedList") {
        return `<ul class="folio-list">${block.items.map(li => `
          <li><strong>${li.title}</strong><span>${li.detail}</span></li>
        `).join("")}</ul>`;
      }
      return "";
    }).join("");

    folioBody.innerHTML = `
      <div class="folio-kicker">${doc.kicker}</div>
      <h2 id="folio-heading">${doc.title}</h2>
      <p class="folio-subtitle">${doc.subtitle}</p>
      ${blocksHtml}
      <div class="folio-closing">${doc.closing}</div>
    `;
    folioBody.scrollTop = 0;
  }

  function openFolio(key) {
    renderFolio(key);
    if (compassDialog.open) compassDialog.close();
    if (!folioDialog.open) folioDialog.showModal();
  }

  folioTabs.forEach(tab => tab.addEventListener("click", () => renderFolio(tab.dataset.folio)));
  document.getElementById("folio-close").addEventListener("click", () => folioDialog.close());
  folioDialog.addEventListener("click", e => { if (e.target === folioDialog) folioDialog.close(); });

  // === PURPOSE: 1. Render Philosophy Section (With Direct Folio Links) ===
  const phil = HUB_DATA.philosophy;
  document.getElementById("philosophy-mount").innerHTML = `
    <article class="philosophy-box">
      <p class="philosophy-lead">${phil.lead}</p>
      <p>${phil.summary}</p>
      <div class="philosophy-actions">
        <button type="button" class="ghost-btn folio-trigger" data-folio="about">READ ABOUT THIS SPACE →</button>
        <button type="button" class="ghost-btn folio-trigger" data-folio="vision">OUR VISION →</button>
        <button type="button" class="ghost-btn folio-trigger" data-folio="mission">OUR MISSION →</button>
      </div>
    </article>
  `;

  document.addEventListener("click", e => {
    const trigger = e.target.closest(".folio-trigger");
    if (trigger) openFolio(trigger.dataset.folio);
  });

  

// === PURPOSE: 1C. Render Our Central Philosophy (Root-to-Future, 6-Step Journey & 4 Pillars) ===
  const cp = HUB_DATA.centralPhilosophy;
  const cpMount = document.getElementById("central-philosophy-mount");

  if (cp && cpMount) {
    cpMount.innerHTML = `
      <!-- Band 1: Opening Purpose & Central Thought -->
      <div class="cp-opening-grid">
        <article class="cp-purpose-card">
          <span class="cp-kicker">${cp.opening.eyebrow}</span>
          <p class="cp-lead-text">${cp.opening.lead}</p>
          <p class="cp-subnote">${cp.opening.subnote}</p>
        </article>

        <article class="cp-thought-card glow-box">
          <span class="cp-thought-kicker">${cp.opening.thoughtKicker}</span>
          <blockquote class="cp-thought-quote">${cp.opening.thoughtText}</blockquote>
        </article>
      </div>

      <!-- Band 2: Dark Forest Root-to-Future Architectural Cascade -->
      <div class="cp-cascade-stage">
        
	<div class="cp-cascade-header">
          <span class="cp-cascade-kicker">${cp.cascade.kicker}</span>
          <h2 class="cp-cascade-title">${cp.cascade.title}</h2>
          <p class="cp-cascade-sub">${cp.cascade.subtitle}</p>
          ${cp.cascade.image ? `
            <figure class="cp-cascade-figure">
              <img src="${cp.cascade.image}" alt="${cp.cascade.imageAlt || cp.cascade.title}" class="cp-cascade-img" loading="lazy" decoding="async">
            </figure>
          ` : ""}
        </div>

        <div class="cp-cascade-flow">
          ${cp.cascade.stages.map(stage => `
            <article class="cp-stage-card">
              <span class="cp-stage-label">${stage.label}</span>
              <h3 class="cp-stage-headline">${stage.headline}</h3>
              <p class="cp-stage-detail">${stage.detail}</p>
            </article>
            <div class="cp-stage-arrow" aria-hidden="true">↓</div>
          `).join("")}

          <div class="cp-horizon-box">
            <h3 class="cp-horizon-title">${cp.cascade.horizonTitle}</h3>
            <p class="cp-horizon-desc">${cp.cascade.horizonDesc}</p>
          </div>
        </div>
      </div>

      <!-- Band 3: Two Key Distinctions + Bridge Statement -->
      <div class="cp-distinctions-wrap">
        <div class="cp-distinctions-grid">
          ${cp.distinctions.items.map((item, idx) => `
            <article class="cp-distinction-card cp-dist-${idx + 1}">
              <span class="cp-kicker">${item.kicker}</span>
              <p>${item.text}</p>
            </article>
          `).join("")}
        </div>
        <div class="cp-bridge-strip">
          <p>${cp.distinctions.bridgeText}</p>
        </div>
      </div>

      <!-- Band 4: The Six-Step Green Thinking Learning Journey -->
      <div class="cp-journey-block">
        <div class="cp-block-head">
          <span class="cp-kicker">${cp.journey.kicker}</span>
          <h3 class="cp-block-title">${cp.journey.heading}</h3>
        </div>

        <ol class="cp-journey-grid">
          ${cp.journey.steps.map(step => `
            <li class="cp-step-card">
              <div class="cp-step-top">
                <span class="cp-step-num">${step.num}</span>
                <span class="cp-step-arrow" aria-hidden="true">→</span>
              </div>
              <h4 class="cp-step-title">${step.title}</h4>
              <p class="cp-step-desc">${step.desc}</p>
            </li>
          `).join("")}
        </ol>

        <div class="cp-journey-tagline">${cp.journey.tagline}</div>
      </div>

      <!-- Band 5: Four Educational Pillars Matrix -->
      <div class="cp-pillars-block">
        <div class="cp-block-head">
          <span class="cp-kicker">${cp.pillars.kicker}</span>
          <h3 class="cp-block-title">${cp.pillars.heading}</h3>
          <p class="cp-block-intro">${cp.pillars.intro}</p>
        </div>

        <div class="cp-pillars-matrix" role="table" aria-label="Four educational pillars of the platform">
          <div class="cp-matrix-head" role="row">
            <span role="columnheader">PILLAR</span>
            <span role="columnheader">PURPOSE</span>
            <span role="columnheader">LEARNING OUTCOME</span>
          </div>
          ${cp.pillars.rows.map(row => `
            <div class="cp-matrix-row" role="row">
              <div class="cp-col-pillar" role="cell">
                <span class="cp-row-num">${row.num}</span>
                <strong>${row.pillar}</strong>
              </div>
              <div class="cp-col-purpose" role="cell">
                <span class="cp-mobile-label">PURPOSE</span>
                <span>${row.purpose}</span>
              </div>
              <div class="cp-col-outcome" role="cell">
                <span class="cp-mobile-label">LEARNING OUTCOME</span>
                <span class="cp-outcome-badge">${row.outcome}</span>
              </div>
            </div>
          `).join("")}
        </div>
      </div>

      <!-- Band 6: Monumental Closing Crest -->
      <div class="cp-closing-crest glow-box">
        <h3 class="cp-crest-title">${cp.closingCrest.title}</h3>
        <p class="cp-crest-sub">${cp.closingCrest.subtitle}</p>
      </div>
    `;
  }



// === PURPOSE: 1R. Render Bilingual Quote (Left) & Know · Think · Act Infograph (Right) ===
  const cy = HUB_DATA.livingCycle;
  const infographVisual = cy.imageOverride
    ? `<img src="${cy.imageOverride}" alt="${cy.cycleEn}" class="cycle-img" loading="lazy" decoding="async">`
    : `
      <svg class="cycle-svg" viewBox="0 0 360 360" role="img" aria-label="${cy.cycleEn} — ${cy.cycleTa}">
        <defs>
          <radialGradient id="cycleAura" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#C8DEC9" stop-opacity="0.72"/>
            <stop offset="68%" stop-color="#DCE8DA" stop-opacity="0.32"/>
            <stop offset="100%" stop-color="#FFF9F0" stop-opacity="0"/>
          </radialGradient>
        </defs>

        <!-- Soft Botanical Aura Backdrop -->
        <circle cx="180" cy="180" r="152" fill="url(#cycleAura)"/>

        <!-- Outer Dashed Orbit Ring (Gentle Slow Rotation) -->
        <g class="orbit-outer">
          <circle cx="180" cy="180" r="136" fill="none" stroke="#9CB08E" stroke-width="1.8" stroke-dasharray="7 7"/>
          <g transform="translate(115 62) rotate(-25)">
            <path d="M0 0 C8 -8, 18 -8, 22 2 C14 10, 4 10, 0 0 Z" fill="#2F7A57"/>
            <line x1="2" y1="0" x2="18" y2="1" stroke="#FAF3E2" stroke-width="1"/>
          </g>
          <g transform="translate(302 184) rotate(8)">
            <path d="M0 0 C9 -9, 21 -8, 26 2 C17 11, 6 10, 0 0 Z" fill="#245C42"/>
            <line x1="2" y1="0" x2="22" y2="1" stroke="#FAF3E2" stroke-width="1"/>
          </g>
          <circle cx="90" cy="282" r="6" fill="#C49A2B"/>
        </g>

        <!-- Inner Dotted Orbit Ring (Gentle Counter-Rotation) -->
        <g class="orbit-inner">
          <circle cx="180" cy="180" r="102" fill="none" stroke="#D5BC78" stroke-width="1.6" stroke-dasharray="2 8"/>
          <circle cx="108" cy="108" r="5" fill="#2F8560"/>
          <circle cx="254" cy="250" r="4.5" fill="#C49A2B"/>
        </g>

        <!-- Central Wireframe Earth Globe -->
        <g class="cycle-globe">
          <circle cx="180" cy="180" r="70" fill="rgba(163, 198, 175, 0.28)" stroke="#2B674B" stroke-width="2"/>
          <ellipse cx="180" cy="180" rx="34" ry="70" fill="none" stroke="#2B674B" stroke-width="1.5" opacity="0.72"/>
          <ellipse cx="180" cy="180" rx="70" ry="26" fill="none" stroke="#2B674B" stroke-width="1.4" opacity="0.65"/>
          <line x1="180" y1="110" x2="180" y2="250" stroke="#2B674B" stroke-width="1.4" opacity="0.7"/>
          <line x1="110" y1="180" x2="250" y2="180" stroke="#2B674B" stroke-width="1.4" opacity="0.7"/>
        </g>

        <!-- Central Living Sprout & Golden Seed -->
        <g class="cycle-sprout">
          <circle cx="180" cy="144" r="5.5" fill="#C99A26"/>
          <line x1="180" y1="212" x2="180" y2="173" stroke="#183226" stroke-width="3.2" stroke-linecap="square"/>
          <path d="M179 188 C156 184, 148 168, 154 155 C168 157, 179 169, 179 188 Z" fill="#245C42"/>
          <line x1="176" y1="184" x2="158" y2="161" stroke="#DCE8DA" stroke-width="1.1"/>
          <path d="M181 183 C181 164, 193 151, 208 148 C212 162, 203 179, 181 183 Z" fill="#37825E"/>
          <line x1="184" y1="179" x2="203" y2="155" stroke="#DCE8DA" stroke-width="1.1"/>
        </g>
      </svg>
    `;

  document.getElementById("cycle-mount").innerHTML = `
    <article class="cycle-quote-panel glow-box">
      <span class="cycle-kicker">${cy.kicker}</span>
      <blockquote class="cycle-quote-en">${cy.quoteEn}</blockquote>
      <hr class="cycle-quote-divider">
      <blockquote class="cycle-quote-ta" lang="ta">${cy.quoteTa}</blockquote>
      <p class="cycle-caption">${cy.caption}</p>
    </article>

    <figure class="cycle-visual-panel glow-box">
      <div class="cycle-graphic-wrap">
        ${infographVisual}
      </div>
      <figcaption class="cycle-labels">
        <span class="cycle-label-en">${cy.cycleEn}</span>
        <span class="cycle-label-ta" lang="ta">${cy.cycleTa}</span>
      </figcaption>
    </figure>
  `;

  // === PURPOSE: 1B & 2. Constant 8 Pathways × Constant 6 Divisions + Modular Pathway Loader ===
  const pathwaysMount = document.getElementById("pathways-mount");
  const divisionsMount = document.getElementById("divisions-mount");
  const lensBar = document.getElementById("pathway-lens-bar");
  const vaultDialog = document.getElementById("vault-dialog");
  const vaultBody = document.getElementById("vault-body");

  const KRA_META = {
    know: { label: "KNOW", prompt: "What do I need to understand?" },
    think: { label: "THINK", prompt: "What should I question?" },
    do: { label: "DO", prompt: "What can I apply?" }
  };

  let activePathwayId = null;
  let activeDivisionId = null;
  let activeVaultKra = "all";      // "all" | "know" | "think" | "do"
  let activeReaderKra = "know";    // "know" | "think" | "do"
  let vaultQuery = "";
  let vaultVisibleLimit = 12;
  let activeReaderIndex = null;

  // Helper: Reads cards from window.PATHWAY_DATA[pathwayId] and merges with planning targets in datas.js
  function getIntersectionStats(pathwayId, divisionId) {
    const pathway = HUB_DATA.pathways.find(p => p.id === pathwayId);
    const conn = pathway ? pathway.connections.find(c => c.divId === divisionId) : null;
    const pathwayBank = Array.isArray(window.PATHWAY_DATA[pathwayId]) ? window.PATHWAY_DATA[pathwayId] : [];
    const items = pathwayBank.filter(r => r.division === divisionId);

    const targetCount = conn && typeof conn.targetCount === "number" ? conn.targetCount : null;
    const effectiveCount = Math.max(items.length, targetCount || 0);

    const kraTarget = conn && conn.kraTargetCount !== undefined ? conn.kraTargetCount : targetCount;
    const kraEffectiveCount = kraTarget === null ? items.length : Math.max(items.length, kraTarget || 0);

    const isAvailable = effectiveCount > 0;
    const countLabel = isAvailable
      ? `${effectiveCount} resource${effectiveCount === 1 ? "" : "s"}`
      : "To be developed";

    const kraStatusLabel = kraEffectiveCount > 0
      ? `${kraEffectiveCount} entries`
      : "To be developed";

    return {
      pathway, conn, items, targetCount, effectiveCount,
      countLabel, isAvailable, kraEffectiveCount, kraStatusLabel
    };
  }

  function renderPathways() {
    pathwaysMount.innerHTML = HUB_DATA.pathways.map(p => `
      <article class="pathway-card ${activePathwayId === p.id ? "is-selected" : ""}" data-pathway-card="${p.id}">
        <div class="pathway-thumb-wrap" data-select-pathway="${p.id}" role="button" tabindex="0" aria-label="Select Pathway ${p.id}: ${p.title}">
          <img src="${p.image}" alt="${p.title}" class="pathway-thumb" loading="lazy" decoding="async">
          <span class="pathway-num-tag">PATHWAY ${p.id} / 08</span>
        </div>

        <div class="pathway-body">
          <div class="pathway-head">
            <h3>
              <button type="button" class="pathway-title-btn" data-select-pathway="${p.id}">${p.title}</button>
            </h3>
            <p class="pathway-subjects">${p.subjects}</p>
          </div>

          <!-- 6 Constant Division Nodes Showing Resource Availability -->
          <div class="pathway-matrix-box">
            <span class="matrix-label">6 DIVISIONS FOR THIS PATHWAY:</span>
            <div class="pathway-div-grid">
              ${p.connections.map(c => {
                const stats = getIntersectionStats(p.id, c.divId);
                return `
                  <button
                    type="button"
                    class="path-div-chip ${stats.isAvailable ? "has-resources" : ""}"
                    data-open-intersection="${p.id}:${c.divId}:all"
                    title="${p.title} × Division ${c.divId} (${stats.countLabel})">
                    <span class="chip-num">${c.divId}</span>
                    <span class="chip-name">${c.short}</span>
                    ${stats.isAvailable ? `<span class="chip-count">${stats.effectiveCount}</span>` : ""}
                  </button>
                `;
              }).join("")}
            </div>
          </div>

          <button type="button" class="pathway-map-btn" data-select-pathway="${p.id}">
            EXPLORE 6 DIVISIONS ↓
          </button>
        </div>
      </article>
    `).join("");
  }

  function renderDivisions(focusDivId = null) {
    const activePathway = HUB_DATA.pathways.find(p => p.id === activePathwayId);

    if (activePathway) {
      lensBar.hidden = false;
      lensBar.innerHTML = `
        <div class="lens-info">
          <span class="lens-kicker">PATHWAY ${activePathway.id} / 08 · SELECTED THEME</span>
          <strong>${activePathway.title}</strong>
          <span class="lens-meta">${activePathway.subjects} — Open any division or jump directly into its KNOW · THINK · DO learning tabs.</span>
        </div>
        <button type="button" id="lens-reset-btn" class="lens-reset-btn">CLEAR SELECTION ✕</button>
      `;
      document.getElementById("lens-reset-btn").addEventListener("click", () => {
        activePathwayId = null;
        renderPathways();
        renderDivisions();
      });
    } else {
      lensBar.hidden = true;
      lensBar.innerHTML = "";
    }

    divisionsMount.innerHTML = HUB_DATA.divisions.map(d => {
      const isFocused = focusDivId && focusDivId === d.id;

      if (activePathway) {
        const stats = getIntersectionStats(activePathway.id, d.id);
        return `
          <article
            id="division-card-${d.id}"
            class="division-card is-linked ${isFocused ? "is-focused" : ""} ${stats.isAvailable ? "" : "is-planned"}">
            <div class="div-thumb-wrap" data-open-intersection="${activePathway.id}:${d.id}:all" role="button" tabindex="0">
              <img src="${d.image}" alt="${d.title}" class="div-thumb" loading="lazy" decoding="async">
            </div>

            <div class="div-content">
              <div class="div-top-row">
                <span class="div-num">DIVISION ${d.id}</span>
                <span class="resource-count-pill ${stats.isAvailable ? "is-active" : "is-tbd"}">${stats.countLabel}</span>
              </div>

              <h3>
                <button type="button" class="div-title-trigger" data-open-intersection="${activePathway.id}:${d.id}:all">
                  ${d.title}
                </button>
              </h3>
              <p class="div-tagline">${d.tagline}</p>

              <div class="div-pathway-insight">
                <span class="insight-badge">PATHWAY ${activePathway.id} × DIVISION ${d.id}</span>
                <p>${stats.conn ? stats.conn.insight : d.summary}</p>
              </div>

              <!-- Embedded Variable KNOW · THINK · DO Tab Bar Inside Every Division Card -->
              <div class="div-kra-box">
                <div class="div-kra-head">
                  <span class="div-kra-label">KNOW · THINK · DO</span>
                  <span class="div-kra-status ${stats.kraEffectiveCount > 0 ? "is-ready" : ""}">${stats.kraStatusLabel}</span>
                </div>
                <div class="div-kra-tabs">
                  <button type="button" class="div-kra-tab" data-open-intersection="${activePathway.id}:${d.id}:know" title="${KRA_META.know.prompt}">KNOW</button>
                  <button type="button" class="div-kra-tab" data-open-intersection="${activePathway.id}:${d.id}:think" title="${KRA_META.think.prompt}">THINK</button>
                  <button type="button" class="div-kra-tab" data-open-intersection="${activePathway.id}:${d.id}:do" title="${KRA_META.do.prompt}">DO</button>
                </div>
              </div>

              <button type="button" class="div-cta-btn" data-open-intersection="${activePathway.id}:${d.id}:all">
                ${stats.isAvailable ? `OPEN ALL ${stats.countLabel.toUpperCase()} →` : "VIEW PLANNING NOTE →"}
              </button>
            </div>
          </article>
        `;
      }

      // Default view before a pathway is chosen (aggregates targets + any already-loaded pathway files)
      const previewTotal = HUB_DATA.pathways.reduce((sum, p) => {
        return sum + getIntersectionStats(p.id, d.id).effectiveCount;
      }, 0);

      return `
        <article id="division-card-${d.id}" class="division-card">
          <div class="div-thumb-wrap" data-pick-pathway-for-div="${d.id}" role="button" tabindex="0">
            <img src="${d.image}" alt="${d.title}" class="div-thumb" loading="lazy" decoding="async">
          </div>
          <div class="div-content">
            <div class="div-top-row">
              <span class="div-num">DIVISION ${d.id}</span>
              <span class="resource-count-pill ${previewTotal > 0 ? "is-active" : "is-tbd"}">
                ${previewTotal > 0 ? `${previewTotal} planned` : "To be developed"}
              </span>
            </div>
            <h3>
              <button type="button" class="div-title-trigger" data-pick-pathway-for-div="${d.id}">${d.title}</button>
            </h3>
            <p class="div-tagline">${d.tagline}</p>
            <p class="div-desc">${d.summary}</p>

            <!-- Operational KNOW · THINK · DO Framework Badge -->
            <div class="div-kra-box">
              <div class="div-kra-head">
                <span class="div-kra-label">KNOW · THINK · DO</span>
                <span class="div-kra-status ${previewTotal > 0 ? "is-ready" : ""}">
                  ${previewTotal > 0 ? "Select a pathway" : "To be developed"}
                </span>
              </div>
              <div class="div-kra-tabs">
                <button type="button" class="div-kra-tab" data-pick-pathway-for-div="${d.id}">KNOW</button>
                <button type="button" class="div-kra-tab" data-pick-pathway-for-div="${d.id}">THINK</button>
                <button type="button" class="div-kra-tab" data-pick-pathway-for-div="${d.id}">DO</button>
              </div>
            </div>

            <button type="button" class="div-cta-btn" data-pick-pathway-for-div="${d.id}">
              SELECT A PATHWAY TO FILTER →
            </button>
          </div>
        </article>
      `;
    }).join("");
  }

  // Render the Filtered Intersection Collection Vault (<dialog>) with KNOW · THINK · DO Tabs
  function renderVault() {
    const division = HUB_DATA.divisions.find(d => d.id === activeDivisionId);
    const stats = getIntersectionStats(activePathwayId, activeDivisionId);
    if (!stats.pathway || !division) return;

    document.getElementById("vault-pathway-badge").textContent = `PATHWAY ${stats.pathway.id} / 08 · ${stats.pathway.title.toUpperCase()}`;
    document.getElementById("vault-division-badge").textContent = `DIVISION ${division.id} · ${division.title.toUpperCase()}`;

    // Single-Card Deep Reader Mode with Interactive KNOW | THINK | DO Tabs
    if (activeReaderIndex !== null && stats.items[activeReaderIndex]) {
      const item = stats.items[activeReaderIndex];
      const total = stats.items.length;
      const kraInfo = KRA_META[activeReaderKra];
      const kraContent = item[activeReaderKra] || item.summary;

      vaultBody.innerHTML = `
        <div class="vault-reader">
          <div class="vault-reader-nav">
            <button type="button" class="ghost-btn" id="vault-back-list">← ALL ${stats.countLabel.toUpperCase()}</button>
            <span class="counter-label">CARD ${activeReaderIndex + 1} OF ${total}</span>
            <div class="rotator-controls">
              <button type="button" class="square-btn" id="vault-card-prev" aria-label="Previous resource">←</button>
              <button type="button" class="square-btn" id="vault-card-next" aria-label="Next resource">→</button>
            </div>
          </div>

          <article class="vault-reader-article">
            ${item.image ? `<img src="${item.image}" alt="${item.title}" class="vault-reader-img" loading="lazy">` : ""}
            <div class="vault-reader-meta">
              <span class="tag-label">${item.code || `P${stats.pathway.id} · D${division.id}`}</span>
              ${item.metric ? `<span class="vault-metric-pill">${item.metric}</span>` : ""}
            </div>
            <h2 id="vault-title" class="vault-reader-title">${item.title}</h2>
            <p class="vault-reader-summary">${item.summary}</p>

            <!-- Interactive KNOW · THINK · DO Tabs for This Entry -->
            <div class="reader-kra-bar" role="tablist" aria-label="Know Think Do Learning Layers">
              ${["know", "think", "do"].map(key => `
                <button
                  type="button"
                  role="tab"
                  class="reader-kra-tab ${activeReaderKra === key ? "active" : ""}"
                  aria-selected="${activeReaderKra === key}"
                  data-reader-kra="${key}">
                  <strong>${KRA_META[key].label}</strong>
                  <span>${KRA_META[key].prompt}</span>
                </button>
              `).join("")}
            </div>

            <div class="reader-kra-panel">
              <span class="reader-kra-kicker">${kraInfo.label} — ${kraInfo.prompt}</span>
              <p class="reader-kra-text">${kraContent}</p>
            </div>
          </article>
        </div>
      `;

      document.getElementById("vault-back-list").addEventListener("click", () => {
        activeReaderIndex = null;
        renderVault();
      });
      document.getElementById("vault-card-prev").addEventListener("click", () => {
        activeReaderIndex = (activeReaderIndex - 1 + total) % total;
        renderVault();
      });
      document.getElementById("vault-card-next").addEventListener("click", () => {
        activeReaderIndex = (activeReaderIndex + 1) % total;
        renderVault();
      });
      vaultBody.querySelectorAll("[data-reader-kra]").forEach(btn => {
        btn.addEventListener("click", () => {
          activeReaderKra = btn.dataset.readerKra;
          renderVault();
        });
      });

      vaultBody.scrollTop = 0;
      return;
    }

    // Filtered Collection Grid Mode with Top KRA Lens Tabs
    const q = vaultQuery.trim().toLowerCase();
    const filteredItems = q
      ? stats.items.filter(it =>
          it.title.toLowerCase().includes(q) ||
          it.summary.toLowerCase().includes(q) ||
          (it.know && it.know.toLowerCase().includes(q)) ||
          (it.think && it.think.toLowerCase().includes(q)) ||
          (it.do && it.do.toLowerCase().includes(q)) ||
          (it.code && it.code.toLowerCase().includes(q))
        )
      : stats.items;

    const visibleItems = filteredItems.slice(0, vaultVisibleLimit);
    const hasMore = filteredItems.length > vaultVisibleLimit;

    const pathwayFile = `js/pathways/pathway${stats.pathway.id}.js`;
    const statusLine = stats.targetCount
      ? `Showing <strong>${stats.items.length}</strong> published entries out of <strong>${stats.targetCount}</strong> planned resources (source: <code>${pathwayFile}</code>).`
      : stats.items.length > 0
        ? `Showing <strong>${stats.items.length}</strong> published resources from <code>${pathwayFile}</code>.`
        : `This intersection is marked <strong>To be developed</strong>. Add cards with <code>division: "${division.id}"</code> inside <code>${pathwayFile}</code> anytime.`;

    vaultBody.innerHTML = `
      <header class="vault-header">
        <div class="vault-header-top">
          <div>
            <h2 id="vault-title">${division.title}</h2>
            <p class="vault-subtitle">Filtered strictly for <strong>${stats.pathway.title}</strong> × <strong>${division.title}</strong></p>
          </div>
          <span class="resource-count-pill is-active">${stats.countLabel}</span>
        </div>
        <p class="vault-focus-note">${stats.conn ? stats.conn.insight : division.summary}</p>
        <p class="vault-status-line">${statusLine}</p>

        <!-- Vault-Wide KNOW · THINK · DO Lens Switcher -->
        <div class="vault-kra-switcher" role="tablist" aria-label="Switch card preview lens">
          <button type="button" role="tab" class="vault-kra-btn ${activeVaultKra === "all" ? "active" : ""}" data-vault-kra="all">
            OVERVIEW
          </button>
          <button type="button" role="tab" class="vault-kra-btn ${activeVaultKra === "know" ? "active" : ""}" data-vault-kra="know">
            KNOW · Understand
          </button>
          <button type="button" role="tab" class="vault-kra-btn ${activeVaultKra === "think" ? "active" : ""}" data-vault-kra="think">
            THINK · Question
          </button>
          <button type="button" role="tab" class="vault-kra-btn ${activeVaultKra === "do" ? "active" : ""}" data-vault-kra="do">
            DO · Apply
          </button>
        </div>

        ${activeVaultKra !== "all" ? `
          <div class="vault-kra-prompt-banner">
            <strong>${KRA_META[activeVaultKra].label}:</strong> ${KRA_META[activeVaultKra].prompt}
          </div>
        ` : ""}

        ${stats.items.length > 0 ? `
          <div class="vault-toolbar">
            <input
              type="search"
              id="vault-search-input"
              class="vault-search"
              placeholder="Search within these ${stats.pathway.title} × ${division.title} resources..."
              value="${vaultQuery.replace(/"/g, "&quot;")}">
          </div>
        ` : ""}
      </header>

      ${visibleItems.length > 0 ? `
        <div class="vault-cards-grid">
          ${visibleItems.map(item => {
            const realIndex = stats.items.indexOf(item);
            const previewText = activeVaultKra === "all"
              ? item.summary
              : (item[activeVaultKra] || item.summary);
            return `
              <article class="vault-item-card" tabindex="0" role="button" data-read-idx="${realIndex}">
                ${item.image ? `
                  <div class="vault-item-thumb-wrap">
                    <img src="${item.image}" alt="${item.title}" class="vault-item-thumb" loading="lazy" decoding="async">
                  </div>
                ` : ""}
                <div class="vault-item-body">
                  <div class="vault-item-meta">
                    <span>${item.code || `P${stats.pathway.id} · D${division.id}`}</span>
                    ${item.metric ? `<span class="vault-item-metric">${item.metric}</span>` : ""}
                  </div>
                  <h3>${item.title}</h3>
                  ${activeVaultKra !== "all" ? `<span class="vault-item-kra-tag">${KRA_META[activeVaultKra].label}</span>` : ""}
                  <p>${previewText}</p>
                  <div class="vault-item-footer">
                    <span class="mini-kra-dots">KNOW · THINK · DO</span>
                    <span class="div-cta">READ →</span>
                  </div>
                </div>
              </article>
            `;
          }).join("")}
        </div>
        ${hasMore ? `
          <div class="vault-more-wrap">
            <button type="button" id="vault-load-more" class="enter-btn">
              LOAD MORE (${filteredItems.length - vaultVisibleLimit} REMAINING) ↓
            </button>
          </div>
        ` : ""}
      ` : `
        <div class="vault-empty">
          <strong>${stats.items.length === 0 ? "Collection In Preparation" : "No Matching Resources Found"}</strong>
          <p>${stats.items.length === 0
            ? `KNOW · THINK · DO cards connecting "${stats.pathway.title}" with "${division.title}" will appear here once added to ${pathwayFile}.`
            : "Try clearing your search filter to view all available cards in this collection."}</p>
        </div>
      `}
    `;

    vaultBody.querySelectorAll("[data-vault-kra]").forEach(btn => {
      btn.addEventListener("click", () => {
        activeVaultKra = btn.dataset.vaultKra;
        renderVault();
      });
    });

    const searchInput = document.getElementById("vault-search-input");
    if (searchInput) {
      searchInput.addEventListener("input", e => {
        vaultQuery = e.target.value;
        vaultVisibleLimit = 12;
        renderVault();
        const freshInput = document.getElementById("vault-search-input");
        if (freshInput) {
          freshInput.focus();
          freshInput.setSelectionRange(vaultQuery.length, vaultQuery.length);
        }
      });
    }

    const moreBtn = document.getElementById("vault-load-more");
    if (moreBtn) {
      moreBtn.addEventListener("click", () => {
        vaultVisibleLimit += 12;
        renderVault();
      });
    }

    vaultBody.querySelectorAll(".vault-item-card").forEach(card => {
      const openCard = () => {
        activeReaderIndex = Number(card.dataset.readIdx);
        activeReaderKra = activeVaultKra === "all" ? "know" : activeVaultKra;
        renderVault();
      };
      card.addEventListener("click", openCard);
      card.addEventListener("keydown", e => { if (e.key === "Enter") openCard(); });
    });
  }

  // Opens the Vault and loads js/pathways/pathwayXX.js on-demand if not loaded yet
  async function openIntersectionVault(pathwayId, divisionId, kraMode = "all") {
    activePathwayId = pathwayId;
    activeDivisionId = divisionId;
    activeVaultKra = kraMode || "all";
    activeReaderKra = kraMode && kraMode !== "all" ? kraMode : "know";
    vaultQuery = "";
    vaultVisibleLimit = 12;
    activeReaderIndex = null;

    const alreadyLoaded = Array.isArray(window.PATHWAY_DATA[pathwayId]);
    renderPathways();
    renderDivisions(divisionId);

    if (!vaultDialog.open) vaultDialog.showModal();

    if (!alreadyLoaded) {
      const pObj = HUB_DATA.pathways.find(p => p.id === pathwayId);
      const dObj = HUB_DATA.divisions.find(d => d.id === divisionId);
      if (pObj) document.getElementById("vault-pathway-badge").textContent = `PATHWAY ${pObj.id} / 08 · ${pObj.title.toUpperCase()}`;
      if (dObj) document.getElementById("vault-division-badge").textContent = `DIVISION ${dObj.id} · ${dObj.title.toUpperCase()}`;
      vaultBody.innerHTML = `
        <div class="vault-empty">
          <strong>Loading Pathway ${pathwayId} Resources...</strong>
          <p>Opening collection from <code>js/pathways/pathway${pathwayId}.js</code>.</p>
        </div>
      `;

      await loadPathwayFile(pathwayId);
      // Guard against switching pathways while still loading
      if (activePathwayId !== pathwayId || activeDivisionId !== divisionId) return;
      renderPathways();
      renderDivisions(divisionId);
    }

    renderVault();
  }

  // Click delegation on Pathway cards (also pre-loads that pathway's file in the background)
  pathwaysMount.addEventListener("click", e => {
    const intersectionTrigger = e.target.closest("[data-open-intersection]");
    const selectTrigger = e.target.closest("[data-select-pathway]");

    if (intersectionTrigger) {
      const [pId, dId, kraMode] = intersectionTrigger.dataset.openIntersection.split(":");
      openIntersectionVault(pId, dId, kraMode || "all");
    } else if (selectTrigger) {
      const selectedId = selectTrigger.dataset.selectPathway;
      activePathwayId = selectedId;
      renderPathways();
      renderDivisions();
      document.getElementById("divisions").scrollIntoView({ behavior: "smooth", block: "start" });

      // Pre-load js/pathways/pathwayXX.js quietly so division cards open instantaneously
      loadPathwayFile(selectedId).then(() => {
        if (activePathwayId === selectedId) {
          renderPathways();
          renderDivisions();
        }
      });
    }
  });

  // Click delegation on Section 2 Division cards & their embedded KNOW · THINK · DO tabs
  divisionsMount.addEventListener("click", e => {
    const intersectionCard = e.target.closest("[data-open-intersection]");
    const pickPathwayCard = e.target.closest("[data-pick-pathway-for-div]");

    if (intersectionCard) {
      const [pId, dId, kraMode] = intersectionCard.dataset.openIntersection.split(":");
      openIntersectionVault(pId, dId, kraMode || "all");
    } else if (pickPathwayCard) {
      document.getElementById("pathways").scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });

  document.getElementById("vault-close").addEventListener("click", () => vaultDialog.close());
  vaultDialog.addEventListener("click", e => { if (e.target === vaultDialog) vaultDialog.close(); });

  renderPathways();
  renderDivisions();

  // === PURPOSE: 3. Render & Animate Rotating Featured Discoveries ===
  let featIndex = 0;
  const featMount = document.getElementById("featured-mount");
  const featCounter = document.getElementById("feat-counter");

  function renderFeatured() {
    const item = HUB_DATA.featured[featIndex];
    featCounter.textContent = `${featIndex + 1} / ${HUB_DATA.featured.length}`;
    featMount.innerHTML = `
      <div>
        <span class="tag-label">${item.tag}</span>
        <h3>${item.title}</h3>
        <p>${item.excerpt}</p>
        <a class="latest-link" href="${item.link}">Read Discovery →</a>
      </div>
      <img src="${item.image}" alt="${item.title}" loading="lazy" decoding="async">
    `;
  }
  renderFeatured();

  const nextFeat = () => { featIndex = (featIndex + 1) % HUB_DATA.featured.length; renderFeatured(); };
  const prevFeat = () => { featIndex = (featIndex - 1 + HUB_DATA.featured.length) % HUB_DATA.featured.length; renderFeatured(); };
  document.getElementById("feat-next").addEventListener("click", nextFeat);
  document.getElementById("feat-prev").addEventListener("click", prevFeat);

  let rotatorTimer = setInterval(nextFeat, 7000);
  featMount.addEventListener("mouseenter", () => clearInterval(rotatorTimer));
  featMount.addEventListener("mouseleave", () => { rotatorTimer = setInterval(nextFeat, 7000); });



// === PURPOSE: 4. Render Did You Know? Spotlight (Daily Auto-Pick · Scales Cleanly to 100) ===

const dykList = window.DID_YOU_KNOW_DATA || HUB_DATA.didYouKnow || [];  
const dykMount = document.getElementById("dyk-mount");

  if (Array.isArray(dykList) && dykList.length && dykMount) {
    const nowDyk = new Date();
    const startYearDyk = new Date(nowDyk.getFullYear(), 0, 0);
    const dayIdxDyk = Math.floor((nowDyk - startYearDyk) / 86400000) % dykList.length;
    let dykIndex = dayIdxDyk;

    function renderDyk() {
      const item = dykList[dykIndex];
      const numStr = String(dykIndex + 1).padStart(2, "0");
      const totalStr = String(dykList.length).padStart(2, "0");
      document.getElementById("dyk-counter").textContent = `${numStr} / ${totalStr}`;

      dykMount.innerHTML = `
        <div class="dyk-left">
          <span class="dyk-badge">FACT #${item.num || numStr}</span>
          <div class="dyk-hook">${item.hook}</div>
          <span class="dyk-cat">${item.category}</span>
        </div>
        <div class="dyk-right">
          <h3 class="dyk-headline">${item.headline}</h3>
          <p class="dyk-fact">${item.fact}</p>
          <div class="dyk-align">
            <span class="dyk-align-label">GLOBAL ALIGNMENT CONNECTION</span>
            <p>${item.alignment}</p>
          </div>
        </div>
      `;
    }

    renderDyk();

    document.getElementById("dyk-next").addEventListener("click", () => {
      dykIndex = (dykIndex + 1) % dykList.length;
      renderDyk();
    });
    document.getElementById("dyk-prev").addEventListener("click", () => {
      dykIndex = (dykIndex - 1 + dykList.length) % dykList.length;
      renderDyk();
    });
    document.getElementById("dyk-random").addEventListener("click", () => {
      let next = dykIndex;
      while (dykList.length > 1 && next === dykIndex) {
        next = Math.floor(Math.random() * dykList.length);
      }
      dykIndex = next;
      renderDyk();
    });
  }

  // === PURPOSE: 5B. Render Look Outside Right Now (1-Minute Zero-Screen Prompt + Gentle 60s Timer) ===
  const lookList = HUB_DATA.lookOutside;
  const lookMount = document.getElementById("look-mount");

  if (Array.isArray(lookList) && lookList.length && lookMount) {
    const weekNumber = Math.floor(Date.now() / (7 * 86400000));
    let lookIndex = weekNumber % lookList.length;
    let lookTimerId = null;

    function clearLookTimer() {
      if (lookTimerId) {
        clearInterval(lookTimerId);
        lookTimerId = null;
      }
    }

    function renderLook() {
      clearLookTimer();
      const item = lookList[lookIndex];
      const numStr = String(lookIndex + 1).padStart(2, "0");
      const totalStr = String(lookList.length).padStart(2, "0");
      document.getElementById("look-counter").textContent = `${numStr} / ${totalStr}`;

      lookMount.innerHTML = `
        <div class="look-card">
          <div class="look-top">
            <span class="look-pill">PROMPT ${numStr} · ${item.focus}</span>
            <span class="look-zero-tag">ZERO-SCREEN PAUSE</span>
          </div>
          <p class="look-prompt">${item.prompt}</p>
          <p class="look-reflection">${item.reflection}</p>
          <div class="look-actions">
            <button type="button" id="look-timer-btn" class="look-timer-btn">START 60-SECOND PAUSE ▶</button>
            <span id="look-timer-status" class="look-timer-status">Step away from the screen for one quiet minute.</span>
          </div>
        </div>
      `;

      const timerBtn = document.getElementById("look-timer-btn");
      const timerStatus = document.getElementById("look-timer-status");

      timerBtn.addEventListener("click", () => {
        if (lookTimerId) {
          clearLookTimer();
          timerBtn.textContent = "START 60-SECOND PAUSE ▶";
          timerStatus.textContent = "Paused. Take your time looking outside.";
          return;
        }
        let secondsLeft = 60;
        timerBtn.textContent = `PAUSE TIMER (${secondsLeft}s)`;
        timerStatus.textContent = "Eyes off the screen — just observe calmly...";
        lookTimerId = setInterval(() => {
          secondsLeft -= 1;
          if (secondsLeft <= 0) {
            clearLookTimer();
            timerBtn.textContent = "60 SECONDS COMPLETE ✓";
            timerStatus.textContent = "Welcome back. Notice how much calmer your eyes feel.";
          } else {
            timerBtn.textContent = `PAUSE TIMER (${secondsLeft}s)`;
          }
        }, 1000);
      });
    }

    renderLook();

    document.getElementById("look-next").addEventListener("click", () => {
      lookIndex = (lookIndex + 1) % lookList.length;
      renderLook();
    });
  }


// === PURPOSE: 5. Render Global Alignment (Two Distinct Grids: UN SDGs & UNESCO ESD 2030) ===
  const sus = HUB_DATA.sustainability;
  const susMount = document.getElementById("sustainability-mount");

  susMount.innerHTML = `
    <!-- Sub-Section A: SDG Learning Connections (6 Text-Based Editorial Cards) -->
    <div class="alignment-block">
      <div class="alignment-block-head">
        <span class="alignment-kicker">${sus.sdg.kicker}</span>
        <h3 class="alignment-subhead">${sus.sdg.heading}</h3>
        <p class="alignment-intro">${sus.sdg.intro}</p>
      </div>

      <div class="sdg-cards-grid">
        ${sus.sdg.items.map(goal => `
          <article class="sdg-goal-card ${goal.accent} ${goal.isCentral ? "is-central-sdg" : ""}">
            <div class="sdg-card-top">
              <div class="sdg-num-box" aria-hidden="true">${goal.num}</div>
              <div class="sdg-title-group">
                ${goal.badge ? `<span class="sdg-central-badge">${goal.badge}</span>` : `<span class="sdg-goal-kicker">UN SDG ${goal.num}</span>`}
                <h4>${goal.title}</h4>
              </div>
            </div>

            <!-- Boxed Official UN Target Badges (Matches Crisp Framed Target Design) -->
            ${goal.targets && goal.targets.length ? `
              <div class="sdg-targets-stack" aria-label="Relevant UN SDG Targets">
                ${goal.targets.map(t => `
                  <div class="sdg-target-box" title="${t.detail}">
                    <span class="target-code">${t.code}</span>
                    <span class="target-dot" aria-hidden="true">·</span>
                    <span class="target-label">${t.label}</span>
                  </div>
                `).join("")}
              </div>
            ` : ""}

            <div class="sdg-card-body">
              <span class="contrib-label">HOW GREEN THINKING CONTRIBUTES</span>
              <ul class="contrib-list">
                ${goal.points.map(pt => `<li>${pt}</li>`).join("")}
              </ul>
            </div>

            <div class="sdg-card-foot">
              <span class="foot-tag">OUR LEARNING CONTRIBUTION</span>
              <p>${goal.contribution}</p>
            </div>
          </article>
        `).join("")}

      </div>

      <p class="alignment-footnote">${sus.sdg.closingNote}</p>
    </div>

    <!-- Sub-Section B: UNESCO ESD for 2030 — Five Priority Action Areas -->
    <div class="alignment-block alignment-block-esd">
      <div class="alignment-block-head">
        <span class="alignment-kicker">${sus.esd.kicker}</span>
        <h3 class="alignment-subhead">${sus.esd.heading}</h3>
        <p class="alignment-intro">${sus.esd.intro}</p>
      </div>

      <div class="esd-cards-grid">
        ${sus.esd.items.map(area => `
          <article class="esd-area-card">
            <div class="esd-card-head">
              <span class="esd-num-stamp">${area.num}</span>
              <div class="esd-head-text">
                <h4>${area.title}</h4>
                <p class="esd-subtitle">${area.subtitle}</p>
              </div>
            </div>

            <div class="esd-card-body">
              <span class="contrib-label">HOW OUR PLATFORM CAN CONTRIBUTE</span>
              <ul class="contrib-list">
                ${area.points.map(pt => `<li>${pt}</li>`).join("")}
              </ul>
            </div>

            <div class="esd-card-foot">
              <span class="foot-tag">OUR ROLE</span>
              <p>${area.role}</p>
            </div>
          </article>
        `).join("")}
      </div>

      <p class="alignment-footnote">${sus.esd.closingNote}</p>
    </div>

    <!-- Independent Educational Initiative Note -->
    <aside class="alignment-disclaimer" aria-label="Independent alignment statement">
      <span class="disclaimer-label">${sus.disclaimer.label}</span>
      <p>${sus.disclaimer.text}</p>
    </aside>
  `;


  // === PURPOSE: 6. Render Home-Garden Observations & Native Lightbox ===
  const obsMount = document.getElementById("observations-mount");
  const modal = document.getElementById("specimen-modal");

  obsMount.innerHTML = HUB_DATA.observations.map((o, idx) => `
    <article class="obs-card" tabindex="0" role="button" data-idx="${idx}">
      <img src="${o.image}" alt="${o.title}" loading="lazy" decoding="async">
      <div class="obs-body">
        <span class="tag-label">${o.tag}</span>
        <h3>${o.title}</h3>
        <p style="margin:0; font-size:0.9rem; color:var(--ink-muted);">${o.shortNote}</p>
      </div>
    </article>
  `).join("");

  function openSpecimen(idx) {
    const item = HUB_DATA.observations[idx];
    document.getElementById("specimen-img").src = item.image;
    document.getElementById("specimen-img").alt = item.title;
    document.getElementById("specimen-tag").textContent = item.tag;
    document.getElementById("specimen-title").textContent = item.title;
    document.getElementById("specimen-note").textContent = item.fullNote;
    modal.showModal();
  }

  obsMount.querySelectorAll(".obs-card").forEach(card => {
    card.addEventListener("click", () => openSpecimen(card.dataset.idx));
    card.addEventListener("keydown", e => { if (e.key === "Enter") openSpecimen(card.dataset.idx); });
  });
  document.getElementById("specimen-close").addEventListener("click", () => modal.close());
  modal.addEventListener("click", e => { if (e.target === modal) modal.close(); });

  // === PURPOSE: 7. Render Latest Additions Field Log ===
  document.getElementById("latest-mount").innerHTML = HUB_DATA.latest.map(item => `
    <li class="latest-item">
      <span class="latest-date">${item.date}</span>
      <a class="latest-link" href="${item.link}">${item.title}</a>
      <span class="tag-label" style="margin:0;">${item.category}</span>
    </li>
  `).join("");

  // === PURPOSE: 7B. Render Related Websites (Section 8 — Asymmetric Brick-Wall Cards) ===
  document.getElementById("ecosystem-mount").innerHTML = HUB_DATA.ecosystem.map((site, idx) => `
    <a class="brick-card" href="${site.url}" target="_blank" rel="noopener noreferrer">
      <div class="brick-thumb-wrap">
        <img src="${site.image}" alt="${site.title}" class="brick-thumb" loading="lazy" decoding="async">
      </div>
      <div class="brick-body">
        <span class="brick-meta">SPACE ${String(idx + 1).padStart(2, "0")} · ${site.tag}</span>
        <h3>${site.title}</h3>
        <p class="brick-desc">${site.summary}</p>
        <span class="brick-cta">VISIT SPACE ↗</span>
      </div>
    </a>
  `).join("");

  

// === PURPOSE: 00B. Render In-Situ Photography of the Day (Daily Auto-Rotation + Lightbox Zoom) ===

  const potdConfig = window.PHOTO_OF_DAY_DATA || HUB_DATA.photoOfDay;

  const potdMount = document.getElementById("potd-mount");
  const potdStrip = document.getElementById("potd-strip");

  if (potdConfig && potdConfig.items && potdConfig.items.length && potdMount) {
    const photos = potdConfig.items;
    const now = new Date();
    const startOfYear = new Date(now.getFullYear(), 0, 0);
    const dayOfYear = Math.floor((now - startOfYear) / 86400000);
    const todayPhotoIdx = dayOfYear % photos.length;
    let potdIndex = todayPhotoIdx;

    function renderPotd() {
      const item = photos[potdIndex];
      const isToday = potdIndex === todayPhotoIdx;
      const numStr = String(potdIndex + 1).padStart(2, "0");
      const totalStr = String(photos.length).padStart(2, "0");
      document.getElementById("potd-counter").textContent = `${numStr} / ${totalStr}`;

      potdMount.innerHTML = `
        <figure class="potd-frame" id="potd-zoom-trigger" tabindex="0" role="button" aria-label="View ${item.title} full size">
          <img src="${item.image}" alt="${item.title}" class="potd-img" loading="lazy" decoding="async">
          <span class="potd-zoom-pill">VIEW FULL FRAME ↗</span>
        </figure>
        <div class="potd-info">
          <div class="potd-badges">
            ${isToday ? `<span class="potd-today-badge">TODAY'S SELECTION</span>` : ""}
            <span class="tag-label" style="margin:0;">${item.tag}</span>
          </div>
          <h3 class="potd-title">${item.title}</h3>
          <p class="potd-location">${item.location}</p>
          <p class="potd-caption">${item.caption}</p>
          <p class="potd-note">${item.note}</p>
          <div class="potd-foot-meta">
            <span>FRAME ${numStr} OF ${totalStr} ACTIVE</span>
            <span>ARCHIVE CAPACITY: ${potdConfig.capacity || 20} FRAMES</span>
          </div>
        </div>
      `;

      potdStrip.innerHTML = photos.map((p, idx) => `
        <button
          type="button"
          class="potd-dot ${idx === potdIndex ? "active" : ""} ${idx === todayPhotoIdx ? "is-today" : ""}"
          data-potd-idx="${idx}"
          title="${p.title}">
          ${String(idx + 1).padStart(2, "0")}
        </button>
      `).join("");

      const zoomEl = document.getElementById("potd-zoom-trigger");
      const openFull = () => {
        const specModal = document.getElementById("specimen-modal");
        if (!specModal) return;
        document.getElementById("specimen-img").src = item.image;
        document.getElementById("specimen-img").alt = item.title;
        document.getElementById("specimen-tag").textContent = `${item.tag} · ${item.location}`;
        document.getElementById("specimen-title").textContent = item.title;
        document.getElementById("specimen-note").textContent = item.note;
        specModal.showModal();
      };
      zoomEl.addEventListener("click", openFull);
      zoomEl.addEventListener("keydown", e => { if (e.key === "Enter") openFull(); });
    }

    renderPotd();

    document.getElementById("potd-next").addEventListener("click", () => {
      potdIndex = (potdIndex + 1) % photos.length;
      renderPotd();
    });
    document.getElementById("potd-prev").addEventListener("click", () => {
      potdIndex = (potdIndex - 1 + photos.length) % photos.length;
      renderPotd();
    });
    document.getElementById("potd-today").addEventListener("click", () => {
      potdIndex = todayPhotoIdx;
      renderPotd();
    });
    potdStrip.addEventListener("click", e => {
      const btn = e.target.closest("[data-potd-idx]");
      if (btn) {
        potdIndex = Number(btn.dataset.potdIdx);
        renderPotd();
      }
    });
  }

  // === PURPOSE: 02B. Render 30 Daily Nature Quotes (Auto-Selects by Day of Month) ===

  const quotes = window.NATURE_QUOTES_DATA || HUB_DATA.natureQuotes || [];

  const nqMount = document.getElementById("nq-mount");

  if (Array.isArray(quotes) && quotes.length && nqMount) {
    const todayQuoteIdx = (new Date().getDate() - 1) % quotes.length;
    let nqIndex = todayQuoteIdx;

    function renderQuote() {
      const q = quotes[nqIndex];
      const isToday = nqIndex === todayQuoteIdx;
      const numStr = String(nqIndex + 1).padStart(2, "0");
      const totalStr = String(quotes.length).padStart(2, "0");
      document.getElementById("nq-counter").textContent = `${numStr} / ${totalStr}`;

      nqMount.innerHTML = `
        <article class="nq-card glow-box">
          <div class="nq-top-meta">
            <span class="nq-day-pill">DAY ${q.day || numStr} OF ${totalStr} · ${q.theme}</span>
            ${isToday ? `<span class="nq-today-pill">TODAY'S REFLECTION</span>` : ""}
          </div>
          <div class="nq-mark" aria-hidden="true">“</div>
          <blockquote class="nq-text">${q.text}</blockquote>
          <hr class="nq-rule">
          <p class="nq-source">— ${q.source}</p>
        </article>
      `;
    }

    renderQuote();

    document.getElementById("nq-next").addEventListener("click", () => {
      nqIndex = (nqIndex + 1) % quotes.length;
      renderQuote();
    });
    document.getElementById("nq-prev").addEventListener("click", () => {
      nqIndex = (nqIndex - 1 + quotes.length) % quotes.length;
      renderQuote();
    });
    document.getElementById("nq-today").addEventListener("click", () => {
      nqIndex = todayQuoteIdx;
      renderQuote();
    });
    document.getElementById("nq-random").addEventListener("click", () => {
      let next = nqIndex;
      while (quotes.length > 1 && next === nqIndex) {
        next = Math.floor(Math.random() * quotes.length);
      }
      nqIndex = next;
      renderQuote();
    });
  }

  // === PURPOSE: 07B. Render About the Author Section ===
  const au = HUB_DATA.author;
  const authorMount = document.getElementById("author-mount");

  if (au && authorMount) {
    const portraitHtml = au.portrait
      ? `<img src="${au.portrait}" alt="${au.name}" class="author-photo" loading="lazy" decoding="async">`
      : `<div class="author-monogram" aria-hidden="true">${au.monogram || "NLH"}</div>`;

    authorMount.innerHTML = `
      <aside class="author-portrait-col">
        <div class="author-photo-wrap">
          ${portraitHtml}
        </div>
        <div class="author-plate">
          <strong class="author-name">${au.name}</strong>
          <span class="author-role">${au.role}</span>
          <span class="author-location">${au.location}</span>
        </div>
      </aside>

<article class="author-bio-col">
        <blockquote class="author-quote">${au.quote}</blockquote>
        <div class="author-paragraphs">
          ${au.bio.map(p => `<p>${p}</p>`).join("")}
        </div>
        ${au.lesson ? `<p class="author-lesson">${au.lesson}</p>` : ""}
        ${au.mantra ? `<div class="author-mantra">${au.mantra}</div>` : ""}
        <div class="author-tags" aria-label="Core areas of focus">
          ${au.focusAreas.map(tag => `<span class="author-tag">${tag}</span>`).join("")}
        </div>
        <div class="author-note">
          <span class="author-note-label">${au.noteLabel}</span>
          <p>${au.noteText}</p>
        </div>
      </article>

    `;
  }


// === PURPOSE: 8. Populate Footer Quote & Description ===
  document.getElementById("footer-quote").textContent = HUB_DATA.footer.quote;
  document.getElementById("footer-desc").textContent = HUB_DATA.footer.description;

  // === PURPOSE: 9. Build Field Compass Overlay Links ===
  const sections = [...document.querySelectorAll(".hub-section")];
  const compassLinks = document.getElementById("compass-links");

  sections.forEach(sec => {
    compassLinks.innerHTML += `
      <a class="compass-card" href="#${sec.id}">
        <strong>${sec.dataset.label}</strong>
      </a>
    `;
  });

  document.getElementById("compass-toggle").addEventListener("click", () => compassDialog.showModal());
  document.getElementById("compass-close").addEventListener("click", () => compassDialog.close());
  compassLinks.addEventListener("click", () => compassDialog.close());
  compassDialog.addEventListener("click", e => { if (e.target === compassDialog) compassDialog.close(); });
});