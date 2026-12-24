const tabButtons = Array.from(document.querySelectorAll('.nav-pills [role="tab"]'));

const activateAdjacentTab = (currentIndex, offset) => {
    if (tabButtons.length === 0) {
        return;
    }
    const nextIndex = (currentIndex + offset + tabButtons.length) % tabButtons.length;
    const nextTab = tabButtons[nextIndex];
    if (!nextTab) {
        return;
    }
    nextTab.focus();
    nextTab.click();
};

if (tabButtons.length > 0) {
    tabButtons.forEach((tabBtn, index) => {
        tabBtn.addEventListener('keydown', (event) => {
            if (event.key === 'ArrowRight') {
                event.preventDefault();
                activateAdjacentTab(index, 1);
            } else if (event.key === 'ArrowLeft') {
                event.preventDefault();
                activateAdjacentTab(index, -1);
            }
        });
    });
}
