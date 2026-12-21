const detailDialog = document.getElementById('md');
const dialogTitle = document.getElementById('mdTitle');
const dialogBody = document.getElementById('mdBody');

if (detailDialog && dialogTitle && dialogBody) {
    detailDialog.addEventListener('show.bs.dialog', (event) => {
        const triggerBtn = event.relatedTarget;
        if (!triggerBtn) {
            return;
        }

        dialogTitle.textContent = triggerBtn.dataset.title;
        dialogBody.textContent = triggerBtn.dataset.info;
    });
}
