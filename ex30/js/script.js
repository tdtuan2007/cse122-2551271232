const sidebarNav = document.getElementById('sidebar-nav');
const addBtn = document.getElementById('btn-add-assignment');
const noticeEl = document.getElementById('admin-notice');

const setActiveSidebarLink = (links, activeLink) => {
    if (!Array.isArray(links) || links.length === 0 || !activeLink) {
        return;
    }

    links.forEach((link) => {
        const isCurrent = link === activeLink;
        link.classList.toggle('active', isCurrent);
        link.classList.toggle('bg-primary', isCurrent);
        link.classList.toggle('fg-opacity-50', !isCurrent);

        if (isCurrent) {
            link.setAttribute('aria-current', 'page');
        } else {
            link.removeAttribute('aria-current');
        }
    });
};

const showAdminNotice = (element, message) => {
    if (!element || !message) {
        return;
    }
    element.textContent = message;
    element.classList.remove('d-none');
};

if (sidebarNav) {
    const links = Array.from(sidebarNav.querySelectorAll('.nav-link'));

    sidebarNav.addEventListener('click', (event) => {
        const clicked = event?.target?.closest?.('.nav-link');
        if (!clicked || links.length === 0) {
            return;
        }
        setActiveSidebarLink(links, clicked);
    });
}

if (addBtn && noticeEl) {
    let taskCount = 0;
    addBtn.addEventListener('click', () => {
        taskCount += 1;
        showAdminNotice(noticeEl, `Đã mở mẫu tạo bài tập mới (lượt #${taskCount}) cho học phần CSE122.`);
    });
}
