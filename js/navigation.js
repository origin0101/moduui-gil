// js/navigation.js
// 보행 취약점(계단, 급경사, 단차, 노면 불량 등)을 고려한 배리어프리 길찾기 엔진

const NavigationEngine = {
  currentRouteLayer: null,
  hazardMarkersLayer: null,
  startMarker: null,
  destMarker: null,
  activeRouteType: "barrier_free", // 'barrier_free' (무장애 안전경로) or 'shortest' (최단경로)
  currentDestination: null,
  currentOrigin: null,

  isCollapsed: false,

  init() {
    MapEngine.map.createPane('entrancePane');
    MapEngine.map.getPane('entrancePane').style.zIndex = 650;
    this.hazardMarkersLayer = L.layerGroup().addTo(MapEngine.map);
    this.currentRouteLayer = L.layerGroup().addTo(MapEngine.map);
  },

  // 특정 시설에 대한 길찾기 시작
  startNavigation(facility) {
    if (!facility) return;
    this.currentDestination = facility;
    
    this.routeRequestId = (this.routeRequestId || 0) + 1;
    this.currentOrigin = null;
    if (typeof FiltersManager !== "undefined" && FiltersManager.selectedDisabilityTypes.has("visual")) this.setRouteType("barrier_free");
    this.clearMapRoute();
    // 우측 상세 패널이 열려있다면 지도를 넓게 볼 수 있도록 닫기
    if (typeof DetailsPanel !== "undefined" && DetailsPanel.close) {
      DetailsPanel.close();
    }

    // 길찾기 플로팅 패널 열기 및 경로 렌더링
    this.openModal();
    setMainNavigation(2);
    if (typeof showToast === "function") {
      showToast(`[${facility.name}] 보행 경로를 조회합니다. 접근성은 확인이 필요합니다.`);
    }
  },

  searchOrigin() {
    const query = document.getElementById("nav-origin-search").value.trim().toLowerCase();
    const results = document.getElementById("nav-origin-results");
    const status = document.getElementById("nav-origin-status");
    results.replaceChildren();
    if (!query) { status.textContent = "검색할 시설명이나 주소를 입력하세요."; return; }
    const normalize = value => value.toLowerCase().replace(/\s+/g, "");
    const stationMatches = SUBWAY_EXITS.filter(x => normalize(x.name).includes(normalize(query))).map(x => ({...x, address: "지하철 출구 · 공공데이터", id: "subway"}));
    const locations = [...stationMatches, ...getFacilitiesData().filter(f => !String(f.id).startsWith("user-fac-") && Number.isFinite(Number(f.lat)) && Number.isFinite(Number(f.lng)) && `${f.name} ${f.address}`.toLowerCase().includes(query))].sort((a, b) => a.name.localeCompare(b.name, "ko", { numeric: true }) || a.address.localeCompare(b.address, "ko", { numeric: true })).slice(0, 30);
    status.textContent = locations.length ? `역 출구·등록 시설 ${locations.length}건 (최대 30건)` : "역 출구와 등록 시설에서 검색 결과가 없습니다. 다른 검색어나 현위치를 이용하세요.";
    locations.forEach(f => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "block w-full text-left text-xs p-2 border-b hover:bg-blue-50";
      button.textContent = `${f.name} · ${f.address}`;
      button.addEventListener("click", () => this.selectOrigin({name: f.name, lat: Number(f.lat), lng: Number(f.lng)}));
      results.appendChild(button);
    });
  },

  selectOrigin(origin) {
    this.currentOrigin = origin;
    document.getElementById("nav-origin-search").value = origin.name;
    document.getElementById("nav-origin-results").replaceChildren();
    document.getElementById("nav-origin-status").textContent = `출발지: ${origin.name}`;
    this.renderRoute();
  },

  useCurrentLocation() {
    const status = document.getElementById("nav-origin-status");
    if (!navigator.geolocation) { status.textContent = "이 브라우저는 위치 정보를 지원하지 않습니다."; return; }
    status.textContent = "현재 위치를 확인하고 있습니다. 브라우저 위치 권한을 허용해주세요.";
    const destination = this.currentDestination;
    navigator.geolocation.getCurrentPosition(pos => {
      if (this.currentDestination !== destination || document.getElementById("directions-modal").classList.contains("hidden")) return;
      this.selectOrigin({name: "현재 위치", lat: pos.coords.latitude, lng: pos.coords.longitude});
    }, error => {
      if (this.currentDestination !== destination || document.getElementById("directions-modal").classList.contains("hidden")) return;
      status.textContent = error.code === 1 ? "위치 권한이 거부되었습니다. 브라우저 설정을 확인하거나 출발지를 검색하세요." : "현재 위치를 확인하지 못했습니다. 다시 시도하거나 출발지를 검색하세요.";
    }, {enableHighAccuracy: true, timeout: 12000, maximumAge: 30000});
  },

  // 플로팅 패널 최소화/접기 토글
  toggleCollapse() {
    const bodyContainer = document.getElementById("nav-body-container");
    const collapseIcon = document.getElementById("nav-collapse-icon");
    this.isCollapsed = !this.isCollapsed;

    if (bodyContainer) {
      if (this.isCollapsed) {
        bodyContainer.classList.add("hidden");
        if (collapseIcon) {
          collapseIcon.classList.remove("fa-chevron-up");
          collapseIcon.classList.add("fa-chevron-down");
        }
      } else {
        bodyContainer.classList.remove("hidden");
        if (collapseIcon) {
          collapseIcon.classList.remove("fa-chevron-down");
          collapseIcon.classList.add("fa-chevron-up");
        }
      }
    }
  },

  openModal() {
    const modal = document.getElementById("directions-modal");
    if (!modal) return;
    this.previousFocus = document.activeElement;

    // 접힌 상태 초기화
    this.isCollapsed = false;
    const bodyContainer = document.getElementById("nav-body-container");
    const collapseIcon = document.getElementById("nav-collapse-icon");
    if (bodyContainer) bodyContainer.classList.remove("hidden");
    if (collapseIcon) {
      collapseIcon.classList.remove("fa-chevron-down");
      collapseIcon.classList.add("fa-chevron-up");
    }

    const input = document.getElementById("nav-origin-search");
    const results = document.getElementById("nav-origin-results");
    const status = document.getElementById("nav-origin-status");
    input.value = "";
    results.replaceChildren();
    status.textContent = "출발지를 검색하거나 현위치를 선택하세요.";
    document.getElementById("nav-route-summary").textContent = "출발지를 선택하면 경로를 조회합니다.";
    document.getElementById("nav-steps-list").textContent = "";
    document.getElementById("nav-origin-search-btn").onclick = () => this.searchOrigin();
    input.onkeydown = event => { if (event.key === "Enter") { event.preventDefault(); this.searchOrigin(); } };
    document.getElementById("nav-origin-location-btn").onclick = () => this.useCurrentLocation();

    // 도착지 표시
    const destName = document.getElementById("nav-destination-name");
    if (destName) {
      destName.textContent = this.currentDestination.name;
    }

    modal.classList.remove("hidden");
    modal.classList.add("flex");
    input.focus();
  },

  closeModal() {
    const modal = document.getElementById("directions-modal");
    if (modal) {
      modal.classList.add("hidden");
      modal.classList.remove("flex");
    }
    this.routeRequestId = (this.routeRequestId || 0) + 1;
    this.clearMapRoute();
    setMainNavigation(0);
    if (typeof showToast === "function") {
      showToast("길찾기가 종료되었습니다.");
    }
  },

  // Valhalla Polyline6 디코더 (정밀 보행 좌표 디코딩)
  decodePolyline6(str, precision = 6) {
    let index = 0, lat = 0, lng = 0, coordinates = [];
    const factor = Math.pow(10, precision);
    while (index < str.length) {
      let byte = null, shift = 0, result = 0;
      do {
        byte = str.charCodeAt(index++) - 63;
        result |= (byte & 0x1f) << shift;
        shift += 5;
      } while (byte >= 0x20);
      const dLat = ((result & 1) ? ~(result >> 1) : (result >> 1));
      lat += dLat;

      shift = 0; result = 0;
      do {
        byte = str.charCodeAt(index++) - 63;
        result |= (byte & 0x1f) << shift;
        shift += 5;
      } while (byte >= 0x20);
      const dLng = ((result & 1) ? ~(result >> 1) : (result >> 1));
      lng += dLng;

      coordinates.push([lat / factor, lng / factor]);
    }
    return coordinates;
  },

  // 1순위: Valhalla 보행자(인도/횡단보도/계단회피) 전용 라우팅 API 호출
  async fetchValhallaPedestrianRoute(origin, dest, isBarrierFree) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 6000);

    try {
      const payload = {
        locations: [
          { lat: origin.lat, lon: origin.lng },
          { lat: dest.lat, lon: dest.lng }
        ],
        costing: "pedestrian",
        costing_options: {
          pedestrian: {
            walking_speed: isBarrierFree ? 3.5 : 5.1,
            step_penalty: isBarrierFree ? 5000 : 0, // 무장애 경로: 계단/육교 강력 회피
            walkway_factor: 0.6,                    // 인도/보행자 도로 최우선 선호
            sidewalk_factor: 0.7,
            alley_factor: isBarrierFree ? 2.0 : 1.0,
            use_ferry: 0
          }
        },
        directions_options: {
          units: "kilometers"
        }
      };

      const resp = await fetch("https://valhalla1.openstreetmap.de/route", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: controller.signal
      });
      clearTimeout(timeoutId);
      if (!resp.ok) throw new Error("Valhalla response not ok");

      const json = await resp.json();
      if (!json.trip || !json.trip.legs || json.trip.legs.length === 0) {
        throw new Error("No Valhalla legs");
      }

      const leg = json.trip.legs[0];
      const pathCoords = this.decodePolyline6(leg.shape, 6);
      const distanceMeters = Math.round((leg.summary.length || 0.35) * 1000);

      return { pathCoords, distanceMeters, isRealRoad: true, engine: "valhalla-pedestrian" };
    } catch (err) {
      clearTimeout(timeoutId);
      console.warn("Valhalla pedestrian fallback:", err);
      return null;
    }
  },

  // 2순위: FOSSGIS OpenStreetMap 순수 보행자(routed-foot) OSRM API 호출
  async fetchFossgisFootRoute(origin, dest, isBarrierFree) {
    const url = `https://routing.openstreetmap.de/routed-foot/route/v1/driving/${origin.lng},${origin.lat};${dest.lng},${dest.lat}?overview=full&geometries=geojson&steps=true&alternatives=true`;
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000);

    try {
      const resp = await fetch(url, { signal: controller.signal });
      clearTimeout(timeoutId);
      if (!resp.ok) throw new Error("FOSSGIS foot response not ok");
      const json = await resp.json();
      if (!json.routes || json.routes.length === 0) throw new Error("No routes found");

      const route = (isBarrierFree && json.routes.length > 1) ? json.routes[1] : json.routes[0];
      const pathCoords = route.geometry.coordinates.map(([lng, lat]) => [lat, lng]);
      const distanceMeters = Math.round(route.distance);

      return { pathCoords, distanceMeters, isRealRoad: true, engine: "osm-foot" };
    } catch (err) {
      clearTimeout(timeoutId);
      console.warn("FOSSGIS foot fallback:", err);
      return null;
    }
  },

  // 보행자 전용(인도/횡단보도) 통합 라우팅 호출
  async fetchPedestrianRoute(origin, dest, isBarrierFree) {
    // 1. Valhalla 보행자/계단회피 엔진 우선 시도
    let res = await this.fetchValhallaPedestrianRoute(origin, dest, isBarrierFree);
    if (res && res.pathCoords.length >= 2) return res;

    // 2. FOSSGIS OSM 보행자 전용 엔진 차선 시도
    res = await this.fetchFossgisFootRoute(origin, dest, isBarrierFree);
    if (res && res.pathCoords.length >= 2) return res;

    return null;
  },

  // Chaikin 곡선 스무딩 (오프라인/API 실패 시에도 각진 직각선이 되지 않도록 보간)
  smoothPath(coords, iterations = 3) {
    let pts = coords;
    for (let it = 0; it < iterations; it++) {
      if (pts.length < 3) break;
      const next = [pts[0]];
      for (let i = 0; i < pts.length - 1; i++) {
        const p0 = pts[i];
        const p1 = pts[i + 1];
        next.push([0.75 * p0[0] + 0.25 * p1[0], 0.75 * p0[1] + 0.25 * p1[1]]);
        next.push([0.25 * p0[0] + 0.75 * p1[0], 0.25 * p0[1] + 0.75 * p1[1]]);
      }
      next.push(pts[pts.length - 1]);
      pts = next;
    }
    return pts;
  },

  // 경로 데이터 생성 (실제 인도·보행 도로망 + 보행 취약점 및 턴바이턴 포함)
  async generateRouteData(origin, dest, routeType) {
    const isBarrierFree = routeType === "barrier_free";
    const osrmResult = await this.fetchPedestrianRoute(origin, dest, isBarrierFree);

    if (!osrmResult || osrmResult.pathCoords.length < 2) return null;
    return { routeType, isBarrierFree, isRealRoad: true,
      distanceMeters: osrmResult.distanceMeters,
      pathCoords: osrmResult.pathCoords, hazards: [], steps: [] };
  },

  // 경로 및 취약점 렌더링 (비동기 OSRM 도로망 반영)
  async renderRoute() {
    if (!this.currentOrigin || !this.currentDestination) return;

    const summaryCard = document.getElementById("nav-route-summary");
    if (summaryCard) {
      summaryCard.innerHTML = `
        <div class="p-4 rounded-2xl border border-blue-200 bg-blue-50/50 text-center text-xs text-blue-700 font-semibold">
          <i class="fas fa-spinner fa-spin mr-1.5"></i>실제 보행 도로망 기반 경로를 탐색하고 있습니다...
        </div>
      `;
    }

    const requestId = this.routeRequestId = (this.routeRequestId || 0) + 1;
    const data = await this.generateRouteData(
      this.currentOrigin,
      this.currentDestination,
      this.activeRouteType
    );

    if (requestId !== this.routeRequestId) return;
    if (!data) {
      this.clearMapRoute();
      if (summaryCard) summaryCard.textContent = '경로를 불러오지 못했습니다. 외부 지도에서 확인해주세요.';
      document.getElementById('nav-steps-list').textContent = '';
      return;
    }
    // 1. 지도 궤적 & 마커 갱신
    this.drawRouteOnMap(data);

    // 2. 공개 출입구 자료 중 경로 주변 지점만 표시 (행정경계가 아닌 근사 범위).
    this.drawEntranceData(data);
    if (typeof FiltersManager !== "undefined" && FiltersManager.selectedDisabilityTypes.has("visual")) this.drawAudioSignals(data);
    this.updateRouteUI(data);
  },

  drawRouteOnMap(data) {
    this.clearMapRoute();

    // 구글맵 스타일 2중 폴리라인 (외곽선 글로우 + 선명한 메인 경로선)
    const borderColor = data.isBarrierFree ? "#1e40af" : "#b45309";
    const lineColor = data.isBarrierFree ? "#3b82f6" : "#f59e0b";
    const lineDash = data.isBarrierFree ? null : "8, 10";

    // 외곽선 (부드러운 테두리 효과)
    L.polyline(data.pathCoords, {
      color: borderColor,
      weight: 9,
      opacity: 0.35,
      lineCap: "round",
      lineJoin: "round"
    }).addTo(this.currentRouteLayer);

    // 메인 경로 폴리라인
    const polyline = L.polyline(data.pathCoords, {
      color: lineColor,
      weight: 5,
      opacity: 0.95,
      dashArray: lineDash,
      lineCap: "round",
      lineJoin: "round"
    }).addTo(this.currentRouteLayer);

    // 출발지 마커
    const startIcon = L.divIcon({
      className: "nav-point-icon",
      html: `<div class="w-8 h-8 rounded-full bg-emerald-600 text-white font-black text-[11px] flex items-center justify-center border-2 border-white shadow-lg">출발</div>`,
      iconSize: [32, 32],
      iconAnchor: [16, 16]
    });
    this.startMarker = L.marker([this.currentOrigin.lat, this.currentOrigin.lng], { icon: startIcon, zIndexOffset: 2000 })
      .bindPopup(document.createTextNode(`출발지: ${this.currentOrigin.name}`))
      .addTo(this.currentRouteLayer);

    // 도착지 마커
    const destIcon = L.divIcon({
      className: "nav-point-icon",
      html: `<div class="w-8 h-8 rounded-full bg-rose-600 text-white font-black text-[11px] flex items-center justify-center border-2 border-white shadow-lg">도착</div>`,
      iconSize: [32, 32],
      iconAnchor: [16, 16]
    });
    this.destMarker = L.marker([this.currentDestination.lat, this.currentDestination.lng], { icon: destIcon, zIndexOffset: 2000 })
      .bindPopup(`<b>도착지</b><br/>${this.currentDestination.name}`)
      .addTo(this.currentRouteLayer);

    // 일반 시설 마커들 투명도 낮춰서 길찾기 시야 확보
    if (MapEngine && MapEngine.allMarkers) {
      MapEngine.allMarkers.forEach(({ marker }) => {
        if (marker.setOpacity) marker.setOpacity(0.22);
      });
    }

    // 보행 취약점 (⚠️ 계단, 급경사, 단차 등) 마커 렌더링
    this.hazardMarkersMap = new Map();
    data.hazards.forEach(hazard => {
      const isDanger = hazard.severity === "high";
      const isWarn = hazard.severity === "medium";
      const pinBg = isDanger ? "#dc2626" : (isWarn ? "#f59e0b" : "#10b981");
      const badgeSymbol = (isDanger || isWarn) ? "⚠️" : "✔";

      const hazardIcon = L.divIcon({
        className: "hazard-div-icon",
        html: `
          <div class="relative group cursor-pointer transition-transform duration-200 hover:scale-125">
            <div class="w-9 h-9 rounded-full flex items-center justify-center text-white shadow-2xl border-[2.5px] border-white" style="background-color: ${pinBg};">
              <i class="fas ${hazard.icon} text-xs"></i>
            </div>
            <div class="absolute -top-2 -right-2 text-sm drop-shadow-md leading-none">${badgeSymbol}</div>
          </div>
        `,
        iconSize: [36, 36],
        iconAnchor: [18, 18]
      });

      const popupHtml = `
        <div class="p-1.5 min-w-[220px]">
          <div class="font-extrabold text-xs ${isDanger ? 'text-rose-700' : (isWarn ? 'text-amber-700' : 'text-emerald-700')} mb-1">
            ${hazard.title}
          </div>
          <p class="text-xs text-slate-700 leading-snug mb-2">${hazard.description}</p>
          <div class="text-[10px] bg-slate-100 p-1.5 rounded-md text-slate-600 border border-slate-200">
            <strong>💡 보행약자 안내:</strong> ${data.isBarrierFree ? '우회 경로로 안전하게 진입 가능합니다.' : '휠체어·유모차는 "무장애 안전 경로"를 권장합니다.'}
          </div>
        </div>
      `;

      const hMarker = L.marker(hazard.coords, { icon: hazardIcon, zIndexOffset: 2500 })
        .bindPopup(popupHtml, { offset: [0, -14] })
        .addTo(this.hazardMarkersLayer);

      this.hazardMarkersMap.set(hazard.id, hMarker);
    });

    // 지도 위 오른쪽 길찾기 창에 경로가 가리지 않도록 실제 겹치는 폭을 반영합니다.
    const mapRect = MapEngine.map.getContainer().getBoundingClientRect();
    const panel = document.getElementById("directions-modal");
    const panelRect = panel && !panel.classList.contains("hidden") ? panel.getBoundingClientRect() : null;
    const overlap = panelRect && panelRect.left < mapRect.right && panelRect.right > mapRect.left
      ? Math.max(0, mapRect.right - Math.max(mapRect.left, panelRect.left)) : 0;
    const leftPadding = 40;
    // 좁은 화면에서는 지도를 맞출 공간이 남도록 여백을 제한합니다.
    const rightPadding = Math.min(overlap + 40, Math.max(40, mapRect.width - leftPadding - 80));
    const bounds = polyline.getBounds().extend(this.startMarker.getLatLng()).extend(this.destMarker.getLatLng());
    MapEngine.map.fitBounds(bounds, {
      paddingTopLeft: [leftPadding, 55],
      paddingBottomRight: [rightPadding, 130],
      animate: true,
      duration: 0.6
    });
  },

  // 리스트 항목 클릭 시 지도 위 해당 ⚠️ 마커로 이동 및 팝업 오픈
  focusHazard(hazardId) {
    if (!this.hazardMarkersMap || !hazardId) return;
    const marker = this.hazardMarkersMap.get(hazardId);
    if (marker) {
      MapEngine.map.panTo(marker.getLatLng(), { animate: true, duration: 0.5 });
      setTimeout(() => marker.openPopup(), 300);
    }
  },

  clearMapRoute() {
    if (this.currentRouteLayer) {
      this.currentRouteLayer.clearLayers();
    }
    if (this.hazardMarkersLayer) {
      this.hazardMarkersLayer.clearLayers();
    }
    if (this.hazardMarkersMap) {
      this.hazardMarkersMap.clear();
    }
    // 일반 시설 마커 투명도 원복
    if (MapEngine && MapEngine.allMarkers) {
      MapEngine.allMarkers.forEach(({ marker }) => {
        if (marker.setOpacity) marker.setOpacity(1);
      });
    }
  },

  // 경로 모드 전환 (무장애 안전경로 vs 최단 도보경로)
  setRouteType(type) {
    this.activeRouteType = type;
    for (const [id, routeType] of [['nav-tab-barrier-free', 'barrier_free'], ['nav-tab-shortest', 'shortest']]) {
      const button = document.getElementById(id);
      if (!button) continue;
      const selected = type === routeType;
      button.classList.toggle('bg-brand-600', selected);
      button.classList.toggle('text-white', selected);
      button.classList.toggle('font-bold', selected);
      button.classList.toggle('shadow-sm', selected);
      button.classList.toggle('text-slate-600', !selected);
      button.classList.toggle('hover:text-slate-900', !selected);
      button.classList.toggle('font-semibold', !selected);
      button.setAttribute('aria-pressed', String(selected));
    }
    this.renderRoute();
  },

  drawEntranceData(data) {
    const nearby = [];
    const seen = new Set();
    const route = data.pathCoords.map(([lat, lng]) => L.latLng(lat, lng));
    for (const record of SEOCHO_AREA_ENTRANCES) {
      const lat = Number(record.LAT), lng = Number(record.LOT);
      if (!Number.isFinite(lat) || !Number.isFinite(lng)) continue;
      const identity = `${lat},${lng},${record.FCLT_NM},${record.SLP_ROAD}`;
      if (seen.has(identity)) continue;
      const point = L.latLng(lat, lng);
      let min = Infinity;
      for (let i = 1; i < route.length; i++) {
        const a = this.mapPoint(route[i - 1], lat), b = this.mapPoint(route[i], lat), p = this.mapPoint(point, lat);
        const dx = b.x - a.x, dy = b.y - a.y;
        const t = Math.max(0, Math.min(1, ((p.x-a.x)*dx+(p.y-a.y)*dy)/(dx*dx+dy*dy || 1)));
        min = Math.min(min, Math.hypot(p.x-(a.x+t*dx), p.y-(a.y+t*dy)));
      }
      if (min > 25) continue;
      seen.add(identity); nearby.push(record);
      const el = document.createElement('div');
      const title = document.createElement('strong'); title.textContent = record.FCLT_NM || '출입구'; el.append(title);
      for (const line of [`경사로 원본 코드: ${record.SLP_ROAD || '미확인'}`, `높이차이 코드: ${record.ENTN_HGT || '미확인'}`, `단차 코드: ${record.ENTN_DIFF || '미확인'}`, `기준일: ${record.DATA_CRTR_DD || '미확인'}`, `경로에서 약 ${Math.round(min)}m (시설 출입구 정보)`]) {
        const p = document.createElement('div'); p.textContent = line; el.append(p);
      }
      L.circleMarker(point, {pane: 'entrancePane', radius: 7, color: '#7c3aed', fillOpacity: 0.8}).bindPopup(el).addTo(this.hazardMarkersLayer);
    }
    data.entranceCount = nearby.length;
  },

  // 서울시 공개 신호기 위치와 경로선의 거리를 비교합니다. 실제 횡단 여부는 알 수 없습니다.
  drawAudioSignals(data) {
    const route = data.pathCoords.map(([lat, lng]) => L.latLng(lat, lng));
    const nearby = [];
    for (const item of SEOCHO_AREA_AUDIO_SIGNALS) {
      const point = L.latLng(item.lat, item.lng);
      const p = this.mapPoint(point, item.lat);
      let distance = Infinity;
      for (let i = 1; i < route.length; i++) {
        const a = this.mapPoint(route[i - 1], item.lat), b = this.mapPoint(route[i], item.lat);
        const dx = b.x - a.x, dy = b.y - a.y;
        const t = Math.max(0, Math.min(1, ((p.x-a.x)*dx + (p.y-a.y)*dy)/(dx*dx + dy*dy || 1)));
        distance = Math.min(distance, Math.hypot(p.x-a.x-t*dx, p.y-a.y-t*dy));
      }
      if (distance > 25) continue;
      nearby.push(item);
      const content = document.createElement('div');
      content.textContent = `음향신호기 ${item.id} · 경로에서 약 ${Math.round(distance)}m. 서울시 2026-05-28 파일 기준, 실제 작동·횡단 여부 미확인.`;
      L.circleMarker(point, {pane: 'entrancePane', radius: 6, color: '#0e7490', fillColor: '#06b6d4', fillOpacity: 0.9}).bindPopup(content).addTo(this.hazardMarkersLayer);
    }
    data.audioCount = nearby.length;
  },

  mapPoint(point, baseLat) {
    return {x: point.lng * 111320 * Math.cos(baseLat * Math.PI / 180), y: point.lat * 111320};
  },

  updateRouteUI(data) {
    const summary = document.getElementById('nav-route-summary');
    if (summary) {
      summary.textContent = `보행 경로 약 ${data.distanceMeters}m. 계단·단차·경사도는 확인되지 않았습니다. 현장 확인이 필요합니다.`;
    }
    const steps = document.getElementById('nav-steps-list');
    if (steps) steps.textContent = `경로 25m 이내 시설 출입구 ${data.entranceCount || 0}곳 표시. 보라색 점을 누르면 서울시 원본 코드를 확인할 수 있습니다. 출입구 자료는 보행로 위험정보가 아니며 서초구 인근 좌표 범위(인접 지역 포함)입니다.`;
    if (steps && data.audioCount !== undefined) steps.textContent += ` 경로 25m 이내 음향신호기 ${data.audioCount}개(청록색 점). 인접 자치구가 포함될 수 있으며 실제 건너는 신호기나 작동 여부는 확인되지 않습니다. 신호기 위치는 경로 선택에 반영되지 않습니다.`;
    const fac = this.currentDestination;
    if (fac) {
      const encoded = encodeURIComponent(fac.name);
      document.getElementById('nav-link-naver').href = `https://map.naver.com/v5/search/${encoded}`;
      document.getElementById('nav-link-kakao').href = `https://map.kakao.com/link/search/${encoded}`;
      document.getElementById('nav-link-google').href = `https://www.google.com/maps/dir/?api=1&origin=${this.currentOrigin.lat}%2C${this.currentOrigin.lng}&destination=${fac.lat}%2C${fac.lng}&travelmode=walking`;
      document.getElementById('nav-link-osm').href = `https://www.openstreetmap.org/directions?engine=fossgis_osrm_foot&route=${this.currentOrigin.lat}%2C${this.currentOrigin.lng}%3B${fac.lat}%2C${fac.lng}`;
    }
  }
};
