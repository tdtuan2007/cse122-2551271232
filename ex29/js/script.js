const paginationList = document.getElementById('student-pagination');

if (paginationList) {
    const pageItems = Array.from(paginationList.querySelectorAll('li[data-page]'));
    const prevItem = paginationList.querySelector('li[data-nav="prev"]');
    const nextItem = paginationList.querySelector('li[data-nav="next"]');
    const totalPages = pageItems.length;
    let currentPage = 1;

    const setNavDisabled = (item, isDisabled) => {
        if (!item) {
            return;
        }
        const link = item.querySelector('.page-link');
        item.classList.toggle('disabled', isDisabled);
        if (link) {
            if (isDisabled) {
                link.setAttribute('tabindex', '-1');
                link.setAttribute('aria-disabled', 'true');
            } else {
                link.removeAttribute('tabindex');
                link.removeAttribute('aria-disabled');
            }
        }
    };

    const setActivePage = (pageNum) => {
        currentPage = Math.max(1, Math.min(totalPages, pageNum));

        pageItems.forEach((item) => {
            const num = Number.parseInt(item.dataset.page, 10);
            const isCurrent = num === currentPage;
            const link = item.querySelector('.page-link');
            item.classList.toggle('active', isCurrent);
            if (link) {
                if (isCurrent) {
                    link.setAttribute('aria-current', 'page');
                } else {
                    link.removeAttribute('aria-current');
                }
            }
        });

        setNavDisabled(prevItem, currentPage === 1);
        setNavDisabled(nextItem, currentPage === totalPages);
    };

    paginationList.addEventListener('click', (event) => {
        const link = event.target.closest('.page-link');
        if (!link) {
            return;
        }
        event.preventDefault();

        const item = link.closest('.page-item');
        if (!item || item.classList.contains('disabled')) {
            return;
        }

        if (item.dataset.page) {
            setActivePage(Number.parseInt(item.dataset.page, 10));
        } else if (item.dataset.nav === 'prev') {
            setActivePage(currentPage - 1);
        } else if (item.dataset.nav === 'next') {
            setActivePage(currentPage + 1);
        }
    });
}
