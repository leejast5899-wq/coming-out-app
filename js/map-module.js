import { APP_CONFIG } from "./config.js";
import { deriveSpotStatus } from "./data-service.js";
import { renderVespaAvatarSvg } from "./vespa-bridge.js";

const OSM_URL = "https://tile.openstreetmap.org/{z}/{x}/{y}.png";
const ESRI_FALLBACK_URL = "https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}";

export function calcDistanceMeters(lat1, lng1, lat2, lng2) {
  const R = 6371000;
  const toRad = (deg) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c);
}

export function formatDistance(meters) {
  if (!Number.isFinite(meters)) return "";
  if (meters < 1000) return `${meters} m`;
  return `${(meters / 1000).toFixed(1)} km`;
}

export function getGoogleMapsNavUrl(lat, lng) {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${lat},${lng}`)}&travelmode=walking`;
}

// Crisp minimalist 1.75px stroke SVG icons for editorial map pins (zero emojis)
function getFriendlySvg(subType) {
  switch (subType) {
    case "police":
      return '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.5l7.5 3v5.5c0 5-3.4 9.2-7.5 10.5C7.9 20.2 4.5 16 4.5 11V5.5L12 2.5z"/><path d="M9.5 12l1.8 1.8 3.6-3.8"/></svg>';
    case "convenience_24h":
      return '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9l1.4-4.5h13.2L20 9"/><path d="M5 9v10.5h14V9"/><path d="M9.5 19.5V14h5v5.5"/></svg>';
    case "campus_support":
      return '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10l9-5 9 5-9 5-9-5z"/><path d="M7 12.2v4.2c0 1.4 2.2 2.6 5 2.6s5-1.2 5-2.6v-4.2"/></svg>';
    case "ngo":
      return '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8"/><path d="M8.5 14a3.5 3.5 0 0 1 7 0"/><path d="M12 7v2"/></svg>';
    default:
      return '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2"/></svg>';
  }
}

function createSpotDivIcon(spot, isSelected) {
  const L = window.L;
  const derived = deriveSpotStatus(spot);
  const selectedClass = isSelected ? "is-selected" : "";
  const expiredClass = derived.expired ? "is-expired" : "";

  if (spot.type === "friendly") {
    return L.divIcon({
      className: "sp-div-icon",
      html: `<div class="sp-pin friendly ${selectedClass}">${getFriendlySvg(spot.subType)}</div>`,
      iconSize: [34, 34],
      iconAnchor: [17, 17]
    });
  }

  if (derived.trustState === "pending_verify") {
    return L.divIcon({
      className: "sp-div-icon",
      html: `<div class="sp-pin warning-pending ${selectedClass} ${expiredClass}"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M9.5 9.2a2.6 2.6 0 1 1 4.2 2c-.9.7-1.7 1.3-1.7 2.5"/><circle cx="12" cy="17.5" r="1" fill="currentColor" stroke="none"/></svg></div>`,
      iconSize: [32, 32],
      iconAnchor: [16, 16]
    });
  }

  return L.divIcon({
    className: "sp-div-icon",
    html: `<div class="sp-pin warning-confirmed ${selectedClass} ${expiredClass}"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 7v6.5"/><circle cx="12" cy="17.2" r="1" fill="currentColor" stroke="none"/></svg></div>`,
    iconSize: [34, 34],
    iconAnchor: [17, 17]
  });
}

function createVespaRiderIcon(build) {
  const L = window.L;
  const svg = renderVespaAvatarSvg(build?.liveryColors, 34);
  const plate = build?.plate || "PRIDE-946";
  const ink = build?.liveryInk || "#3a1a5e";
  return L.divIcon({
    className: "sp-vespa-icon-wrap",
    html: `<div class="sp-vespa-marker" style="--va:${ink}">
      <div class="sp-vespa-disc">${svg}</div>
      <span class="sp-vespa-plate">${plate}</span>
    </div>`,
    iconSize: [74, 62],
    iconAnchor: [37, 30]
  });
}

