/* ==========================================================================
   Telangana Rising 2047 Youth Vision — Interactive Briefing Engine
   Pure vanilla JavaScript. Zero frameworks, zero build step.
   ========================================================================== */

(function () {
  "use strict";

  document.documentElement.classList.add("js-enabled");

  const prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------------
     Shared Utilities
     ------------------------------------------------------------------------ */
  function safeText(el, value) {
    if (el) el.textContent = value;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toast.classList.remove("is-visible");
    }, 3200);
  }

  /* ------------------------------------------------------------------------
     Image Fallback Handling (Zero-Broken-Image Policy)
     ------------------------------------------------------------------------ */
  function initImageFallbacks() {
    document.querySelectorAll(".figure-frame img").forEach(function (img) {
      function markBroken() {
        const frame = img.closest(".figure-frame");
        if (frame) frame.classList.add("is-fallback");
      }
      function markLoaded() {
        const frame = img.closest(".figure-frame");
        if (frame) frame.classList.remove("is-fallback");
      }
      img.addEventListener("error", markBroken);
      img.addEventListener("load", markLoaded);
      if (img.complete && img.naturalWidth === 0) {
        markBroken();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  function initMobileNav() {
    const toggle = document.querySelector(".menu-toggle");
    const drawer = document.getElementById("mobile-drawer");
    if (!toggle || !drawer) return;

    function setOpen(open) {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
      drawer.setAttribute("aria-hidden", String(!open));
      drawer.classList.toggle("is-open", open);
    }

    toggle.addEventListener("click", function () {
      const isOpen = toggle.getAttribute("aria-expanded") === "true";
      setOpen(!isOpen);
    });

    drawer.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setOpen(false);
      });
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && drawer.classList.contains("is-open")) {
        setOpen(false);
        toggle.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth >= 768 && drawer.classList.contains("is-open")) {
        setOpen(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     Top Reading Progress Bar
     ------------------------------------------------------------------------ */
  function initReadingProgress() {
    const bar = document.querySelector(".reading-progress");
    if (!bar) return;

    function updateProgress() {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      bar.style.transform = "scaleX(" + progress.toFixed(4) + ")";
    }

    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    updateProgress();
  }

  /* ------------------------------------------------------------------------
     Scroll Reveal (Progressive Enhancement)
     ------------------------------------------------------------------------ */
  function initScrollReveal() {
    const items = document.querySelectorAll(".reveal");
    if (!items.length) return;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      items.forEach(function (el) {
        el.classList.add("is-revealed");
      });
      return;
    }

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -24px 0px" }
    );

    items.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ------------------------------------------------------------------------
     HOME PAGE — Interactive Deccan Corridor Atlas
     ------------------------------------------------------------------------ */
  function initCorridorMap() {
    if (document.body.dataset.page !== "home") return;

    const corridors = {
      hyderabad: {
        code: "COR-01",
        sector: "Civic Tech & Life Sciences",
        title: "Hyderabad & Kundapally Spine",
        desc: "Anchors public digital infrastructure, youth policy studios, and lake-restoration monitoring along the Musi and northern school belts—linking research institutions directly with surrounding mandals.",
        focus: "Civic AI & Lake Commons",
        anchor: "Campus Lab Partnerships",
        milestone: "Phase I · 2026–2032",
        link: "pillars.html#ai-economy"
      },
      warangal: {
        code: "COR-02",
        sector: "Heritage, Textiles & Engineering",
        title: "Warangal Kakatiya Corridor",
        desc: "Connects Kakatiya architectural conservation and regional textile innovation with district engineering incubators, reducing single-city migration pressure for young graduates.",
        focus: "Living Heritage & Tier-2 Tech",
        anchor: "University Craft Guilds",
        milestone: "Phase I–II · 2028–2036",
        link: "pillars.html#living-heritage"
      },
      nizamabad: {
        code: "COR-03",
        sector: "Precision Agriculture & Spice Trade",
        title: "Nizamabad Agro-Tech Belt",
        desc: "Pairs turmeric, maize, and millet farming cooperatives with low-cost soil telemetry, solar drying units, and direct digital market ledgers operated with youth agronomy fellows.",
        focus: "Soil Health & Cold Chains",
        anchor: "Mandal Farm Co-ops",
        milestone: "Phase II · 2033–2040",
        link: "pillars.html#resilient-agro"
      },
      adilabad: {
        code: "COR-04",
        sector: "Watersheds & Forest Stewardship",
        title: "Adilabad Ecological Sanctuary",
        desc: "Centers community-led biodiversity journals, spring-shed conservation, and preventive rural nutrition programs safeguarding northern Telangana's upland forests and rivers.",
        focus: "Forest & Spring Hydrology",
        anchor: "Youth Eco-Survey Teams",
        milestone: "Phase I · 2026–2032",
        link: "pillars.html#water-green"
      },
      khammam: {
        code: "COR-05",
        sector: "Clean Energy & Preventive Health",
        title: "Khammam Eastern Basin",
        desc: "Transitions eastern districts toward decentralized solar power, climate-adapted irrigation, and stronger rural diagnostic clinics linked through multilingual public health records.",
        focus: "Renewables & Primary Care",
        anchor: "Rural Health Volunteers",
        milestone: "Phase II · 2033–2040",
        link: "pillars.html#health-biotech"
      },
      nalgonda: {
        code: "COR-06",
        sector: "Dryland Resilience & Learning",
        title: "Nalgonda · Krishna Irrigation Arc",
        desc: "Focuses on safe drinking-water testing, fluoride mitigation literacy, drought-tolerant millet cycles, and trilingual science libraries serving southern rural campuses.",
        focus: "Safe Water & STEM Equity",
        anchor: "District School Libraries",
        milestone: "Phase III · 2041–2047",
        link: "pillars.html#equitable-learning"
      }
    };

    const dossier = document.getElementById("corridor-dossier");
    const nodes = document.querySelectorAll(".corridor-node");
    const buttons = document.querySelectorAll(".corridor-tab-btn");
    if (!dossier || !nodes.length) return;

    let activeKey = "hyderabad";
    let swapTimer = null;

    function selectCorridor(key) {
      if (!corridors[key] || key === activeKey) return;
      activeKey = key;
      const data = corridors[key];

      nodes.forEach(function (node) {
        node.classList.toggle("is-active", node.dataset.corridor === key);
      });
      buttons.forEach(function (btn) {
        btn.classList.toggle("is-active", btn.dataset.corridor === key);
      });

      const applyContent = function () {
        safeText(document.getElementById("corridor-code"), data.code);
        safeText(document.getElementById("corridor-sector"), data.sector);
        safeText(document.getElementById("corridor-title"), data.title);
        safeText(document.getElementById("corridor-desc"), data.desc);
        safeText(document.getElementById("corridor-focus"), data.focus);
        safeText(document.getElementById("corridor-anchor"), data.anchor);
        safeText(document.getElementById("corridor-milestone"), data.milestone);
        const linkEl = document.getElementById("corridor-link");
        if (linkEl) linkEl.setAttribute("href", data.link);
        dossier.classList.remove("is-swapping");
      };

      if (prefersReducedMotion) {
        applyContent();
      } else {
        dossier.classList.add("is-swapping");
        if (swapTimer) window.clearTimeout(swapTimer);
        swapTimer = window.setTimeout(applyContent, 160);
      }
    }

    nodes.forEach(function (node) {
      node.addEventListener("click", function () {
        selectCorridor(node.dataset.corridor);
      });
      node.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectCorridor(node.dataset.corridor);
        }
      });
    });

    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        selectCorridor(btn.dataset.corridor);
      });
    });
  }

  /* ------------------------------------------------------------------------
     PILLARS PAGE — Orchestrated Directional Pillar Transitions
     ------------------------------------------------------------------------ */
  function initPillarsPage() {
    if (document.body.dataset.page !== "pillars") return;

    const pillarData = [
      {
        slug: "water-green",
        num: "01",
        short: "Water & Green",
        code: "TR47-P01",
        domain: "Ecology & Civic Infrastructure",
        title: "Water, Ecology & Green Infrastructure",
        subtitle: "Reviving Kakatiya chain-tank hydrology while pairing neighborhood clean-energy grids with cooler, tree-lined urban corridors.",
        essay: "Every long-term vision for the Deccan plateau starts with water reliability. This pillar calls for student water-stewardship clubs paired with mandal engineers to map seasonal tank levels, protect feeder channels from encroachment, and expand native shade corridors around schools, bus stands, and public clinics.",
        image: "assets/images/pillar-water.jpg",
        alt: "Restored Kakatiya-era stone irrigation reservoir surrounded by green hills and solar panels",
        caption: "<strong>Fig. P1</strong> — Restored stepped reservoir demonstrating how heritage stone engineering complements modern renewable infrastructure.",
        districts: "Adilabad, Nalgonda, Medak",
        role: "Water Audits & Green Clubs",
        milestone: "2032 Basin Atlas",
        commitments: [
          "Maintain publicly readable monthly records of lake storage, silt removal, and water quality across all 33 districts.",
          "Expand native Deccan tree canopies along transit corridors and school perimeters to reduce summer heat stress.",
          "Support community-owned solar pumping cooperatives that lower irrigation electricity loads for smallholders."
        ],
        phases: [
          {
            title: "Baseline Tank Audits & School Micro-Grids",
            desc: "Publish open district watershed maps with youth field teams, complete desilting surveys for priority village tanks, and install rooftop solar learning stations across pilot public schools.",
            focus: "District tank baseline & feeder maps",
            year: "2032"
          },
          {
            title: "Connected Feeder Channels & Cool Transit",
            desc: "Scale permeable walkways, shaded bus shelters, and rehabilitated urban stormwater corridors along lake basins in Hyderabad, Warangal, and Karimnagar.",
            focus: "Urban cooling & lakefront protection",
            year: "2040"
          },
          {
            title: "Net-Resilient District Watershed Network",
            desc: "Consolidate twenty years of open water logs into self-governing mandal water trusts resilient to irregular monsoon cycles and high summer temperatures.",
            focus: "Long-term hydrological stewardship",
            year: "2047"
          }
        ]
      },
      {
        slug: "ai-economy",
        num: "02",
        short: "AI & Deep-Tech",
        code: "TR47-P02",
        domain: "Innovation & Regional Employment",
        title: "AI, Deep-Tech & Youth Economy",
        subtitle: "Spreading hands-on robotics, civic data, and hardware engineering beyond a single metro hub into district maker studios.",
        essay: "Telangana already hosts globally respected software and life-sciences campuses. To make 2047 inclusive, the next wave of engineering opportunity should reach students in Warangal, Karimnagar, Nizamabad, and Kundapally through well-equipped school maker spaces, mentorship fellowships, and transparent public-problem challenges.",
        image: "assets/images/pillar-deeptech.jpg",
        alt: "South Indian youth engineers collaborating around robotics hardware inside a sunlit stone studio",
        caption: "<strong>Fig. P2</strong> — Collaborative engineering bench emphasizing practical prototyping and repairable hardware literacy.",
        districts: "Hyderabad, Warangal, Karimnagar",
        role: "Civic Prototypes & Open Code",
        milestone: "2032 Tier-2 Lab Network",
        commitments: [
          "Equip shared district maker labs with microcontrollers, basic machining tools, and reliable offline technical documentation.",
          "Publish clear open-source civic challenges around traffic safety, flood forecasting, and energy audits for student teams.",
          "Pair high-school cohorts with local university mentors so research skills begin before undergraduate admission."
        ],
        phases: [
          {
            title: "District Maker Labs & Open Civic Datasets",
            desc: "Establish shared prototyping benches inside regional colleges and secondary schools, accompanied by clean public datasets suitable for classroom engineering projects.",
            focus: "Foundational hardware & data skills",
            year: "2032"
          },
          {
            title: "Regional Deep-Tech Apprenticeships",
            desc: "Expand paid youth apprenticeships across embedded systems, clean-grid electronics, and multilingual civic software in emerging tier-2 corridors.",
            focus: "Distributed skilled employment",
            year: "2040"
          },
          {
            title: "Self-Sustaining Innovation Spine",
            desc: "Connect rural labs, university research centers, and public enterprises across Telangana into a mature, ethical technology ecosystem.",
            focus: "Inclusive innovation leadership",
            year: "2047"
          }
        ]
      },
      {
        slug: "equitable-learning",
        num: "03",
        short: "Equitable Learning",
        code: "TR47-P03",
        domain: "Education & Multilingual Literacy",
        title: "Equitable Learning & Languages",
        subtitle: "Strengthening public libraries, trilingual science manuals, and teacher fellowships across rural and peri-urban classrooms.",
        essay: "A student's curiosity should never stall because a science textbook or civic map is unavailable in their home language. This pillar focuses on accessible, offline-ready reading materials in Telugu, English, and Urdu, dignified reading rooms in every mandal, and practical project-based inquiry grounded in local geography.",
        image: "assets/images/campus-seminar.jpg",
        alt: "High school students and educators reviewing maps and policy charts in a sunlit library hall",
        caption: "<strong>Fig. P3</strong> — Collaborative library seminar practicing map reading, evidence review, and structured civic writing.",
        districts: "Kundapally, Suryapet, Vikarabad",
        role: "Peer Reading & Translation",
        milestone: "2032 Open Science Readers",
        commitments: [
          "Author and review free trilingual lab guides covering physics, ecology, local history, and foundational computing.",
          "Modernize reading rooms with daylighting, accessible seating, and curated archival maps of Telangana's districts.",
          "Support continuous peer-learning fellowships for public and community school educators."
        ],
        phases: [
          {
            title: "Trilingual Lab Readers & Reading Rooms",
            desc: "Compile open classroom modules tested by student groups in Kundapally and rural partner districts, ensuring clarity across Telugu, English, and Urdu.",
            focus: "Accessible foundational materials",
            year: "2032"
          },
          {
            title: "Inter-School Field Research Exchange",
            desc: "Connect urban and rural classrooms through shared seasonal observation logs covering rainfall, biodiversity, and civic architecture.",
            focus: "Collaborative inquiry across districts",
            year: "2040"
          },
          {
            title: "Universal Civic & Scientific Fluency",
            desc: "Sustain a network of thriving community libraries and multilingual open archives serving learners of every age through 2047.",
            focus: "Lifelong public scholarship",
            year: "2047"
          }
        ]
      },
      {
        slug: "resilient-agro",
        num: "04",
        short: "Agriculture",
        code: "TR47-P04",
        domain: "Rural Economy & Food Security",
        title: "Resilient Agriculture & Rural Markets",
        subtitle: "Pairing Deccan millet heritage with solar moisture sensors, cold storage, and fairer farmer-to-market supply chains.",
        essay: "Agriculture across Telangana stands at the crossroads of climate variability and shifting nutrition priorities. Youth agronomists advocate returning drought-hardy millets, pulses, and regional spices to the center of farming livelihoods—supported by reliable soil testing, modest solar cold rooms, and transparent local price records.",
        image: "assets/images/pillar-agro.jpg",
        alt: "Young Indian researcher inspecting terraced green crops with solar moisture sensors in Telangana",
        caption: "<strong>Fig. P4</strong> — Terraced Deccan farmland combining soil-moisture sensors with water-efficient drip irrigation.",
        districts: "Nizamabad, Kamareddy, Gadwal",
        role: "Soil Testing & Market Logs",
        milestone: "2032 Solar Cold Hubs",
        commitments: [
          "Encourage school and college agricultural labs to offer seasonal soil-health workshops alongside village farmers.",
          "Expand decentralized solar drying and cold-storage units to reduce post-harvest spoilage in vegetables and spices.",
          "Strengthen direct consumer education around regional millets such as jowar, bajra, and foxtail millet."
        ],
        phases: [
          {
            title: "Soil Baselines & Drip-Irrigation Literacy",
            desc: "Run district pilot logs tracking water savings from drip lines and simple capacitance sensors on smallholder vegetable and millet plots.",
            focus: "Water-wise cultivation trials",
            year: "2032"
          },
          {
            title: "Mandal Processing & Cold-Chain Access",
            desc: "Build cooperative grain-milling, turmeric grading, and solar cold-room hubs run with trained rural youth technicians.",
            focus: "Value addition closer to farms",
            year: "2040"
          },
          {
            title: "Climate-Steady Rural Food Commons",
            desc: "Balance ecological soil recovery with stable, dignified incomes across Telangana's dryland and irrigated farming belts.",
            focus: "Long-term agrarian stability",
            year: "2047"
          }
        ]
      },
      {
        slug: "health-biotech",
        num: "05",
        short: "Public Health",
        code: "TR47-P05",
        domain: "Wellbeing & Life Sciences",
        title: "Public Health & Biotechnology",
        subtitle: "Translating Hyderabad's life-sciences strength into preventive neighborhood clinics, adolescent nutrition, and safe drinking water.",
        essay: "World-class biotechnology matters most when preventive care reaches the furthest village smoothly. This pillar links public-health literacy in schools—covering safe water testing, balanced regional diets, and mental wellbeing—with reliable local diagnostic access and resilient rural clinics.",
        image: "assets/images/hero-telangana.jpg",
        alt: "Young Indian students walking beside a serene lake and modern civic institution buildings",
        caption: "<strong>Fig. P5</strong> — Healthy public spaces integrating clean air, walkable courtyards, and accessible civic institutions.",
        districts: "Khammam, Mulugu, Asifabad",
        role: "Nutrition & Water Safety Logs",
        milestone: "2032 School Health Labs",
        commitments: [
          "Pair school science clubs with routine drinking-water mineral and microbial checks shared in plain local language.",
          "Integrate regional millet, pulse, and kitchen-garden produce into adolescent nutrition awareness programs.",
          "Ensure calm, walkable neighborhood clinics remain within short transit reach across rural mandals."
        ],
        phases: [
          {
            title: "Preventive Literacy & Safe Water Checks",
            desc: "Introduce student-accessible water testing kits and nutrition notebooks in partnership with local primary health staff.",
            focus: "Early prevention & nutrition",
            year: "2032"
          },
          {
            title: "Connected Rural Diagnostic Access",
            desc: "Extend reliable point-of-care diagnostics, maternal health outreach, and accessible health education across tribal and upland districts.",
            focus: "Equitable clinic reach",
            year: "2040"
          },
          {
            title: "Community Wellbeing Standard",
            desc: "Anchor public health in clean environments, balanced local food systems, and dignified lifelong care for every resident.",
            focus: "Durable health equity",
            year: "2047"
          }
        ]
      },
      {
        slug: "living-heritage",
        num: "06",
        short: "Living Heritage",
        code: "TR47-P06",
        domain: "Culture, Craft & Tourism",
        title: "Living Heritage, Craft & Tourism",
        subtitle: "Sustaining Kakatiya architecture, Pochampally and Gadwal looms, Nirmal craft, and district oral histories through youth stewardship.",
        essay: "Progress toward 2047 must not erase centuries of architectural geometry, handloom skill, and regional storytelling. By documenting historic temples, stepwells, folk music, and artisan techniques alongside living craft cooperatives, young residents turn heritage from passive monument into active civic pride and sustainable livelihood.",
        image: "assets/images/pillar-heritage.jpg",
        alt: "Finely carved Kakatiya sandstone pillars and geometric arches in serene morning light",
        caption: "<strong>Fig. P6</strong> — Carved sandstone symmetry illustrating Telangana's enduring structural and artistic heritage.",
        districts: "Warangal, Yadadri, Nirmal",
        role: "Craft Archives & Heritage Guides",
        milestone: "2032 Youth Craft Guilds",
        commitments: [
          "Support student documentation of regional stepwells, stone carvings, weaves, and oral histories in open digital monographs.",
          "Encourage design collaborations connecting young creators directly with traditional weaver and woodcraft families.",
          "Promote calm, low-impact cultural tourism that funds local conservation rather than stressing sensitive sites."
        ],
        phases: [
          {
            title: "District Oral History & Architecture Logs",
            desc: "Publish illustrated school field monographs mapping local temples, tanks, weaving traditions, and culinary lineages.",
            focus: "Open cultural documentation",
            year: "2032"
          },
          {
            title: "Youth-Artisan Design Cooperatives",
            desc: "Bridge modern product storytelling and fair direct commerce for Pochampally, Gadwal, Narayanpet, and Nirmal artisan clusters.",
            focus: "Sustainable craft livelihoods",
            year: "2040"
          },
          {
            title: "Living Centenary Cultural Archive",
            desc: "Preserve accessible heritage circuits and thriving neighborhood arts spaces carrying Telangana's identity into its next century.",
            focus: "Enduring civic identity",
            year: "2047"
          }
        ]
      }
    ];

    const rail = document.querySelector(".pillar-rail");
    const tabs = Array.from(document.querySelectorAll(".pillar-tab"));
    const activeBar = document.getElementById("pillar-active-bar");
    const horizonFill = document.getElementById("pillar-horizon-fill");
    const panel = document.getElementById("pillar-panel");
    const phaseButtons = Array.from(document.querySelectorAll(".phase-btn"));
    const phaseContent = document.getElementById("phase-content");
    const prevBtn = document.getElementById("prev-pillar-btn");
    const nextBtn = document.getElementById("next-pillar-btn");
    const matrixRows = Array.from(document.querySelectorAll("#pillar-matrix-table tbody tr"));

    let currentIndex = 0;
    let currentPhase = 0;
    let isTransitioning = false;

    function positionActiveBar(tab) {
      if (!activeBar || !tab || !rail) return;
      const left = tab.offsetLeft;
      const width = tab.offsetWidth;
      activeBar.style.width = width + "px";
      activeBar.style.transform = "translateX(" + left + "px)";
    }

    function renderPhase(pillar, phaseIdx, animate) {
      const phase = pillar.phases[phaseIdx];
      if (!phase) return;

      const apply = function () {
        safeText(document.getElementById("phase-title"), phase.title);
        safeText(document.getElementById("phase-desc"), phase.desc);
        safeText(document.getElementById("phase-focus"), phase.focus);
        safeText(document.getElementById("phase-year"), phase.year);
        if (phaseContent) phaseContent.classList.remove("is-fading");
      };

      phaseButtons.forEach(function (btn, idx) {
        const active = idx === phaseIdx;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", String(active));
      });

      if (animate && phaseContent && !prefersReducedMotion) {
        phaseContent.classList.add("is-fading");
        window.setTimeout(apply, 140);
      } else {
        apply();
      }
    }

    function populatePillar(index) {
      const pillar = pillarData[index];
      const prevIdx = (index - 1 + pillarData.length) % pillarData.length;
      const nextIdx = (index + 1) % pillarData.length;

      safeText(document.getElementById("pillar-index-label"), "PILLAR " + pillar.num + " OF 06");
      safeText(document.getElementById("pillar-domain"), pillar.domain);
      safeText(document.getElementById("pillar-title"), pillar.title);
      safeText(document.getElementById("pillar-subtitle"), pillar.subtitle);
      safeText(document.getElementById("pillar-essay"), pillar.essay);
      safeText(document.getElementById("pillar-code"), pillar.code);
      safeText(document.getElementById("pillar-districts"), pillar.districts);
      safeText(document.getElementById("pillar-role"), pillar.role);
      safeText(document.getElementById("pillar-milestone"), pillar.milestone);
      safeText(document.getElementById("pillar-fallback-label"), pillar.title);

      const img = document.getElementById("pillar-image");
      const frame = document.getElementById("pillar-figure-frame");
      if (img) {
        if (frame) frame.classList.remove("is-fallback");
        img.src = pillar.image;
        img.alt = pillar.alt;
      }

      const captionEl = document.getElementById("pillar-caption");
      if (captionEl) captionEl.innerHTML = pillar.caption;

      const listEl = document.getElementById("pillar-commitments");
      if (listEl) {
        listEl.innerHTML = pillar.commitments
          .map(function (item, idx) {
            return (
              '<li><span class="mono-index">0' +
              (idx + 1) +
              "</span><span>" +
              escapeHtml(item) +
              "</span></li>"
            );
          })
          .join("");
      }

      currentPhase = 0;
      renderPhase(pillar, 0, false);

      safeText(
        document.getElementById("prev-pillar-label"),
        pillarData[prevIdx].num + ". " + pillarData[prevIdx].short
      );
      safeText(
        document.getElementById("next-pillar-label"),
        pillarData[nextIdx].num + ". " + pillarData[nextIdx].short
      );

      tabs.forEach(function (tab, idx) {
        const selected = idx === index;
        tab.setAttribute("aria-selected", String(selected));
        if (selected) {
          positionActiveBar(tab);
          tab.scrollIntoView({ block: "nearest", inline: "center", behavior: prefersReducedMotion ? "auto" : "smooth" });
        }
      });

      if (horizonFill) {
        const ratio = (index + 1) / pillarData.length;
        horizonFill.style.transform = "scaleX(" + ratio.toFixed(4) + ")";
      }

      matrixRows.forEach(function (row) {
        row.classList.toggle("is-current-row", row.dataset.rowPillar === pillar.slug);
      });
    }

    function switchPillar(newIndex, options) {
      const opts = options || {};
      const wrapped = (newIndex + pillarData.length) % pillarData.length;
      if (wrapped === currentIndex && !opts.force) return;
      if (isTransitioning && !opts.force) return;

      const direction =
        typeof opts.direction === "number"
          ? opts.direction
          : wrapped > currentIndex
          ? 1
          : -1;

      currentIndex = wrapped;
      const slug = pillarData[currentIndex].slug;

      if (opts.updateHash !== false && window.history && window.history.replaceState) {
        window.history.replaceState(null, "", "#" + slug);
      }

      if (prefersReducedMotion || opts.instant || !panel) {
        populatePillar(currentIndex);
        return;
      }

      isTransitioning = true;
      const exitClass = direction >= 0 ? "is-exiting-left" : "is-exiting-right";
      const enterClass = direction >= 0 ? "is-entering-right" : "is-entering-left";

      panel.classList.remove("is-exiting-left", "is-exiting-right", "is-entering-left", "is-entering-right");
      panel.classList.add(exitClass);

      window.setTimeout(function () {
        populatePillar(currentIndex);
        panel.classList.remove(exitClass);
        panel.classList.add(enterClass);

        // Force reflow so browser registers start transform cleanly
        void panel.offsetWidth;

        panel.classList.remove(enterClass);
        window.setTimeout(function () {
          isTransitioning = false;
        }, 300);
      }, 210);
    }

    tabs.forEach(function (tab, idx) {
      tab.addEventListener("click", function () {
        switchPillar(idx);
      });
      tab.addEventListener("keydown", function (e) {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          const next = (idx + 1) % tabs.length;
          tabs[next].focus();
          switchPillar(next, { direction: 1 });
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          const prev = (idx - 1 + tabs.length) % tabs.length;
          tabs[prev].focus();
          switchPillar(prev, { direction: -1 });
        }
      });
    });

    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        switchPillar(currentIndex - 1, { direction: -1 });
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        switchPillar(currentIndex + 1, { direction: 1 });
      });
    }

    phaseButtons.forEach(function (btn, idx) {
      btn.addEventListener("click", function () {
        if (idx === currentPhase) return;
        currentPhase = idx;
        renderPhase(pillarData[currentIndex], currentPhase, true);
      });
    });

    document.querySelectorAll(".table-jump").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const targetSlug = btn.dataset.jump;
        const foundIdx = pillarData.findIndex(function (p) {
          return p.slug === targetSlug;
        });
        if (foundIdx >= 0) {
          switchPillar(foundIdx);
          const stage = document.querySelector(".pillar-stage");
          if (stage) {
            const top = stage.getBoundingClientRect().top + window.scrollY - 120;
            window.scrollTo({ top: Math.max(0, top), behavior: prefersReducedMotion ? "auto" : "smooth" });
          }
        }
      });
    });

    const printBtn = document.getElementById("print-dossier-btn");
    if (printBtn) {
      printBtn.addEventListener("click", function () {
        window.print();
      });
    }

    // Handle initial hash deep link
    function applyHash(instant) {
      const hash = (window.location.hash || "").replace(/^#/, "").trim();
      const idx = pillarData.findIndex(function (p) {
        return p.slug === hash;
      });
      if (idx >= 0) {
        switchPillar(idx, { instant: instant, force: true, updateHash: false });
      } else if (instant) {
        populatePillar(0);
      }
    }

    applyHash(true);
    window.addEventListener("hashchange", function () {
      applyHash(false);
    });

    window.addEventListener("resize", function () {
      positionActiveBar(tabs[currentIndex]);
    });
  }

  /* ------------------------------------------------------------------------
     SHOWCASE PAGE — Category Filters, Layout Toggle & Editorial Lightbox
     ------------------------------------------------------------------------ */
  function initShowcasePage() {
    if (document.body.dataset.page !== "showcase") return;

    const itemsData = {
      "tank-mapper": {
        code: "EX-01",
        theme: "Water & Climate",
        title: "Kundapally Minor Tank Atlas",
        image: "assets/images/pillar-water.jpg",
        alt: "Restored stone irrigation tank surrounded by green hills and solar panels",
        summary: "Students compiled seasonal shoreline photographs, inlet sketches, and reed-buffer notes to illustrate how modest desilting and boundary care restore stormwater capacity before peak monsoon months.",
        district: "Medchal-Malkajgiri & Adilabad",
        pillar: "01. Water, Ecology & Green Infrastructure",
        pillarLink: "pillars.html#water-green",
        team: "CMR School Student Water Club"
      },
      "edge-robotics": {
        code: "EX-02",
        theme: "Technology",
        title: "Low-Cost Civic Sensor Rover",
        image: "assets/images/pillar-deeptech.jpg",
        alt: "Students collaborating around robotics hardware inside a sunlit stone studio",
        summary: "Built from modular microcontrollers and locally sourced aluminum brackets, this prototype measures ambient surface heat, dust levels, and drain obstructions along school commute corridors.",
        district: "Hyderabad & Warangal",
        pillar: "02. AI, Deep-Tech & Youth Economy",
        pillarLink: "pillars.html#ai-economy",
        team: "District Hardware Cohort"
      },
      "soil-drip": {
        code: "EX-03",
        theme: "Agro & Health",
        title: "Solar Moisture Log for Smallholders",
        image: "assets/images/pillar-agro.jpg",
        alt: "Young researcher inspecting terraced green crops with solar sensors",
        summary: "Designed alongside family farms, this field log compares manual watering schedules against solar-powered soil-moisture probes to preserve groundwater in dryland millet and vegetable terraces.",
        district: "Nizamabad & Kamareddy",
        pillar: "04. Resilient Agriculture & Rural Markets",
        pillarLink: "pillars.html#resilient-agro",
        team: "Deccan Agronomy Study Group"
      },
      "kakatiya-stone": {
        code: "EX-04",
        theme: "Civic Heritage",
        title: "Kakatiya Geometry Field Monograph",
        image: "assets/images/pillar-heritage.jpg",
        alt: "Carved Kakatiya sandstone pillars and geometric arches in morning light",
        summary: "Architectural elevation drawings and daylight observations studying how sandstone overhangs, courtyards, and stepped plinths passively cool public gathering spaces across warm Deccan summers.",
        district: "Warangal & Mulugu",
        pillar: "06. Living Heritage, Craft & Tourism",
        pillarLink: "pillars.html#living-heritage",
        team: "Heritage Sketching Circle"
      },
      "policy-studio": {
        code: "EX-05",
        theme: "Civic Heritage",
        title: "District Youth Policy Roundtable",
        image: "assets/images/campus-seminar.jpg",
        alt: "Students and educators examining maps and charts around a wooden library table",
        summary: "Structured briefing seminars inviting students to compare district maps, debate trade-offs across infrastructure budgets, and draft concise two-page public memoranda.",
        district: "Kundapally, Telangana",
        pillar: "03. Equitable Learning & Languages",
        pillarLink: "pillars.html#equitable-learning",
        team: "CMR School Editorial Seminar"
      },
      "urban-shade": {
        code: "EX-06",
        theme: "Water & Climate",
        title: "Walkable Lakefront Shade Corridors",
        image: "assets/images/hero-telangana.jpg",
        alt: "Students walking across a modern stone courtyard overlooking calm lake water",
        summary: "Surface-temperature walk audits documenting how stone plazas, permeable pavers, and continuous native tree canopies shape daytime comfort near transit stops and waterfront libraries.",
        district: "Hyderabad Metropolitan Area",
        pillar: "01. Water, Ecology & Green Infrastructure",
        pillarLink: "pillars.html#water-green",
        team: "Urban Climate Field Team"
      },
      "trilingual-lab": {
        code: "EX-07",
        theme: "Technology",
        title: "Open Trilingual Science Readers",
        image: "",
        alt: "",
        summary: "Lightweight HTML study sheets explaining hydrology, circuit basics, and regional maps side by side in Telugu, English, and Urdu so labs run offline on any school browser.",
        district: "Suryapet, Vikarabad & Kundapally",
        pillar: "03. Equitable Learning & Languages",
        pillarLink: "pillars.html#equitable-learning",
        team: "Student Translation Desk"
      },
      "nutrition-ledger": {
        code: "EX-08",
        theme: "Agro & Health",
        title: "School Millet & Water Safety Index",
        image: "",
        alt: "",
        summary: "Monthly notebook templates connecting regional jowar and foxtail millet recipes with routine classroom drinking-water checks and hygiene awareness.",
        district: "Khammam & Asifabad",
        pillar: "05. Public Health & Biotechnology",
        pillarLink: "pillars.html#health-biotech",
        team: "Public Health Youth Fellows"
      }
    };

    const grid = document.getElementById("showcase-grid");
    const cards = Array.from(document.querySelectorAll(".showcase-card"));
    const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
    const viewButtons = Array.from(document.querySelectorAll(".view-btn"));

    const lightbox = document.getElementById("showcase-lightbox");
    const lbClose = document.getElementById("lightbox-close");
    const lbPrev = document.getElementById("lightbox-prev");
    const lbNext = document.getElementById("lightbox-next");
    const lbMediaWrap = document.getElementById("lightbox-media-wrap");
    const lbImg = document.getElementById("lightbox-image");

    let activeFilter = "all";
    let activeItemId = null;
    let lastFocusedCard = null;

    function getVisibleCards() {
      return cards.filter(function (c) {
        return !c.classList.contains("is-hidden");
      });
    }

    filterButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeFilter = btn.dataset.filter;
        filterButtons.forEach(function (b) {
          b.classList.toggle("is-active", b === btn);
        });
        cards.forEach(function (card) {
          const matches = activeFilter === "all" || card.dataset.category === activeFilter;
          card.classList.toggle("is-hidden", !matches);
        });
      });
    });

    viewButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const mode = btn.dataset.view;
        viewButtons.forEach(function (b) {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", String(active));
        });
        if (grid) grid.classList.toggle("is-list", mode === "list");
      });
    });

    function populateLightbox(id) {
      const item = itemsData[id];
      if (!item) return;
      activeItemId = id;
      safeText(document.getElementById("lightbox-code"), item.code);
      safeText(document.getElementById("lightbox-theme"), item.theme);
      safeText(document.getElementById("lightbox-title"), item.title);
      safeText(document.getElementById("lightbox-summary"), item.summary);
      safeText(document.getElementById("lightbox-district"), item.district);
      safeText(document.getElementById("lightbox-pillar"), item.pillar);
      safeText(document.getElementById("lightbox-team"), item.team);

      const link = document.getElementById("lightbox-pillar-link");
      if (link) link.setAttribute("href", item.pillarLink);

      if (lbMediaWrap && lbImg) {
        if (item.image) {
          lbMediaWrap.style.display = "block";
          lbImg.src = item.image;
          lbImg.alt = item.alt;
        } else {
          lbMediaWrap.style.display = "none";
          lbImg.removeAttribute("src");
        }
      }
    }

    function openLightbox(id, triggerEl) {
      if (!lightbox) return;
      lastFocusedCard = triggerEl || null;
      populateLightbox(id);
      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      if (lbClose) lbClose.focus();
    }

    function closeLightbox() {
      if (!lightbox) return;
      lightbox.classList.remove("is-open");
      lightbox.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      if (lastFocusedCard) lastFocusedCard.focus();
    }

    function stepLightbox(delta) {
      const visible = getVisibleCards();
      if (!visible.length) return;
      const idx = visible.findIndex(function (c) {
        return c.dataset.itemId === activeItemId;
      });
      const nextIdx = (idx + delta + visible.length) % visible.length;
      populateLightbox(visible[nextIdx].dataset.itemId);
    }

    cards.forEach(function (card) {
      card.addEventListener("click", function () {
        openLightbox(card.dataset.itemId, card);
      });
    });

    if (lbClose) lbClose.addEventListener("click", closeLightbox);
    if (lbPrev) lbPrev.addEventListener("click", function () { stepLightbox(-1); });
    if (lbNext) lbNext.addEventListener("click", function () { stepLightbox(1); });

    if (lightbox) {
      lightbox.addEventListener("click", function (e) {
        if (e.target === lightbox) closeLightbox();
      });
    }

    document.addEventListener("keydown", function (e) {
      if (!lightbox || !lightbox.classList.contains("is-open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") stepLightbox(-1);
      if (e.key === "ArrowRight") stepLightbox(1);
    });
  }

  /* ------------------------------------------------------------------------
     ABOUT PAGE — Roadmap Accordion & Local Proposal Briefing Desk
     ------------------------------------------------------------------------ */
  function initAboutPage() {
    if (document.body.dataset.page !== "about") return;

    // Accordion
    const triggers = Array.from(document.querySelectorAll(".accordion-trigger"));
    triggers.forEach(function (trigger) {
      trigger.addEventListener("click", function () {
        const panelId = trigger.getAttribute("aria-controls");
        const panel = document.getElementById(panelId);
        if (!panel) return;
        const expanded = trigger.getAttribute("aria-expanded") === "true";

        triggers.forEach(function (other) {
          const otherPanel = document.getElementById(other.getAttribute("aria-controls"));
          other.setAttribute("aria-expanded", "false");
          if (otherPanel) otherPanel.classList.remove("is-open");
        });

        if (!expanded) {
          trigger.setAttribute("aria-expanded", "true");
          panel.classList.add("is-open");
        }
      });
    });

    // Local Proposal Desk (localStorage)
    const STORAGE_KEY = "tr2047_youth_dispatches_v1";
    const form = document.getElementById("proposal-form");
    const listEl = document.getElementById("dispatch-list");
    const countEl = document.getElementById("dispatch-count");
    const clearBtn = document.getElementById("clear-dispatches-btn");

    if (!form || !listEl) return;

    function loadDispatches() {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
      } catch (err) {
        return [];
      }
    }

    function saveDispatches(items) {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
      } catch (err) {
        showToast("Browser storage is full or unavailable.");
      }
    }

    function renderDispatches() {
      const items = loadDispatches();
      safeText(countEl, String(items.length));
      if (clearBtn) {
        clearBtn.style.display = items.length ? "inline-flex" : "none";
      }

      if (!items.length) {
        listEl.innerHTML =
          '<div class="ledger-empty">No proposal notes saved in this browser yet. Use the briefing desk form to record a local idea for Telangana Rising 2047.</div>';
        return;
      }

      listEl.innerHTML = items
        .map(function (item) {
          return (
            '<article class="dispatch-item">' +
            '<div class="dispatch-item-top">' +
            "<h4>" +
            escapeHtml(item.title) +
            "</h4>" +
            '<button type="button" class="dispatch-remove" data-remove-id="' +
            escapeHtml(item.id) +
            '">Remove</button>' +
            "</div>" +
            '<div class="meta-line">' +
            "<span>" +
            escapeHtml(item.name) +
            "</span>" +
            '<span class="meta-sep" aria-hidden="true">·</span>' +
            "<span>" +
            escapeHtml(item.district) +
            "</span>" +
            '<span class="meta-sep" aria-hidden="true">·</span>' +
            "<span>" +
            escapeHtml(item.pillar) +
            "</span>" +
            "</div>" +
            "<p>" +
            escapeHtml(item.summary) +
            "</p>" +
            "</article>"
          );
        })
        .join("");

      listEl.querySelectorAll(".dispatch-remove").forEach(function (btn) {
        btn.addEventListener("click", function () {
          const id = btn.dataset.removeId;
          const remaining = loadDispatches().filter(function (entry) {
            return entry.id !== id;
          });
          saveDispatches(remaining);
          renderDispatches();
          showToast("Proposal note removed.");
        });
      });
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const name = form.name.value.trim();
      const district = form.district.value.trim();
      const pillar = form.pillar.value.trim();
      const title = form.title.value.trim();
      const summary = form.summary.value.trim();

      let valid = true;
      function checkField(value, errId, message) {
        const el = document.getElementById(errId);
        if (!value) {
          safeText(el, message);
          valid = false;
        } else {
          safeText(el, "");
        }
      }

      checkField(name, "err-name", "Please enter your name or team.");
      checkField(district, "err-district", "Please select a district.");
      checkField(pillar, "err-pillar", "Please choose a pillar.");
      checkField(title, "err-title", "Please add a short title.");
      if (summary.length < 15) {
        safeText(document.getElementById("err-summary"), "Please write at least 15 characters describing your proposal.");
        valid = false;
      } else {
        safeText(document.getElementById("err-summary"), "");
      }

      if (!valid) return;

      const items = loadDispatches();
      items.unshift({
        id: "d-" + Date.now(),
        name: name,
        district: district,
        pillar: pillar,
        title: title,
        summary: summary
      });
      saveDispatches(items);
      form.reset();
      renderDispatches();
      showToast("Proposal note saved locally in your browser.");
    });

    form.addEventListener("reset", function () {
      ["err-name", "err-district", "err-pillar", "err-title", "err-summary"].forEach(function (id) {
        safeText(document.getElementById(id), "");
      });
    });

    if (clearBtn) {
      clearBtn.addEventListener("click", function () {
        saveDispatches([]);
        renderDispatches();
        showToast("All saved proposal notes cleared.");
      });
    }

    renderDispatches();
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  initImageFallbacks();
  initMobileNav();
  initReadingProgress();
  initScrollReveal();
  initCorridorMap();
  initPillarsPage();
  initShowcasePage();
  initAboutPage();
})();
