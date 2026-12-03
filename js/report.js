// js/report.js
// 정보 제보 모달 (틀리거나 없는 정보 알리기, 사진 업로드, 신규 시설 등록)

const ReportModal = {
  selectedPhotoDataUrl: null,

  init() {
    this.modal = document.getElementById("report-modal");
    this.form = document.getElementById("report-form");
    this.bindEvents();
  },

  bindEvents() {
    const closeBtn = document.getElementById("close-report-btn");
    if (closeBtn) {
      closeBtn.addEventListener("click", () => this.close());
    }

    // 사진 파일 선택 미리보기
    const photoInput = document.getElementById("report-photo-input");
    const previewContainer = document.getElementById("report-photo-preview");
    if (photoInput) {
      photoInput.addEventListener("change", (e) => {
        const file = e.target.files[0];
        if (file) {
          const reader = new FileReader();
          reader.onload = (evt) => {
            this.selectedPhotoDataUrl = evt.target.result;
            if (previewContainer) {
              previewContainer.innerHTML = `
                <div class="relative rounded-lg overflow-hidden border border-gray-200 aspect-video w-full mt-2">
                  <img src="${this.selectedPhotoDataUrl}" class="w-full h-full object-cover" />
                  <button type="button" onclick="ReportModal.removePhoto()" class="absolute top-2 right-2 bg-black/60 text-white rounded-full p-1.5 hover:bg-black text-xs">
                    <i class="fas fa-times"></i>
                  </button>
                </div>
              `;
            }
          };
          reader.readAsDataURL(file);
        }
      });
    }

    // 턱 있음/없음 라디오 변경 시 높이 인풋 토글
    const stepRadios = document.getElementsByName("report-step-has");
    stepRadios.forEach(radio => {
      radio.addEventListener("change", (e) => {
        const heightWrap = document.getElementById("report-step-height-wrap");
        if (heightWrap) {
          if (e.target.value === "yes") {
            heightWrap.classList.remove("hidden");
          } else {
            heightWrap.classList.add("hidden");
          }
        }
      });
    });

    // 폼 제출
    if (this.form) {
      this.form.addEventListener("submit", (e) => {
        e.preventDefault();
        this.submitReport();
      });
    }
  },

  removePhoto() {
    this.selectedPhotoDataUrl = null;
    const photoInput = document.getElementById("report-photo-input");
    if (photoInput) photoInput.value = "";
    const previewContainer = document.getElementById("report-photo-preview");
    if (previewContainer) previewContainer.innerHTML = "";
  },

  open(facility = null) {
    if (!this.modal) return;
    this.previousFocus = document.activeElement;
    this.previousMenu = [...document.querySelectorAll("#main-navigation button")].findIndex(button => button.getAttribute("aria-pressed") === "true");
    setMainNavigation(3);
    this.removePhoto();
    this.reportFacility = facility;

    const facilityInput = document.getElementById("report-facility-name");
    const addressInput = document.getElementById("report-facility-address");
    const categorySelect = document.getElementById("report-facility-category");
    const noteInput = document.getElementById("report-content");
    const headerTitle = document.getElementById("report-modal-title");

    if (facility) {
      headerTitle.textContent = `[${facility.name}] 정보 수정 / 제보`;
      facilityInput.value = facility.name;
      facilityInput.readOnly = true;
      addressInput.value = facility.address;
      categorySelect.value = facility.category;
      noteInput.value = "";

      // 기존 접근성 상태 채워주기
      const hasStep = facility.accessibility.entrance.hasStep;
      document.querySelector(`input[name="report-step-has"][value="${hasStep ? 'yes' : 'no'}"]`).checked = true;
      const heightWrap = document.getElementById("report-step-height-wrap");
      if (hasStep) {
        heightWrap.classList.remove("hidden");
        document.getElementById("report-step-height").value = facility.accessibility.entrance.stepHeightCm;
      } else {
        heightWrap.classList.add("hidden");
      }

      document.getElementById("report-check-ramp").checked = !!facility.accessibility.entrance.ramp;
      document.getElementById("report-check-elevator").checked = !!facility.accessibility.elevator.hasElevator;
      document.getElementById("report-check-restroom").checked = !!facility.accessibility.restroom.hasAccessibleRestroom;
      document.getElementById("report-check-dog").checked = !!facility.accessibility.serviceDog;
    } else {
      headerTitle.textContent = "새로운 접근성 시설 제보하기";
      facilityInput.value = "";
      facilityInput.readOnly = false;
      addressInput.value = "";
      categorySelect.value = "cafe";
      noteInput.value = "";
      document.querySelector('input[name="report-step-has"][value="no"]').checked = true;
      document.getElementById("report-step-height-wrap").classList.add("hidden");
      document.getElementById("report-check-ramp").checked = false;
      document.getElementById("report-check-elevator").checked = false;
      document.getElementById("report-check-restroom").checked = false;
      document.getElementById("report-check-dog").checked = false;
    }

    this.modal.classList.remove("hidden");
    facilityInput.focus();
  },

  close() {
    if (this.modal) {
      this.modal.classList.add("hidden");
      const directionsOpen = !document.getElementById("directions-modal").classList.contains("hidden");
      const detailsOpen = document.getElementById("facility-details-panel")?.getAttribute("aria-hidden") === "false";
      setMainNavigation(directionsOpen ? 2 : detailsOpen ? 1 : 0);
      if (this.previousFocus?.isConnected) this.previousFocus.focus();
    }
  },

  async submitReport() {
    const name = document.getElementById("report-facility-name").value.trim();
    const address = document.getElementById("report-facility-address").value.trim();
    const category = document.getElementById("report-facility-category").value;
    const categoryName = document.getElementById("report-facility-category").selectedOptions[0].text;
    const hasStep = document.querySelector('input[name="report-step-has"]:checked').value === "yes";
    const stepHeight = hasStep ? (parseInt(document.getElementById("report-step-height").value, 10) || 5) : 0;
    const hasRamp = document.getElementById("report-check-ramp").checked;
    const hasElevator = document.getElementById("report-check-elevator").checked;
    const hasRestroom = document.getElementById("report-check-restroom").checked;
    const hasDog = document.getElementById("report-check-dog").checked;
    const content = document.getElementById("report-content").value.trim();

    if (!name) {
      alert("시설 이름을 입력해주세요.");
      return;
    }

    // 제보는 서버에 저장하며 검토 전 지도에 게시하지 않습니다.
    const report = { id: `report-${Date.now()}`, facilityId: this.reportFacility?.id || null,
      name, address, category, hasStep, stepHeightCm: hasStep ? (Number(document.getElementById("report-step-height").value) || null) : 0,
      hasRamp, hasElevator, hasRestroom, hasDog, content,
      photo: this.selectedPhotoDataUrl, createdAt: new Date().toISOString(), status: "검토 대기" };
    try {
      const response = await fetch("https://moduui-gil.huang-jensen-chips.chatgpt.site/api/reports", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(report) });
      if (!response.ok) throw new Error();
    } catch (_) {
      alert("제보를 전송하지 못했습니다. 연결 상태와 사진 용량을 확인해주세요.");
      return;
    }
    this.close();
    showToast("제보가 접수되었습니다. 검토 후 반영할 예정입니다.", 6000);
  }
};
