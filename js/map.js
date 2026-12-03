// js/map.js
// Leaflet & OpenStreetMap 인터랙티브 지도 엔진

const MapEngine = {
  map: null,
  tileLayer: null,
  markersLayer: null,
  allMarkers: new Map(), // facility.id -> marker
  activeMarkerId: null,

  // 지도 초기화
  init(containerId = "map-container") {
    const center = ConfigManager.getDefaultCenter();
    const zoom = ConfigManager.getDefaultZoom();

    this.map = L.map(containerId, {
      zoomControl: false // 커스텀 줌 컨트롤 배치
    }).setView(center, zoom);

    // 줌 컨트롤 우측 하단 배치
    L.control.zoom({ position: "bottomright" }).addTo(this.map);

    // 타일 레이어 생성 및 추가
    this.refreshTileLayer();

    // 마커 레이어 그룹 생성
    this.markersLayer = L.layerGroup().addTo(this.map);

    // 초기 마커 렌더링
    this.renderMarkers(getFacilitiesData());
  },

  // 타일 레이어 갱신 (API Key 또는 타일 URL 변경 시)
  refreshTileLayer() {
    if (this.tileLayer) {
      this.map.removeLayer(this.tileLayer);
    }

    const tileUrl = ConfigManager.getResolvedTileUrl();
    const attribution = ConfigManager.getAttribution();

    this.tileLayer = L.tileLayer(tileUrl, {
      maxZoom: 19,
      attribution: attribution
    }).addTo(this.map);
  },

  // 시설 마커 렌더링
  renderMarkers(facilities) {
    this.markersLayer.clearLayers();
    this.allMarkers.clear();

    facilities.forEach(fac => {
      const markerIcon = this.createCustomMarkerIcon(fac);
      const marker = L.marker([fac.lat, fac.lng], {
        icon: markerIcon,
        title: fac.name,
        riseOnHover: true
      });

      // 팝업 툴팁 (호버 또는 클릭 시 간단 요약)
      const popupContent = `
        <div class="custom-popup p-1">
          <div class="font-bold text-gray-900 text-sm mb-1">${escapeHTML(fac.name)}</div>
          <div class="text-xs text-gray-500 mb-1">${escapeHTML(fac.categoryName)} · ${escapeHTML(fac.address.split(" ").slice(0, 3).join(" "))}</div>
          <div class="flex items-center gap-1.5 text-xs mb-2">
            ${!fac.sourceRow ? `<span>접근성 미확인</span>` : fac.accessibility.entrance.hasStep 
              ? `<span class="px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 font-medium">턱 있음 (높이 미확인)</span>` 
              : `<span class="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 font-medium">턱 없음 (조사 기준)</span>`}
            ${fac.sourceRow && fac.accessibility.restroom.hasAccessibleRestroom 
              ? `<span class="px-1.5 py-0.5 rounded bg-blue-100 text-blue-800 font-medium">장애인 화장실</span>` 
              : ''}
          </div>
          <button onclick="event.stopPropagation(); NavigationEngine.startNavigation(getFacilitiesData().find(f => f.id === '${fac.id}'));" 
                  class="w-full py-1.5 px-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold flex items-center justify-center gap-1 shadow-sm transition">
            <i class="fas fa-route"></i> 도착점으로 길찾기
          </button>
        </div>
      `;

      marker.bindPopup(popupContent, { offset: [0, -32] });

      // 클릭 시 상세 패널 열기
      marker.on("click", () => {
        this.selectFacility(fac.id);
      });

      this.markersLayer.addLayer(marker);
      this.allMarkers.set(fac.id, { marker, facility: fac });
    });
  },

  // 맞춤형 SVG 마커 아이콘 생성
  createCustomMarkerIcon(fac) {
    const isStepFree = !!fac.sourceRow && !fac.accessibility.entrance.hasStep;
    const isHeavyStep = fac.accessibility.entrance.stepHeightCm > 15;
    
    // 색상 결정: 턱 없음(초록), 경사로 있음/작은 턱(노랑/주황), 큰 턱/계단(빨강)
    let badgeColor = isStepFree ? "#10b981" : (isHeavyStep ? "#ef4444" : "#f59e0b");
    let categoryIcon = "fa-map-pin";
    
    if (fac.category === "cafe") categoryIcon = "fa-coffee";
    else if (fac.category === "restaurant") categoryIcon = "fa-utensils";
    else if (fac.category === "culture") categoryIcon = "fa-landmark";
    else if (fac.category === "public") categoryIcon = "fa-building";
    else if (fac.category === "restroom") categoryIcon = "fa-restroom";

    const html = `
      <div class="marker-pin-wrapper group" id="marker-pin-${fac.id}">
        <div class="marker-pin shadow-lg flex items-center justify-center" style="background-color: ${badgeColor};">
          <i class="fas ${categoryIcon} text-white text-xs"></i>
        </div>
        ${isStepFree ? `<div class="marker-accessible-badge" title="턱 없음/완전 접근"><i class="fas fa-wheelchair text-[10px]"></i></div>` : ''}
      </div>
    `;

    return L.divIcon({
      className: "custom-div-icon",
      html: html,
      iconSize: [36, 44],
      iconAnchor: [18, 42]
    });
  },

  // 특정 시설 선택 및 지도 이동
  selectFacility(facId, openDetails = true) {
    this.activeMarkerId = facId;
    const item = this.allMarkers.get(facId);
    if (!item) return;

    const { marker, facility } = item;
    this.map.panTo([facility.lat, facility.lng], {
      animate: true,
      duration: 0.8
    });

    marker.openPopup();

    if (openDetails) {
      DetailsPanel.open(facility);
    }
  },

  // 필터링 적용 (조건에 맞지 않는 마커 숨기기)
  filterMarkers(matchedFacilityIds) {
    const matchedSet = new Set(matchedFacilityIds);
    this.allMarkers.forEach(({ marker, facility }, id) => {
      if (matchedSet.has(id)) {
        if (!this.markersLayer.hasLayer(marker)) {
          this.markersLayer.addLayer(marker);
        }
      } else {
        if (this.markersLayer.hasLayer(marker)) {
          this.markersLayer.removeLayer(marker);
        }
      }
    });
  },

  // 내 현재 위치로 지도 이동
  moveToUserLocation() {
    if (!navigator.geolocation) {
      alert("브라우저가 위치 정보를 지원하지 않습니다.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;
        this.map.setView([lat, lng], 16);

        // 내 위치 마커 추가
        const userIcon = L.divIcon({
          className: "user-loc-icon",
          html: `<div class="w-4 h-4 bg-blue-600 rounded-full border-2 border-white shadow ring-4 ring-blue-300 animate-pulse"></div>`,
          iconSize: [16, 16],
          iconAnchor: [8, 8]
        });

        if (this.userLocationMarker) this.map.removeLayer(this.userLocationMarker);
        this.userLocationMarker = L.marker([lat, lng], { icon: userIcon }).addTo(this.map)
          .bindPopup("현재 위치").openPopup();
      },
      (err) => {
        console.warn("Geolocation failed:", err);
        alert("현재 위치를 가져올 수 없습니다. 위치 권한을 확인해주세요.");
      }
    );
  }
};
