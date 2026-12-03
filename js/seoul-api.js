// Only same-origin requests. Seoul credentials never enter browser storage or URLs.
const SeoulDataAPI = {
  async fetchFacilities(start = 1, end = 100) {
    const response = await fetch(`https://moduui-gil.huang-jensen-chips.chatgpt.site/api/seoul/facilities?start=${start}&end=${end}`);
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || '공공데이터 조회 실패');
    return data;
  },
  async showStatus() {
    try {
      showToast('서울시 공공데이터를 조회하고 있습니다.');
      const data = await this.fetchFacilities(1, 1);
      showToast(`서울시 공공데이터 연결 성공 · 전체 ${Number(data.total).toLocaleString()}건`, 6000);
    } catch (_) {
      showToast('서울시 공공데이터 조회에 실패했습니다. 잠시 후 다시 시도해주세요.', 6000);
    }
  }
};
