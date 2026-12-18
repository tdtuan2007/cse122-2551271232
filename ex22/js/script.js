const toggleBtn = document.getElementById('theme-toggle');
const statusEl = document.getElementById('theme-status');

const syncThemeState = () => {
    const isDark = document.body.classList.contains('toi');
    if (toggleBtn) {
        toggleBtn.setAttribute('aria-checked', String(isDark));
    }
    if (statusEl) {
        statusEl.textContent = isDark
            ? 'Đây là giao diện ở chế độ TỐI (đang bật).'
            : 'Đây là giao diện ở chế độ SÁNG (đang bật).';
    }
};

if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('toi');
        syncThemeState();
    });
}

syncThemeState();
