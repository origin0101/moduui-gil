// js/filters.js
// 필터 관리 (장애 유형 필터, 시설 종류 필터, 검색 필터)

const FiltersManager = {
  selectedDisabilityTypes: new Set(), // 'wheelchair', 'visual', 'hearing', 'elderly_baby'
  selectedCategory: "all",            // 'all', 'cafe', 'restaurant', 'culture', 'public', 'restroom'
  searchKeyword: "",
  stepFreeOnly: false,                // '입구 턱 없음 (조사 기준)' 단독 토글

  init() {
    this.bindEvents();
    this.syncPressed();
    this.applyFilters();
  },

  bindEvents() {
    // 1. 장애 유형 필터 버튼들
    const disabilityButtons = document.querySelectorAll(".disability-filter-btn");
    disabilityButtons.forEach(btn => {
      btn.addEventListener("click", () => {
        const type = btn.dataset.type;
        if (this.selectedDisabilityTypes.has(type)) {
          this.selectedDisabilityTypes.delete(type);
          btn.classList.remove("active", "bg-blue-600", "text-white", "border-blue-600");
          btn.classList.add("bg-white", "text-slate-700", "border-slate-200");
        } else {
          this.selectedDisabilityTypes.add(type);
          btn.classList.add("active", "bg-blue-600", "text-white", "border-blue-600");
          btn.classList.remove("bg-white", "text-slate-700", "border-slate-200");
        }
        this.syncPressed();
        this.applyFilters();
        if (type === "visual" && typeof NavigationEngine !== "undefined") {
          if (this.selectedDisabilityTypes.has("visual")) NavigationEngine.setRouteType("barrier_free");
          else if (NavigationEngine.currentOrigin && !document.getElementById("directions-modal").classList.contains("hidden")) NavigationEngine.renderRoute();
        }
      });
    });

    // 2. 시설 종류 필터 칩들
    const categoryButtons = document.querySelectorAll(".category-filter-btn");
    categoryButtons.forEach(btn => {
      btn.addEventListener("click", () => {
        categoryButtons.forEach(b => {
          b.classList.remove("active", "bg-slate-900", "text-white");
          b.classList.add("bg-slate-100", "text-slate-700", "hover:bg-slate-200");
        });
        btn.classList.add("active", "bg-slate-900", "text-white");
        btn.classList.remove("bg-slate-100", "text-slate-700", "hover:bg-slate-200");

        this.selectedCategory = btn.dataset.category;
        this.syncPressed();
        this.applyFilters();
      });
    });

    // 3. 검색창 입력
    const searchInput = document.getElementById("search-input");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        this.searchKeyword = e.target.value.trim().toLowerCase();
        this.applyFilters();
      });
    }

    // 4. 필터 초기화 버튼
    const resetBtn = document.getElementById("filter-reset-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => this.resetFilters());
    }

    // 5. 턱 없음 전용 토글 (있는 경우)
    const stepFreeToggle = document.getElementById("step-free-toggle");
    if (stepFreeToggle) {
      stepFreeToggle.addEventListener("change", (e) => {
        this.stepFreeOnly = e.target.checked;
        this.applyFilters();
      });
    }
  },

  syncPressed() {
    document.querySelectorAll('.disability-filter-btn').forEach(b => b.setAttribute('aria-pressed', String(this.selectedDisabilityTypes.has(b.dataset.type))));
    document.querySelectorAll('.category-filter-btn').forEach(b => b.setAttribute('aria-pressed', String(this.selectedCategory === b.dataset.category)));
  },
  // 필터 조건 매칭 로직
  applyFilters() {
    const allFacilities = getFacilitiesData();

    const matched = allFacilities.filter(fac => {
      // 1. 카테고리 매칭
      if (this.selectedCategory !== "all" && fac.category !== this.selectedCategory) {
        return false;
      }

      // 2. 검색어 매칭 (이름, 주소, 설명)
      if (this.searchKeyword) {
        const targetText = `${escapeHTML(fac.name)} ${fac.address} ${fac.description} ${fac.categoryName}`.toLowerCase();
        if (!targetText.includes(this.searchKeyword)) {
          return false;
        }
      }

      // 출처 미확인 정보는 접근성 필터에 포함하지 않습니다.
      if ((this.stepFreeOnly || [...this.selectedDisabilityTypes].some(t => t !== "visual")) && !fac.sourceRow) return false;
      // 3. 턱 없음 단독 조건
      if (this.stepFreeOnly && fac.accessibility.entrance.hasStep) {
        return false;
      }

      // 4. 장애 유형 조건 매칭 (선택된 모든 장애 유형을 만족해야 함)
      if (this.selectedDisabilityTypes.size > 0) {
        for (const type of this.selectedDisabilityTypes) {
          if (type === "wheelchair") {
            // 휠체어 조건: 턱이 없거나, 경사로가 있거나, 엘리베이터가 지원되어야 함
            const entrancePass = !fac.accessibility.entrance.hasStep || fac.accessibility.entrance.ramp;
            if (!entrancePass) return false;
          } else if (type === "visual") {
            // 시각 관련 시설 정보가 없어 시설을 임의로 제외하지 않습니다.
          } else if (type === "hearing") {
            const hearingPass = false; // 원본에 해당 항목 없음
            if (!hearingPass) return false;
          } else if (type === "elderly_baby") {
            const babyPass = fac.accessibility.strollerCare.strollerAccessible || 
                             fac.accessibility.strollerCare.nursingRoom || 
                             fac.accessibility.strollerCare.diaperTable;
            if (!babyPass) return false;
          }
        }
      }

      return true;
    });

    // 지도 마커 숨김/표시 처리
    MapEngine.filterMarkers(matched.map(f => f.id));

    // 결과 수 및 UI 리스트 갱신
    this.updateResultsUI(matched);
  },

  updateResultsUI(matchedFacilities) {
    const countBadge = document.getElementById("search-result-count");
    if (countBadge) {
      countBadge.textContent = `${matchedFacilities.length}개 시설`;
    }

    const listContainer = document.getElementById("facility-list-container");
    if (listContainer) {
      if (matchedFacilities.length === 0) {
        listContainer.innerHTML = `
          <div class="text-center py-12 px-4 text-gray-500">
            <i class="fas fa-search text-3xl mb-3 text-gray-300"></i>
            <p class="font-medium text-sm">조건에 맞는 시설이 없거나 해당 정보가 확인되지 않았습니다.</p>
            <p class="text-xs text-gray-400 mt-1">필터를 조정하거나 새로운 시설을 제보해주세요.</p>
            <button onclick="ReportModal.open()" class="mt-3 text-xs bg-blue-50 text-blue-600 px-3 py-1.5 rounded-lg border border-blue-200 font-medium hover:bg-blue-100">
              <i class="fas fa-plus mr-1"></i>직접 제보하기
            </button>
          </div>
        `;
        return;
      }

      listContainer.innerHTML = matchedFacilities.map(fac => {
        const isStepFree = !fac.accessibility.entrance.hasStep;
        return `
          <div role="button" tabindex="0" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();this.click()}" class="facility-card p-3.5 bg-white border border-gray-100 rounded-xl hover:border-blue-300 hover:shadow-md transition cursor-pointer mb-2.5"
               onclick="MapEngine.selectFacility('${fac.id}')">
            <div class="flex items-start justify-between gap-2 mb-1.5">
              <div class="flex items-center gap-1.5 flex-wrap">
                <span class="text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-gray-700">${escapeHTML(fac.categoryName)}</span>
                <span class="font-bold text-gray-900 text-sm hover:text-blue-600">${escapeHTML(fac.name)}</span>
              </div>
              ${fac.verified ? `<span class="text-[10px] bg-emerald-50 text-emerald-700 px-1.5 py-0.5 rounded border border-emerald-200 font-medium shrink-0"><i class="fas fa-check-circle mr-0.5"></i>검증됨</span>` : ''}
            </div>
            
            <p class="text-xs text-gray-500 line-clamp-1 mb-2"><i class="fas fa-map-marker-alt mr-1 text-gray-400"></i>${escapeHTML(fac.address)}</p>

            <div class="flex flex-wrap items-center gap-1.5 text-[11px]">
              ${!fac.sourceRow ? `<span class="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700">접근성 미확인</span>` : isStepFree
                ? `<span class="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 font-medium border border-emerald-200"><i class="fas fa-check mr-1"></i>턱 없음 (조사 기준)</span>`
                : `<span class="px-2 py-0.5 rounded-md bg-amber-50 text-amber-700 font-medium border border-amber-200"><i class="fas fa-exclamation-triangle mr-1"></i>턱 있음 (높이 미확인)</span>`
              }
              ${fac.sourceRow && fac.accessibility.entrance.ramp 
                ? `<span class="px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 font-medium border border-blue-200"><i class="fas fa-wheelchair mr-1"></i>경사로</span>` 
                : ''}
              ${fac.sourceRow && fac.accessibility.restroom.hasAccessibleRestroom 
                ? `<span class="px-2 py-0.5 rounded-md bg-purple-50 text-purple-700 font-medium border border-purple-200"><i class="fas fa-restroom mr-1"></i>장애인 화장실</span>` 
                : ''}
              ${fac.accessibility.serviceDog 
                ? `<span class="px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-700 font-medium border border-indigo-200"><i class="fas fa-dog mr-1"></i>안내견 환영</span>` 
                : ''}
            </div>
          </div>
        `;
      }).join("");
    }
  },

  resetFilters() {
    this.selectedDisabilityTypes.clear();
    this.selectedCategory = "all";
    this.searchKeyword = "";
    this.stepFreeOnly = false;

    // UI 버튼 상태 복원
    document.querySelectorAll(".disability-filter-btn").forEach(btn => {
      btn.classList.remove("active", "bg-blue-600", "text-white", "border-blue-600");
      btn.classList.add("bg-white", "text-slate-700", "border-slate-200");
    });

    document.querySelectorAll(".category-filter-btn").forEach(btn => {
      btn.classList.remove("active", "bg-slate-900", "text-white");
      btn.classList.add("bg-slate-100", "text-slate-700", "hover:bg-slate-200");
      if (btn.dataset.category === "all") {
        btn.classList.add("active", "bg-slate-900", "text-white");
        btn.classList.remove("bg-slate-100", "text-slate-700", "hover:bg-slate-200");
      }
    });

    const searchInput = document.getElementById("search-input");
    if (searchInput) searchInput.value = "";

    const stepFreeToggle = document.getElementById("step-free-toggle");
    if (stepFreeToggle) stepFreeToggle.checked = false;

    this.syncPressed();
    this.applyFilters();
  },

  // 특정 프리셋 바로 실행 (과제 1: 휠체어로 갈 수 있는 카페)
  presetWheelchairCafe() {
    this.resetFilters();
    this.selectedDisabilityTypes.add("wheelchair");
    this.selectedCategory = "cafe";

    // 버튼 활성화
    const wcBtn = document.querySelector('.disability-filter-btn[data-type="wheelchair"]');
    if (wcBtn) {
      wcBtn.classList.add("active", "bg-blue-600", "text-white", "border-blue-600");
      wcBtn.classList.remove("bg-white", "text-slate-700", "border-slate-200");
    }

    const cafeBtn = document.querySelector('.category-filter-btn[data-category="cafe"]');
    if (cafeBtn) {
      document.querySelectorAll(".category-filter-btn").forEach(b => {
        b.classList.remove("active", "bg-slate-900", "text-white");
        b.classList.add("bg-slate-100", "text-slate-700", "hover:bg-slate-200");
      });
      cafeBtn.classList.add("active", "bg-slate-900", "text-white");
      cafeBtn.classList.remove("bg-slate-100", "text-slate-700", "hover:bg-slate-200");
    }

    this.syncPressed();
    this.applyFilters();
  }
};
