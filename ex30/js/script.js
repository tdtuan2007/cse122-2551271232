const sidebarNav = document.getElementById('sidebar-nav');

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
