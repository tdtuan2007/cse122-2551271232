const paginationList = document.getElementById('student-pagination');

if (paginationList) {
    const pageItems = Array.from(paginationList.querySelectorAll('li[data-page]'));
    let currentPage = 1;

    const setActivePage = (pageNum) => {
        currentPage = pageNum;
        pageItems.forEach((item) => {
            const num = Number.parseInt(item.dataset.page, 10);
            item.classList.toggle('active', num === currentPage);
        });
    };

    paginationList.addEventListener('click', (event) => {
        const link = event.target.closest('.page-link');
        if (!link) {
            return;
        }
        event.preventDefault();

        const item = link.closest('.page-item');
        if (item?.dataset.page) {
            setActivePage(Number.parseInt(item.dataset.page, 10));
        }
    });
}
