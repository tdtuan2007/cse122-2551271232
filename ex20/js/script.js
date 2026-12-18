const demoImage = document.getElementById('demo-image');
const controls = document.getElementById('effect-controls');
const effectStatus = document.getElementById('effect-status');

const applyEffect = (effectClass, activeBtn) => {
    if (!demoImage || !controls || !activeBtn) {
        return;
    }

    demoImage.className = effectClass;

    controls.querySelectorAll('.effect-btn').forEach((item) => {
        const isCurrent = item === activeBtn;
        item.classList.toggle('active', isCurrent);
        item.setAttribute('aria-pressed', String(isCurrent));
    });

    if (effectStatus) {
        effectStatus.textContent = `Đang áp dụng hiệu ứng: ${activeBtn.textContent.trim()}`;
    }
};

if (controls && demoImage) {
    controls.addEventListener('click', (event) => {
        const btn = event.target.closest('.effect-btn');
        if (!btn) {
            return;
        }
        applyEffect(btn.dataset.effect, btn);
    });

    controls.addEventListener('keydown', (event) => {
        if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') {
            return;
        }
        const buttons = Array.from(controls.querySelectorAll('.effect-btn'));
        const currentIndex = buttons.indexOf(document.activeElement);
        if (currentIndex === -1) {
            return;
        }

        event.preventDefault();
        const delta = event.key === 'ArrowRight' ? 1 : -1;
        const nextIndex = (currentIndex + delta + buttons.length) % buttons.length;
        const nextBtn = buttons[nextIndex];
        nextBtn.focus();
        applyEffect(nextBtn.dataset.effect, nextBtn);
    });
}
