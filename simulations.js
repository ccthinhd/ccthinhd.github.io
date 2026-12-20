/* ==========================================================================
   CTLAS — INTERACTIVE HTML5 CANVAS ASTROPHYSICS SIMULATIONS
   1. Theme-Adaptive Ambient Starfield
   2. Keplerian Solar System Orrery (Click-to-Inspect Planets)
   3. Real-Time Photon Propagation Race (1c vs Parker Solar Probe)
   4. Kerr Black Hole Gravitational Lensing & Relativistic Doppler Disk
   5. Planetary Interior Structure Cutaway Renderer
   ========================================================================== */

(function () {
  const Sims = {
    lang: "en",
    theme: "dark",
    onSelectPlanet: null
  };

  /* ------------------------------------------------------------------------
     1. AMBIENT STARFIELD
     ------------------------------------------------------------------------ */
  function initAmbientStars() {
    const canvas = document.getElementById("ambientStarsCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let stars = [];

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      const count = Math.min(160, Math.floor((canvas.width * canvas.height) / 11000));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.45 + 0.35,
        phase: Math.random() * Math.PI * 2,
        speed: 0.008 + Math.random() * 0.018
      }));
    }

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const isLight = Sims.theme === "light";
      for (const s of stars) {
        s.phase += s.speed;
        const alpha = isLight
          ? 0.08 + 0.09 * Math.sin(s.phase)
          : 0.28 + 0.45 * Math.sin(s.phase);
        ctx.fillStyle = isLight
          ? `rgba(3, 105, 161, ${alpha.toFixed(3)})`
          : `rgba(216, 236, 255, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      requestAnimationFrame(draw);
    }

    window.addEventListener("resize", resize);
    resize();
    requestAnimationFrame(draw);
  }

  /* ------------------------------------------------------------------------
     2. SOLAR SYSTEM KEPLERIAN ORRERY
     ------------------------------------------------------------------------ */
  function initSolarOrrery() {
    const canvas = document.getElementById("solarOrreryCanvas");
    if (!canvas || !window.COSMOS_DATA) return;
    const ctx = canvas.getContext("2d");

    const playBtn = document.getElementById("btnOrreryPlayPause");
    const speedRange = document.getElementById("orrerySpeedRange");
    const speedVal = document.getElementById("orrerySpeedVal");
    const chkOrbits = document.getElementById("chkShowOrbits");
    const chkLabels = document.getElementById("chkShowLabels");

    let running = true;
    let speedMult = 1.2;
    let hoveredId = null;

    // Schematic visually balanced orbital radii (px) while preserving true Kepler angular rate ordering
    const orreryBodies = [
      { id: "sun", rOrbit: 0, size: 22, omega: 0, angle: 0, color: "#ffb703" },
      { id: "mercury", rOrbit: 44, size: 4.3, omega: 4.15, angle: 0.8, color: "#a8a29e" },
      { id: "venus", rOrbit: 66, size: 6.2, omega: 1.62, angle: 2.3, color: "#facc15" },
      { id: "earth", rOrbit: 92, size: 6.6, omega: 1.0, angle: 4.1, color: "#38bdf8", hasMoon: true },
      { id: "mars", rOrbit: 118, size: 5.2, omega: 0.53, angle: 5.4, color: "#ef4444" },
      { id: "jupiter", rOrbit: 162, size: 13.5, omega: 0.22, angle: 1.1, color: "#f59e0b" },
      { id: "saturn", rOrbit: 204, size: 11.4, omega: 0.13, angle: 3.4, color: "#fcd34d", rings: true },
      { id: "uranus", rOrbit: 244, size: 8.6, omega: 0.075, angle: 0.3, color: "#67e8f9" },
      { id: "neptune", rOrbit: 280, size: 8.4, omega: 0.048, angle: 4.9, color: "#3b82f6" },
      { id: "pluto", rOrbit: 312, size: 3.8, omega: 0.032, angle: 2.0, color: "#d6b899" }
    ];

    const bgStars = Array.from({ length: 130 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.2 + 0.3,
      a: 0.25 + Math.random() * 0.55
    }));

    const asteroids = Array.from({ length: 140 }, (_, idx) => ({
      r: 136 + (idx % 7) * 1.8,
      angle: (idx / 140) * Math.PI * 2 + (idx % 5) * 0.07
    }));

    if (playBtn) {
      playBtn.addEventListener("click", () => {
        running = !running;
        const dict = window.COSMOS_DATA.i18n[Sims.lang];
        playBtn.textContent = running ? dict.orreryPlay : dict.orreryResume;
      });
    }

    if (speedRange) {
      speedRange.addEventListener("input", () => {
        speedMult = parseFloat(speedRange.value) || 1;
        if (speedVal) speedVal.textContent = `${speedMult.toFixed(1)}×`;
      });
    }

    function getCanvasCoords(evt) {
      const rect = canvas.getBoundingClientRect();
      const scaleX = canvas.width / rect.width;
      const scaleY = canvas.height / rect.height;
      return {
        x: (evt.clientX - rect.left) * scaleX,
        y: (evt.clientY - rect.top) * scaleY
      };
    }

    function findHitBody(mx, my) {
      const cx = canvas.width / 2;
      const cy = canvas.height / 2;
      for (const b of orreryBodies) {
        const bx = cx + Math.cos(b.angle) * b.rOrbit * 1.48;
        const by = cy + Math.sin(b.angle) * b.rOrbit * 0.68;
        const dist = Math.hypot(mx - bx, my - by);
        if (dist <= Math.max(14, b.size + 6)) return b.id;
      }
      return null;
    }

    canvas.addEventListener("mousemove", (evt) => {
      const pt = getCanvasCoords(evt);
      hoveredId = findHitBody(pt.x, pt.y);
      canvas.style.cursor = hoveredId ? "pointer" : "default";
    });

    canvas.addEventListener("click", (evt) => {
      const pt = getCanvasCoords(evt);
      const hit = findHitBody(pt.x, pt.y);
      if (hit && typeof Sims.onSelectPlanet === "function") {
        Sims.onSelectPlanet(hit);
      }
    });

    let lastTime = performance.now();
    function tick(now) {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      ctx.fillStyle = "#040713";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      for (const s of bgStars) {
        ctx.fillStyle = `rgba(210, 230, 255, ${s.a})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      const cx = canvas.width / 2;
      const cy = canvas.height / 2;
      const scaleX = 1.48;
      const scaleY = 0.68;

      // Asteroid belt between Mars and Jupiter
      ctx.fillStyle = "rgba(148, 163, 184, 0.34)";
      for (const ast of asteroids) {
        if (running) ast.angle += 0.31 * speedMult * dt * 0.45;
        const ax = cx + Math.cos(ast.angle) * ast.r * scaleX;
        const ay = cy + Math.sin(ast.angle) * ast.r * scaleY;
        ctx.fillRect(ax, ay, 1.5, 1.5);
      }

      const showOrbits = !chkOrbits || chkOrbits.checked;
      const showLabels = !chkLabels || chkLabels.checked;

      for (const b of orreryBodies) {
        if (b.rOrbit > 0 && showOrbits) {
          ctx.strokeStyle = hoveredId === b.id
            ? "rgba(56, 189, 248, 0.75)"
            : "rgba(148, 163, 184, 0.2)";
          ctx.lineWidth = hoveredId === b.id ? 1.8 : 1;
          ctx.beginPath();
          ctx.ellipse(cx, cy, b.rOrbit * scaleX, b.rOrbit * scaleY, 0, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      for (const b of orreryBodies) {
        if (running && b.rOrbit > 0) {
          b.angle += b.omega * speedMult * dt * 0.55;
        }

        const bx = cx + Math.cos(b.angle) * b.rOrbit * scaleX;
        const by = cy + Math.sin(b.angle) * b.rOrbit * scaleY;

        if (b.id === "sun") {
          const glow = ctx.createRadialGradient(cx, cy, 4, cx, cy, 52);
          glow.addColorStop(0, "rgba(255, 245, 200, 1)");
          glow.addColorStop(0.38, "rgba(255, 183, 3, 0.85)");
          glow.addColorStop(1, "rgba(251, 133, 0, 0)");
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(cx, cy, 52, 0, Math.PI * 2);
          ctx.fill();
        }

        if (b.rings) {
          ctx.strokeStyle = "rgba(253, 230, 138, 0.72)";
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.ellipse(bx, by, b.size * 2.1, b.size * 0.72, -0.25, 0, Math.PI * 2);
          ctx.stroke();
        }

        ctx.fillStyle = b.color;
        ctx.beginPath();
        ctx.arc(bx, by, b.size, 0, Math.PI * 2);
        ctx.fill();

        if (hoveredId === b.id) {
          ctx.strokeStyle = "#ffffff";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(bx, by, b.size + 4, 0, Math.PI * 2);
          ctx.stroke();
        }

        if (b.hasMoon) {
          const mAngle = b.angle * 9;
          const mx = bx + Math.cos(mAngle) * 13;
          const my = by + Math.sin(mAngle) * 8;
          ctx.fillStyle = "#e2e8f0";
          ctx.beginPath();
          ctx.arc(mx, my, 2.1, 0, Math.PI * 2);
          ctx.fill();
        }

        if (showLabels) {
          const pData = window.COSMOS_DATA.planets.find((p) => p.id === b.id);
          const shortName = pData
            ? pData.name[Sims.lang].split("(")[0].trim()
            : b.id;
          ctx.font = hoveredId === b.id ? "700 12px Segoe UI, sans-serif" : "600 11px Segoe UI, sans-serif";
          ctx.fillStyle = hoveredId === b.id ? "#38bdf8" : "rgba(241, 245, 249, 0.88)";
          ctx.textAlign = "center";
          ctx.fillText(shortName, bx, by - b.size - 7);
        }
      }

      requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
    Sims.isOrreryRunning = () => running;
  }

  /* ------------------------------------------------------------------------
     3. REAL-TIME PHOTON PROPAGATION SIMULATOR
     ------------------------------------------------------------------------ */
  function initPhotonRace() {
    const canvas = document.getElementById("photonRaceCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    const routeSelect = document.getElementById("photonRouteSelect");
    const warpSelect = document.getElementById("photonWarpSelect");
    const btnFire = document.getElementById("btnFirePhoton");
    const btnReset = document.getElementById("btnResetPhoton");
    const readout = document.getElementById("photonReadout");

    const routes = {
      equator: {
        distKm: 299792.458,
        fromVi: "Trái Đất (0 km)",
        toVi: "7,5 vòng Xích đạo (300.000 km)",
        fromEn: "Earth Start (0 km)",
        toEn: "7.5 Equator Laps (300,000 km)",
        toColor: "#38bdf8"
      },
      moon: {
        distKm: 384400,
        fromVi: "Trái Đất",
        toVi: "Mặt Trăng (384.400 km)",
        fromEn: "Earth",
        toEn: "The Moon (384,400 km)",
        toColor: "#e2e8f0"
      },
      sun: {
        distKm: 149597870.7,
        fromVi: "Mặt Trời",
        toVi: "Trái Đất (1 AU)",
        fromEn: "The Sun",
        toEn: "Earth (1 AU)",
        toColor: "#38bdf8"
      },
      mars: {
        distKm: 225000000,
        fromVi: "Trái Đất",
        toVi: "Sao Hỏa (225M km)",
        fromEn: "Earth",
        toEn: "Mars (225M km)",
        toColor: "#ef4444"
      }
    };

    const C_KMS = 299792.458;
    const PARKER_KMS = 192.0;

    let active = false;
    let simElapsedSec = 0;

    function getCurrentRoute() {
      return routes[routeSelect ? routeSelect.value : "moon"] || routes.moon;
    }

    function updateReadout() {
      if (!readout) return;
      const r = getCurrentRoute();
      const totalLightSec = r.distKm / C_KMS;
      const photonKm = Math.min(r.distKm, simElapsedSec * C_KMS);
      const parkerKm = Math.min(r.distKm, simElapsedSec * PARKER_KMS);
      const pct = Math.min(100, (photonKm / r.distKm) * 100);

      if (Sims.lang === "vi") {
        readout.innerHTML =
          `⏱️ <strong>Thời gian mô phỏng:</strong> ${simElapsedSec.toFixed(2)}s / ${totalLightSec.toFixed(2)}s &nbsp;|&nbsp; ` +
          `⚡ <strong>Photon (1c):</strong> ${Math.round(photonKm).toLocaleString("vi-VN")} km (${pct.toFixed(1)}%) &nbsp;|&nbsp; ` +
          `🛰️ <strong>Tàu Parker (192 km/s):</strong> ${parkerKm.toFixed(1)} km`;
      } else {
        readout.innerHTML =
          `⏱️ <strong>Sim Time:</strong> ${simElapsedSec.toFixed(2)}s / ${totalLightSec.toFixed(2)}s &nbsp;|&nbsp; ` +
          `⚡ <strong>Photon (1c):</strong> ${Math.round(photonKm).toLocaleString("en-US")} km (${pct.toFixed(1)}%) &nbsp;|&nbsp; ` +
          `🛰️ <strong>Parker Probe (192 km/s):</strong> ${parkerKm.toFixed(1)} km`;
      }
    }

    function resetSim() {
      active = false;
      simElapsedSec = 0;
      updateReadout();
    }

    if (btnFire) {
      btnFire.addEventListener("click", () => {
        const r = getCurrentRoute();
        if (simElapsedSec >= r.distKm / C_KMS) simElapsedSec = 0;
        active = true;
      });
    }
    if (btnReset) btnReset.addEventListener("click", resetSim);
    if (routeSelect) {
      routeSelect.addEventListener("change", () => {
        // Auto-adjust warp for long routes so user sees motion immediately
        if (warpSelect) {
          if (routeSelect.value === "sun" || routeSelect.value === "mars") {
            warpSelect.value = "60";
          } else {
            warpSelect.value = "1";
          }
        }
        resetSim();
      });
    }

    let prev = performance.now();
    function frame(now) {
      const dt = Math.min(0.05, (now - prev) / 1000);
      prev = now;

      const r = getCurrentRoute();
      const totalLightSec = r.distKm / C_KMS;
      const warp = warpSelect ? parseFloat(warpSelect.value) || 1 : 1;

      if (active) {
        simElapsedSec += dt * warp;
        if (simElapsedSec >= totalLightSec) {
          simElapsedSec = totalLightSec;
          active = false;
        }
        updateReadout();
      }

      ctx.fillStyle = "#050816";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const xStart = 58;
      const xEnd = canvas.width - 58;
      const trackLen = xEnd - xStart;

      // Endpoints
      ctx.fillStyle = routeSelect && routeSelect.value === "sun" ? "#ffb703" : "#38bdf8";
      ctx.beginPath();
      ctx.arc(xStart, 125, 16, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = r.toColor;
      ctx.beginPath();
      ctx.arc(xEnd, 125, 14, 0, Math.PI * 2);
      ctx.fill();

      ctx.font = "700 12px Segoe UI, sans-serif";
      ctx.fillStyle = "#e2e8f0";
      ctx.textAlign = "left";
      ctx.fillText(Sims.lang === "vi" ? r.fromVi : r.fromEn, 18, 32);
      ctx.textAlign = "right";
      ctx.fillText(Sims.lang === "vi" ? r.toVi : r.toEn, canvas.width - 18, 32);

      // Track 1: Photon (1c)
      const yPhoton = 95;
      ctx.strokeStyle = "rgba(56, 189, 248, 0.25)";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(xStart, yPhoton);
      ctx.lineTo(xEnd, yPhoton);
      ctx.stroke();

      const photonFrac = Math.min(1, simElapsedSec / totalLightSec);
      const px = xStart + photonFrac * trackLen;

      const beamGrad = ctx.createLinearGradient(xStart, yPhoton, px, yPhoton);
      beamGrad.addColorStop(0, "rgba(56, 189, 248, 0.12)");
      beamGrad.addColorStop(1, "rgba(250, 204, 21, 0.98)");
      ctx.strokeStyle = beamGrad;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(xStart, yPhoton);
      ctx.lineTo(px, yPhoton);
      ctx.stroke();

      ctx.fillStyle = "#fef08a";
      ctx.beginPath();
      ctx.arc(px, yPhoton, 7, 0, Math.PI * 2);
      ctx.fill();

      ctx.font = "700 11.5px Segoe UI, sans-serif";
      ctx.fillStyle = "#7dd3fc";
      ctx.textAlign = "left";
      ctx.fillText(
        Sims.lang === "vi" ? "⚡ Photon Ánh sáng (c = 299.792,458 km/s)" : "⚡ Light Photon (c = 299,792.458 km/s)",
        xStart,
        yPhoton - 14
      );

      // Track 2: Parker Solar Probe (192 km/s)
      const yProbe = 172;
      ctx.strokeStyle = "rgba(192, 132, 252, 0.22)";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(xStart, yProbe);
      ctx.lineTo(xEnd, yProbe);
      ctx.stroke();

      const probeFrac = Math.min(1, (simElapsedSec * PARKER_KMS) / r.distKm);
      const sx = xStart + probeFrac * trackLen;

      ctx.fillStyle = "#c084fc";
      ctx.beginPath();
      ctx.arc(sx, yProbe, 6, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#d8b4fe";
      ctx.fillText(
        Sims.lang === "vi"
          ? "🛰️ Tàu nhanh nhất nhân loại Parker Solar Probe (192 km/s = 0,064% c)"
          : "🛰️ Fastest Human Craft: Parker Solar Probe (192 km/s = 0.064% c)",
        xStart,
        yProbe - 14
      );

      requestAnimationFrame(frame);
    }

    updateReadout();
    requestAnimationFrame(frame);
    Sims.refreshPhotonReadout = updateReadout;
  }

  /* ------------------------------------------------------------------------
     4. KERR BLACK HOLE GRAVITATIONAL LENSING & ACCRETION DISK SIMULATOR
     ------------------------------------------------------------------------ */
  function initBlackHoleSim() {
    const canvas = document.getElementById("blackHoleSimCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    const massRange = document.getElementById("bhMassRange");
    const spinRange = document.getElementById("bhSpinRange");
    const incRange = document.getElementById("bhIncRange");
    const chkDoppler = document.getElementById("chkBhDoppler");
    const chkLensing = document.getElementById("chkBhLensing");

    const massVal = document.getElementById("bhMassVal");
    const spinVal = document.getElementById("bhSpinVal");
    const incVal = document.getElementById("bhIncVal");
    const telemetry = document.getElementById("bhTelemetryStrip");

    const fieldStars = Array.from({ length: 110 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      s: Math.random() * 1.4 + 0.4
    }));

    // Prograde Kerr ISCO in units of GM/c^2 (= 0.5 r_s)
    function computeKerrISCO_rg(a) {
      const z1 = 1 + Math.cbrt(1 - a * a) * (Math.cbrt(1 + a) + Math.cbrt(Math.max(0, 1 - a)));
      const z2 = Math.sqrt(3 * a * a + z1 * z1);
      return 3 + z2 - Math.sqrt(Math.max(0, (3 - z1) * (3 + z1 + 2 * z2)));
    }

    function updateTelemetry() {
      const massBillion = massRange ? parseFloat(massRange.value) : 6.5;
      const spin = spinRange ? parseFloat(spinRange.value) : 0.9;
      const inc = incRange ? parseFloat(incRange.value) : 76;

      if (massVal) massVal.textContent = `${massBillion.toFixed(1)} × 10⁹ M☉`;
      if (spinVal) spinVal.textContent = spin.toFixed(2);
      if (incVal) incVal.textContent = `${inc}°`;

      // r_s for 10^9 M_sun is ~2.953 billion km
      const rsBillionKm = 2.95325 * massBillion;
      const rsAU = (rsBillionKm * 1e9) / 149597870.7;
      const iscoRs = computeKerrISCO_rg(spin) * 0.5;

      if (telemetry) {
        telemetry.textContent =
          `r_s = ${rsBillionKm.toFixed(1)}×10⁹ km (${rsAU.toFixed(0)} AU)  |  ` +
          `r_ISCO = ${iscoRs.toFixed(2)} r_s  |  r_shadow ≈ ${(2.6 * (1 - 0.08 * spin)).toFixed(2)} r_s`;
      }
    }

    [massRange, spinRange, incRange].forEach((el) => {
      if (el) el.addEventListener("input", updateTelemetry);
    });
    updateTelemetry();

    let phase = 0;
    function render() {
      phase += 0.024;
      const mass = massRange ? parseFloat(massRange.value) : 6.5;
      const spin = spinRange ? parseFloat(spinRange.value) : 0.9;
      const incDeg = incRange ? parseFloat(incRange.value) : 76;
      const doppler = !chkDoppler || chkDoppler.checked;
      const lensing = !chkLensing || chkLensing.checked;

      ctx.fillStyle = "#03050c";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const cx = canvas.width / 2;
      const cy = canvas.height / 2;
      const shadowR = 40 + mass * 3.2;
      const einsteinR = shadowR * 1.45;
      const cosInc = Math.cos((incDeg * Math.PI) / 180);

      // 1. Background stars deflected radially by Einstein gravitational lens equation
      for (const st of fieldStars) {
        const dx = st.x - cx;
        const dy = st.y - cy;
        const beta = Math.hypot(dx, dy) + 0.1;
        const theta = 0.5 * (beta + Math.sqrt(beta * beta + 4 * einsteinR * einsteinR));
        if (theta > shadowR * 1.04) {
          const lx = cx + (dx / beta) * theta;
          const ly = cy + (dy / beta) * theta;
          ctx.fillStyle = "rgba(226, 232, 240, 0.72)";
          ctx.beginPath();
          ctx.arc(lx, ly, st.s, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 2. Gravitationally lensed FAR side of accretion disk bent above and below shadow
      if (lensing) {
        const archCount = 18;
        for (let i = 0; i < archCount; i++) {
          const rArch = shadowR * (1.06 + (i / archCount) * 0.72);
          const alpha = (1 - i / archCount) * 0.34;
          ctx.strokeStyle = `rgba(251, 146, 60, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 3.2;
          ctx.beginPath();
          ctx.ellipse(cx - spin * 4, cy, rArch * 1.08, rArch * (0.94 + 0.08 * Math.sin(incDeg * 0.02)), 0, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      // 3. Swirling Equatorial Accretion Disk (ISCO shrinks inward as Kerr spin increases!)
      const iscoFactor = Math.max(0.62, computeKerrISCO_rg(spin) / 6.0);
      const innerDiskR = shadowR * (0.95 + 0.45 * iscoFactor);
      const outerDiskR = shadowR * 3.15;

      const ringSteps = 34;
      for (let k = ringSteps; k >= 0; k--) {
        const frac = k / ringSteps;
        const r = innerDiskR + frac * (outerDiskR - innerDiskR);
        const ry = Math.max(7, r * Math.max(0.11, cosInc));

        // Draw segmented ellipses so left side (approaching observer) exhibits Lorentz Doppler boost
        const segs = 48;
        for (let s = 0; s < segs; s++) {
          const a0 = (s / segs) * Math.PI * 2 + phase * (1.6 - frac * 0.9);
          const a1 = a0 + (Math.PI * 2) / segs + 0.03;

          // Skip back half behind shadow if lensing is off
          const sinMid = Math.sin((a0 + a1) * 0.5);
          const cosMid = Math.cos((a0 + a1) * 0.5);

          // Approaching side is left (cosMid < 0)
          const boost = doppler ? Math.pow(1 - 0.46 * cosMid * Math.sin((incDeg * Math.PI) / 180), 2.4) : 1.0;
          const radialFade = (1 - frac * 0.78) * (0.8 + 0.2 * Math.sin(s * 1.7 + phase * 3));
          const intensity = Math.min(1, 0.26 * boost * radialFade);

          const red = Math.min(255, Math.round(235 + 20 * boost));
          const green = Math.min(250, Math.round(115 * boost + 35));
          const blue = Math.min(220, Math.round(35 * boost * boost));

          ctx.strokeStyle = `rgba(${red}, ${green}, ${blue}, ${intensity.toFixed(3)})`;
          ctx.lineWidth = 3.5;
          ctx.beginPath();
          ctx.ellipse(cx, cy, r, ry, -0.09, a0, a1);
          ctx.stroke();

          // Keep front half crisp in front of shadow later
          void sinMid;
        }
      }

      // 4. Black Hole Shadow (shifted slightly by Kerr frame dragging) & Critical Photon Ring
      const shadowOffsetX = spin * 7.5;
      ctx.fillStyle = "#000000";
      ctx.beginPath();
      ctx.ellipse(cx + shadowOffsetX, cy, shadowR * (1 - 0.06 * spin), shadowR, 0, 0, Math.PI * 2);
      ctx.fill();

      // Razor-thin Critical Photon Ring (n >= 1 lensed sub-ring)
      ctx.strokeStyle = doppler ? "rgba(254, 240, 138, 0.92)" : "rgba(251, 191, 36, 0.85)";
      ctx.lineWidth = 2.1;
      ctx.beginPath();
      ctx.ellipse(cx + shadowOffsetX * 0.7, cy, shadowR * 1.03, shadowR * 1.03, 0, 0, Math.PI * 2);
      ctx.stroke();

      // 5. Re-draw foreground near-side accretion arc across front of shadow
      for (let k = 0; k < 16; k++) {
        const frac = k / 16;
        const r = innerDiskR + frac * (outerDiskR - innerDiskR) * 0.85;
        const ry = Math.max(6, r * Math.max(0.11, cosInc));
        const segs = 24;
        for (let s = 0; s <= segs; s++) {
          const a0 = (s / segs) * Math.PI; // 0..PI is foreground lower half
          const a1 = a0 + Math.PI / segs + 0.02;
          const cosMid = Math.cos((a0 + a1) * 0.5);
          const boost = doppler ? Math.pow(1 - 0.46 * cosMid * Math.sin((incDeg * Math.PI) / 180), 2.3) : 1.0;
          const alpha = Math.min(0.92, 0.3 * boost * (1 - frac * 0.75));
          ctx.strokeStyle = `rgba(255, ${Math.min(245, Math.round(135 * boost + 40))}, ${Math.min(200, Math.round(45 * boost))}, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 3.2;
          ctx.beginPath();
          ctx.ellipse(cx, cy, r, ry, -0.09, a0, a1);
          ctx.stroke();
        }
      }

      requestAnimationFrame(render);
    }

    requestAnimationFrame(render);
  }

  /* ------------------------------------------------------------------------
     5. PLANETARY INTERIOR CUTAWAY RENDERER (FOR MODAL)
     ------------------------------------------------------------------------ */
  Sims.renderPlanetCutaway = function (planet) {
    const canvas = document.getElementById("planetCutawayCanvas");
    if (!canvas || !planet) return;
    const ctx = canvas.getContext("2d");

    ctx.fillStyle = "#050816";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const cx = canvas.width * 0.5;
    const cy = canvas.height * 0.52;
    const maxR = 116;

    // Optional back ring for Saturn / Uranus
    if (planet.hasRings) {
      ctx.strokeStyle = "rgba(253, 230, 138, 0.55)";
      ctx.lineWidth = 11;
      ctx.beginPath();
      ctx.ellipse(cx, cy, maxR * 1.72, maxR * 0.45, -0.18, Math.PI, Math.PI * 2);
      ctx.stroke();
    }

    // Outer full sphere shaded
    const sphereGrad = ctx.createRadialGradient(cx - 36, cy - 38, 12, cx, cy, maxR);
    sphereGrad.addColorStop(0, planet.color);
    sphereGrad.addColorStop(1, "#0f172a");
    ctx.fillStyle = sphereGrad;
    ctx.beginPath();
    ctx.arc(cx, cy, maxR, 0, Math.PI * 2);
    ctx.fill();

    // Concentric cutaway wedge (-90 deg to +25 deg) revealing layers from outer -> inner
    let cumulative = 1.0;
    const layersReversed = [...(planet.layers || [])].reverse();
    for (const layer of layersReversed) {
      const rLayer = Math.max(14, maxR * cumulative);
      ctx.fillStyle = layer.color;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, rLayer, -Math.PI * 0.52, Math.PI * 0.16);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = "rgba(15, 23, 42, 0.55)";
      ctx.lineWidth = 1.4;
      ctx.stroke();

      cumulative -= layer.pct / 100;
    }

    // Front ring half
    if (planet.hasRings) {
      ctx.strokeStyle = "rgba(253, 230, 138, 0.85)";
      ctx.lineWidth = 11;
      ctx.beginPath();
      ctx.ellipse(cx, cy, maxR * 1.72, maxR * 0.45, -0.18, 0, Math.PI);
      ctx.stroke();
    }

    ctx.font = "700 12.5px Segoe UI, sans-serif";
    ctx.fillStyle = "#e2e8f0";
    ctx.textAlign = "center";
    ctx.fillText(
      Sims.lang === "vi"
        ? `Mô phỏng Mặt cắt Cấu trúc Nội tại — ${planet.name.vi}`
        : `Simulated Interior Cross-Section — ${planet.name.en}`,
      cx,
      26
    );
  };

  Sims.initAll = function (options = {}) {
    if (options.lang) Sims.lang = options.lang;
    if (options.theme) Sims.theme = options.theme;
    if (options.onSelectPlanet) Sims.onSelectPlanet = options.onSelectPlanet;

    initAmbientStars();
    initSolarOrrery();
    initPhotonRace();
    initBlackHoleSim();
  };

  Sims.setLang = function (lang) {
    Sims.lang = lang;
    if (typeof Sims.refreshPhotonReadout === "function") {
      Sims.refreshPhotonReadout();
    }
  };

  Sims.setTheme = function (theme) {
    Sims.theme = theme;
  };

  window.CosmosSims = Sims;
})();
