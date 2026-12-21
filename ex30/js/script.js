const sidebarNav = document.getElementById('sidebar-nav');
const addBtn = document.getElementById('btn-add-assignment');
const noticeEl = document.getElementById('admin-notice');

if (sidebarNav) {
    const links = Array.from(sidebarNav.querySelectorAll('.nav-link'));

    sidebarNav.addEventListener('click', (event) => {
        const clicked = event.target.closest('.nav-link');
        if (!clicked) {
            return;
        }

        links.forEach((link) => {
            const isCurrent = link === clicked;
            link.classList.toggle('active', isCurrent);
            link.classList.toggle('bg-primary', isCurrent);
            link.classList.toggle('fg-opacity-50', !isCurrent);

            if (isCurrent) {
                link.setAttribute('aria-current', 'page');
            } else {
                link.removeAttribute('aria-current');
            }
        });
    });
}

if (addBtn && noticeEl) {
    let taskCount = 0;
    addBtn.addEventListener('click', () => {
        taskCount += 1;
        noticeEl.textContent = `Đã mở mẫu tạo bài tập mới (lượt #${taskCount}) cho học phần CSE122.`;
        noticeEl.classList.remove('d-none');
    });
}
