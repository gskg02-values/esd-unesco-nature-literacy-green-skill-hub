/* === PURPOSE: Master Homepage Database for THE NATURE LEARNING HUB ===
   Holds homepage structure, texts, and pathway planning targets.
   Individual pathway learning cards now live in js/pathways/pathway01.js ... pathway08.js */

const HUB_DATA = {

  // === TOP MANIFESTO DATA: Two Core Statement Boxes + Full-Width Root Banner (Above The Interview) ===
  manifesto: {
    statementBox: {
      body: "We make nature-based knowledge accessible to everyone, cultivating Green Thinking through quality inclusive education and preparing the foundation for tomorrow's Green Skills.",
      tagline: "GREEN THINKING TODAY. GREEN SKILLS TOMORROW."
    },
    pillarsBox: [
      {
        label: "OUR PHILOSOPHY",
        statement: "NATURE IS OUR LIVING CLASSROOM.",
        tone: "emerald"
      },
      {
        label: "OUR EDUCATIONAL PRINCIPLE",
        statement: "GREEN THINKING BEFORE GREEN SKILLS.",
        tone: "ink"
      },
      {
        label: "OUR FUTURE ASPIRATION",
        statement: "CULTIVATE THE ROOT. EMPOWER THE FUTURE.",
        tone: "emerald"
      }
    ],
    rootBanner: {
      line1: "THE ROOT IS EDUCATION.",
      line2: "THE FOUNDATION IS GREEN THINKING.",
      line3: "THE OUTCOME IS GREEN SKILLS.",
      subline: "A BETTER WAY TO LEARN. A RESPONSIBLE WAY TO LIVE.",
      closing: "FOR PLANET • FOR FUTURE"
    }
  },

  // === SECTION 1A DATA: The Green Thinking Framework (Above 8×6 Pathways Matrix) ===
  framework: {
    heading: "The Complete Educational Architecture",
    subtitle: "We have three different layers. They should work together, not compete with each other.",
    diagramTitle: "THE GREEN THINKING FRAMEWORK",
    purpose: {
      kicker: "THE PURPOSE",
      title: "GREEN THINKING",
      caption: "The foundation for tomorrow's Green Skills"
    },
    principlesTitle: "FOUR FOUNDATIONAL PRINCIPLES",
    principles: [
      { num: "01", title: "Natural Literacy", desc: "Understand nature." },
      { num: "02", title: "Climate Literacy", desc: "Understand climate." },
      { num: "03", title: "Sustainability Thinking", desc: "Understand connections and consequences." },
      { num: "04", title: "Responsible Action", desc: "Translate understanding into practice." }
    ],
    outcomesTitle: "THREE LEARNING OUTCOMES — OUR KRAs",
    outcomes: [
      { word: "KNOW", sub: "Understand" },
      { word: "THINK", sub: "Question" },
      { word: "DO", sub: "Apply" }
    ],
    destination: {
      title: "GREEN SKILLS",
      desc: "The capacity to make informed, responsible and sustainable decisions."
    }
  },

  // === PROLOGUE DATA: THE INTERVIEW (4-Part Narrative with 1526x860 Image Slots) ===
  interview: {
    part1: {
      title: "THE INTERVIEW",
      subtitle: "1. A CONVERSATION THAT MATTERS",
      image: "images/interview-1.jpg",
      imageAlt: "Employer and job seeker conversing across an interview desk",
      dialogue: [
        { speaker: "Employer", role: "employer", text: "Good morning! What skills do you bring to our organisation?" },
        { speaker: "Job Seeker", role: "seeker", text: "Good morning! I have a degree, computer knowledge, communication skills and problem-solving abilities." },
        { speaker: "Employer", role: "employer", text: "Impressive! Do you also have Green Skills?" },
        { speaker: "Job Seeker", role: "seeker", text: "Green skills? Sorry, is that a new software package? Should I add it to my resume?" },
        { speaker: "Employer", role: "employer", text: "(Smiles) No! I am asking whether you understand resource efficiency, environmental responsibility, climate challenges and sustainable practices." },
        { speaker: "Job Seeker", role: "seeker", text: "Well... I studied environmental science as one subject. But honestly, I never thought it would be relevant to my job." },
        { speaker: "Employer", role: "employer", text: "That's interesting. We are looking for someone who can do the job without overlooking its impact on resources, people and the environment." },
        { speaker: "Job Seeker", role: "seeker", text: "But nobody really taught us to think that way!" },
        { speaker: "Employer", role: "employer", text: "And perhaps that is the skill gap we should both be talking about." },
        { speaker: "Job Seeker", role: "seeker", text: "Wait! So, you are looking for Green Skills, but I was never properly prepared to develop Green Thinking?" },
        { speaker: "Employer", role: "employer", text: "Exactly. Perhaps the missing lesson begins much earlier than this interview." }
      ],
      pauseLine1: "BOTH ARE SEARCHING.",
      pauseLine2: "BUT SOMETHING IS MISSING."
    },

    part2: {
      heading: "WHO MISSED THE LESSON?",
      questions: [
        "The job seeker who wasn't prepared?",
        "The employer who expects more?",
        "Or the education system that missed the connection?"
      ],
      closing: "MAYBE THE GAP BEGINS MUCH EARLIER."
    },

    part3: {
      image: "images/interview-2.jpg",
      imageAlt: "Young green tree with deep branching roots visible beneath soil layers",
      heading: "GREEN THINKING BEFORE GREEN SKILLS",
      intro: "Green skills cannot be developed merely by adding another subject to a syllabus or another certificate to a resume.",
      listLead: "The foundation must begin with education that cultivates:",
      pillars: [
        "Understanding of nature and natural systems.",
        "Awareness of environmental consequences.",
        "Critical and interconnected thinking.",
        "Resource responsibility.",
        "The ability to make informed decisions."
      ],
      sdgLead: "This is where SDG 4 becomes the enabler.",
      sdgBody: "Quality inclusive education should cultivate Green Thinking today, so that individuals, communities and future professionals can develop Green Skills tomorrow."
    },

    part4: {
      heading: "GREEN THINKING",
      subheading: "The Root of Tomorrow's Green Skills",
      image: "images/interview-3.jpg",
      imageAlt: "Sunlit tree rooted deeply in living soil",
      question: "Can we learn to think differently by learning from nature?",
      body: "Explore nature's intelligence, understand scientific evidence, question conventional thinking and connect what we learn with the challenges of tomorrow.",
      statement: "NATURE IS OUR LIVING CLASSROOM.",
      ribbon: "Quality Education • Green Thinking • Green Skills • Sustainable Future"
    }
  },

  // === FOUNDATION FOLIO DATA: ABOUT THIS SPACE, OUR VISION & OUR MISSION ===
  foundation: {
    about: {
      kicker: "01 / PLATFORM FOUNDATION",
      title: "ABOUT THIS SPACE",
      subtitle: "Why Does This Space Matter?",
      blocks: [
        {
          type: "paragraphs",
          items: [
            "A degree may open the door to employment. Professional knowledge may help someone perform a job. Technical skills may help someone advance in a career.",
            "But are we equally preparing people to understand the environmental and social consequences of the work they do?",
            "Today, sustainability is widely discussed. Climate change, resource depletion, pollution, biodiversity loss and ocean warming are increasingly recognised as global challenges.",
            "Yet understanding these challenges, questioning their underlying connections and translating that understanding into everyday decisions remain essential learning needs.",
            "This is where we believe education has a greater role to play."
          ]
        },
        {
          type: "highlight",
          text: "Green Skills cannot be cultivated through skills training alone. Their foundation must begin with Green Thinking."
        },
        {
          type: "paragraphs",
          items: [
            "And Green Thinking needs to be cultivated through meaningful, quality and inclusive education."
          ]
        },
        {
          type: "heading",
          text: "What Makes This Space Different?"
        },
        {
          type: "numberedList",
          items: [
            { title: "1. Nature is our Living Classroom", detail: "Rather than treating nature merely as an environmental subject, we explore it as a source of knowledge, intelligence, engineering and interconnected systems." },
            { title: "2. Beyond Information Sharing", detail: "We do not want learners to simply collect facts and figures. We encourage them to observe, question, understand, connect, think and apply." },
            { title: "3. Connecting Nature with Human Challenges", detail: "From natural resource management to climate change, ocean warming, biodiversity and responsible consumption, we connect natural understanding with the realities of human development." },
            { title: "4. Green Thinking Before Green Skills", detail: "We believe the ability to think sustainably must develop alongside academic and professional learning. Green Skills become more meaningful when supported by environmental understanding and responsible thinking." },
            { title: "5. Learning Without Barriers", detail: "Knowledge should not be restricted by language, location, financial resources or access to expensive learning environments. We aim to provide free, accessible and inclusive educational resources for everyone." },
            { title: "6. From Observation to Application", detail: "Our learning materials combine original nature observations, scientific evidence, numerical insights, natural engineering and sustainability perspectives. Each offers a different opportunity to develop curiosity and understanding." }
          ]
        },
        {
          type: "heading",
          text: "Our Educational Commitment"
        },
        {
          type: "paragraphs",
          items: [
            "This space is designed to contribute to UN Sustainable Development Goal 4 — Quality Education — as an educational foundation for understanding and advancing the wider Sustainable Development Goals.",
            "We align our educational approach with UNESCO's Education for Sustainable Development: Towards achieving the SDGs (ESD for 2030), particularly its emphasis on empowering learners with the knowledge, skills, values and attitudes needed to make informed decisions and take responsible action."
          ]
        },
        {
          type: "heading",
          text: "What We Hope to Cultivate"
        },
        {
          type: "paragraphs",
          items: [
            "Not just learners who know about nature. But individuals who understand its interconnectedness.",
            "Not just professionals with technical abilities. But professionals who recognise their responsibilities.",
            "Not just awareness of sustainability. But the thinking that makes sustainability possible."
          ]
        }
      ],
      closing: "Because Green Thinking is not an additional skill to learn tomorrow. It is the foundation that education must cultivate today."
    },

    vision: {
      kicker: "02 / LONG-HORIZON DIRECTION",
      title: "OUR VISION",
      subtitle: "Cultivate Green Thinking. Empower Tomorrow.",
      blocks: [
        {
          type: "paragraphs",
          items: [
            "A future where quality inclusive education goes beyond textbooks and information-sharing to cultivate environmental understanding, critical thinking and responsible decision-making.",
            "We envision a generation that does not merely learn about sustainability but understands its importance, recognises its connections with everyday life and applies that understanding to the challenges of tomorrow."
          ]
        }
      ],
      closing: "Green Thinking today. Green Skills tomorrow. A sustainable future for generations to come."
    },

    mission: {
      kicker: "03 / GUIDING COMMITMENTS",
      title: "OUR MISSION",
      subtitle: "To make nature-based knowledge, scientific understanding and sustainability education freely accessible, inclusive and meaningful to learners everywhere.",
      blocks: [
        {
          type: "heading",
          text: "We Aim To"
        },
        {
          type: "numberedList",
          items: [
            { title: "1. Make Nature the Living Classroom", detail: "Use nature's intelligence, natural systems, structures and processes as a foundation for learning." },
            { title: "2. Cultivate Green Thinking", detail: "Encourage curiosity, observation, questioning, critical thinking and an understanding of the connections between nature and human activities." },
            { title: "3. Connect Learning with Reality", detail: "Translate climate science, environmental evidence and sustainability challenges into simple, relatable and meaningful learning experiences." },
            { title: "4. Bridge Education and Action", detail: "Help learners connect knowledge with responsible decisions, practical applications and the development of Green Skills." },
            { title: "5. Make Learning Inclusive", detail: "Provide accessible, affordable, multilingual and low-data educational resources for different ages, backgrounds and learning environments." },
            { title: "6. Contribute to Sustainable Development", detail: "Support the educational ambitions of UN SDG 4 and its wider application across SDGs 11, 12, 13, 14 and 15, in alignment with UNESCO's ESD for 2030 framework." }
          ]
        }
      ],
      closing: "Our purpose is not merely to share knowledge, but to cultivate the thinking that makes responsible action possible."
    }
  },

  // === SECTION 1 DATA: Our Philosophy ===
  philosophy: {
    lead: "Nature is the living classroom.",
    summary: "Before textbooks existed, leaves demonstrated hydraulic geometry, seeds practiced patience, and ecosystems perfected zero-waste circularity. Green Skills begin with Green Thinking."
  },


// === SECTION 1C DATA: Our Central Philosophy (Placed Directly Below 01 / LIVING CLASSROOM) ===
  centralPhilosophy: {
    opening: {
      eyebrow: "WHY THIS PLATFORM EXISTS",
      lead: "We are not building a website to showcase nature-related content. We are building an educational platform to address a gap in how sustainability is understood and learned.",
      subnote: "This is the foundation we establish for the initiative.",
      thoughtKicker: "OUR CENTRAL THOUGHT",
      thoughtText: "Green Thinking must be cultivated through Quality Inclusive Education today. Green Skills must emerge from that thinking tomorrow."
    },

    cascade: {
      kicker: "01 · OUR CENTRAL PHILOSOPHY",
      title: "GREEN THINKING",
      subtitle: "The Root of Tomorrow's Green Skills",
      image: "images/philosophy.jpg",   // Place your image here or change the filename
      imageAlt: "Green Thinking — The Root of Tomorrow's Green Skills",
      stages: [

        {
          label: "THE ROOT",
          headline: "Quality Inclusive Education (SDG 4)",
          detail: "Cultivating environmental understanding, critical thinking, responsibility and awareness."
        },
        {
          label: "THE FOUNDATION",
          headline: "Green Thinking",
          detail: "Understanding the connections between nature, human activities, resources and the future."
        },
        {
          label: "THE OUTCOME",
          headline: "Green Skills",
          detail: "The ability to apply knowledge through responsible decisions, innovation and sustainable practices."
        }
      ],
      horizonTitle: "SUSTAINABLE FUTURE",
      horizonDesc: "Contributing to the entire UN Sustainable Development Goals framework."
    },

    distinctions: {
      items: [
        {
          kicker: "ONE DISTINCTION MATTERS · GREEN THINKING",
          text: "Green Thinking is not simply knowing about environmental problems. It is developing the ability to think about consequences, connections, resources and continuity before making decisions."
        },
        {
          kicker: "BROADER CAPABILITY · GREEN SKILLS",
          text: "Green Skills should not be reduced to employment skills alone. They also include practical, social, cognitive and problem-solving capabilities."
        }
      ],
      bridgeText: "Our six divisions are not the ultimate purpose of the website. They should be the learning instruments through which we cultivate Green Thinking."
    },

    journey: {
      kicker: "A SIX-STEP LEARNING JOURNEY",
      heading: "THE GREEN THINKING LEARNING JOURNEY",
      tagline: "Education beyond information sharing",
      steps: [
        { num: "01", title: "OBSERVE", desc: "Discover nature and its working principles." },
        { num: "02", title: "QUESTION", desc: "Develop curiosity and challenge assumptions." },
        { num: "03", title: "UNDERSTAND", desc: "Connect observations with science and evidence." },
        { num: "04", title: "CONNECT", desc: "Recognise relationships between nature, society and human activities." },
        { num: "05", title: "THINK", desc: "Evaluate choices, consequences and responsibilities." },
        { num: "06", title: "APPLY", desc: "Translate understanding into responsible action and practical skills." }
      ]
    },

    pillars: {
      kicker: "FOUR PILLARS OF THE PLATFORM",
      heading: "Four Educational Pillars",
      intro: "We built the website around four educational pillars.",
      rows: [
        { num: "01", pillar: "Nature Literacy", purpose: "Understand nature's systems", outcome: "Scientific understanding" },
        { num: "02", pillar: "Climate Literacy", purpose: "Understand environmental changes", outcome: "Climate awareness" },
        { num: "03", pillar: "Sustainability Thinking", purpose: "Understand interconnected consequences", outcome: "Critical thinking" },
        { num: "04", pillar: "Responsible Action", purpose: "Translate understanding into practice", outcome: "Green skills" }
      ]
    },

    closingCrest: {
      title: "GREEN THINKING BEFORE GREEN SKILLS",
      subtitle: "Cultivate the Root. Empower the Future."
    }
  },


  // === SECTION 1R DATA: Bilingual Reflection Quote (Left) & Know · Think · Act Cycle (Right) ===
  livingCycle: {
    kicker: "BILINGUAL REFLECTION · இருமொழி சிந்தனை",
    quoteEn: "“When we truly observe nature, knowledge awakens; when we reflect upon it, green thinking takes root; when we live by it, every daily action protects tomorrow.”",
    quoteTa: "“இயற்கையை ஆழ்ந்து நோக்கும்போது அறிவு மலர்கிறது; அதைச் சிந்திக்கும்போது பசுமைச் சிந்தனை வேரூன்றுகிறது; அதை வாழ்வில் கடைப்பிடிக்கும்போது நம் தினசரி செயல் நாளைய உலகைக் காக்கிறது.”",
    caption: "Learning from nature is not a moment of reading—it is a continuous daily cycle.",
    cycleEn: "KNOW · THINK · ACT",
    cycleTa: "அறிவு · சிந்தனை · தினசரி செயல்",
    // Optional: Leave blank "" to render the ultra-light animated inline SVG.
    // Or put "images/know-think-act.png" if you prefer your static image file instead.
    imageOverride: ""
  },

  // === SECTION 1B DATA: 8 Constant Pathways × 6 Constant Divisions (Flexible Resource Targets) ===
  // Actual learning cards for each pathway load on-demand from js/pathways/pathway01.js ... pathway08.js
  pathways: [
    {
      id: "01",
      title: "Nature & Natural Intelligence",
      subjects: "Adaptation, regeneration, natural engineering",
      image: "images/path-01.jpg",
      connections: [
        { divId: "01", short: "Minute", targetCount: 10, insight: "Rapid leaf-folding, adaptive plant reflexes, and micro-discoveries observed in real time." },
        { divId: "02", short: "Numbers", targetCount: 10, insight: "Golden ratios, branching efficiency metrics, and biological regeneration timelines." },
        { divId: "03", short: "Engineering", targetCount: 10, insight: "Self-healing bark, structural leaf venation, and passive thermal geometry." },
        { divId: "04", short: "Inspirations", targetCount: 10, insight: "Seeds, roots, and tendrils adapting silently to light and obstacles." },
        { divId: "05", short: "Lessons", targetCount: 10, insight: "Why living systems optimize for resilience rather than excess." },
        { divId: "06", short: "Future", targetCount: 10, insight: "Applying biomimicry and natural intelligence to sustainable innovation." }
      ]
    },
    {
      id: "02",
      title: "Climate & Global Warming",
      subjects: "GHG emissions, carbon footprint, extreme heat",
      image: "images/path-02.jpg",
      connections: [
        { divId: "01", short: "Minute", targetCount: 10, insight: "Micro-climate cooling beneath a single tree canopy versus bare concrete." },
        { divId: "02", short: "Numbers", targetCount: 10, insight: "Atmospheric CO₂ concentration trends, global anomalies, and heatwave records." },
        { divId: "03", short: "Engineering", targetCount: 10, insight: "Natural carbon sinks, stomatal regulation, and evaporative cooling mechanics." },
        { divId: "04", short: "Inspirations", targetCount: 10, insight: "Desert flora thriving under intense solar load with minimal water loss." },
        { divId: "05", short: "Lessons", targetCount: 10, insight: "Understanding planetary thresholds, feedback loops, and atmospheric balance." },
        { divId: "06", short: "Future", targetCount: 10, insight: "Decarbonization, climate literacy, and everyday carbon-footprint stewardship." }
      ]
    },
    {
      id: "03",
      title: "Oceans & Marine Ecosystems",
      subjects: "Ocean warming, coral bleaching, marine heatwaves",
      image: "images/path-03.jpg",
      connections: [
        { divId: "01", short: "Minute", targetCount: 10, insight: "Coral discovery — living reefs built by microscopic polyps." },
        { divId: "02", short: "Numbers", targetCount: 10, insight: "Ocean temperature evidence and marine heatwave frequency data." },
        { divId: "03", short: "Engineering", targetCount: 10, insight: "Coral ecosystem relationships, reef wave-breaking geometry, and calcification." },
        { divId: "04", short: "Inspirations", targetCount: 10, insight: "Natural interdependence between coral polyps and symbiotic algae." },
        { divId: "05", short: "Lessons", targetCount: 10, insight: "Ecosystem balance and how fragile thermal thresholds affect marine life." },
        { divId: "06", short: "Future", targetCount: 10, insight: "Ocean warming, blue carbon protection, and SDG 14 climate action." }
      ]
    },
    {
      id: "04",
      title: "Water & Food Security",
      subjects: "Water cycles, drought, agriculture, food systems",
      image: "images/path-04.jpg",
      connections: [
        { divId: "01", short: "Minute", targetCount: 10, insight: "Morning dew capture and moisture harvesting on grass blades." },
        { divId: "02", short: "Numbers", targetCount: 10, insight: "Freshwater scarcity ratios, soil moisture retention, and crop water footprints." },
        { divId: "03", short: "Engineering", targetCount: 10, insight: "Root capillary networks, watershed percolation, and living soil sponges." },
        { divId: "04", short: "Inspirations", targetCount: 10, insight: "Pollinators, nitrogen-fixing legumes, and drought-hardy native crops." },
        { divId: "05", short: "Lessons", targetCount: 10, insight: "Healthy soil and intact water cycles as the quiet foundations of food security." },
        { divId: "06", short: "Future", targetCount: 10, insight: "Regenerative farming, water stewardship, and climate-resilient food systems." }
      ]
    },
    {
      id: "05",
      title: "Biodiversity & Ecosystems",
      subjects: "Forests, habitats, species and interdependence",
      image: "images/path-05.jpg",
      connections: [
        { divId: "01", short: "Minute", targetCount: 10, insight: "A backyard micro-habitat teeming with insects, fungi, and birds." },
        { divId: "02", short: "Numbers", targetCount: 10, insight: "Species interdependence rates, forest canopy strata, and biodiversity loss data." },
        { divId: "03", short: "Engineering", targetCount: 10, insight: "Mycorrhizal underground networks exchanging nutrients between forest trees." },
        { divId: "04", short: "Inspirations", targetCount: 10, insight: "Co-evolution between flowering blooms and their specialized pollinators." },
        { divId: "05", short: "Lessons", targetCount: 10, insight: "Why diversity strengthens survival and monocultures increase fragility." },
        { divId: "06", short: "Future", targetCount: 10, insight: "Habitat restoration, native biodiversity protection, and SDG 15 stewardship." }
      ]
    },
    {
      id: "06",
      title: "Resources & Responsible Consumption",
      subjects: "Energy, materials, waste and circularity",
      image: "images/path-06.jpg",
      connections: [
        { divId: "01", short: "Minute", targetCount: 10, insight: "A fallen leaf decomposing seamlessly back into fertile topsoil." },
        { divId: "02", short: "Numbers", targetCount: 10, insight: "Earth overshoot indicators, material extraction footprints, and waste ratios." },
        { divId: "03", short: "Engineering", targetCount: 10, insight: "Closed-loop biological recycling where one organism's output fuels another." },
        { divId: "04", short: "Inspirations", targetCount: 10, insight: "Ultra-lightweight seed husks and shells achieving strength with minimal material." },
        { divId: "05", short: "Lessons", targetCount: 10, insight: "Nature produces zero landfill waste—every resource returns to a cycle." },
        { divId: "06", short: "Future", targetCount: 10, insight: "Circular economy habits, mindful consumption, and SDG 12 responsibility." }
      ]
    },
    {
      id: "07",
      title: "Sustainable Communities",
      subjects: "Urban resilience, natural infrastructure, resource planning",
      image: "images/path-07.jpg",
      connections: [
        { divId: "01", short: "Minute", targetCount: 10, insight: "How urban shade corridors transform street-level comfort within minutes." },
        { divId: "02", short: "Numbers", targetCount: 10, insight: "Urban heat-island differentials, rainwater recharge rates, and green-cover benchmarks." },
        { divId: "03", short: "Engineering", targetCount: 10, insight: "Termite-mound passive ventilation and wetlands acting as natural flood buffers." },
        { divId: "04", short: "Inspirations", targetCount: 10, insight: "Cooperative colony logistics and shared shelter structures in nature." },
        { divId: "05", short: "Lessons", targetCount: 10, insight: "Designing human settlements that work with local climate rather than against it." },
        { divId: "06", short: "Future", targetCount: 10, insight: "Sponge cities, biophilic neighborhoods, and resilient SDG 11 communities." }
      ]
    },
    {
      id: "08",
      title: "Human Responsibility & Future",
      subjects: "Green Thinking, Green Skills and responsible governance",
      image: "images/path-08.jpg",
      connections: [
        { divId: "01", short: "Minute", targetCount: 10, insight: "Pausing to observe how every daily choice links back to a living system." },
        { divId: "02", short: "Numbers", targetCount: 10, insight: "Global Green Skills demand trends and intergenerational climate timelines." },
        { divId: "03", short: "Engineering", targetCount: 10, insight: "Systems-thinking blueprints linking ecology, ethics, and human design." },
        { divId: "04", short: "Inspirations", targetCount: 10, insight: "Long-lived trees investing patiently in growth meant to outlast generations." },
        { divId: "05", short: "Lessons", targetCount: 10, insight: "Continuity over short-term gain: stewardship as a generational duty." },
        { divId: "06", short: "Future", targetCount: 10, insight: "Cultivating Green Thinking today to power Green Skills and SDG 4 tomorrow." }
      ]
    }
  ],

  // === SECTION 2 DATA: Explore Six Divisions (Thumbnail + Tagline + Brief Explanation) ===
  divisions: [
    {
      id: "01",
      title: "Nature in a Minute",
      tagline: "Discover. Observe. Become curious.",
      summary: "Bite-sized visual encounters and micro-observations crafted to spark immediate wonder in everyday natural forms.",
      image: "images/div-01.jpg",
      link: "#"
    },
    {
      id: "02",
      title: "Nature in Numbers",
      tagline: "Understand nature through numbers.",
      summary: "Key planetary metrics, ecological ratios, and climate data translated into clear, memorable quantitative insights.",
      image: "images/div-02.jpg",
      link: "#"
    },
    {
      id: "03",
      title: "Nature's Engineering",
      tagline: "Decode nature's designs and mechanisms.",
      summary: "Exploring structural geometry, passive cooling, hydraulics, and zero-waste mechanics perfected across living systems.",
      image: "images/div-03.jpg",
      link: "#"
    },
    {
      id: "04",
      title: "Living Inspirations",
      tagline: "Learn from nature's everyday demonstrations.",
      summary: "Real-world examples from leaves, seeds, and local flora showing quiet efficiency, adaptation, and renewal.",
      image: "images/div-04.jpg",
      link: "#"
    },
    {
      id: "05",
      title: "Nature's Lessons",
      tagline: "Understand balance, resilience and continuity.",
      summary: "Timeless ecological wisdom and interconnected thinking distilled into principles for responsible living.",
      image: "images/div-05.jpg",
      link: "#"
    },
    {
      id: "06",
      title: "Nature & Our Future",
      tagline: "Connect nature's knowledge with human challenges.",
      summary: "Bridging natural literacy with climate action, ocean health, SDG 4, and the Green Skills needed for tomorrow.",
      image: "images/div-06.jpg",
      link: "#"
    }
  ],

  // === SECTION 3 DATA: Featured Discoveries (Auto-Rotating Selection) ===
  featured: [
    {
      tag: "BOTANICAL STRUCTURE",
      title: "The Hydraulics of a Single Leaf Vein",
      excerpt: "How branching vein networks distribute water evenly while maintaining structural wind-resistance without excess material.",
      image: "images/featured-1.jpg",
      link: "#"
    },
    {
      tag: "ECOLOGICAL VERSE",
      title: "Seven-Word Couplets for Planetary Continuity",
      excerpt: "Distilling ecological principles into memorable Tamil and English verse rooted in direct daily observation.",
      image: "images/featured-2.jpg",
      link: "#"
    },
    {
      tag: "ZERO-WASTE DESIGN",
      title: "Seed Dispersal Without External Fuel",
      excerpt: "Observing tension, moisture release, and wind geometry in backyard pods as blueprints for passive mechanics.",
      image: "images/featured-3.jpg",
      link: "#"
    }
  ],

  

// === SECTION 4 DATA: Did You Know? now lives in its own file: js/didyouknow.js ===


  // === BREATHING SPACE 03 DATA: Look Outside Right Now (12 Zero-Screen 1-Minute Prompts) ===
  lookOutside: [
    {
      id: "01",
      focus: "COLOR & LIGHT",
      prompt: "Step to the nearest window or doorway and count how many distinct shades of green you can spot in 60 seconds.",
      reflection: "Notice how new young shoots, mature leaves, and shaded understory foliage each tune their color to capture different levels of sunlight."
    },
    {
      id: "02",
      focus: "WIND & MOTION",
      prompt: "Watch the nearest tree or potted plant for one full minute without checking your phone—notice which parts bend and which stay still.",
      reflection: "Flexible leaf stalks and slender twigs spill wind energy gently so the main trunk never has to fight the gust rigidly."
    },
    {
      id: "03",
      focus: "SKY & CLOUDS",
      prompt: "Look straight up at the sky right now. Trace the shape, height, and drift direction of the clouds—or notice the clarity of an open sky.",
      reflection: "Low, crisp puffs and high wispy streaks tell completely different stories about local humidity, heat, and incoming weather."
    },
    {
      id: "04",
      focus: "SOUND LANDSCAPE",
      prompt: "Close your eyes for 60 seconds and separate human-made sounds (fans, traffic, hums) from living sounds (birds, breeze, rustling leaves).",
      reflection: "Listening closely reveals how much acoustic space wildlife has to share with our daily noise."
    },
    {
      id: "05",
      focus: "WATER PATH",
      prompt: "Look outside at the ground or street below and trace where a raindrop landing right now would flow—into open soil, or straight down concrete?",
      reflection: "Every unpaved patch of earth you spot is quietly refilling groundwater and preventing future street flooding."
    },
    {
      id: "06",
      focus: "SHADE & HEAT",
      prompt: "Spot the sharpest boundary between bright sunlight and tree or building shade outside your window right now.",
      reflection: "That simple shadow line often marks a 15°C to 25°C drop in surface temperature—passive cooling powered by zero electricity."
    },
    {
      id: "07",
      focus: "TINY NEIGHBORS",
      prompt: "Look closely at a balcony pot, window ledge, or wall edge for one minute until you spot a tiny living creature—an ant, spider, bee, lizard, or bird.",
      reflection: "Even inside dense cities, dozens of quiet ecological workers patrol right beside our rooms every single day."
    },
    {
      id: "08",
      focus: "LEAF ARCHITECTURE",
      prompt: "Find the closest real leaf near you (even an indoor plant) and trace how its central rib branches outward toward the edge.",
      reflection: "You are looking directly at a fault-tolerant hydraulic and structural engineering blueprint perfected over millions of years."
    },
    {
      id: "09",
      focus: "SEASONAL CLOCK",
      prompt: "Look at the nearest neighborhood tree—is it dropping old leaves, pushing fresh bronze shoots, flowering, or holding dry seed pods today?",
      reflection: "Local trees keep a living seasonal calendar far more nuanced than the printed dates on a wall."
    },
    {
      id: "10",
      focus: "SOIL & MULCH",
      prompt: "Glance at the base of the nearest tree or potted plant—is the soil bare and baked hard, or covered gently with fallen leaves and soft mulch?",
      reflection: "Covered, breathing soil holds moisture far longer and shelters billions of invisible microbes."
    },
    {
      id: "11",
      focus: "AIRFLOW CHECK",
      prompt: "Feel the air moving across your skin right now. Which direction is the natural breeze entering—or is stale warm air trapped indoors?",
      reflection: "Opening two opposite windows for ten minutes often refreshes a room better than any mechanical spray or closed fan."
    },
    {
      id: "12",
      focus: "GRATITUDE PAUSE",
      prompt: "Pick one living thing visible from where you sit—a distant canopy, a drifting bird, or a potted herb—and breathe calmly for 60 seconds.",
      reflection: "Rested, attentive eyes notice far more than hurried ones. Green Thinking begins with slowing down."
    }
  ],




// === SECTION 5 DATA: Global Alignment (Two Distinct Sections — UN SDGs & UNESCO ESD 2030) ===

  sustainability: {

   sdg: {
      kicker: "PART 01 · WHERE OUR LEARNING CONTRIBUTES",
      heading: "SDG Learning Connections",
      intro: "Green Thinking places quality inclusive education at the centre of sustainable development. Through nature-based learning, scientific understanding, critical thinking and responsible application, this platform aims to help learners connect knowledge with the challenges facing our planet and communities.",
      closingNote: "All seven goals are connected: SDG 4 is the educational foundation of this initiative, while the other six represent key areas where nature-based learning and green innovation can be applied.",
      items: [
        {
          num: "04",
          title: "QUALITY EDUCATION",
          badge: "Our central SDG",
          accent: "sdg-04",
          isCentral: true,
          targets: [
            { code: "Target 4.7", label: "Education for Sustainable Development", detail: "Ensure all learners acquire the knowledge and skills needed to promote sustainable development." },
            { code: "Target 4.4", label: "Relevant & Green Skills", detail: "Increase the number of youth and adults with relevant skills for employment and sustainable livelihoods." },
            { code: "Target 4.a", label: "Inclusive Learning Environments", detail: "Provide safe, inclusive and effective learning spaces accessible to learners everywhere." }
          ],
          points: [
            "Provides free, accessible nature-based learning resources.",
            "Connects scientific knowledge with real-world sustainability challenges.",
            "Encourages curiosity, critical thinking and lifelong learning.",
            "Uses KNOW • THINK • DO to connect understanding with application."
          ],
          contribution: "Strengthening sustainability knowledge and skills through inclusive education, in line with SDG Target 4.7."
        },
        {
          num: "09",
          title: "INDUSTRY, INNOVATION & INFRASTRUCTURE",
          accent: "sdg-09",
          targets: [
            { code: "Target 9.1", label: "Sustainable & Resilient Infrastructure", detail: "Develop quality, reliable, sustainable and resilient infrastructure supporting human well-being." },
            { code: "Target 9.4", label: "Clean & Resource-Efficient Tech", detail: "Support increased resource-use efficiency and adoption of clean, environmentally sound technologies." },
            { code: "Target 9.5", label: "Scientific Research & Innovation", detail: "Enhance scientific inquiry and encourage problem-solving innovation." }
          ],
          points: [
            "Explores nature's engineering, biomimicry and passive zero-waste mechanisms.",
            "Cultivates the creative thought process behind clean, resource-efficient innovation.",
            "Connects biological structural efficiency with resilient, low-footprint design.",
            "Encourages learners to question conventional industrial methods and imagine greener solutions."
          ],
          contribution: "Nurturing the scientific curiosity and nature-inspired thinking that lay the groundwork for future green innovation."
        },
        {
          num: "11",
          title: "SUSTAINABLE CITIES & COMMUNITIES",
          accent: "sdg-11",
          targets: [
            { code: "Target 11.3", label: "Sustainable Settlement Planning", detail: "Enhance inclusive, participatory and sustainable human settlement planning and management." },
            { code: "Target 11.6", label: "Lower Urban Environmental Impact", detail: "Reduce the adverse per capita environmental impact of cities, including air quality and waste." },
            { code: "Target 11.7", label: "Inclusive Green & Public Spaces", detail: "Support universal access to safe, inclusive and accessible green and public spaces." }
          ],
          points: [
            "Explores urban resilience and sustainable communities.",
            "Introduces nature-inspired infrastructure and design.",
            "Connects natural systems with responsible community planning.",
            "Encourages learners to observe local environmental challenges."
          ],
          contribution: "Developing awareness of how communities can become more inclusive, resilient and sustainable."
        },
        {
          num: "12",
          title: "RESPONSIBLE CONSUMPTION & PRODUCTION",
          accent: "sdg-12",
          targets: [
            { code: "Target 12.2", label: "Sustainable Resource Use", detail: "Achieve sustainable management and efficient use of natural resources." },
            { code: "Target 12.4", label: "Chemical & Waste Care", detail: "Promote environmentally sound management of chemicals and wastes throughout their life cycle." },
            { code: "Target 12.5", label: "Waste Reduction", detail: "Substantially reduce waste generation through prevention, reduction, recycling and reuse." },
            { code: "Target 12.8", label: "Lifestyles in Harmony with Nature", detail: "Ensure people everywhere have relevant information and awareness for sustainable development." }
          ],
          points: [
            "Explains resource efficiency and responsible consumption.",
            "Explores natural cycles, material use, waste and circularity.",
            "Encourages learners to question unnecessary resource use.",
            "Connects everyday choices with environmental consequences."
          ],
          contribution: "Building understanding of resource responsibility and sustainable lifestyles."
        },
        {
          num: "13",
          title: "CLIMATE ACTION",
          accent: "sdg-13",
          targets: [
            { code: "Target 13.1", label: "Climate Resilience & Adaptation", detail: "Strengthen resilience and adaptive capacity to climate-related hazards and natural disasters." },
            { code: "Target 13.2", label: "Climate-Informed Planning", detail: "Support integration of climate awareness into strategies, policies and everyday planning." },
            { code: "Target 13.3", label: "Climate Education & Awareness", detail: "Improve education, awareness-raising and human capacity on climate mitigation and adaptation." }
          ],
          points: [
            "Builds climate literacy through evidence and scientific numbers.",
            "Explains global warming, greenhouse gases and carbon footprints.",
            "Connects climate change with extreme heat, oceans, water and ecosystems.",
            "Encourages informed climate decisions and responsible action."
          ],
          contribution: "Helping learners understand climate change and identify meaningful responses."
        },
        {
          num: "14",
          title: "LIFE BELOW WATER",
          accent: "sdg-14",
          targets: [
            { code: "Target 14.1", label: "Marine Pollution Reduction", detail: "Prevent and significantly reduce marine pollution of all kinds, including land-based debris." },
            { code: "Target 14.2", label: "Marine Ecosystem Protection", detail: "Sustainably manage, protect and restore marine and coastal ecosystems for ocean resilience." },
            { code: "Target 14.3", label: "Addressing Ocean Acidification", detail: "Minimize and address the impacts of ocean acidification and warming through scientific understanding." }
          ],
          points: [
            "Explores ocean ecosystems and marine biodiversity.",
            "Explains ocean warming, coral bleaching and marine heatwaves.",
            "Connects ocean health with climate, food and water security.",
            "Encourages responsible thinking about marine resources and pollution."
          ],
          contribution: "Strengthening ocean literacy and understanding of marine ecosystem protection."
        },
        {
          num: "15",
          title: "LIFE ON LAND",
          accent: "sdg-15",
          targets: [
            { code: "Target 15.1", label: "Terrestrial Ecosystem Conservation", detail: "Ensure conservation, restoration and sustainable use of forests, wetlands and land ecosystems." },
            { code: "Target 15.2", label: "Sustainable Forest Stewardship", detail: "Promote sustainable management of forests, halt deforestation and support restoration." },
            { code: "Target 15.5", label: "Halting Biodiversity Loss", detail: "Take urgent action to reduce habitat degradation and protect threatened species." }
          ],
          points: [
            "Explores forests, habitats, biodiversity and species interdependence.",
            "Studies adaptation, regeneration and natural intelligence.",
            "Uses nature observations to understand ecological relationships.",
            "Encourages respect for terrestrial ecosystems and their continuity."
          ],
          contribution: "Building biodiversity awareness and understanding of ecosystem conservation."
        }
      ]
    },


    esd: {
      kicker: "PART 02 · HOW OUR EDUCATIONAL APPROACH CONNECTS",
      heading: "UNESCO — ESD for 2030: Five Priority Action Areas",
      intro: "Education for Sustainable Development is more than learning about environmental problems. It connects what people learn, how they learn and how that learning can influence society. Green Thinking uses a nature-based learning approach that can contribute to this wider educational purpose.",
      closingNote: "These cards describe our intended contribution, not verified impact.",
      items: [
        {
          num: "01",
          title: "ADVANCING POLICY",
          subtitle: "Connecting education with sustainability priorities",
          points: [
            "Provides structured learning content aligned with ESD principles.",
            "Connects environmental knowledge with quality education.",
            "Makes sustainability learning resources available to educators, learners and interested institutions."
          ],
          role: "Provide an educational resource that can inform and support ESD discussions and learning initiatives."
        },
        {
          num: "02",
          title: "TRANSFORMING LEARNING ENVIRONMENTS",
          subtitle: "Making sustainability part of everyday learning",
          points: [
            "Uses nature as a living classroom.",
            "Connects observation, scientific understanding and real-life challenges.",
            "Offers accessible, low-data digital learning resources.",
            "Encourages learners to connect knowledge with their surroundings."
          ],
          role: "Create a digital learning space where sustainability is explored through everyday learning, not treated as an isolated subject."
        },
        {
          num: "03",
          title: "BUILDING CAPACITIES OF EDUCATORS",
          subtitle: "Supporting meaningful sustainability education",
          points: [
            "Organises learning content into six clear knowledge divisions.",
            "Provides KNOW • THINK • DO learning structures.",
            "Offers scientific references, visual resources and learning activities.",
            "Helps educators connect nature, climate and sustainability topics."
          ],
          role: "Provide reusable learning materials and structured content that educators can adapt to their teaching."
        },
        {
          num: "04",
          title: "EMPOWERING AND MOBILIZING YOUTH",
          subtitle: "Moving from awareness to responsible thinking",
          points: [
            "Encourages curiosity, independent observation and questioning.",
            "Connects environmental challenges with young people's everyday lives.",
            "Introduces Green Thinking as a foundation for future Green Skills.",
            "Encourages learners to identify practical responses to local challenges."
          ],
          role: "Support young learners as informed thinkers and potential contributors to a sustainable future."
        },
        {
          num: "05",
          title: "ACCELERATING LOCAL LEVEL ACTION",
          subtitle: "Connecting learning with local realities",
          points: [
            "Encourages observation of local natural systems and environmental conditions.",
            "Connects global issues with local examples.",
            "Promotes practical learning activities around water, waste, biodiversity and resource use.",
            "Highlights how individual understanding can support community responsibility."
          ],
          role: "Turn sustainability learning into locally relevant questions, observations and responsible actions."
        }
      ]
    },

    disclaimer: {
      label: "INDEPENDENT INITIATIVE NOTE",
      text: "Green Thinking is an independent educational initiative. Its learning approach is aligned with the objectives of the UN Sustainable Development Goals and UNESCO's Education for Sustainable Development for 2030 framework. It is not an official UN or UNESCO programme, partner or accredited initiative."
    }
  },


  // === SECTION 6 DATA: Our Original Observations (Home-Garden Discoveries) ===
  observations: [
    {
      tag: "GARDEN SPECIMEN · 01",
      title: "Twin-Apex Leaf Formation",
      shortNote: "A rare bifid leaf recorded in situ showing dual growth symmetry.",
      fullNote: "Photographed unedited in natural morning light. Even when genetic or developmental paths split, the plant reroutes vascular supply seamlessly to nourish both tips.",
      image: "images/obs-1.jpg"
    },
    {
      tag: "GARDEN SPECIMEN · 02",
      title: "Post-Monsoon Spider Geometry",
      shortNote: "Radial load-bearing threads anchored between flexible twigs.",
      fullNote: "Built overnight using flexible anchor lines that absorb sudden breeze gusts without snapping the central capture spiral.",
      image: "images/obs-2.jpg"
    },
    {
      tag: "GARDEN SPECIMEN · 03",
      title: "Dormancy to First Bud",
      shortNote: "Timed energy conservation before seasonal renewal.",
      fullNote: "A direct reminder that visible stillness in nature is rarely inactivity—it is deliberate internal preparation for the next cycle.",
      image: "images/obs-3.jpg"
    }
  ],

  // === SECTION 7 DATA: Latest Additions ===
  latest: [


    {
      date: "Dec 2026",
      title: "Planet in One Number — 100 Verified Bilingual Biodiversity Signals (Pillar 05 · Complete 550-Card Archive)",
      link: "#planet-in-one-number",
      category: "EVIDENCE LIBRARY"
    },
    {
      date: "Dec 2026",
      title: "Planet in One Number — 100 Verified Bilingual Energy & Earth Systems Signals (Pillar 04)",
      link: "#planet-in-one-number",
      category: "EVIDENCE LIBRARY"
    },
    {
      date: "Dec 2026",
      title: "Planet in One Number — 100 Verified Bilingual Materials & Resources Signals (Pillar 03)",
      link: "#planet-in-one-number",
      category: "EVIDENCE LIBRARY"
    },
    {
      date: "Dec 2026",
      title: "Planet in One Number — 100 Verified Bilingual Water Signals (Pillar 02)",
      link: "#planet-in-one-number",
      category: "EVIDENCE LIBRARY"
    },
    {
      date: "Dec 2026",
      title: "Planet in One Number — 150 Verified Bilingual Climate & Carbon Signals (Pillar 01)",
      link: "#planet-in-one-number",
      category: "EVIDENCE LIBRARY"
    },
    {
      date: "Dec 2026",
      title: "New Climate Literacy Bilingual Proverbs Set",
      link: "#divisions",
      category: "ECOLOGICAL VERSE"
    },
    {
      date: "Dec 2026",
      title: "Field Study: Sun-Tracking Buds in Morning Light",
      link: "#observations",
      category: "OBSERVATIONS"
    },
    {
      date: "Nov 2026",
      title: "ESD 2030 Mapping Guide for Young Observers",
      link: "#esd-mapping-guide",
      category: "SUSTAINABILITY"
    }
 
  ],

  // === SECTION 8 DATA: Related Websites (Add More Objects Anytime to Grow the Wall) ===
  ecosystem: [
    {
      tag: "ECOLOGICAL WISDOM",
      title: "Climate Proverbs",
      summary: "Concise, memorable bilingual proverbs translating planetary limits, climate signals, and circular responsibility into everyday wisdom.",
      image: "images/site-01.jpg",
      url: "#"
    },
    {
      tag: "TEMPORARY FORMS",
      title: "Unrepeatable Moments",
      summary: "Fleeting encounters with morning dew, light, and seasonal blossoms captured raw before they vanish forever.",
      image: "images/site-02.jpg",
      url: "#"
    },
    {
      tag: "CALM VISUALS",
      title: "Living Bio Screens",
      summary: "Unedited macro nature frames crafted to transform everyday digital screens into calm, grounded botanical windows.",
      image: "images/site-03.jpg",
      url: "#"
    },
    {
      tag: "TAMIL BOTANICAL VERSE",
      title: "Malar Thirukkurals",
      summary: "Original nature-rooted couplets blending classical poetic discipline with direct floral and ecological observation.",
      image: "images/site-04.jpg",
      url: "#"
    },
    {
      tag: "NATURAL AESTHETICS",
      title: "Flowers Fashion Show",
      summary: "A vibrant gallery celebrating nature's unmatched palettes, petal geometry, and effortless seasonal artistry straight from living gardens.",
      image: "images/site-05.jpg",
      url: "#"
    },
    {
      tag: "FIELD ARCHIVE",
      title: "Green Legacy Journal",
      summary: "Independent stories, home-garden logs, and long-horizon notes preserved openly for planetary continuity.",
      image: "images/site-06.jpg",
      url: "#"
    }
  ],

  
// === BREATHING SPACES 01 & 02: Photo of the Day & 30 Daily Nature Quotes now live in js/quotes.js ===


  // === SECTION 7B DATA: About the Author (Edit Name, Portrait & Bio Details Anytime) ===
  author: {
    name: "Siva",
    role: "Independent Nature Observer • Grassroots Naturalist • Village Farmer • Creator of Beyond Sustainability",
    location: "Tamil Nadu, India",
    portrait: "images/author.jpg",         // Optional: Add images/author.jpg (500×600 or 500×500). Leave "" for monogram crest.
    monogram: "BS",
    quote: "“I did not build this space as an expert speaking from a podium, but as a lifelong student learning quietly beside leaves, gardens and living seasons.”",
    bio: [
      

	"Behind THE NATURE LEARNING HUB is an independent village farmer, grassroots naturalist and patient observer of the living earth — working without institutional funding, formal academic titles, or any motive of profit or self-promotion.",

	"THE NATURE LEARNING HUB grew out of years of quiet, unedited daily nature observation — noticing how leaves manage light, how seeds wait patiently for rain and how living systems solve problems with elegance and zero waste.",
      
	"While the modern world often walks past wild, self-grown plants as ordinary weeds, NATURE slowed me down to witness them. Season after season, armed with curiosity and a sharp eye for detail, TIME forced me to study the unassisted blooms rising from my village soil — capturing their microscopic protective hairs, hidden floral geometry and quiet survival strategies.",

      "Concerned by the widening gap between academic qualifications and genuine environmental awareness, this independent, non-commercial space was created to make nature-based knowledge freely accessible, low-data and meaningful across languages and ages.",
      
	"To me, a humble backyard is not empty land; it is a living library forged across billions of years of resilience.", 

	"Through unedited field notes, bilingual reflections and the KNOW • THINK • DO learning architecture, this free, low-data space exists for one enduring purpose:", 

	"Cultivating GREEN THINKING today so that tomorrow's learners and professionals carry GREEN SKILLS naturally into everything they build.",

    ],

    lesson: "Now I became a part of NATURE. Hope you too!!",
    mantra: "🌿 “Speak once—yet so powerfully that the echoes of the word, carried by the righteousness of its meaning, compel the world to listen.” 🌿",

    focusAreas: [
      "In-Situ Nature Observation",
      "Green Thinking & SDG 4",
      "Grassroots Naturalism",
      "Open & Non-Commercial Learning"
    ],
    noteLabel: "A PERSONAL INVITATION",
    noteText: "Whether you are a student, teacher, parent, or working professional, you are welcome to explore, adapt, and share these open notes freely in your home, classroom, or community."
  },


// === FOOTER DATA: Quote & Short Description ===
  footer: {
    quote: "“Look closely at what grows quietly beside you; nature repeats its deepest lessons in the smallest leaf.”",
    description: "THE NATURE LEARNING HUB is an independent, non-commercial, open-knowledge space dedicated to observing nature directly and cultivating Green Thinking for future generations."
  }
};