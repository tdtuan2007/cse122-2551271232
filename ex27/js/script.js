const detailDialog = document.getElementById('md');
const dialogTitle = document.getElementById('mdTitle');
const dialogBody = document.getElementById('mdBody');

const updateDialogContent = (triggerBtn) => {
    if (!triggerBtn || !dialogTitle || !dialogBody) {
        return;
    }

    const title = triggerBtn.dataset.title || 'Chi tiết địa danh';
    const info = triggerBtn.dataset.info || 'Đang cập nhật thông tin chi tiết.';

    dialogTitle.textContent = title;
    dialogBody.textContent = info;
};

if (detailDialog) {
    detailDialog.addEventListener('show.bs.dialog', (event) => {
        updateDialogContent(event.relatedTarget);
    });
}
