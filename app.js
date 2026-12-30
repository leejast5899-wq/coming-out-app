import { APP_CONFIG } from "./js/config.js";
import {
  BYSTANDER_GUIDES,
  CAMPUS_ZONES,
  REPORT_TYPES,
  SCENARIOS
} from "./js/seed-data.js";
import { createDataService, deriveSpotStatus } from "./js/data-service.js";
import {
  calcDistanceMeters,
  createMapManager,
  formatDistance,
  getGoogleMapsNavUrl
} from "./js/map-module.js";
import { initSosTools } from "./js/sos-tools.js";
import {
  loadVespaBuild,
  loadVespaGarageCount,
  renderVespaAvatarSvg,
  watchVespaBuild
} from "./js/vespa-bridge.js";

const PROFILE_STORAGE_KEY = "safepride_profile_v2";
const AVATAR_EMOJIS = ["👑", "🧑🏾", "🧢"];

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function getDefaultProfile() {
  return {
    coins: 200,
    gems: 40,
    avatarIndex: 0,
    selectedSpotId: "seed-pccu-counseling",
    petitioned: false,
    badges: ["初入城市守護者"],
    userReports: [],
    confirmedSpotIds: [],
    flaggedSpotIds: [],
    completedScenarios: [],
    practicedBystanders: []
  };
}

function loadProfile() {
  try {
    const raw = localStorage.getItem(PROFILE_STORAGE_KEY);
    if (!raw) return getDefaultProfile();
    const parsed = JSON.parse(raw);
    return {
      coins: Number.isFinite(parsed.coins) ? parsed.coins : 200,
      gems: Number.isFinite(parsed.gems) ? parsed.gems : 40,
      avatarIndex: Number.isFinite(parsed.avatarIndex) ? parsed.avatarIndex : 0,
      selectedSpotId: parsed.selectedSpotId || "seed-pccu-counseling",
      petitioned: Boolean(parsed.petitioned),
      badges: Array.isArray(parsed.badges) && parsed.badges.length ? parsed.badges : ["初入城市守護者"],
      userReports: Array.isArray(parsed.userReports) ? parsed.userReports : [],
      confirmedSpotIds: Array.isArray(parsed.confirmedSpotIds) ? parsed.confirmedSpotIds : [],
      flaggedSpotIds: Array.isArray(parsed.flaggedSpotIds) ? parsed.flaggedSpotIds : [],
      completedScenarios: Array.isArray(parsed.completedScenarios) ? parsed.completedScenarios : [],
      practicedBystanders: Array.isArray(parsed.practicedBystanders) ? parsed.practicedBystanders : []
    };
  } catch {
    return getDefaultProfile();
  }
}

