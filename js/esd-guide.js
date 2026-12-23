(function () {
  const ESD_GUIDE = {
    eyebrow: {
      en: "FIELD LITERACY STARTER · LOCAL OBSERVATION TO GLOBAL ACTION",
      ta: "கள அறிவாற்றல் வழிகாட்டி · உள்ளூர் உற்றுநோக்கலிலிருந்து உலகளாவிய செயல்பாட்டிற்கு"
    },
    title: {
      en: "ESD 2030 Mapping Guide for Young Observers",
      ta: "இளம் ஆய்வாளர்களுக்கான ESD 2030 வழிகாட்டி வரைபடம்"
    },
    intro: {
      en: "Global sustainability does not begin in distant conference halls—it begins the moment a young observer pauses outside their own doorstep. Use this field guide to connect everyday observations in your street, school, or village directly to our 550-card Planet in One Number archive, UNESCO ESD for 2030, and the UN Sustainable Development Goals.",
      ta: "உலகளாவிய நிலைத்தன்மை தொலைதூர மாநாட்டு அரங்குகளில் தொடங்குவதில்லை—ஒரு இளம் ஆய்வாளர் தன் வீட்டு வாசலுக்கு வெளியே நின்று இயற்கையைக் கவனிக்கும் கணத்திலேயே தொடங்குகிறது. உங்கள் தெரு, பள்ளி அல்லது கிராமத்தில் காணும் அன்றாட நிகழ்வுகளை நமது 550 அட்டைகள் கொண்ட 'Planet in One Number' தொகுப்பு, UNESCO ESD 2030 மற்றும் ஐ.நா. நிலைத்த வளர்ச்சி இலக்குகளுடன் (UN SDGs) இணைக்க இந்த வழிகாட்டியைப் பயன்படுத்துங்கள்."
    },
    paas: [
      {
        code: "PAA 1",
        nameEn: "Advancing Policy",
        nameTa: "கொள்கை முன்னேற்றம்",
        descEn: "Connecting everyday evidence to school rules, village panchayat resolutions, and public climate protection.",
        descTa: "அன்றாட அறிவியல் சான்றுகளைப் பள்ளி விதிகள், ஊராட்சித் தீர்மானங்கள் மற்றும் பொதுக் காலநிலைப் பாதுகாப்புடன் இணைத்தல்."
      },
      {
        code: "PAA 2",
        nameEn: "Transforming Learning Environments",
        nameTa: "கற்றல் சூழல்களை மாற்றுதல்",
        descEn: "Turning classrooms, school gardens, rooftops, and homes into living laboratories of zero-waste, water-wise habits.",
        descTa: "வகுப்பறைகள், பள்ளித் தோட்டங்கள், மொட்டை மாடிகள் மற்றும் வீடுகளைக் கழிவற்ற, நீர்-பாதுகாப்பு வாழும் ஆய்வகங்களாக மாற்றுதல்."
      },
      {
        code: "PAA 3",
        nameEn: "Building Capacities of Educators",
        nameTa: "ஆசிரியர்களின் திறன் மேம்பாடு",
        descEn: "Equipping teachers, parents, and village elders with verified bilingual numbers to guide curious discussions.",
        descTa: "ஆசிரியர்கள், பெற்றோர்கள் மற்றும் ஊர்ப் பெரியவர்களுக்கு நம்பகமான இருமொழித் தரவுகளை வழங்கி உரையாடல்களை வளப்படுத்துதல்."
      },
      {
        code: "PAA 4",
        nameEn: "Empowering & Mobilizing Youth",
        nameTa: "இளைஞர்களை வலுப்படுத்துதல்",
        descEn: "Moving young learners from eco-anxiety to confident Green Thinking and hands-on Green Skills.",
        descTa: "இளம் மாணவர்களைச் சூழல் அச்சத்திலிருந்து நம்பிக்கையான 'பசுமைச் சிந்தனை' மற்றும் நடைமுறை 'பசுமைத் திறன்களுக்கு' உயர்த்துதல்."
      },
      {
        code: "PAA 5",
        nameEn: "Accelerating Local-Level Actions",
        nameTa: "உள்ளூர் நடவடிக்கைகளை விரைவுபடுத்துதல்",
        descEn: "Protecting neighborhood ponds, native trees, pollinators, and local farmers right inside our own community.",
        descTa: "நம் சமூகத்திற்குள்ளேயே உள்ளூர் குளங்கள், நாட்டு மரங்கள், மகரந்தச் சேர்க்கையாளர்கள் மற்றும் விவசாயிகளைப் பாதுகாத்தல்."
      }
    ],
    sdgs: [
      { code: "SDG 2", en: "Zero Hunger — Millets, heirloom seeds & zero food waste", ta: "பசியின்மை — சிறுதானியங்கள், நாட்டு விதைகள் & உணவு விரயத் தடுப்பு" },
      { code: "SDG 4.7", en: "Quality Education — Nature literacy & Green Thinking for all", ta: "தரமான கல்வி — அனைவருக்கும் இயற்கை அறிவு & பசுமைச் சிந்தனை" },
      { code: "SDG 6", en: "Clean Water — Rainwater recharge, lakes & leak-free homes", ta: "தூய நீர் — மழைநீர் சேமிப்பு, ஏரிகள் & நீர்க்கசிவுத் தடுப்பு" },
      { code: "SDG 7", en: "Clean Energy — Daily sunlight, efficiency & zero waste heat", ta: "தூய ஆற்றல் — சூரிய ஒளி, மின் சிக்கனம் & வீண் வெப்பக் குறைப்பு" },
      { code: "SDG 11", en: "Sustainable Cities — Cool roofs, native shade & transit", ta: "நிலையான நகரங்கள் — குளிர் கூரைகள், நாட்டு மர நிழல் & பொதுப் போக்குவரத்து" },
      { code: "SDG 12", en: "Responsible Consumption — Repair, refill, reuse & e-waste care", ta: "பொறுப்பான நுகர்வு — பழுதுபார்த்தல், மறுபயன்பாடு & மின்-கழிவு மேலாண்மை" },
      { code: "SDG 13", en: "Climate Action — Cutting carbon & matching nature's clock", ta: "காலநிலை நடவடிக்கை — கார்பன் குறைப்பு & இயற்கைக் கடிகாரத்தோடு இணைதல்" },
      { code: "SDG 14", en: "Life Below Water — Plastic-free drains, reefs & mangroves", ta: "நீர்வாழ் உயிர்கள் — பிளாஸ்டிக்கற்ற வடிகால், பவளப்பாறை & சதுப்புநிலம்" },
      { code: "SDG 15", en: "Life on Land — Living soil, pollinators, birds & sacred groves", ta: "நிலவாழ் உயிர்கள் — உயிருள்ள மண், தேனீக்கள், பறவைகள் & கோவில் காடுகள்" }
    ],
    steps: [
      {
        num: "01",
        phaseEn: "KNOW · Observe One Living Signal",
        phaseTa: "அறிதல் · ஒரு உயிருள்ள அறிகுறியைக் கவனியுங்கள்",
        bodyEn: "Step outside for 5 quiet minutes without a screen. Notice one real detail—a shaded neem tree, a dripping tap, a bee on a balcony flower, or a tangled charger in a drawer. Open Planet in One Number and match your observation to 1 verified card.",
        bodyTa: "திரையின்றி 5 அமைதியான நிமிடங்கள் வெளியே நில்லுங்கள். நிழல் தரும் வேப்ப மரம், சொட்டும் குழாய், பூவில் அமரும் தேனீ அல்லது பழைய சார்ஜர் என ஒரு உண்மையான காட்சியைக் கவனித்து, 'Planet in One Number' தொகுப்பில் அதற்குப் பொருந்தும் 1 அட்டையைத் தேர்ந்தெடுங்கள்."
      },
      {
        num: "02",
        phaseEn: "THINK · Map the Connections",
        phaseTa: "சிந்தித்தல் · தொடர்புகளை வரைபடமாக்குங்கள்",
        bodyEn: "Read the card's UNESCO PAA and UN SDG tags, then ask two Second-Thought questions in your notebook: (1) Where did this resource come from, and where does it go? (2) Which plants, animals, or neighbors share this exact system with me?",
        bodyTa: "அந்த அட்டையின் UNESCO PAA மற்றும் UN SDG குறியீடுகளைப் படித்து, உங்கள் குறிப்பேட்டில் இரு கேள்விகளை எழுதுங்கள்: (1) இந்த வளம் எங்கிருந்து வந்தது, எங்கே செல்கிறது? (2) எந்தத் தாவரங்கள், உயிரினங்கள் அல்லது அண்டை வீட்டார் இந்த அமைப்பை என்னோடு பகிர்ந்துகொள்கிறார்கள்?"
      },
      {
        num: "03",
        phaseEn: "DO · Run a 7-Day Local Micro-Action",
        phaseTa: "செய்தல் · 7 நாள் உள்ளூர் சிறு நடவடிக்கையைத் தொடங்குங்கள்",
        bodyEn: "Choose the card's Call to Action (CTA) and practice it for one full week at home or school. Measure one simple outcome—liters saved, grams of food rescued, native plants added, or devices kept running—and share what worked with one friend or elder.",
        bodyTa: "அட்டையில் உள்ள செயல் அழைப்பை (CTA) தேர்ந்தெடுத்து, வீட்டிலோ பள்ளியிலோ ஒரு முழு வாரம் பின்பற்றுங்கள். சேமித்த நீர், தவிர்த்த உணவு விரயம் அல்லது நட்ட நாட்டுச் செடி என ஒரு எளிய மாற்றத்தைப் பதிவு செய்து, அதை ஒரு நண்பரிடமோ பெரியவரிடமோ பகிருங்கள்."
      }
    ],
    matrix: [
      {
        pillarEn: "🌍 01 Climate / Carbon (CC-01–150)",
        pillarTa: "🌍 01 காலநிலை / கார்பன் (CC-01–150)",
        tags: "SDG 13, 11, 7 · PAA 1, 2, 4",
        actionEn: "Noon Shade Test: Compare the heat of bare asphalt vs. tree shade with your hand, and map 3 spots on your street that need native shade trees.",
        actionTa: "மதிய நிழல் சோதனை: வெறும் தார்ச் சாலை மற்றும் மர நிழலின் வெப்ப வேறுபாட்டை உணர்ந்து, உங்கள் தெருவில் நாட்டு மர நிழல் தேவைப்படும் 3 இடங்களைக் குறித்துக்கொள்ளுங்கள்."
      },
      {
        pillarEn: "💧 02 Water (WA-01–100)",
        pillarTa: "💧 02 நீர் (WA-01–100)",
        tags: "SDG 6, 13, 14 · PAA 2, 4, 5",
        actionEn: "Raindrop Trace: Follow where rooftop rain flows during a shower—does it recharge your soil or rush into a gutter? Check and fix 1 dripping tap.",
        actionTa: "மழைத்துளி தடம்: உங்கள் மொட்டை மாடி மழைநீர் மண்ணிற்குள் இறங்குகிறதா அல்லது சாக்கடைக்குச் செல்கிறதா எனக் கவனித்து, சொட்டும் 1 குழாயைச் சரிசெய்யுங்கள்."
      },
      {
        pillarEn: "⛏️ 03 Materials / Resources (MR-01–100)",
        pillarTa: "⛏️ 03 பொருட்கள் / வளங்கள் (MR-01–100)",
        tags: "SDG 12, 9, 11 · PAA 2, 4, 5",
        actionEn: "1-Day 3-Bin & Drawer Audit: Separate Wet, Dry, and E-Waste cleanly at home, and rescue 1 broken item through a local repair shop instead of replacing it.",
        actionTa: "1-நாள் பிரிப்புத் தணிக்கை: ஈரம், உலர் மற்றும் மின்-கழிவைத் தனியாகப் பிரித்து, பழுதடைந்த 1 பொருளைப் புதிதாக வாங்காமல் உள்ளூர் கடையில் பழுதுபாருங்கள்."
      },
      {
        pillarEn: "☀️ 04 Energy / Earth Systems (EE-01–100)",
        pillarTa: "☀️ 04 ஆற்றல் / புவி அமைப்புகள் (EE-01–100)",
        tags: "SDG 7, 4, 13 · PAA 2, 3, 4",
        actionEn: "60-Second Red-Light Sweep: Switch off idle chargers, TVs, and set-top boxes at the wall socket nightly, and open windows for morning daylight & breeze.",
        actionTa: "60-விநாடி மின் பரிசோதனை: இரவில் தேவையற்ற சார்ஜர்கள் மற்றும் செட்-டாப் பாக்ஸ்களைச் சுவர் சுவிட்சில் அணைத்து, காலையில் இயற்கை ஒளியையும் காற்றையும் பயன்படுத்துங்கள்."
      },
      {
        pillarEn: "🐝 05 Biodiversity (BD-01–100)",
        pillarTa: "🐝 05 பல்லுயிர் வளம் (BD-01–100)",
        tags: "SDG 15, 14, 2 · PAA 2, 3, 5",
        actionEn: "5-Neighbor Walk: Identify 5 native plants, birds, or insects near your home, set out a shallow pebble water dish for bees/birds, and eat 1 local millet meal.",
        actionTa: "5-அண்டை உயிர் நடை: வீட்டைச் சுற்றியுள்ள 5 நாட்டுத் தாவரங்கள் அல்லது பறவைகளை அறிந்து, தேனீ-பறவைகளுக்குக் கூழாங்கல் நீர் கிண்ணம் வைத்து, 1 சிறுதானிய உணவு உண்ணுங்கள்."
      }
    ],
    pledge: {
      titleEn: "The Young Observer's Pledge",
      titleTa: "இளம் ஆய்வாளரின் உறுதிமொழி",
      textEn: "“I will look closely before I judge, learn directly from living nature, question careless waste, and turn one verified truth into one kind, practical action in my own street every week.”",
      textTa: "“அவசரப்பட்டு முடிவெடுக்கும் முன் ஆழ்ந்து கவனிப்பேன்; உயிருள்ள இயற்கையிடமிருந்து நேரடியாகக் கற்பேன்; வீண் விரயத்தைக் கேள்வி கேட்பேன்; ஒவ்வொரு வாரமும் ஒரு நம்பகமான அறிவியல் உண்மையை என் தெருவில் அன்பான நடைமுறைச் செயலாக மாற்றுவேன்.”"
    }
  };

  let currentLang = "both";

  function bi(en, ta, tag = "p", cls = "") {
    const c = cls ? ` class="${cls}"` : "";
    if (currentLang === "en") return `<${tag}${c}>${en}</${tag}>`;
    if (currentLang === "ta") return `<${tag}${c} lang="ta">${ta}</${tag}>`;
    return `<${tag}${c}>${en}</${tag}><${tag} class="${cls ? cls + " " : ""}esd-ta" lang="ta">${ta}</${tag}>`;
  }

  function renderGuide() {
    const mount = document.getElementById("esd-guide-body");
    if (!mount) return;

    const paaCards = ESD_GUIDE.paas.map(p => `
      <div class="esd-card">
        <span class="esd-code">${p.code}</span>
        ${bi(p.nameEn, p.nameTa, "h4", "esd-card-title")}
        ${bi(p.descEn, p.descTa, "p", "esd-card-text")}
      </div>
    `).join("");

    const sdgTags = ESD_GUIDE.sdgs.map(s => `
      <div class="esd-sdg-row">
        <span class="esd-sdg-code">${s.code}</span>
        <div class="esd-sdg-desc">${bi(s.en, s.ta, "span", "")}</div>
      </div>
    `).join("");

    const stepCards = ESD_GUIDE.steps.map(st => `
      <div class="esd-step">
        <div class="esd-step-num">${st.num}</div>
        <div class="esd-step-content">
          ${bi(st.phaseEn, st.phaseTa, "h4", "esd-step-title")}
          ${bi(st.bodyEn, st.bodyTa, "p", "esd-step-text")}
        </div>
      </div>
    `).join("");

    const tableRows = ESD_GUIDE.matrix.map(row => `
      <tr>
        <td>${bi(row.pillarEn, row.pillarTa, "div", "esd-tbl-pillar")}</td>
        <td><span class="esd-tbl-tags">${row.tags}</span></td>
        <td>${bi(row.actionEn, row.actionTa, "div", "esd-tbl-action")}</td>
      </tr>
    `).join("");

    mount.innerHTML = `
      <header class="esd-head">
        ${bi(ESD_GUIDE.eyebrow.en, ESD_GUIDE.eyebrow.ta, "p", "esd-eyebrow")}
        <h2 id="esd-guide-title" class="esd-title">${ESD_GUIDE.title.en}</h2>
        ${currentLang !== "en" ? `<p class="esd-title-ta" lang="ta">${ESD_GUIDE.title.ta}</p>` : ""}
        ${bi(ESD_GUIDE.intro.en, ESD_GUIDE.intro.ta, "p", "esd-intro")}
      </header>

      <section class="esd-section">
        ${bi("PART 01 · How to Read UNESCO ESD 2030 Priority Action Areas (PAA 1–5)", "பகுதி 01 · UNESCO ESD 2030 முன்னுரிமை செயல்பாட்டுப் பகுதிகள் (PAA 1–5)", "h3", "esd-sec-title")}
        <div class="esd-paa-grid">${paaCards}</div>
      </section>

      <section class="esd-section">
        ${bi("PART 02 · Core UN SDGs Mapped Across Our 550 Cards", "பகுதி 02 · நமது 550 அட்டைகளில் இணைக்கப்பட்டுள்ள முக்கிய UN SDGs", "h3", "esd-sec-title")}
        <div class="esd-sdg-grid">${sdgTags}</div>
      </section>

      <section class="esd-section">
        ${bi("PART 03 · The 3-Step Local Field Protocol (KNOW · THINK · DO)", "பகுதி 03 · 3-படி உள்ளூர் கள வரைபட முறை (அறிதல் · சிந்தித்தல் · செய்தல்)", "h3", "esd-sec-title")}
        <div class="esd-steps">${stepCards}</div>
      </section>

      <section class="esd-section">
        ${bi("PART 04 · 5-Pillar Starter Map (Zero-Cost 15-Minute Local Actions)", "பகுதி 04 · 5-தூண் தொடக்க அட்டவணை (செலவற்ற 15-நிமிட உள்ளூர் செயல்கள்)", "h3", "esd-sec-title")}
        <div class="esd-table-wrap">
          <table class="esd-table">
            <thead>
              <tr>
                <th>${currentLang === "ta" ? "தூண் & அட்டைகள்" : "Pillar & Cards"}</th>
                <th>${currentLang === "ta" ? "முக்கிய இலக்குகள்" : "Primary Tags"}</th>
                <th>${currentLang === "ta" ? "15-நிமிட உள்ளூர் களச் செயல்" : "15-Minute Local Field Action"}</th>
              </tr>
            </thead>
            <tbody>${tableRows}</tbody>
          </table>
        </div>
      </section>

      <section class="esd-pledge">
        ${bi(ESD_GUIDE.pledge.titleEn, ESD_GUIDE.pledge.titleTa, "h3", "esd-pledge-title")}
        ${bi(ESD_GUIDE.pledge.textEn, ESD_GUIDE.pledge.textTa, "blockquote", "esd-pledge-quote")}
        <div class="esd-pledge-foot">
          <a href="#planet-in-one-number" class="ghost-btn esd-jump-btn">EXPLORE ALL 550 CARDS →</a>
        </div>
      </section>
    `;
  }

  function openGuide() {
    const dialog = document.getElementById("esd-guide-dialog");
    if (!dialog) return;
    renderGuide();
    if (!dialog.open) dialog.showModal();
    const body = document.getElementById("esd-guide-body");
    if (body) body.scrollTop = 0;
  }

  function closeGuide() {
    const dialog = document.getElementById("esd-guide-dialog");
    if (dialog && dialog.open) dialog.close();
  }

  document.addEventListener("DOMContentLoaded", () => {
    const dialog = document.getElementById("esd-guide-dialog");
    if (!dialog) return;

    document.getElementById("esd-guide-close")?.addEventListener("click", closeGuide);
    document.getElementById("esd-guide-print")?.addEventListener("click", () => window.print());

    dialog.addEventListener("click", (e) => {
      if (e.target === dialog) closeGuide();
    });

    dialog.querySelectorAll(".esd-lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentLang = btn.dataset.esdLang || "both";
        dialog.querySelectorAll(".esd-lang-btn").forEach((b) => b.classList.toggle("is-active", b === btn));
        renderGuide();
      });
    });

    // Global delegated trigger: intercepts Latest Additions link, custom buttons, and in-modal jump link
    document.addEventListener("click", (e) => {
      const trigger = e.target.closest('a[href="#esd-mapping-guide"], [data-open-esd-guide]');
      if (trigger) {
        e.preventDefault();
        openGuide();
        return;
      }
      if (e.target.closest(".esd-jump-btn")) {
        closeGuide();
      }
    });
  });
})();