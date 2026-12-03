// js/details.js
// 시설 상세 정보 패널, 사진 갤러리, 이동/길찾기 및 공유 기능

const DetailsPanel = {
  currentFacility: null,

  init() {
    this.panel = document.getElementById("facility-details-panel");
    this.backdrop = document.getElementById("panel-backdrop");
    this.bindEvents();
  },

  bindEvents() {
    const closeBtn = document.getElementById("close-details-btn");
    if (closeBtn) {
      closeBtn.addEventListener("click", () => this.close());
    }

    if (this.backdrop) {
      this.backdrop.addEventListener("click", () => this.close());
    }

    // 길 찾기 외부 지도 연결 버튼
    const navBtn = document.getElementById("detail-directions-btn");
    if (navBtn) {
      navBtn.addEventListener("click", () => this.openDirectionsModal());
    }

    // 링크 공유 버튼
    const shareBtn = document.getElementById("detail-share-btn");
    if (shareBtn) {
      shareBtn.addEventListener("click", () => this.shareLink());
    }

    // 제보하기 연결 버튼
    const reportBtn = document.getElementById("detail-report-btn");
    if (reportBtn) {
      reportBtn.addEventListener("click", () => {
        if (this.currentFacility) {
          ReportModal.open(this.currentFacility);
        }
      });
    }
  },

  open(facility) {
    const directions = document.getElementById("directions-modal");
    if (directions && !directions.classList.contains("hidden")) {
      NavigationEngine.closeModal();
    }
    this.currentFacility = facility;
    this.render(facility);
    setMainNavigation(1);

    if (this.panel) {
      this.panel.classList.remove("translate-x-full", "translate-y-full");
      this.panel.removeAttribute("inert");
      this.panel.setAttribute("aria-hidden", "false");
    }
    if (this.backdrop && window.innerWidth < 768) {
      this.backdrop.classList.remove("hidden");
    }
    this.refreshMapSize();

    // URL 쿼리 파라미터 업데이트 (새로고침이나 공유 시 바로 열릴 수 있도록)
    const url = new URL(window.location);
    url.searchParams.set("place", facility.id);
    window.history.replaceState({}, "", url);
  },

  close() {
    if (this.panel) {
      this.panel.classList.add("translate-x-full", "translate-y-full");
      this.panel.setAttribute("inert", "");
      this.panel.setAttribute("aria-hidden", "true");
    }
    if (this.backdrop) {
      this.backdrop.classList.add("hidden");
    }

    this.refreshMapSize();
    setMainNavigation(0);
    const url = new URL(window.location);
    url.searchParams.delete("place");
    window.history.replaceState({}, "", url);
  },

  refreshMapSize() {
    if (window.innerWidth >= 768 && typeof MapEngine !== "undefined" && MapEngine.map) {
      MapEngine.map.invalidateSize({pan: false});
      clearTimeout(this.resizeTimer);
      this.resizeTimer = setTimeout(() => MapEngine.map.invalidateSize({pan: false}), 330);
    }
  },

  render(fac) {
    const isStepFree = !fac.accessibility.entrance.hasStep;
    const acc = fac.accessibility;

    // 헤더 및 기본 정보
    document.getElementById("detail-title").textContent = fac.name;
    document.getElementById("detail-category").textContent = fac.categoryName;
    document.getElementById("detail-address").textContent = fac.address;
    document.getElementById("detail-phone").textContent = fac.phone || "전화번호 미등록";
    document.getElementById("detail-hours").textContent = fac.hours || "운영시간 정보 없음";
    document.getElementById("detail-description").textContent = fac.sourceRow ? "서초구 무장애가게 2024년 조사 자료입니다. 현재 상태는 달라질 수 있습니다." : "예시 시설입니다. 상세 접근성 정보는 확인되지 않았습니다.";

    // 인증 뱃지
    const verifiedBadge = document.getElementById("detail-verified-badge");
    if (verifiedBadge) {
      if (fac.verified) {
        verifiedBadge.classList.remove("hidden");
        verifiedBadge.innerHTML = `<i class="fas fa-certificate text-emerald-500 mr-1"></i>접근성 확인 완료 (${fac.verifiedDate || "최근"})`;
      } else {
        verifiedBadge.classList.add("hidden");
      }
    }

    // 출입구 상태 하이라이트
    const entranceCard = document.getElementById("detail-entrance-summary");
    if (entranceCard) {
      entranceCard.innerHTML = `
        <div class="p-3.5 rounded-xl border ${isStepFree ? 'bg-emerald-50/70 border-emerald-200' : 'bg-amber-50/70 border-amber-200'}">
          <div class="flex items-center justify-between mb-1">
            <span class="text-xs font-bold ${isStepFree ? 'text-emerald-800' : 'text-amber-800'}">
              <i class="fas ${isStepFree ? 'fa-door-open' : 'fa-exclamation-circle'} mr-1.5"></i>출입구 턱(단차)
            </span>
            <span class="text-xs font-extrabold px-2 py-0.5 rounded-full ${isStepFree ? 'bg-emerald-600 text-white' : 'bg-amber-700 text-white'}">
              ${isStepFree ? '턱 없음 (조사 기준)' : '턱 있음 (높이 미확인)'}
            </span>
          </div>
          <p class="text-xs text-gray-700 leading-relaxed mt-1">
            <strong>경사로:</strong> ${acc.entrance.ramp ? `<span class="text-emerald-700 font-semibold">설치됨 (${acc.entrance.rampSlope})</span>` : '<span class="text-gray-500">없음</span>'}<br/>
            ${fac.id.startsWith('sc-') ? '<strong>출처:</strong> 서초구 무장애가게 현황 (2024년 8월). 현장 변경 가능.' : ''}
          </p>
        </div>
      `;
    }

    if (!fac.sourceRow && entranceCard) {
      entranceCard.textContent = '입구 턱과 경사로 정보의 출처가 확인되지 않았습니다. 방문 전 시설에 문의해주세요.';
    }

    // 세부 접근성 체크리스트 렌더링
    const checklistContainer = document.getElementById("detail-checklist");
    if (checklistContainer) {
      if (fac.sourceRow) {
        const value = key => fac.sourceRow[key] === 'Y' ? '있음' : fac.sourceRow[key] === 'N' ? '없음' : '미확인';
        checklistContainer.textContent = `서초구 조사 (2024년 8월): 장애인 화장실 ${value('장애인화장실')}, 엘리베이터 ${value('엘리베이터')}, 장애인 주차장 ${value('장애인주차장')}. 점자·청각 지원·안내견 정보는 미확인입니다.`;
      } else checklistContainer.textContent = '시설 편의정보의 출처를 확인하지 못했습니다. 방문 전 시설에 확인해주세요.';
    }
    // 사진 갤러리 렌더링
    const photosContainer = document.getElementById("detail-photos-list");
    if (photosContainer) {
      if (!fac.photos || fac.photos.length === 0) {
        photosContainer.innerHTML = `<p class="text-xs text-gray-400 py-3">등록된 현장 사진이 없습니다.</p>`;
      } else {
        photosContainer.replaceChildren();
        fac.photos.forEach(photo => {
          const button = document.createElement('button');
          button.type = 'button';
          button.className = 'rounded-xl overflow-hidden border border-gray-200';
          const img = document.createElement('img');
          img.src = photo.url; img.alt = photo.caption || '시설 사진';
          button.setAttribute('aria-label', `${img.alt} 확대`);
          button.appendChild(img);
          button.addEventListener('click', () => this.viewPhoto(photo.url, photo.caption || '시설 사진'));
          photosContainer.appendChild(button);
        });
      }
    }
  },

  // 사진 확대 모달
  viewPhoto(url, caption) {
    const modal = document.getElementById("photo-viewer-modal");
    const img = document.getElementById("photo-viewer-img");
    const cap = document.getElementById("photo-viewer-caption");
    if (modal && img) {
      img.src = url;
      img.alt = caption || "확대 사진";
      if (cap) cap.textContent = caption;
      modal.classList.remove("hidden");
    }
  },

  closePhotoViewer() {
    const modal = document.getElementById("photo-viewer-modal");
    if (modal) modal.classList.add("hidden");
  },

  // 길 찾기 보행 취약점 내비게이션 연결
  openDirectionsModal() {
    if (!this.currentFacility) return;
    const fac = this.currentFacility;
    NavigationEngine.startNavigation(fac);
  },

  closeDirectionsModal() {
    NavigationEngine.closeModal();
  },

  // 링크 공유 (클립보드 및 Web Share API)
  shareLink() {
    if (!this.currentFacility) return;
    const fac = this.currentFacility;
    const shareUrl = `${window.location.origin}${window.location.pathname}?place=${fac.id}`;

    if (navigator.share) {
      navigator.share({
        title: `[접근성 지도] ${fac.name}`,
        text: `${fac.name}의 접근성 정보(턱 유무, 경사로, 장애인 화장실 등)를 확인해보세요!`,
        url: shareUrl
      }).catch(err => {
        if (err.name !== "AbortError") {
          this.copyToClipboard(shareUrl);
        }
      });
    } else {
      this.copyToClipboard(shareUrl);
    }
  },

  copyToClipboard(text) {
    if (!navigator.clipboard || !navigator.clipboard.writeText) { prompt("아래 링크를 복사해주세요:", text); return; }
    navigator.clipboard.writeText(text).then(() => {
      showToast("시설 링크가 클립보드에 복사되었습니다!");
    }).catch(() => {
      prompt("아래 링크를 복사해주세요:", text);
    });
  }
};
