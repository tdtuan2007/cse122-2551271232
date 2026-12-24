const paginationList = document.getElementById('student-pagination');

const setNavDisabled = (item, isDisabled) => {
    if (!item) {
        return;
    }
    const link = item.querySelector('.page-link');
    item.classList.toggle('disabled', isDisabled);

    if (!link) {
        return;
    }
    if (isDisabled) {
        link.setAttribute('tabindex', '-1');
        link.setAttribute('aria-disabled', 'true');
    } else {
        link.removeAttribute('tabindex');
        link.removeAttribute('aria-disabled');
    }
};

const syncPageItemState = (item, isCurrent) => {
    const link = item?.querySelector('.page-link');
    item?.classList.toggle('active', isCurrent);

    if (!link) {
        return;
    }
    if (isCurrent) {
        link.setAttribute('aria-current', 'page');
    } else {
        link.removeAttribute('aria-current');
    }
};

if (paginationList) {
    const pageItems = Array.from(paginationList.querySelectorAll('li[data-page]'));
    const prevItem = paginationList.querySelector('li[data-nav="prev"]');
    const nextItem = paginationList.querySelector('li[data-nav="next"]');
    const totalPages = pageItems.length;
    let currentPage = 1;

    const setActivePage = (pageNum) => {
        if (totalPages === 0 || !Number.isInteger(pageNum)) {
            return;
        }
        currentPage = Math.max(1, Math.min(totalPages, pageNum));

        pageItems.forEach((item) => {
            const num = Number.parseInt(item?.dataset?.page ?? '', 10);
            syncPageItemState(item, num === currentPage);
        });

        setNavDisabled(prevItem, currentPage === 1);
        setNavDisabled(nextItem, currentPage === totalPages);
    };

    paginationList.addEventListener('click', (event) => {
        const link = event?.target?.closest?.('.page-link');
        if (!link) {
            return;
        }
        event.preventDefault();

        const item = link.closest('.page-item');
        if (!item || item.classList.contains('disabled')) {
            return;
        }

        const rawPage = item.dataset?.page;
        if (rawPage) {
            const targetPage = Number.parseInt(rawPage, 10);
            if (Number.isInteger(targetPage)) {
                setActivePage(targetPage);
            }
        } else if (item.dataset?.nav === 'prev') {
            setActivePage(currentPage - 1);
        } else if (item.dataset?.nav === 'next') {
            setActivePage(currentPage + 1);
        }
    });
}
