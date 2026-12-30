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
import { getComingOutSummary, initComingOutModule } from "./js/coming-out.js";
import {
  applyChameleonTheme,
  loadVespaBuild,
  loadVespaGarageCount,
  renderVespaAvatarSvg,
  watchVespaBuild
} from "./js/vespa-bridge.js";

const PROFILE_STORAGE_KEY = "safepride_profile_v2";

function stripEmoji(s) {
  return String(s || "").replace(/^[\p{Extended_Pictographic}\uFE0F\u200D\s]+/gu, "").trim();
}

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
  let currentView = "map";
  let currentScenarioKey = "campus_bus";
  let currentBystanderKey = "distract";
  let draftReportCoords = null;
  let vespaFrameLoaded = false;
  let activeVespa = loadVespaBuild();
  let vespaPollTimer = 0;
  let comingOut = null;

  function saveProfile() {
    try { localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile)); } catch { /* ignore */ }
  }

  function showToast(msg) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.remove("hidden");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => toast.classList.add("hidden"), 2600);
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
    renderPassportView();
    showToast(reason);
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
      if (mapFilter === "talk") {
        if (s.type !== "friendly" || !s.talkFriendly) return false;
      } else if (mapFilter !== "all" && s.type !== mapFilter) {
        return false;
      }
      if (!q) return true;
      return (
        s.name.toLowerCase().includes(q) ||
        s.zone.toLowerCase().includes(q) ||
        s.desc.toLowerCase().includes(q) ||
        (s.address || "").toLowerCase().includes(q)
      );
    });
  }

  /* ================= 2-Mode Apple-Maps Sidebar Helpers ================= */
  function showSpotDetail(spotId) {
    profile.selectedSpotId = spotId;
    saveProfile();
    document.getElementById("map-drawer")?.classList.remove("collapsed");
    document.getElementById("drawer-open-btn")?.classList.add("hidden");
    document.getElementById("panel-browse")?.classList.add("hidden");
    document.getElementById("panel-detail")?.classList.remove("hidden");
    renderMapUI();
    const target = spots.find((s) => s.id === spotId);
    if (target) mapManager.focusSpot(target);
  }

  function showSpotList() {
    document.getElementById("panel-detail")?.classList.add("hidden");
    document.getElementById("panel-browse")?.classList.remove("hidden");
  }

  document.getElementById("detail-back-btn")?.addEventListener("click", showSpotList);

  /* ================= 地圖管理器 ================= */
  const mapManager = createMapManager({
    onSelectSpot: (spotId) => showSpotDetail(spotId),
    onPickCoords: ({ lat, lng }) => {
      draftReportCoords = { lat, lng, label: `地圖選點 (${lat.toFixed(4)}, ${lng.toFixed(4)})` };
      updateCoordStatusText();
      document.getElementById("pick-mode-banner")?.classList.add("hidden");
      document.getElementById("report-drawer")?.classList.remove("hidden");
      showToast("已鎖定座標，警示點送出時將自動模糊 30–50m");
    }
  });
  mapManager.init();

  /* ================= Vespa Chameleon Theme & State Sync ================= */
  function renderVespaUI(build, gCount) {
    activeVespa = build;
    // Repaint the entire SafePride UI to match the user's chosen Vespa livery
    applyChameleonTheme(build);

    const setTxt = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };
    const setBg = (id, bg) => { const el = document.getElementById(id); if (el) el.style.background = bg; };

    setBg("topbar-vespa-swatch", build.liveryCss);
    setTxt("topbar-vespa-label", `${build.modelShort} · ${build.plate}`);

    setBg("hero-livery-bar", build.liveryCss);
    const hSvg = document.getElementById("hero-vespa-svg");
    if (hSvg) hSvg.innerHTML = renderVespaAvatarSvg(build.liveryColors, 32);
    setTxt("hero-vespa-model", build.modelLabel);
    setTxt("hero-vespa-plate", build.plate);
    setTxt("hero-vespa-price", build.totalFormatted);

    setBg("vb-swatch", build.liveryCss);
    setTxt("vb-label", `${build.modelShort} · ${build.plate}`);
    setTxt("vb-price", build.totalFormatted);

    setBg("pp-livery-banner", build.liveryCss);
    const ppSvg = document.getElementById("pp-vespa-svg");
    if (ppSvg) ppSvg.innerHTML = renderVespaAvatarSvg(build.liveryColors, 54);
    setTxt("pp-model-name", build.modelLabel);
    setTxt("pp-plate", build.plate);
    setTxt("pp-livery-name", build.liveryLabel);
    setTxt("pp-caliper", build.caliperLabel);
    setTxt("pp-shock", build.shockLabel);
    setTxt("pp-exhaust", build.exhaustLabel);
    setTxt("pp-garage-count", `${gCount} / 12 台`);
    setTxt("pp-total", build.totalFormatted);

    setBg("rt-livery-dot", build.liveryCss);
    setTxt("rt-plate", build.plate);

    comingOut?.syncVespaCard(build);
    mapManager.updateVespaMarker(build);
  }

  const vespaWatcher = watchVespaBuild(renderVespaUI);
  window.addEventListener("focus", () => vespaWatcher.refresh());

  /* ================= SOS 工具箱 ================= */
  const sosTools = initSosTools({
    mapManager,
    getSpots: () => getVisibleSpots(),
    openModal,
    showToast
  });

  /* ================= 分頁切換 ================= */
  function stopVespaPolling() {
    if (vespaPollTimer) { clearInterval(vespaPollTimer); vespaPollTimer = 0; }
  }

  function switchView(viewName) {
    currentView = viewName;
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
      stopVespaPolling();
      mapManager.invalidateSize();
      mapManager.updateVespaMarker(activeVespa);
    } else if (viewName === "vespa") {
      if (!vespaFrameLoaded) {
        const frame = document.getElementById("vespa-studio-frame");
        if (frame) frame.src = "./vespa/index.html";
        vespaFrameLoaded = true;
      }
      // Same-origin live sync while the user edits paint/model inside the iframe
      stopVespaPolling();
      vespaPollTimer = setInterval(() => vespaWatcher.refresh(), 800);
    } else {
      stopVespaPolling();
      if (viewName === "passport") renderPassportView();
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
    const updated = vespaWatcher.forceRefresh();
    switchView("map");
    showToast(`已同步 ${updated.modelShort} · ${updated.liveryShort}`);
  });
  document.getElementById("pp-ride-map-btn")?.addEventListener("click", () => {
    switchView("map");
    triggerRouteAndRide();
  });

  /* ================= 地圖介面渲染 ================= */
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
    if (dEl) dEl.textContent = formatDistance(bestDist);
    if (navEl) navEl.href = getGoogleMapsNavUrl(best.lat, best.lng);
  }

  function renderSpotInspector() {
    const visible = getVisibleSpots();
    const spot = visible.find((s) => s.id === profile.selectedSpotId) || visible[0];
    if (!spot) return;

    const derived = deriveSpotStatus(spot);
    const origin = mapManager.getUserLocation() || APP_CONFIG.fallbackOrigin;
    const dist = calcDistanceMeters(origin.lat, origin.lng, spot.lat, spot.lng);

    const bEl = document.getElementById("pi-badge");
    const privEl = document.getElementById("pi-privacy-note");
    if (bEl) {
      if (spot.type === "friendly") {
        bEl.className = "status-tag friendly";
        bEl.textContent = "友善亮燈守護";
        privEl?.classList.add("hidden");
      } else if (derived.trustState === "pending_verify") {
        bEl.className = "status-tag pending";
        bEl.textContent = `待確認 (${spot.confirmations}/${APP_CONFIG.confirmThreshold})`;
        privEl?.classList.remove("hidden");
      } else {
        bEl.className = "status-tag warning";
        bEl.textContent = derived.expired ? "歷史提醒" : "暗處提醒";
        privEl?.classList.remove("hidden");
      }
    }

    const setTxt = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };
    setTxt("pi-distance", `約 ${formatDistance(dist)}`);
    setTxt("pi-title", spot.name);
    setTxt("pi-address", spot.address || spot.zone);
    setTxt("pi-desc", spot.desc);

    const navEl = document.getElementById("pi-nav-link");
    if (navEl) navEl.href = getGoogleMapsNavUrl(spot.lat, spot.lng);

    const vBtn = document.getElementById("verify-pin-btn");
    if (vBtn) {
      const done = profile.confirmedSpotIds.includes(spot.id);
      vBtn.textContent = done ? `已確認 (${spot.confirmations})` : `確認資訊 (${spot.confirmations})`;
    }

    const coBtn = document.getElementById("detail-practice-co-btn");
    if (coBtn) {
      if (spot.type === "friendly") {
        coBtn.classList.remove("hidden");
        coBtn.textContent = spot.talkFriendly ? "演練出櫃對話" : "先練破冰對話";
      } else {
        coBtn.classList.add("hidden");
      }
    }
  }

  function inferPersonaForSpot(spot) {
    if (!spot) return "mom";
    if (spot.id === "seed-ximen-redhouse" || spot.id === "seed-rainbow-six") return "friend";
    if (spot.id === "seed-gin-gin") return "sibling";
    if (spot.id === "seed-shilin-mrt") return "grandma";
    if (spot.id === "seed-pccu-counseling") return "dad";
    return "mom";
  }

  document.getElementById("detail-safe-route-btn")?.addEventListener("click", () => handleToggleRoute(true));
  document.getElementById("detail-practice-co-btn")?.addEventListener("click", () => {
    const spot = spots.find((s) => s.id === profile.selectedSpotId);
    const persona = inferPersonaForSpot(spot);
    comingOut?.openPersona(persona);
    switchView("comingout");
    showToast("已開啟出櫃模擬對話練習");
  });

  function applyMapFilter(nextFilter) {
    mapFilter = nextFilter;
    document.querySelectorAll("#map-filter-bar .f-pill").forEach((b) => {
      b.classList.toggle("active", b.dataset.filter === nextFilter);
    });
    renderMapUI();
  }

  function renderMapUI() {
    const visible = getVisibleSpots();
    const filtered = getFilteredSpots();
    const setTxt = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };
    setTxt("cnt-all", String(visible.length));
    setTxt("cnt-friendly", String(visible.filter((s) => s.type === "friendly").length));
    setTxt("cnt-talk", String(visible.filter((s) => s.type === "friendly" && s.talkFriendly).length));
    setTxt("cnt-warning", String(visible.filter((s) => s.type === "warning").length));
    setTxt("map-list-count", String(filtered.length));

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
          <span class="sr-cnt">${s.confirmations}</span>
        </button>`;
      }).join("");

      listEl.querySelectorAll(".spot-row").forEach((btn) => {
        btn.addEventListener("click", () => showSpotDetail(btn.dataset.spotId));
      });
    }
  }

  /* ================= 安全路線與騎乘預演 ================= */
  async function handleToggleRoute(forceState) {
    const selected = spots.find((s) => s.id === profile.selectedSpotId) || null;
    const res = await mapManager.toggleSafeRoute(getVisibleSpots(), selected, forceState);
    const btn = document.getElementById("toggle-safe-route-btn");
    const banner = document.getElementById("route-summary-banner");

    if (!res.active) {
      document.getElementById("ride-telemetry-hud")?.classList.add("hidden");
      if (btn) btn.textContent = "規劃安全路線";
      banner?.classList.add("hidden");
      return res;
    }

    if (btn) btn.textContent = "清除路線";
    if (banner) {
      banner.classList.remove("hidden");
      banner.textContent = `前往「${res.destSpot.name.replace(/（.*）/, "")}」· ${formatDistance(res.distanceMeters)}，避開 ${res.avoidedWarnings} 處提醒區`;
    }
    showToast(`安全路線已規劃（${formatDistance(res.distanceMeters)}）`);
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
      if (p.done) showToast(`已抵達「${p.destName.replace(/（.*）/, "")}」`);
    });
    if (started) showToast(`${activeVespa.plate} 正沿安全路線行駛`);
  }

  document.getElementById("toggle-safe-route-btn")?.addEventListener("click", () => handleToggleRoute());
  document.getElementById("start-vespa-ride-btn")?.addEventListener("click", triggerRouteAndRide);
  document.getElementById("rt-stop-btn")?.addEventListener("click", () => {
    mapManager.stopVespaRide();
    document.getElementById("ride-telemetry-hud")?.classList.add("hidden");
  });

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
    const next = mapManager.getMapTheme() === "light" ? "dark" : "light";
    mapManager.setMapTheme(next);
    e.currentTarget.textContent = next === "light" ? "夜間地圖" : "日間地圖";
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
      showToast("已更新目前位置");
    } catch (err) {
      showToast(err.message);
    }
  });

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
      addReward(10, 0, "已確認此據點資訊");
      renderMapUI();
    }
  });

  document.getElementById("flag-pin-btn")?.addEventListener("click", async () => {
    const spot = spots.find((s) => s.id === profile.selectedSpotId);
    if (!spot) return;
    if (profile.flaggedSpotIds.includes(spot.id)) {
      showToast("你已回報過這筆資訊");
      return;
    }
    const res = await dataService.flagSpot(spot.id, "社群回報不實資訊", false);
    if (!res?.ok) { showToast(res?.error || "回報未成功"); return; }
    profile.flaggedSpotIds.push(spot.id);
    saveProfile();
    showToast(res.hidden ? "已達門檻並暫時隱藏" : "已記錄回報異常");
    renderMapUI();
  });

  /* ================= 匿名回報抽屜 ================= */
  function updateCoordStatusText() {
    const el = document.getElementById("rep-coord-status");
    if (el) el.textContent = draftReportCoords ? draftReportCoords.label : "使用所選區域預設座標";
  }

  function renderReportTypes() {
    const grid = document.getElementById("report-type-grid");
    const priv = document.getElementById("rep-privacy-pill");
    if (!grid) return;
    grid.innerHTML = REPORT_TYPES.map((t, i) => `
      <button type="button" class="rt-btn ${i === currentReportTypeIdx ? "active" : ""}" data-idx="${i}">
        ${escapeHtml(stripEmoji(t.label))}
      </button>`).join("");
    grid.querySelectorAll(".rt-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentReportTypeIdx = Number(btn.dataset.idx);
        renderReportTypes();
      });
    });
    const rt = REPORT_TYPES[currentReportTypeIdx];
    if (priv) {
      priv.textContent = rt.needsBlur
        ? "送出時自動隨機偏移 30–50 公尺；滿 3 人確認才轉正式提醒、30 天自動到期。"
        : "友善空間將以精確座標標記，方便同學導航前往。";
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
      showToast(res?.error || "回報送出失敗");
      return;
    }

    spots.unshift(res.spot);
    const bm = res.blurMeters || res.offsetMeters || 0;
    profile.userReports.unshift({
      id: res.spot.id,
      name: res.spot.name,
      zone: res.spot.zone,
      offsetMeters: bm,
      createdAt: new Date().toLocaleString("zh-TW", { hour12: false })
    });
    if (noteEl) noteEl.value = "";
    draftReportCoords = null;
    mapManager.clearPickedCoords();
    updateCoordStatusText();
    document.getElementById("report-drawer")?.classList.add("hidden");

    unlockBadge("匿名守護通報員");
    addReward(20, 5, typeObj.needsBlur && bm ? `已匿名送出（偏移 ${bm}m）` : "已新增友善據點");
    showSpotDetail(res.spot.id);
  });

  /* ================= 安全應變視圖 ================= */
  function renderScenarios() {
    const pillsEl = document.getElementById("sim-scenario-pills");
    const sitEl = document.getElementById("sim-situation-text");
    const optEl = document.getElementById("sim-options-wrap");
    const guideEl = document.getElementById("sim-guidance-box");
    if (!pillsEl || !sitEl || !optEl) return;

    pillsEl.innerHTML = Object.entries(SCENARIOS).map(([key, sc]) => `
      <button type="button" class="sc-pill ${key === currentScenarioKey ? "active" : ""}" data-sc="${key}">
        ${escapeHtml(stripEmoji(sc.label))}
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
          guideEl.innerHTML = `<strong>${opt.safe ? "建議作法" : "風險提醒"}</strong><p>${escapeHtml(stripEmoji(opt.guidance))}</p>`;
        }
        if (!profile.completedScenarios.includes(currentScenarioKey)) {
          profile.completedScenarios.push(currentScenarioKey);
          unlockBadge("實境應變行動家");
          addReward(0, 10, "已完成此情境演練");
        }
      });
    });
  }

  function renderBystander() {
    const tabsEl = document.getElementById("bystander-tabs");
    const bubEl = document.getElementById("bystander-bubble");
    const scrEl = document.getElementById("bystander-script");
    if (!tabsEl) return;

    tabsEl.innerHTML = Object.entries(BYSTANDER_GUIDES).map(([key, item]) => {
      const clean = stripEmoji(item.label).replace(/^\d+\.\s*/, "");
      return `<button type="button" class="byst-btn ${key === currentBystanderKey ? "active" : ""}" data-bk="${key}">${escapeHtml(clean.split(" ")[0])}</button>`;
    }).join("");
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
      addReward(0, 5, "已複製金句");
    } else {
      showToast("已複製金句");
    }
  });

  document.getElementById("shield-fake-call-btn")?.addEventListener("click", () => sosTools.startFakeCallCountdown("室友小安"));
  document.getElementById("shield-share-loc-btn")?.addEventListener("click", () => sosTools.shareLiveLocation());

  document.getElementById("copy-1999-btn")?.addEventListener("click", async () => {
    const sel = spots.find((s) => s.id === profile.selectedSpotId) || null;
    const tmpl = dataService.build1999Template(sel);
    try { await navigator.clipboard.writeText(tmpl); } catch { /* ignore */ }
    openModal("1999 市政報修範本（已複製）", `<div class="sos-share-box">${escapeHtml(tmpl).replace(/\n/g, "<br/>")}</div>`);
  });

  /* ================= 護照視圖 ================= */
  function renderPassportView() {
    const setTxt = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };
    const coSum = getComingOutSummary();
    setTxt("me-coins", String(profile.coins));
    setTxt("me-gems", String(profile.gems));
    setTxt("me-co-done", `${coSum.completedCount}/${coSum.totalPersonas}`);
    setTxt("me-co-ready", `${coSum.readinessPct}%`);
    setTxt("me-report-count", String(profile.userReports.length));
    setTxt("kpi-petition-count", String(petitionCount));

    document.querySelectorAll("#hud-avatar-switcher .av-btn").forEach((btn) => {
      btn.classList.toggle("active", Number(btn.dataset.av) === profile.avatarIndex);
    });

    const bGrid = document.getElementById("me-badges-grid");
    if (bGrid) {
      bGrid.innerHTML = profile.badges.map((b) => `<span class="badge-chip">${escapeHtml(b)}</span>`).join("");
    }

    const rList = document.getElementById("me-reports-list");
    if (rList) {
      rList.innerHTML = profile.userReports.length
        ? profile.userReports.map((r) => `
            <div class="rh-item">
              <strong>${escapeHtml(r.name)}</strong>
              <small>${escapeHtml(r.zone)}${r.offsetMeters ? ` · 偏移 ${r.offsetMeters}m` : ""} · ${escapeHtml(r.createdAt || "")}</small>
            </div>`).join("")
        : "<div>尚未提交任何匿名回報。</div>";
    }
  }

  document.querySelectorAll("#hud-avatar-switcher .av-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      profile.avatarIndex = Number(btn.dataset.av);
      saveProfile();
      renderPassportView();
    });
  });

  document.getElementById("petition-btn")?.addEventListener("click", async () => {
    if (profile.petitioned) {
      showToast("你已參與過本次連署");
      return;
    }
    const res = await dataService.submitPetition(profile.petitioned);
    if (!res?.ok) { showToast(res?.error || "連署未成功"); return; }
    petitionCount = Number(res?.count || petitionCount + 1);
    profile.petitioned = true;
    unlockBadge("校園點燈連署人");
    addReward(15, 0, "已參與文大暗巷照明連署");
  });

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

  /* ================= 啟動 ================= */
  sosTools.bindEvents();
  comingOut = initComingOutModule({
    onNavigateMap: ({ filter, flyTo } = {}) => {
      switchView("map");
      if (filter) applyMapFilter(filter);
      if (flyTo) mapManager.flyToZone(flyTo.lat, flyTo.lng, flyTo.zoom || 15);
    },
    onPlanRouteToSpot: async ({ spotId, autoRide } = {}) => {
      switchView("map");
      applyMapFilter("all");
      if (spotId) showSpotDetail(spotId);
      const r = await handleToggleRoute(true);
      if (autoRide && r?.active) {
        await triggerRouteAndRide();
      }
    },
    onSwitchView: switchView,
    renderVespaSvg: renderVespaAvatarSvg,
    onReward: addReward,
    onUnlockBadge: unlockBadge,
    onProgressChange: renderPassportView,
    showToast,
    openModal
  });
  comingOut.syncVespaCard(activeVespa);
  renderReportTypes();
  renderScenarios();
  renderBystander();
  renderPassportView();

  spots = await dataService.fetchSpots();
  petitionCount = Number((await dataService.fetchPetitionCount()) || 128);
  renderMapUI();
  mapManager.updateVespaMarker(activeVespa);
  renderPassportView();
  if (currentView === "vespa") vespaWatcher.refresh();
});
