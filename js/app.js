// Escape text interpolated into HTML templates, including locally stored data.
function escapeHTML(value) { return String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
// js/app.js
// 전체 애플리케이션 초기화 및 이벤트 오케스트레이션

// 글로벌 토스트 알림
function showToast(message, duration = 3000) {
  const toast = document.getElementById("global-toast");
  const toastMsg = document.getElementById("toast-message");
  if (toast && toastMsg) {
    clearTimeout(showToast.timer);
    toastMsg.textContent = message;
    toast.classList.remove("opacity-0", "pointer-events-none", "translate-y-4");
    toast.classList.add("opacity-100", "translate-y-0");

    showToast.timer = setTimeout(() => {
      toast.classList.remove("opacity-100", "translate-y-0");
      toast.classList.add("opacity-0", "pointer-events-none", "translate-y-4");
    }, duration);
  }
}

function setMainNavigation(activeIndex) {
  document.querySelectorAll("#main-navigation button").forEach((button, index) => {
    const active = index === activeIndex;
    for (const cls of ["bg-white", "text-brand-700", "shadow-sm"]) button.classList.toggle(cls, active);
    button.classList.toggle("hover:text-slate-900", !active);
    button.setAttribute("aria-pressed", String(active));
  });
}

// 고대비 접근성 모드 관리자
const ContrastManager = {
  init() {
    const toggleBtn = document.getElementById("high-contrast-toggle-btn");
    const isHighContrast = localStorage.getItem("high_contrast_mode") === "true";
    if (isHighContrast) {
      document.body.classList.add("high-contrast");
    }

    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        document.body.classList.toggle("high-contrast");
        const active = document.body.classList.contains("high-contrast");
        localStorage.setItem("high_contrast_mode", active);
        showToast(active ? "고대비 모드가 활성화되었습니다." : "일반 모드로 전환되었습니다.");
      });
    }
  }
};

// 찾기 과제 (시나리오) 컨트롤러
const ScenarioManager = {
  init() {
    // 과제 1: "휠체어로 갈 수 있는 카페를 찾고 싶어요."
    const task1Btn = document.getElementById("task-btn-wheelchair-cafe");
    if (task1Btn) {
      task1Btn.addEventListener("click", () => {
        FiltersManager.presetWheelchairCafe();
        showToast("과제 1 적용: [휠체어] + [카페] 필터가 활성화되었습니다.");
        // 첫 번째 매칭 시설로 시선 유도
        const firstMatch = getFacilitiesData().find(f => f.sourceRow && f.category === "cafe" && (!f.accessibility.entrance.hasStep || f.accessibility.entrance.ramp));
        if (firstMatch) {
          MapEngine.selectFacility(firstMatch.id, true);
        }
      });
    }

    // 과제 2: "이 식당 입구에 턱이 있는지 알고 싶어요."
    const task2Btn = document.getElementById("task-btn-check-step");
    if (task2Btn) {
      task2Btn.addEventListener("click", () => {
        FiltersManager.resetFilters();
        const targetFac = getFacilitiesData().find(f => f.accessibility.entrance.hasStep && f.category === "restaurant") || 
                          getFacilitiesData().find(f => f.accessibility.entrance.hasStep) || 
                          getFacilitiesData()[1];
        if (targetFac) {
          MapEngine.selectFacility(targetFac.id, true);
          showToast(`과제 2 적용: [${targetFac.name}]의 입구 턱 정보를 확인하세요.`);
        }
      });
    }

    // 과제 3: "잘못된 정보를 알려주고 싶어요."
    const task3Btn = document.getElementById("task-btn-report-wrong");
    if (task3Btn) {
      task3Btn.addEventListener("click", () => {
        const currentSelected = DetailsPanel.currentFacility || null;
        ReportModal.open(currentSelected);
        showToast("과제 3 적용: 제보 작성 화면이 열렸습니다.");
      });
    }
  }
};

// DOM 로드 완료 후 실행
document.addEventListener("DOMContentLoaded", () => {
  setMainNavigation(0);
  document.querySelector("#main-navigation button")?.addEventListener("click", () => {
    if (!document.getElementById("directions-modal").classList.contains("hidden")) NavigationEngine.closeModal();
    if (DetailsPanel.panel?.getAttribute("aria-hidden") === "false") DetailsPanel.close();
    setMainNavigation(0);
  });

  // 1. 지도 초기화
  MapEngine.init("map-container");

  // 2. 모듈 초기화
  NavigationEngine.init();
  FiltersManager.init();
  DetailsPanel.init();
  ReportModal.init();
  ContrastManager.init();
  ScenarioManager.init();

  document.addEventListener("keydown", event => {
    if (event.key !== "Escape") return;
    if (!document.getElementById("photo-viewer-modal").classList.contains("hidden")) DetailsPanel.closePhotoViewer();
    else if (!document.getElementById("report-modal").classList.contains("hidden")) ReportModal.close();
    else if (!document.getElementById("directions-modal").classList.contains("hidden")) NavigationEngine.closeModal();
    else DetailsPanel.close();
  });

  // 3. 내 위치 버튼
  const myLocBtn = document.getElementById("btn-my-location");
  if (myLocBtn) {
    myLocBtn.addEventListener("click", () => MapEngine.moveToUserLocation());
  }

  // 4. 모바일 시설 리스트 토글
  const toggleListBtn = document.getElementById("btn-toggle-list");
  const sidebar = document.getElementById("main-sidebar");
  if (toggleListBtn && sidebar) {
    toggleListBtn.addEventListener("click", () => {
      sidebar.classList.toggle("hidden-mobile");
      const visible = !sidebar.classList.contains("hidden-mobile");
      toggleListBtn.textContent = visible ? "지도 보기" : "시설 목록";
      toggleListBtn.setAttribute("aria-expanded", String(visible));
      setTimeout(() => MapEngine.map.invalidateSize(), 350);
    });
  }

  // 데스크톱 시설 목록 접기/펼치기
  const sidebarToggle = document.getElementById("sidebar-toggle");
  if (sidebarToggle && sidebar) {
    sidebarToggle.addEventListener("click", () => {
      const collapsed = sidebar.classList.toggle("sidebar-collapsed");
      const label = collapsed ? "시설 목록 펼치기" : "시설 목록 접기";
      sidebarToggle.setAttribute("aria-expanded", String(!collapsed));
      sidebarToggle.setAttribute("aria-label", label);
      sidebarToggle.title = label;
      MapEngine.map.invalidateSize();
    });
  }

  // 5. URL 쿼리 파라미터에 특정 시설이 지정되어 있다면 자동 열기
  const urlParams = new URLSearchParams(window.location.search);
  const targetPlaceId = urlParams.get("place");
  if (targetPlaceId) {
    setTimeout(() => {
      if (MapEngine.allMarkers.has(targetPlaceId)) MapEngine.selectFacility(targetPlaceId, true);
      else showToast("공유된 시설을 찾을 수 없습니다.", 6000);
    }, 400);
  }
});