document.addEventListener("DOMContentLoaded", async () => {
  const profile = loadProfile();
  const dataService = createDataService();

  let spots = [];
  let petitionCount = 128;
  let currentReportTypeIdx = 0;
  let mapFilter = "all";
  let currentScenarioKey = "campus_bus";
  let currentBystanderKey = "distract";
  let draftReportCoords = null;
  let vespaFrameLoaded = false;
  let activeVespa = loadVespaBuild();
  let garageCount = loadVespaGarageCount();

  function saveProfile() {
    try {
      localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
    } catch {
      // ignore storage quota errors
    }
  }

  function showToast(msg) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.remove("hidden");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => toast.classList.add("hidden"), 2800);
  }

  function openModal(title, html) {
    const titleEl = document.getElementById("modal-title");
    const bodyEl = document.getElementById("modal-body");
    const backdrop = document.getElementById("info-modal");
    if (!titleEl || !bodyEl || !backdrop) return;
    titleEl.textContent = title;
    bodyEl.innerHTML = html;
    backdrop.classList.remove("hidden");
  }

  function closeModal() {
    document.getElementById("info-modal")?.classList.add("hidden");
  }

  function addReward(coinsDelta, gemsDelta, reason) {
    profile.coins += coinsDelta;
    profile.gems += gemsDelta;
    saveProfile();
    renderHud();
    renderPassportView();
    const parts = [];
    if (coinsDelta) parts.push(`+${coinsDelta} ⭐`);
    if (gemsDelta) parts.push(`+${gemsDelta} 💎`);
    showToast(parts.length ? `${reason}（${parts.join(" ")}）` : reason);
  }

  function unlockBadge(badgeName) {
    if (!profile.badges.includes(badgeName)) {
      profile.badges.push(badgeName);
      saveProfile();
      renderPassportView();
    }
  }

  function getVisibleSpots() {
    return spots.filter((s) => deriveSpotStatus(s).visible);
  }

  function getFilteredSpots() {
    const q = (document.getElementById("map-search-input")?.value || "").trim().toLowerCase();
    return getVisibleSpots().filter((s) => {
      if (mapFilter !== "all" && s.type !== mapFilter) return false;
      if (!q) return true;
      return (
        s.name.toLowerCase().includes(q) ||
        s.zone.toLowerCase().includes(q) ||
        s.desc.toLowerCase().includes(q) ||
        (s.address || "").toLowerCase().includes(q)
      );
    });
  }

  /* ================= 地圖管理器 ================= */
  const mapManager = createMapManager({
    onSelectSpot: (spotId) => {
      profile.selectedSpotId = spotId;
      saveProfile();
      renderMapUI();
      const target = spots.find((s) => s.id === spotId);
      if (target) mapManager.focusSpot(target);
    },
    onPickCoords: ({ lat, lng }) => {
      draftReportCoords = { lat, lng, label: `地圖選點 (${lat.toFixed(4)}, ${lng.toFixed(4)})` };
      updateCoordStatusText();
      document.getElementById("pick-mode-banner")?.classList.add("hidden");
      document.getElementById("report-drawer")?.classList.remove("hidden");
      showToast("已鎖定回報座標！警示點送出時將自動偏移 30–50m");
    }
  });
  mapManager.init();

  /* ================= Vespa 3D 同源同步橋接 ================= */
  function renderVespaUI(build, gCount) {
    activeVespa = build;
    garageCount = gCount;

    // Topbar pill
    const tbSw = document.getElementById("topbar-vespa-swatch");
    const tbLbl = document.getElementById("topbar-vespa-label");
    if (tbSw) tbSw.style.background = build.liveryCss;
    if (tbLbl) tbLbl.textContent = `${build.modelShort} · ${build.plate}`;

    // Map drawer hero card
    const hBar = document.getElementById("hero-livery-bar");
    const hSvg = document.getElementById("hero-vespa-svg");
    const hModel = document.getElementById("hero-vespa-model");
    const hPlate = document.getElementById("hero-vespa-plate");
    const hPrice = document.getElementById("hero-vespa-price");
    if (hBar) hBar.style.background = build.liveryCss;
    if (hSvg) hSvg.innerHTML = renderVespaAvatarSvg(build.liveryColors, 36);
    if (hModel) hModel.textContent = build.modelLabel;
    if (hPlate) hPlate.textContent = build.plate;
    if (hPrice) hPrice.textContent = `示意 ${build.totalFormatted}`;

    // Vespa 3D Studio bridge bar
    const vbSw = document.getElementById("vb-swatch");
    const vbLbl = document.getElementById("vb-label");
    const vbPrice = document.getElementById("vb-price");
    if (vbSw) vbSw.style.background = build.liveryCss;
    if (vbLbl) vbLbl.textContent = `${build.modelShort} · ${build.plate}`;
    if (vbPrice) vbPrice.textContent = `示意 ${build.totalFormatted}`;

    // Passport Vespa spec card
    const ppBan = document.getElementById("pp-livery-banner");
    const ppSvg = document.getElementById("pp-vespa-svg");
    const ppModel = document.getElementById("pp-model-name");
    const ppPlate = document.getElementById("pp-plate");
    const ppLiv = document.getElementById("pp-livery-name");
    const ppCal = document.getElementById("pp-caliper");
    const ppShk = document.getElementById("pp-shock");
    const ppExh = document.getElementById("pp-exhaust");
    const ppGar = document.getElementById("pp-garage-count");
    const ppTot = document.getElementById("pp-total");
    if (ppBan) ppBan.style.background = build.liveryCss;
    if (ppSvg) ppSvg.innerHTML = renderVespaAvatarSvg(build.liveryColors, 58);
    if (ppModel) ppModel.textContent = build.modelLabel;
    if (ppPlate) ppPlate.textContent = build.plate;
    if (ppLiv) ppLiv.textContent = build.liveryLabel;
    if (ppCal) ppCal.textContent = build.caliperLabel;
    if (ppShk) ppShk.textContent = build.shockLabel;
    if (ppExh) ppExh.textContent = build.exhaustLabel;
    if (ppGar) ppGar.textContent = `${gCount} / 12 台`;
    if (ppTot) ppTot.textContent = build.totalFormatted;

    // Ride telemetry HUD dot & plate
    const rtDot = document.getElementById("rt-livery-dot");
    const rtPlate = document.getElementById("rt-plate");
    if (rtDot) rtDot.style.background = build.liveryCss;
    if (rtPlate) rtPlate.textContent = build.plate;

    // Keep live map Vespa marker synced
    mapManager.updateVespaMarker(build);
  }

  const vespaWatcher = watchVespaBuild(renderVespaUI);

  /* ================= SOS 工具箱 ================= */
  const sosTools = initSosTools({
    mapManager,
    getSpots: () => getVisibleSpots(),
    openModal,
    showToast
  });

  /* ================= 分頁切換 ================= */
  function switchView(viewName) {
    // Always re-sync Vespa build when leaving 3D studio
    vespaWatcher.refresh();

    document.querySelectorAll(".seg-tab").forEach((btn) => {
      const on = btn.dataset.view === viewName;
      btn.classList.toggle("active", on);
      btn.setAttribute("aria-selected", String(on));
    });
    document.querySelectorAll(".view-panel").forEach((sec) => {
      sec.classList.toggle("active", sec.id === `view-${viewName}`);
    });

    if (viewName === "map") {
      mapManager.invalidateSize();
      mapManager.updateVespaMarker(activeVespa);
    } else if (viewName === "vespa") {
      if (!vespaFrameLoaded) {
        const frame = document.getElementById("vespa-studio-frame");
        if (frame) frame.src = "./vespa/index.html";
        vespaFrameLoaded = true;
      }
    } else if (viewName === "passport") {
      renderPassportView();
    }
  }

  document.querySelectorAll(".seg-tab").forEach((btn) => {
    btn.addEventListener("click", () => switchView(btn.dataset.view));
  });
  document.getElementById("brand-home-btn")?.addEventListener("click", () => switchView("map"));
  document.getElementById("topbar-vespa-pill")?.addEventListener("click", () => switchView("vespa"));
  document.getElementById("hero-edit-vespa-btn")?.addEventListener("click", () => switchView("vespa"));
  document.getElementById("pp-open-vespa-btn")?.addEventListener("click", () => switchView("vespa"));
  document.getElementById("ride-to-map-btn")?.addEventListener("click", () => {
    const updated = vespaWatcher.refresh();
    switchView("map");
    showToast(`已同步愛車：${updated.modelShort} · ${updated.liveryShort} · ${updated.plate}`);
  });
  document.getElementById("pp-ride-map-btn")?.addEventListener("click", () => {
    switchView("map");
    triggerRouteAndRide();
  });

  /* ================= HUD 渲染 ================= */
  function renderHud() {
    const cEl = document.getElementById("hud-coins");
    const gEl = document.getElementById("hud-gems");
    if (cEl) cEl.textContent = String(profile.coins);
    if (gEl) gEl.textContent = String(profile.gems);

    const badge = document.getElementById("sync-mode-badge");
    if (badge) {
      badge.textContent = dataService.getMode() === "cloud" ? "雲端同步中" : "本地模式";
    }
  }

  /* ================= 地圖視圖渲染 ================= */
  function renderNearestShelter() {
    const origin = mapManager.getUserLocation() || APP_CONFIG.fallbackOrigin;
    const priority = getVisibleSpots().filter(
      (s) => s.type === "friendly" && (s.subType === "convenience_24h" || s.subType === "police" || s.subType === "safe_hub")
    );
    if (!priority.length) return;
    let best = priority[0];
    let bestDist = calcDistanceMeters(origin.lat, origin.lng, best.lat, best.lng);
    priority.forEach((s) => {
      const d = calcDistanceMeters(origin.lat, origin.lng, s.lat, s.lng);
      if (d < bestDist) { best = s; bestDist = d; }
    });
    const nEl = document.getElementById("nearest-shelter-name");
    const dEl = document.getElementById("nearest-shelter-dist");
    const navEl = document.getElementById("nearest-shelter-nav");
    if (nEl) nEl.textContent = best.name.replace(/（.*）/, "");
    if (dEl) dEl.textContent = `距參考點約 ${formatDistance(bestDist)}`;
    if (navEl) navEl.href = getGoogleMapsNavUrl(best.lat, best.lng);
  }

  function renderSpotInspector() {
    const visible = getVisibleSpots();
    const spot = visible.find((s) => s.id === profile.selectedSpotId) || visible[0];
    if (!spot) return;
    profile.selectedSpotId = spot.id;

    const derived = deriveSpotStatus(spot);
    const origin = mapManager.getUserLocation() || APP_CONFIG.fallbackOrigin;
    const dist = calcDistanceMeters(origin.lat, origin.lng, spot.lat, spot.lng);

    const bEl = document.getElementById("pi-badge");
    if (bEl) {
      if (spot.type === "friendly") {
        bEl.className = "pi-badge friendly";
        bEl.textContent = "● 友善亮燈守護";
      } else if (derived.trustState === "pending_verify") {
        bEl.className = "pi-badge pending";
        bEl.textContent = `⚠ 待確認 (${spot.confirmations}/${APP_CONFIG.confirmThreshold})`;
      } else {
        bEl.className = "pi-badge warning";
        bEl.textContent = derived.expired ? "⚠ 歷史提醒" : "⚠ 暗處提醒・模糊保護";
      }
    }

    const dEl = document.getElementById("pi-distance");
    const tEl = document.getElementById("pi-title");
    const aEl = document.getElementById("pi-address");
    const descEl = document.getElementById("pi-desc");
    const navEl = document.getElementById("pi-nav-link");
    const vBtn = document.getElementById("verify-pin-btn");
    if (dEl) dEl.textContent = `約 ${formatDistance(dist)}`;
    if (tEl) tEl.textContent = spot.name;
    if (aEl) aEl.textContent = spot.address || spot.zone;
    if (descEl) descEl.textContent = spot.desc;
    if (navEl) navEl.href = getGoogleMapsNavUrl(spot.lat, spot.lng);
    if (vBtn) {
      const done = profile.confirmedSpotIds.includes(spot.id);
      vBtn.textContent = done ? `✓ 已確認 (+${spot.confirmations})` : `👍 確認 (${spot.confirmations}) +10⭐`;
    }
  }

  function renderMapUI() {
    const visible = getVisibleSpots();
    const filtered = getFilteredSpots();
    const friendlyCnt = visible.filter((s) => s.type === "friendly").length;
    const warnCnt = visible.filter((s) => s.type === "warning").length;

    const cAll = document.getElementById("cnt-all");
    const cFr = document.getElementById("cnt-friendly");
    const cWr = document.getElementById("cnt-warning");
    const lCnt = document.getElementById("map-list-count");
    if (cAll) cAll.textContent = String(visible.length);
    if (cFr) cFr.textContent = String(friendlyCnt);
    if (cWr) cWr.textContent = String(warnCnt);
    if (lCnt) lCnt.textContent = String(filtered.length);

    mapManager.renderMarkers({ spots: filtered, selectedSpotId: profile.selectedSpotId });
    renderNearestShelter();
    renderSpotInspector();

    const listEl = document.getElementById("map-spots-list");
    if (listEl) {
      listEl.innerHTML = filtered.map((s) => {
        const derived = deriveSpotStatus(s);
        const dotCls = s.type === "friendly" ? "friendly" : derived.trustState === "pending_verify" ? "pending" : "warning";
        const actCls = s.id === profile.selectedSpotId ? "active" : "";
        return `<button type="button" class="spot-row ${actCls}" data-spot-id="${escapeHtml(s.id)}">
          <span class="sr-left">
            <i class="sr-dot ${dotCls}"></i>
            <span class="sr-meta">
              <strong>${escapeHtml(s.name)}</strong>
              <small>${escapeHtml(s.zone)}</small>
            </span>
          </span>
          <span class="sr-cnt">+${s.confirmations}</span>
        </button>`;
      }).join("");

      listEl.querySelectorAll(".spot-row").forEach((btn) => {
        btn.addEventListener("click", () => {
          profile.selectedSpotId = btn.dataset.spotId;
          saveProfile();
          renderMapUI();
          const target = spots.find((x) => x.id === profile.selectedSpotId);
          if (target) mapManager.focusSpot(target);
        });
      });
    }
  }

  /* ================= 安全路線與 Vespa 騎乘預演 ================= */
  async function handleToggleRoute(forceState) {
    const selected = spots.find((s) => s.id === profile.selectedSpotId) || null;
    const res = await mapManager.toggleSafeRoute(getVisibleSpots(), selected, forceState);
    const btn = document.getElementById("toggle-safe-route-btn");
    const banner = document.getElementById("route-summary-banner");

    if (!res.active) {
      document.getElementById("ride-telemetry-hud")?.classList.add("hidden");
      if (btn) btn.textContent = "🛡️ 規劃安全路線";
      banner?.classList.add("hidden");
      return res;
    }

    if (btn) btn.textContent = "✕ 清除安全路線";
    if (banner) {
      banner.classList.remove("hidden");
      banner.textContent = `已連線至「${res.destSpot.name.replace(/（.*）/, "")}」· 約 ${formatDistance(res.distanceMeters)}（步行 ${res.durationMinutes} 分 / 避開 ${res.avoidedWarnings} 處提醒區）`;
    }
    showToast(`安全路線已規劃（約 ${formatDistance(res.distanceMeters)}）`);
    return res;
  }

  async function triggerRouteAndRide() {
    if (!mapManager.hasLastRoute()) {
      const r = await handleToggleRoute(true);
      if (!r?.active) return;
    }
    const hud = document.getElementById("ride-telemetry-hud");
    const fill = document.getElementById("rt-progress-fill");
    const remEl = document.getElementById("rt-remain");
    const avEl = document.getElementById("rt-avoid");
    const destEl = document.getElementById("rt-dest");
    hud?.classList.remove("hidden");

    const started = mapManager.startVespaRide(activeVespa, (p) => {
      if (fill) fill.style.width = `${p.progressPct}%`;
      if (remEl) remEl.textContent = formatDistance(p.remainingMeters);
      if (avEl) avEl.textContent = String(p.avoidedWarnings);
      if (destEl) destEl.textContent = p.destName.replace(/（.*）/, "");
      if (p.done) showToast(`已平安抵達「${p.destName.replace(/（.*）/, "")}」！`);
    });
    if (started) showToast(`🛵 ${activeVespa.plate} 正沿綠色安全路線出發！`);
  }

  document.getElementById("toggle-safe-route-btn")?.addEventListener("click", () => handleToggleRoute());
  document.getElementById("start-vespa-ride-btn")?.addEventListener("click", triggerRouteAndRide);
  document.getElementById("rt-stop-btn")?.addEventListener("click", () => {
    mapManager.stopVespaRide();
    document.getElementById("ride-telemetry-hud")?.classList.add("hidden");
  });

  // Filters, zones, theme, search, drawer collapse
  document.querySelectorAll("#map-filter-bar .f-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      mapFilter = btn.dataset.filter;
      document.querySelectorAll("#map-filter-bar .f-pill").forEach((b) => b.classList.toggle("active", b === btn));
      renderMapUI();
    });
  });

  document.querySelectorAll("#zone-jump-bar .z-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      mapManager.flyToZone(Number(btn.dataset.lat), Number(btn.dataset.lng), Number(btn.dataset.zoom || 16));
    });
  });

  document.getElementById("map-theme-btn")?.addEventListener("click", (e) => {
    const btn = e.currentTarget;
    const next = mapManager.getMapTheme() === "dark" ? "light" : "dark";
    mapManager.setMapTheme(next);
    btn.innerHTML = next === "dark" ? "🌙 <span>暗夜</span>" : "☀️ <span>日間</span>";
  });

  document.getElementById("map-search-input")?.addEventListener("input", renderMapUI);

  document.getElementById("drawer-collapse-btn")?.addEventListener("click", () => {
    document.getElementById("map-drawer")?.classList.add("collapsed");
    document.getElementById("drawer-open-btn")?.classList.remove("hidden");
  });
  document.getElementById("drawer-open-btn")?.addEventListener("click", () => {
    document.getElementById("map-drawer")?.classList.remove("collapsed");
    document.getElementById("drawer-open-btn")?.classList.add("hidden");
  });

  document.getElementById("locate-me-btn")?.addEventListener("click", async () => {
    try {
      const loc = await mapManager.locateUser({ flyTo: true });
      mapManager.updateVespaMarker(activeVespa, [loc.lat, loc.lng]);
      renderMapUI();
      showToast("已定位並將愛車停放至你的目前位置");
    } catch (err) {
      showToast(err.message);
    }
  });

  // Verify & flag selected spot
  document.getElementById("verify-pin-btn")?.addEventListener("click", async () => {
    const spot = spots.find((s) => s.id === profile.selectedSpotId);
    if (!spot) return;
    if (profile.confirmedSpotIds.includes(spot.id)) {
      showToast("你已確認過此地點");
      return;
    }
    const res = await dataService.confirmSpot(spot.id, false);
    if (res?.ok) {
      profile.confirmedSpotIds.push(spot.id);
      spot.confirmations = Number.isFinite(res.confirmations) ? res.confirmations : (spot.confirmations || 0) + 1;
      saveProfile();
      addReward(10, 0, "感謝確認安全資訊");
      renderMapUI();
    }
  });

  document.getElementById("flag-pin-btn")?.addEventListener("click", async () => {
    const spot = spots.find((s) => s.id === profile.selectedSpotId);
    if (!spot) return;
    if (profile.flaggedSpotIds.includes(spot.id)) {
      showToast("你已回報檢舉過此筆資訊");
      return;
    }
    const res = await dataService.flagSpot(spot.id, "社群回報不實資訊", false);
    if (!res?.ok) { showToast(res?.error || "檢舉未成功"); return; }
    profile.flaggedSpotIds.push(spot.id);
    saveProfile();
    showToast(res.hidden ? "此標記已達門檻並暫時隱藏待審核" : "已記錄檢舉，達 3 人將暫時隱藏待審核");
    renderMapUI();
  });

  /* ================= 滑出式匿名回報抽屜 ================= */
  function updateCoordStatusText() {
    const el = document.getElementById("rep-coord-status");
    if (!el) return;
    el.textContent = draftReportCoords ? `📍 ${draftReportCoords.label}` : "📍 使用所選區域預設座標";
  }

  function renderReportTypes() {
    const grid = document.getElementById("report-type-grid");
    const priv = document.getElementById("rep-privacy-pill");
    if (!grid) return;
    grid.innerHTML = REPORT_TYPES.map((t, i) => `
      <button type="button" class="rt-btn ${i === currentReportTypeIdx ? "active" : ""}" data-idx="${i}">
        ${escapeHtml(t.label)}
      </button>`).join("");
    grid.querySelectorAll(".rt-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentReportTypeIdx = Number(btn.dataset.idx);
        renderReportTypes();
      });
    });
    const rt = REPORT_TYPES[currentReportTypeIdx];
    if (priv) {
      priv.innerHTML = rt.needsBlur
        ? "🛡️ 送出時自動隨機偏移 <strong>30–50 公尺</strong>；滿 3 人確認才轉正式提醒、30 天自動到期。"
        : "💚 友善亮燈空間將以真實座標標記，讓同學安心導航前往。";
    }
  }

  const zoneSelect = document.getElementById("rep-zone-select");
  if (zoneSelect) {
    zoneSelect.innerHTML = CAMPUS_ZONES.map((z, i) => `<option value="${i}">${escapeHtml(z.label)}</option>`).join("");
    zoneSelect.addEventListener("change", () => {
      draftReportCoords = null;
      mapManager.clearPickedCoords();
      updateCoordStatusText();
    });
  }

  document.getElementById("open-report-btn")?.addEventListener("click", () => {
    document.getElementById("report-drawer")?.classList.remove("hidden");
  });
  document.getElementById("close-report-btn")?.addEventListener("click", () => {
    document.getElementById("report-drawer")?.classList.add("hidden");
    mapManager.setPickMode(false);
    document.getElementById("pick-mode-banner")?.classList.add("hidden");
  });
  document.getElementById("rep-use-gps-btn")?.addEventListener("click", async () => {
    try {
      const loc = await mapManager.locateUser({ flyTo: true });
      draftReportCoords = { lat: loc.lat, lng: loc.lng, label: `GPS (${loc.lat.toFixed(4)}, ${loc.lng.toFixed(4)})` };
      mapManager.setPickedCoords(loc.lat, loc.lng, REPORT_TYPES[currentReportTypeIdx].needsBlur);
      updateCoordStatusText();
    } catch (err) {
      showToast(err.message);
    }
  });
  document.getElementById("rep-pick-map-btn")?.addEventListener("click", () => {
    document.getElementById("report-drawer")?.classList.add("hidden");
    document.getElementById("pick-mode-banner")?.classList.remove("hidden");
    mapManager.setPickMode(true, REPORT_TYPES[currentReportTypeIdx].needsBlur);
    showToast("請在地圖上點擊要回報的位置");
  });
  document.getElementById("pick-cancel-btn")?.addEventListener("click", () => {
    mapManager.setPickMode(false);
    document.getElementById("pick-mode-banner")?.classList.add("hidden");
    document.getElementById("report-drawer")?.classList.remove("hidden");
  });

  document.getElementById("submit-report-btn")?.addEventListener("click", async () => {
    const typeObj = REPORT_TYPES[currentReportTypeIdx];
    const zone = CAMPUS_ZONES[Number(zoneSelect?.value || 0)] || CAMPUS_ZONES[0];
    const noteEl = document.getElementById("rep-note-input");
    const coords = draftReportCoords || { lat: zone.lat, lng: zone.lng };

    const res = await dataService.submitSpotReport({
      categoryId: typeObj.id,
      zone: zone.label,
      note: noteEl?.value || "",
      lat: coords.lat,
      lng: coords.lng
    });

    if (!res?.ok) {
      showToast(res?.error || "回報送出失敗，請稍後再試");
      return;
    }

    spots.unshift(res.spot);
    profile.selectedSpotId = res.spot.id;
    profile.userReports.unshift({
      id: res.spot.id,
      name: res.spot.name,
      zone: res.spot.zone,
      offsetMeters: res.blurMeters || res.offsetMeters || 0,
      createdAt: new Date().toLocaleString("zh-TW", { hour12: false })
    });
    if (noteEl) noteEl.value = "";
    draftReportCoords = null;
    mapManager.clearPickedCoords();
    updateCoordStatusText();
    document.getElementById("report-drawer")?.classList.add("hidden");

    const bm = res.blurMeters || res.offsetMeters || 0;
    unlockBadge("匿名守護通報員");
    addReward(20, 5, typeObj.needsBlur && bm ? `已匿名回報（偏移 ${bm}m 保護位置）` : "感謝點亮友善據點");
    renderMapUI();
    mapManager.focusSpot(res.spot);
  });

  /* ================= 5D 守護應變視圖 ================= */
  function renderScenarios() {
    const pillsEl = document.getElementById("sim-scenario-pills");
    const sitEl = document.getElementById("sim-situation-text");
    const optEl = document.getElementById("sim-options-wrap");
    const guideEl = document.getElementById("sim-guidance-box");
    if (!pillsEl || !sitEl || !optEl) return;

    pillsEl.innerHTML = Object.entries(SCENARIOS).map(([key, sc]) => `
      <button type="button" class="sc-pill ${key === currentScenarioKey ? "active" : ""}" data-sc="${key}">
        ${escapeHtml(sc.label)}
      </button>`).join("");
    pillsEl.querySelectorAll(".sc-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentScenarioKey = btn.dataset.sc;
        renderScenarios();
      });
    });

    const sc = SCENARIOS[currentScenarioKey];
    sitEl.textContent = sc.situation;
    optEl.innerHTML = sc.options.map((o, i) => `
      <button type="button" class="sim-opt-btn" data-opt="${i}">${escapeHtml(o.label)}</button>`).join("");

    optEl.querySelectorAll(".sim-opt-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const opt = sc.options[Number(btn.dataset.opt)];
        optEl.querySelectorAll(".sim-opt-btn").forEach((b) => b.classList.remove("picked", "safe", "warn"));
        btn.classList.add("picked", opt.safe ? "safe" : "warn");
        if (guideEl) {
          guideEl.innerHTML = `<strong>${opt.safe ? "✅ 推薦安全作法" : "⚠️ 風險提醒"}</strong><p>${escapeHtml(opt.guidance)}</p>`;
        }
        if (!profile.completedScenarios.includes(currentScenarioKey)) {
          profile.completedScenarios.push(currentScenarioKey);
          unlockBadge("實境應變行動家");
          addReward(0, 10, "完成情境模擬演練");
        }
      });
    });
  }

  function renderBystander() {
    const tabsEl = document.getElementById("bystander-tabs");
    const bubEl = document.getElementById("bystander-bubble");
    const scrEl = document.getElementById("bystander-script");
    if (!tabsEl) return;

    tabsEl.innerHTML = Object.entries(BYSTANDER_GUIDES).map(([key, item]) => `
      <button type="button" class="byst-btn ${key === currentBystanderKey ? "active" : ""}" data-bk="${key}">
        ${escapeHtml(item.label.split(" ")[2] || item.label)}
      </button>`).join("");
    tabsEl.querySelectorAll(".byst-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentBystanderKey = btn.dataset.bk;
        renderBystander();
      });
    });

    const cur = BYSTANDER_GUIDES[currentBystanderKey];
    if (bubEl) bubEl.textContent = cur.bubble;
    if (scrEl) scrEl.textContent = cur.script;
  }

  document.getElementById("copy-bystander-btn")?.addEventListener("click", async () => {
    const cur = BYSTANDER_GUIDES[currentBystanderKey];
    try { await navigator.clipboard.writeText(cur.bubble); } catch { /* ignore */ }
    if (!profile.practicedBystanders.includes(currentBystanderKey)) {
      profile.practicedBystanders.push(currentBystanderKey);
      unlockBadge("5D 溫暖旁觀者");
      addReward(0, 5, "已複製旁觀者金句");
    } else {
      showToast("已複製金句到剪貼簿！");
    }
  });

  document.getElementById("shield-fake-call-btn")?.addEventListener("click", () => sosTools.startFakeCallCountdown("室友小安"));
  document.getElementById("shield-share-loc-btn")?.addEventListener("click", () => sosTools.shareLiveLocation());

  document.getElementById("copy-1999-btn")?.addEventListener("click", async () => {
    const sel = spots.find((s) => s.id === profile.selectedSpotId) || null;
    const tmpl = dataService.build1999Template(sel);
    try { await navigator.clipboard.writeText(tmpl); } catch { /* ignore */ }
    openModal("💡 1999 市政報修範例（已複製）", `<div class="sos-share-box">${escapeHtml(tmpl).replace(/\n/g, "<br/>")}</div>`);
  });

  /* ================= 護照視圖 ================= */
  function renderPassportView() {
    const mc = document.getElementById("me-coins");
    const mg = document.getElementById("me-gems");
    const mr = document.getElementById("me-report-count");
    const kp = document.getElementById("kpi-petition-count");
    if (mc) mc.textContent = String(profile.coins);
    if (mg) mg.textContent = String(profile.gems);
    if (mr) mr.textContent = String(profile.userReports.length);
    if (kp) kp.textContent = String(petitionCount);

    document.querySelectorAll("#hud-avatar-switcher .g-av").forEach((btn) => {
      btn.classList.toggle("active", Number(btn.dataset.av) === profile.avatarIndex);
    });

    const bGrid = document.getElementById("me-badges-grid");
    if (bGrid) {
      bGrid.innerHTML = profile.badges.map((b) => `<span class="badge-chip">🏅 ${escapeHtml(b)}</span>`).join("");
    }

    const rList = document.getElementById("me-reports-list");
    if (rList) {
      rList.innerHTML = profile.userReports.length
        ? profile.userReports.map((r) => `
            <div class="rh-item">
              <strong>${escapeHtml(r.name)}</strong>
              <small>${escapeHtml(r.zone)} · ${r.offsetMeters ? `已模糊偏移 ${r.offsetMeters}m · ` : ""}${escapeHtml(r.createdAt || "")}</small>
            </div>`).join("")
        : "<div>尚未提交任何匿名回報，歡迎至「安全地圖」右下角試用。</div>";
    }
  }

  document.querySelectorAll("#hud-avatar-switcher .g-av").forEach((btn) => {
    btn.addEventListener("click", () => {
      profile.avatarIndex = Number(btn.dataset.av);
      saveProfile();
      renderPassportView();
    });
  });

  document.getElementById("petition-btn")?.addEventListener("click", async () => {
    if (profile.petitioned) {
      showToast("你已參與過本次連署，感謝支持！");
      return;
    }
    const res = await dataService.submitPetition(profile.petitioned);
    if (!res?.ok) { showToast(res?.error || "連署未成功"); return; }
    petitionCount = Number(res?.count || petitionCount + 1);
    profile.petitioned = true;
    unlockBadge("校園點燈連署人");
    addReward(15, 0, "感謝支持文大暗巷照明連署");
  });

  /* ================= 彈窗與離線狀態 ================= */
  document.getElementById("modal-close-btn")?.addEventListener("click", closeModal);
  document.getElementById("info-modal")?.addEventListener("click", (e) => {
    if (e.target.id === "info-modal") closeModal();
  });

  const updateOffline = () => {
    document.getElementById("offline-banner")?.classList.toggle("hidden", navigator.onLine);
  };
  window.addEventListener("online", updateOffline);
  window.addEventListener("offline", updateOffline);
  updateOffline();

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }

  /* ================= 啟動載入 ================= */
  sosTools.bindEvents();
  renderReportTypes();
  renderScenarios();
  renderBystander();
  renderHud();
  renderPassportView();

  spots = await dataService.fetchSpots();
  petitionCount = Number((await dataService.fetchPetitionCount()) || 128);
  renderHud();
  renderMapUI();
  mapManager.updateVespaMarker(activeVespa);
  renderPassportView();
});
