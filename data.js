/* ==========================================================================
   CTLAS — BILINGUAL ASTROPHYSICS ENCYCLOPEDIA DATA (EN / VI)
   Covers Basic -> Intermediate -> Advanced:
   Universe, Planets, Speed of Light (c), Light-Years (ly), Real vs Simulated
   ========================================================================== */

window.COSMOS_DATA = {
  constants: {
    c_mps: 299792458,
    c_kms: 299792.458,
    ly_km: 9460730472580.8,
    au_km: 149597870.7,
    pc_ly: 3.261563777,
    pc_km: 30856775814913.67,
    earth_circumference_km: 40075.017,
    parker_probe_kms: 192,
    voyager1_kms: 17.0,
    jet_kms: 0.25
  },

  i18n: {
    vi: {
      pageTitle: "CTLAS — Bách Khoa Vũ Trụ, Hành Tinh, Tốc Độ Ánh Sáng & Mô Phỏng (EN/VI)",
      brandSub: "Bách Khoa Thiên Văn & Vật Lý Vũ Trụ",
      navOverview: "Vũ Trụ Học",
      navCurriculum: "Kiến Thức A–Z",
      navSolar: "Hệ Mặt Trời",
      navLight: "Tốc Độ Ánh Sáng",
      navLightYear: "Năm Ánh Sáng",
      navGallery: "Ảnh Thực & Mô Phỏng",
      langBtnLabel: "EN",
      langBtnTitle: "Chuyển sang Tiếng Anh (Switch to English)",
      themeDarkTitle: "Chuyển sang Chế độ Sáng",
      themeLightTitle: "Chuyển sang Chế độ Tối",
      heroEyebrow: "TỪ CƠ BẢN ĐẾN VẬT LÝ THIÊN VĂN NÂNG CAO • SONG NGỮ VI / EN",
      heroTitle: "Khám Phá <span class='text-gradient'>Vũ Trụ Vô Tận</span>, Hành Tinh &amp; Ánh Sáng",
      heroDesc: "Hành trình toàn diện từ Big Bang, cơ học quỹ đạo các hành tinh, hằng số tốc độ ánh sáng c = 299.792.458 m/s, thang đo năm ánh sáng, đến đối chiếu trực quan giữa ảnh chụp kính thiên văn thực tế (JWST, Hubble, EHT) và mô phỏng siêu máy tính.",
      heroCtaExplore: "🚀 Bắt Đầu Học Từ Cơ Bản → Nâng Cao",
      heroCtaSim: "🪐 Mở Mô Phỏng Hệ Mặt Trời & Hố Đen",
      statAgeVal: "13,8 Tỷ Năm",
      statAgeLbl: "Tuổi vũ trụ (ΛCDM)",
      statDiameterVal: "93 Tỷ ly",
      statDiameterLbl: "Đường kính vũ trụ khả kiến",
      statLightVal: "299.792.458 m/s",
      statLightLbl: "Tốc độ ánh sáng chân không (c)",
      statLyVal: "9,461 × 10¹² km",
      statLyLbl: "Quãng đường 1 năm ánh sáng",
      heroVisualBadgeReal: "📸 ẢNH THỰC TẾ — KÍNH JAMES WEBB (JWST NIRCam)",
      heroVisualBadgeSim: "🖥️ MÔ PHỎNG VẬT LÝ — HỐ ĐEN TƯƠNG ĐỐI RỘNG (GRMHD)",
      heroVisualToggleBtn: "Đổi sang xem Ảnh Mô Phỏng / Ảnh Thực",

      // Section 1: Cosmic Timeline & Composition
      timelineEyebrow: "LỊCH SỬ & CẤU TRÚC VĨ MÔ CỦA VŨ TRỤ",
      timelineTitle: "Biên Niên Sử Vũ Trụ & Mô Hình Chuẩn ΛCDM",
      timelineDesc: "Nhấp vào từng kỷ nguyên bên dưới để theo dõi sự tiến hóa của không-thời gian từ thời đại lượng tử Planck (10⁻⁴³ giây) tới sự giãn nở gia tốc ngày nay.",
      compTitle: "Thành Phần Năng Lượng – Vật Chất Của Vũ Trụ (Dữ liệu vệ tinh Planck)",
      compDarkEnergy: "Năng lượng tối (Λ) — Đẩy vũ trụ giãn nở gia tốc",
      compDarkMatter: "Vật chất tối lạnh (CDM) — Khung xương hấp dẫn thiên hà",
      compBaryonic: "Vật chất thông thường (Sao, khí, hành tinh, con người)",
      epochTempLbl: "Nhiệt độ đặc trưng",
      epochRedshiftLbl: "Dịch chuyển đỏ (z)",
      epochPhysicsLbl: "Cơ chế vật lý cốt lõi",

      // Section 2: Curriculum Encyclopedia (Basic -> Advanced)
      currEyebrow: "HỆ THỐNG TRI THỨC PHÂN TẦNG",
      currTitle: "Thư Viện Kiến Thức: Cơ Bản → Trung Cấp → Nâng Cao",
      currDesc: "Lọc theo cấp độ hoặc chủ đề để học tuần tự từ trực quan sinh động đến các phương trình tương đối tính và cơ học thiên thể chuyên sâu.",
      levelAll: "Tất cả cấp độ (18)",
      levelBasic: "🟢 Cơ bản (Basic)",
      levelIntermediate: "🔵 Trung cấp (Intermediate)",
      levelAdvanced: "🟣 Nâng cao (Advanced)",
      topicAll: "Mọi chủ đề",
      topicUniverse: "🌌 Vũ trụ & Hố đen",
      topicPlanets: "🪐 Hành tinh & Quỹ đạo",
      topicLightspeed: "⚡ Tốc độ ánh sáng (c)",
      topicLightyear: "📏 Năm ánh sáng (ly)",
      topicImaging: "🔭 Ảnh thực vs Mô phỏng",
      searchPlaceholder: "Tìm kiếm khái niệm, công thức, hành tinh (vd: Lorentz, Roche, JWST, parsec, hố đen)...",
      readDeepDive: "Xem giải thích chuyên sâu",
      hideDeepDive: "Thu gọn",
      formulaLabel: "Công thức / Hằng số cốt lõi:",

      // Section 3: Solar System Orrery & Planets
      solarEyebrow: "CƠ HỌC THIÊN THỂ & HÀNH TINH HỌC",
      solarTitle: "Mô Phỏng Quỹ Đạo Hệ Mặt Trời & Hồ Sơ Chi Tiết Các Hành Tinh",
      solarDesc: "Tương tác trực tiếp với mô phỏng quỹ đạo Kepler thời gian thực bên dưới hoặc chọn bất kỳ thiên thể nào để so sánh ảnh chụp tàu vũ trụ NASA với mô phỏng cấu trúc nội tại.",
      orreryPlay: "⏸ Tạm dừng",
      orreryResume: "▶ Tiếp tục",
      orrerySpeed: "Tốc độ thời gian:",
      orreryOrbits: "Hiện đường quỹ đạo",
      orreryLabels: "Hiện tên hành tinh",
      orreryHint: "💡 Mẹo: Nhấp trực tiếp vào hành tinh trên màn hình mô phỏng hoặc thẻ bên dưới để mở hồ sơ vật lý chuyên sâu.",
      weightCalcLabel: "⚖️ Thử nhập cân nặng của bạn trên Trái Đất (kg):",
      planetFilterAll: "Tất cả thiên thể (11)",
      planetFilterRocky: "Hành tinh đá",
      planetFilterGiant: "Khí & Băng khổng lồ",
      planetFilterOther: "Sao, Hành tinh lùn & Ngoại hành tinh",
      cardDistSun: "Cách Mặt Trời",
      cardLightTime: "Thời gian ánh sáng truyền",
      cardGravity: "Trọng lực bề mặt",
      cardYourWeight: "Cân nặng của bạn",
      cardInspectBtn: "Khám phá chi tiết →",

      // Section 4: Speed of Light & Special Relativity Lab
      lightEyebrow: "HẰNG SỐ VẬT LÝ TUYỆT ĐỐI c = 299.792.458 M/S",
      lightTitle: "Phòng Thí Nghiệm Tốc Độ Ánh Sáng & Thuyết Tương Đối Hẹp",
      lightDesc: "Trải nghiệm trực quan tốc độ thực của photon trong không gian và kéo thanh trượt vận tốc tương đối tính (v/c) để quan sát sự giãn thời gian, co độ dài của Einstein.",
      photonRaceTitle: "⚡ Đường Đua Photon Thời Gian Thực (Photon Propagation Simulator)",
      photonTargetLabel: "Chọn hành trình ánh sáng:",
      targetEarthEq: "7,5 vòng Xích đạo Trái Đất (300.000 km — 1,00 giây)",
      targetEarthMoon: "Trái Đất → Mặt Trăng (384.400 km — 1,28 giây thực!)",
      targetSunEarth: "Mặt Trời → Trái Đất (1 AU = 149,6 triệu km — 8 phút 20 giây)",
      targetEarthMars: "Trái Đất → Sao Hỏa (225 triệu km TB — 12 phút 30 giây)",
      photonWarpLabel: "Tốc độ mô phỏng:",
      photonFireBtn: "⚡ Bắn Xung Ánh Sáng",
      photonResetBtn: "↺ Đặt lại",
      relativityLabTitle: "🚀 Máy Tính Hệ Số Lorentz (γ) & Du Hành Cận Tốc Độ Ánh Sáng",
      relVelocitySlider: "Vận tốc tàu vũ trụ (v theo % tốc độ ánh sáng c):",
      relMissionDest: "Chuyến bay thử nghiệm: Trái Đất → Proxima Centauri (4,246 năm ánh sáng)",
      relGammaLbl: "Hệ số Lorentz (γ)",
      relSpeedKmsLbl: "Vận tốc tuyệt đối",
      relEarthTimeLbl: "Thời gian trôi trên Trái Đất (Δt)",
      relShipTimeLbl: "Thời gian trên tàu vũ trụ (Δτ)",
      relContractedLbl: "Quãng đường co ngắn với phi hành đoàn (L)",
      relMassEnergyLbl: "Động năng trên mỗi 1 kg khối lượng",

      // Section 5: Light-Year & Cosmic Distance Ladder
      lyEyebrow: "THANG ĐO KHOẢNG CÁCH & CỖ MÁY THỜI GIAN VŨ TRỤ",
      lyTitle: "Năm Ánh Sáng (Light-Year), Parsec & Nhìn Về Quá Khứ",
      lyDesc: "Năm ánh sáng là đơn vị đo KHOẢNG CÁCH (quãng đường photon đi trong 1 năm Julian = 365,25 ngày ≈ 9.460,73 tỷ km), KHÔNG phải đơn vị thời gian. Vì ánh sáng truyền hữu hạn, nhìn càng xa vào vũ trụ chính là nhìn càng sâu về quá khứ!",
      lyCalcTitle: "📏 Bộ Chuyển Đổi Khoảng Cách Vũ Trụ & Thời Gian Du Hành",
      lyInputLabel: "Nhập khoảng cách:",
      lyUnitSelectLabel: "Đơn vị đầu vào:",
      unitLy: "Năm ánh sáng (ly)",
      unitPc: "Parsec (pc)",
      unitAu: "Đơn vị thiên văn (AU)",
      unitKm: "Kilômét (km)",
      unitLightMin: "Phút ánh sáng (light-minutes)",
      lyPresetsLabel: "Hoặc chọn nhanh một cột mốc trong vũ trụ:",
      resInLy: "Tính theo Năm ánh sáng (ly)",
      resInPc: "Tính theo Parsec (pc)",
      resInAu: "Tính theo Đơn vị thiên văn (AU)",
      resInKm: "Tính theo Kilômét (km)",
      travelByLight: "⚡ Đi bằng Ánh sáng (1c) / Nhìn về quá khứ",
      travelByParker: "🛰️ Tàu Parker Solar Probe (192 km/s — nhanh nhất nhân loại)",
      travelByVoyager: "📡 Tàu Voyager 1 (17 km/s)",
      travelByJet: "✈️ Máy bay phản lực thương mại (900 km/h)",
      ladderTitle: "🪜 Bậc Thang Đo Khoảng Cách Thiên Văn (Cosmic Distance Ladder)",

      // Section 6: Real vs Simulated Images + Live Black Hole Lensing Sim
      imgEyebrow: "QUAN SÁT THỰC NGHIỆM VS. SIÊU MÁY TÍNH VẬT LÝ",
      imgTitle: "Hình Ảnh Thực Tế & Hình Ảnh Mô Phỏng: Đối Chiếu Trực Quan",
      imgDesc: "Kéo thanh trượt phân tách để so sánh trực tiếp dữ liệu quan sát thật từ kính thiên văn (bị giới hạn nhiễu xạ λ/D và ánh xạ bước sóng) với mô phỏng dò tia tương đối rộng & mô phỏng N-hạt siêu máy tính.",
      compSelectPair: "Chọn cặp đối chiếu Thực Tế vs. Mô Phỏng:",
      sliderRealBadge: "📸 ẢNH QUAN SÁT THỰC TẾ",
      sliderSimBadge: "🖥️ ẢNH MÔ PHỎNG VẬT LÝ",
      bhLabTitle: "🕳️ Phòng Mô Phỏng Tương Tác: Thấu Kính Hấpẫn & Đĩa Bồi Tụ Hố Đen Kerr",
      bhLabDesc: "Điều chỉnh khối lượng, độ quay (spin a*) và góc nghiêng người quan sát để xem không-thời gian uốn cong tia sáng tạo vòng photon (r = 1.5 r_s) và hiệu ứng tăng sáng Doppler tương đối tính.",
      bhMassLbl: "Khối lượng Hố đen:",
      bhSpinLbl: "Tham số quay Kerr (a*):",
      bhIncLbl: "Góc nghiêng quan sát:",
      bhDopplerLbl: "Hiệu ứng Doppler tương đối tính",
      bhLensingLbl: "Tia sáng bẻ cong mặt sau đĩa",
      galleryFilterAll: "Tất cả hình ảnh (14)",
      galleryFilterReal: "📸 Ảnh Thực Tế — NASA / ESA / EHT (8)",
      galleryFilterSim: "🖥️ Ảnh Mô Phỏng Khoa Học (6)",
      badgeReal: "📸 Ảnh Thực Tế",
      badgeSim: "🖥️ Ảnh Mô Phỏng",

      // Modal
      modalViewReal: "📸 Ảnh Chụp Tàu Vũ Trụ Thật",
      modalViewSim: "🖥️ Mô Phỏng & Cấu Trúc Nội Tại",
      modalBasicTab: "🟢 Kiến thức Cơ bản",
      modalAdvTab: "🟣 Vật lý Hành tinh Nâng cao",
      modalTelemetryTitle: "Thông số Vật lý & Quỹ đạo",
      modalStructureTitle: "Mô phỏng Mặt cắt Cấu trúc Nội tại",
      modalAtmTitle: "Thành phần Khí quyển / Plasma",
      modalCloseAria: "Đóng cửa sổ chi tiết",

      // Footer
      footerDesc: "Bách khoa toàn thư tương tác song ngữ (Tiếng Việt & English) về Vũ trụ học, Hành tinh học, Tốc độ ánh sáng, Năm ánh sáng, Ảnh quan sát thực tế NASA/ESA/EHT và Mô phỏng vật lý thiên văn.",
      footerSourceNote: "Nguồn ảnh thực tế: NASA / ESA / CSA STScI (JWST & Hubble) • Event Horizon Telescope (EHT) • JPL-Caltech."
    },

    en: {
      pageTitle: "CTLAS — Universe, Planets, Speed of Light & Space Simulations (EN/VI)",
      brandSub: "Interactive Astrophysics & Space Encyclopedia",
      navOverview: "Cosmology",
      navCurriculum: "Knowledge A–Z",
      navSolar: "Solar System",
      navLight: "Speed of Light",
      navLightYear: "Light-Years",
      navGallery: "Real vs. Simulated",
      langBtnLabel: "VI",
      langBtnTitle: "Switch to Vietnamese (Chuyển sang Tiếng Việt)",
      themeDarkTitle: "Switch to Light Mode",
      themeLightTitle: "Switch to Dark Mode",
      heroEyebrow: "FROM BASIC FOUNDATIONS TO ADVANCED ASTROPHYSICS • BILINGUAL EN / VI",
      heroTitle: "Explore the <span class='text-gradient'>Infinite Universe</span>, Planets &amp; Light",
      heroDesc: "A complete interactive journey from the Big Bang and planetary orbital mechanics to the invariant speed of light c = 299,792,458 m/s, cosmic light-year scales, and direct comparisons between real telescope observations (JWST, Hubble, EHT) and supercomputer physics simulations.",
      heroCtaExplore: "🚀 Start Learning: Basic → Advanced",
      heroCtaSim: "🪐 Launch Solar System & Black Hole Sims",
      statAgeVal: "13.8 Billion Yrs",
      statAgeLbl: "Age of the Universe (ΛCDM)",
      statDiameterVal: "93 Billion ly",
      statDiameterLbl: "Observable Universe diameter",
      statLightVal: "299,792,458 m/s",
      statLightLbl: "Speed of light in vacuum (c)",
      statLyVal: "9.461 × 10¹² km",
      statLyLbl: "Distance of 1 light-year",
      heroVisualBadgeReal: "📸 REAL OBSERVATION — JAMES WEBB (JWST NIRCam)",
      heroVisualBadgeSim: "🖥️ PHYSICS SIMULATION — RELATIVISTIC BLACK HOLE (GRMHD)",
      heroVisualToggleBtn: "Toggle Real Photo / Simulated Render",

      // Section 1
      timelineEyebrow: "COSMIC HISTORY & LARGE-SCALE STRUCTURE",
      timelineTitle: "Cosmic Chronology & The Standard ΛCDM Model",
      timelineDesc: "Click each cosmic epoch below to trace spacetime evolution from the quantum Planck Era (10⁻⁴³ s) to today's dark-energy-driven accelerated expansion.",
      compTitle: "Mass–Energy Budget of the Universe (ESA Planck Satellite Data)",
      compDarkEnergy: "Dark Energy (Λ) — Drives accelerated cosmic expansion",
      compDarkMatter: "Cold Dark Matter (CDM) — Gravitational scaffolding of galaxies",
      compBaryonic: "Ordinary Baryonic Matter (Stars, gas, planets, life)",
      epochTempLbl: "Characteristic Temp",
      epochRedshiftLbl: "Redshift (z)",
      epochPhysicsLbl: "Core Physical Mechanism",

      // Section 2
      currEyebrow: "TIERED ASTROPHYSICS CURRICULUM",
      currTitle: "Knowledge Library: Basic → Intermediate → Advanced",
      currDesc: "Filter by difficulty tier or subject to progress smoothly from intuitive cosmic concepts to relativistic equations and celestial mechanics.",
      levelAll: "All Levels (18)",
      levelBasic: "🟢 Basic",
      levelIntermediate: "🔵 Intermediate",
      levelAdvanced: "🟣 Advanced",
      topicAll: "All Topics",
      topicUniverse: "🌌 Universe & Black Holes",
      topicPlanets: "🪐 Planets & Orbits",
      topicLightspeed: "⚡ Speed of Light (c)",
      topicLightyear: "📏 Light-Years (ly)",
      topicImaging: "🔭 Real vs. Simulated",
      searchPlaceholder: "Search concepts, equations, planets (e.g., Lorentz, Roche, JWST, parsec, black hole)...",
      readDeepDive: "Read Deep-Dive Analysis",
      hideDeepDive: "Collapse",
      formulaLabel: "Core Equation / Constant:",

      // Section 3
      solarEyebrow: "CELESTIAL MECHANICS & PLANETARY SCIENCE",
      solarTitle: "Live Solar System Orrery & Detailed Planetary Profiles",
      solarDesc: "Interact with the real-time Keplerian orbital simulator below, or select any celestial body to compare real NASA spacecraft photography against simulated interior structure.",
      orreryPlay: "⏸ Pause",
      orreryResume: "▶ Resume",
      orrerySpeed: "Time Warp:",
      orreryOrbits: "Show Orbit Paths",
      orreryLabels: "Show Planet Labels",
      orreryHint: "💡 Tip: Click any orbiting planet directly on the canvas or pick a card below to inspect full physical telemetry.",
      weightCalcLabel: "⚖️ Enter your Earth weight (kg) to test planetary gravity:",
      planetFilterAll: "All Bodies (11)",
      planetFilterRocky: "Terrestrial Planets",
      planetFilterGiant: "Gas & Ice Giants",
      planetFilterOther: "Star, Dwarf & Exoplanet",
      cardDistSun: "Distance from Sun",
      cardLightTime: "Light Travel Time",
      cardGravity: "Surface Gravity",
      cardYourWeight: "Your Weight Here",
      cardInspectBtn: "Inspect Full Profile →",

      // Section 4
      lightEyebrow: "UNIVERSAL INVARIANT CONSTANT c = 299,792,458 M/S",
      lightTitle: "Speed of Light & Special Relativity Interactive Lab",
      lightDesc: "Experience true photon propagation across cosmic distances and drag the relativistic velocity slider (v/c) to witness Einstein's time dilation and length contraction.",
      photonRaceTitle: "⚡ Real-Time Photon Propagation Simulator",
      photonTargetLabel: "Select Photon Route:",
      targetEarthEq: "7.5 Laps Around Earth's Equator (300,000 km — 1.00 s)",
      targetEarthMoon: "Earth → Moon (384,400 km — 1.28 real seconds!)",
      targetSunEarth: "Sun → Earth (1 AU = 149.6M km — 8 min 20 sec)",
      targetEarthMars: "Earth → Mars (225M km mean — 12 min 30 sec)",
      photonWarpLabel: "Simulation Rate:",
      photonFireBtn: "⚡ Fire Photon Pulse",
      photonResetBtn: "↺ Reset",
      relativityLabTitle: "🚀 Lorentz Factor (γ) & Near-Light-Speed Calculator",
      relVelocitySlider: "Spacecraft Velocity (v as % of light speed c):",
      relMissionDest: "Test Voyage: Earth → Proxima Centauri (4.246 light-years)",
      relGammaLbl: "Lorentz Factor (γ)",
      relSpeedKmsLbl: "Absolute Velocity",
      relEarthTimeLbl: "Earth Observer Time (Δt)",
      relShipTimeLbl: "Ship Crew Proper Time (Δτ)",
      relContractedLbl: "Contracted Path Seen by Crew (L)",
      relMassEnergyLbl: "Kinetic Energy per 1 kg of Mass",

      // Section 5
      lyEyebrow: "COSMIC DISTANCE SCALES & LOOKBACK TIME",
      lyTitle: "Light-Years (ly), Parsecs & Looking Back in Time",
      lyDesc: "A light-year measures DISTANCE (how far a photon travels in one Julian year of 365.25 days ≈ 9.4607 trillion km), NOT time. Because c is finite, looking deeper into space means looking directly into the ancient past!",
      lyCalcTitle: "📏 Cosmic Distance Converter & Interstellar Travel Time",
      lyInputLabel: "Enter Distance:",
      lyUnitSelectLabel: "Input Unit:",
      unitLy: "Light-years (ly)",
      unitPc: "Parsecs (pc)",
      unitAu: "Astronomical Units (AU)",
      unitKm: "Kilometers (km)",
      unitLightMin: "Light-minutes",
      lyPresetsLabel: "Or pick a famous cosmic landmark:",
      resInLy: "In Light-Years (ly)",
      resInPc: "In Parsecs (pc)",
      resInAu: "In Astronomical Units (AU)",
      resInKm: "In Kilometers (km)",
      travelByLight: "⚡ At Light Speed (1c) / Lookback Time",
      travelByParker: "🛰️ NASA Parker Solar Probe (192 km/s — fastest human craft)",
      travelByVoyager: "📡 Voyager 1 Interstellar Probe (17 km/s)",
      travelByJet: "✈️ Commercial Jetliner (900 km/h)",
      ladderTitle: "🪜 The Cosmic Distance Ladder (How Astronomers Measure the Universe)",

      // Section 6
      imgEyebrow: "EMPIRICAL TELESCOPES VS. SUPERCOMPUTER PHYSICS",
      imgTitle: "Real Observations vs. Scientific Simulations: Visual Comparison",
      imgDesc: "Drag the split-screen slider to directly compare real telescope observations (governed by diffraction limits λ/D and wavelength mapping) against general-relativistic ray-tracing and N-body supercomputer renders.",
      compSelectPair: "Choose Real vs. Simulated Comparison Pair:",
      sliderRealBadge: "📸 REAL OBSERVATION",
      sliderSimBadge: "🖥️ PHYSICS SIMULATION",
      bhLabTitle: "🕳️ Live Physics Simulator: Kerr Black Hole Lensing & Accretion Disk",
      bhLabDesc: "Adjust black hole mass, dimensionless spin (a*), and observer inclination to watch curved spacetime bend light into a photon ring (r = 1.5 r_s) with relativistic Doppler beaming.",
      bhMassLbl: "Black Hole Mass:",
      bhSpinLbl: "Kerr Spin (a*):",
      bhIncLbl: "Viewing Inclination:",
      bhDopplerLbl: "Relativistic Doppler Beaming",
      bhLensingLbl: "Gravitationally Lensed Far Disk",
      galleryFilterAll: "All Imagery (14)",
      galleryFilterReal: "📸 Real Observations — NASA / ESA / EHT (8)",
      galleryFilterSim: "🖥️ Scientific Simulations (6)",
      badgeReal: "📸 Real Observation",
      badgeSim: "🖥️ Physics Simulation",

      // Modal
      modalViewReal: "📸 Real Spacecraft Photo",
      modalViewSim: "🖥️ Simulation & Interior Cutaway",
      modalBasicTab: "🟢 Basic Overview",
      modalAdvTab: "🟣 Advanced Planetary Physics",
      modalTelemetryTitle: "Physical & Orbital Telemetry",
      modalStructureTitle: "Simulated Interior Structure Cutaway",
      modalAtmTitle: "Atmospheric / Plasma Composition",
      modalCloseAria: "Close detail modal",

      // Footer
      footerDesc: "Bilingual (English & Vietnamese) interactive encyclopedia covering Cosmology, Planetary Science, Speed of Light, Light-Years, Real NASA/ESA/EHT Observations, and Astrophysics Simulations.",
      footerSourceNote: "Real Observation Credits: NASA / ESA / CSA STScI (JWST & Hubble) • Event Horizon Telescope (EHT) • JPL-Caltech."
    }
  },

  cosmicTimeline: [
    {
      id: "planck",
      level: "advanced",
      time: { vi: "t < 10⁻⁴³ giây", en: "t < 10⁻⁴³ seconds" },
      temp: "10³² K (T_Planck)",
      redshift: "z → ∞",
      title: { vi: "1. Kỷ Nguyên Planck & Hấp Dẫn Lượng Tử", en: "1. Planck Epoch & Quantum Gravity" },
      desc: {
        vi: "Toàn bộ vũ trụ khả kiến nén trong kích thước nhỏ hơn độ dài Planck (1,6 × 10⁻³⁵ m). Bốn lực cơ bản (hấp dẫn, điện từ, hạt nhân mạnh, hạt nhân yếu) hợp nhất thành một lực duy nhất.",
        en: "The entire observable universe was compressed below the Planck scale (1.6 × 10⁻³⁵ m). All four fundamental forces—gravity, electromagnetism, strong, and weak nuclear forces—were unified."
      },
      physics: {
        vi: "Thuyết tương đối rộng cổ điển chạm giới hạn kỳ dị; cần lý thuyết Hấp dẫn lượng tử (Lý thuyết Dây / Hấp dẫn lượng tử vòng) để mô tả bọt lượng tử không-thời gian.",
        en: "Classical General Relativity breaks down at quantum scales; a unified Theory of Quantum Gravity is required to describe spacetime foam fluctuations."
      }
    },
    {
      id: "inflation",
      level: "advanced",
      time: { vi: "10⁻³⁶ → 10⁻³² giây", en: "10⁻³⁶ → 10⁻³² seconds" },
      temp: "10²⁸ K",
      redshift: "z ~ 10²⁶",
      title: { vi: "2. Lạm Phát Vũ Trụ (Cosmic Inflation)", en: "2. Cosmic Inflation" },
      desc: {
        vi: "Trường vô hướng Inflaton kích hoạt sự giãn nở hàm mũ siêu tốc: không gian phóng đại ít nhất 10²⁶ lần chỉ trong một phần tỷ tỷ tỷ của giây, san phẳng độ cong không gian.",
        en: "Driven by the scalar inflaton field, space expanded exponentially by a factor of at least 10²⁶ in a fraction of a picosecond, flattening cosmic geometry."
      },
      physics: {
        vi: "Giải quyết triệt để Bài toán Chân trời (Horizon Problem) và Bài toán Độ phẳng; các thăng giáng lượng tử vi mô bị kéo giãn thành mầm mống mật độ tạo nên các thiên hà sau này.",
        en: "Solves the Horizon and Flatness problems while stretching microscopic quantum fluctuations into macroscopic density seeds (δρ/ρ ~ 10⁻⁵) for future galaxies."
      }
    },
    {
      id: "bbn",
      level: "intermediate",
      time: { vi: "10⁻⁶ giây → 20 phút", en: "10⁻⁶ s → 20 minutes" },
      temp: "10¹² K → 10⁹ K",
      redshift: "z ~ 4 × 10⁸",
      title: { vi: "3. Plasma Quark-Gluon & Tổng Hợp Hạt Nhân Big Bang", en: "3. Quark-Gluon Plasma & Big Bang Nucleosynthesis" },
      desc: {
        vi: "Quark kết hợp thành proton và neutron. Trong 3–20 phút đầu tiên, phản ứng nhiệt hạch toàn vũ trụ tạo ra ~75% Hydro (¹H), ~25% Heli (⁴He) theo khối lượng và một lượng nhỏ Deuteri, Lithi.",
        en: "Quarks confined into protons and neutrons. Between 3 and 20 minutes, cosmic nuclear fusion forged ~75% Hydrogen (¹H), ~25% Helium-4 (⁴He) by mass, plus trace Deuterium and Lithium."
      },
      physics: {
        vi: "Tỷ lệ nguyên tố nhẹ 75% H : 25% He quan sát được trong các đám mây khí nguyên thủy ngày nay khớp chính xác tuyệt đối với tiên đoán của mô hình Big Bang nóng.",
        en: "Primordial light-element abundances measured in ancient gas clouds match Big Bang Nucleosynthesis (BBN) cross-section equations with sub-percent precision."
      }
    },
    {
      id: "cmb",
      level: "basic",
      time: { vi: "380.000 năm sau Big Bang", en: "380,000 Years After Big Bang" },
      temp: { vi: "~3.000 K (nay còn 2,725 K)", en: "~3,000 K (2.725 K today)" },
      redshift: "z ≈ 1.090",
      title: { vi: "4. Tái Kết Hợp & Bức Xạ Nền Vi Sóng Vũ Trụ (CMB)", en: "4. Recombination & Cosmic Microwave Background (CMB)" },
      desc: {
        vi: "Vũ trụ nguội xuống ~3.000 K, cho phép electron gắn vào hạt nhân tạo nguyên tử trung hòa. Ánh sáng lần đầu tiên thoát khỏi lớp sương mù plasma và bay tự do — trở thành bức ảnh cổ nhất của vũ trụ (CMB)!",
        en: "Cooling to ~3,000 K allowed electrons to bind with nuclei into neutral atoms. Photons decoupled from plasma fog and streamed freely across space—forming the oldest real image of the universe (CMB)!"
      },
      physics: {
        vi: "Do không gian giãn nở ~1.090 lần từ đó đến nay, bước sóng ánh sáng cam-đỏ 3.000 K bị kéo giãn (dịch chuyển đỏ) thành sóng vi ba ở nhiệt độ 2,7255 K mà vệ tinh Planck chụp được.",
        en: "Stretched by a cosmic scale expansion factor of ~1,090, those 3,000 K thermal photons redshifted into the 2.7255 K microwave blackbody glow mapped by COBE, WMAP, and Planck."
      }
    },
    {
      id: "dawn",
      level: "intermediate",
      time: { vi: "100 – 400 triệu năm", en: "100 – 400 Million Years" },
      temp: "~60 K → 20 K",
      redshift: "z ≈ 20 → 10",
      title: { vi: "5. Bình Minh Vũ Trụ & Thế Hệ Sao Đầu Tiên (Pop III)", en: "5. Cosmic Dawn & First Stars (Population III)" },
      desc: {
        vi: "Kết thúc 'Thời kỳ Đen tối': lực hấp dẫn của vật chất tối gom khí Hydro và Heli thành những ngôi sao khổng lồ đầu tiên nặng gấp 100–300 lần Mặt Trời, thắp sáng và tái ion hóa vũ trụ.",
        en: "Ending the Cosmic Dark Ages, dark matter halos pulled pristine H/He gas into massive Population III stars (100–300 solar masses), igniting fusion and reionizing cosmic hydrogen."
      },
      physics: {
        vi: "Kính thiên văn không gian James Webb (JWST) sử dụng camera hồng ngoại NIRCam đã trực tiếp chụp được các thiên hà sơ khai ở z > 13–14 (như JADES-GS-z14-0) từ kỷ nguyên này.",
        en: "JWST's infrared instruments (NIRCam/NIRSpec) directly observe ultra-high-redshift proto-galaxies (z > 13–14, such as JADES-GS-z14-0) from this reionization era."
      }
    },
    {
      id: "cosmicweb",
      level: "intermediate",
      time: { vi: "1 – 8 tỷ năm", en: "1 – 8 Billion Years" },
      temp: "~10 K → 4 K",
      redshift: "z ≈ 6 → 0.6",
      title: { vi: "6. Mạng Lưới Vũ Trụ (Cosmic Web) & Tiến Hóa Thiên Hà", en: "6. Cosmic Web Assembly & Galaxy Evolution" },
      desc: {
        vi: "Các tiền thiên hà sáp nhập dọc theo các sợi vật chất tối khổng lồ tạo nên 'Mạng lưới Vũ trụ', hình thành dải Ngân Hà (Milky Way), các hố đen siêu khối lượng (Quasar) và các nguyên tố nặng từ siêu tân tinh.",
        en: "Proto-galaxies merged along vast dark-matter filaments to weave the Cosmic Web, building spiral disks like our Milky Way, fueling quasars, and enriching space with heavy elements via supernovae."
      },
      physics: {
        vi: "Mọi nguyên tử Cacbon trong cơ thể bạn, Oxy bạn thở và Sắt trong máu đều được rèn đúc bên trong lõi sao và vụ nổ siêu tân tinh từ kỷ nguyên này.",
        en: "Every atom of carbon in your cells, oxygen in your lungs, and iron in your blood was forged via stellar nucleosynthesis and supernova explosions during these billions of years."
      }
    },
    {
      id: "solarsystem",
      level: "basic",
      time: { vi: "9,2 tỷ năm (4,6 tỷ năm trước)", en: "9.2 Gyr (4.6 Billion Years Ago)" },
      temp: { vi: "~3,5 K (nền vũ trụ)", en: "~3.5 K (CMB background)" },
      redshift: "z ≈ 0.4",
      title: { vi: "7. Đĩa Tiền Hành Tinh & Sự Ra Đời Hệ Mặt Trời", en: "7. Protoplanetary Disk & Birth of Our Solar System" },
      desc: {
        vi: "Một đám mây phân tử bụi-khí trong nhánh Orion của dải Ngân Hà sụp đổ hấp dẫn tạo thành Mặt Trời ở tâm và đĩa tiền hành tinh xoay quanh, kết tụ nên 8 hành tinh, Mặt Trăng và vành đai tiểu hành tinh.",
        en: "A rotating molecular cloud in the Milky Way's Orion Spur collapsed under gravity, igniting the Sun at its center while dust grains accreted in a protoplanetary disk to form the 8 planets."
      },
      physics: {
        vi: "Gần Mặt Trời nhiệt độ cao chỉ kim loại và silicat ngưng tụ được (tạo 4 hành tinh đá); ngoài 'Đường đóng băng' (Frost Line ~2,7 AU) băng dễ bay hơi tích tụ tạo 4 hành tinh khí & băng khổng lồ.",
        en: "Inside the Frost Line (~2.7 AU), high temperatures left rocky silicates/metals (4 terrestrial planets); beyond it, volatile ices condensed rapidly to build 4 gas and ice giants."
      }
    },
    {
      id: "present",
      level: "basic",
      time: { vi: "13,8 tỷ năm (Hiện tại)", en: "13.8 Billion Years (Present Day)" },
      temp: "2,7255 K (CMB)",
      redshift: "z = 0",
      title: { vi: "8. Kỷ Nguyên Năng Lượng Tối & Giãn Nở Gia Tốc", en: "8. Dark Energy Era & Accelerated Expansion" },
      desc: {
        vi: "Khoảng 5 tỷ năm trước, mật độ vật chất giảm xuống thấp hơn mật độ Năng lượng tối (Λ), khiến tốc độ giãn nở của vũ trụ chuyển từ giảm tốc sang TĂNG TỐC không ngừng.",
        en: "Around 5 billion years ago, matter density diluted below Dark Energy (Λ), causing the expansion of the universe to switch from gravitational deceleration to continuous acceleration."
      },
      physics: {
        vi: "Phát hiện qua đo đạc siêu tân tinh loại Ia năm 1998 (Giải Nobel Vật lý 2011): hằng số Hubble hiện tại H₀ ≈ 67,4 – 73,0 km/s/Mpc.",
        en: "Discovered via Type Ia supernovae in 1998 (2011 Nobel Prize in Physics): current expansion rate H₀ ≈ 67.4 – 73.0 km/s/Mpc (the famous 'Hubble Tension')."
      }
    }
  ],

  curriculum: [
    // ==================== BASIC (6) ====================
    {
      id: "c-basic-universe",
      level: "basic",
      topic: "universe",
      icon: "🌌",
      title: {
        vi: "Vũ Trụ Khả Kiến & Địa Chỉ Vũ Trụ Của Nhân Loại",
        en: "The Observable Universe & Humanity's Cosmic Address"
      },
      summary: {
        vi: "Vũ trụ bao gồm toàn bộ không-thời gian, vật chất và năng lượng. Phần mà ánh sáng kịp truyền tới Trái Đất trong 13,8 tỷ năm gọi là Vũ trụ khả kiến, có đường kính khoảng 93 tỷ năm ánh sáng và chứa khoảng 2.000 tỷ thiên hà.",
        en: "The Universe encompasses all spacetime, matter, and energy. The spherical region from which light has had time to reach Earth over 13.8 billion years is the Observable Universe—spanning ~93 billion light-years and ~2 trillion galaxies."
      },
      formula: "D_observable ≈ 93 × 10⁹ ly ≈ 8.8 × 10²⁶ m | ~2 × 10¹² Galaxies",
      keyPoints: {
        vi: [
          "Địa chỉ vũ trụ từ nhỏ đến lớn: Trái Đất → Hệ Mặt Trời → Nhánh Orion → Thiên hà Ngân Hà (Milky Way, rộng ~105.700 ly) → Nhóm Địa Phương → Siêu đám Xử Nữ → Siêu đám Laniakea (520 triệu ly) → Vũ trụ khả kiến.",
          "Ngân Hà chứa khoảng 100 – 400 tỷ ngôi sao, và Mặt Trời nằm cách tâm Ngân Hà (nơi có hố đen siêu khối lượng Sagittarius A*) khoảng 26.000 năm ánh sáng.",
          "Bên ngoài ranh giới 93 tỷ năm ánh sáng vẫn còn không gian vũ trụ rộng lớn hơn nhiều, nhưng ánh sáng từ đó chưa kịp đến mắt chúng ta."
        ],
        en: [
          "Our cosmic hierarchy: Earth → Solar System → Orion Arm → Milky Way Galaxy (~105,700 ly across) → Local Group → Virgo Supercluster → Laniakea Supercluster (520M ly) → Observable Universe.",
          "The Milky Way hosts 100–400 billion stars; our Sun orbits ~26,000 light-years from the Galactic Center (home to supermassive black hole Sagittarius A*) once every ~230 million years.",
          "Space almost certainly extends far beyond the 93-billion-light-year horizon; light from more distant regions simply hasn't had enough time to arrive yet."
        ]
      },
      deepDive: {
        vi: "Nhiều người thắc mắc: nếu vũ trụ mới 13,8 tỷ năm tuổi, tại sao bán kính vũ trụ khả kiến lại là 46,5 tỷ năm ánh sáng (đường kính 93 tỷ ly) chứ không phải 13,8 tỷ ly? Lý do là bản thân KHÔNG GIAN đã không ngừng giãn nở trong suốt thời gian tia sáng đang bay về phía Trái Đất! Nguồn phát ra bức xạ nền CMB lúc phát sáng chỉ cách chúng ta ~42 triệu năm ánh sáng, nhưng sau 13,8 tỷ năm không gian giãn nở ~1.090 lần, vùng đó nay đã ở cách chúng ta ~46 tỷ năm ánh sáng.",
        en: "A classic paradox: if the Universe is 13.8 billion years old, why is the observable radius 46.5 billion light-years (93 billion ly diameter) instead of 13.8 billion ly? Because SPACE ITSELF continuously expanded while those ancient photons were in transit! The matter that emitted the Cosmic Microwave Background was only ~42 million light-years away when the light left, but cosmic expansion stretched the intervening space by ~1,090× to ~46 billion light-years today."
      }
    },
    {
      id: "c-basic-stars",
      level: "basic",
      topic: "universe",
      icon: "⭐",
      title: {
        vi: "Sự Sống & Cái Chết Của Các Ngôi Sao: Lò Luyện Nguyên Tố Vũ Trụ",
        en: "Life & Death of Stars: Cosmic Element Forges"
      },
      summary: {
        vi: "Sao sinh ra từ sự sụp đổ hấp dẫn của các đám mây khí bụi lạnh (tinh vân). Suốt 90% cuộc đời trên Dãy Chính, sao tỏa sáng nhờ phản ứng tổng hợp hạt nhân biến Hydro thành Heli, cân bằng với lực hút hấp dẫn.",
        en: "Stars are born inside collapsing cold molecular clouds (nebulae). For 90% of their lives on the Main Sequence, nuclear fusion converts Hydrogen into Helium in their cores, creating outward thermal pressure that balances gravity."
      },
      formula: "4 ¹H → ⁴He + 2e⁺ + 2ν_e + 26.73 MeV (ΔE = Δm·c²)",
      keyPoints: {
        vi: [
          "Sao khối lượng nhỏ & trung bình (như Mặt Trời): Khi cạn Hydro ở lõi sẽ phồng lên thành Sao Khổng Lồ Đỏ, thổi bay lớp vỏ thành Tinh vân Hành tinh và để lại lõi Sao Lùn Trắng đặc bằng kích thước Trái Đất.",
          "Sao khối lượng lớn (> 8 lần khối lượng Mặt Trời): Tổng hợp các nguyên tố nặng dần tới Sắt (⁵⁶Fe), rồi sụp đổ lõi phát nổ thành Siêu Tân Tinh (Supernova) sáng ngang cả một thiên hà!",
          "Tàn dư sau siêu tân tinh: tạo ra Sao Neutron (1 thìa vật chất nặng hàng trăm triệu tấn) hoặc nếu lõi quá nặng (> ~2,2–3 M☉) sẽ sụp đổ hoàn toàn thành Hố Đen (Black Hole)."
        ],
        en: [
          "Low/Medium-mass stars (like our Sun): Expand into Red Giants upon exhausting core hydrogen, shed outer layers as Planetary Nebulae, and leave behind an Earth-sized carbon-oxygen White Dwarf.",
          "Massive stars (> 8 solar masses): Fuse progressively heavier elements up to Iron (⁵⁶Fe), after which core collapse triggers a cataclysmic Type II Supernova outshining an entire galaxy.",
          "Supernova remnants become either ultra-dense Neutron Stars (a teaspoon weighs ~10⁹ tons) or—above the Tolman-Oppenheimer-Volkoff limit (~2.2–3 M☉)—collapse into a Black Hole."
        ]
      },
      deepDive: {
        vi: "Mỗi giây, lõi Mặt Trời chuyển hóa khoảng 600 triệu tấn Hydro thành 596 triệu tấn Heli. Khoảng 4 triệu tấn khối lượng 'hao hụt' mỗi giây được biến đổi trực tiếp thành năng lượng bức xạ theo công thức E = mc² của Einstein! Phải mất hàng chục nghìn năm để một photon tia gamma sinh ra ở lõi Mặt Trời va chạm zíc-zắc thoát ra bề mặt (quang cầu), nhưng chỉ mất đúng 8 phút 20 giây để bay từ bề mặt Mặt Trời tới Trái Đất.",
        en: "Every second, the Sun's core fuses ~600 million metric tons of hydrogen into ~596 million tons of helium. The 'missing' 4 million tons of mass per second converts directly into radiant energy via Einstein's E = mc²! Remarkably, a photon born in the dense solar core takes ~100,000 years of random-walk scattering to reach the Sun's surface, yet crosses open space to Earth in just 8 minutes 20 seconds."
      }
    },
    {
      id: "c-basic-planets",
      level: "basic",
      topic: "planets",
      icon: "🪐",
      title: {
        vi: "Phân Loại Hành Tinh: Hành Tinh Đá, Khí Khổng Lồ, Băng Khổng Lồ & Hành Tinh Lùn",
        en: "Planet Classification: Terrestrial, Gas Giants, Ice Giants & Dwarf Planets"
      },
      summary: {
        vi: "Theo Hiệp hội Thiên văn Quốc tế (IAU 2006), Hệ Mặt Trời gồm 8 hành tinh chính chia làm 3 nhóm vật chất rõ rệt, cùng các hành tinh lùn như Sao Diêm Vương (Pluto), Ceres, Eris, Makemake, Haumea.",
        en: "Under the 2006 IAU definition, our Solar System hosts 8 major planets across three distinct compositional families, alongside dwarf planets such as Pluto, Ceres, Eris, Haumea, and Makemake."
      },
      formula: {
        vi: "3 Tiêu chí IAU: (1) Quay quanh Mặt Trời • (2) Cầu cân bằng thủy tĩnh • (3) Dọn sạch vùng lân cận quỹ đạo",
        en: "3 IAU Criteria: (1) Orbits the Sun • (2) Hydrostatic spherical equilibrium • (3) Cleared orbital neighborhood"
      },
      keyPoints: {
        vi: [
          "4 Hành tinh đá (Terrestrial): Sao Thủy, Sao Kim, Trái Đất, Sao Hỏa — bề mặt rắn cấu tạo từ đá silicat và lõi sắt-niken, ít vệ tinh tự nhiên, không có vành đai.",
          "2 Hành tinh khí khổng lồ (Gas Giants): Sao Mộc, Sao Thổ — cấu tạo chủ yếu từ khí Hydro và Heli (giống thành phần Mặt Trời), kích thước đồ sộ, hệ vành đai và hàng chục đến hàng trăm mặt trăng.",
          "2 Hành tinh băng khổng lồ (Ice Giants): Sao Thiên Vương, Sao Hải Vương — lớp phủ giàu các 'băng' áp suất cao như Nước (H₂O), Amoniac (NH₃) và Mêtan (CH₄, tạo sắc xanh ngọc/xanh lam)."
        ],
        en: [
          "4 Terrestrial (Rocky) Planets: Mercury, Venus, Earth, Mars — solid silicate surfaces over metallic iron-nickel cores, high density, few or zero moons, no ring systems.",
          "2 Gas Giants: Jupiter & Saturn — dominated by hydrogen and helium envelopes surrounding metallic-hydrogen interiors, massive magnetospheres, rings, and scores of moons.",
          "2 Ice Giants: Uranus & Neptune — mantles enriched in supercritical 'ices' of water (H₂O), ammonia (NH₃), and methane (CH₄, which absorbs red light to give their cyan/azure hue)."
        ]
      },
      deepDive: {
        vi: "Tại sao Sao Diêm Vương (Pluto) được xếp lại thành Hành tinh lùn năm 2006? Pluto thỏa mãn tiêu chí (1) quay quanh Mặt Trời và (2) đủ khối lượng để tự co thành hình cầu, nhưng KHÔNG thỏa mãn tiêu chí (3): quỹ đạo của nó nằm lẫn trong Vành đai Kuiper với hàng nghìn thiên thể băng giá khác (tổng khối lượng các vật thể cùng vùng quỹ đạo còn lớn hơn rất nhiều so với Pluto).",
        en: "Why was Pluto reclassified as a Dwarf Planet in 2006? Pluto satisfies (1) orbiting the Sun and (2) hydrostatic spherical shape, but fails criterion (3) 'clearing its orbital neighborhood': Pluto shares the Kuiper Belt with thousands of icy plutinos and accounts for only a tiny fraction of the mass in its orbital zone (unlike Earth, which is 1.7 million times more massive than other debris near its orbit)."
      }
    },
    {
      id: "c-basic-lightspeed",
      level: "basic",
      topic: "lightspeed",
      icon: "⚡",
      title: {
        vi: "Tốc Độ Ánh Sáng (c) Nhanh Đến Mức Nào Trong Thực Tế?",
        en: "How Fast Is the Speed of Light (c) in Intuitive Terms?"
      },
      summary: {
        vi: "Trong chân không, ánh sáng (và mọi sóng điện từ như sóng vô tuyến, tia X, Wi-Fi) di chuyển với vận tốc chính xác tuyệt đối c = 299.792.458 mét/giây (xấp xỉ 300.000 km mỗi giây hay 1,08 tỷ km/giờ).",
        en: "In a vacuum, visible light—and all electromagnetic waves from radio and Wi-Fi to X-rays—travels at an exact, universal speed of c = 299,792,458 meters/second (~300,000 km/s or ~1.08 billion km/h)."
      },
      formula: {
        vi: "c = 299.792.458 m/s (Chính xác tuyệt đối theo định nghĩa mét SI từ năm 1983)",
        en: "c = 299,792,458 m/s (Exact defined SI constant since 1983)"
      },
      keyPoints: {
        vi: [
          "Trong đúng 1 giây: một tia sáng có thể bay 7,5 vòng quanh đường Xích đạo Trái Đất (40.075 km/vòng)!",
          "Trái Đất → Mặt Trăng (384.400 km): ánh sáng chỉ mất 1,28 giây. Khi các phi hành gia Apollo đàm thoại vô tuyến với Trái Đất, luôn có độ trễ ~2,56 giây khứ hồi.",
          "Mặt Trời → Trái Đất (149,6 triệu km): ánh sáng mất 8 phút 20 giây (499 giây). Nghĩa là nếu Mặt Trời đột ngột tắt ngay lúc này, phải 8 phút 20 giây sau bầu trời Trái Đất mới tối đi!"
        ],
        en: [
          "In 1 single second, a beam of light circles Earth's equator (40,075 km) nearly 7.5 times!",
          "Earth → Moon (384,400 km): light takes just 1.28 seconds. Apollo astronauts experienced a ~2.56-second round-trip radio delay when talking to Mission Control.",
          "Sun → Earth (149.6 million km): sunlight takes 8 minutes 20 seconds (499 s). Even across our own Solar System, reaching Neptune takes light ~4 hours 10 minutes!"
        ]
      },
      deepDive: {
        vi: "Từ năm 1983, Hội nghị Cân đo Quốc tế đã chốt giá trị c = 299.792.458 m/s làm hằng số định nghĩa chính xác (không có sai số thập phân), và định nghĩa ngược lại độ dài 1 mét là 'quãng đường ánh sáng đi được trong chân không trong khoảng thời gian 1 / 299.792.458 của một giây'.",
        en: "Since 1983, the International System of Units (SI) fixes c = 299,792,458 m/s as an exact constant with zero measurement uncertainty, defining 1 meter as the exact distance light travels in vacuum during 1 / 299,792,458 of a second."
      }
    },
    {
      id: "c-basic-lightyear",
      level: "basic",
      topic: "lightyear",
      icon: "📏",
      title: {
        vi: "Năm Ánh Sáng (Light-Year) Là Gì? Vì Sao Ngắm Sao Là Nhìn Về Quá Khứ?",
        en: "What Is a Light-Year? Why Stargazing Is Literally Time Travel"
      },
      summary: {
        vi: "Hiểu lầm phổ biến nhất: nghe chữ 'năm' nên tưởng là thời gian, nhưng NĂM ÁNH SÁNG LÀ ĐƠN VỊ ĐO KHOẢNG CÁCH! Đó là quãng đường ánh sáng đi được trong 1 năm Julian (365,25 ngày), tương đương gần 9,461 nghìn tỷ km.",
        en: "Clearing the #1 misconception: despite containing the word 'year', a LIGHT-YEAR IS A UNIT OF DISTANCE, NOT TIME! It equals the total distance light travels in vacuum in one Julian year (365.25 days): ~9.461 trillion kilometers."
      },
      formula: "1 ly = 299,792.458 km/s × (365.25 × 86,400 s) = 9,460,730,472,580.8 km",
      keyPoints: {
        vi: [
          "Tương tự 'giây ánh sáng' (~300.000 km) hay 'phút ánh sáng' (~18 triệu km), các nhà thiên văn dùng năm ánh sáng vì đơn vị km trở nên quá nhỏ bé giữa các vì sao.",
          "Ngôi sao gần Hệ Mặt Trời nhất là Proxima Centauri cách 4,246 năm ánh sáng (~40,17 nghìn tỷ km). Tàu Voyager 1 bay với tốc độ 17 km/s cũng phải mất hơn 74.000 năm mới tới đó!",
          "Nhìn xa = Nhìn về quá khứ (Lookback Time): Thiên hà Tiên Nữ (Andromeda M31) cách 2,537 triệu năm ánh sáng — ánh sáng bạn thấy từ nó đêm nay thực ra đã rời khỏi đó từ thời tổ tiên loài người Australopithecus đi trên Trái Đất!"
        ],
        en: [
          "Just as we have light-seconds (~300,000 km) and light-minutes (~18M km), astronomers use light-years because kilometers become unwieldy beyond our Solar System.",
          "Our nearest stellar neighbor, Proxima Centauri, lies 4.246 light-years away (~40.17 trillion km). Even Voyager 1 racing at 17 km/s would take over 74,000 years to cover that distance!",
          "Lookback Time: Andromeda (M31) is 2.537 million light-years away—so the starlight entering your eyes tonight actually departed Andromeda 2.5 million years ago during Earth's Stone Age!"
        ]
      },
      deepDive: {
        vi: "Khái niệm 'Thời gian nhìn ngược' (Lookback Time) biến những kính thiên văn lớn như James Webb thành cỗ máy thời gian đúng nghĩa vật lý: khi JWST thu nhận photon từ một thiên hà cách 13,4 tỷ năm ánh sáng, chúng ta không nhìn thấy hình dáng hiện tại của thiên hà đó, mà đang trực tiếp chứng kiến hình hài sơ sinh của nó khi vũ trụ mới được vài trăm triệu năm tuổi.",
        en: "Lookback Time turns giant telescopes like Hubble and James Webb into genuine physical time machines: capturing photons that traveled for 13.4 billion years lets astronomers directly witness infant galaxies as they existed just a few hundred million years after the Big Bang."
      }
    },
    {
      id: "c-basic-imaging",
      level: "basic",
      topic: "imaging",
      icon: "🔭",
      title: {
        vi: "Phân Biệt Hình Ảnh Thiên Văn Thực Tế & Hình Ảnh Mô Phỏng Khoa Học",
        en: "Real Astronomical Photographs vs. Scientific Simulations: Key Differences"
      },
      summary: {
        vi: "Không phải mọi bức ảnh vũ trụ lung linh đều có cùng bản chất: Ảnh Thực Tế thu nhận photon thật phát ra từ thiên thể qua cảm biến kính thiên văn; còn Ảnh Mô Phỏng được máy tính dựng lên từ các phương trình vật lý để tái hiện góc nhìn mà ta chưa thể bay tới chụp trực tiếp.",
        en: "Space visuals fall into two distinct categories: Real Observations record actual photons collected by telescope/spacecraft sensors, whereas Scientific Simulations solve physics equations on computers to visualize regimes where cameras cannot physically go."
      },
      formula: {
        vi: "Ảnh Thực = Photon thật thu trên cảm biến CCD/CMOS • Ảnh Mô Phỏng = Giải phương trình Vật lý & Dò tia",
        en: "Real Photo = Empirical photons on CCD/CMOS detectors • Simulation = Physics PDEs & Ray-Tracing"
      },
      keyPoints: {
        vi: [
          "Dấu hiệu nhận biết Ảnh Thực Tế: có gai nhiễu xạ (6 gai sắc nét trên ảnh JWST do gương lục giác, 4 gai chữ thập trên ảnh Hubble), độ phân giải giới hạn theo khoảng cách, hạt nhiễu cảm biến thực.",
          "Khi nào bắt buộc dùng Mô Phỏng Khoa Học? Khi đối tượng ở quá xa/quá nhỏ (bề mặt ngoại hành tinh TRAPPIST-1e), quá lớn (toàn cảnh dải Ngân Hà nhìn từ bên ngoài hay Mạng lưới Vật chất tối), hoặc diễn ra qua hàng tỷ năm (va chạm hai thiên hà).",
          "Lưu ý cực hay: Chưa có tàu vũ trụ nào bay ra khỏi Ngân Hà! Do đó MỌI bức ảnh chụp toàn cảnh vòng xoắn dải Ngân Hà từ trên xuống đều là ảnh mô phỏng/minh họa dựa trên dữ liệu đo đạc từ bên trong."
        ],
        en: [
          "Telltale signs of Real Telescope Photos: optical diffraction spikes (6-pointed stars on JWST from hexagonal mirrors; 4-pointed crosses on Hubble), finite angular resolution, and genuine detector noise.",
          "Why use Scientific Simulations? For targets impossible to photograph directly: exoplanet landscapes light-years away, invisible dark-matter filaments, close-up black hole photon spheres, or billion-year galaxy collisions.",
          "Mind-blowing fact: No human spacecraft has ever left the Milky Way! Every single face-on 'portrait' showing our entire Milky Way spiral from outside is a scientific reconstruction/simulation mapped from internal star surveys (like ESA Gaia)."
        ]
      },
      deepDive: {
        vi: "Trong nghiên cứu hiện đại, ảnh thực tế và ảnh mô phỏng bổ trợ chặt chẽ cho nhau: trước khi công bố bức ảnh thật lịch sử của hố đen M87* năm 2019, nhóm Kính thiên văn Chân trời Sự kiện (EHT) đã chạy hàng chục nghìn mô phỏng siêu máy tính GRMHD, rồi cho phần mềm làm mờ ảnh mô phỏng theo đúng độ phân giải kính vô tuyến Trái Đất để đối chiếu kiểm chứng độ chính xác!",
        en: "In modern astrophysics, observations and simulations work hand-in-hand: before publishing the historic 2019 real image of M87*, the Event Horizon Telescope team generated libraries of tens of thousands of supercomputer GRMHD black hole simulations, blurred them to match Earth's VLBI resolution limit, and cross-validated every ring parameter!"
      }
    },

    // ==================== INTERMEDIATE (6) ====================
    {
      id: "c-int-darkcosmos",
      level: "intermediate",
      topic: "universe",
      icon: "🕳️",
      title: {
        vi: "Vật Chất Tối & Năng Lượng Tối: 95,1% Vũ Trụ Vô Hình",
        en: "Dark Matter & Dark Energy: The Invisible 95.1% of the Cosmos"
      },
      summary: {
        vi: "Toàn bộ các ngôi sao, tinh vân, hành tinh và con người chỉ chiếm 4,9% tổng năng lượng-vật chất của Vũ trụ! Phần còn lại gồm 26,8% Vật chất tối (giữ các thiên hà không văng rã) và 68,3% Năng lượng tối (đẩy không gian giãn nở tăng tốc).",
        en: "All stars, nebulae, planets, and living beings comprise merely 4.9% of the Universe's mass-energy! The remaining 95.1% consists of 26.8% Dark Matter (binding galaxies gravitationally) and 68.3% Dark Energy (accelerating cosmic expansion)."
      },
      formula: "Ω_Λ = 0.683 (Dark Energy) + Ω_c = 0.268 (Dark Matter) + Ω_b = 0.049 (Baryons) ≈ 1.000",
      keyPoints: {
        vi: [
          "Bằng chứng Vật chất tối #1 — Đường cong quay thiên hà (Vera Rubin): các ngôi sao ở rìa ngoài thiên hà quay nhanh bất thường thay vì chậm dần theo định luật Kepler, chứng tỏ thiên hà nằm trong một quầng (halo) vật chất vô hình khổng lồ.",
          "Bằng chứng Vật chất tối #2 — Thấu kính hấp dẫn & Cụm thiên hà Viên Đạn (Bullet Cluster): khối lượng bẻ cong ánh sáng tách rời khỏi đám mây khí nóng phát tia X.",
          "Năng lượng tối (Λ): hành xử như một áp suất âm đồng nhất gắn liền với chân không không-thời gian (p = -ρc²), càng giãn nở không gian càng có thêm năng lượng chân không."
        ],
        en: [
          "Dark Matter Evidence #1 — Flat Galaxy Rotation Curves (Vera Rubin): outer stars orbit far too fast to stay bound by visible starlight alone, proving galaxies sit inside massive invisible dark matter halos.",
          "Dark Matter Evidence #2 — Gravitational Lensing & the Bullet Cluster: weak/strong lensing maps reveal gravitational mass separated cleanly from X-ray-emitting normal gas during cluster collisions.",
          "Dark Energy (Λ): acts as a uniform negative-pressure vacuum energy density (equation of state w = p / ρc² ≈ -1), accelerating spacetime expansion on scales above galaxy superclusters."
        ]
      },
      deepDive: {
        vi: "Vật chất tối KHÔNG phải là hố đen hay bụi tối thông thường: nó hoàn toàn trong suốt với mọi bước sóng điện từ (không phát, không hấp thụ, không phản xạ ánh sáng) và chỉ tương tác qua lực hấp dẫn (và có thể là tương tác yếu). Nếu không có các hố thế hấp dẫn của Vật chất tối hình thành sớm ngay sau Big Bang, vật chất thông thường sẽ không kịp gom tụ thành thiên hà để tạo ra chúng ta.",
        en: "Dark matter cannot simply be cold dust or ordinary black holes (CMB acoustic peaks constrain baryonic matter strictly to ~4.9%). Because dark matter didn't couple to radiation pressure before recombination, its gravitational wells formed early, creating the cosmic scaffolding into which normal gas later fell to ignite galaxies."
      }
    },
    {
      id: "c-int-kepler",
      level: "intermediate",
      topic: "planets",
      icon: "🧭",
      title: {
        vi: "3 Định Luật Kepler, Cơ Học Quỹ Đạo & Vận Tốc Vũ Trụ",
        en: "Kepler's 3 Laws, Orbital Mechanics & Escape Velocity"
      },
      summary: {
        vi: "Chuyển động của mọi hành tinh, mặt trăng và tàu vũ trụ tuân theo 3 định luật Kepler và Định luật Vạn vật hấp dẫn Newton: càng ở gần Mặt Trời hành tinh quay càng nhanh; càng ở xa chu kỳ năm càng dài.",
        en: "Every planet, moon, and spacecraft obeys Kepler's three laws of planetary motion derived from Newtonian/Einsteinian gravity: inner planets whip rapidly around the Sun while outer worlds sweep slow, vast orbits."
      },
      formula: "T² / a³ = 4π² / [G(M + m)]  |  v_orbit = √(GM/r)  |  v_escape = √(2GM/R)",
      keyPoints: {
        vi: [
          "Định luật 1 (Quỹ đạo Elip): Các hành tinh chuyển động trên quỹ đạo hình elip với Mặt Trời nằm tại một tiêu điểm (Trái Đất gần tròn với độ lệch tâm e = 0,0167).",
          "Định luật 2 (Diện tích bằng nhau): Đoạn thẳng nối Mặt Trời và hành tinh quét những diện tích bằng nhau trong những khoảng thời gian bằng nhau → hành tinh bay NHANH HƠN tại điểm cận nhật và CHẬM HƠN tại điểm viễn nhật.",
          "Định luật 3 (Chu kỳ Hòa điệu): Bình phương chu kỳ quỹ đạo (T tính bằng năm) tỷ lệ với lập phương bán trục lớn (a tính bằng AU): T² = a³. Ví dụ Sao Mộc cách ~5,2 AU → T ≈ √(5,2³) ≈ 11,86 năm!"
        ],
        en: [
          "1st Law (Ellipses): Planets orbit in ellipses with the Sun at one focus (Earth's eccentricity is nearly circular at e = 0.0167; Mercury's is 0.2056).",
          "2nd Law (Equal Areas / Angular Momentum Conservation): A line joining planet and Sun sweeps equal areas in equal times—planets speed up at perihelion and slow down at aphelion.",
          "3rd Law (Harmonic Law): In solar units, T²(years) ≈ a³(AU). Jupiter orbits at a = 5.20 AU, so its year lasts √(5.20³) ≈ 11.86 Earth years!"
        ]
      },
      deepDive: {
        vi: "Để phóng vệ tinh bay vòng quanh Trái Đất ở quỹ đạo thấp (LEO), tên lửa cần đạt Vận tốc Vũ trụ Cấp 1 v₁ = √(GM/R) ≈ 7,91 km/s. Để thoát hẳn khỏi lực hút Trái Đất bay đi Sao Hỏa, cần Vận tốc Vũ trụ Cấp 2 (Vận tốc thoát) v₂ = √2 · v₁ ≈ 11,186 km/s. Trên bề mặt Sao Mộc, vận tốc thoát lên tới 59,5 km/s; còn tại chân trời sự kiện của Hố đen, vận tốc thoát bằng đúng tốc độ ánh sáng c = 299.792,458 km/s!",
        en: "To maintain Low Earth Orbit, a rocket needs First Cosmic Velocity v₁ = √(GM/R) ≈ 7.91 km/s. To break free of Earth's gravity well entirely requires Escape Velocity v_e = √2 · v₁ ≈ 11.186 km/s. On Jupiter, v_e jumps to 59.5 km/s; on the Sun, 617.7 km/s; and at a Black Hole's Event Horizon, escape velocity equals c = 299,792.458 km/s—meaning not even light can escape!"
      }
    },
    {
      id: "c-int-exoplanets",
      level: "intermediate",
      topic: "planets",
      icon: "🌍",
      title: {
        vi: "Ngoại Hành Tinh (Exoplanets) & Cuộc Săn Tìm Trái Đất Thứ Hai",
        en: "Exoplanets: Detection Physics & Habitable Worlds"
      },
      summary: {
        vi: "Từ năm 1992 đến nay, nhân loại đã xác nhận hơn 5.700 ngoại hành tinh quay quanh các ngôi sao khác. Vì hành tinh mờ hơn ngôi sao chủ hàng tỷ lần, các nhà thiên văn phát hiện chúng qua sự giảm sáng vi mô (Quá cảnh) hoặc dao động Doppler của ngôi sao.",
        en: "Since 1992, astronomers have confirmed over 5,700 exoplanets orbiting distant stars. Because planets are billions of times fainter than their host stars, most are discovered indirectly via Transit Photometry or Doppler Radial Velocity."
      },
      formula: {
        vi: "Độ sụt sáng quá cảnh: ΔF / F ≈ (R_planet / R_star)²",
        en: "Transit flux dip: ΔF / F ≈ (R_planet / R_star)²"
      },
      keyPoints: {
        vi: [
          "Phương pháp Quá cảnh (Transit — Kepler & TESS): Khi hành tinh đi ngang qua mặt đĩa sao, độ sáng sao giảm một phần nhỏ (Trái Đất che Mặt Trời chỉ làm giảm 0,0084% ánh sáng!).",
          "Quang phổ Truyền qua (JWST Transmission Spectroscopy): Khi ánh sáng sao đi xuyên qua rìa khí quyển ngoại hành tinh, các phân tử H₂O, CO₂, CH₄ hấp thụ các vạch bước sóng đặc trưng, cho phép 'ngửi' thành phần khí quyển từ cách hàng chục năm ánh sáng!",
          "Hệ sao TRAPPIST-1 (cách 40,66 ly): Ngôi sao lùn đỏ siêu lạnh có tới 7 hành tinh đá kích thước cỡ Trái Đất, trong đó 3 hành tinh (e, f, g) nằm ngay trong 'Vùng Sống Được' (Habitable Zone — nước lỏng có thể tồn tại)."
        ],
        en: [
          "Transit Photometry (Kepler/TESS): Measures the tiny periodic dip ΔF/F = (R_p/R_*)² when a planet crosses its star's face (an Earth-twin dimming a Sun-like star causes just an 84 parts-per-million dip!).",
          "JWST Transmission Spectroscopy: Starlight filtering through an exoplanet's atmospheric limb imprints absorption lines of H₂O, CO₂, SO₂, and CH₄—revealing atmospheric chemistry across tens of light-years!",
          "TRAPPIST-1 System (40.66 ly away): An ultra-cool red dwarf hosting 7 Earth-sized rocky planets, three of which (e, f, g) orbit inside the liquid-water Habitable Zone."
        ]
      },
      deepDive: {
        vi: "Thiên hà Ngân Hà không chỉ có những hành tinh giống Hệ Mặt Trời mà còn có những thế giới kỳ lạ: 'Sao Mộc Nóng' (Hot Jupiters như 51 Pegasi b) quay sát sao chủ với năm dài chỉ 4 ngày và mưa sắt nóng chảy; 'Siêu Trái Đất' (Super-Earths) và 'Hành tinh Đại dương' (Hycean Worlds).",
        en: "Exoplanet surveys revealed exotic worlds absent from our Solar System: 'Hot Jupiters' skimming their stars in 3-day orbits with molten-iron rain (WASP-76b), 'Super-Earths' & 'Mini-Neptunes' (the most abundant planet class in our galaxy), and hydrogen-rich ocean 'Hycean' candidates."
      }
    },
    {
      id: "c-int-mediumlight",
      level: "intermediate",
      topic: "lightspeed",
      icon: "🌈",
      title: {
        vi: "Phổ Điện Từ, Ánh Sáng Trong Môi Trường (v = c/n) & Bức Xạ Cherenkov",
        en: "Electromagnetic Spectrum, Light in Media (v = c/n) & Cherenkov Radiation"
      },
      summary: {
        vi: "Hằng số c = 299.792.458 m/s là tốc độ ánh sáng TRONG CHÂN KHÔNG. Khi đi qua môi trường vật chất như nước hay kim cương, vận tốc pha của sóng ánh sáng giảm xuống v = c / n do tương tác điện từ với đám mây electron.",
        en: "While c = 299,792,458 m/s in vacuum is the absolute cosmic speed limit, light's phase velocity slows to v = c / n inside transparent media like water or diamond due to collective electromagnetic coupling with electrons."
      },
      formula: "v_medium = c / n  |  c = λ · f  |  E_photon = h · f = h · c / λ",
      keyPoints: {
        vi: [
          "Trong nước (chiết suất n ≈ 1,333), ánh sáng truyền với tốc độ ~225.000 km/s; trong kim cương (n ≈ 2,417), ánh sáng chậm còn ~124.000 km/s!",
          "Bức xạ Cherenkov: Không hạt nào vượt quá được c (chân không), NHƯNG hạt tích điện năng lượng cao (như electron trong lò phản ứng hạt nhân) CÓ THỂ bay trong nước nhanh hơn v = c/n (225.000 km/s), tạo ra sóng xung kích ánh sáng màu xanh lam rực rỡ (giống tiếng nổ siêu thanh!).",
          "Ánh sáng khả kiến mắt người nhìn thấy (380–750 nm) chỉ là một dải cực hẹp; sóng radio, vi ba, hồng ngoại, tử ngoại, tia X và tia Gamma đều là photon bay với cùng tốc độ c trong chân không."
        ],
        en: [
          "In water (refractive index n ≈ 1.333), light propagates at ~225,000 km/s; inside diamond (n ≈ 2.417), it slows to ~124,000 km/s!",
          "Cherenkov Radiation: No particle can ever exceed vacuum c, YET relativistic electrons inside water CAN exceed water's local light speed (c/n), emitting an eerie blue optical shockwave—the photonic equivalent of a sonic boom!",
          "Human eyes see only 380–750 nm; radio waves, microwaves, infrared, UV, X-rays, and gamma rays are all electromagnetic photons traveling at identical speed c in vacuum."
        ]
      },
      deepDive: {
        vi: "Các đài quan sát thiên văn hạt nhân như IceCube ở Nam Cực hay Super-Kamiokande ở Nhật Bản đặt hàng nghìn ống nhân quang điện dưới băng/nước ngầm để săn tìm chớp sáng Cherenkov xanh lam khi hạt Neutrino từ các vụ nổ siêu tân tinh xa xôi lao xuyên qua Trái Đất.",
        en: "Astroparticle observatories like IceCube at the South Pole and Super-Kamiokande in Japan use giant underground volumes of pure ice or water lined with photomultipliers to detect Cherenkov light cones triggered by high-energy cosmic neutrinos."
      }
    },
    {
      id: "c-int-parsec",
      level: "intermediate",
      topic: "lightyear",
      icon: "📐",
      title: {
        vi: "Đơn Vị Thiên Văn (AU), Parsec (pc) & Phép Đo Thị Sai Lượng Giác",
        en: "Astronomical Units (AU), Parsecs (pc) & Trigonometric Parallax"
      },
      summary: {
        vi: "Bên cạnh năm ánh sáng (ly) phổ biến với công chúng, các nhà vật lý thiên văn chuyên nghiệp sử dụng Đơn vị Thiên văn (AU) trong Hệ Mặt Trời và Parsec (pc, kpc, Mpc) cho khoảng cách giữa các ngôi sao và thiên hà.",
        en: "Alongside light-years (ly), professional astrophysicists use the Astronomical Unit (AU) inside planetary systems and the Parsec (pc, kpc, Mpc) for stellar and extragalactic distances because parsecs tie directly to geometric parallax angles."
      },
      formula: "1 AU = 149,597,870.7 km  |  d (pc) = 1 / p (arcsec)  |  1 pc ≈ 3.26156 ly ≈ 206,265 AU",
      keyPoints: {
        vi: [
          "1 AU (Astronomical Unit): khoảng cách trung bình Trái Đất – Mặt Trời (~149,6 triệu km ≈ 8,317 phút ánh sáng).",
          "Thị sai sao (Stellar Parallax): Khi Trái Đất đi từ phía bên này sang phía đối diện quỹ đạo quanh Mặt Trời (sau 6 tháng, đường cơ sở 2 AU), các ngôi sao gần sẽ xê dịch một góc nhỏ p trên nền sao xa.",
          "1 Parsec ('PARallax of one arcSECond'): khoảng cách mà tại đó bán kính quỹ đạo Trái Đất (1 AU) trương một góc đúng bằng 1 giây cung (1/3.600 độ) → 1 pc ≈ 3,2616 năm ánh sáng ≈ 30,857 nghìn tỷ km."
        ],
        en: [
          "1 AU: exact defined Earth–Sun reference distance of 149,597,870.7 km (~499.005 light-seconds or 8.317 light-minutes).",
          "Trigonometric Parallax: Measuring a nearby star's apparent angular shift against background galaxies from opposite sides of Earth's orbit 6 months apart (a 2-AU baseline) yields distance purely from geometry!",
          "1 Parsec ('PARallax of one arcSECond'): distance at which 1 AU subtends 1 arcsecond (1/3600°) → 1 pc ≈ 3.26156 ly ≈ 30.857 trillion km. ESA's Gaia spacecraft has measured parallaxes for over 1.8 billion stars!"
        ]
      },
      deepDive: {
        vi: "Khi xem phim khoa học viễn tưởng, đôi khi nhân vật dùng 'parsec' như đơn vị thời gian, nhưng giống hệt như năm ánh sáng, Parsec là ĐƠN VỊ KHOẢNG CÁCH THUẦN TÚY! Trên quy mô vũ trụ học, các nhà khoa học dùng Kiloparsec (1 kpc = 3.262 ly, cỡ thiên hà) và Megaparsec (1 Mpc = 3,262 triệu ly, khoảng cách giữa các cụm thiên hà).",
        en: "Despite famous sci-fi movie dialogue, a parsec—just like a light-year—is strictly a UNIT OF DISTANCE! Extragalactic cosmology scales up to kiloparsecs (1 kpc = 3,262 ly, galactic scales), megaparsecs (1 Mpc = 3.262 million ly, galaxy cluster scales), and gigaparsecs (1 Gpc = 3.262 billion ly)."
      }
    },
    {
      id: "c-int-jwstcolor",
      level: "intermediate",
      topic: "imaging",
      icon: "🎨",
      title: {
        vi: "Ảnh Thật Của James Webb & Hubble Có 'Tô Màu Giả' Không? Nguyên Lý Ánh Xạ Phổ",
        en: "Are JWST & Hubble Photos 'Fake Color'? Chromatic Wavelength Mapping Explained"
      },
      summary: {
        vi: "Kính James Webb (JWST) quan sát tia Hồng ngoại (0,6 – 28 μm) mà mắt người không nhìn thấy để xuyên qua bụi tinh vân và bắt ánh sáng dịch chuyển đỏ. Các nhà khoa học dịch dải tần hồng ngoại thật này sang bảng màu khả kiến theo thứ tự bước sóng tự nhiên (Chromatic Ordering).",
        en: "JWST observes infrared light (0.6–28 μm)—invisible to human eyes—to pierce dusty nebulae and capture redshifted early galaxies. Scientists translate real narrowband infrared exposures into visible RGB channels strictly following natural wavelength order."
      },
      formula: {
        vi: "Bước sóng ngắn nhất → Xanh lam (Blue) • Trung bình → Xanh lá (Green) • Dài nhất → Đỏ (Red)",
        en: "Shortest IR wavelength → Blue • Intermediate IR → Green • Longest IR → Red"
      },
      keyPoints: {
        vi: [
          "Đây là DỮ LIỆU QUAN SÁT THẬT 100%, không phải vẽ thêm! Giống như chuyển một bản nhạc siêu âm xuống quãng tám tai người nghe được mà vẫn giữ nguyên từng nốt nhạc và cấu trúc hòa âm.",
          "Ví dụ trên JWST NIRCam: bộ lọc 0,9 μm gán kênh Tím/Xanh lam; 2,0 μm gán Xanh lục/Vàng; 4,4 μm gán Cam/Đỏ. Ngoài ra các bộ lọc vạch phát xạ hóa học cho biết chính xác nơi nào có Oxy (thường gán xanh lam), Lưu huỳnh (đỏ), Hydro (xanh lá — Bảng màu Hubble SHO).",
          "Vì sao tia hồng ngoại xuyên được bụi vũ trụ? Vì bước sóng hồng ngoại lớn hơn kích thước hạt bụi giữa các vì sao, nên ít bị tán xạ Rayleigh/Mie hơn ánh sáng nhìn thấy!"
        ],
        en: [
          "Representative color is 100% REAL EMPIRICAL DATA—never artistic invention! It is analogous to transposing ultrasonic bat echolocation down two octaves so human ears can hear the exact real structure.",
          "Chromatic Ordering assigns shortest infrared filters (e.g., 0.9 μm) to Blue, intermediate filters (2.0 μm) to Green, and longest filters (4.4–7.7 μm) to Red; emission-line palettes (like Hubble's SHO palette) map specific elements (Sulfur-II, Hydrogen-α, Oxygen-III).",
          "Infrared light penetrates opaque dust pillars (like the Pillars of Creation) because longer wavelengths bypass sub-micron dust grains with far less scattering than visible light."
        ]
      },
      deepDive: {
        vi: "Khi bạn nhìn vào bức ảnh 'Vách Đá Vũ Trụ' (Cosmic Cliffs — Tinh vân Carina) chụp bởi JWST, mỗi điểm sáng và gợn mây bụi là luồng photon hồng ngoại thật phát ra cách đây ~7.600 năm, được gương mạ vàng rộng 6,5 mét của JWST tại điểm Lagrange L2 (cách Trái Đất 1,5 triệu km) hội tụ vào cảm biến làm lạnh ở 7–40 Kelvin.",
        en: "In JWST's 'Cosmic Cliffs' (Carina Nebula), every star jet and sculpted dust ridge comes from real infrared photons emitted ~7,600 years ago, collected by Webb's 6.5-meter gold-coated beryllium mirror orbiting the Sun–Earth L2 point 1.5 million km away at cryogenic temperatures (7–40 K)."
      }
    },

    // ==================== ADVANCED (6) ====================
    {
      id: "c-adv-relativity",
      level: "advanced",
      topic: "lightspeed",
      icon: "⏱️",
      title: {
        vi: "Thuyết Tương Đối Hẹp: Bất Biến Lorentz, Giãn Thời Gian & Tại Sao Khối Lượng Không Thể Đạt c",
        en: "Special Relativity: Lorentz Invariance, Time Dilation & Why Mass Cannot Reach c"
      },
      summary: {
        vi: "Năm 1905, Albert Einstein đặt nền móng Thuyết tương đối hẹp trên tiên đề: tốc độ ánh sáng c trong chân không là HẰNG SỐ BẤT BIẾN đối với mọi người quan sát quán tính, bất kể nguồn sáng hay người đo chuyển động nhanh thế nào. Hệ quả là không gian và thời gian không tuyệt đối mà đan quyện thành Không-Thời Gian 4 chiều!",
        en: "In 1905, Einstein founded Special Relativity on the invariance of vacuum light speed c across all inertial reference frames. Because c never changes, space and time themselves must flex—producing time dilation, length contraction, and mass-energy equivalence!"
      },
      formula: "γ = 1 / √(1 − v²/c²)  |  Δt = γ · Δτ  |  L = L₀ / γ  |  E = γmc²",
      keyPoints: {
        vi: [
          "Giãn thời gian (Time Dilation): Đồng hồ chuyển động chạy chậm hơn theo hệ số Lorentz γ. Ở v = 0,995c (γ ≈ 10), 1 năm trên tàu vũ trụ tương ứng 10 năm trôi qua trên Trái Đất! Hiệu ứng này được kiểm chứng hàng ngày trên vệ tinh GPS và hạt Muon tia vũ trụ.",
          "Co độ dài (Length Contraction): Với phi hành đoàn trên tàu bay ở γ = 10 tới ngôi sao cách 10 năm ánh sáng, khoảng cách không gian phía trước co lại chỉ còn L = 10 / 10 = 1 năm ánh sáng!",
          "Tại sao vật có khối lượng nghỉ m > 0 không thể đạt c? Khi v → c thì γ → ∞, nghĩa là năng lượng toàn phần E = γmc² tiến tới VÔ CỰC! Cần năng lượng vô hạn để gia tốc bất kỳ hạt có khối lượng nào chạm mốc c. Chỉ các hạt không có khối lượng nghỉ (m = 0) như Photon và Graviton mới chuyển động đúng bằng c."
        ],
        en: [
          "Time Dilation (Δt = γΔτ): Moving clocks tick slower by the Lorentz factor γ. At v = 0.995c (γ ≈ 10), 1 year aboard a starship equals 10 years on Earth—routinely verified in particle accelerators, cosmic-ray muons, and GPS atomic clocks!",
          "Length Contraction (L = L₀/γ): From the starship crew's frame at γ = 10, a 10-light-year interstellar journey physically contracts along the direction of motion to just 1 light-year!",
          "Why no massive object can reach c: As v → c, γ → ∞, so relativistic energy E = γmc² diverges to infinity! Infinite energy would be required to accelerate any rest mass m > 0 to c. Conversely, massless particles (m = 0, like photons) MUST travel at c at all times."
        ]
      },
      deepDive: {
        vi: "Về mặt bản chất sâu xa, c không chỉ là 'tốc độ của ánh sáng' mà là TỐC ĐỘ NHÂN QUẢ TỐI ĐA CỦA KHÔNG-THỜI GIAN (Speed of Causality), xuất hiện trong nghiệm sóng điện từ Maxwell c = 1/√(μ₀ε₀) và metric Minkowski ds² = -c²dt² + dx² + dy² + dz². Đối với bản thân một hạt photon (v = c → γ = ∞), khoảng không-thời gian riêng ds = 0: trong hệ quy chiếu giới hạn của photon, không có thời gian riêng nào trôi qua từ lúc nó phát ra ở một thiên hà cách 13 tỷ năm ánh sáng tới lúc chạm võng mạc bạn!",
        en: "Fundamentally, c is not merely a property of light—it is the universal Speed of Causality woven into Minkowski spacetime (ds² = -c²dt² + dx² + dy² + dz²) and Maxwell's vacuum constants c = 1/√(μ₀ε₀). Along any photon's null worldline, proper spacetime interval ds = 0: no proper time elapses for a photon between leaving a quasar 13 billion years ago and striking your retina!"
      }
    },
    {
      id: "c-adv-blackholes",
      level: "advanced",
      topic: "universe",
      icon: "🌀",
      title: {
        vi: "Thuyết Tương Đối Rộng, Hố Đen Schwarzschild / Kerr & Thấu Kính Hấp Dẫn",
        en: "General Relativity, Schwarzschild & Kerr Black Holes, and Hawking Radiation"
      },
      summary: {
        vi: "Trong Thuyết tương đối rộng (1915), hấp dẫn không phải lực kéo từ xa tức thời mà là SỰ CONG CỦA KHÔNG-THỜI GIAN do mật độ năng lượng-xung lượng gây ra. Khi khối lượng nén vào trong bán kính Schwarzschild (r_s), độ cong lớn đến mức mọi nón ánh sáng tương lai đều hướng vào tâm.",
        en: "In General Relativity (1915), gravity is the geometric curvature of 4D spacetime induced by energy-momentum. Compressing mass inside its Schwarzschild radius (r_s) forms an Event Horizon inside which all future-directed light cones tilt inexorably inward."
      },
      formula: "G_μν + Λg_μν = (8πG / c⁴) T_μν  |  r_s = 2GM / c²  |  T_Hawking = ħc³ / (8πGMk_B)",
      keyPoints: {
        vi: [
          "Bán kính Schwarzschild (hố đen không quay): Mặt Trời nếu nén thành hố đen sẽ có r_s ≈ 2,95 km; Trái Đất nếu nén thành hố đen có r_s ≈ 8,87 milimét (bằng viên bi ve!).",
          "Cấu trúc vùng quanh hố đen: Mặt cầu Photon (Photon Sphere tại 1,5 r_s cho hố đen tĩnh, nơi ánh sáng có thể bay quỹ đạo tròn!) và Quỹ đạo Tròn Bền Trong Cùng (ISCO: 3 r_s cho hố đen tĩnh, giảm tới 0,5 r_s cho hố đen quay cực đại Kerr a* → 1). Bóng tối hố đen trên ảnh EHT có bán kính biểu kiến ~2,6 r_s do thấu kính hấp dẫn phóng đại!",
          "Giãn thời gian hấp dẫn & Bức xạ Hawking: Càng gần chân trời sự kiện, thời gian trôi càng chậm so với người ở xa: Δτ = Δt √(1 − r_s/r). Stephen Hawking (1974) chứng minh hiệu ứng lượng tử gần chân trời sự kiện làm hố đen phát bức xạ nhiệt cực yếu và bốc hơi chậm qua hàng 10⁶⁷–10¹⁰⁰ năm."
        ],
        en: [
          "Schwarzschild Radius (r_s = 2GM/c²): Compressing our Sun into a black hole yields r_s ≈ 2.95 km; compressing Earth yields r_s ≈ 8.87 mm (the size of a marble!).",
          "Relativistic Geometry: Unstable circular photon orbits sit at the Photon Sphere (r_ph = 1.5 r_s for non-spinning), while the Innermost Stable Circular Orbit (ISCO) lies at 3 r_s (shrinking toward 0.5 r_s for a maximally spinning Kerr black hole, a* → 1). Strong lensing magnifies the observed black hole 'shadow' to ~2.6 r_s!",
          "Gravitational Time Dilation & Hawking Radiation: Clocks near r_s slow by √(1 − r_s/r). Quantum vacuum fluctuations across the horizon emit blackbody Hawking radiation (T_H ∝ 1/M), causing stellar/supermassive black holes to evaporate over 10⁶⁷–10¹⁰⁰ years."
        ]
      },
      deepDive: {
        vi: "Khi hố đen quay nhanh (metric Kerr, như M87* hay Gargantua), nó kéo xoắn chính không-thời gian xung quanh theo chiều quay — hiệu ứng Kéo Hệ Quy Chiếu (Frame-Dragging / Lense-Thirring) trong vùng Ergosphere. Trong vùng Ergosphere nằm bên ngoài chân trời sự kiện, không vật thể nào (kể cả ánh sáng) có thể đứng yên so với các sao ở xa, và có thể trích xuất năng lượng quay của hố đen qua cơ chế Penrose hoặc Blandford-Znajek (tạo ra các tia phản lực plasma dài hàng nghìn năm ánh sáng!).",
        en: "A spinning Kerr black hole drags spacetime itself into rotation (Lense-Thirring Frame-Dragging) within an oblate outer region called the Ergosphere. Inside the ergosphere, nothing can remain stationary relative to distant stars, allowing magnetic fields to tap the black hole's rotational energy via the Blandford-Znajek process—launching relativistic plasma jets spanning thousands of light-years!"
      }
    },
    {
      id: "c-adv-hubble",
      level: "advanced",
      topic: "lightyear",
      icon: "📡",
      title: {
        vi: "Định Luật Hubble-Lemaître, Dịch Chuyển Đỏ Vũ Trụ & Vì Sao Thiên Hà Lùi Xa Nhanh Hơn c?",
        en: "Hubble-Lemaître Law, Cosmological Redshift & Superluminal Recession Explained"
      },
      summary: {
        vi: "Không gian giữa các cụm thiên hà giãn nở theo Định luật Hubble-Lemaître v = H₀ · d. Ở khoảng cách lớn hơn Bán kính Hubble (~14,4 tỷ năm ánh sáng), tốc độ lùi xa biểu kiến vượt quá tốc độ ánh sáng c — hoàn toàn KHÔNG vi phạm thuyết tương đối của Einstein!",
        en: "Intergalactic space expands according to v = H₀ · d. Beyond the Hubble Sphere (~14.4 billion light-years), galaxies recede faster than c—which does NOT violate Einstein's Special Relativity!"
      },
      formula: "v_rec = H₀ · d  |  1 + z = λ_obs / λ_emit = a(t₀) / a(t_emit)  |  D_Hubble = c / H₀ ≈ 14.4 Gly",
      keyPoints: {
        vi: [
          "Tại sao lùi xa > c không vi phạm Thuyết tương đối hẹp? Vì Thuyết tương đối hẹp cấm vật thể chuyển động XUYÊN QUA không gian cục bộ nhanh hơn c; còn giãn nở vũ trụ theo Thuyết tương đối rộng là bản thân metric không gian (hệ số tỷ lệ a(t) trong metric FLRW) căng giãn giữa hai thiên hà đang đứng yên trong hệ tọa độ đồng chuyển động!",
          "Dịch chuyển đỏ vũ trụ học (Cosmological Redshift z): Khác với hiệu ứng Doppler thông thường, bước sóng photon bị kéo dài tỷ lệ thuận trực tiếp với độ giãn của vũ trụ kể từ lúc phát sáng: 1 + z = a₀ / a(t).",
          "4 loại khoảng cách trong Vũ trụ học nâng cao: ở z lớn, không còn một con số 'khoảng cách' duy nhất mà tách thành: (1) Khoảng cách thời gian ánh sáng bay (Light-travel distance, tối đa 13,8 Gly), (2) Khoảng cách đồng chuyển động hiện tại (Comoving distance, lên tới 46,5 Gly), (3) Khoảng cách độ sáng D_L = (1+z)D_c, và (4) Khoảng cách đường kính góc D_A = D_c/(1+z)."
        ],
        en: [
          "Why v_rec > c doesn't break Relativity: Special Relativity forbids motion THROUGH local space faster than c; cosmic expansion in General Relativity (the FLRW metric scale factor a(t)) stretches the metric fabric BETWEEN comoving galaxies whose local peculiar velocities remain << c!",
          "Cosmological Redshift (1 + z = a₀/a_emit): As space expands by factor (1 + z), in-flight photon wavelengths stretch by the exact same factor. At z = 14 (JWST record galaxies), space has stretched 15× since emission!",
          "Four Distinct Distances in Relativistic Cosmology: At high redshift, astronomers distinguish Light-Travel Distance (up to 13.8 Gly), Proper/Comoving Distance today (up to 46.5 Gly), Luminosity Distance D_L = (1+z)D_M, and Angular-Diameter Distance D_A = D_M/(1+z)."
        ]
      },
      deepDive: {
        vi: "Một hệ quả đáng kinh ngạc của Năng lượng tối (Λ > 0): Vũ trụ chúng ta tồn tại một 'Chân trời Sự kiện Vũ trụ' (Cosmic Event Horizon) ở khoảng cách hiện tại ~16,5 tỷ năm ánh sáng. Bất kỳ photon nào phát ra NGÀY HÔM NAY từ các thiên hà nằm xa hơn 16,5 tỷ năm ánh sáng sẽ KHÔNG BAO GIỜ chạm tới được Trái Đất dù chờ vô hạn thời gian, vì không gian phía trước tia sáng giãn nở nhanh hơn tốc độ tiến tới của nó!",
        en: "A profound consequence of Dark Energy (Λ > 0): our universe possesses a Cosmic Event Horizon currently ~16.5 billion light-years away. Any light emitted TODAY by a galaxy beyond ~16.5 billion light-years will NEVER reach Earth even given infinite future time, because accelerated expansion adds new space faster than the photon can cross it!"
      }
    },
    {
      id: "c-adv-planetaryphysics",
      level: "advanced",
      topic: "planets",
      icon: "🧲",
      title: {
        vi: "Vật Lý Nội Tại Hành Tinh: Hydro Kim Loại, Dynamo Từ Quyển & Giới Hạn Roche",
        en: "Advanced Planetary Physics: Metallic Hydrogen, MHD Dynamos & The Roche Limit"
      },
      summary: {
        vi: "Đi sâu vào bên trong các hành tinh là thế giới vật lý áp suất cực đoan: từ lõi sắt lỏng sinh từ trường bảo vệ sự sống Trái Đất, đại dương Hydro kim loại lỏng dẫn điện trong Sao Mộc, đến lực thủy triều xé vỡ mặt trăng thành vành đai Sao Thổ tại Giới hạn Roche.",
        en: "Beneath planetary clouds lie extreme high-pressure physics regimes: convecting liquid-iron geodynamos shielding habitable atmospheres, liquid metallic hydrogen oceans inside Jupiter, and tidal disruption sculpting Saturn's rings inside the Roche Limit."
      },
      formula: "d_Roche ≈ 2.44 · R_M · (ρ_M / ρ_m)^(1/3)  |  dP / dr = − G·M(r)·ρ(r) / r²",
      keyPoints: {
        vi: [
          "Cân bằng Thủy tĩnh & Phân tầng (Differentiation): Phương trình dP/dr = -ρg quyết định áp suất tâm Trái Đất đạt ~360 GPa (~3,6 triệu atm) và tâm Sao Mộc đạt ~4.000–7.000 GPa.",
          "Hydro Kim Loại Lỏng & Từ quyển: Ở áp suất > 200 GPa bên trong Sao Mộc và Sao Thổ, electron bị ép bật khỏi phân tử H₂ biến Hydro thành kim loại lỏng dẫn điện. Chuyển động đối lưu + tự quay nhanh (9h55p của Sao Mộc) tạo hiệu ứng Dynamo từ thủy động lực học sinh từ trường mạnh gấp 20.000 lần từ trường Trái Đất!",
          "Giới hạn Roche (Roche Limit): Khoảng cách tối thiểu mà một vệ tinh tự giữ bằng trọng lực có thể tiến gần hành tinh mẹ trước khi lực thủy triều chênh lệch xé toạc nó thành hệ thống vành đai (như vành đai băng rực rỡ của Sao Thổ!)."
        ],
        en: [
          "Hydrostatic Equilibrium (dP/dr = -ρg): Drives planetary core pressures to ~360 GPa inside Earth and >4,000 GPa inside Jupiter, causing heavy iron/silicates to sink during molten planetary differentiation.",
          "Liquid Metallic Hydrogen & MHD Dynamos: Above ~200 GPa inside Jupiter and Saturn, hydrogen undergoes a phase transition into an electrically conducting liquid metal. Rapid rotation (Jupiter's 9h 55m day) drives a magnetohydrodynamic dynamo generating a magnetic moment ~20,000× Earth's!",
          "The Roche Limit: Inside d_Roche ≈ 2.44 R_M (ρ_M/ρ_m)^(1/3), differential gravitational tidal forces exceed a moon's self-gravity, shredding icy moons or comets into glorious ring systems like Saturn's!"
        ]
      },
      deepDive: {
        vi: "So sánh khí hậu 3 hành tinh đá láng giềng cho thấy vai trò sống còn của từ quyển và chu trình cacbon: Sao Hỏa nhỏ nên lõi nguội sớm, mất từ trường toàn cầu ~4 tỷ năm trước khiến gió Mặt Trời tước đi phần lớn khí quyển (áp suất nay chỉ bằng 0,6% Trái Đất); trong khi Sao Kim rơi vào Hiệu ứng Nhà kính Mất kiểm soát (Runaway Greenhouse) với khí quyển 96,5% CO₂ dày đặc 92 bar, nung bề mặt lên 464°C — nóng hơn cả Sao Thủy dù ở xa Mặt Trời gấp đôi!",
        en: "Comparing our rocky neighbors highlights magnetospheric & radiative physics: Mars's smaller core cooled early, shutting down its global dynamo ~4 Gyr ago and letting solar wind strip its atmosphere to 0.006 bar; meanwhile Venus suffered a Runaway Greenhouse feedback, locking 92 bars of 96.5% CO₂ atmosphere that bakes its surface at 464°C (737 K)—hotter than Mercury despite receiving 4× less solar flux!"
      }
    },
    {
      id: "c-adv-vlbi",
      level: "advanced",
      topic: "imaging",
      icon: "📡",
      title: {
        vi: "Giao Thoa Kế VLBI Cỡ Trái Đất (EHT) & Thiên Văn Học Sóng Hấp Dẫn (LIGO)",
        en: "Earth-Sized VLBI Interferometry (EHT) & Gravitational-Wave Astronomy"
      },
      summary: {
        vi: "Làm thế nào nhân loại chụp được ảnh THẬT của bóng hố đen M87* cách 55 triệu năm ánh sáng khi kích thước góc của nó trên bầu trời chỉ bằng 42 micro-giây cung (nhỏ như nhìn một quả cam đặt trên Mặt Trăng từ Trái Đất)? Câu trả lời là biến toàn bộ Trái Đất thành một chiếc kính vô tuyến ảo bằng kỹ thuật VLBI!",
        en: "How did humanity capture a REAL photograph of the M87* black hole 55 million light-years away, subtending just 42 micro-arcseconds (equivalent to resolving an orange sitting on the Moon from Earth)? By linking radio dishes across continents into an Earth-diameter virtual telescope via VLBI!"
      },
      formula: {
        vi: "Giới hạn nhiễu xạ góc: θ ≈ λ / D  (λ = 1.3 mm, D ≈ 10,700 km → θ ≈ 20 μas)",
        en: "Angular diffraction limit: θ ≈ λ / D  (λ = 1.3 mm, D ≈ 10,700 km → θ ≈ 20 μas)"
      },
      keyPoints: {
        vi: [
          "Giới hạn nhiễu xạ quang học θ ≈ 1,22 λ / D: Để chụp chi tiết 42 μas bằng ánh sáng nhìn thấy cũng cần gương rộng hàng trăm mét; ở sóng vô tuyến λ = 1,3 mm, cần chảo ăng-ten rộng cỡ... đường kính Trái Đất (~10.700 km)!",
          "Giao thoa kế Đường cơ sở Rất dài (VLBI — Event Horizon Telescope): Đồng bộ tín hiệu từ 8–11 đài vô tuyến từ Nam Cực, Chile (ALMA), Hawaii tới châu Âu bằng đồng hồ nguyên tử Maser Hydro (sai số 1 giây sau 100 triệu năm), ghi hàng Petabyte dữ liệu lên ổ cứng rồi bay về siêu máy tính tổng hợp biến đổi Fourier!",
          "Đa thông tin (Multi-Messenger Astronomy): Ngoài photon điện từ, đài LIGO/Virgo/KAGRA đo trực tiếp gợn sóng biến dạng không-thời gian (Sóng hấp dẫn, độ biến dạng h = ΔL/L ~ 10⁻²¹, nhỏ hơn 1/1.000 kích thước proton!) từ các vụ sáp nhập hố đen và sao neutron."
        ],
        en: [
          "Diffraction Limit (θ ≈ λ / D): Resolving 42 micro-arcseconds at millimeter radio wavelengths (λ = 1.3 mm) demands an effective aperture D ≈ 10,700 km—literally the diameter of planet Earth!",
          "Very-Long-Baseline Interferometry (VLBI): EHT synchronizes radio arrays from Antarctica and Chile (ALMA) to Hawaii and Spain with Hydrogen Maser atomic clocks, recording petabytes of raw electric-field wavefronts to reconstruct aperture-synthesis images via Fourier inversion.",
          "Multi-Messenger Astronomy: Beyond electromagnetic photons, laser interferometers (LIGO/Virgo/KAGRA) directly measure spacetime ripples—Gravitational Waves with fractional strain h = ΔL/L ~ 10⁻²¹ (1/1000th the width of a proton!)—from colliding black holes and neutron stars."
        ]
      },
      deepDive: {
        vi: "Hiểu rõ công thức θ ≈ λ / D cũng giúp bạn hiểu ngay tại sao bức ảnh THẬT của hố đen M87* và Sgr A* là một vòng sáng cam mờ ảo chứ không sắc lẹm từng sợi plasma như ảnh mô phỏng phim Interstellar: λ/D của Trái Đất đạt cực hạn vật lý ~20 micro-giây cung! Để thấy rõ các vòng phụ photon bậc cao (n = 1, 2...), nhân loại tương lai sẽ cần phóng ăng-ten VLBI lên quỹ đạo không gian để mở rộng đường cơ sở D vượt khỏi kích thước Trái Đất.",
        en: "Understanding θ ≈ λ / D immediately explains why real EHT black hole images appear as soft glowing rings rather than razor-thin cinema filaments: 20 micro-arcseconds is the hard physical diffraction limit of an Earth-sized baseline at 1.3 mm! Resolving higher-order lensed photon sub-rings will require launching Space-VLBI radio dishes into orbit beyond Earth to expand baseline D."
      }
    },
    {
      id: "c-adv-grmhd",
      level: "advanced",
      topic: "imaging",
      icon: "🖥️",
      title: {
        vi: "Bên Trong Ảnh Mô Phỏng Siêu Máy Tính: Dò Tia Tương Đối Rộng (GRMHD) & N-Body Vũ Trụ",
        en: "Inside Supercomputer Space Simulations: GRMHD Ray-Tracing & N-Body Cosmology"
      },
      summary: {
        vi: "Hình ảnh mô phỏng khoa học cấp độ nghiên cứu KHÔNG phải tranh vẽ 3D thông thường: siêu máy tính giải đồng thời hệ phương trình Từ thủy động lực học Tương đối rộng (GRMHD) hoặc tích phân lực hấp dẫn của hàng trăm tỷ hạt vật chất tối qua 13,8 tỷ năm tiến hóa!",
        en: "Research-grade astrophysical simulations are NOT artistic 3D CGI: supercomputers numerically integrate coupled General Relativistic Magnetohydrodynamics (GRMHD) equations or evolve hundreds of billions of dark-matter particles across 13.8 billion years of cosmic time!"
      },
      formula: {
        vi: "Phương trình đường trắc địa ánh sáng cong: d²x^μ / dλ² + Γ^μ_αβ (dx^α/dλ)(dx^β/dλ) = 0",
        en: "Null geodesic equation in curved spacetime: d²x^μ / dλ² + Γ^μ_αβ (dx^α/dλ)(dx^β/dλ) = 0"
      },
      keyPoints: {
        vi: [
          "Dò tia đường cong không-thời gian (Geodesic Ray-Tracing): Trong đồ họa thường, tia sáng đi thẳng; trong mô phỏng hố đen GRMHD, mỗi pixel trên màn hình được bắn ngược theo phương trình trắc địa vi phân qua metric Kerr cong, khiến mặt SAU của đĩa bồi tụ bị bẻ cong vòng lên phía TRÊN và vòng xuống phía DƯỚI bóng hố đen!",
          "Tăng sáng Doppler Tương đối tính (Relativistic Beaming): Phần đĩa plasma quay lao VỀ PHÍA người quan sát với tốc độ ~0,5c phát sáng rực rỡ gấp nhiều lần phần đĩa quay lùi ra xa — tạo nên độ bất đối xứng sáng-tối đặc trưng trên cả ảnh mô phỏng lẫn ảnh chụp thật EHT!",
          "Mô phỏng N-Body Vũ trụ học (Millennium, IllustrisTNG, FLAMINGO): Chia vũ trụ thành khối lập phương hàng trăm Megaparsec chứa >10¹¹ hạt vật chất tối + thủy động lực khí, tái tạo chính xác sự phân bố Mạng lưới Vũ trụ khớp với khảo sát bầu trời thực tế SDSS/DESI."
        ],
        en: [
          "Curved-Spacetime Geodesic Ray-Tracing: Standard 3D renderers trace straight rays; relativistic ray-tracers integrate null geodesics through curved Kerr metrics—bending light from the FAR side of the accretion disk up over the top and underneath the black hole shadow!",
          "Relativistic Doppler Beaming: Accreting plasma orbiting toward the observer at ~0.3–0.6c undergoes Lorentz intensity boosting (I_obs ∝ δ³⁺^α), making one side of the ring dramatically brighter than the receding side—seen in both GRMHD renders and real EHT observations!",
          "Cosmological Hydrodynamical N-Body Simulations (IllustrisTNG, Millennium, FLAMINGO): Track >10¹¹ dark-matter particles, gas cooling, star formation, and AGN black hole feedback across hundreds of megaparsecs to test ΛCDM against real galaxy surveys."
        ]
      },
      deepDive: {
        vi: "Bạn có thể tự tay kiểm chứng hai hiệu ứng vật lý nâng cao này (Thấu kính hấp dẫn bẻ cong mặt sau đĩa bồi tụ & Tăng sáng bất đối xứng Doppler) ngay tại Phòng Mô Phỏng Hố Đen Kerr tương tác trực tiếp ở mục bên dưới của trang web này!",
        en: "You can test both relativistic phenomena yourself—gravitational lensing of the far accretion disk and asymmetric Lorentz Doppler beaming—live in our interactive Kerr Black Hole Physics Simulator further down this page!"
      }
    }
  ],

  planets: [
    {
      id: "sun",
      group: "other",
      realImg: "images/real/sun-sdo.jpg",
      color: "#ffb703",
      accent: "#fb8500",
      hasRings: false,
      orbitAU: 0,
      periodDays: 25.38,
      radiusKm: 696340,
      massEarth: 332946,
      gravityG: 27.94,
      escapeKmS: 617.7,
      tempC: "5.500°C (bề mặt) / 15.000.000°C (lõi)",
      tempEn: "5,500°C (surface) / 15,000,000°C (core)",
      lightTime: { vi: "0 giây (Nguồn phát sáng)", en: "0 s (Light Source)" },
      moons: 0,
      name: { vi: "Mặt Trời (The Sun)", en: "The Sun (Sol)" },
      typeLabel: { vi: "Sao dãy chính loại G2V", en: "G2V Main-Sequence Star" },
      tagline: {
        vi: "Chiếm 99,86% tổng khối lượng toàn Hệ Mặt Trời — lò nhiệt hạch khổng lồ nuôi dưỡng sự sống.",
        en: "Holds 99.86% of our Solar System's total mass—a giant nuclear fusion furnace sustaining Earth."
      },
      atmosphere: "73.46% H • 24.85% He • 0.77% O • 0.29% C • 0.16% Fe (Plasma)",
      basic: {
        vi: "Mặt Trời là một quả cầu plasma nóng rực có đường kính gấp 109 lần Trái Đất (có thể chứa vừa 1,3 triệu Trái Đất bên trong). Ánh sáng rời bề mặt Mặt Trời mất đúng 8 phút 20 giây để chiếu tới Trái Đất.",
        en: "The Sun is a sphere of ionized plasma 109 times wider than Earth (large enough to fit 1.3 million Earths inside). Sunlight leaving its photosphere takes 8 minutes 20 seconds to reach our planet."
      },
      advanced: {
        vi: "Tại lõi có mật độ 150 g/cm³ và nhiệt độ 1,57 × 10⁷ K, chuỗi phản ứng Proton-Proton (pp-chain) xảy ra nhờ hiệu ứng xuyên hầm lượng tử vượt rào thế tĩnh điện Coulomb, tạo công suất bức xạ L☉ = 3,828 × 10²⁶ Watt. Ảnh thật chụp bởi đài quan sát SDO ở bước sóng tử ngoại cực ngắn (EUV 17,1–30,4 nm) hé lộ các vòng từ trường vành nhật hoa nóng tới 1–3 triệu Kelvin.",
        en: "At core density 150 g/cm³ and T ≈ 1.57 × 10⁷ K, quantum tunneling overcomes Coulomb repulsion to drive the Proton-Proton fusion chain, generating luminosity L☉ = 3.828 × 10²⁶ W. NASA SDO's real Extreme-UV photograph reveals magnetic coronal loops heated to 1–3 million K via Alfven waves and magnetic reconnection."
      },
      layers: [
        { pct: 25, color: "#ffffff", vi: "Lõi nhiệt hạch (0–0.25 R☉, 15 triệu K)", en: "Fusion Core (0–0.25 R☉, 15M K)" },
        { pct: 45, color: "#ffd166", vi: "Vùng Bức xạ (Photon mất ~10⁵ năm thoát ra)", en: "Radiative Zone (~10⁵ yr photon random walk)" },
        { pct: 30, color: "#f77f00", vi: "Vùng Đối lưu & Quang cầu (5.778 K)", en: "Convective Zone & Photosphere (5,778 K)" }
      ]
    },
    {
      id: "mercury",
      group: "rocky",
      realImg: "images/real/planet-mercury.jpg",
      color: "#a8a29e",
      accent: "#78716c",
      hasRings: false,
      orbitAU: 0.387,
      periodDays: 87.97,
      radiusKm: 2439.7,
      massEarth: 0.055,
      gravityG: 0.378,
      escapeKmS: 4.25,
      tempC: "-180°C đến +430°C",
      tempEn: "-180°C to +430°C",
      lightTime: { vi: "3 phút 13 giây", en: "3 min 13 sec" },
      moons: 0,
      name: { vi: "Sao Thủy (Mercury)", en: "Mercury" },
      typeLabel: { vi: "Hành tinh đá trong cùng", en: "Innermost Terrestrial Planet" },
      tagline: {
        vi: "Hành tinh nhỏ nhất, quay quanh Mặt Trời nhanh nhất (47,4 km/s) với biên độ nhiệt ngày-đêm khắc nghiệt nhất.",
        en: "Smallest planet, fastest orbital speed (47.4 km/s), and most extreme day-night temperature swing."
      },
      atmosphere: {
        vi: "Ngoại quyển siêu loãng (Exosphere): 42% O₂ • 29% Na • 22% H₂ • 6% He",
        en: "Ultra-thin Exosphere: 42% O₂ • 29% Na • 22% H₂ • 6% He"
      },
      basic: {
        vi: "Một năm trên Sao Thủy chỉ dài 88 ngày Trái Đất! Vì hầu như không có bầu khí quyển giữ nhiệt, ban ngày bề mặt nóng tới 430°C nhưng ban đêm tụt xuống -180°C.",
        en: "A year on Mercury lasts just 88 Earth days! Lacking a substantial atmosphere to trap heat, daytime temperatures soar to 430°C while night plunges to -180°C."
      },
      advanced: {
        vi: "Sao Thủy bị khóa cộng hưởng quay–quỹ đạo tỷ lệ 3:2 (quay 3 vòng quanh trục trong đúng 2 vòng quanh Mặt Trời) và có lõi sắt khổng lồ chiếm tới ~85% bán kính hành tinh! Đặc biệt, hiện tượng tiến động điểm cận nhật dư 43 giây cung/thế kỷ của Sao Thủy chính là phép thử lịch sử đầu tiên chứng minh Thuyết tương đối rộng của Einstein năm 1915.",
        en: "Mercury is locked in a 3:2 spin-orbit resonance and boasts an enormous iron-rich core spanning ~85% of its radius. Historically, Mercury's anomalous perihelion precession of 43 arcseconds per century served as Albert Einstein's first triumphant observational proof of General Relativity in 1915!"
      },
      layers: [
        { pct: 82, color: "#94a3b8", vi: "Lõi Sắt rắn & lỏng khổng lồ (~82% bán kính)", en: "Enormous Solid/Liquid Iron Core (~82% radius)" },
        { pct: 15, color: "#64748b", vi: "Lớp phủ Silicat mỏng (~400 km)", en: "Thin Silicate Mantle (~400 km)" },
        { pct: 3, color: "#cbd5e1", vi: "Vỏ đá đầy hố va chạm", en: "Cratered Crust" }
      ]
    },
    {
      id: "venus",
      group: "rocky",
      realImg: "images/real/planet-venus.jpg",
      color: "#eab308",
      accent: "#ca8a04",
      hasRings: false,
      orbitAU: 0.723,
      periodDays: 224.7,
      radiusKm: 6051.8,
      massEarth: 0.815,
      gravityG: 0.905,
      escapeKmS: 10.36,
      tempC: "+464°C (nóng nhất Hệ Mặt Trời)",
      tempEn: "+464°C (Hottest in Solar System)",
      lightTime: { vi: "6 phút 01 giây", en: "6 min 01 sec" },
      moons: 0,
      name: { vi: "Sao Kim (Venus)", en: "Venus" },
      typeLabel: { vi: "Hành tinh đá • Nhà kính cực đoan", en: "Terrestrial • Runaway Greenhouse" },
      tagline: {
        vi: "'Người chị em song sinh' về kích thước với Trái Đất nhưng nóng tới 464°C và tự quay ngược chiều!",
        en: "Earth's near-twin in size and mass, yet roasted at 464°C under 92-bar CO₂ clouds and spinning backward!"
      },
      atmosphere: {
        vi: "96.5% CO₂ • 3.5% N₂ • Mây axit sunfuric (H₂SO₄), áp suất 92 atm",
        en: "96.5% CO₂ • 3.5% N₂ • Sulfuric acid (H₂SO₄) clouds, 92-bar pressure"
      },
      basic: {
        vi: "Sao Kim là thiên thể sáng nhất trên bầu trời đêm sau Mặt Trăng (Sao Hôm / Sao Mai). Dù xa Mặt Trời hơn Sao Thủy, Sao Kim lại là hành tinh NÓNG NHẤT Hệ Mặt Trời (464°C, đủ nấu chảy chì) do khí quyển CO₂ siêu đặc giữ chặt nhiệt lượng.",
        en: "Brightest planet in Earth's sky (Evening/Morning Star). Despite orbiting nearly twice as far from the Sun as Mercury, Venus is the HOTTEST planet (464°C—hot enough to melt lead) due to its dense CO₂ greenhouse blanket."
      },
      advanced: {
        vi: "Sao Kim tự quay nghịch hành (Retrograde, độ nghiêng trục 177,4° — Mặt Trời mọc đằng Tây!) cực chậm: 1 ngày tự quay sidereal dài 243 ngày Trái Đất, dài hơn cả 1 năm của nó (224,7 ngày)! Áp suất bề mặt đạt 9,2 MPa (tương đương độ sâu 900 mét dưới đáy đại dương Trái Đất), nơi CO₂ tồn tại ở trạng thái chất lưu siêu tới hạn (Supercritical Fluid).",
        en: "Venus exhibits retrograde rotation (axial tilt 177.4°—the Sun rises in the west!) with a 243-Earth-day sidereal rotation longer than its 224.7-day orbital year. At surface pressure 9.2 MPa (equivalent to 900 m underwater on Earth), lower-atmosphere CO₂ behaves as a scorching supercritical fluid."
      },
      layers: [
        { pct: 52, color: "#f59e0b", vi: "Lõi Sắt-Niken (không sinh từ trường toàn cầu)", en: "Iron-Nickel Core (no active global dynamo)" },
        { pct: 44, color: "#d97706", vi: "Lớp phủ đá Silicat nóng", en: "Rocky Silicate Mantle" },
        { pct: 4, color: "#fde047", vi: "Vỏ Bazan núi lửa & Khí quyển 92 bar", en: "Volcanic Basalt Crust & 92-bar Envelope" }
      ]
    },
    {
      id: "earth",
      group: "rocky",
      realImg: "images/real/planet-earth.jpg",
      color: "#38bdf8",
      accent: "#0284c7",
      hasRings: false,
      orbitAU: 1.000,
      periodDays: 365.256,
      radiusKm: 6371.0,
      massEarth: 1.000,
      gravityG: 1.000,
      escapeKmS: 11.186,
      tempC: "+15°C (trung bình)",
      tempEn: "+15°C (global mean)",
      lightTime: { vi: "8 phút 20 giây (499s)", en: "8 min 20 sec (499s)" },
      moons: 1,
      name: { vi: "Trái Đất (Earth)", en: "Earth (Terra)" },
      typeLabel: { vi: "Hành tinh đá • Thế giới Đại dương Sự sống", en: "Terrestrial • Habitable Ocean World" },
      tagline: {
        vi: "Viên ngọc xanh duy nhất đã biết có kiến tạo mảng hoạt động, đại dương nước lỏng bề mặt và sinh quyển.",
        en: "The iconic Blue Marble—the only known world with active plate tectonics, surface liquid oceans, and life."
      },
      atmosphere: {
        vi: "78.08% N₂ • 20.95% O₂ • 0.93% Ar • 0.042% CO₂ • Hơi nước H₂O",
        en: "78.08% N₂ • 20.95% O₂ • 0.93% Ar • 0.042% CO₂ • Variable H₂O vapor"
      },
      basic: {
        vi: "71% bề mặt Trái Đất phủ nước lỏng, nằm ở khoảng cách vàng 1 AU (149,6 triệu km) tới Mặt Trời. Trục nghiêng 23,44° tạo ra 4 mùa rõ rệt, và Mặt Trăng lớn giúp ổn định độ nghiêng trục này.",
        en: "71% covered by liquid water at the Goldilocks distance of 1 AU (149.6M km). Earth's 23.44° axial tilt creates the seasons, stabilized over eons by our unusually large Moon."
      },
      advanced: {
        vi: "Trái Đất là hành tinh đá có khối lượng riêng trung bình cao nhất Hệ Mặt Trời (5,514 g/cm³). Chuyển động đối lưu Coriolis trong Lõi Ngoài Sắt-Niken lỏng sinh ra Geodynamo từ quyển kéo dài hàng chục nghìn km, làm chệch hướng các hạt proton gió Mặt Trời vào vành đai bức xạ Van Allen và tạo cực quang Aurora ở hai cực.",
        en: "Earth has the highest bulk density of any planet in the Solar System (5.514 g/cm³). Coriolis-driven convection in its liquid iron-nickel outer core powers a robust geodynamo magnetosphere, deflecting energetic solar-wind plasma into the Van Allen belts and polar aurorae."
      },
      layers: [
        { pct: 19, color: "#fef08a", vi: "Lõi Trong Sắt rắn (~5.400°C, 360 GPa)", en: "Solid Iron Inner Core (~5,400°C, 360 GPa)" },
        { pct: 35, color: "#f97316", vi: "Lõi Ngoài Sắt lỏng (Nguồn sinh Từ trường)", en: "Liquid Iron Outer Core (Geodynamo)" },
        { pct: 44, color: "#b45309", vi: "Lớp phủ Silicat đối lưu kiến tạo mảng", en: "Convecting Silicate Mantle" },
        { pct: 2, color: "#38bdf8", vi: "Vỏ lục địa/đại dương & Thủy quyển", en: "Tectonic Crust & Hydrosphere" }
      ]
    },
    {
      id: "mars",
      group: "rocky",
      realImg: "images/real/planet-mars.jpg",
      color: "#ef4444",
      accent: "#dc2626",
      hasRings: false,
      orbitAU: 1.524,
      periodDays: 686.98,
      radiusKm: 3389.5,
      massEarth: 0.107,
      gravityG: 0.379,
      escapeKmS: 5.03,
      tempC: "-63°C (trung bình)",
      tempEn: "-63°C (mean)",
      lightTime: { vi: "12 phút 42 giây (từ Mặt Trời)", en: "12 min 42 sec (from Sun)" },
      moons: 2,
      name: { vi: "Sao Hỏa (Mars)", en: "Mars" },
      typeLabel: { vi: "Hành tinh đá • Hành tinh Đỏ", en: "Terrestrial • The Red Planet" },
      tagline: {
        vi: "Sở hữu ngọn núi lửa cao nhất Hệ Mặt Trời (Olympus Mons, 21,9 km) và dấu tích sông hồ cổ đại.",
        en: "Home to the Solar System's tallest volcano (Olympus Mons, 21.9 km) and ancient dried river deltas."
      },
      atmosphere: {
        vi: "95.3% CO₂ • 2.6% N₂ • 1.9% Ar (Áp suất mỏng ~0.006 atm)",
        en: "95.3% CO₂ • 2.6% N₂ • 1.9% Ar (Thin ~0.006 bar surface pressure)"
      },
      basic: {
        vi: "Màu đỏ gỉ sắt đặc trưng của Sao Hỏa đến từ bụi Oxit Sắt (Fe₂O₃) phủ khắp bề mặt. Một ngày trên Sao Hỏa (gọi là 1 Sol) dài 24 giờ 39 phút — gần bằng hệt ngày Trái Đất! Trọng lực chỉ bằng 38% Trái Đất.",
        en: "Mars gets its rusty crimson hue from iron oxide (Fe₂O₃) dust. A Martian day ('Sol') lasts 24 hours 39 minutes—remarkably close to Earth's—while surface gravity is 38% of Earth's."
      },
      advanced: {
        vi: "Khoảng cách Trái Đất – Sao Hỏa biến thiên mạnh từ 54,6 triệu km (xung đối cận điểm, độ trễ sóng vô tuyến 3 phút 2 giây một chiều) tới 401 triệu km (giao hội bên kia Mặt Trời, độ trễ 22 phút 17 giây). Chính độ trễ tốc độ ánh sáng này buộc các robot tự hành như Perseverance và trực thăng Ingenuity phải hạ cánh và bay hoàn toàn tự động bằng AI mà không thể điều khiển tay cầm thời gian thực từ Trái Đất!",
        en: "Earth–Mars distance swings from 54.6M km (one-way light delay: 3m 02s) to 401M km (22m 17s). Because radio commands cannot exceed c, rovers like Perseverance and the Ingenuity helicopter must execute landings and flights autonomously without real-time joystick control from Earth!"
      },
      layers: [
        { pct: 54, color: "#fb923c", vi: "Lõi Sắt-Niken-Lưu huỳnh lỏng (Đo bởi tàu InSight)", en: "Liquid Fe-Ni-S Core (Measured by InSight seismometer)" },
        { pct: 44, color: "#c2410c", vi: "Lớp phủ Silicat tĩnh (không có kiến tạo mảng)", en: "Stagnant-Lid Silicate Mantle" },
        { pct: 2, color: "#ef4444", vi: "Vỏ Bazan giàu Oxit Sắt & Chỏm băng cực", en: "Iron-Oxide Basalt Crust & Polar Ice Caps" }
      ]
    },
    {
      id: "jupiter",
      group: "giant",
      realImg: "images/real/planet-jupiter.jpg",
      color: "#f59e0b",
      accent: "#d97706",
      hasRings: false,
      orbitAU: 5.204,
      periodDays: 4332.59,
      radiusKm: 69911,
      massEarth: 317.8,
      gravityG: 2.528,
      escapeKmS: 59.5,
      tempC: "-110°C (tầng mây trên)",
      tempEn: "-110°C (cloud tops)",
      lightTime: { vi: "43 phút 19 giây", en: "43 min 19 sec" },
      moons: 95,
      name: { vi: "Sao Mộc (Jupiter)", en: "Jupiter" },
      typeLabel: { vi: "Hành tinh Khí khổng lồ lớn nhất", en: "Largest Gas Giant Planet" },
      tagline: {
        vi: "Nặng gấp 2,5 lần tất cả các hành tinh còn lại cộng lại, nổi tiếng với cơn bão Vết Đỏ Lớn tồn tại hàng thế kỷ.",
        en: "2.5× more massive than all other planets combined, crowned by the centuries-old Great Red Spot storm."
      },
      atmosphere: {
        vi: "89.8% H₂ • 10.2% He • Vết NH₃, CH₄, PH₃ tạo các dải mây màu",
        en: "89.8% H₂ • 10.2% He • Trace NH₃, CH₄, PH₃ cloud decks"
      },
      basic: {
        vi: "Sao Mộc có bán kính gấp 11 lần Trái Đất và 95 mặt trăng đã xác nhận (trong đó Europa có đại dương nước ngầm dưới lớp vỏ băng, Ganymede còn lớn hơn cả hành tinh Sao Thủy!). Dù khổng lồ, Sao Mộc tự quay nhanh nhất Hệ Mặt Trời: 1 ngày chỉ dài 9 giờ 55 phút.",
        en: "11 times wider than Earth with 95 confirmed moons—including icy ocean world Europa and Ganymede (larger than planet Mercury!). Despite its bulk, Jupiter spins fastest of any planet: one day lasts just 9 hours 55 minutes."
      },
      advanced: {
        vi: "Năm 1676, nhà thiên văn Ole Rømer đã thực hiện phép đo định lượng ĐẦU TIÊN trong lịch sử nhân loại chứng minh ánh sáng có tốc độ hữu hạn bằng cách quan sát mặt trăng Io bị Sao Mộc che khuất: khi Trái Đất ở xa Sao Mộc, thời điểm che khuất trễ ~16,6 phút so với khi ở gần (tương ứng ánh sáng băng qua đường kính quỹ đạo 2 AU của Trái Đất)! Bên trong Sao Mộc, tàu Juno phát hiện một 'Lõi Pha Loãng' (Fuzzy/Dilute Core) chuyển tiếp vào lớp Hydro kim loại lỏng khổng lồ.",
        en: "In 1676, Ole Rømer made history's FIRST quantitative measurement proving light speed is finite by timing eclipses of Jupiter's moon Io—arriving ~16.6 minutes late when Earth was on the far side of its 2-AU orbit! Deep inside, NASA's Juno probe revealed a 'dilute/fuzzy core' blending into a vast conducting ocean of liquid metallic hydrogen."
      },
      layers: [
        { pct: 20, color: "#fde68a", vi: "Lõi Pha Loãng (Đá/Băng hòa trộn Hydro áp suất cao)", en: "Dilute 'Fuzzy' Heavy-Element Core (Juno discovery)" },
        { pct: 58, color: "#38bdf8", vi: "Đại dương Hydro Kim Loại Lỏng (>200 GPa)", en: "Liquid Metallic Hydrogen Mantle (>200 GPa)" },
        { pct: 22, color: "#f59e0b", vi: "Khí quyển Hydro phân tử & Dải bão Amoniac", en: "Molecular H₂ Envelope & Ammonia Cloud Bands" }
      ]
    },
    {
      id: "saturn",
      group: "giant",
      realImg: "images/real/planet-saturn.jpg",
      color: "#fcd34d",
      accent: "#eab308",
      hasRings: true,
      orbitAU: 9.582,
      periodDays: 10759.22,
      radiusKm: 58232,
      massEarth: 95.16,
      gravityG: 1.065,
      escapeKmS: 35.5,
      tempC: "-140°C (tầng mây)",
      tempEn: "-140°C (cloud tops)",
      lightTime: { vi: "1 giờ 19 phút 42 giây", en: "1 hr 19 min 42 sec" },
      moons: 146,
      name: { vi: "Sao Thổ (Saturn)", en: "Saturn" },
      typeLabel: { vi: "Hành tinh Khí khổng lồ • Chúa tể Vành đai", en: "Gas Giant • Jewel of the Solar System" },
      tagline: {
        vi: "Hệ thống vành đai băng rộng 282.000 km nhưng dày trung bình chỉ vài chục mét, cùng 146 mặt trăng kỷ lục!",
        en: "Iconic icy ring system spanning 282,000 km wide yet often only 10–30 meters thick, plus a record 146 moons!"
      },
      atmosphere: "96.3% H₂ • 3.25% He • 0.45% CH₄, NH₃",
      basic: {
        vi: "Sao Thổ là hành tinh duy nhất trong Hệ Mặt Trời có khối lượng riêng trung bình (0,687 g/cm³) NHẸ HƠN NƯỚC! Mặt trăng Titan của nó có khí quyển dày đặc và sông hồ Mêtan lỏng; còn mặt trăng Enceladus phun các mạch nước ngầm ra không gian.",
        en: "Saturn is the only planet with a mean density (0.687 g/cm³) LESS THAN WATER! Its moon Titan hosts a thick nitrogen atmosphere and liquid methane lakes, while Enceladus erupts subsurface water-ice geysers."
      },
      advanced: {
        vi: "Vành đai Sao Thổ cấu tạo từ 99,9% băng nước tinh khiết (kích thước từ hạt bụi tới tảng băng vài mét) nằm bên trong Giới hạn Roche, được điêu khắc thành các khe hở (như Khe Cassini rộng 4.800 km) nhờ Cộng hưởng Quỹ đạo Lindblad với các mặt trăng như Mimas. Ở cực Bắc Sao Thổ tồn tại một dòng tia khí quyển hình Lục Giác đều (Saturn's Hexagon) rộng 30.000 km do bất ổn định sóng Rossby.",
        en: "Saturn's rings are 99.9% pure water-ice particles orbiting inside Saturn's Roche Limit, sculpted into sharp gaps (like the 4,800-km Cassini Division) by Lindblad orbital resonances with moons like Mimas. Saturn's north pole hosts a persistent 30,000-km hexagonal jet stream driven by Rossby wave instabilities."
      },
      layers: [
        { pct: 22, color: "#fef3c7", vi: "Lõi Đá & Băng nặng (~15–20 khối lượng Trái Đất)", en: "Dense Rock/Ice Core (~15–20 Earth masses)" },
        { pct: 38, color: "#60a5fa", vi: "Lớp Hydro Kim Loại Lỏng & Mưa Heli", en: "Liquid Metallic Hydrogen & Helium Rain Zone" },
        { pct: 40, color: "#fcd34d", vi: "Lớp vỏ Hydro phân tử dày", en: "Deep Molecular Hydrogen Envelope" }
      ]
    },
    {
      id: "uranus",
      group: "giant",
      realImg: "images/real/planet-uranus.jpg",
      color: "#67e8f9",
      accent: "#06b6d4",
      hasRings: true,
      orbitAU: 19.191,
      periodDays: 30688.5,
      radiusKm: 25362,
      massEarth: 14.54,
      gravityG: 0.886,
      escapeKmS: 21.3,
      tempC: "-195°C (lạnh nhất: -224°C)",
      tempEn: "-195°C (record low: -224°C)",
      lightTime: { vi: "2 giờ 39 phút 36 giây", en: "2 hr 39 min 36 sec" },
      moons: 28,
      name: { vi: "Sao Thiên Vương (Uranus)", en: "Uranus" },
      typeLabel: { vi: "Hành tinh Băng khổng lồ nghiêng 98°", en: "Sideways-Tilted Ice Giant" },
      tagline: {
        vi: "Hành tinh 'nằm lăn' trên quỹ đạo với trục nghiêng 97,77° và giữ kỷ lục khí quyển lạnh nhất (-224°C).",
        en: "Rolls sideways along its orbit with an extreme 97.77° axial tilt and holds the planetary cold record (-224°C)."
      },
      atmosphere: {
        vi: "82.5% H₂ • 15.2% He • 2.3% CH₄ (Mêtan hấp thụ ánh sáng đỏ tạo sắc xanh ngọc)",
        en: "82.5% H₂ • 15.2% He • 2.3% CH₄ (Methane red-absorption produces cyan hue)"
      },
      basic: {
        vi: "Do bị một tiền hành tinh cỡ Trái Đất đâm lệch trục từ thuở sơ khai, Sao Thiên Vương quay nằm ngang khiến mỗi cực có 42 năm liên tục ban ngày mùa hè và 42 năm liên tục bóng tối mùa đông! Có 13 vành đai mảnh tối và 28 mặt trăng đặt tên theo nhân vật Shakespeare.",
        en: "Likely knocked sideways by a giant protoplanetary impact, Uranus experiences extreme seasons: each pole endures 42 continuous years of sunlight followed by 42 years of darkness! Features 13 faint rings and 28 literary moons."
      },
      advanced: {
        vi: "Bên dưới tầng khí H₂/He là lớp phủ 'Băng Siêu Ion' (Superionic Water/Ammonia Ice): ở áp suất hàng triệu atm, các nguyên tử Oxy kết tinh thành mạng tinh thể rắn trong khi các ion Hydro (proton) bơi tự do như chất lỏng dẫn điện — tạo ra từ trường kỳ dị lệch 59° so với trục tự quay! Dưới áp suất sâu hơn nữa, phân tử CH₄ phân hủy tạo thành 'mưa kim cương' rắn chìm về lõi.",
        en: "Beneath its H₂/He atmosphere lies a mantle of electrically conducting Superionic Water-Ammonia Ice (where oxygen forms a crystal lattice while hydrogen protons flow freely), generating a bizarre magnetic field tilted 59° off the spin axis—plus high-pressure methane pyrolysis precipitating literal 'diamond rain'!"
      },
      layers: [
        { pct: 20, color: "#94a3b8", vi: "Lõi Đá Silicat – Sắt", en: "Silicate/Iron-Nickel Core" },
        { pct: 60, color: "#22d3ee", vi: "Lớp phủ Băng Siêu Ion (H₂O, NH₃, CH₄ nóng nén)", en: "Superionic H₂O–NH₃–CH₄ Ice Mantle" },
        { pct: 20, color: "#a5f3fc", vi: "Khí quyển H₂, He & Mây Mêtan", en: "H₂ / He / Methane Atmosphere" }
      ]
    },
    {
      id: "neptune",
      group: "giant",
      realImg: "images/real/planet-neptune.jpg",
      color: "#3b82f6",
      accent: "#2563eb",
      hasRings: false,
      orbitAU: 30.07,
      periodDays: 60195,
      radiusKm: 24622,
      massEarth: 17.15,
      gravityG: 1.137,
      escapeKmS: 23.5,
      tempC: "-201°C",
      tempEn: "-201°C",
      lightTime: { vi: "4 giờ 10 phút", en: "4 hr 10 min" },
      moons: 16,
      name: { vi: "Sao Hải Vương (Neptune)", en: "Neptune" },
      typeLabel: { vi: "Hành tinh Băng khổng lồ ngoài cùng", en: "Outermost Ice Giant Planet" },
      tagline: {
        vi: "Hành tinh đầu tiên được tìm thấy bằng toán học thuần túy trước khi nhìn qua kính thiên văn, với gió siêu thanh 2.100 km/h!",
        en: "First planet discovered via pure mathematical prediction before optical sighting, whipped by 2,100 km/h supersonic winds!"
      },
      atmosphere: "80% H₂ • 19% He • 1.5% CH₄",
      basic: {
        vi: "Cách Mặt Trời 4,5 tỷ km (30 AU — ánh sáng mất hơn 4 tiếng để tới nơi!), Sao Hải Vương mất gần 165 năm Trái Đất để đi hết 1 vòng quỹ đạo (nó vừa hoàn thành đúng 1 năm đầu tiên kể từ ngày được phát hiện năm 1846 vào năm 2011!).",
        en: "Orbiting 4.5 billion km away (30 AU—over 4 light-hours from the Sun!), Neptune takes 164.8 Earth years per orbit, completing its very first full orbit since its 1846 discovery in 2011!"
      },
      advanced: {
        vi: "Năm 1846, Urbain Le Verrier và John Couch Adams tính toán nhiễu loạn hấp dẫn trên quỹ đạo Sao Thiên Vương để chỉ ra tọa độ Sao Hải Vương lệch chưa đầy 1 độ trên bầu trời — chiến thắng huy hoàng của Cơ học Thiên thể! Khác với Sao Thiên Vương, Sao Hải Vương tỏa ra nhiệt lượng nội tại gấp 2,61 lần năng lượng nhận từ Mặt Trời, cung cấp động năng cho những cơn gió siêu thanh nhanh nhất Hệ Mặt Trời (2.100 km/h).",
        en: "In 1846, Le Verrier and Adams pinpointed Neptune within 1° purely from gravitational perturbations on Uranus's orbit. Unlike sluggish Uranus, Neptune radiates 2.61× more internal heat than it absorbs from distant sunlight, driving low-friction supersonic winds exceeding 2,100 km/h."
      },
      layers: [
        { pct: 24, color: "#64748b", vi: "Lõi Đá & Kim loại (~1,2 khối lượng Trái Đất)", en: "Rock & Metal Core (~1.2 Earth masses)" },
        { pct: 58, color: "#2563eb", vi: "Lớp phủ Băng áp suất siêu cao & Mưa kim cương", en: "High-Pressure Ionic Ice Mantle" },
        { pct: 18, color: "#60a5fa", vi: "Khí quyển Gió siêu thanh H₂/He/CH₄", en: "Supersonic H₂/He/CH₄ Atmosphere" }
      ]
    },
    {
      id: "pluto",
      group: "other",
      realImg: "images/real/dwarf-pluto.jpg",
      color: "#d6b899",
      accent: "#a88b6c",
      hasRings: false,
      orbitAU: 39.48,
      periodDays: 90560,
      radiusKm: 1188.3,
      massEarth: 0.0022,
      gravityG: 0.063,
      escapeKmS: 1.21,
      tempC: "-229°C (44 K)",
      tempEn: "-229°C (44 K)",
      lightTime: { vi: "5 giờ 28 phút", en: "5 hr 28 min" },
      moons: 5,
      name: { vi: "Sao Diêm Vương (Pluto)", en: "Pluto (Dwarf Planet)" },
      typeLabel: { vi: "Hành tinh lùn Vành đai Kuiper", en: "Kuiper Belt Dwarf Planet" },
      tagline: {
        vi: "Thế giới băng Nitơ năng động với vùng đồng bằng hình trái tim Tombaugh Regio do tàu New Horizons chụp năm 2015.",
        en: "Geologically active nitrogen-ice world featuring the heart-shaped glacier Tombaugh Regio revealed by New Horizons."
      },
      atmosphere: {
        vi: "Khí quyển mỏng theo mùa: N₂ • CH₄ • CO (~1 Pa)",
        en: "Tenuous seasonal atmosphere: N₂ • CH₄ • CO (~1 Pa)"
      },
      basic: {
        vi: "Nhỏ hơn cả Mặt Trăng của Trái Đất (trọng lực chỉ bằng 6,3% Trái Đất: một người 60 kg chỉ nặng 3,8 kg trên Pluto!). Năm 2015, tàu New Horizons bay qua sau 9,5 năm hành trình và gửi về bức ảnh thực tế sắc nét tuyệt đẹp của Pluto.",
        en: "Smaller than Earth's Moon (surface gravity just 6.3% of Earth's—a 60 kg person weighs 3.8 kg!). NASA's New Horizons flew past in 2015 after a 9.5-year voyage, revealing towering water-ice mountains and convecting nitrogen glaciers."
      },
      advanced: {
        vi: "Pluto và mặt trăng lớn Charon (bán kính bằng một nửa Pluto) tạo thành một Hệ Hành tinh Đôi thực thụ: khối tâm chung (Barycenter) của hai thiên thể nằm BÊN NGOÀI bề mặt Pluto trong không gian trống, và cả hai bị khóa thủy triều kép (luôn quay đúng một mặt về phía nhau).",
        en: "Pluto and its largest moon Charon (half Pluto's diameter) form a true binary system: their center of mass (barycenter) lies OUTSIDE Pluto's surface in open space, and both worlds are mutually tidally locked face-to-face."
      },
      layers: [
        { pct: 70, color: "#a8a29e", vi: "Lõi Đá Silicat lớn (~70% đường kính)", en: "hydrated Silicate Rock Core (~70% diameter)" },
        { pct: 28, color: "#38bdf8", vi: "Lớp băng Nước (có thể chứa đại dương ngầm lỏng)", en: "Water-Ice Mantle (possible subsurface ammonia-rich ocean)" },
        { pct: 2, color: "#f5ebe0", vi: "Bề mặt sông băng Nitơ (N₂) & Mêtan rắn", en: "Solid Nitrogen & Methane Glacier Crust" }
      ]
    },
    {
      id: "trappist1e",
      group: "other",
      realImg: "images/sim/sim-exoplanet-trappist.jpg",
      isSimulatedOnly: true,
      color: "#818cf8",
      accent: "#6366f1",
      hasRings: false,
      orbitAU: 0.029,
      periodDays: 6.10,
      radiusKm: 5860,
      massEarth: 0.692,
      gravityG: 0.82,
      escapeKmS: 9.6,
      tempC: "~ -22°C đến +15°C (tùy khí quyển)",
      tempEn: "~ -22°C to +15°C (model-dependent)",
      lightTime: { vi: "40,66 Năm ánh sáng từ Trái Đất!", en: "40.66 Light-Years from Earth!" },
      moons: 0,
      name: { vi: "Ngoại hành tinh TRAPPIST-1e", en: "Exoplanet TRAPPIST-1e" },
      typeLabel: { vi: "Ngoại hành tinh Đá • Vùng Sống Được", en: "Habitable-Zone Rocky Exoplanet" },
      tagline: {
        vi: "Ứng viên 'Trái Đất thứ hai' sáng giá cách chúng ta 40,66 năm ánh sáng — minh họa qua mô phỏng NASA/JPL.",
        en: "Prime habitable-zone rocky exoplanet 40.66 light-years away in Aquarius—visualized via NASA scientific simulation."
      },
      atmosphere: {
        vi: "Đang được JWST NIRSpec khảo sát quang phổ quá cảnh",
        en: "Under active transit transmission spectroscopy by JWST NIRSpec"
      },
      basic: {
        vi: "Quay quanh ngôi sao lùn đỏ TRAPPIST-1 chỉ cách 0,029 AU (1 năm chỉ dài 6,1 ngày!), nhưng vì ngôi sao chủ rất nhỏ và mát (cỡ Sao Mộc), TRAPPIST-1e nhận lượng nhiệt vừa vặn để nước lỏng có thể tồn tại! Đứng trên bề mặt của nó, bạn sẽ thấy 6 hành tinh anh em hiện lên to hơn cả Mặt Trăng trên bầu trời.",
        en: "Orbits red dwarf TRAPPIST-1 every 6.1 days at just 0.029 AU—yet because its tiny M8V star is ultra-cool, TRAPPIST-1e receives gentle Earth-like irradiation! From its surface, sibling planets would appear larger than our full Moon in the sky."
      },
      advanced: {
        vi: "Vì ở cách 40,66 năm ánh sáng (384,7 nghìn tỷ km), ngay cả kính JWST cũng chỉ thu được phổ ánh sáng điểm khi hành tinh quá cảnh chứ chưa thể chụp ảnh trực tiếp bề mặt — đây là ví dụ kinh điển cho thấy VÌ SAO nhân loại cần Ảnh Mô Phỏng Khí Hậu 3D (GCM) dựa trên khối lượng (0,692 M⊕, đo qua biến thiên thời điểm quá cảnh TTV) và bán kính (0,920 R⊕) thực nghiệm!",
        en: "At 40.66 light-years (384.7 trillion km), no current telescope can spatially resolve TRAPPIST-1e's disk—making it the textbook example of WHY astrophysicists build 3D General Circulation Model (GCM) simulations constrained by empirical Transit-Timing Variation (TTV) mass (0.692 M⊕) and transit radius (0.920 R⊕)!"
      },
      layers: [
        { pct: 48, color: "#94a3b8", vi: "Lõi Sắt-Niken (Tỷ trọng thực nghiệm ~5,65 g/cm³)", en: "Iron-Nickel Core (Empirical bulk density ~5.65 g/cm³)" },
        { pct: 48, color: "#6366f1", vi: "Lớp phủ Silicat khóa thủy triều", en: "Tidally Locked Silicate Mantle" },
        { pct: 4, color: "#38bdf8", vi: "Mô hình Đại dương vùng chạng vạng (Eyeball Ocean)", en: "Simulated Substellar / Twilight Liquid Ocean" }
      ]
    }
  ],

  distancePresets: [
    { id: "moon", ly: 0.00000004063, label: { vi: "🌕 Mặt Trăng (1,28 giây ánh sáng)", en: "🌕 The Moon (1.28 light-seconds)" } },
    { id: "sun", ly: 0.0000158125, label: { vi: "☀️ Mặt Trời (1 AU = 8 phút 20 giây)", en: "☀️ The Sun (1 AU = 8m 20s)" } },
    { id: "neptune", ly: 0.0004754, label: { vi: "🔵 Sao Hải Vương (30 AU = 4 giờ 10 phút)", en: "🔵 Neptune (30 AU = 4h 10m)" } },
    { id: "voyager", ly: 0.00265, label: { vi: "📡 Tàu Voyager 1 (~167 AU ≈ 23,2 giờ ánh sáng)", en: "📡 Voyager 1 (~167 AU ≈ 23.2 light-hours)" } },
    { id: "oort", ly: 1.0, label: { vi: "☄️ Đám mây Oort — Ranh giới hấp dẫn Hệ Mặt Trời (1 ly)", en: "☄️ Outer Oort Cloud — Solar System Edge (1 ly)" } },
    { id: "proxima", ly: 4.2465, label: { vi: "⭐ Sao gần nhất Proxima Centauri (4,246 ly)", en: "⭐ Nearest Star: Proxima Centauri (4.246 ly)" } },
    { id: "trappist", ly: 40.66, label: { vi: "🌍 Hệ ngoại hành tinh TRAPPIST-1 (40,66 ly)", en: "🌍 TRAPPIST-1 Exoplanet System (40.66 ly)" } },
    { id: "pillars", ly: 6500, label: { vi: "🦅 Cột Trụ Sáng Tạo — Tinh vân Đại Bàng (6.500 ly)", en: "🦅 Pillars of Creation — Eagle Nebula (6,500 ly)" } },
    { id: "sgra", ly: 26670, label: { vi: "🕳️ Hố đen tâm Ngân Hà Sagittarius A* (26.670 ly)", en: "🕳️ Galactic Center Black Hole Sgr A* (26,670 ly)" } },
    { id: "andromeda", ly: 2537000, label: { vi: "🌀 Thiên hà Tiên Nữ Andromeda M31 (2,537 triệu ly)", en: "🌀 Andromeda Galaxy M31 (2.537 million ly)" } },
    { id: "m87", ly: 53490000, label: { vi: "🟠 Hố đen siêu khối lượng M87* (53,5 triệu ly)", en: "🟠 Supermassive Black Hole M87* (53.5 million ly)" } },
    { id: "edge", ly: 46500000000, label: { vi: "🌌 Chân trời Vũ trụ Khả kiến đồng chuyển động (46,5 tỷ ly)", en: "🌌 Observable Universe Comoving Horizon (46.5 billion ly)" } }
  ],

  distanceLadder: [
    {
      step: "1",
      range: "< 100 AU",
      method: { vi: "Định vị Radar & Laser (Radar/Laser Ranging)", en: "Radar & Lunar Laser Ranging" },
      desc: {
        vi: "Bắn xung laser tới gương phản xạ Apollo trên Mặt Trăng hoặc sóng radar tới Sao Kim, đo chính xác thời gian khứ hồi Δt rồi nhân c/2 (sai số đến từng milimét!).",
        en: "Bounce laser pulses off Apollo lunar retroreflectors or radar off Venus, measuring round-trip flight time Δt and computing d = c·Δt / 2 to millimeter precision!"
      }
    },
    {
      step: "2",
      range: "< 30.000 ly (~10 kpc)",
      method: { vi: "Thị sai Lượng giác (Trigonometric Parallax — Vệ tinh Gaia)", en: "Trigonometric Stellar Parallax (ESA Gaia)" },
      desc: {
        vi: "Dùng đường kính quỹ đạo Trái Đất (2 AU) làm cạnh đáy tam giác để đo góc lệch p của sao gần: d(pc) = 1 / p(arcsec), không cần bất kỳ giả định vật lý nào về độ sáng sao.",
        en: "Uses Earth's 2-AU orbital baseline to triangulate star distances geometrically via d(pc) = 1/p(''), free of any stellar physics assumptions."
      }
    },
    {
      step: "3",
      range: { vi: "< 100 triệu ly (~30 Mpc)", en: "< 100 million ly (~30 Mpc)" },
      method: { vi: "Sao Biến Quang Cepheid (Ngọn nến chuẩn Henrietta Leavitt)", en: "Cepheid Variable Stars (Standard Candles)" },
      desc: {
        vi: "Định luật Chu kỳ – Độ sáng của Henrietta Leavitt (1912): sao Cepheid nhấp nháy càng chậm thì độ sáng thực (L) càng lớn. So độ sáng thực L với độ sáng biểu kiến F = L/(4πd²) tìm ngay ra d!",
        en: "Henrietta Leavitt's Period–Luminosity law reveals intrinsic luminosity L from pulsation period; comparing L with observed flux F = L/(4πd²) yields extragalactic distance d!"
      }
    },
    {
      step: "4",
      range: { vi: "100 triệu → >13 tỷ ly", en: "100 million → >13 billion ly" },
      method: { vi: "Siêu tân tinh Loại Ia & Dịch chuyển đỏ Hubble-Lemaître (z)", en: "Type Ia Supernovae & Cosmological Redshift (z)" },
      desc: {
        vi: "Sao lùn trắng chạm giới hạn Chandrasekhar (1,44 M☉) phát nổ với độ sáng cực đại chuẩn hóa toàn vũ trụ, hiệu chỉnh định luật giãn nở Hubble đến hàng tỷ năm ánh sáng.",
        en: "White dwarfs exploding near the 1.44 M☉ Chandrasekhar limit act as brilliant cosmic standardizable candles across billions of light-years, calibrating cosmological redshift z."
      }
    }
  ],

  comparisons: [
    {
      id: "blackhole",
      label: { vi: "🕳️ Hố Đen Siêu Khối Lượng: Ảnh Thật EHT M87* vs. Mô Phỏng GRMHD", en: "🕳️ Supermassive Black Hole: Real EHT M87* vs. GRMHD Simulation" },
      realImg: "images/real/eht-m87-blackhole.jpg",
      simImg: "images/sim/sim-blackhole-grmhd.jpg",
      realMeta: {
        vi: "Ảnh Thực Tế: Giao thoa kế VLBI Event Horizon Telescope (λ = 1,3 mm, độ phân giải ~20 μas). Ghi nhận vòng plasma nóng 10¹⁰ K quanh bóng hố đen M87* nặng 6,5 tỷ lần Mặt Trời, cách 53,5 triệu năm ánh sáng.",
        en: "Real Observation: Event Horizon Telescope 1.3mm VLBI array (~20 μas resolution). Captures 10¹⁰ K synchrotron plasma encircling the 6.5-billion-solar-mass M87* black hole 53.5 million light-years away."
      },
      simMeta: {
        vi: "Ảnh Mô Phỏng Vật Lý: Dò tia đường trắc địa qua metric Kerr (GRMHD) ở độ phân giải góc lý tưởng vô hạn — bộc lộ rõ vòng photon bậc cao (r = 1,5 r_s), mặt sau đĩa bị bẻ cong và tăng sáng Doppler phía trái.",
        en: "Physics Simulation: Curved-spacetime Kerr GRMHD ray-tracing at ideal angular resolution—revealing the razor-thin photon sub-ring, gravitationally lensed far-side disk, and Doppler-boosted approaching plasma."
      }
    },
    {
      id: "cosmology",
      label: { vi: "🌌 Vũ Trụ Sơ Khai & Cấu Trúc Lớn: Ảnh Thật CMB Planck vs. Mô Phỏng Lịch Sử Vũ Trụ", en: "🌌 Early Universe & Evolution: Real Planck CMB vs. Cosmic Evolution Simulation" },
      realImg: "images/real/planck-cmb.jpg",
      simImg: "images/sim/sim-big-bang-timeline.jpg",
      realMeta: {
        vi: "Ảnh Thực Tế: Bản đồ toàn bầu trời Bức xạ nền Vi sóng Vũ trụ (CMB) do vệ tinh ESA Planck đo ở 9 dải tần vi ba — ánh sáng thật cổ nhất vũ trụ từ năm 380.000 sau Big Bang (ΔT/T ~ 10⁻⁵).",
        en: "Real Observation: ESA Planck full-sky Cosmic Microwave Background temperature anisotropy map (ΔT/T ~ 10⁻⁵)—the oldest real light in the cosmos, emitted 380,000 years after the Big Bang."
      },
      simMeta: {
        vi: "Ảnh Mô Phỏng Khoa Học (NASA/WMAP): Sơ đồ mô phỏng không-thời gian 4 chiều nhìn từ 'bên ngoài' tiến trình 13,8 tỷ năm từ Lạm phát lượng tử qua CMB tới sự giãn nở gia tốc của Năng lượng tối.",
        en: "Scientific Visualization (NASA/WMAP): Simulated 4D spacetime diagram depicting 13.8 billion years of cosmic expansion from Quantum Inflation through the CMB surface to Dark Energy acceleration."
      }
    },
    {
      id: "planetbirth",
      label: { vi: "✨ Vườn Ươm Sao & Hành Tinh: Ảnh Thật JWST Carina vs. Mô Phỏng Đĩa Tiền Hành Tinh", en: "✨ Star & Planet Birth: Real JWST Carina Nebula vs. Protoplanetary Disk Simulation" },
      realImg: "images/real/jwst-carina.jpg",
      simImg: "images/sim/sim-protoplanetary-disk.jpg",
      realMeta: {
        vi: "Ảnh Thực Tế: 'Vách Đá Vũ Trụ' trong Tinh vân Carina (NGC 3324, cách 7.600 ly) chụp bởi camera hồng ngoại NIRCam & MIRI của kính James Webb (chú ý 6 gai nhiễu xạ đặc trưng của gương lục giác JWST!).",
        en: "Real Observation: 'Cosmic Cliffs' in Carina Nebula (NGC 3324, 7,600 ly) captured by JWST NIRCam/MIRI infrared detectors—note the signature 6-pointed diffraction spikes from Webb's hexagonal mirrors!"
      },
      simMeta: {
        vi: "Ảnh Mô Phỏng Khoa Học (NASA/JPL): Mô phỏng thủy động lực cận cảnh bên trong một đĩa tiền hành tinh bụi-khí nơi các phôi hành tinh nóng đỏ đang cày rãnh và tích tụ vật chất quanh ngôi sao trẻ.",
        en: "Scientific Simulation (NASA/JPL): Close-up radiative-hydrodynamic visualization inside a dusty protoplanetary disk where glowing planetary embryos carve orbital gaps around a young star."
      }
    }
  ],

  gallery: [
    {
      id: "g-real-carina",
      category: "real",
      img: "images/real/jwst-carina.jpg",
      instrument: "JWST NIRCam + MIRI (0.9–21 μm)",
      distance: { vi: "7.600 năm ánh sáng", en: "7,600 light-years" },
      title: { vi: "Vách Đá Vũ Trụ — Tinh Vân Carina (NGC 3324)", en: "Cosmic Cliffs — Carina Nebula (NGC 3324)" },
      desc: {
        vi: "Ảnh hồng ngoại thực tế từ Kính James Webb hé lộ hàng trăm ngôi sao sơ sinh trước đây bị che khuất hoàn toàn bởi bụi tối. Những đỉnh 'núi' khí bụi cao tới 7 năm ánh sáng đang bị bức xạ tử ngoại bào mòn.",
        en: "Real JWST near- and mid-infrared portrait piercing opaque dust to reveal hundreds of newborn stars. The towering gas-and-dust peaks stand ~7 light-years tall, sculpted by fierce ultraviolet stellar winds."
      }
    },
    {
      id: "g-sim-bh",
      category: "simulated",
      img: "images/sim/sim-blackhole-grmhd.jpg",
      instrument: "GRMHD Kerr Geodesic Ray-Tracing",
      distance: { vi: "Mô hình lý thuyết r_s → 20 r_s", en: "Theoretical Metric r_s → 20 r_s" },
      title: { vi: "Mô Phỏng Đĩa Bồi Tụ & Thấu Kính Hấp Dẫn Hố Đen Kerr", en: "Kerr Black Hole Accretion Disk & Relativistic Lensing Simulation" },
      desc: {
        vi: "Mô phỏng dò tia đường trắc địa tương đối rộng: lực hấp dẫn cực mạnh bẻ cong ánh sáng từ mặt sau đĩa plasma vắt lên phía trên và dưới chân trời sự kiện, trong khi hiệu ứng Doppler làm rìa trái tiến lại gần sáng rực.",
        en: "Relativistic ray-traced simulation integrating curved photon paths around a spinning Kerr black hole: far-side disk emission bends above and below the shadow while Lorentz Doppler beaming brightens the approaching left limb."
      }
    },
    {
      id: "g-real-eht",
      category: "real",
      img: "images/real/eht-m87-blackhole.jpg",
      instrument: "Event Horizon Telescope (1.3 mm VLBI)",
      distance: { vi: "53,5 triệu năm ánh sáng", en: "53.5 million light-years" },
      title: { vi: "Bức Ảnh Thực Tế Đầu Tiên Trong Lịch Sử Về Hố Đen (M87*)", en: "First Direct Real Image of a Black Hole Shadow (M87*)" },
      desc: {
        vi: "Công bố ngày 10/04/2019 bởi mạng lưới 8 đài vô tuyến VLBI trải khắp Trái Đất. Vùng tối ở giữa là bóng của chân trời sự kiện rộng ~38 tỷ km (lớn hơn quỹ đạo Sao Hải Vương!), phần dưới sáng hơn do hiệu ứng Doppler tương đối tính.",
        en: "Captured via Earth-diameter 1.3mm radio interferometry. The central dark shadow spans ~38 billion km (wider than Neptune's entire orbit!), with brighter southern emission caused by relativistic Doppler beaming toward Earth."
      }
    },
    {
      id: "g-real-deepfield",
      category: "real",
      img: "images/real/jwst-deep-field.jpg",
      instrument: "JWST NIRCam Deep Field (SMACS 0723)",
      distance: { vi: "4,6 tỷ → >13,1 tỷ năm ánh sáng", en: "4.6 billion → >13.1 billion ly" },
      title: { vi: "Trường Sâu Đầu Tiên Của Webb & Cung Thấu Kính Hấp Dẫn Thật", en: "Webb's First Deep Field & Real Gravitational Lensing Arcs" },
      desc: {
        vi: "Mảnh bầu trời nhỏ bằng một hạt cát cầm ở tầm sải tay nhưng chứa hàng nghìn thiên hà! Khối lượng khổng lồ của cụm SMACS 0723 ở tiền cảnh bẻ cong không-thời gian thành thấu kính tự nhiên phóng đại các thiên hà đỏ hơn 13 tỷ năm tuổi ở phía sau.",
        en: "Covering a patch of sky the size of a grain of sand held at arm's length! Foreground galaxy cluster SMACS 0723 warps spacetime into a natural gravitational lens, stretching background 13-billion-year-old galaxies into glowing arcs."
      }
    },
    {
      id: "g-real-cmb",
      category: "real",
      img: "images/real/planck-cmb.jpg",
      instrument: "ESA Planck Microwave Observatory (30–857 GHz)",
      distance: { vi: "Bề mặt tán xạ cuối cùng (z ≈ 1090, 13,8 tỷ năm trước)", en: "Last Scattering Surface (z ≈ 1090, 13.8 Gyr lookback)" },
      title: { vi: "Bản Đồ Bức Xạ Nền Vi Sóng Vũ Trụ (CMB) Toàn Bầu Trời", en: "Full-Sky Cosmic Microwave Background (CMB) Anisotropy Map" },
      desc: {
        vi: "Dữ liệu đo thật từ vệ tinh Planck của ESA: những đốm xanh-đỏ chỉ chênh nhau 0,00003 Kelvin quanh mức 2,7255 K, nhưng chính là 'hóa thạch ánh sáng' từ năm 380.000 sau Big Bang — mầm mống của mọi cụm thiên hà ngày nay.",
        en: "Empirical microwave map recorded by ESA's Planck spacecraft: tiny ±30 microkelvin fluctuations around 2.7255 K represent fossil acoustic waves at t = 380,000 years that seeded every galaxy cluster in the modern universe."
      }
    },
    {
      id: "g-sim-timeline",
      category: "simulated",
      img: "images/sim/sim-big-bang-timeline.jpg",
      instrument: "NASA / WMAP ΛCDM Cosmological Model",
      distance: { vi: "Toàn bộ không-thời gian 13,8 tỷ năm", en: "13.8 Billion Years of Spacetime" },
      title: { vi: "Mô Phỏng Sơ Đồ Giãn Nở Không-Thời Gian Từ Big Bang Tới Nay", en: "Simulated ΛCDM Spacetime Expansion Diagram" },
      desc: {
        vi: "Mô hình hóa khoa học nổi tiếng của NASA biểu diễn trục thời gian từ trái sang phải: bùng nổ Lạm phát lượng tử, bức tường sáng CMB, Thời kỳ Đen tối, sự ra đời các thiên hà và độ loe miệng chuông ở bên phải do Năng lượng tối.",
        en: "NASA's canonical cosmology simulation plotting spatial scale against cosmic time: quantum inflation on the left, the glowing CMB wall, the Dark Ages, galaxy formation, and late-time trumpet flaring driven by Dark Energy."
      }
    },
    {
      id: "g-real-pillars",
      category: "real",
      img: "images/real/jwst-pillars.jpg",
      instrument: "Hubble / NASA Space Telescope",
      distance: { vi: "6.500 – 7.000 năm ánh sáng", en: "6,500 – 7,000 light-years" },
      title: { vi: "Cột Trụ Sáng Tạo (Pillars of Creation — Tinh Vân Đại Bàng M16)", en: "Pillars of Creation in the Eagle Nebula (M16)" },
      desc: {
        vi: "Những cột khí Hydro phân tử và bụi lạnh dài tới 4–5 năm ánh sáng (dài hơn khoảng cách từ Mặt Trời tới Proxima Centauri!), nơi các tiền sao đang co đặc bên trong các đầu ngón cột.",
        en: "Towering columns of cold molecular hydrogen and dust stretching 4–5 light-years tall (wider than the distance from our Sun to Proxima Centauri!), actively incubating embryonic stars at their dense fingertips."
      }
    },
    {
      id: "g-real-andromeda",
      category: "real",
      img: "images/real/hubble-andromeda.jpg",
      instrument: "NASA GALEX / Spitzer / Hubble Mosaic",
      distance: { vi: "2,537 triệu năm ánh sáng", en: "2.537 million light-years" },
      title: { vi: "Thiên Hà Tiên Nữ (Andromeda M31) — Láng Giềng Xoắn Ốc Khổng Lồ", en: "Andromeda Galaxy (M31) — Our Giant Spiral Neighbor" },
      desc: {
        vi: "Thiên hà lớn gần Ngân Hà nhất chứa khoảng 1.000 tỷ ngôi sao. Đặc biệt, Andromeda có dịch chuyển XANH (Blueshift): nó đang lao thẳng về phía Ngân Hà với tốc độ ~110 km/s và sẽ sáp nhập với chúng ta sau ~4,5 tỷ năm nữa!",
        en: "Nearest major spiral galaxy containing ~1 trillion stars. Uniquely among major galaxies, Andromeda exhibits gravitational BLUESHIFT—approaching the Milky Way at ~110 km/s toward a grand galactic merger in ~4.5 billion years!"
      }
    },
    {
      id: "g-sim-neutron",
      category: "simulated",
      img: "images/sim/sim-neutron-merger.jpg",
      instrument: "NASA Goddard Numerical Relativity Supercomputer",
      distance: { vi: "Mô phỏng nguồn sóng hấp dẫn GW170817 (130 triệu ly)", en: "Numerical Relativity Model of GW170817 (130M ly)" },
      title: { vi: "Mô Phỏng Siêu Máy Tính: Hai Sao Neutron Va Chạm Phát Sóng Hấp Dẫn & Vàng", en: "Supercomputer Simulation: Binary Neutron Star Merger & Kilonova" },
      desc: {
        vi: "Mô phỏng Tương đối tính Số (Numerical Relativity) của NASA tái hiện hai sao neutron xoắn ốc đâm vào nhau ở vận tốc cận ánh sáng, phát ra sóng hấp dẫn và vụ nổ Kilonova tổng hợp phần lớn Vàng (Au) và Bạch kim (Pt) trong vũ trụ!",
        en: "NASA numerical-relativity hydrodynamical simulation showing two neutron stars spiraling together at relativistic speeds, emitting gravitational waves and a radioactive kilonova forging cosmic Gold (Au) and Platinum (Pt)!"
      }
    },
    {
      id: "g-sim-trappist",
      category: "simulated",
      img: "images/sim/sim-exoplanet-trappist.jpg",
      instrument: "NASA / JPL-Caltech Scientific Visualization",
      distance: { vi: "40,66 năm ánh sáng (Chòm sao Bảo Bình)", en: "40.66 light-years (Aquarius)" },
      title: { vi: "Mô Phỏng Hệ 7 Hành Tinh Đá TRAPPIST-1 So Với Hệ Mặt Trời", en: "Scientific Visualization of the 7-Planet TRAPPIST-1 System" },
      desc: {
        vi: "Mô phỏng khoa học từ dữ liệu đo quá cảnh Spitzer & Kepler: toàn bộ 7 quỹ đạo hành tinh đá của TRAPPIST-1 nằm gọn lỏn bên trong quỹ đạo của Sao Thủy và có tỷ lệ tương đương hệ các mặt trăng Galilean quanh Sao Mộc!",
        en: "Data-driven NASA visualization comparing TRAPPIST-1's seven rocky worlds (constrained by Spitzer/Kepler transit light curves) to Jupiter's Galilean moons—all 7 orbits fit comfortably inside Mercury's orbit!"
      }
    },
    {
      id: "g-real-earth",
      category: "real",
      img: "images/real/planet-earth.jpg",
      instrument: "Apollo 17 Hasselblad 70mm Film Camera (1972)",
      distance: { vi: "Chụp từ khoảng cách 29.000 km", en: "Captured from ~29,000 km altitude" },
      title: { vi: "Viên Ngọc Xanh (The Blue Marble) — Ảnh Chụp Thật Lịch Sử Từ Apollo 17", en: "The Blue Marble — Historic Real Apollo 17 Photograph of Earth" },
      desc: {
        vi: "Chụp ngày 07/12/1972 bởi phi hành đoàn Apollo 17 trên đường tới Mặt Trăng: bức ảnh phim quang học thật hoàn toàn không ghép nối cho thấy toàn cảnh châu Phi, Nam Cực phủ băng và các xoáy bão đại dương của hành tinh quê hương.",
        en: "Snapped on December 7, 1972 by the Apollo 17 crew outbound to the Moon—a single uncomposited 70mm optical frame capturing Africa, ice-covered Antarctica, and swirling marine clouds on our home planet."
      }
    },
    {
      id: "g-real-saturn",
      category: "real",
      img: "images/real/planet-saturn.jpg",
      instrument: "NASA Cassini Imaging Science Subsystem (ISS)",
      distance: { vi: "~9,5 AU (~1,43 tỷ km từ Mặt Trời)", en: "~9.5 AU (~1.43 billion km from Sun)" },
      title: { vi: "Chân Dung Màu Tự Nhiên Của Sao Thổ & Các Mặt Trăng Từ Tàu Cassini", en: "Cassini Natural-Color Portrait of Saturn, Rings & Moons" },
      desc: {
        vi: "Ảnh quang học màu tự nhiên thực tế chụp bởi tàu Cassini đang bay trực tiếp trên quỹ đạo quanh Sao Thổ — sắc nét tới mức nhìn thấy bóng của vành đai đổ lên bán cầu bắc và các chấm sáng mặt trăng Titan, Janus, Mimas.",
        en: "True natural-color optical photograph acquired by the Cassini spacecraft in Saturn orbit—resolving ring shadows cast across the cloud bands alongside moons Titan, Janus, Prometheus, and Mimas."
      }
    },
    {
      id: "g-sim-proto",
      category: "simulated",
      img: "images/sim/sim-protoplanetary-disk.jpg",
      instrument: "NASA / JPL-Caltech Astrophysical Disk Model",
      distance: { vi: "Mô phỏng hệ sao trẻ ~1–10 triệu năm tuổi", en: "Young Stellar Object (~1–10 Myr model)" },
      title: { vi: "Mô Phỏng Đĩa Tiền Hành Tinh & Sự Hình Thành Thế Giới Mới", en: "Protoplanetary Accretion Disk & Planet Formation Visualization" },
      desc: {
        vi: "Tái hiện giai đoạn sơ khai tương tự Hệ Mặt Trời 4,6 tỷ năm trước: bụi silicat và băng kết tụ thành các vi hành tinh (Planetesimals) rồi thành tiền hành tinh hút sạch khí trên đường đi của chúng.",
        en: "Simulates the turbulent birth environment akin to our Solar System 4.6 billion years ago, as dust grains coagulate into planetesimals and proto-giants sweep clear lanes through the gas disk."
      }
    },
    {
      id: "g-sim-darkmatter",
      category: "simulated",
      img: "images/sim/sim-cosmic-web.jpg",
      instrument: "NASA / JPL Dark Matter Stream Simulation",
      distance: { vi: "Mô phỏng dòng vật chất tối tương tác hành tinh", en: "Gravitational Dark-Matter Stream Simulation" },
      title: { vi: "Mô Phỏng Dòng Hạt Vật Chất Tối Bị Bẻ Cong Hấp Dẫn", en: "Gravitational Focusing of Fine-Grained Dark Matter Streams" },
      desc: {
        vi: "Vì vật chất tối hoàn toàn vô hình trước mọi kính thiên văn quang học, chỉ có mô phỏng quỹ đạo hạt N-body mới cho phép các nhà vật lý hình dung cách trường hấp dẫn của thiên hà và hành tinh hội tụ các luồng vật chất tối thành cấu trúc sợi mảnh.",
        en: "Because dark matter neither emits nor reflects photons, N-body gravitational trajectory simulations are essential to visualize how planetary and galactic potential wells focus dark matter into dense caustics and filaments."
      }
    }
  ]
};
