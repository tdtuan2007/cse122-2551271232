const carouselEl = document.getElementById('trinh');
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

const syncIndicatorState = (indicators, activeBtn) => {
    indicators.forEach((btn) => {
        if (btn === activeBtn) {
            btn.setAttribute('aria-current', 'true');
        } else {
            btn.removeAttribute('aria-current');
        }
    });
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

if (carouselEl) {
    const prevBtn = carouselEl.querySelector('[data-bs-slide="prev"]');
    const nextBtn = carouselEl.querySelector('[data-bs-slide="next"]');
    const indicatorBtns = Array.from(carouselEl.querySelectorAll('.carousel-indicators button'));

    carouselEl.addEventListener('keydown', (event) => {
        if (event.key === 'ArrowLeft' && prevBtn) {
            event.preventDefault();
            prevBtn.click();
        } else if (event.key === 'ArrowRight' && nextBtn) {
            event.preventDefault();
            nextBtn.click();
        }
    });

    if (indicatorBtns.length > 0) {
        carouselEl.addEventListener('click', (event) => {
            const indicator = event?.target?.closest?.('.carousel-indicators button');
            if (indicator) {
                syncIndicatorState(indicatorBtns, indicator);
            }
        });
    }
}
