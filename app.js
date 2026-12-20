/* ==========================================================================
   CTLAS — MAIN APPLICATION CONTROLLER
   Bilingual (EN / VI, Default: EN) • Dual-Theme (Dark / Light) • Calculators
   ========================================================================== */

(function () {
  const DATA = window.COSMOS_DATA;
  if (!DATA) return;

  const state = {
    lang: localStorage.getItem("ctlas_lang") || "en",
    theme: localStorage.getItem("ctlas_theme") || "dark",
    heroIsSim: false,
    activeEpochId: "cmb",
    currLevel: "all",
    currTopic: "all",
    currSearch: "",
    expandedCards: new Set(),
    planetGroup: "all",
    earthWeightKg: 60,
    activePlanetModalId: null,
    modalTab: "real",
    compPairId: "blackhole",
    galleryFilter: "all"
  };

  /* ------------------------------------------------------------------------
     NUMBER & DURATION FORMATTERS (BILINGUAL)
     ------------------------------------------------------------------------ */
  function fmtNumber(val, maxDec = 2) {
    if (!Number.isFinite(val)) return "∞";
    const abs = Math.abs(val);
    if (abs === 0) return "0";
    if (abs >= 1e9 || (abs > 0 && abs < 1e-3)) {
      const exp = Math.floor(Math.log10(abs));
      const mant = val / Math.pow(10, exp);
      const supMap = { "-": "⁻", "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹" };
      const sup = String(exp).split("").map((ch) => supMap[ch] || ch).join("");
      return `${mant.toFixed(2)} × 10${sup}`;
    }
    const locale = state.lang === "vi" ? "vi-VN" : "en-US";
    return val.toLocaleString(locale, { maximumFractionDigits: maxDec });
  }

  function fmtDurationSeconds(sec) {
    const vi = state.lang === "vi";
    if (sec < 60) return `${sec.toFixed(2)} ${vi ? "giây" : "sec"}`;
    if (sec < 3600) {
      const m = Math.floor(sec / 60);
      const s = Math.round(sec % 60);
      return vi ? `${m} phút ${s} giây` : `${m} min ${s} sec`;
    }
    if (sec < 86400) {
      const h = (sec / 3600).toFixed(2);
      return vi ? `${h} giờ` : `${h} hours`;
    }
    const years = sec / (365.25 * 86400);
    if (years < 1) {
      const days = (sec / 86400).toFixed(1);
      return vi ? `${days} ngày` : `${days} days`;
    }
    if (years < 1e6) return `${fmtNumber(years, 2)} ${vi ? "năm" : "years"}`;
    if (years < 1e9) return `${fmtNumber(years / 1e6, 2)} ${vi ? "triệu năm" : "million yrs"}`;
    return `${fmtNumber(years / 1e9, 2)} ${vi ? "tỷ năm" : "billion yrs"}`;
  }

  function tierLabel(level) {
    if (state.lang === "vi") {
      return level === "basic" ? "Cơ bản" : level === "intermediate" ? "Trung cấp" : "Nâng cao";
    }
    return level === "basic" ? "Basic" : level === "intermediate" ? "Intermediate" : "Advanced";
  }

  /* ------------------------------------------------------------------------
     THEME & LANGUAGE CONTROLLERS
     ------------------------------------------------------------------------ */
  function applyTheme(theme) {
    state.theme = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", state.theme);
    localStorage.setItem("ctlas_theme", state.theme);

    const icon = document.getElementById("themeIcon");
    const label = document.getElementById("themeLabel");
    const btn = document.getElementById("btnThemeToggle");
    const dict = DATA.i18n[state.lang];

    if (icon) icon.textContent = "◐";
    if (state.theme === "dark") {
      if (label) label.textContent = state.lang === "vi" ? "Sáng" : "Light";
      if (btn) {
        btn.setAttribute("title", dict.themeDarkTitle);
        btn.setAttribute("aria-label", dict.themeDarkTitle);
      }
    } else {
      if (label) label.textContent = state.lang === "vi" ? "Tối" : "Dark";
      if (btn) {
        btn.setAttribute("title", dict.themeLightTitle);
        btn.setAttribute("aria-label", dict.themeLightTitle);
      }
    }

    if (window.CosmosSims) {
      window.CosmosSims.setTheme(state.theme);
    }
  }

  function applyTranslations() {
    const dict = DATA.i18n[state.lang];
    document.documentElement.setAttribute("lang", state.lang);
    document.title = dict.pageTitle;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key === "orreryPlay" && window.CosmosSims && typeof window.CosmosSims.isOrreryRunning === "function") {
        el.textContent = window.CosmosSims.isOrreryRunning() ? dict.orreryPlay : dict.orreryResume;
        return;
      }
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (dict[key] !== undefined) el.setAttribute("placeholder", dict[key]);
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria");
      if (dict[key] !== undefined) el.setAttribute("aria-label", dict[key]);
    });

    const langText = document.getElementById("langToggleText");
    const langBtn = document.getElementById("btnLangToggle");
    if (langText) {
      langText.textContent = state.lang === "vi" ? "VI / EN" : "EN / VI";
    }
    if (langBtn) {
      langBtn.setAttribute("title", dict.langBtnTitle);
      langBtn.setAttribute("aria-label", dict.langBtnTitle);
    }

    if (window.CosmosSims) {
      window.CosmosSims.setLang(state.lang);
    }

    applyTheme(state.theme);
    renderHeroShowcase();
    renderTimeline();
    renderCurriculum();
    renderPlanets();
    updateRelativityCalc();
    populateDistancePresets();
    updateLightYearConverter();
    renderDistanceLadder();
    populateComparatorPairs();
    updateComparatorPair();
    renderGallery();
    if (state.activePlanetModalId) {
      openPlanetModal(state.activePlanetModalId);
    }
  }

  /* ------------------------------------------------------------------------
     HERO SHOWCASE TOGGLE (REAL JWST vs SIMULATED GRMHD BLACK HOLE)
     ------------------------------------------------------------------------ */
  function renderHeroShowcase() {
    const dict = DATA.i18n[state.lang];
    const badge = document.getElementById("heroModeBadge");
    const img = document.getElementById("heroMainImg");
    const cap = document.getElementById("heroCaptionText");
    if (!badge || !img || !cap) return;

    if (!state.heroIsSim) {
      badge.className = "img-mode-badge mode-real";
      badge.textContent = dict.heroVisualBadgeReal;
      img.src = "images/real/jwst-carina.jpg";
      img.alt = state.lang === "vi"
        ? "Tinh vân Carina Cosmic Cliffs chụp thực tế bởi Kính thiên văn Không gian James Webb"
        : "Real JWST NIRCam infrared observation of the Cosmic Cliffs in the Carina Nebula";
      cap.textContent = state.lang === "vi"
        ? "Tinh vân Carina (NGC 3324) cách Trái Đất 7.600 năm ánh sáng — photon hồng ngoại thực tế thu bởi gương mạ vàng 6,5m của JWST."
        : "Carina Nebula (NGC 3324) 7,600 light-years away — real infrared photons captured by JWST's 6.5-meter gold-coated mirror.";
    } else {
      badge.className = "img-mode-badge mode-sim";
      badge.textContent = dict.heroVisualBadgeSim;
      img.src = "images/sim/sim-blackhole-grmhd.jpg";
      img.alt = state.lang === "vi"
        ? "Ảnh mô phỏng siêu máy tính GRMHD đĩa bồi tụ và thấu kính hấp dẫn quanh hố đen Kerr"
        : "GRMHD relativistic ray-traced supercomputer simulation of a spinning Kerr black hole accretion disk";
      cap.textContent = state.lang === "vi"
        ? "Mô phỏng dò tia đường trắc địa tương đối rộng (GRMHD): ánh sáng mặt sau đĩa bồi tụ bị bẻ cong vòng qua bóng hố đen kèm hiệu ứng tăng sáng Doppler phía trái."
        : "General-Relativistic Magnetohydrodynamics (GRMHD) simulation showing curved-spacetime lensing of the far accretion disk and Lorentz Doppler beaming.";
    }
  }

  /* ------------------------------------------------------------------------
     SECTION 1: COSMIC TIMELINE
     ------------------------------------------------------------------------ */
  function renderTimeline() {
    const rail = document.getElementById("timelineRail");
    const detail = document.getElementById("timelineDetailCard");
    if (!rail || !detail) return;
    const dict = DATA.i18n[state.lang];

    rail.innerHTML = DATA.cosmicTimeline
      .map((ep) => {
        const isActive = ep.id === state.activeEpochId;
        return `
          <button
            type="button"
            role="tab"
            aria-selected="${isActive}"
            class="epoch-btn ${isActive ? "active" : ""}"
            data-epoch="${ep.id}"
          >
            <span class="epoch-time">${ep.time[state.lang]}</span>
            <span class="epoch-name">${ep.title[state.lang]}</span>
          </button>
        `;
      })
      .join("");

    rail.querySelectorAll(".epoch-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeEpochId = btn.getAttribute("data-epoch");
        renderTimeline();
      });
    });

    const active = DATA.cosmicTimeline.find((e) => e.id === state.activeEpochId) || DATA.cosmicTimeline[0];
    const epochTempText = typeof active.temp === "object" ? active.temp[state.lang] : active.temp;
    detail.innerHTML = `
      <div class="timeline-detail-top">
        <h3>${active.title[state.lang]}</h3>
        <div class="epoch-badges">
          <span class="tier-badge tier-${active.level}">${tierLabel(active.level)}</span>
          <span class="meta-chip">${dict.epochTempLbl}: ${epochTempText}</span>
          <span class="meta-chip">${dict.epochRedshiftLbl}: ${active.redshift}</span>
        </div>
      </div>
      <p style="margin:0; font-size:0.94rem;">${active.desc[state.lang]}</p>
      <div class="epoch-physics-note">
        <strong>${dict.epochPhysicsLbl}:</strong> ${active.physics[state.lang]}
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     SECTION 2: TIERED CURRICULUM (BASIC -> INTERMEDIATE -> ADVANCED)
     ------------------------------------------------------------------------ */
  function renderCurriculum() {
    const grid = document.getElementById("curriculumGrid");
    if (!grid) return;
    const dict = DATA.i18n[state.lang];
    const q = state.currSearch.trim().toLowerCase();

    const filtered = DATA.curriculum.filter((item) => {
      if (state.currLevel !== "all" && item.level !== state.currLevel) return false;
      if (state.currTopic !== "all" && item.topic !== state.currTopic) return false;
      if (!q) return true;
      const formulaStr = typeof item.formula === "object" ? item.formula[state.lang] : item.formula;
      const haystack = [
        item.title[state.lang],
        item.summary[state.lang],
        formulaStr,
        item.deepDive[state.lang],
        ...item.keyPoints[state.lang]
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });

    if (filtered.length === 0) {
      grid.innerHTML = `<div class="sim-card" style="grid-column:1/-1; text-align:center;">
        ${state.lang === "vi" ? "Không tìm thấy chủ đề phù hợp với từ khóa lọc." : "No matching astrophysics modules found."}
      </div>`;
      return;
    }

    grid.innerHTML = filtered
      .map((item, idx) => {
        const isExpanded = state.expandedCards.has(item.id);
        const pointsHtml = item.keyPoints[state.lang]
          .map((pt) => `<li>${pt}</li>`)
          .join("");
        const formulaStr = typeof item.formula === "object" ? item.formula[state.lang] : item.formula;
        const ordinal = String(DATA.curriculum.indexOf(item) + 1).padStart(2, "0");
        return `
          <article class="curr-card">
            <div class="curr-card-top">
              <span class="curr-index">NO. ${ordinal}</span>
              <span class="tier-badge tier-${item.level}">${tierLabel(item.level)}</span>
            </div>
            <h3 class="curr-title">${item.title[state.lang]}</h3>
            <p class="curr-summary">${item.summary[state.lang]}</p>
            <div class="formula-box" title="${dict.formulaLabel}">${formulaStr}</div>
            <ul class="curr-points">${pointsHtml}</ul>
            <div class="curr-deepdive ${isExpanded ? "" : "hidden"}" id="deep-${item.id}">
              ${item.deepDive[state.lang]}
            </div>
            <button
              type="button"
              class="btn btn-sm btn-outline curr-toggle-btn"
              data-toggle-deep="${item.id}"
              aria-expanded="${isExpanded}"
            >
              ${isExpanded ? dict.hideDeepDive : dict.readDeepDive}
            </button>
          </article>
        `;
      })
      .join("");

    grid.querySelectorAll("[data-toggle-deep]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-toggle-deep");
        if (state.expandedCards.has(id)) {
          state.expandedCards.delete(id);
        } else {
          state.expandedCards.add(id);
        }
        renderCurriculum();
      });
    });
  }

  /* ------------------------------------------------------------------------
     SECTION 3: PLANETARY CARDS & DEEP-DIVE MODAL
     ------------------------------------------------------------------------ */
  function renderPlanets() {
    const grid = document.getElementById("planetsGrid");
    if (!grid) return;
    const dict = DATA.i18n[state.lang];

    const list = DATA.planets.filter((p) => state.planetGroup === "all" || p.group === state.planetGroup);

    grid.innerHTML = list
      .map((p) => {
        const weightHere = (state.earthWeightKg * p.gravityG).toFixed(1);
        const badgeClass = p.isSimulatedOnly ? "mode-sim" : "mode-real";
        const badgeText = p.isSimulatedOnly ? dict.badgeSim : dict.badgeReal;
        const distText = p.id === "sun"
          ? "0 AU"
          : p.id === "trappist1e"
            ? "0.029 AU (40.66 ly)"
            : `${p.orbitAU} AU`;

        return `
          <article class="planet-card">
            <div class="planet-thumb-wrap">
              <img
                src="${p.realImg}"
                alt="${p.name[state.lang]}"
                loading="lazy"
                decoding="async"
                width="400"
                height="260"
                class="planet-thumb-img"
              />
              <span class="img-mode-badge ${badgeClass} planet-thumb-badge">${badgeText}</span>
            </div>
            <div class="planet-card-body">
              <span class="planet-type-lbl">${p.typeLabel[state.lang]}</span>
              <h3 class="planet-card-title">${p.name[state.lang]}</h3>
              <p class="planet-card-desc">${p.tagline[state.lang]}</p>

              <div class="planet-stats-mini">
                <div>
                  <span>${dict.cardDistSun}</span>
                  <strong>${distText}</strong>
                </div>
                <div>
                  <span>${dict.cardLightTime}</span>
                  <strong>${p.lightTime[state.lang]}</strong>
                </div>
                <div>
                  <span>${dict.cardGravity}</span>
                  <strong>${p.gravityG} g</strong>
                </div>
                <div>
                  <span>${dict.cardYourWeight}</span>
                  <strong class="accent-cyan">${weightHere} kg</strong>
                </div>
              </div>

              <button
                type="button"
                class="btn btn-sm btn-secondary"
                style="margin-top:auto;"
                data-open-planet="${p.id}"
              >
                ${dict.cardInspectBtn}
              </button>
            </div>
          </article>
        `;
      })
      .join("");

    grid.querySelectorAll("[data-open-planet]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openPlanetModal(btn.getAttribute("data-open-planet"));
      });
    });
  }

  function openPlanetModal(planetId) {
    const planet = DATA.planets.find((p) => p.id === planetId);
    if (!planet) return;
    state.activePlanetModalId = planetId;

    const dict = DATA.i18n[state.lang];
    const backdrop = document.getElementById("planetModalBackdrop");
    const img = document.getElementById("modalPlanetImg");
    const badge = document.getElementById("modalImgBadge");
    const typeEl = document.getElementById("modalPlanetType");
    const titleEl = document.getElementById("modalPlanetTitle");
    const tagEl = document.getElementById("modalPlanetTagline");
    const telGrid = document.getElementById("modalTelemetryGrid");
    const atmEl = document.getElementById("modalPlanetAtm");
    const basicEl = document.getElementById("modalPlanetBasic");
    const advEl = document.getElementById("modalPlanetAdv");
    const layersLegend = document.getElementById("modalLayersLegend");

    if (img) {
      img.src = planet.realImg;
      img.alt = planet.name[state.lang];
    }
    if (badge) {
      badge.className = `img-mode-badge modal-img-badge ${planet.isSimulatedOnly ? "mode-sim" : "mode-real"}`;
      badge.textContent = planet.isSimulatedOnly ? dict.badgeSim : dict.badgeReal;
    }
    if (typeEl) typeEl.textContent = planet.typeLabel[state.lang];
    if (titleEl) titleEl.textContent = planet.name[state.lang];
    if (tagEl) tagEl.textContent = planet.tagline[state.lang];
    if (atmEl) atmEl.textContent = typeof planet.atmosphere === "object" ? planet.atmosphere[state.lang] : planet.atmosphere;
    if (basicEl) basicEl.textContent = planet.basic[state.lang];
    if (advEl) advEl.textContent = planet.advanced[state.lang];

    const vi = state.lang === "vi";
    if (telGrid) {
      telGrid.innerHTML = `
        <div class="t-mini"><span>${vi ? "Bán kính TB" : "Mean Radius"}</span><strong>${fmtNumber(planet.radiusKm, 1)} km</strong></div>
        <div class="t-mini"><span>${vi ? "Khối lượng (M⊕)" : "Mass (Earth=1)"}</span><strong>${fmtNumber(planet.massEarth, 3)} M⊕</strong></div>
        <div class="t-mini"><span>${vi ? "Vận tốc thoát (v_e)" : "Escape Velocity"}</span><strong>${planet.escapeKmS} km/s</strong></div>
        <div class="t-mini"><span>${vi ? "Chu kỳ quỹ đạo" : "Orbital Period"}</span><strong>${fmtNumber(planet.periodDays, 1)} ${vi ? "ngày" : "days"}</strong></div>
        <div class="t-mini"><span>${vi ? "Nhiệt độ" : "Temperature"}</span><strong>${vi ? planet.tempC : planet.tempEn}</strong></div>
        <div class="t-mini"><span>${vi ? "Số mặt trăng" : "Known Moons"}</span><strong>${planet.moons}</strong></div>
      `;
    }

    if (layersLegend) {
      layersLegend.innerHTML = (planet.layers || [])
        .map(
          (l) =>
            `<li><span class="layer-swatch" style="background:${l.color}"></span><span>${vi ? l.vi : l.en}</span></li>`
        )
        .join("");
    }

    if (window.CosmosSims) {
      window.CosmosSims.renderPlanetCutaway(planet);
    }

    setModalTab(state.modalTab);
    if (backdrop) backdrop.classList.remove("hidden");
  }

  function setModalTab(tab) {
    state.modalTab = tab === "sim" ? "sim" : "real";
    const btnReal = document.getElementById("btnModalRealView");
    const btnSim = document.getElementById("btnModalSimView");
    const paneReal = document.getElementById("modalRealPane");
    const paneSim = document.getElementById("modalSimPane");

    if (btnReal) btnReal.classList.toggle("active", state.modalTab === "real");
    if (btnSim) btnSim.classList.toggle("active", state.modalTab === "sim");
    if (paneReal) paneReal.classList.toggle("hidden", state.modalTab !== "real");
    if (paneSim) paneSim.classList.toggle("hidden", state.modalTab !== "sim");
  }

  function closePlanetModal() {
    state.activePlanetModalId = null;
    const backdrop = document.getElementById("planetModalBackdrop");
    if (backdrop) backdrop.classList.add("hidden");
  }

  /* ------------------------------------------------------------------------
     SECTION 4: SPECIAL RELATIVITY LORENTZ CALCULATOR
     ------------------------------------------------------------------------ */
  function updateRelativityCalc() {
    const slider = document.getElementById("relVelocityRange");
    if (!slider) return;

    const pct = Math.min(99.99, Math.max(0.1, parseFloat(slider.value) || 86.6));
    const beta = pct / 100;
    const gamma = 1 / Math.sqrt(1 - beta * beta);
    const speedKms = beta * DATA.constants.c_kms;

    const restDistLy = 4.2465; // Proxima Centauri
    const earthYears = restDistLy / beta;
    const shipYears = earthYears / gamma;
    const contractedLy = restDistLy / gamma;

    // Kinetic energy per 1 kg: (gamma - 1) * c^2 Joules
    const c_mps = DATA.constants.c_mps;
    const keJoules = (gamma - 1) * c_mps * c_mps;

    const vi = state.lang === "vi";
    const elDisp = document.getElementById("relVelocityDisplay");
    const elGamma = document.getElementById("relGammaOut");
    const elSpeed = document.getElementById("relSpeedKmsOut");
    const elEarth = document.getElementById("relEarthTimeOut");
    const elShip = document.getElementById("relShipTimeOut");
    const elLen = document.getElementById("relLengthOut");
    const elEnergy = document.getElementById("relEnergyOut");
    const barLbl = document.getElementById("shipContractBarLabel");
    const barFill = document.getElementById("shipContractBarFill");

    if (elDisp) elDisp.textContent = `${pct.toFixed(2)}% c`;
    if (elGamma) elGamma.textContent = `${gamma.toFixed(3)}×`;
    if (elSpeed) elSpeed.textContent = `${fmtNumber(speedKms, 0)} km/s`;
    if (elEarth) elEarth.textContent = `${earthYears.toFixed(2)} ${vi ? "năm" : "years"}`;
    if (elShip) elShip.textContent = `${shipYears.toFixed(2)} ${vi ? "năm" : "years"}`;
    if (elLen) elLen.textContent = `${contractedLy.toFixed(3)} ly`;
    if (elEnergy) elEnergy.textContent = `${fmtNumber(keJoules, 2)} J`;
    if (barLbl) barLbl.textContent = `L (${vi ? "Tàu" : "Ship"}): ${contractedLy.toFixed(3)} ly`;
    if (barFill) barFill.style.width = `${Math.max(1.5, (1 / gamma) * 100).toFixed(1)}%`;
  }

  /* ------------------------------------------------------------------------
     SECTION 5: LIGHT-YEAR CONVERTER & DISTANCE LADDER
     ------------------------------------------------------------------------ */
  function populateDistancePresets() {
    const sel = document.getElementById("lyPresetSelect");
    if (!sel) return;
    const prev = sel.value || "proxima";
    sel.innerHTML = DATA.distancePresets
      .map((p) => `<option value="${p.id}">${p.label[state.lang]}</option>`)
      .join("");
    sel.value = DATA.distancePresets.some((p) => p.id === prev) ? prev : "proxima";
  }

  function updateLightYearConverter() {
    const inp = document.getElementById("lyDistanceInput");
    const unitSel = document.getElementById("lyUnitSelect");
    if (!inp || !unitSel) return;

    const raw = Math.max(1e-12, parseFloat(inp.value) || 1);
    const unit = unitSel.value;
    const C = DATA.constants;

    let distKm = raw;
    if (unit === "ly") distKm = raw * C.ly_km;
    else if (unit === "pc") distKm = raw * C.pc_km;
    else if (unit === "au") distKm = raw * C.au_km;
    else if (unit === "lmin") distKm = raw * C.c_kms * 60;

    const inLy = distKm / C.ly_km;
    const inPc = distKm / C.pc_km;
    const inAu = distKm / C.au_km;

    const outLy = document.getElementById("outLy");
    const outPc = document.getElementById("outPc");
    const outAu = document.getElementById("outAu");
    const outKm = document.getElementById("outKm");

    if (outLy) outLy.textContent = `${fmtNumber(inLy, 4)} ly`;
    if (outPc) outPc.textContent = `${fmtNumber(inPc, 4)} pc`;
    if (outAu) outAu.textContent = `${fmtNumber(inAu, 2)} AU`;
    if (outKm) outKm.textContent = `${fmtNumber(distKm, 1)} km`;

    const tLight = document.getElementById("travelLightOut");
    const tParker = document.getElementById("travelParkerOut");
    const tVoyager = document.getElementById("travelVoyagerOut");
    const tJet = document.getElementById("travelJetOut");

    if (tLight) tLight.textContent = fmtDurationSeconds(distKm / C.c_kms);
    if (tParker) tParker.textContent = fmtDurationSeconds(distKm / C.parker_probe_kms);
    if (tVoyager) tVoyager.textContent = fmtDurationSeconds(distKm / C.voyager1_kms);
    if (tJet) tJet.textContent = fmtDurationSeconds(distKm / C.jet_kms);
  }

  function renderDistanceLadder() {
    const grid = document.getElementById("distanceLadderGrid");
    if (!grid) return;
    const vi = state.lang === "vi";
    grid.innerHTML = DATA.distanceLadder
      .map(
        (st) => {
          const rangeStr = typeof st.range === "object" ? st.range[state.lang] : st.range;
          return `
        <article class="ladder-card">
          <span class="ladder-step-num">${vi ? "Bậc" : "Rung"} ${st.step} • ${rangeStr}</span>
          <h4>${st.method[state.lang]}</h4>
          <p>${st.desc[state.lang]}</p>
        </article>
      `;
        }
      )
      .join("");
  }

  /* ------------------------------------------------------------------------
     SECTION 6: REAL VS. SIMULATED COMPARATOR & GALLERY
     ------------------------------------------------------------------------ */
  function populateComparatorPairs() {
    const sel = document.getElementById("compPairSelect");
    if (!sel) return;
    sel.innerHTML = DATA.comparisons
      .map((c) => `<option value="${c.id}">${c.label[state.lang]}</option>`)
      .join("");
    sel.value = state.compPairId;
  }

  function updateComparatorPair() {
    const pair = DATA.comparisons.find((c) => c.id === state.compPairId) || DATA.comparisons[0];
    const realImg = document.getElementById("compRealImg");
    const simImg = document.getElementById("compSimImg");
    const realExp = document.getElementById("compRealExplain");
    const simExp = document.getElementById("compSimExplain");

    if (realImg) realImg.src = pair.realImg;
    if (simImg) simImg.src = pair.simImg;
    if (realExp) realExp.textContent = pair.realMeta[state.lang];
    if (simExp) simExp.textContent = pair.simMeta[state.lang];
  }

  function renderGallery() {
    const grid = document.getElementById("galleryGrid");
    if (!grid) return;
    const dict = DATA.i18n[state.lang];

    const items = DATA.gallery.filter(
      (g) => state.galleryFilter === "all" || g.category === state.galleryFilter
    );

    grid.innerHTML = items
      .map((g) => {
        const isReal = g.category === "real";
        return `
          <article class="gallery-card">
            <div class="gallery-img-wrap">
              <img
                src="${g.img}"
                alt="${g.title[state.lang]}"
                loading="lazy"
                decoding="async"
                width="480"
                height="300"
                class="gallery-img"
              />
              <span class="img-mode-badge ${isReal ? "mode-real" : "mode-sim"} gallery-badge-pos">
                ${isReal ? dict.badgeReal : dict.badgeSim}
              </span>
            </div>
            <div class="gallery-body">
              <div class="gallery-meta-row">
                <span>${g.instrument}</span>
                <span>${g.distance[state.lang]}</span>
              </div>
              <h3 class="gallery-title">${g.title[state.lang]}</h3>
              <p class="gallery-desc">${g.desc[state.lang]}</p>
            </div>
          </article>
        `;
      })
      .join("");
  }

  /* ------------------------------------------------------------------------
     EVENT BINDINGS & BOOTSTRAP
     ------------------------------------------------------------------------ */
  function bindEvents() {
    const btnLang = document.getElementById("btnLangToggle");
    if (btnLang) {
      btnLang.addEventListener("click", () => {
        state.lang = state.lang === "vi" ? "en" : "vi";
        localStorage.setItem("ctlas_lang", state.lang);
        applyTranslations();
      });
    }

    const btnTheme = document.getElementById("btnThemeToggle");
    if (btnTheme) {
      btnTheme.addEventListener("click", () => {
        applyTheme(state.theme === "dark" ? "light" : "dark");
      });
    }

    const btnHeroSwap = document.getElementById("btnHeroSwapVisual");
    if (btnHeroSwap) {
      btnHeroSwap.addEventListener("click", () => {
        state.heroIsSim = !state.heroIsSim;
        renderHeroShowcase();
      });
    }

    // Curriculum filters
    document.querySelectorAll("#levelTabs .level-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("#levelTabs .level-tab").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.currLevel = btn.getAttribute("data-level");
        renderCurriculum();
      });
    });

    document.querySelectorAll("#topicPills .topic-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("#topicPills .topic-pill").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.currTopic = btn.getAttribute("data-topic");
        renderCurriculum();
      });
    });

    const currSearch = document.getElementById("curriculumSearch");
    if (currSearch) {
      currSearch.addEventListener("input", () => {
        state.currSearch = currSearch.value;
        renderCurriculum();
      });
    }

    // Planet group filters & weight input
    document.querySelectorAll("#planetGroupPills .topic-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("#planetGroupPills .topic-pill").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.planetGroup = btn.getAttribute("data-pgroup");
        renderPlanets();
      });
    });

    const weightInp = document.getElementById("earthWeightInput");
    if (weightInp) {
      weightInp.addEventListener("input", () => {
        state.earthWeightKg = Math.max(1, parseFloat(weightInp.value) || 60);
        renderPlanets();
      });
    }

    // Relativity slider & quick chips
    const relRange = document.getElementById("relVelocityRange");
    if (relRange) relRange.addEventListener("input", updateRelativityCalc);

    document.querySelectorAll(".v-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        if (relRange) {
          relRange.value = chip.getAttribute("data-v");
          updateRelativityCalc();
        }
      });
    });

    // Light-Year converter inputs
    const lyInp = document.getElementById("lyDistanceInput");
    const lyUnit = document.getElementById("lyUnitSelect");
    const lyPreset = document.getElementById("lyPresetSelect");

    if (lyInp) lyInp.addEventListener("input", updateLightYearConverter);
    if (lyUnit) lyUnit.addEventListener("change", updateLightYearConverter);
    if (lyPreset) {
      lyPreset.addEventListener("change", () => {
        const found = DATA.distancePresets.find((p) => p.id === lyPreset.value);
        if (found && lyInp && lyUnit) {
          lyUnit.value = "ly";
          lyInp.value = found.ly;
          updateLightYearConverter();
        }
      });
    }

    // Split-screen Real vs Simulated Comparator
    const splitRange = document.getElementById("splitRangeInput");
    const splitClip = document.getElementById("splitRealClip");
    const splitLine = document.getElementById("splitDividerLine");
    if (splitRange && splitClip && splitLine) {
      splitRange.addEventListener("input", () => {
        const pct = `${splitRange.value}%`;
        splitClip.style.width = pct;
        splitLine.style.left = pct;
      });
    }

    const compSelect = document.getElementById("compPairSelect");
    if (compSelect) {
      compSelect.addEventListener("change", () => {
        state.compPairId = compSelect.value;
        updateComparatorPair();
      });
    }

    // Gallery filter tabs
    document.querySelectorAll("#galleryFilterBar .level-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("#galleryFilterBar .level-tab").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.galleryFilter = btn.getAttribute("data-gfilter");
        renderGallery();
      });
    });

    // Planet Modal events
    const btnCloseModal = document.getElementById("btnClosePlanetModal");
    const modalBackdrop = document.getElementById("planetModalBackdrop");
    const btnRealTab = document.getElementById("btnModalRealView");
    const btnSimTab = document.getElementById("btnModalSimView");

    if (btnCloseModal) btnCloseModal.addEventListener("click", closePlanetModal);
    if (modalBackdrop) {
      modalBackdrop.addEventListener("click", (evt) => {
        if (evt.target === modalBackdrop) closePlanetModal();
      });
    }
    if (btnRealTab) btnRealTab.addEventListener("click", () => setModalTab("real"));
    if (btnSimTab) btnSimTab.addEventListener("click", () => setModalTab("sim"));

    document.addEventListener("keydown", (evt) => {
      if (evt.key === "Escape" && state.activePlanetModalId) {
        closePlanetModal();
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    bindEvents();
    if (window.CosmosSims) {
      window.CosmosSims.initAll({
        lang: state.lang,
        theme: state.theme,
        onSelectPlanet: (planetId) => openPlanetModal(planetId)
      });
    }
    applyTranslations();
  });
})();
