const wonders = [
    {
        id: 1,
        name: 'Vịnh Hạ Long',
        image: 'images/1-vinh-ha-long.jpg',
        width: 1280,
        height: 855,
        description: 'Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.',
    },
    {
        id: 2,
        name: 'Hang Sơn Đoòng',
        image: 'images/2-son-doong.jpg',
        width: 768,
        height: 1024,
        description: 'Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.',
    },
    {
        id: 3,
        name: 'Thác Bản Giốc',
        image: 'images/3-thac-ban-gioc.jpg',
        width: 1280,
        height: 960,
        description: 'Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.',
    },
    {
        id: 4,
        name: 'Fansipan',
        image: 'images/4-fansipan.jpg',
        width: 1280,
        height: 854,
        description: '“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai.',
    },
    {
        id: 5,
        name: 'Đồng bằng sông Cửu Long',
        image: 'images/5-mekong.jpg',
        width: 1280,
        height: 853,
        description: 'Vựa lúa, miệt vườn sông nước trù phú miền Nam.',
    },
    {
        id: 6,
        name: 'Động Phong Nha',
        image: 'images/6-phong-nha.jpg',
        width: 1280,
        height: 763,
        description: 'Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.',
    },
];

function renderWonders() {
    const grid = document.getElementById('wonders-grid');
    if (!grid) {
        return;
    }

    const fragment = document.createDocumentFragment();

    wonders.forEach((item) => {
        const card = document.createElement('article');
        card.className = 'wonder-card';

        const img = document.createElement('img');
        img.src = item.image;
        img.alt = item.name;
        img.width = item.width;
        img.height = item.height;
        if (item.id > 3) {
            img.loading = 'lazy';
        }

        const body = document.createElement('div');
        body.className = 'wonder-body';

        const title = document.createElement('h2');
        title.textContent = `${item.id}. ${item.name}`;

        const desc = document.createElement('p');
        desc.textContent = item.description;

        body.appendChild(title);
        body.appendChild(desc);
        card.appendChild(img);
        card.appendChild(body);
        fragment.appendChild(card);
    });

    grid.appendChild(fragment);
}

renderWonders();