function buildFallbackCampusRoute(origin, destination) {
  const spine = [
    [25.1373, 121.5413],
    [25.1365, 121.5422],
    [25.1378, 121.5435],
    [25.1394, 121.5454],
    [25.1392, 121.5458],
    [25.1369, 121.5465]
  ];
  const distToDest = calcDistanceMeters(origin.lat, origin.lng, destination.lat, destination.lng);
  if (distToDest > 2500) {
    return [
      [origin.lat, origin.lng],
      [25.1378, 121.5435],
      [destination.lat, destination.lng]
    ];
  }
  const near = spine.filter(
    ([lat, lng]) =>
      calcDistanceMeters(origin.lat, origin.lng, lat, lng) <= Math.max(480, distToDest + 180)
  );
  const pts = [[origin.lat, origin.lng]];
  near.slice(0, 4).forEach((p) => {
    if (calcDistanceMeters(p[0], p[1], destination.lat, destination.lng) > 40) pts.push(p);
  });
  pts.push([destination.lat, destination.lng]);
  return pts;
}

export function createMapManager({ onSelectSpot, onPickCoords }) {
  const L = typeof window !== "undefined" ? window.L : null;
  let mainMap = null;
  let tileLayer = null;
  let mapTheme = "light"; // Default daylight archival warm-paper map
  let pinLayer = null;
  let blurLayer = null;
  let routeLayer = null;
  let userLayer = null;
  let pickLayer = null;
  let vespaLayer = null;
  let vespaMarker = null;

  let userLocation = null;
  let pickedCoords = null;
  let pickMode = false;
  let pickShowBlur = true;
  let routeActive = false;
  let lastRouteCoords = null;
  let lastRouteMeta = null;
  let rideRaf = 0;
  let isRiding = false;

  function applyTiles(theme = "light") {
    if (!mainMap || !L) return;
    mapTheme = theme === "dark" ? "dark" : "light";
    const mapEl = document.getElementById("main-leaflet-map");
    if (mapEl) {
      mapEl.classList.toggle("theme-paper-tiles", mapTheme === "light");
      mapEl.classList.toggle("theme-night-tiles", mapTheme === "dark");
    }
    if (tileLayer) {
      mainMap.removeLayer(tileLayer);
      tileLayer = null;
    }
    let switchedFallback = false;
    const layer = L.tileLayer(OSM_URL, {
      attribution: "&copy; OpenStreetMap contributors",
      maxZoom: 19
    });
    layer.on("tileerror", () => {
      if (switchedFallback) return;
      switchedFallback = true;
      const alt = L.tileLayer(ESRI_FALLBACK_URL, {
        attribution: "&copy; Esri",
        maxZoom: 18
      });
      alt.addTo(mainMap);
      if (tileLayer === layer) mainMap.removeLayer(layer);
      tileLayer = alt;
    });
    layer.addTo(mainMap);
    tileLayer = layer;
  }

  function init() {
    if (!L) {
      const el = document.getElementById("main-leaflet-map");
      if (el) {
        el.innerHTML = `<div class="map-offline-fallback">地圖套件尚未載入，目前可先使用「3D 改車」、「安全應變」與緊急專線。</div>`;
      }
      return false;
    }
    const el = document.getElementById("main-leaflet-map");
    if (!el) return false;

    mainMap = L.map(el, {
      center: APP_CONFIG.defaultCenter,
      zoom: APP_CONFIG.defaultZoom,
      zoomControl: false
    });
    L.control.zoom({ position: "bottomright" }).addTo(mainMap);
    applyTiles("light");

    blurLayer = L.layerGroup().addTo(mainMap);
    routeLayer = L.layerGroup().addTo(mainMap);
    pinLayer = L.layerGroup().addTo(mainMap);
    userLayer = L.layerGroup().addTo(mainMap);
    pickLayer = L.layerGroup().addTo(mainMap);
    vespaLayer = L.layerGroup().addTo(mainMap);

    mainMap.on("click", (e) => {
      if (!pickMode) return;
      const { lat, lng } = e.latlng;
      setPickedCoords(lat, lng, pickShowBlur);
      pickMode = false;
      updatePickCursor();
      if (typeof onPickCoords === "function") {
        onPickCoords({ lat, lng, source: "map" });
      }
    });

    return true;
  }

  function setMapTheme(theme) {
    applyTiles(theme);
    return mapTheme;
  }

  function updatePickCursor() {
    const el = document.getElementById("main-leaflet-map");
    if (el) el.classList.toggle("pick-mode-active", pickMode);
  }

  function setPickMode(enabled, showBlur = true) {
    pickMode = Boolean(enabled);
    pickShowBlur = Boolean(showBlur);
    updatePickCursor();
  }

  function setPickedCoords(lat, lng, showBlur = true) {
    pickedCoords = { lat: Number(lat.toFixed(6)), lng: Number(lng.toFixed(6)) };
    if (!pickLayer || !L) return;
    pickLayer.clearLayers();
    if (showBlur) {
      L.circle([pickedCoords.lat, pickedCoords.lng], {
        radius: 42,
        color: "#c84b31",
        weight: 1.5,
        dashArray: "5 5",
        fillColor: "#c84b31",
        fillOpacity: 0.14
      }).addTo(pickLayer);
    }
    const marker = L.marker([pickedCoords.lat, pickedCoords.lng], {
      icon: L.divIcon({
        className: "sp-div-icon",
        html: `<div class="sp-pin draft-pick"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 20s7-6 7-11a7 7 0 1 0-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="9" r="2.2"/></svg></div>`,
        iconSize: [34, 34],
        iconAnchor: [17, 17]
      })
    });
    marker.bindTooltip(showBlur ? "回報選點（送出自動偏移 30–50m）" : "友善空間精確座標", { direction: "top" });
    marker.addTo(pickLayer);
  }

  function clearPickedCoords() {
    pickedCoords = null;
    if (pickLayer) pickLayer.clearLayers();
  }

  function renderMarkers({ spots, selectedSpotId }) {
    if (!L || !pinLayer || !blurLayer) return;
    pinLayer.clearLayers();
    blurLayer.clearLayers();

    (spots || []).forEach((spot) => {
      const derived = deriveSpotStatus(spot);
      if (spot.type === "warning") {
        const isPending = derived.trustState === "pending_verify";
        const col = isPending ? "#b87c1e" : "#c84b31";
        L.circle([spot.lat, spot.lng], {
          radius: 44,
          color: col,
          weight: 1.5,
          dashArray: "5 5",
          fillColor: col,
          fillOpacity: derived.expired ? 0.06 : 0.14
        }).addTo(blurLayer);
      }

      const marker = L.marker([spot.lat, spot.lng], {
        icon: createSpotDivIcon(spot, spot.id === selectedSpotId)
      });
      const badgeText =
        spot.type === "friendly"
          ? "友善亮燈"
          : derived.trustState === "pending_verify"
            ? "待確認 (<3)"
            : "暗處提醒";

      marker.bindTooltip(`${spot.name} · ${badgeText}`, {
        direction: "top",
        offset: [0, -14],
        className: "sp-tooltip"
      });

      marker.on("click", () => {
        if (pickMode) return;
        if (typeof onSelectSpot === "function") onSelectSpot(spot.id);
      });

      marker.addTo(pinLayer);
    });
  }

  function updateVespaMarker(build, coords = null) {
    if (!L || !vespaLayer || !mainMap) return;
    const pos = coords || (userLocation ? [userLocation.lat, userLocation.lng] : [APP_CONFIG.fallbackOrigin.lat, APP_CONFIG.fallbackOrigin.lng]);
    if (vespaMarker) {
      vespaMarker.setIcon(createVespaRiderIcon(build));
      if (!isRiding) vespaMarker.setLatLng(pos);
    } else {
      vespaMarker = L.marker(pos, {
        icon: createVespaRiderIcon(build),
        zIndexOffset: 900
      }).addTo(vespaLayer);
    }
  }

  function focusSpot(spot, zoom = 17) {
    if (!spot || !mainMap) return;
    mainMap.setView([spot.lat, spot.lng], Math.max(mainMap.getZoom(), zoom), { animate: true });
  }

  function flyToZone(lat, lng, zoom = 16) {
    if (!mainMap) return;
    mainMap.flyTo([lat, lng], zoom, { duration: 0.7 });
  }

  function invalidateSize() {
    if (!mainMap) return;
    requestAnimationFrame(() => {
      setTimeout(() => mainMap.invalidateSize(), 60);
    });
  }

  function renderUserMarker() {
    if (!L || !userLayer || !userLocation) return;
    userLayer.clearLayers();
    L.circle([userLocation.lat, userLocation.lng], {
      radius: Math.min(120, Math.max(20, userLocation.accuracy || 35)),
      color: "#1d4ed8",
      fillColor: "#1d4ed8",
      fillOpacity: 0.12,
      weight: 1.5
    }).addTo(userLayer);
    L.circleMarker([userLocation.lat, userLocation.lng], {
      radius: 6.5,
      color: "#ffffff",
      weight: 2.5,
      fillColor: "#1d4ed8",
      fillOpacity: 1
    })
      .bindTooltip("目前位置", { direction: "top", className: "sp-tooltip" })
      .addTo(userLayer);
  }

  function locateUser({ flyTo = true } = {}) {
    return new Promise((resolve, reject) => {
      if (typeof navigator === "undefined" || !navigator.geolocation) {
        reject(new Error("此瀏覽器不支援定位功能"));
        return;
      }
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          userLocation = {
            lat: Number(pos.coords.latitude.toFixed(6)),
            lng: Number(pos.coords.longitude.toFixed(6)),
            accuracy: Math.round(pos.coords.accuracy || 30)
          };
          renderUserMarker();
          if (flyTo && mainMap) {
            mainMap.flyTo([userLocation.lat, userLocation.lng], 17, { duration: 0.65 });
          }
          resolve(userLocation);
        },
        (err) => {
          let msg = "無法取得定位，已以文化大學華岡校區為中心";
          if (err && err.code === 1) msg = "未開啟定位權限，可使用「點地圖選點」或直接瀏覽";
          reject(new Error(msg));
        },
        { enableHighAccuracy: true, timeout: 8000, maximumAge: 30000 }
      );
    });
  }

  function stopVespaRide() {
    if (rideRaf) {
      cancelAnimationFrame(rideRaf);
      rideRaf = 0;
    }
    isRiding = false;
  }

  function clearRoutes() {
    stopVespaRide();
    routeActive = false;
    lastRouteCoords = null;
    lastRouteMeta = null;
    if (routeLayer) routeLayer.clearLayers();
  }

  function drawRoutePolyline(coords, isFallback) {
    if (!L || !mainMap || !routeLayer) return;
    routeLayer.clearLayers();
    // Subtle crisp white casing for legibility on both paper and night maps
    L.polyline(coords, {
      color: "#ffffff",
      weight: 9,
      opacity: 0.85,
      lineCap: "round",
      lineJoin: "round"
    }).addTo(routeLayer);
    const poly = L.polyline(coords, {
      color: "#146c43",
      weight: 4.5,
      opacity: 0.96,
      dashArray: isFallback ? "9 8" : "10 6",
      lineCap: "round",
      className: "sp-route-dash"
    }).addTo(routeLayer);
    try {
      mainMap.fitBounds(poly.getBounds(), { padding: [96, 96], maxZoom: 17 });
    } catch {
      // ignore bounds error
    }
  }

  async function toggleSafeRoute(spots, selectedSpot, forceState) {
    const nextState = typeof forceState === "boolean" ? forceState : !routeActive;
    if (!nextState) {
      clearRoutes();
      return { active: false };
    }

    const origin = userLocation
      ? { lat: userLocation.lat, lng: userLocation.lng, label: "你的目前位置" }
      : APP_CONFIG.fallbackOrigin;

    const friendlySpots = spots.filter((s) => s.type === "friendly");
    if (!friendlySpots.length) {
      return { active: false, error: "目前沒有可導航的友善據點" };
    }

    let destination = null;
    if (selectedSpot && selectedSpot.type === "friendly") {
      const d = calcDistanceMeters(origin.lat, origin.lng, selectedSpot.lat, selectedSpot.lng);
      if (d <= 6000 && d > 30) destination = selectedSpot;
    }
    if (!destination) {
      destination =
        friendlySpots.find((s) => s.id === "seed-711-pccu") ||
        friendlySpots.find((s) => s.id === "seed-police-shanzihou") ||
        friendlySpots[0];
    }

    const warningSpots = spots.filter((s) => s.type === "warning");
    let routeCoords = null;
    let distanceMeters = calcDistanceMeters(origin.lat, origin.lng, destination.lat, destination.lng);
    let durationMinutes = Math.max(1, Math.round(distanceMeters / 75));
    let fallbackUsed = false;

    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 3200);
      const url = `${APP_CONFIG.osrmFootUrl}/${origin.lng},${origin.lat};${destination.lng},${destination.lat}?overview=full&geometries=geojson`;
      const res = await fetch(url, { signal: ctrl.signal });
      clearTimeout(timer);
      if (!res.ok) throw new Error("OSRM error");
      const json = await res.json();
      const route = json?.routes?.[0];
      if (!route?.geometry?.coordinates?.length) throw new Error("No route");
      routeCoords = route.geometry.coordinates.map(([lng, lat]) => [lat, lng]);
      distanceMeters = Math.round(route.distance || distanceMeters);
      durationMinutes = Math.max(1, Math.round((route.duration || durationMinutes * 60) / 60));
    } catch {
      fallbackUsed = true;
      routeCoords = buildFallbackCampusRoute(origin, destination);
    }

    let nearbyWarnings = 0;
    warningSpots.forEach((w) => {
      const near = routeCoords.some(([lat, lng]) => calcDistanceMeters(lat, lng, w.lat, w.lng) <= 80);
      if (near) nearbyWarnings += 1;
    });

    routeActive = true;
    lastRouteCoords = routeCoords;
    lastRouteMeta = {
      originLabel: origin.label,
      destSpot: destination,
      distanceMeters,
      durationMinutes,
      nearbyWarnings,
      avoidedWarnings: Math.max(0, warningSpots.length - nearbyWarnings),
      fallbackUsed
    };
    drawRoutePolyline(routeCoords, fallbackUsed);

    return { active: true, ...lastRouteMeta };
  }

  function startVespaRide(vespaBuild, onProgress) {
    if (!L || !mainMap || !lastRouteCoords || lastRouteCoords.length < 2) return false;
    stopVespaRide();
    updateVespaMarker(vespaBuild, lastRouteCoords[0]);
    isRiding = true;

    const cum = [0];
    for (let i = 1; i < lastRouteCoords.length; i++) {
      cum.push(
        cum[i - 1] +
          calcDistanceMeters(
            lastRouteCoords[i - 1][0],
            lastRouteCoords[i - 1][1],
            lastRouteCoords[i][0],
            lastRouteCoords[i][1]
          )
      );
    }
    const totalLen = Math.max(1, cum[cum.length - 1]);
    const durationMs = 12000;
    const t0 = performance.now();

    const step = (now) => {
      if (!isRiding) return;
      const p = Math.min(1, (now - t0) / durationMs);
      const targetD = p * totalLen;

      let seg = 0;
      while (seg < cum.length - 2 && cum[seg + 1] < targetD) seg++;
      const segLen = Math.max(0.001, cum[seg + 1] - cum[seg]);
      const f = Math.max(0, Math.min(1, (targetD - cum[seg]) / segLen));
      const lat = lastRouteCoords[seg][0] + (lastRouteCoords[seg + 1][0] - lastRouteCoords[seg][0]) * f;
      const lng = lastRouteCoords[seg][1] + (lastRouteCoords[seg + 1][1] - lastRouteCoords[seg][1]) * f;

      if (vespaMarker) vespaMarker.setLatLng([lat, lng]);
      if (typeof onProgress === "function") {
        onProgress({
          progressPct: Math.round(p * 100),
          remainingMeters: Math.max(0, Math.round(totalLen * (1 - p))),
          destName: lastRouteMeta?.destSpot?.name || "友善亮燈據點",
          avoidedWarnings: lastRouteMeta?.avoidedWarnings ?? 2,
          done: p >= 1
        });
      }

      if (p < 1) {
        rideRaf = requestAnimationFrame(step);
      } else {
        isRiding = false;
        rideRaf = 0;
      }
    };

    rideRaf = requestAnimationFrame(step);
    return true;
  }

  return {
    init,
    setMapTheme,
    getMapTheme: () => mapTheme,
    renderMarkers,
    updateVespaMarker,
    focusSpot,
    flyToZone,
    invalidateSize,
    locateUser,
    setPickMode,
    isPickMode: () => pickMode,
    setPickedCoords,
    clearPickedCoords,
    getPickedCoords: () => pickedCoords,
    getUserLocation: () => userLocation,
    isRouteActive: () => routeActive,
    isRiding: () => isRiding,
    toggleSafeRoute,
    startVespaRide,
    stopVespaRide,
    clearRoutes,
    hasLastRoute: () => Boolean(lastRouteCoords)
  };
}
