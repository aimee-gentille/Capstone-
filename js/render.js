
export function renderProductsGrid(container, productsList, onCardClick, onFavToggle, favoritesArray) {
  container.innerHTML = '';
  
  productsList.forEach(prod => {
    const isFav = favoritesArray.includes(prod.id);
    const card = document.createElement('div');
    card.className = 'product-card';
    card.dataset.id = prod.id;
    
    card.innerHTML = `
      <div class="img-container">
        <img src="${prod.thumbnail}" alt="${prod.title}" loading="lazy">
      </div>
      <div class="product-info">
        <h4>${prod.title}</h4>
        <p class="desc">${prod.description}</p>
      </div>
      <div class="product-footer">
        <div>
          <div class="price">${prod.price}</div>
          <div class="rating">★ ${prod.rating}</div>
        </div>
        <button class="fav-btn ${isFav ? 'is-fav' : ''}" data-id="${prod.id}">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="${isFav ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
        </button>
      </div>
    `;
    
    
    card.addEventListener('click', (e) => {
      if (!e.target.closest('.fav-btn')) {
        onCardClick(prod.id);
      }
    });
    
    card.querySelector('.fav-btn').addEventListener('click', (e) => {
      e.stopPropagation();
      onFavToggle(prod.id);
    });
    
    container.appendChild(card);
  });
}

export function populateCategoriesDropdown(selectElement, categories) {
  categories.forEach(cat => {
    const opt = document.createElement('option');
    opt.value = cat;
    opt.textContent = cat.charAt(0).toUpperCase() + cat.slice(1);
    selectElement.appendChild(opt);
  });
}

export function renderModalContent(container, dataPackage) {
  const { detail, related } = dataPackage;
  container.innerHTML = `
    <div style="display:flex; gap:24px; flex-wrap:wrap; margin-top:16px;">
      <img src="${detail.thumbnail}" style="max-width:220px; object-fit:contain; background:#f3f4f6; border-radius:8px; padding:12px;">
      <div style="flex:1; min-width:260px;">
        <h2 style="margin-bottom:8px;">${detail.title}</h2>
        <p style="color:#6b7280; margin-bottom:12px; font-size:14px;">Category: ${detail.category} | Brand: ${detail.brand || 'Generic'}</p>
        <p style="margin-bottom:16px; line-height:1.5;">${detail.description}</p>
        <div style="font-size:24px; font-weight:700; color:#3730a3; margin-bottom:16px;">$${detail.price}</div>
        <p style="font-size:13px; color:#e53e3e; font-weight:600;">⚠️ Only ${detail.stock} units left in stock!</p>
      </div>
    </div>
    <div style="margin-top:24px; border-top:1px solid #e5e7eb; padding-top:16px;">
      <h4 style="margin-bottom:12px;">Frequently Browsed Together:</h4>
      <div style="display:flex; gap:12px;">
        ${related.map(r => `
          <div style="font-size:12px; background:#f9fafb; padding:8px; border-radius:6px; flex:1; text-align:center;">
            <p style="font-weight:600; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${r.title}</p>
            <p style="color:#3730a3; font-weight:700;">$${r.price}</p>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}