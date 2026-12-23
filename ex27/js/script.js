const detailDialog = document.getElementById('md');
const dialogTitle = document.getElementById('mdTitle');
const dialogBody = document.getElementById('mdBody');

const DEFAULT_TITLE = 'Chi tiết địa danh';
const DEFAULT_INFO = 'Đang cập nhật thông tin chi tiết.';

const getPlaceDetails = (triggerBtn) => {
    const title = triggerBtn?.dataset?.title?.trim() || DEFAULT_TITLE;
    const info = triggerBtn?.dataset?.info?.trim() || DEFAULT_INFO;
    return { title, info };
};

const updateDialogContent = (triggerBtn) => {
    if (!triggerBtn || !dialogTitle || !dialogBody) {
        return;
    }

    const { title, info } = getPlaceDetails(triggerBtn);
    dialogTitle.textContent = title;
    dialogBody.textContent = info;
};

if (detailDialog) {
    detailDialog.addEventListener('show.bs.dialog', (event) => {
        updateDialogContent(event?.relatedTarget ?? null);
    });
}
