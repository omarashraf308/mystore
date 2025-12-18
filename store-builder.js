document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('product-list-container');
    const searchInput = document.getElementById('search-input');

    const generateRatingHTML = (rating) => {
        let stars = '';
        for (let i = 1; i <= 5; i++) {
            if (i <= Math.floor(rating)) stars += '<i class="fa-solid fa-star"></i>';
            else if (i === Math.ceil(rating) && rating % 1 !== 0) stars += '<i class="fa-solid fa-star-half-stroke"></i>';
            else stars += '<i class="fa-regular fa-star"></i>';
        }
        return `<div class="rating">${stars}</div>`;
    };

    const createProductCard = (p) => {
        const badgeHTML = p.badge ? `<span class="badge" style="background-color: ${p.badgeColor || 'var(--accent-color)'}">${p.badge}</span>` : '';
        return `
            <div class="product-card">
                <div class="card-image">${badgeHTML}<img src="images/${p.image}" alt="${p.title}"></div>
                <div class="card-content">
                    <span class="category">${p.category}</span>
                    <h3 class="product-title">${p.title}</h3>
                    ${generateRatingHTML(p.rating)}
                    <div class="price-row">
                        <span class="price">$${p.price.toFixed(2)}</span>
                        <a href="product.html?id=${p.id}" class="add-btn">${p.isSoldOut ? 'Notify Me' : 'View'}</a>
                    </div>
                </div>
            </div>`;
    };

    const render = (items) => {
        container.innerHTML = items.map(p => createProductCard(p)).join('');
    };

    render(products);

    searchInput.addEventListener('keyup', (e) => {
        const term = e.target.value.toLowerCase();
        const filtered = products.filter(p => p.title.toLowerCase().includes(term) || p.category.toLowerCase().includes(term));
        render(filtered);
    });
});