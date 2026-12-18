const STORAGE_KEY = 'ex22-theme';
const toggleBtn = document.getElementById('theme-toggle');
const statusEl = document.getElementById('theme-status');

const applyTheme = (isDark) => {
    document.body.classList.toggle('toi', isDark);

    if (toggleBtn) {
        toggleBtn.setAttribute('aria-checked', String(isDark));
    }
    if (statusEl) {
        statusEl.textContent = isDark
            ? 'Đây là giao diện ở chế độ TỐI (đang bật).'
            : 'Đây là giao diện ở chế độ SÁNG (đang bật).';
    }
};

const loadInitialTheme = () => {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved === 'light') {
            return false;
        }
        if (saved === 'dark') {
            return true;
        }
    } catch {
        // Ignore storage errors in restricted environments
    }
    return document.body.classList.contains('toi');
};

const saveTheme = (isDark) => {
    try {
        localStorage.setItem(STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
        // Ignore storage errors in restricted environments
    }
};

if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
        const nextIsDark = !document.body.classList.contains('toi');
        applyTheme(nextIsDark);
        saveTheme(nextIsDark);
    });
}

applyTheme(loadInitialTheme());
